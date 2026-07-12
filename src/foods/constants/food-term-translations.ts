import { LanguageEnum } from '../../user/enum/user.enum';
import { FoodCategoryEnum } from '../enum/food.enum';

/**
 * Shared dictionary of short, recurring terms used in `FoodEntity.keyNutrients`
 * and `FoodEntity.pairsWellWith`.
 *
 * These are short phrases (nutrient names, paired-food/dish names) that repeat
 * heavily across the 30 seeded food items. Rather than storing a per-language
 * copy on every food item (which would duplicate the same handful of terms
 * dozens of times), we translate them once here and resolve them at read time
 * via `translateFoodTerm` / `translateFoodTerms`.
 *
 * Many Nigerian dish/food names (e.g. "Egusi", "Ogbono", "Garri", "Fufu",
 * "Jollof Rice") are already shared, nationally-recognised Nigerian-language
 * names and are intentionally kept identical across English/Yoruba/Igbo/Hausa
 * entries below rather than force-translated.
 */
export const FOOD_TERM_TRANSLATIONS: Record<string, Record<LanguageEnum, string>> = {
  // ── Nutrients ────────────────────────────────────────────────────────────
  Iron: {
    [LanguageEnum.English]: 'Iron',
    [LanguageEnum.Yoruba]: 'Iron (Irin fún Ẹ̀jẹ̀)',
    [LanguageEnum.Igbo]: 'Ígwè (Iron maka Ọbara)',
    [LanguageEnum.Hausa]: 'Baƙin Ƙarfe (Iron don Jini)',
  },
  Folate: {
    [LanguageEnum.English]: 'Folate',
    [LanguageEnum.Yoruba]: 'Folate (Vitamin B9 fún Ìdàgbàsókè Ọmọ)',
    [LanguageEnum.Igbo]: 'Folate (Vitamin B9 maka Uto Nwa)',
    [LanguageEnum.Hausa]: 'Folate (Vitamin B9 don Girman Jariri)',
  },
  'Vitamin A': {
    [LanguageEnum.English]: 'Vitamin A',
    [LanguageEnum.Yoruba]: 'Vitamin A (Fún Ojú àti Ara)',
    [LanguageEnum.Igbo]: 'Vitamin A (Maka Anya na Ahụ)',
    [LanguageEnum.Hausa]: 'Vitamin A (Don Ido da Jiki)',
  },
  'Vitamin C': {
    [LanguageEnum.English]: 'Vitamin C',
    [LanguageEnum.Yoruba]: 'Vitamin C (Fún Ìdènà Àìsàn)',
    [LanguageEnum.Igbo]: 'Vitamin C (Maka Nchekwa Ahụike)',
    [LanguageEnum.Hausa]: 'Vitamin C (Don Ƙarfin Garkuwar Jiki)',
  },
  Antioxidants: {
    [LanguageEnum.English]: 'Antioxidants',
    [LanguageEnum.Yoruba]: 'Àwọn Apààbò Ara (Antioxidants)',
    [LanguageEnum.Igbo]: 'Ihe Nchebe Ahụ (Antioxidants)',
    [LanguageEnum.Hausa]: 'Masu Kāriyar Jiki (Antioxidants)',
  },
  Fibre: {
    [LanguageEnum.English]: 'Fibre',
    [LanguageEnum.Yoruba]: 'Okun Ounjẹ (Fibre)',
    [LanguageEnum.Igbo]: 'Eriri Nri (Fibre)',
    [LanguageEnum.Hausa]: 'Fiber na Abinci',
  },
  Potassium: {
    [LanguageEnum.English]: 'Potassium',
    [LanguageEnum.Yoruba]: 'Potassium (Fún Ẹ̀jẹ̀ Rírọ̀)',
    [LanguageEnum.Igbo]: 'Potassium (Maka Nsogbu Nrịgbu Obi)',
    [LanguageEnum.Hausa]: 'Potassium (Don Hawan Jini)',
  },
  Calcium: {
    [LanguageEnum.English]: 'Calcium',
    [LanguageEnum.Yoruba]: 'Calcium (Fún Egungun)',
    [LanguageEnum.Igbo]: 'Calcium (Maka Ọkpụkpụ)',
    [LanguageEnum.Hausa]: 'Calcium (Don Ƙasusuwa)',
  },
  Protein: {
    [LanguageEnum.English]: 'Protein',
    [LanguageEnum.Yoruba]: 'Amuaradagba (Protein)',
    [LanguageEnum.Igbo]: 'Protein (Nri Ike Ahụ)',
    [LanguageEnum.Hausa]: 'Protein (Abincin Ƙarfi)',
  },
  'Healthy Fats': {
    [LanguageEnum.English]: 'Healthy Fats',
    [LanguageEnum.Yoruba]: 'Ọ̀rá Tó Dára (Healthy Fats)',
    [LanguageEnum.Igbo]: 'Abụba Dị Mma (Healthy Fats)',
    [LanguageEnum.Hausa]: 'Mai Mai Kyau (Healthy Fats)',
  },
  Zinc: {
    [LanguageEnum.English]: 'Zinc',
    [LanguageEnum.Yoruba]: 'Zinc (Fún Ara Líle)',
    [LanguageEnum.Igbo]: 'Zinc (Maka Ahụike)',
    [LanguageEnum.Hausa]: 'Zinc (Don Ƙarfin Jiki)',
  },
  Magnesium: {
    [LanguageEnum.English]: 'Magnesium',
    [LanguageEnum.Yoruba]: 'Magnesium (Fún Iṣan)',
    [LanguageEnum.Igbo]: 'Magnesium (Maka Akwara Ahụ)',
    [LanguageEnum.Hausa]: 'Magnesium (Don Jijiyoyi)',
  },
  'Omega-3 (DHA)': {
    [LanguageEnum.English]: 'Omega-3 (DHA)',
    [LanguageEnum.Yoruba]: 'Omega-3 (DHA) Fún Ọpọlọ Ọmọ',
    [LanguageEnum.Igbo]: 'Omega-3 (DHA) Maka Ụbụrụ Nwa',
    [LanguageEnum.Hausa]: 'Omega-3 (DHA) Don Kwakwalwar Jariri',
  },
  Iodine: {
    [LanguageEnum.English]: 'Iodine',
    [LanguageEnum.Yoruba]: 'Iodine (Fún Ẹ̀ṣẹ̀ Ọ̀rùn)',
    [LanguageEnum.Igbo]: 'Iodine (Maka Akpịrị)',
    [LanguageEnum.Hausa]: 'Iodine (Don Ƙwayar Wuya)',
  },
  Choline: {
    [LanguageEnum.English]: 'Choline',
    [LanguageEnum.Yoruba]: 'Choline (Fún Ọpọlọ Ọmọ)',
    [LanguageEnum.Igbo]: 'Choline (Maka Ụbụrụ Nwa)',
    [LanguageEnum.Hausa]: 'Choline (Don Kwakwalwar Jariri)',
  },
  'Vitamin D': {
    [LanguageEnum.English]: 'Vitamin D',
    [LanguageEnum.Yoruba]: 'Vitamin D (Fún Egungun)',
    [LanguageEnum.Igbo]: 'Vitamin D (Maka Ọkpụkpụ)',
    [LanguageEnum.Hausa]: 'Vitamin D (Don Ƙasusuwa)',
  },
  'Niacin (B3)': {
    [LanguageEnum.English]: 'Niacin (B3)',
    [LanguageEnum.Yoruba]: 'Niacin (Vitamin B3)',
    [LanguageEnum.Igbo]: 'Niacin (Vitamin B3)',
    [LanguageEnum.Hausa]: 'Niacin (Vitamin B3)',
  },
  Phosphorus: {
    [LanguageEnum.English]: 'Phosphorus',
    [LanguageEnum.Yoruba]: 'Phosphorus (Fún Egungun)',
    [LanguageEnum.Igbo]: 'Phosphorus (Maka Ọkpụkpụ)',
    [LanguageEnum.Hausa]: 'Phosphorus (Don Ƙasusuwa)',
  },
  'Vitamin B12': {
    [LanguageEnum.English]: 'Vitamin B12',
    [LanguageEnum.Yoruba]: 'Vitamin B12 (Fún Ẹ̀jẹ̀)',
    [LanguageEnum.Igbo]: 'Vitamin B12 (Maka Ọbara)',
    [LanguageEnum.Hausa]: 'Vitamin B12 (Don Jini)',
  },
  Carbohydrates: {
    [LanguageEnum.English]: 'Carbohydrates',
    [LanguageEnum.Yoruba]: 'Kaabohaidireeti (Carbohydrates)',
    [LanguageEnum.Igbo]: 'Carbohydrate (Maka Ike Ahụ)',
    [LanguageEnum.Hausa]: 'Carbohydrate (Ƙarfin Jiki)',
  },
  Probiotics: {
    [LanguageEnum.English]: 'Probiotics',
    [LanguageEnum.Yoruba]: 'Kòkòrò Tó Dára Fún Ikùn (Probiotics)',
    [LanguageEnum.Igbo]: 'Nje Dị Mma Maka Afọ (Probiotics)',
    [LanguageEnum.Hausa]: 'Ƙwayoyin Cuta Masu Kyau (Probiotics)',
  },
  Energy: {
    [LanguageEnum.English]: 'Energy',
    [LanguageEnum.Yoruba]: 'Agbára',
    [LanguageEnum.Igbo]: 'Ike',
    [LanguageEnum.Hausa]: 'Ƙarfi',
  },
  'Fibre (beta-glucan)': {
    [LanguageEnum.English]: 'Fibre (beta-glucan)',
    [LanguageEnum.Yoruba]: 'Okun Ounjẹ (Beta-Glucan)',
    [LanguageEnum.Igbo]: 'Eriri Nri (Beta-Glucan)',
    [LanguageEnum.Hausa]: 'Fiber (Beta-Glucan)',
  },
  'B Vitamins': {
    [LanguageEnum.English]: 'B Vitamins',
    [LanguageEnum.Yoruba]: 'Àwọn Vitamin B',
    [LanguageEnum.Igbo]: 'Vitamin B Dị Iche Iche',
    [LanguageEnum.Hausa]: 'Bitamin B',
  },
  'Vitamin B6': {
    [LanguageEnum.English]: 'Vitamin B6',
    [LanguageEnum.Yoruba]: 'Vitamin B6 (Fún Ríru Inú)',
    [LanguageEnum.Igbo]: 'Vitamin B6 (Maka Ọgbụgbọ)',
    [LanguageEnum.Hausa]: 'Vitamin B6 (Don Tashin Zuciya)',
  },
  'Vitamin A (yellow garri)': {
    [LanguageEnum.English]: 'Vitamin A (yellow garri)',
    [LanguageEnum.Yoruba]: 'Vitamin A (Nínú Gaari Yẹlò)',
    [LanguageEnum.Igbo]: 'Vitamin A (Dị Na Garri Odo Odo)',
    [LanguageEnum.Hausa]: 'Vitamin A (Cikin Garri Mai Rawaya)',
  },
  Hydration: {
    [LanguageEnum.English]: 'Hydration',
    [LanguageEnum.Yoruba]: 'Omi Tó Pọ̀ Nínú Ara',
    [LanguageEnum.Igbo]: 'Mmiri Ahụ',
    [LanguageEnum.Hausa]: 'Ruwan Jiki',
  },
  Lycopene: {
    [LanguageEnum.English]: 'Lycopene',
    [LanguageEnum.Yoruba]: 'Lycopene (Apààbò Ara)',
    [LanguageEnum.Igbo]: 'Lycopene (Ihe Nchebe Ahụ)',
    [LanguageEnum.Hausa]: 'Lycopene (Mai Kāriyar Jiki)',
  },
  'Vitamin A (beta-carotene)': {
    [LanguageEnum.English]: 'Vitamin A (beta-carotene)',
    [LanguageEnum.Yoruba]: 'Vitamin A (Beta-Carotene)',
    [LanguageEnum.Igbo]: 'Vitamin A (Beta-Carotene)',
    [LanguageEnum.Hausa]: 'Vitamin A (Beta-Carotene)',
  },
  'Vitamin E': {
    [LanguageEnum.English]: 'Vitamin E',
    [LanguageEnum.Yoruba]: 'Vitamin E (Fún Awọ Ara)',
    [LanguageEnum.Igbo]: 'Vitamin E (Maka Akpụkpọ Ahụ)',
    [LanguageEnum.Hausa]: 'Vitamin E (Don Fata)',
  },
  'Omega-3': {
    [LanguageEnum.English]: 'Omega-3',
    [LanguageEnum.Yoruba]: 'Omega-3 (Fún Ọpọlọ)',
    [LanguageEnum.Igbo]: 'Omega-3 (Maka Ụbụrụ)',
    [LanguageEnum.Hausa]: 'Omega-3 (Don Kwakwalwa)',
  },
  'Vitamin K': {
    [LanguageEnum.English]: 'Vitamin K',
    [LanguageEnum.Yoruba]: 'Vitamin K (Fún Ẹ̀jẹ̀ Dídì)',
    [LanguageEnum.Igbo]: 'Vitamin K (Maka Ịkwụsị Ọbara)',
    [LanguageEnum.Hausa]: 'Vitamin K (Don Daskarewar Jini)',
  },

  // ── Paired foods / dishes ───────────────────────────────────────────────
  Egusi: {
    [LanguageEnum.English]: 'Egusi',
    [LanguageEnum.Yoruba]: 'Egusi',
    [LanguageEnum.Igbo]: 'Egusi',
    [LanguageEnum.Hausa]: 'Egusi',
  },
  'Smoked Fish': {
    [LanguageEnum.English]: 'Smoked Fish',
    [LanguageEnum.Yoruba]: 'Ẹja Àsun (Smoked Fish)',
    [LanguageEnum.Igbo]: 'Azụ̀ Anyụ Ọkụ (Smoked Fish)',
    [LanguageEnum.Hausa]: 'Kifi Mai Shan Wuta (Smoked Fish)',
  },
  Stockfish: {
    [LanguageEnum.English]: 'Stockfish',
    [LanguageEnum.Yoruba]: 'Stockfish (Ẹja Gbígbẹ)',
    [LanguageEnum.Igbo]: 'Okporoko (Stockfish)',
    [LanguageEnum.Hausa]: 'Kifi Busasshe (Stockfish)',
  },
  Crayfish: {
    [LanguageEnum.English]: 'Crayfish',
    [LanguageEnum.Yoruba]: 'Ede (Crayfish)',
    [LanguageEnum.Igbo]: 'Crayfish',
    [LanguageEnum.Hausa]: 'Crayfish',
  },
  'Palm Oil': {
    [LanguageEnum.English]: 'Palm Oil',
    [LanguageEnum.Yoruba]: 'Epo Pupa',
    [LanguageEnum.Igbo]: 'Mmanụ Ọsịsị Nkwụ',
    [LanguageEnum.Hausa]: 'Man Ja (Palm Oil)',
  },
  'Cocoyam (ofe thickener)': {
    [LanguageEnum.English]: 'Cocoyam (ofe thickener)',
    [LanguageEnum.Yoruba]: 'Ìsu Kokoyam (Fún Dídí Ọbẹ̀)',
    [LanguageEnum.Igbo]: 'Ede (Maka Ịgba Ofe)',
    [LanguageEnum.Hausa]: 'Cocoyam (Don Kaurin Miya)',
  },
  'Assorted Meat': {
    [LanguageEnum.English]: 'Assorted Meat',
    [LanguageEnum.Yoruba]: 'Onírúurú Ẹran',
    [LanguageEnum.Igbo]: 'Ụdị Anụ Dị Iche Iche',
    [LanguageEnum.Hausa]: 'Iri Nama Daban-daban',
  },
  'Pap (Ogi)': {
    [LanguageEnum.English]: 'Pap (Ogi)',
    [LanguageEnum.Yoruba]: 'Pap (Ògì/Àkàmú)',
    [LanguageEnum.Igbo]: 'Ogi (Pap)',
    [LanguageEnum.Hausa]: 'Koko/Pap (Ogi)',
  },
  'Egusi Soup': {
    [LanguageEnum.English]: 'Egusi Soup',
    [LanguageEnum.Yoruba]: 'Ọbẹ̀ Egusi',
    [LanguageEnum.Igbo]: 'Ofe Egusi',
    [LanguageEnum.Hausa]: 'Miyar Egusi',
  },
  'Groundnut Soup': {
    [LanguageEnum.English]: 'Groundnut Soup',
    [LanguageEnum.Yoruba]: 'Ọbẹ̀ Ẹpà',
    [LanguageEnum.Igbo]: 'Ofe Ọkwụrụ',
    [LanguageEnum.Hausa]: 'Miyar Gyada',
  },
  'Garden Egg Sauce': {
    [LanguageEnum.English]: 'Garden Egg Sauce',
    [LanguageEnum.Yoruba]: 'Ọbẹ̀ Igba',
    [LanguageEnum.Igbo]: 'Ofe Anara',
    [LanguageEnum.Hausa]: 'Miyar Gauta',
  },
  'Boiled Yam': {
    [LanguageEnum.English]: 'Boiled Yam',
    [LanguageEnum.Yoruba]: 'Iṣu Sísè',
    [LanguageEnum.Igbo]: 'Jị Esiri Esi',
    [LanguageEnum.Hausa]: 'Doya Dafaffiya',
  },
  'Ugu Leaves': {
    [LanguageEnum.English]: 'Ugu Leaves',
    [LanguageEnum.Yoruba]: 'Ewe Ugu (Fluted Pumpkin)',
    [LanguageEnum.Igbo]: 'Akwụkwọ Ugu',
    [LanguageEnum.Hausa]: 'Ganyen Ugu',
  },
  'Smoked Shrimp': {
    [LanguageEnum.English]: 'Smoked Shrimp',
    [LanguageEnum.Yoruba]: 'Ìsán Àsun (Smoked Shrimp)',
    [LanguageEnum.Igbo]: 'Sịrimp A Nyụrụ Anyụ',
    [LanguageEnum.Hausa]: 'Shrimp Mai Shan Wuta',
  },
  Yam: {
    [LanguageEnum.English]: 'Yam',
    [LanguageEnum.Yoruba]: 'Iṣu',
    [LanguageEnum.Igbo]: 'Jị',
    [LanguageEnum.Hausa]: 'Doya',
  },
  Plantain: {
    [LanguageEnum.English]: 'Plantain',
    [LanguageEnum.Yoruba]: 'Ọ̀gẹ̀dẹ̀ Àgbagbà',
    [LanguageEnum.Igbo]: 'Unere',
    [LanguageEnum.Hausa]: 'Ayaba Mai Girma (Plantain)',
  },
  'Garri (for swallow)': {
    [LanguageEnum.English]: 'Garri (for swallow)',
    [LanguageEnum.Yoruba]: 'Garri (Fún Ẹ̀bà)',
    [LanguageEnum.Igbo]: 'Garri (Maka Eba)',
    [LanguageEnum.Hausa]: 'Garri (Don Eba)',
  },
  Rice: {
    [LanguageEnum.English]: 'Rice',
    [LanguageEnum.Yoruba]: 'Ìrẹsì',
    [LanguageEnum.Igbo]: 'Ọsịkapa',
    [LanguageEnum.Hausa]: 'Shinkafa',
  },
  'Orange (to boost iron absorption)': {
    [LanguageEnum.English]: 'Orange (to boost iron absorption)',
    [LanguageEnum.Yoruba]: 'Ọsan (Fún Gbígba Irin Dáradára)',
    [LanguageEnum.Igbo]: 'Oroma (Maka Ịnabata Ígwè Nke Ọma)',
    [LanguageEnum.Hausa]: 'Lemu (Don Taimakawa Shan Iron)',
  },
  'Kunu Drink': {
    [LanguageEnum.English]: 'Kunu Drink',
    [LanguageEnum.Yoruba]: 'Kunu',
    [LanguageEnum.Igbo]: 'Kunu',
    [LanguageEnum.Hausa]: 'Kunu',
  },
  Chicken: {
    [LanguageEnum.English]: 'Chicken',
    [LanguageEnum.Yoruba]: 'Adìẹ',
    [LanguageEnum.Igbo]: 'Ọkụkọ',
    [LanguageEnum.Hausa]: 'Kaza',
  },
  'Tuwo Shinkafa': {
    [LanguageEnum.English]: 'Tuwo Shinkafa',
    [LanguageEnum.Yoruba]: 'Tuwo Shinkafa',
    [LanguageEnum.Igbo]: 'Tuwo Shinkafa',
    [LanguageEnum.Hausa]: 'Tuwo Shinkafa',
  },
  'Jollof Rice': {
    [LanguageEnum.English]: 'Jollof Rice',
    [LanguageEnum.Yoruba]: 'Jollof Rice',
    [LanguageEnum.Igbo]: 'Jollof Rice',
    [LanguageEnum.Hausa]: 'Jollof Rice',
  },
  'Yam Porridge': {
    [LanguageEnum.English]: 'Yam Porridge',
    [LanguageEnum.Yoruba]: 'Àsáró',
    [LanguageEnum.Igbo]: 'Jị Mmiri Mmiri',
    [LanguageEnum.Hausa]: 'Miyar Doya',
  },
  Waterleaf: {
    [LanguageEnum.English]: 'Waterleaf',
    [LanguageEnum.Yoruba]: 'Ewe Gbure (Waterleaf)',
    [LanguageEnum.Igbo]: 'Akwụkwọ Mmiri (Waterleaf)',
    [LanguageEnum.Hausa]: 'Ganyen Waterleaf',
  },
  Fufu: {
    [LanguageEnum.English]: 'Fufu',
    [LanguageEnum.Yoruba]: 'Fufu',
    [LanguageEnum.Igbo]: 'Fufu',
    [LanguageEnum.Hausa]: 'Fufu',
  },
  Eba: {
    [LanguageEnum.English]: 'Eba',
    [LanguageEnum.Yoruba]: 'Ẹ̀bà',
    [LanguageEnum.Igbo]: 'Eba',
    [LanguageEnum.Hausa]: 'Eba',
  },
  'Okro Soup': {
    [LanguageEnum.English]: 'Okro Soup',
    [LanguageEnum.Yoruba]: 'Ọbẹ̀ Ìlá',
    [LanguageEnum.Igbo]: 'Ofe Ọkra',
    [LanguageEnum.Hausa]: 'Miyar Kubewa',
  },
  Edikaikong: {
    [LanguageEnum.English]: 'Edikaikong',
    [LanguageEnum.Yoruba]: 'Edikaikong',
    [LanguageEnum.Igbo]: 'Edikaikong',
    [LanguageEnum.Hausa]: 'Edikaikong',
  },
  Bread: {
    [LanguageEnum.English]: 'Bread',
    [LanguageEnum.Yoruba]: 'Búrẹ́dì',
    [LanguageEnum.Igbo]: 'Achịcha',
    [LanguageEnum.Hausa]: 'Burodi',
  },
  'Moi Moi': {
    [LanguageEnum.English]: 'Moi Moi',
    [LanguageEnum.Yoruba]: 'Moi Moi',
    [LanguageEnum.Igbo]: 'Moi Moi',
    [LanguageEnum.Hausa]: 'Moi Moi',
  },
  'Tomato Stew': {
    [LanguageEnum.English]: 'Tomato Stew',
    [LanguageEnum.Yoruba]: 'Ọbẹ̀ Tòmátò',
    [LanguageEnum.Igbo]: 'Ofe Tomato',
    [LanguageEnum.Hausa]: 'Miyar Tumatir',
  },
  'Fried Plantain': {
    [LanguageEnum.English]: 'Fried Plantain',
    [LanguageEnum.Yoruba]: 'Dòdò (Ọ̀gẹ̀dẹ̀ Dídín)',
    [LanguageEnum.Igbo]: 'Unere A Ghere Ghere',
    [LanguageEnum.Hausa]: 'Ayaba Soyayye',
  },
  'Pepper Soup': {
    [LanguageEnum.English]: 'Pepper Soup',
    [LanguageEnum.Yoruba]: 'Ọbẹ̀ Ata (Pepper Soup)',
    [LanguageEnum.Igbo]: 'Ofe Ósé (Pepper Soup)',
    [LanguageEnum.Hausa]: 'Miyan Yaji (Pepper Soup)',
  },
  'Ofe Nsala': {
    [LanguageEnum.English]: 'Ofe Nsala',
    [LanguageEnum.Yoruba]: 'Ofe Nsala',
    [LanguageEnum.Igbo]: 'Ofe Nsala',
    [LanguageEnum.Hausa]: 'Ofe Nsala',
  },
  Ugba: {
    [LanguageEnum.English]: 'Ugba',
    [LanguageEnum.Yoruba]: 'Ugba',
    [LanguageEnum.Igbo]: 'Ugba',
    [LanguageEnum.Hausa]: 'Ugba',
  },
  'All Nigerian Soups': {
    [LanguageEnum.English]: 'All Nigerian Soups',
    [LanguageEnum.Yoruba]: 'Gbogbo Ọbẹ̀ Nàìjíríà',
    [LanguageEnum.Igbo]: 'Ofe Naịjịrịa Niile',
    [LanguageEnum.Hausa]: 'Dukkan Miyoyin Najeriya',
  },
  Okro: {
    [LanguageEnum.English]: 'Okro',
    [LanguageEnum.Yoruba]: 'Ìlá',
    [LanguageEnum.Igbo]: 'Ọkra',
    [LanguageEnum.Hausa]: 'Kubewa',
  },
  'Ugu Soup': {
    [LanguageEnum.English]: 'Ugu Soup',
    [LanguageEnum.Yoruba]: 'Ọbẹ̀ Ugu',
    [LanguageEnum.Igbo]: 'Ofe Ugu',
    [LanguageEnum.Hausa]: 'Miyar Ugu',
  },
  'Stew with Rice or Yam': {
    [LanguageEnum.English]: 'Stew with Rice or Yam',
    [LanguageEnum.Yoruba]: 'Ọbẹ̀ Pẹ̀lú Ìrẹsì tàbí Iṣu',
    [LanguageEnum.Igbo]: 'Ofe Na Ọsịkapa Ma Ọ Bụ Jị',
    [LanguageEnum.Hausa]: 'Miya Da Shinkafa Ko Doya',
  },
  'Moringa Powder': {
    [LanguageEnum.English]: 'Moringa Powder',
    [LanguageEnum.Yoruba]: 'Ìyẹ̀fun Moringa',
    [LanguageEnum.Igbo]: 'Ntụ Moringa',
    [LanguageEnum.Hausa]: 'Garin Moringa (Zogale)',
  },
  'Soy Powder': {
    [LanguageEnum.English]: 'Soy Powder',
    [LanguageEnum.Yoruba]: 'Ìyẹ̀fun Soy',
    [LanguageEnum.Igbo]: 'Ntụ Soya',
    [LanguageEnum.Hausa]: 'Garin Waken Soya',
  },
  Milk: {
    [LanguageEnum.English]: 'Milk',
    [LanguageEnum.Yoruba]: 'Wàrà',
    [LanguageEnum.Igbo]: 'Mmiri Ara Ehi',
    [LanguageEnum.Hausa]: 'Madara',
  },
  'Groundnut Paste': {
    [LanguageEnum.English]: 'Groundnut Paste',
    [LanguageEnum.Yoruba]: 'Ẹ̀pà Fífún',
    [LanguageEnum.Igbo]: 'Ọkwụrụ A Kwọrọ Akwọ',
    [LanguageEnum.Hausa]: 'Gyada Nikakke',
  },
  'Akara (Bean Cakes)': {
    [LanguageEnum.English]: 'Akara (Bean Cakes)',
    [LanguageEnum.Yoruba]: 'Àkàrà',
    [LanguageEnum.Igbo]: 'Akara',
    [LanguageEnum.Hausa]: 'Kosai (Akara)',
  },
  Honey: {
    [LanguageEnum.English]: 'Honey',
    [LanguageEnum.Yoruba]: 'Oyin',
    [LanguageEnum.Igbo]: 'Mmanụ Aṅụ',
    [LanguageEnum.Hausa]: 'Zuma',
  },
  Beans: {
    [LanguageEnum.English]: 'Beans',
    [LanguageEnum.Yoruba]: 'Ẹ̀wà',
    [LanguageEnum.Igbo]: 'Agwa',
    [LanguageEnum.Hausa]: 'Wake',
  },
  'Egg Sauce': {
    [LanguageEnum.English]: 'Egg Sauce',
    [LanguageEnum.Yoruba]: 'Ọbẹ̀ Ẹyin',
    [LanguageEnum.Igbo]: 'Ofe Akwa',
    [LanguageEnum.Hausa]: 'Miyar Kwai',
  },
  'Vegetable Stew': {
    [LanguageEnum.English]: 'Vegetable Stew',
    [LanguageEnum.Yoruba]: 'Ọbẹ̀ Ewébẹ̀',
    [LanguageEnum.Igbo]: 'Ofe Akwụkwọ Nri',
    [LanguageEnum.Hausa]: 'Miyar Ganye',
  },
  Groundnut: {
    [LanguageEnum.English]: 'Groundnut',
    [LanguageEnum.Yoruba]: 'Ẹ̀pà',
    [LanguageEnum.Igbo]: 'Ọkwụrụ',
    [LanguageEnum.Hausa]: 'Gyada',
  },
  'Grilled Fish': {
    [LanguageEnum.English]: 'Grilled Fish',
    [LanguageEnum.Yoruba]: 'Ẹja Sísun',
    [LanguageEnum.Igbo]: 'Azụ̀ A Sụrụ Asụ',
    [LanguageEnum.Hausa]: 'Kifi Gasasshe',
  },
  'Ogbono Soup': {
    [LanguageEnum.English]: 'Ogbono Soup',
    [LanguageEnum.Yoruba]: 'Ọbẹ̀ Ogbono (Apọn)',
    [LanguageEnum.Igbo]: 'Ofe Ogbono',
    [LanguageEnum.Hausa]: 'Miyar Ogbono',
  },
  'Bitter Leaf Soup': {
    [LanguageEnum.English]: 'Bitter Leaf Soup',
    [LanguageEnum.Yoruba]: 'Ọbẹ̀ Ewúro',
    [LanguageEnum.Igbo]: 'Ofe Onugbu',
    [LanguageEnum.Hausa]: 'Miyar Ganyen Zafi (Bitter Leaf)',
  },
  Moringa: {
    [LanguageEnum.English]: 'Moringa',
    [LanguageEnum.Yoruba]: 'Moringa (Ewe Ìyanu)',
    [LanguageEnum.Igbo]: 'Moringa',
    [LanguageEnum.Hausa]: 'Zogale (Moringa)',
  },
  'Iron-rich foods (enhances absorption)': {
    [LanguageEnum.English]: 'Iron-rich foods (enhances absorption)',
    [LanguageEnum.Yoruba]: 'Oúnjẹ Tó Ní Irin Púpọ̀ (Ń Ṣèrànwọ́ Gbígba Irin)',
    [LanguageEnum.Igbo]: 'Nri Nwere Ọtụtụ Ígwè (Na-enyere Ịnabata Ígwè Aka)',
    [LanguageEnum.Hausa]: 'Abincin Da Ke Da Yawan Iron (Yana Taimakawa Shan Iron)',
  },
  Oatmeal: {
    [LanguageEnum.English]: 'Oatmeal',
    [LanguageEnum.Yoruba]: 'Oatmeal (Ounjẹ Oats)',
    [LanguageEnum.Igbo]: 'Oatmeal',
    [LanguageEnum.Hausa]: 'Hatsin Oat (Oatmeal)',
  },
  Banana: {
    [LanguageEnum.English]: 'Banana',
    [LanguageEnum.Yoruba]: 'Ọ̀gẹ̀dẹ̀ Wewe',
    [LanguageEnum.Igbo]: 'Banana',
    [LanguageEnum.Hausa]: 'Ayaba',
  },
  Orange: {
    [LanguageEnum.English]: 'Orange',
    [LanguageEnum.Yoruba]: 'Ọsan',
    [LanguageEnum.Igbo]: 'Oroma',
    [LanguageEnum.Hausa]: 'Lemu',
  },
  'Other Fruits': {
    [LanguageEnum.English]: 'Other Fruits',
    [LanguageEnum.Yoruba]: 'Àwọn Èso Mìíràn',
    [LanguageEnum.Igbo]: 'Mkpụrụ Osisi Ọzọ',
    [LanguageEnum.Hausa]: "Sauran 'Ya'yan Itace",
  },
  Yoghurt: {
    [LanguageEnum.English]: 'Yoghurt',
    [LanguageEnum.Yoruba]: 'Wàrà Yoghurt',
    [LanguageEnum.Igbo]: 'Mmiri Ara Ehi Yoghurt',
    [LanguageEnum.Hausa]: 'Yoghurt (Nono Mai Tsami)',
  },
  Tea: {
    [LanguageEnum.English]: 'Tea',
    [LanguageEnum.Yoruba]: 'Tii',
    [LanguageEnum.Igbo]: 'Tii',
    [LanguageEnum.Hausa]: 'Shayi',
  },
  Stews: {
    [LanguageEnum.English]: 'Stews',
    [LanguageEnum.Yoruba]: 'Àwọn Ọbẹ̀',
    [LanguageEnum.Igbo]: 'Ofe Dị Iche Iche',
    [LanguageEnum.Hausa]: 'Miyoyi',
  },
  'Eba (Garri)': {
    [LanguageEnum.English]: 'Eba (Garri)',
    [LanguageEnum.Yoruba]: 'Ẹ̀bà (Garri)',
    [LanguageEnum.Igbo]: 'Eba (Garri)',
    [LanguageEnum.Hausa]: 'Eba (Garri)',
  },
  'Pounded Yam': {
    [LanguageEnum.English]: 'Pounded Yam',
    [LanguageEnum.Yoruba]: 'Iyán',
    [LanguageEnum.Igbo]: 'Utara Jị (Pounded Yam)',
    [LanguageEnum.Hausa]: 'Doya Daddaƙa (Pounded Yam)',
  },
  Semovita: {
    [LanguageEnum.English]: 'Semovita',
    [LanguageEnum.Yoruba]: 'Semovita',
    [LanguageEnum.Igbo]: 'Semovita',
    [LanguageEnum.Hausa]: 'Semovita',
  },
  Ogbono: {
    [LanguageEnum.English]: 'Ogbono',
    [LanguageEnum.Yoruba]: 'Ogbono (Apọn)',
    [LanguageEnum.Igbo]: 'Ogbono',
    [LanguageEnum.Hausa]: 'Ogbono',
  },
  Ginger: {
    [LanguageEnum.English]: 'Ginger',
    [LanguageEnum.Yoruba]: 'Ata Ilẹ̀',
    [LanguageEnum.Igbo]: 'Jinja',
    [LanguageEnum.Hausa]: 'Citta',
  },
  Pineapple: {
    [LanguageEnum.English]: 'Pineapple',
    [LanguageEnum.Yoruba]: 'Ọ̀pẹ́ Oyinbo',
    [LanguageEnum.Igbo]: 'Ananasị',
    [LanguageEnum.Hausa]: 'Abarba',
  },
  Cloves: {
    [LanguageEnum.English]: 'Cloves',
    [LanguageEnum.Yoruba]: 'Kanafuru',
    [LanguageEnum.Igbo]: 'Kilovu (Cloves)',
    [LanguageEnum.Hausa]: 'Kanumfari',
  },
  'Masa (Rice Cakes)': {
    [LanguageEnum.English]: 'Masa (Rice Cakes)',
    [LanguageEnum.Yoruba]: 'Masa',
    [LanguageEnum.Igbo]: 'Masa',
    [LanguageEnum.Hausa]: 'Masa',
  },
  'Puff Puff': {
    [LanguageEnum.English]: 'Puff Puff',
    [LanguageEnum.Yoruba]: 'Puff Puff',
    [LanguageEnum.Igbo]: 'Puff Puff',
    [LanguageEnum.Hausa]: 'Puff Puff',
  },
};

export function translateFoodTerm(term: string, lang: LanguageEnum): string {
  return FOOD_TERM_TRANSLATIONS[term]?.[lang] ?? term;
}

export function translateFoodTerms(terms: string[], lang: LanguageEnum): string[] {
  return terms.map((term) => translateFoodTerm(term, lang));
}

/**
 * Translations for `FoodEntity.category` (`FoodCategoryEnum`), resolved at
 * read time the same way as `FOOD_TERM_TRANSLATIONS` above.
 */
export const FOOD_CATEGORY_TRANSLATIONS: Record<
  FoodCategoryEnum,
  Record<LanguageEnum, string>
> = {
  [FoodCategoryEnum.Vegetables]: {
    [LanguageEnum.English]: 'Vegetables',
    [LanguageEnum.Yoruba]: 'Ewébẹ̀ (Vegetables)',
    [LanguageEnum.Igbo]: 'Akwụkwọ Nri (Vegetables)',
    [LanguageEnum.Hausa]: 'Kayan Lambu (Vegetables)',
  },
  [FoodCategoryEnum.Legumes]: {
    [LanguageEnum.English]: 'Legumes',
    [LanguageEnum.Yoruba]: 'Ẹ̀wà àti Irúgbìn (Legumes)',
    [LanguageEnum.Igbo]: 'Agwa na Mkpụrụ Ọzọ (Legumes)',
    [LanguageEnum.Hausa]: 'Wake da Iri (Legumes)',
  },
  [FoodCategoryEnum.Proteins]: {
    [LanguageEnum.English]: 'Proteins',
    [LanguageEnum.Yoruba]: 'Amuaradagba (Proteins)',
    [LanguageEnum.Igbo]: 'Protein (Nri Na-ewulite Ahụ)',
    [LanguageEnum.Hausa]: 'Sinadarin Protein',
  },
  [FoodCategoryEnum.Grains]: {
    [LanguageEnum.English]: 'Grains',
    [LanguageEnum.Yoruba]: 'Ọkà (Grains)',
    [LanguageEnum.Igbo]: 'Ọka na Nri Ndị Ọzọ (Grains)',
    [LanguageEnum.Hausa]: 'Hatsi (Grains)',
  },
  [FoodCategoryEnum.Fruits]: {
    [LanguageEnum.English]: 'Fruits',
    [LanguageEnum.Yoruba]: 'Èso (Fruits)',
    [LanguageEnum.Igbo]: 'Mkpụrụ Osisi (Fruits)',
    [LanguageEnum.Hausa]: "'Ya'yan Itace (Fruits)",
  },
  [FoodCategoryEnum.Dairy]: {
    [LanguageEnum.English]: 'Dairy',
    [LanguageEnum.Yoruba]: 'Ọjà Wàrà (Dairy)',
    [LanguageEnum.Igbo]: 'Ngwaahịa Mmiri Ara Ehi (Dairy)',
    [LanguageEnum.Hausa]: 'Kayayyakin Kiwo (Dairy)',
  },
  [FoodCategoryEnum.Fats]: {
    [LanguageEnum.English]: 'Fats',
    [LanguageEnum.Yoruba]: 'Ọ̀rá àti Òróró (Fats)',
    [LanguageEnum.Igbo]: 'Abụba na Mmanụ (Fats)',
    [LanguageEnum.Hausa]: 'Man Mai da Kitse (Fats)',
  },
  [FoodCategoryEnum.Soups]: {
    [LanguageEnum.English]: 'Soups',
    [LanguageEnum.Yoruba]: 'Ọbẹ̀ (Soups)',
    [LanguageEnum.Igbo]: 'Ofe (Soups)',
    [LanguageEnum.Hausa]: 'Miya (Soups)',
  },
  [FoodCategoryEnum.Drinks]: {
    [LanguageEnum.English]: 'Drinks',
    [LanguageEnum.Yoruba]: 'Ohun Mímu (Drinks)',
    [LanguageEnum.Igbo]: 'Ihe Ọṅụṅụ (Drinks)',
    [LanguageEnum.Hausa]: 'Abin Sha (Drinks)',
  },
};

export function translateFoodCategory(
  category: FoodCategoryEnum,
  lang: LanguageEnum,
): string {
  return (
    FOOD_CATEGORY_TRANSLATIONS[category]?.[lang] ??
    FOOD_CATEGORY_TRANSLATIONS[category]?.[LanguageEnum.English] ??
    category
  );
}
