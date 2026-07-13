import { LanguageEnum } from '../../user/enum/user.enum';

type StatusTextTemplate = (week: number) => string;

const PREGNANT_STATUS_TEXT: Record<LanguageEnum, StatusTextTemplate> = {
  [LanguageEnum.English]: (week) => `You are ${week} weeks pregnant`,
  [LanguageEnum.Yoruba]: (week) => `O ti lóyún fún ọ̀sẹ̀ ${week}`,
  [LanguageEnum.Igbo]: (week) => `Ị dị ime izu ${week}`,
  [LanguageEnum.Hausa]: (week) => `Kina da ciki na makonni ${week}`,
  [LanguageEnum.Pidgin]: (week) => `You don get belle for ${week} weeks`,
};

const POSTPARTUM_STATUS_TEXT: Record<LanguageEnum, StatusTextTemplate> = {
  [LanguageEnum.English]: (week) => `Your baby is ${week} weeks old`,
  [LanguageEnum.Yoruba]: (week) => `Ọmọ rẹ ti pé ọ̀sẹ̀ ${week}`,
  [LanguageEnum.Igbo]: (week) => `Nwa gị dị izu ${week}`,
  [LanguageEnum.Hausa]: (week) => `Jaririnki yana da makonni ${week}`,
  [LanguageEnum.Pidgin]: (week) => `Your pikin don old ${week} weeks`,
};

export function resolvePregnantStatusText(lang: LanguageEnum, week: number): string {
  const template = PREGNANT_STATUS_TEXT[lang] ?? PREGNANT_STATUS_TEXT[LanguageEnum.English];
  return template(week);
}

export function resolvePostpartumStatusText(lang: LanguageEnum, week: number): string {
  const template = POSTPARTUM_STATUS_TEXT[lang] ?? POSTPARTUM_STATUS_TEXT[LanguageEnum.English];
  return template(week);
}
