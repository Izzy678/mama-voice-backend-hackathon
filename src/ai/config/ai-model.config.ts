import { AiProviderEnum } from '../enum/ai.enum';

export const DEFAULT_AI_PROVIDER = AiProviderEnum.Google;
export const DEFAULT_AI_MODEL = 'gemini-3.1-flash-lite';
export const DEFAULT_AI_FALLBACK_PROVIDER = AiProviderEnum.Google;
export const DEFAULT_AI_FALLBACK_MODEL = 'gemini-3.5-flash';
export const DEFAULT_ANTHROPIC_MODEL = 'claude-haiku-4-5-20251001';
export const DEFAULT_GEMINI_MODEL = 'gemini-2.5-flash';
export const DEFAULT_AI_TEMPERATURE = 0.2;
export const VOICE_MAX_OUTPUT_TOKENS = 4096;
export const TITLE_MAX_OUTPUT_TOKENS = 24;
