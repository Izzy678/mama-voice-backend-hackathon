import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import type { AiConversationTurn } from '../../ai/dto/ai.dto';
import { AiService } from '../../ai/service/ai.service';
import { ConversationService } from '../../conversation/service/conversation.service';
import { ConversationInputType } from '../../conversation/enum/conversation.enum';
import { FileService } from '../../file/service/file.service';
import { UserService } from '../../user/service/user.service';
import { LanguageEnum } from '../../user/enum/user.enum';
import { VOICE_STT_MIN_CONFIDENCE } from '../constants/voice-audio.constants';
import { resolveEffectiveLanguage } from '../constants/resolve-detected-language';
import { SttService } from './stt.service';
import { TtsService } from './tts.service';
import type {
  UploadedVoiceFile,
  VoiceQueryOptions,
  VoiceQueryResponse,
  VoiceTextQueryResponse,
} from '../dto/voice.dto';

@Injectable()
export class VoiceService {
  private readonly logger = new Logger(VoiceService.name);

  constructor(
    private readonly aiService: AiService,
    private readonly userService: UserService,
    private readonly fileService: FileService,
    private readonly ttsService: TtsService,
    private readonly sttService: SttService,
    private readonly conversationService: ConversationService,
  ) {}

  async audioQuery(
    userId: string,
    file: UploadedVoiceFile,
    options: VoiceQueryOptions = {},
  ): Promise<VoiceQueryResponse> {
    const profileLanguage = await this.resolveUserLanguage(userId);

    const sttResult = await this.sttService.transcribe(
      file.buffer,
      file.mimetype,
      profileLanguage,
    );

    if (!sttResult?.transcript.trim()) {
      throw new BadRequestException(
        'Could not understand the audio. Please speak again.',
      );
    }

    if (sttResult.confidence < VOICE_STT_MIN_CONFIDENCE) {
      throw new BadRequestException(
        'Audio was unclear. Please speak again clearly.',
      );
    }

    const effectiveLanguage = resolveEffectiveLanguage(
      profileLanguage,
      sttResult.detectedLanguage,
      sttResult.languageConfidence,
    );

    if (effectiveLanguage !== profileLanguage) {
      this.logger.log(
        `audioQuery userId=${userId} using detected language=${effectiveLanguage} instead of profileLanguage=${profileLanguage}`,
      );
    }

    const response = await this.buildVoiceResponse(
      userId,
      sttResult.transcript,
      effectiveLanguage,
      profileLanguage,
      sttResult.detectedLanguage,
      {
        conversationId: options.conversationId,
        inputType: ConversationInputType.Voice,
        sttConfidence: sttResult.confidence,
      },
    );

    return {
      ...response,
      transcript: sttResult.transcript,
      sttConfidence: sttResult.confidence,
    };
  }

  async textQuery(
    userId: string,
    textQuery: string,
    options: VoiceQueryOptions = {},
  ): Promise<VoiceTextQueryResponse> {
    const profileLanguage = await this.resolveUserLanguage(userId);

    const detection = await this.sttService.detectTextLanguage(
      textQuery,
      profileLanguage,
    );

    const effectiveLanguage = resolveEffectiveLanguage(
      profileLanguage,
      detection?.detectedLanguage ?? null,
      detection?.languageConfidence ?? 0,
    );

    if (effectiveLanguage !== profileLanguage) {
      this.logger.log(
        `textQuery userId=${userId} using detected language=${effectiveLanguage} instead of profileLanguage=${profileLanguage}`,
      );
    }

    return this.buildVoiceResponse(
      userId,
      textQuery,
      effectiveLanguage,
      profileLanguage,
      detection?.detectedLanguage ?? null,
      {
        conversationId: options.conversationId,
        inputType: ConversationInputType.Text,
      },
    );
  }

  private async buildVoiceResponse(
    userId: string,
    textQuery: string,
    language: LanguageEnum,
    profileLanguage: LanguageEnum,
    detectedLanguage: LanguageEnum | null,
    options: {
      conversationId?: string;
      inputType: ConversationInputType;
      sttConfidence?: number | null;
    },
  ): Promise<VoiceTextQueryResponse> {
    const conversation = await this.conversationService.resolveConversation(
      userId,
      options.conversationId,
    );

    const history = await this.conversationService.getHistoryForAi(
      conversation.id,
    );

    const aiHistory: AiConversationTurn[] = history.map((turn) => ({
      role: turn.role,
      content: turn.content,
    }));

    const aiResponse = await this.aiService.queryForVoice(
      userId,
      textQuery,
      language,
      aiHistory,
    );

    const { assistantMessageId } = await this.conversationService.appendExchange(
      conversation.id,
      {
        content: textQuery,
        inputType: options.inputType,
        language: detectedLanguage ?? language,
        sttConfidence: options.sttConfidence ?? null,
      },
      {
        content: aiResponse.spokenResponseEnglish,
        spokenResponse: aiResponse.spokenResponse,
        language,
        riskLevel: aiResponse.riskLevel,
        audioUrl: null,
        audioContentType: null,
      },
    );

    void this.synthesizeAndAttachAudio(
      userId,
      assistantMessageId,
      aiResponse.spokenResponse,
      language,
    );

    return {
      spokenResponse: aiResponse.spokenResponse,
      spokenResponseEnglish: aiResponse.spokenResponseEnglish,
      riskLevel: aiResponse.riskLevel,
      isDangerSign: aiResponse.isDangerSign,
      language,
      profileLanguage,
      detectedLanguage,
      conversationId: conversation.id,
      assistantMessageId,
      audioUrl: null,
      audioContentType: null,
    };
  }

  private async synthesizeAndAttachAudio(
    userId: string,
    assistantMessageId: string,
    spokenResponse: string,
    language: LanguageEnum,
  ): Promise<void> {
    try {
      const ttsResult = await this.ttsService.synthesize(
        spokenResponse,
        language,
      );

      if (!ttsResult.audioBuffer) {
        this.logger.warn(
          `TTS produced no audio for message=${assistantMessageId}`,
        );
        await this.conversationService.updateMessageAudio(
          assistantMessageId,
          null,
          'failed',
        );
        return;
      }

      const audioUrl = await this.fileService.uploadAudioBuffer(
        ttsResult.audioBuffer,
        ttsResult.audioContentType ?? 'audio/mpeg',
        { userId },
      );

      if (!audioUrl) {
        this.logger.warn(
          `Audio upload failed for message=${assistantMessageId}`,
        );
        await this.conversationService.updateMessageAudio(
          assistantMessageId,
          null,
          'failed',
        );
        return;
      }

      await this.conversationService.updateMessageAudio(
        assistantMessageId,
        audioUrl,
        ttsResult.audioContentType ?? 'audio/mpeg',
      );
    } catch (error) {
      this.logger.error(
        `Background TTS failed for message=${assistantMessageId}: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
      await this.conversationService.updateMessageAudio(
        assistantMessageId,
        null,
        'failed',
      );
    }
  }

  private async resolveUserLanguage(userId: string): Promise<LanguageEnum> {
    const user = await this.userService.find({ id: userId });
    if (!user?.language) {
      throw new BadRequestException(
        'Profile language is not set. Please complete your profile first.',
      );
    }

    return user.language;
  }
}
