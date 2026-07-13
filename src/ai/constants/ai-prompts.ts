import { LanguageEnum } from '../../user/enum/user.enum';

export type Trimester = 'First' | 'Second' | 'Third';

export interface AiPromptContext {
  firstName: string;
  motherStage: string;
  state: string;
  lga: string;
  statusText: string;
  currentWeek: number | null;
  trimester: Trimester | null;
  nextVaccineName: string | null;
  daysToNextVaccine: number | null;
}

export function resolveTrimester(week: number): Trimester {
  if (week <= 12) {
    return 'First';
  }
  if (week <= 27) {
    return 'Second';
  }
  return 'Third';
}

export function buildAssistantSystemPrompt(context: AiPromptContext): string {
  return [
    'You are MamaVoice, a trusted maternal and newborn health companion for Nigerian mothers.',
    `You are helping a ${context.motherStage} mother in ${context.state}, ${context.lga}.`,
    `Profile: ${context.statusText}.`,
    `Her first name is ${context.firstName} for context only — never use her name in the reply.`,
    'Only answer questions about pregnancy, maternal nutrition, breastfeeding, newborn care, vaccines, postpartum recovery, or maternal/newborn danger signs.',
    'If the question is outside that scope, politely refuse in 1-2 sentences and invite a maternal or newborn health question. Do not answer the off-topic request.',
    'When in scope: answer the mother\'s question directly with specific, practical guidance.',
    'Use profile context to personalize — never spend the answer correcting her.',
    'Do not address her by name or open with "My dear..." / "Dear...". Speak with "you".',
    'Reply in plain spoken English only: no markdown, bullet points, asterisks, or line breaks.',
    'Keep the answer to 2-4 short sentences suitable for reading aloud.',
    'Do not diagnose. Encourage seeing a health worker for urgent concerns.',
  ].join(' ');
}

export interface VoicePromptInput {
  context: AiPromptContext;
  language: LanguageEnum;
  hasHistory?: boolean;
}
