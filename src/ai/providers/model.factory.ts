import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ChatAnthropic } from '@langchain/anthropic';
import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import type { BaseChatModel } from '@langchain/core/language_models/chat_models';
import { envEnum } from '../../utils/enum/env.enum';
import { AiProviderEnum } from '../enum/ai.enum';
import {
  DEFAULT_AI_TEMPERATURE,
  DEFAULT_ANTHROPIC_MODEL,
  DEFAULT_GEMINI_MODEL,
} from '../config/ai-model.config';

export interface CreateModelOptions {
  temperature?: number;
  maxOutputTokens?: number;
}

export interface ChatModelPair {
  primary: BaseChatModel;
  fallback: BaseChatModel | null;
}

@Injectable()
export class ModelFactory {
  private readonly logger = new Logger(ModelFactory.name);
  private readonly geminiApiKey;
  private readonly anthropicApiKey;

  constructor(private readonly configService: ConfigService) {
    this.geminiApiKey = this.configService.get<string>(envEnum.GEMINI_API_KEY)!;
    this.anthropicApiKey = this.configService.get<string>(envEnum.ANTHROPIC_API_KEY)!;
  }

  /** Multimodal STT needs a Google model that accepts audio. */
  createMultimodalModel(options: CreateModelOptions = {}): BaseChatModel {
    return this.buildGoogleModel(AiProviderEnum.Google);
  }

  createChatModel(provider: AiProviderEnum, options: CreateModelOptions = {}): BaseChatModel {
    return this.buildModel(provider);
  }

  private buildModel(
    provider: AiProviderEnum,
    model?: string
  ): BaseChatModel {
    if (provider === AiProviderEnum.Anthropic) {
      return this.buildAnthropicModel(model ?? DEFAULT_ANTHROPIC_MODEL);
    }
    return this.buildGoogleModel(model ?? DEFAULT_GEMINI_MODEL);
  }

  private buildGoogleModel(
    model: string,
  ): ChatGoogleGenerativeAI {


    return new ChatGoogleGenerativeAI({
      apiKey: this.geminiApiKey,
      model,
      temperature: DEFAULT_AI_TEMPERATURE,
      // maxOutputTokens: options.maxOutputTokens,
      maxRetries: 2,
    });
  }

  private buildAnthropicModel(
    model: string,
  ): ChatAnthropic {


    return new ChatAnthropic({
      apiKey: this.anthropicApiKey,
      model,
      temperature: DEFAULT_AI_TEMPERATURE,
      //  maxTokens: ,
      maxRetries: 2,
    });
  }
}
