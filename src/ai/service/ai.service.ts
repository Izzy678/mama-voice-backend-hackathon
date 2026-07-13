import { Injectable, Logger } from '@nestjs/common';
import {
  AIMessage,
  HumanMessage,
  SystemMessage,
  type BaseMessage,
} from '@langchain/core/messages';
import type { BaseChatModel } from '@langchain/core/language_models/chat_models';
import { AiContextService } from './ai-context.service';
import { PromptBuilderService } from './prompt-builder.service';
import { ModelFactory } from '../providers/model.factory';
import type {
  AiConversationTurn,
  AiQueryResponse,
  AiVoiceQueryResponse,
} from '../dto/ai.dto';
import { AiRiskLevel } from '../enum/ai.enum';
import { LanguageEnum } from '../../user/enum/user.enum';
import { buildAssistantSystemPrompt } from '../constants/ai-prompts';
import {
  TITLE_MAX_OUTPUT_TOKENS,
  VOICE_MAX_OUTPUT_TOKENS,
} from '../config/ai-model.config';
import {
  languageDetectionSchema,
  sttResponseSchema,
  voiceResponseSchema,
} from '../schemas/ai.schemas';
import { MATERNAL_HEALTH_STT_VOCABULARY } from '../../voice/constants/stt.constants';
import { normalizeDetectedLanguage } from '../../voice/constants/resolve-detected-language';
import type {
  LanguageDetectionResult,
  SttResult,
} from '../../voice/dto/voice.dto';
import { AiProviderEnum } from '../enum/ai.enum';
import { normalizeSpokenText } from '../utils/normalize-spoken-text';

const UNAVAILABLE_FALLBACK =
  'I am unable to answer right now. For urgent concerns, please contact your health worker or visit the nearest facility.';

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);

  constructor(
    private readonly aiContextService: AiContextService,
    private readonly promptBuilderService: PromptBuilderService,
    private readonly modelFactory: ModelFactory,
  ) {}

  async query(userId: string, textQuery: string): Promise<AiQueryResponse> {
    const context = await this.aiContextService.buildContext(userId);
    const messages = [
      new SystemMessage(buildAssistantSystemPrompt(context)),
      new HumanMessage(
        this.promptBuilderService.buildVoiceUserMessage(textQuery),
      ),
    ];

    try {
      const response = await this.invokeWithFallback((model) =>
        model.invoke(messages),
      );
      const text = this.messageText(response)?.trim();
      return {
        aiResponseText: text || UNAVAILABLE_FALLBACK,
        isDangerSign: false,
      };
    } catch (error) {
      this.logger.error(
        `AI text query failed: ${error instanceof Error ? error.message : String(error)}`,
      );
      return {
        aiResponseText: UNAVAILABLE_FALLBACK,
        isDangerSign: false,
      };
    }
  }

  async queryForVoice(
    userId: string,
    textQuery: string,
    language: LanguageEnum,
    history: AiConversationTurn[] = [],
  ): Promise<AiVoiceQueryResponse> {
    const context = await this.aiContextService.buildContext(userId);
    const systemInstruction = this.promptBuilderService.buildVoiceSystemPrompt({
      context,
      language,
      hasHistory: history.length > 0,
    });
    const userMessage =
      this.promptBuilderService.buildVoiceUserMessage(textQuery);

    const messages: BaseMessage[] = [
      new SystemMessage(systemInstruction),
      ...history.map((turn) =>
        turn.role === 'assistant'
          ? new AIMessage(turn.content)
          : new HumanMessage(turn.content),
      ),
      new HumanMessage(userMessage),
    ];

    try {
      const parsed = await this.invokeWithFallback(
        (model) =>
          model.withStructuredOutput(voiceResponseSchema).invoke(messages),
        { maxOutputTokens: VOICE_MAX_OUTPUT_TOKENS },
      );

      return {
        spokenResponse: normalizeSpokenText(
          parsed.spokenResponse || UNAVAILABLE_FALLBACK,
        ),
        spokenResponseEnglish: normalizeSpokenText(
          parsed.spokenResponseEnglish || UNAVAILABLE_FALLBACK,
        ),
        riskLevel: parsed.riskLevel || AiRiskLevel.LOW,
        isDangerSign: false,
      };
    } catch (error) {
      this.logger.error(
        `AI voice query failed: ${error instanceof Error ? error.message : String(error)}`,
      );
      return {
        spokenResponse: UNAVAILABLE_FALLBACK,
        spokenResponseEnglish: UNAVAILABLE_FALLBACK,
        riskLevel: AiRiskLevel.LOW,
        isDangerSign: false,
      };
    }
  }

  async generateConversationTitle(question: string): Promise<string | null> {
    const trimmed = question.trim();
    if (!trimmed) {
      return null;
    }

    const messages = [
      new HumanMessage(
        [
          'Create a short chat title for this maternal health question from a Nigerian mother.',
          'Rules:',
          '- Write the title in the SAME language as the question (Yoruba, Igbo, Hausa, Pidgin, or English).',
          '- Do NOT translate the title to English unless the question is in English.',
          '- Use 6 words or fewer.',
          '- Return only the title text — no quotes, labels, or trailing punctuation.',
          `Question: ${trimmed}`,
        ].join('\n'),
      ),
    ];

    try {
      const response = await this.invokeWithFallback(
        (model) => model.invoke(messages),
        { temperature: 0.2, maxOutputTokens: TITLE_MAX_OUTPUT_TOKENS },
      );
      return this.messageText(response)?.trim() || null;
    } catch (error) {
      this.logger.error(
        `AI conversation title failed: ${error instanceof Error ? error.message : String(error)}`,
      );
      return null;
    }
  }

  async detectTextLanguage(
    text: string,
    profileLanguage: LanguageEnum,
  ): Promise<LanguageDetectionResult | null> {
    const messages = [
      new HumanMessage(
        [
          `Detect the primary language of this maternal health text query from a Nigerian mother.`,
          `Languages: Yoruba, Igbo, Hausa, Pidgin, English.`,
          `Pidgin means Nigerian Pidgin (Naija) — e.g. wetin, dey, abeg, no be, how far, una, wahala — NOT standard English.`,
          `If the text mixes Pidgin markers with English, prefer Pidgin over English.`,
          `The user's profile language is ${profileLanguage} — use as a hint only when unsure.`,
          `Query: ${text}`,
          `detectedLanguage must be one of: Yoruba, Igbo, Hausa, Pidgin, English.`,
          `languageConfidence is 0 to 1 for detectedLanguage.`,
        ].join(' '),
      ),
    ];

    try {
      const parsed = await this.invokeWithFallback(
        (model) =>
          model.withStructuredOutput(languageDetectionSchema).invoke(messages),
        { temperature: 0 },
      );

      return {
        detectedLanguage:
          normalizeDetectedLanguage(parsed.detectedLanguage) ??
          parsed.detectedLanguage,
        languageConfidence: parsed.languageConfidence,
      };
    } catch (error) {
      this.logger.error(
        `AI language detection failed: ${error instanceof Error ? error.message : String(error)}`,
      );
      return null;
    }
  }

  async transcribe(
    audio: Buffer,
    mimeType: string,
    language: LanguageEnum,
  ): Promise<SttResult | null> {
    const model = this.modelFactory.createMultimodalModel({ temperature: 0 });
    const structured = model.withStructuredOutput(sttResponseSchema);

    try {
      const parsed = await structured.invoke([
        new HumanMessage({
          content: [
            {
              type: 'media',
              mimeType,
              data: audio.toString('base64'),
            },
            {
              type: 'text',
              text: [
                `Transcribe maternal health voice queries from Nigerian mothers.`,
                `Detect the primary spoken language: Yoruba, Igbo, Hausa, Pidgin, or English.`,
                `Pidgin means Nigerian Pidgin (Naija) — e.g. wetin, dey, abeg, no be, how far, una, wahala — NOT standard English.`,
                `If speech mixes Pidgin markers with English, prefer Pidgin over English.`,
                `The user's profile language is ${language} — use as a hint only when unsure.`,
                `For Yoruba, use proper orthography and tone marks where possible (e.g. oúnjẹ, ọmọ, báwo).`,
                `For Pidgin, transcribe in natural Nigerian Pidgin spelling (not forced into standard English).`,
                `Likely vocabulary: ${MATERNAL_HEALTH_STT_VOCABULARY}.`,
                `detectedLanguage must be one of: Yoruba, Igbo, Hausa, Pidgin, English.`,
                `confidence is 0 to 1 for transcript accuracy — use below 0.6 if unsure about words.`,
                `languageConfidence is 0 to 1 for detectedLanguage.`,
                `If silent or unintelligible, return empty transcript with confidence 0.`,
              ].join(' '),
            },
          ],
        }),
      ]);

      return {
        transcript: parsed.transcript.trim(),
        confidence: parsed.confidence,
        detectedLanguage:
          normalizeDetectedLanguage(parsed.detectedLanguage) ??
          parsed.detectedLanguage,
        languageConfidence: parsed.languageConfidence,
      };
    } catch (error) {
      this.logger.error(
        `AI STT failed: ${error instanceof Error ? error.message : String(error)}`,
      );
      return null;
    }
  }

  private async invokeWithFallback<T>(
    run: (model: BaseChatModel) => Promise<T>,
    options?: { temperature?: number; maxOutputTokens?: number },
  ): Promise<T> {
    const fallback = this.modelFactory.createChatModel(AiProviderEnum.Google);
    const primary = this.modelFactory.createChatModel(AiProviderEnum.Anthropic);

    try {
      return await run(primary);
    } catch (error) {
      if (!fallback) {
        throw error;
      }
      this.logger.warn(
        `Primary AI model failed (${error instanceof Error ? error.message : String(error)}); trying fallback`,
      );
      return run(fallback);
    }
  }

  private messageText(response: unknown): string | null {
    console.log('messageText', response);
    if (!response || typeof response !== 'object') {
      return null;
    }

    const content = (response as { content?: unknown }).content;
    if (typeof content === 'string') {
      return content;
    }

    if (Array.isArray(content)) {
      return content
        .map((part) => {
          if (typeof part === 'string') {
            return part;
          }
          if (
            part &&
            typeof part === 'object' &&
            'text' in part &&
            typeof (part as { text?: unknown }).text === 'string'
          ) {
            return (part as { text: string }).text;
          }
          return '';
        })
        .join('')
        .trim();
    }

    return null;
  }
}
