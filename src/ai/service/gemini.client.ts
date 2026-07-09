import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { envEnum } from '../../utils/enum/env.enum';
import type { AiPromptContext } from '../constants/ai-prompts';
import { buildAssistantSystemPrompt } from '../constants/ai-prompts';
import { LanguageEnum } from '../../user/enum/user.enum';
import type { AiConversationTurn } from '../dto/ai.dto';
import { PromptBuilderService } from './prompt-builder.service';

const DEFAULT_GEMINI_MODEL = 'gemini-2.5-flash';
const DEFAULT_TEMPERATURE = 0.2;
const VOICE_MAX_OUTPUT_TOKENS = 4096;
const TITLE_MAX_OUTPUT_TOKENS = 24;
const REQUEST_TIMEOUT_MS = 30_000;
const GEMINI_API_BASE =
  'https://generativelanguage.googleapis.com/v1beta/models';

interface GeminiGenerateResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>;
    };
    finishReason?: string;
  }>;
}

@Injectable()
export class GeminiClient {
  private readonly logger = new Logger(GeminiClient.name);
  private readonly model: string;
  private readonly apiKey: string;

  constructor(
    private readonly configService: ConfigService,
    private readonly promptBuilderService: PromptBuilderService,
  ) {
    this.model = this.configService.get<string>(envEnum.GEMINI_MODEL) ?? DEFAULT_GEMINI_MODEL;
    this.apiKey = this.configService.get<string>(envEnum.GEMINI_API_KEY)!;
  }

  async generateForText(
    context: AiPromptContext,
    textQuery: string,
  ): Promise<string | null> {
    const systemInstruction = buildAssistantSystemPrompt(context);
    const url = `${GEMINI_API_BASE}/${this.model}:generateContent?key=${this.apiKey}`;

    try {
      const response = await this.fetchWithTimeout(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: systemInstruction }],
          },
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: this.promptBuilderService.buildVoiceUserMessage(textQuery),
                },
              ],
            },
          ],
          generationConfig: {
            temperature: DEFAULT_TEMPERATURE,
          },
        }),
      });

      if (!response.ok) {
        const errorBody = await response.text();
        this.logger.error(
          `Gemini inference failed: ${response.status} ${errorBody}`,
        );
        return null;
      }

      const data = (await response.json()) as GeminiGenerateResponse;
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      return text || null;
    } catch (error) {
      this.logger.error(
        `Gemini request error: ${error instanceof Error ? error.message : String(error)}`,
      );
      return null;
    }
  }

  async generateForVoice(
    context: AiPromptContext,
    textQuery: string,
    language: LanguageEnum,
    history: AiConversationTurn[] = [],
  ): Promise<string | null> {
    const systemInstruction = this.promptBuilderService.buildVoiceSystemPrompt({
      context,
      language,
      hasHistory: history.length > 0,
    });
    const userMessage = this.promptBuilderService.buildVoiceUserMessage(textQuery);
    const url = `${GEMINI_API_BASE}/${this.model}:generateContent?key=${this.apiKey}`;

    const contents = [
      ...history.map((turn) => ({
        role: turn.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: turn.content }],
      })),
      {
        role: 'user',
        parts: [{ text: userMessage }],
      },
    ];

    try {
      const response = await this.fetchWithTimeout(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: systemInstruction }],
          },
          contents,
          generationConfig: {
            temperature: DEFAULT_TEMPERATURE,
            maxOutputTokens: VOICE_MAX_OUTPUT_TOKENS,
            responseMimeType: 'application/json',
          },
        }),
      });

      if (!response.ok) {
        const errorBody = await response.text();
        this.logger.error(
          `Gemini voice inference failed: ${response.status} ${errorBody}`,
        );
        return null;
      }

      const data = (await response.json()) as GeminiGenerateResponse;
      const candidate = data.candidates?.[0];
      const text = candidate?.content?.parts?.[0]?.text?.trim();

      return text || null;
    } catch (error) {
      this.logger.error(
        `Gemini voice request error: ${error instanceof Error ? error.message : String(error)}`,
      );
      return null;
    }
  }

  async generateConversationTitle(question: string): Promise<string | null> {
    const trimmed = question.trim();
    if (!trimmed) {
      return null;
    }

    const url = `${GEMINI_API_BASE}/${this.model}:generateContent?key=${this.apiKey}`;

    try {
      const response = await this.fetchWithTimeout(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: [
                    'Create a short chat title for this maternal health question from a Nigerian mother.',
                    'Rules:',
                    '- Write the title in the SAME language as the question (Yoruba, Igbo, Hausa, or English).',
                    '- Do NOT translate the title to English unless the question is in English.',
                    '- Use 6 words or fewer.',
                    '- Return only the title text — no quotes, labels, or trailing punctuation.',
                    `Question: ${trimmed}`,
                  ].join('\n'),
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.2,
           // maxOutputTokens: TITLE_MAX_OUTPUT_TOKENS,
          },
        }),
      });

      if (!response.ok) {
        const errorBody = await response.text();
        this.logger.error(
          `Gemini conversation title failed: ${response.status} ${errorBody}`,
        );
        return null;
      }

      const data = (await response.json()) as GeminiGenerateResponse;
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      return text || null;
    } catch (error) {
      this.logger.error(
        `Gemini conversation title error: ${error instanceof Error ? error.message : String(error)}`,
      );
      return null;
    }
  }

  private async fetchWithTimeout(
    url: string,
    init: RequestInit,
  ): Promise<Response> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      return await fetch(url, { ...init, signal: controller.signal });
    } finally {
      clearTimeout(timeout);
    }
  }
}
