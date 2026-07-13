import { z } from 'zod';
import { AiRiskLevel } from '../enum/ai.enum';
import { LanguageEnum } from '../../user/enum/user.enum';

export const voiceResponseSchema = z.object({
  spokenResponse: z.string(),
  spokenResponseEnglish: z.string(),
  riskLevel: z.enum(AiRiskLevel),
});

export type VoiceResponseSchema = z.infer<typeof voiceResponseSchema>;

export const languageDetectionSchema = z.object({
  detectedLanguage: z.enum([
    LanguageEnum.Yoruba,
    LanguageEnum.Igbo,
    LanguageEnum.Hausa,
    LanguageEnum.English,
    LanguageEnum.Pidgin,
  ]),
  languageConfidence: z.number().min(0).max(1),
});

export type LanguageDetectionSchema = z.infer<typeof languageDetectionSchema>;

export const sttResponseSchema = z.object({
  transcript: z.string(),
  confidence: z.number().min(0).max(1),
  detectedLanguage: z.enum([
    LanguageEnum.Yoruba,
    LanguageEnum.Igbo,
    LanguageEnum.Hausa,
    LanguageEnum.English,
    LanguageEnum.Pidgin,
  ]),
  languageConfidence: z.number().min(0).max(1),
});

export type SttResponseSchema = z.infer<typeof sttResponseSchema>;
