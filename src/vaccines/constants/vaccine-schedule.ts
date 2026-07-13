import { LanguageEnum } from '../../user/enum/user.enum';

export interface VaccineScheduleEntry {
  vaccineId: string;
  vaccineName: Record<LanguageEnum, string>;
  weekAge: number;
  dueDateString: Record<LanguageEnum, string>;
}

function name(
  english: string,
  yoruba: string,
  igbo: string,
  hausa: string,
  pidgin: string,
): Record<LanguageEnum, string> {
  return {
    [LanguageEnum.English]: english,
    [LanguageEnum.Yoruba]: yoruba,
    [LanguageEnum.Igbo]: igbo,
    [LanguageEnum.Hausa]: hausa,
    [LanguageEnum.Pidgin]: pidgin,
  };
}

export const NIGERIA_VACCINE_SCHEDULE: VaccineScheduleEntry[] = [
  {
    vaccineId: 'vax-0',
    vaccineName: name(
      'BCG, OPV 0 & Hepatitis B',
      'BCG, OPV 0 àti Hepatitis B',
      'BCG, OPV 0 na Hepatitis B',
      'BCG, OPV 0 da Hepatitis B',
      'BCG, OPV 0 & Hepatitis B',
    ),
    weekAge: 0,
    dueDateString: name(
      'At Birth',
      'Ìgbà Ìbí',
      'Oge Ọmụmụ',
      'Lokacin Haihuwa',
      'When dem born the pikin',
    ),
  },
  {
    vaccineId: 'vax-6',
    vaccineName: name(
      'Penta 1, OPV 1, PCV 1 & Rotavirus 1',
      'Penta 1, OPV 1, PCV 1 àti Rotavirus 1',
      'Penta 1, OPV 1, PCV 1 na Rotavirus 1',
      'Penta 1, OPV 1, PCV 1 da Rotavirus 1',
      'Penta 1, OPV 1, PCV 1 & Rotavirus 1',
    ),
    weekAge: 6,
    dueDateString: name(
      '6 Weeks',
      'Ọ̀sẹ̀ Mẹ́fà',
      'Izu Isii',
      'Makonni Shida',
      'When e reach 6 weeks',
    ),
  },
  {
    vaccineId: 'vax-10',
    vaccineName: name(
      'Penta 2, OPV 2, PCV 2 & Rotavirus 2',
      'Penta 2, OPV 2, PCV 2 àti Rotavirus 2',
      'Penta 2, OPV 2, PCV 2 na Rotavirus 2',
      'Penta 2, OPV 2, PCV 2 da Rotavirus 2',
      'Penta 2, OPV 2, PCV 2 & Rotavirus 2',
    ),
    weekAge: 10,
    dueDateString: name(
      '10 Weeks',
      'Ọ̀sẹ̀ Mẹ́wàá',
      'Izu Iri',
      'Makonni Goma',
      'When e reach 10 weeks',
    ),
  },
  {
    vaccineId: 'vax-14',
    vaccineName: name(
      'Penta 3, OPV 3 & PCV 3',
      'Penta 3, OPV 3 àti PCV 3',
      'Penta 3, OPV 3 na PCV 3',
      'Penta 3, OPV 3 da PCV 3',
      'Penta 3, OPV 3 & PCV 3',
    ),
    weekAge: 14,
    dueDateString: name(
      '14 Weeks',
      'Ọ̀sẹ̀ Mẹ́rìnlá',
      'Izu Iri na Anọ',
      'Makonni Sha Hudu',
      'When e reach 14 weeks',
    ),
  },
  {
    vaccineId: 'vax-26',
    vaccineName: name(
      'Vitamin A (1st dose)',
      'Vitamin A (Ìwọ̀n Àkọ́kọ́)',
      'Vitamin A (Ọgwụ Mbụ)',
      'Vitamin A (Kashi na Farko)',
      'Vitamin A (first dose)',
    ),
    weekAge: 26,
    dueDateString: name(
      '6 Months',
      'Oṣù Mẹ́fà',
      'Ọnwa Isii',
      'Watanni Shida',
      'When e reach 6 months',
    ),
  },
  {
    vaccineId: 'vax-36',
    vaccineName: name(
      'Measles-Rubella 1 & Yellow Fever',
      'Measles-Rubella 1 àti Ibà Ofeefee',
      'Measles-Rubella 1 na Iba Odo Odo',
      'Measles-Rubella 1 da Zazzabin Rawaya',
      'Measles-Rubella 1 & Yellow Fever',
    ),
    weekAge: 36,
    dueDateString: name(
      '9 Months',
      'Oṣù Mẹ́sàn án',
      'Ọnwa Itoolu',
      'Watanni Tara',
      'When e reach 9 months',
    ),
  },
  {
    vaccineId: 'vax-52',
    vaccineName: name(
      'Vitamin A (2nd dose)',
      'Vitamin A (Ìwọ̀n Kejì)',
      'Vitamin A (Ọgwụ Nke Abụọ)',
      'Vitamin A (Kashi na Biyu)',
      'Vitamin A (second dose)',
    ),
    weekAge: 52,
    dueDateString: name(
      '12 Months',
      'Oṣù Méjìlá',
      'Ọnwa Iri na Abụọ',
      'Watanni Goma Sha Biyu',
      'When e reach 12 months',
    ),
  },
  {
    vaccineId: 'vax-60',
    vaccineName: name(
      'Measles-Rubella 2',
      'Measles-Rubella 2',
      'Measles-Rubella 2',
      'Measles-Rubella 2',
      'Measles-Rubella 2',
    ),
    weekAge: 60,
    dueDateString: name(
      '15 Months',
      'Oṣù Mẹ́ẹ̀ẹ́dógún',
      'Ọnwa Iri na Ise',
      'Watanni Goma Sha Biyar',
      'When e reach 15 months',
    ),
  },
];

export function resolveVaccineName(
  entry: VaccineScheduleEntry,
  lang: LanguageEnum,
): string {
  return entry.vaccineName[lang] ?? entry.vaccineName[LanguageEnum.English];
}

export function resolveDueDateString(
  entry: VaccineScheduleEntry,
  lang: LanguageEnum,
): string {
  return entry.dueDateString[lang] ?? entry.dueDateString[LanguageEnum.English];
}

export function findScheduleEntry(
  vaccineId: string,
): VaccineScheduleEntry | undefined {
  return NIGERIA_VACCINE_SCHEDULE.find((entry) => entry.vaccineId === vaccineId);
}
