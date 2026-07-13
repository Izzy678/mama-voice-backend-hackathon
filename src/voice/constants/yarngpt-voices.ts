import { LanguageEnum } from '../../user/enum/user.enum';

export const YARNGPT_TTS_URL = 'https://yarngpt.ai/api/v1/tts';
export const YARNGPT_MAX_TEXT_LENGTH = 2000;

/** Single YarnGPT voice used for all languages. */
export const YARNGPT_DEFAULT_VOICE = 'Emma';

export const YARNGPT_VOICE_BY_LANGUAGE: Record<LanguageEnum, string> = {
  [LanguageEnum.English]: YARNGPT_DEFAULT_VOICE,
  [LanguageEnum.Yoruba]: YARNGPT_DEFAULT_VOICE,
  [LanguageEnum.Igbo]: YARNGPT_DEFAULT_VOICE,
  [LanguageEnum.Hausa]: YARNGPT_DEFAULT_VOICE,
  [LanguageEnum.Pidgin]: YARNGPT_DEFAULT_VOICE,
};

export function resolveYarngptVoice(_language: LanguageEnum): string {
  return YARNGPT_DEFAULT_VOICE;
}
