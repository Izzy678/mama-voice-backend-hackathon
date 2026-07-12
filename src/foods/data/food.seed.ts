// ─────────────────────────────────────────────────────────────────────────────
//  MamaVoice Companion — Enriched Food Seed Data
//  Nigerian Maternal & Infant Nutrition Database
// ─────────────────────────────────────────────────────────────────────────────

import {
  FoodCategoryEnum,
  FoodStageEnum,
  TrimesterEnum,
} from '../enum/food.enum';
import { LanguageEnum } from '../../user/enum/user.enum';

// Helper: nutritional values per 100g
// calories(kcal), protein(g), carbs(g), fat(g), fiber(g), sodium(mg),
// iron(mg), calcium(mg), vitaminC(mg), folate(mcg), vitaminA(mcg), zinc(mg)
function per100g(
  calories: number,
  protein: number,
  carbs: number,
  fat: number,
  fiber: number,
  sodium: number,
  iron: number,
  calcium: number,
  vitaminC: number,
  folate: number,
  vitaminA: number,
  zinc: number,
) {
  return { calories, protein, carbs, fat, fiber, sodium, iron, calcium, vitaminC, folate, vitaminA, zinc };
}

// Helper: wraps a single translatable string into a per-language record
function t(
  english: string,
  yoruba: string,
  igbo: string,
  hausa: string,
): Record<LanguageEnum, string> {
  return {
    [LanguageEnum.English]: english,
    [LanguageEnum.Yoruba]: yoruba,
    [LanguageEnum.Igbo]: igbo,
    [LanguageEnum.Hausa]: hausa,
  };
}

// Helper: wraps a translatable string array into a per-language record
function tArr(
  english: string[],
  yoruba: string[],
  igbo: string[],
  hausa: string[],
): Record<LanguageEnum, string[]> {
  return {
    [LanguageEnum.English]: english,
    [LanguageEnum.Yoruba]: yoruba,
    [LanguageEnum.Igbo]: igbo,
    [LanguageEnum.Hausa]: hausa,
  };
}

export interface FoodItem {
  name: Record<LanguageEnum, string>;
  category: FoodCategoryEnum;
  benefits: Record<LanguageEnum, string>;
  mamaVoiceTip: Record<LanguageEnum, string>;                 // Short voice-friendly tip (used in TTS)
  dangerWarning: Record<LanguageEnum, string> | null;         // Warning if over-consumed or allergenic
  preparationTips: Record<LanguageEnum, string>;             // How to prepare it the Nigerian way
  affordabilityRating: 1 | 2 | 3;      // 1 = very affordable, 3 = expensive
  availabilityRating: 1 | 2 | 3;       // 1 = widely available, 3 = seasonal/rare
  imageUrl: string[] | null;
  nutritionalValues: ReturnType<typeof per100g>;
  suitableFor: FoodStageEnum[];
  trimesterRecommendation: TrimesterEnum[];
  keyNutrients: string[];              // Top 3 nutrients — shown on card UI
  servingSuggestion: Record<LanguageEnum, string>;           // Practical portion for a Nigerian mother
  pairsWellWith: string[];             // Complementary foods
  avoidWith: Record<LanguageEnum, string[]> | null;          // Foods/conditions to avoid combining
  isHighIron: boolean;
  isHighFolate: boolean;
  isHighCalcium: boolean;
  isHighProtein: boolean;
  isHighVitaminC: boolean;
}

export const FOOD_SEED_DATA: FoodItem[] = [
  // ──────────────────────────────────────────────────────────────
  //  VEGETABLES
  // ──────────────────────────────────────────────────────────────
  {
    name: t('Fluted Pumpkin Leaves', 'Ewe Ugu', 'Akwụkwọ Ugu', 'Ganyen Ugu'),
    category: FoodCategoryEnum.Vegetables,
    benefits:
      t(
        'One of Nigeria\'s most nutritious leafy greens. Rich in iron and folate, which are essential for making healthy blood and preventing anaemia during pregnancy. Also contains vitamins A, C, and K.',
        'Ọ jẹ́ ọ̀kan lára àwọn ewébẹ̀ tó ní èròjà oúnjẹ jùlọ ní Nàìjíríà. Ó ní irin àti folate tó pọ̀, èyí tó ṣe pàtàkì fún ṣíṣe ẹ̀jẹ̀ tó dára àti dídènà àìtó ẹ̀jẹ̀ nígbà oyún. Ó tún ní vitamin A, C, àti K.',
        'Ọ bụ otu n\'ime akwụkwọ akwụkwọ nri kacha baa uru na Naijiria. Ọ bara ụba n\'iron na folate, ndị dị mkpa maka ime ọbara dị mma na igbochi ọbara nchekwa n\'oge ime. Ọ nwekwara vitamin A, C, na K.',
        'Ɗaya ce daga cikin ganyayen abinci mafi gina jiki a Najeriya. Tana da yawan ƙarfe (iron) da folate, waɗanda suke da muhimmanci wajen samar da jini mai kyau da hana anemia a lokacin ciki. Har wa yau tana da bitamin A, C, da K.',
      ),
    mamaVoiceTip:
      t(
        'Eat ugu soup at least three times a week. It gives your baby\'s brain and blood the iron it needs to grow strong.',
        'Jẹ obe ugu ó kéré tán ní ìgbà mẹ́ta lóṣù. Ó máa fún ọmọ rẹ ní irin tí ọpọlọ àti ẹ̀jẹ̀ rẹ̀ nílò láti dàgbà dáradára.',
        'Rie ofe ugu ọ dịkarịa ala ugboro atọ n\'izu. Ọ na-enye ụmụaka gị iron ụbụrụ na ọbara ya chọrọ iji too ike.',
        'Ku ci miyar ugu aƙalla sau uku a mako. Tana ba wa jaririnki ƙarfe (iron) da kwakwalwa da jininsa ke bukata don girma da ƙarfi.',
      ),
    dangerWarning: null,
    preparationTips:
      t(
        'Wash leaves thoroughly before cooking. Add to egusi soup, ofe owerri, or cook with crayfish and stockfish. Avoid overcooking — add leaves in the last 5 minutes to preserve nutrients.',
        'Fọ ewé náà dáradára kí o tó se e. Fi kún obe egusi, ofe owerri, tàbí se pẹ̀lú ẹ̀gẹ̀ àti ẹja gbígbẹ. Má se e jù — fi ewé náà kún ní ìṣẹ́jú márùn-ún tí o kù kí obe náà tó parí sise, láti dáàbò bo àwọn èròjà oúnjẹ inú rẹ̀.',
        'Saa akwụkwọ ahụ nke ọma tupu ị siri ya nri. Tinye ya n\'ofe egusi, ofe owerri, ma ọ bụ sie ya na azụ mmiri (crayfish) na azụ kpọrọ nkụ. Ejila ya sie ofe ogologo oge — tinye akwụkwọ ahụ na nkeji ise ikpeazụ ka ọ na-echekwa ihe oriri dị iche iche dị n\'ime ya.',
        'Wanke ganyen sosai kafin dafawa. Ƙara shi cikin miyar egusi, ofe owerri, ko ka dafa shi da kifin kifi (crayfish) da busasshen kifi. Kada ka wuce gona da dafawa — ƙara ganyen a cikin mintuna biyar na ƙarshe don kiyaye abincin gina jiki da ke ciki.',
      ),
    affordabilityRating: 1,
    availabilityRating: 1,
    imageUrl: ["https://res.cloudinary.com/djnl9luvi/image/upload/v1783788397/help-mum/foods/fluffed-pumpkin-leaves_ck0pby.jpg", "https://res.cloudinary.com/djnl9luvi/image/upload/v1783788397/help-mum/foods/water-leaf-soup-scaled_gjqm7d.webp", "https://res.cloudinary.com/djnl9luvi/image/upload/v1783788397/help-mum/foods/water-leaf-soup_lydhgr.webp"],
    nutritionalValues: per100g(32, 4.5, 5.0, 0.5, 2.5, 180, 3.5, 120, 30, 80, 380, 0.6),
    suitableFor: [FoodStageEnum.Pregnant, FoodStageEnum.Postpartum, FoodStageEnum.Both],
    trimesterRecommendation: [TrimesterEnum.All],
    keyNutrients: ['Iron', 'Folate', 'Vitamin A'],
    servingSuggestion: t(
      'A generous handful (about 100g) added to your daily soup or stew.',
      'Ẹ̀kúnwọ́ ńlá (nǹkan bí 100g) tí a fi kún obe rẹ lójoojúmọ́.',
      'Nnukwu ọbụọbụ aka (ihe dị ka 100g) itinye n\'ofe gị kwa ụbọchị.',
      'Cikakken hannu (kimanin gram 100) da za a ƙara wa miyarki ko romonki kowace rana.',
    ),
    pairsWellWith: ['Egusi', 'Smoked Fish', 'Stockfish', 'Crayfish', 'Palm Oil'],
    avoidWith: null,
    isHighIron: true,
    isHighFolate: true,
    isHighCalcium: false,
    isHighProtein: false,
    isHighVitaminC: false,
  },

  {
    name: t('Bitter Leaf', 'Ewuro', 'Onugbu', 'Ganyen Shuwaka'),
    category: FoodCategoryEnum.Vegetables,
    benefits:
      t(
        'Contains vitamins A, C, and B-complex, plus minerals that support digestion and liver health. Has mild antimicrobial properties. Helps manage blood sugar levels.',
        'Ó ní vitamin A, C, àti B-complex, pẹ̀lú àwọn èròjà mìíràn tó ń ràn ìjẹunjẹ àti ẹ̀dọ̀ lọ́wọ́ láti ṣiṣẹ́ dáradára. Ó ní agbára díẹ̀ láti pa àwọn kòkòrò-àrùn. Ó tún ń ràn lọ́wọ́ láti ṣàkóso ìwọ̀n suga inú ẹ̀jẹ̀.',
        'Ọ nwere vitamin A, C, na B-complex, tinyere ọlaọla na-akwado nri na ahụike imeju. Ọ nwere obere ike ịgbochi nje. Ọ na-enyekwa aka ijikwa ọkwa shuga n\'ọbara.',
        'Tana da bitamin A, C, da B-complex, tare da ma\'adanai da ke taimakawa narkewar abinci da lafiyar hanta. Tana da ikon kashe wasu ƙwayoyin cuta. Tana kuma taimakawa wajen sarrafa matakin suga a jini.',
      ),
    mamaVoiceTip:
      t(
        'Bitter leaf soup is good for digestion. Use it in small amounts — the bitterness means it is working to clean your body.',
        'Obe ewuro dára fún ìjẹunjẹ. Lò ó ní ìwọ̀nba díẹ̀ — kíkorò rẹ̀ jẹ́ àmì pé ó ń fọ ara rẹ mọ́.',
        'Ofe onugbu dị mma maka nri gị. Jiri ya n\'obere ego — ilu ya na-egosi na ọ na-arụ ọrụ ịsacha ahụ gị.',
        'Miyar shuwaka tana da kyau ga narkewar abinci. Ki yi amfani da ita kaɗan kaɗan — ɗacinta na nufin tana aikin tsabtace jikinki.',
      ),
    dangerWarning:
      t(
        'Avoid consuming very large amounts in the first trimester — high doses of bitter leaf extract have traditionally been used to stimulate the uterus. Moderate soup portions are safe.',
        'Yẹra fún jíjẹ ó pọ̀ jù nínú oṣù mẹ́ta àkọ́kọ́ ti oyún — a ti máa lo iyọ́ ewuro tó pọ̀ láti mú kóńtírákṣọ̀n ilé-ọmọ bẹ̀rẹ̀ ní àṣà ìbílẹ̀. Ìwọ̀n obe déédéé jẹ́ ààbò.',
        'Zere iri ya nke ukwuu n\'ọnwa atọ mbụ nke ime — ọdịmma ewuro nnukwu na-adịbu eji akpali akpali akpaghị aka mgbe ochie. Ofe n\'ọkwa kwesịrị ekwesị enweghị nsogbu.',
        'A guji cin ta da yawa a farkon watanni uku na ciki — an saba amfani da tsananin ruwan ganyen shuwaka wajen tayar da mahaifa. Yawan miya na yau da kullum babu illa.',
      ),
    preparationTips:
      t(
        'Squeeze and wash the leaves thoroughly in water to reduce bitterness before adding to soup. Used in ofe onugbu (bitter leaf soup) with cocoyam, smoked meat, and stockfish.',
        'Fún ewé náà kí o sì fọ̀ ọ́ dáradára nínú omi láti dín kíkorò rẹ̀ kù kí o tó fi kún obe. A máa lò ó nínú ofe onugbu (obe ewuro) pẹ̀lú kokoyam, ẹran gbígbẹ, àti ẹja gbígbẹ.',
        'Kpịsie akwụkwọ ahụ ma saa ya nke ọma na mmiri iji belata ilu ya tupu itinye n\'ofe. A na-eji ya eme ofe onugbu (ofe akwụkwọ ilu) na ede, anụ a nụ anụ, na azụ kpọrọ nkụ.',
        'A matse ganyen a wanke shi sosai da ruwa domin rage ɗacinsa kafin a ƙara shi cikin miya. Ana amfani da shi wajen yin ofe onugbu (miyar ganyen shuwaka) tare da cocoyam, naman shan wuta, da busasshen kifi.',
      ),
    affordabilityRating: 1,
    availabilityRating: 1,
    imageUrl: ["https://res.cloudinary.com/djnl9luvi/image/upload/v1783789209/help-mum/foods/bitter-leaf_zfy9cz.jpg", "https://res.cloudinary.com/djnl9luvi/image/upload/v1783788892/help-mum/foods/bitter-leaf-1_kyv0qt.jpg", "https://res.cloudinary.com/djnl9luvi/image/upload/v1783789121/help-mum/foods/bitter-leaf-2_imxwhp.jpg"],
    nutritionalValues: per100g(25, 3.0, 4.0, 0.3, 1.5, 80, 1.8, 110, 22, 50, 240, 0.4),
    suitableFor: [FoodStageEnum.Both],
    trimesterRecommendation: [TrimesterEnum.Second, TrimesterEnum.Third],
    keyNutrients: ['Vitamin A', 'Vitamin C', 'Antioxidants'],
    servingSuggestion: t(
      'One bowl of bitter leaf soup (about 200ml) 2–3 times per week.',
      'Àwo obe ewuro kan (nǹkan bí 200ml) ní ìgbà méjì sí mẹ́ta lóṣù.',
      'Otu efere ofe onugbu (ihe dị ka 200ml) ugboro abụọ ruo atọ n\'izu.',
      'Kwano ɗaya na miyar shuwaka (kimanin milimita 200) sau biyu zuwa uku a mako.',
    ),
    pairsWellWith: ['Cocoyam (ofe thickener)', 'Stockfish', 'Assorted Meat'],
    avoidWith: tArr(
      ['Avoid in very large quantities in first trimester'],
      ['Yẹra fún jíjẹ ó pọ̀ jù nínú oṣù mẹ́ta àkọ́kọ́ ti oyún'],
      ['Zere iri ya nke ukwuu n\'ọnwa atọ mbụ nke ime'],
      ['A guji cin ta da yawa a farkon watanni uku na ciki'],
    ),
    isHighIron: false,
    isHighFolate: false,
    isHighCalcium: false,
    isHighProtein: false,
    isHighVitaminC: false,
  },

  {
    name: t('Moringa Leaves', 'Ewe Ìgbálẹ̀ (Moringa)', 'Akwụkwọ Moringa', 'Ganyen Zogale'),
    category: FoodCategoryEnum.Vegetables,
    benefits:
      t(
        'Called the "miracle tree" — moringa leaves contain more iron than spinach, more calcium than milk, and more vitamin C than oranges. Excellent for boosting breast milk production after delivery and replenishing nutrients lost during childbirth.',
        'A ń pè é ní "igi iṣẹ́ ìyanu" — ewé moringa ní irin ju spinach lọ, ó ní calcium ju wàrà lọ, ó sì ní vitamin C ju ọsàn lọ. Ó dára gan-an fún jíjẹ́ kí wàrà ọmú pọ̀ sí lẹ́yìn ìbímọ àti láti kún àwọn èròjà tí ara pàdánù nígbà ìbímọ.',
        'A na-akpọ ya "osisi ọrụ ebube" — akwụkwọ moringa nwere iron karịa spinach, ọ nwere calcium karịa mmiri ara ehi, ọ nwekwara vitamin C karịa oroma. Ọ dị mma maka ime ka mmiri ara mụọ baa ụba mgbe ọmụmụ nwa gasịrị na iji nweghachi ihe oriri ahụ tụfuru n\'oge ọmụmụ nwa.',
        'Ana kiranta "itaciyar mu\'ujiza" — ganyen zogale yana da ƙarfe (iron) fiye da alayyahu, calcium fiye da madara, da bitamin C fiye da lemu. Tana da matuƙar amfani wajen ƙara yawan nonon uwa bayan haihuwa da maido da abincin gina jiki da aka rasa lokacin haihuwa.',
      ),
    mamaVoiceTip:
      t(
        'After you deliver your baby, add moringa to your soup every day. It helps your breast milk come in stronger and helps you recover faster.',
        'Lẹ́yìn tí o bá bí ọmọ rẹ, fi moringa kún obe rẹ lójoojúmọ́. Ó máa jẹ́ kí wàrà ọmú rẹ pọ̀ sí i, ó sì ń ràn ọ́ lọ́wọ́ láti gbádùn ìlera padà kíákíá.',
        'Mgbe ị mụsịrị nwa gị, na-etinye moringa n\'ofe gị kwa ụbọchị. Ọ na-eme ka mmiri ara gị baa ụba karịa, ọ na-enyekwa gị aka ị dịghachi mma ngwa ngwa.',
        'Bayan haihuwar jaririnki, ki riƙa ƙara zogale a miyarki kowace rana. Tana taimakawa nonon uwa ya ƙaru kuma tana taimaka miki ki warke da sauri.',
      ),
    dangerWarning:
      t(
        'Avoid moringa root and bark during pregnancy — they contain compounds that may cause contractions. The leaves in food quantities are safe for pregnant women.',
        'Yẹra fún gbòǹgbò àti epo igi moringa nígbà oyún — wọ́n ní àwọn èròjà tó lè fa ìrọbí. Ewé rẹ̀ ní ìwọ̀n oúnjẹ jẹ́ ààbò fún aboyún.',
        'Zere mgbọrọgwụ na akpụkpọ osisi moringa n\'oge ime — ha nwere ihe nwere ike ịkpali mkpaji. Akwụkwọ ya n\'ọkwa nri dịrị nwanyị ime nchekwa.',
        'A guji saiwa da haushin itacen zogale a lokacin ciki — suna da abubuwan da za su iya haifar da naƙuda. Ganyensa a matakin abinci babu illa ga mai ciki.',
      ),
    preparationTips:
      t(
        'Strip leaves from stems and add fresh to soups or stews at the end of cooking. Can be dried and powdered to add to pap (ogi) or porridge. Mix moringa powder into akamu for a nutritious morning meal.',
        'Yọ ewé kúrò lára igi rẹ̀, kí o sì fi tuntun kún obe tàbí ìbùkúnfún ní ìgbẹ̀yìn sise. A lè gbẹ ẹ́, kí a rún un, kí a fi kún ogi tàbí ìgbẹ́ oúnjẹ. Da ìrun moringa sínú akamu fún oúnjẹ àárọ̀ tó ní èròjà oúnjẹ.',
        'Wepụ akwụkwọ na mkpanaka ya, tinye ọhụrụ n\'ofe ma ọ bụ nri mgbe ị na-emecha isi nri. Enwere ike ikpo ya nku ma gwerie ya iji tinye n\'ogi ma ọ bụ nri mmiri mmiri. Gwakọta ntụ moringa n\'akamu maka nri ụtụtụ bara ụba.',
        'A cire ganyen daga rassa a ƙara sabo cikin miya ko romo a ƙarshen dafawa. Ana iya bushe shi a niƙa domin ƙara wa koko (ogi) ko fura. A haɗa garin zogale cikin akamu don karin kumallo mai gina jiki.',
      ),
    affordabilityRating: 1,
    availabilityRating: 2,
    imageUrl: ["https://res.cloudinary.com/djnl9luvi/image/upload/v1783789579/help-mum/foods/moringa-leaves_zq4dui.jpg"],
    nutritionalValues: per100g(64, 9.0, 8.0, 1.4, 4.0, 40, 4.0, 185, 51, 40, 378, 0.6),
    suitableFor: [FoodStageEnum.Postpartum, FoodStageEnum.Both],
    trimesterRecommendation: [TrimesterEnum.Second, TrimesterEnum.Third],
    keyNutrients: ['Iron', 'Calcium', 'Vitamin C'],
    servingSuggestion: t(
      'A handful of fresh leaves daily in soup, or 1 teaspoon of moringa powder in pap.',
      'Ẹ̀kúnwọ́ ewé tuntun lójoojúmọ́ nínú obe, tàbí ṣíbí kékeré ìrun moringa kan nínú ogi.',
      'Otu ọbụọbụ aka akwụkwọ ọhụrụ kwa ụbọchị n\'ofe, ma ọ bụ otu ngaji ntụ moringa n\'ogi.',
      'Cikakken hannu na ganye sabo kowace rana cikin miya, ko cokali ɗaya na garin zogale a cikin koko.',
    ),
    pairsWellWith: ['Pap (Ogi)', 'Egusi Soup', 'Groundnut Soup'],
    avoidWith: tArr(
      ['Moringa root/bark during pregnancy'],
      ['Gbòǹgbò/epo igi moringa nígbà oyún'],
      ['Mgbọrọgwụ/akpụkpọ osisi moringa n\'oge ime'],
      ['Saiwa/haushin itacen zogale a lokacin ciki'],
    ),
    isHighIron: true,
    isHighFolate: false,
    isHighCalcium: true,
    isHighProtein: true,
    isHighVitaminC: true,
  },
  {
    name: t('Garden Egg', 'Igba', 'Anara', 'Gauta'),
    category: FoodCategoryEnum.Vegetables,
    benefits:
      t(
        'Low in calories but high in fibre and antioxidants. Helps manage blood sugar and blood pressure — important for preventing gestational diabetes and pre-eclampsia. Contains nasunin, which protects cell membranes.',
        'Kò ní ọ̀pọ̀lọpọ̀ kalori ṣùgbọ́n ó ní fibre àti antioxidant lọ́pọ̀lọpọ̀. Ó ń ràn lọ́wọ́ láti ṣàkóso suga àti ìfúnpá ẹ̀jẹ̀ — èyí tí ó ṣe pàtàkì láti dènà àtọ̀gbẹ oyún àti pre-eclampsia. Ó ní nasunin, tó ń dáàbò bo ẹ̀mú sẹ́ẹ̀lì ara.',
        'Ọ dị ala na kalori mana ọ bara ụba na fiba na antioxidant. Ọ na-enyere aka ijikwa shuga na nrụgide ọbara — nke dị mkpa maka igbochi shuga nwa nne na pre-eclampsia. Ọ nwere nasunin, nke na-echekwa akpụkpọ selụ ahụ.',
        'Ba ta da yawan calories amma tana da yawan fiber da antioxidants. Tana taimakawa wajen sarrafa suga da hawan jini — wanda ke da muhimmanci wajen hana ciwon suga na ciki da pre-eclampsia. Tana da nasunin, wanda ke kāre bangon ƙwayoyin jiki.',
      ),
    mamaVoiceTip:
      t(
        'Garden egg is one of the safest vegetables in pregnancy. It helps keep your blood pressure steady and your sugar balanced.',
        'Igba jẹ́ ọ̀kan lára ewébẹ̀ tó pọjọpọ̀ ààbò jùlọ nígbà oyún. Ó ń ràn ọ́ lọ́wọ́ láti jẹ́ kí ìfúnpá ẹ̀jẹ̀ rẹ dúró ṣinṣin àti kí suga rẹ mọ ìwọ̀n.',
        'Anara bụ otu n\'ime akwụkwọ nri kachasị nchekwa n\'oge ime. Ọ na-enyere gị aka ime ka nrụgide ọbara gị dịgide na shuga gị dịrị n\'ọkwa kwesịrị ekwesị.',
        'Gauta na ɗaya daga cikin ganyayen abinci mafi aminci a lokacin ciki. Tana taimaka wa hawan jininki ya kasance daidai da kuma daidaita sukarinki.',
      ),
    dangerWarning: null,
    preparationTips:
      t(
        'Can be eaten raw as a snack with garden egg sauce (made with crayfish and palm oil), boiled, or added to stews. The white variety (garden egg) is slightly bitter — the green type is milder.',
        'A lè jẹ ẹ́ ní àìsè gẹ́gẹ́ bí ìjẹ-fàlàlà pẹ̀lú ọbẹ̀ igba (tí a fi ẹ̀gẹ̀ àti epo pupa ṣe), a lè bò ó, tàbí kí a fi kún ìbùkúnfún. Igba funfun ń dùn níwọ̀nba — irú aláwọ̀ ewé máa ń dùn kéré.',
        'Enwere ike iri ya na akụrụghị nri dị ka ihe oriri nta na sọsị anara (nke e ji azụ mmiri na mmanụ nkwụ mee), a nyụọ ya n\'ọkụ, ma ọ bụ tinye n\'ofe. Ụdị ọcha (anara) na-alụ ntakịrị — ụdị akwụkwọ ndụ na-alụ obere.',
        'Ana iya cin ta danye a matsayin abun ciye-ciye da miyar gauta (wanda aka yi da kifin kifi da man dabino), a dafa ta, ko a ƙara ta cikin miya. Nau\'in fari (gauta) yana da ɗan ɗaci — nau\'in kore yana da sauƙi.',
      ),
    affordabilityRating: 1,
    availabilityRating: 1,
    imageUrl: ['https://res.cloudinary.com/djnl9luvi/image/upload/v1783790603/help-mum/foods/Garden-egg_am4gfs.jpg',
    ],
    nutritionalValues: per100g(25, 1.0, 6.0, 0.2, 3.0, 22, 0.4, 18, 5, 22, 14, 0.2),
    suitableFor: [FoodStageEnum.Both],
    trimesterRecommendation: [TrimesterEnum.All],
    keyNutrients: ['Fibre', 'Antioxidants', 'Potassium'],
    servingSuggestion: t(
      '2–3 medium garden eggs as a snack or side dish.',
      'Igba alábọ̀dé méjì sí mẹ́ta gẹ́gẹ́ bí ìjẹ-fàlàlà tàbí oúnjẹ ẹ̀gbẹ́.',
      'Anara nke etiti abụọ ruo atọ dị ka ihe oriri nta ma ọ bụ ihe oriri na-esote nri.',
      'Gauta matsakaici guda biyu zuwa uku a matsayin abun ciye-ciye ko abincin gefe.',
    ),
    pairsWellWith: ['Garden Egg Sauce', 'Crayfish', 'Palm Oil', 'Boiled Yam'],
    avoidWith: null,
    isHighIron: false,
    isHighFolate: false,
    isHighCalcium: false,
    isHighProtein: false,
    isHighVitaminC: false,
  },
  {
    name: t('Waterleaf', 'Ewe Gbure', 'Mgbolodi', 'Ganyen Ruwa'),
    category: FoodCategoryEnum.Vegetables,
    benefits:
      t(
        'Very high water content keeps the body hydrated. Rich in folate, iron, calcium, and vitamins A and C. Supports kidney function and helps prevent oedema (leg swelling) in pregnancy.',
        'Omi tó pọ̀ nínú rẹ̀ ń jẹ́ kí ara ní omi tó tó. Ó ní folate, irin, calcium, àti vitamin A àti C lọ́pọ̀lọpọ̀. Ó ń ràn iṣẹ́ kíndìnrín lọ́wọ́, ó sì ń ràn lọ́wọ́ láti dènà wíwú ẹsẹ̀ (oedema) nígbà oyún.',
        'Oke ọnụ mmiri dị ya na ya na-eme ka ahụ nwee mmiri zuru ezu. Ọ bara ụba na folate, iron, calcium, na vitamin A na C. Ọ na-akwado ọrụ akụrụ, ọ na-enyekwa aka igbochi mkpọtụ ụkwụ (oedema) n\'oge ime.',
        'Yawan ruwan da ke cikinta yana taimakawa jiki ya kasance da isasshen ruwa. Tana da folate, ƙarfe (iron), calcium, da bitamin A da C masu yawa. Tana taimaka wa aikin koda kuma tana taimakawa hana kumburin ƙafa (oedema) a lokacin ciki.',
      ),
    mamaVoiceTip:
      t(
        'Waterleaf is great if your legs are swollen. It helps your kidneys flush out extra water and gives your blood the folate it needs.',
        'Ewe gbure dára gan-an tí ẹsẹ̀ rẹ bá ń wú. Ó ń ràn kíndìnrín rẹ lọ́wọ́ láti yọ omi àṣejù jáde, ó sì ń fún ẹ̀jẹ̀ rẹ ní folate tí ó nílò.',
        'Mgbolodi dị mma nke ukwuu ma ọ bụrụ na ụkwụ gị na-akpọtụ. Ọ na-enyere akụrụ gị aka ịchụpụ mmiri buru ibu, ọ na-enyekwa ọbara gị folate ọ chọrọ.',
        'Ganyen ruwa yana da matuƙar amfani idan ƙafafunki suna kumbura. Yana taimaka wa kodanki fitar da ruwan da ya wuce kima, kuma yana ba wa jininki folate da yake bukata.',
      ),
    dangerWarning:
      t(
        'High in oxalates — avoid eating in very large amounts if you have kidney stones.',
        'Ó ní oxalate lọ́pọ̀lọpọ̀ — yẹra fún jíjẹ ẹ́ ní ìwọ̀n tó pọ̀ jù tí o bá ní òkúta kíndìnrín.',
        'Ọ bara ụba n\'oxalate — zere iri ya nke ukwuu ma ọ bụrụ na ị nwere nkume akụrụ.',
        'Tana da yawan oxalates — a guji cin ta da yawa idan kina da duwatsun koda.',
      ),
    preparationTips:
      t(
        'Wash well and add to egusi or edikaikong soup. Often combined with ugu in edikaikong (Cross River style) — this combination is one of the most nutritious Nigerian soups for pregnant women.',
        'Fọ ọ́ dáradára kí o sì fi kún obe egusi tàbí edikaikong. A sábà máa ń fi kún ugu nínú edikaikong (irú tí wọ́n ń se ní Cross River) — àkópọ̀ yìí jẹ́ ọ̀kan lára àwọn obe Nàìjíríà tó ní èròjà oúnjẹ jùlọ fún aboyún.',
        'Saa ya nke ọma ma tinye n\'ofe egusi ma ọ bụ edikaikong. A na-ejikarị ya na ugu eme edikaikong (ụdị Cross River) — ngwakọta a bụ otu n\'ime ofe Naijiria kacha baa uru nye ndị inyom dị ime.',
        'A wanke ta sosai a ƙara cikin miyar egusi ko edikaikong. Ana yawan haɗa ta da ugu wajen yin edikaikong (irin na Cross River) — wannan haɗin yana ɗaya daga cikin miyoyin Najeriya mafi gina jiki ga mata masu ciki.',
      ),
    affordabilityRating: 1,
    availabilityRating: 1,
    imageUrl: [
      'https://res.cloudinary.com/djnl9luvi/image/upload/v1783779030/help-mum/foods/waterleaf/waterleaf-1.jpg', "https://res.cloudinary.com/djnl9luvi/image/upload/v1783790525/help-mum/foods/water-leaf-soup_vv0fnm.jpg",
    ],
    nutritionalValues: per100g(19, 2.0, 3.0, 0.3, 1.2, 60, 2.0, 98, 28, 60, 300, 0.3),
    suitableFor: [FoodStageEnum.Pregnant, FoodStageEnum.Both],
    trimesterRecommendation: [TrimesterEnum.All],
    keyNutrients: ['Folate', 'Iron', 'Calcium'],
    servingSuggestion: t(
      'Included in edikaikong or egusi soup 3–4 times weekly.',
      'Fi kún obe edikaikong tàbí egusi ní ìgbà mẹ́ta sí mẹ́rin lóṣù.',
      'Etinyere n\'ofe edikaikong ma ọ bụ egusi ugboro atọ ruo anọ n\'izu.',
      'A haɗa ta cikin miyar edikaikong ko egusi sau uku zuwa huɗu a mako.',
    ),
    pairsWellWith: ['Ugu Leaves', 'Egusi', 'Smoked Shrimp', 'Palm Oil'],
    avoidWith: tArr(
      ['Excessive amounts if prone to kidney stones'],
      ['Ìwọ̀n tó pọ̀ jù tí o bá ní ìtẹ̀síwájú sí òkúta kíndìnrín'],
      ['Iri buru ibu ma ọ bụrụ na ị na-enwekarị nkume akụrụ'],
      ['Yawan cin ta idan kina da saurin kamuwa da duwatsun koda'],
    ),
    isHighIron: true,
    isHighFolate: true,
    isHighCalcium: false,
    isHighProtein: false,
    isHighVitaminC: false,
  },

  // ──────────────────────────────────────────────────────────────
  //  LEGUMES
  // ──────────────────────────────────────────────────────────────
  {
    name: t('Black-eyed Peas', 'Ewa', 'Agwa', 'Wake'),
    category: FoodCategoryEnum.Legumes,
    benefits:
      t(
        'One of the best plant-based proteins in Nigerian cuisine. Packed with folate, which is critical in the first trimester for preventing neural tube defects (open spine). Also provides iron, zinc, and slow-release energy.',
        'Ọ̀kan lára àwọn amuaradá tó dára jùlọ láti ara ewéko nínú oúnjẹ Nàìjíríà. Ó ní folate lọ́pọ̀lọpọ̀, èyí tó ṣe pàtàkì gan-an nínú oṣù mẹ́ta àkọ́kọ́ oyún láti dènà àbùkù ọpa-ẹ̀yìn ọmọ (open spine). Ó tún ní irin, zinc, àti okun tó lọ́ra tí ó máa ń fúnni.',
        'Otu n\'ime protein sitipulu kacha mma na nri Naijiria. Ọ bara ụba na folate, nke dị mkpa n\'ọnwa mbụ nke ime iji gbochie nsogbu ọkpụkpụ azụ nwa (open spine). Ọ na-enyekwa iron, zinc, na ike na-agbaso nwayọọ nwayọọ.',
        'Ɗaya daga cikin mafi kyawun sinadarin protein na tsire-tsire a abincin Najeriya. Tana da yawan folate, wanda ke da matuƙar muhimmanci a farkon watanni uku na ciki wajen hana lahani na kashin baya na jariri (open spine). Tana kuma ba da ƙarfe (iron), zinc, da kuzari mai jinkirin fitowa.',
      ),
    mamaVoiceTip:
      t(
        'Beans and yam or beans and plantain is one of the best meals you can eat in pregnancy. The protein and folate protect your baby\'s brain and spine from the very beginning.',
        'Ewa àti iṣu tàbí ewa àti ọ̀gẹ̀dẹ̀ jẹ́ ọ̀kan lára oúnjẹ tó dára jùlọ tí o lè jẹ nígbà oyún. Amuaradá àti folate inú rẹ̀ ń dáàbò bo ọpọlọ àti ọpa-ẹ̀yìn ọmọ rẹ láti ìbẹ̀rẹ̀pẹ̀pẹ̀.',
        'Agwa na ji ma ọ bụ agwa na ojoji bụ otu n\'ime nri kacha mma ị nwere ike iri n\'oge ime. Protein na folate na-echekwa ụbụrụ na ọkpụkpụ azụ nwa gị site na mbido.',
        'Wake da doya ko wake da ayaba yana ɗaya daga cikin mafi kyawun abincin da za ki iya ci a lokacin ciki. Protein da folate a cikinsu suna kāre kwakwalwa da kashin baya na jaririnki tun daga farko.',
      ),
    dangerWarning:
      t(
        'May cause gas and bloating. Soak beans overnight and discard soaking water before cooking to reduce this. If bloating is severe, pair with ginger tea.',
        'Ó lè fa afẹ́fẹ́ àti wíwú inú. Fi ewa sínú omi kí ó lọ́ ni gbogbo òru, kí o sì da omi náà nù kí o tó se ewa náà, láti dín èyí kù. Tí wíwú inú bá pọ̀jù, mu tii ginger pẹ̀lú rẹ̀.',
        'Ọ nwere ike ịkpata ikuku na afọ mbufu. Kwoo agwa n\'ime mmiri abalị dum ma wụpụ mmiri ahụ tupu ịsị ya iji belata nke a. Ọ bụrụ na afọ mbufu ahụ siri ike, jikọọ ya na tii ginger.',
        'Tana iya haifar da iskar gas da kumburin ciki. Ki jiƙa waken cikin ruwa dare guda ki zubar da ruwan kafin dafawa domin rage haka. Idan kumburin ciki ya yi tsanani, ki sha shayin ginger tare da shi.',
      ),
    preparationTips:
      t(
        'Soak overnight to reduce cooking time and gas. Cook as ewa agoyin with spicy sauce, moi moi (steamed bean pudding), or akara (bean cakes). Moi moi is particularly easy to digest.',
        'Fi sínú omi ní gbogbo òru láti dín àkókò sise àti afẹ́fẹ́ kù. Se é gẹ́gẹ́ bí ewa agoyin pẹ̀lú ọbẹ̀ atíkanra, moi moi (ewa tí a yan), tàbí akara. Moi moi rọrùn jùlọ láti jẹun.',
        'Kwoo ya n\'ime mmiri abalị dum iji belata oge isi nri na ikuku. Sie ya dị ka ewa agoyin na sọsị dị ọkụ ọkụ, moi moi (agwa a nyụrụ anyụ), ma ọ bụ akara. Moi moi na-adị mfe nri karịa ndị ọzọ.',
        'Ki jiƙa waken dare guda domin rage lokacin dafawa da iskar gas. Ki dafa shi a matsayin ewa agoyin da miya mai yaji, moi moi (waken da aka tafasa a tururi), ko akara. Moi moi yana da sauƙin narkewa musamman.',
      ),
    affordabilityRating: 1,
    availabilityRating: 1,
    imageUrl: [
      "https://res.cloudinary.com/djnl9luvi/image/upload/v1783792050/help-mum/foods/bean_wwbzan.jpg",
      'https://res.cloudinary.com/djnl9luvi/image/upload/v1783790723/help-mum/foods/beans-plantain_rqtr5d.jpg',
    ],
    nutritionalValues: per100g(127, 8.0, 23.0, 0.5, 6.5, 130, 2.2, 50, 1, 110, 3, 1.0),
    suitableFor: [FoodStageEnum.Both],
    trimesterRecommendation: [TrimesterEnum.All],
    keyNutrients: ['Folate', 'Protein', 'Iron'],
    servingSuggestion: t(
      'One cup of cooked beans (about 180g) at least 3 times per week.',
      'Ago ewa tí a sè kan (nǹkan bí 180g) ó kéré tán ní ìgbà mẹ́ta lóṣù.',
      'Otu iko agwa esiri esi (ihe dị ka 180g) ọ dịkarịa ala ugboro atọ n\'izu.',
      'Kofi ɗaya na waken da aka dafa (kimanin gram 180) aƙalla sau uku a mako.',
    ),
    pairsWellWith: ['Yam', 'Plantain', 'Garri (for swallow)', 'Rice', 'Palm Oil', 'Orange (to boost iron absorption)'],
    avoidWith: null,
    isHighIron: true,
    isHighFolate: true,
    isHighCalcium: false,
    isHighProtein: true,
    isHighVitaminC: false,
  },

  {
    name: t('Groundnut', 'Ẹpa', 'Ahụekere', 'Gyaɗa'),
    category: FoodCategoryEnum.Legumes,
    benefits:
      t(
        'High in healthy fats, protein, and folate. The fats support your baby\'s brain development and help your body absorb fat-soluble vitamins A, D, E, and K. Great energy booster for breastfeeding mothers.',
        'Ó ní ọ̀rá tó dára, amuaradá, àti folate lọ́pọ̀lọpọ̀. Ọ̀rá inú rẹ̀ ń ràn ọpọlọ ọmọ rẹ lọ́wọ́ láti dàgbà, ó sì ń ràn ara lọ́wọ́ láti gba vitamin A, D, E, àti K tí ń tú nínú ọ̀rá. Ó dára gan-an fún fífún ìyá tí ń fún ọmú lókun.',
        'Ọ bara ụba na abụba ahụ dị mma, protein, na folate. Abụba ndị a na-akwado mmepe ụbụrụ nwa gị, ha na-enyekwa aka ahụ ịrahụ vitamin A, D, E, na K na-agbaze n\'abụba. Ọ na-enye nne na-enye nwa ara ike zuru ezu.',
        'Tana da yawan mai mai kyau, protein, da folate. Man da ke cikinta yana taimaka wa ci gaban kwakwalwar jaririnki, kuma yana taimaka wa jiki ɗaukar bitamin A, D, E, da K masu narkewa cikin mai. Tana da matuƙar amfani wajen ƙara ƙarfi ga uwaye masu shayarwa.',
      ),
    mamaVoiceTip:
      t(
        'A small handful of groundnuts in the afternoon gives you lasting energy and healthy fat for your baby\'s brain. It\'s also great for making more breast milk.',
        'Ẹ̀kúnwọ́ ẹpa kékeré ní ọ̀sán máa fún ọ ní agbára tó máa dúró àti ọ̀rá tó dára fún ọpọlọ ọmọ rẹ. Ó tún dára gan-an fún jíjẹ́ kí wàrà ọmú rẹ pọ̀ sí i.',
        'Otu obere ọbụọbụ aka ahụekere n\'ehihie na-enye gị ike na-adịgide na abụba dị mma maka ụbụrụ nwa gị. Ọ dịkwa mma maka ime ka mmiri ara gị baa ụba karịa.',
        'Ɗan hannun gyaɗa a lokacin rana yana ba ki ƙarfi mai daɗewa da kuma mai mai kyau ga kwakwalwar jaririnki. Har wa yau tana da amfani wajen ƙara yawan nonon uwa.',
      ),
    dangerWarning:
      t(
        'If you or your family has a history of peanut allergy, consult your doctor before eating regularly. High in calories — keep portions moderate if concerned about excessive weight gain.',
        'Tí ìwọ tàbí ẹbí rẹ bá ní ìtàn àlerji ẹpa, bá dókítà rẹ sọ̀rọ̀ kí o tó bẹ̀rẹ̀ sí jẹ ẹ́ déédéé. Ó ní kalori lọ́pọ̀lọpọ̀ — jẹ ẹ́ ní ìwọ̀nba tí o bá ń bẹ̀rù pé ìwúwo rẹ lè pọ̀ jù.',
        'Ọ bụrụ na gị onwe gị ma ọ bụ ezinụlọ gị nwere akụkọ ihe mere eme nke allergy ahụekere, gwakọọ dọkịta gị tupu ị amalite iri ya mgbe niile. Ọ bara ụba na kalori — jiri ya n\'ọkwa kwesịrị ekwesị ma ọ bụrụ na ị na-echegbu onwe gị banyere ịba ụba n\'ịdị arọ nke ukwuu.',
        'Idan ke ko iyalinki kuna da tarihin allergy na gyaɗa, ki tuntuɓi likitanki kafin ki fara cin ta akai-akai. Tana da yawan calories — ki daidaita yawan cinta idan kina damuwa da yawan kiba.',
      ),
    preparationTips:
      t(
        'Eat roasted as a snack, use in groundnut soup (ofe ose) for soups, blend into groundnut paste for stew, or add to kunu drink. Groundnut soup with chicken is an excellent postpartum recovery meal.',
        'Jẹ ẹ́ ní yíyan gẹ́gẹ́ bí ìjẹ-fàlàlà, lò ó nínú obe ẹpa (ofe ose), gún un di èròjà ẹpa fún ọbẹ̀, tàbí fi kún kunu. Obe ẹpa pẹ̀lú adìẹ jẹ́ oúnjẹ tó dára gan-an fún ìtọ́jú ara lẹ́yìn ìbímọ.',
        'Rie ya a nyụrụ anyụ dị ka ihe oriri nta, jiri ya mee ofe ahụekere (ofe ose) maka ofe, gwakọta ya ka ọ ghọọ paste ahụekere maka ofe, ma ọ bụ tinye ya na kunu. Ofe ahụekere na ọkụkọ bụ nri mahaziri maka mgbake ahụ mgbe ọmụmụ nwa gasịrị.',
        'Ki ci ta gasasshiya a matsayin abun ciye-ciye, ki yi amfani da ita wajen yin miyar gyaɗa (ofe ose), ki niƙa ta zuwa manjar gyaɗa domin romo, ko ki ƙara ta cikin kunu. Miyar gyaɗa da kaza abinci ne mai matuƙar kyau don ganin an warke bayan haihuwa.',
      ),
    affordabilityRating: 1,
    availabilityRating: 1,
    imageUrl: [
      'https://res.cloudinary.com/djnl9luvi/image/upload/v1783792138/help-mum/foods/ground-nut_nvotky.jpg',
    ],
    nutritionalValues: per100g(567, 26.0, 16.0, 49.0, 8.5, 18, 1.3, 62, 0, 240, 0, 3.3),
    suitableFor: [FoodStageEnum.Postpartum, FoodStageEnum.Both],
    trimesterRecommendation: [TrimesterEnum.Second, TrimesterEnum.Third],
    keyNutrients: ['Healthy Fats', 'Protein', 'Folate'],
    servingSuggestion: t(
      'A small handful (30g) as a snack, or groundnut soup 2–3 times per week.',
      'Ẹ̀kúnwọ́ kékeré (30g) gẹ́gẹ́ bí ìjẹ-fàlàlà, tàbí obe ẹpa ní ìgbà méjì sí mẹ́ta lóṣù.',
      'Otu obere ọbụọbụ aka (30g) dị ka ihe oriri nta, ma ọ bụ ofe ahụekere ugboro abụọ ruo atọ n\'izu.',
      'Ɗan hannu kaɗan (gram 30) a matsayin abun ciye-ciye, ko miyar gyaɗa sau biyu zuwa uku a mako.',
    ),
    pairsWellWith: ['Kunu Drink', 'Chicken', 'Yam', 'Tuwo Shinkafa'],
    avoidWith: tArr(
      ['Avoid if known peanut allergy'],
      ['Yẹra fún un tí o bá ní àlerji ẹpa tí a mọ̀'],
      ['Zere ya ma ọ bụrụ na a maara na ị nwere allergy ahụekere'],
      ['A guji ta idan an san akwai allergy na gyaɗa'],
    ),
    isHighIron: false,
    isHighFolate: true,
    isHighCalcium: false,
    isHighProtein: true,
    isHighVitaminC: false,
  },

  {
    name: t('Soybean', 'Ewa Soya', 'Soya Bin', 'Wake Soya'),
    category: FoodCategoryEnum.Legumes,
    benefits: t(
      'Complete plant protein containing all essential amino acids. Excellent for mothers who cannot afford meat or fish regularly. High in calcium for bone health and isoflavones that support hormonal balance postpartum.',
      'Amuaradagba pipe lati ara ewebe ti o ni gbogbo amino acid pataki. O dara pupọ fun awọn iya ti ko le ra eran tabi eja nigbagbogbo. O ni kalisiomu pupọ fun egungun lile ati isoflavone ti o ran iya lọwọ lati ni iwontunwonsi homonu lẹhin ibimọ.',
      'Ọ bụ ndụmọdụ ndụ zuru ezu nke sitere na osisi nke nwere amino acid dị mkpa niile. Ọ dị mma nke ukwuu maka ndị nne na-enweghị ike ịzụta anụ ma ọ bụ azụ mgbe niile. O nwere ọtụtụ calcium maka ike ọkpụkpụ na isoflavone nke na-enyere nne aka inwe nguzozi homonu ka ọ mụsịa.',
      'Furotin cikakke daga tsire-tsire wanda ke da dukkan amino acid masu muhimmanci. Yana da amfani sosai ga uwaye da ba za su iya sayen nama ko kifi kullum ba. Yana da yawan calcium don karfin kasusuwa da isoflavone wanda ke taimaka wa uwa daidaita hormones bayan haihuwa.',
    ),
    mamaVoiceTip: t(
      'If you cannot afford meat today, eating wara (tofu) or soy milk gives your baby the same protein. It is cheap and very powerful food for a pregnant mother.',
      'Ti o ko ba le ra eran loni, jijẹ wara (tofu) tabi mimu wara soya yoo fun ọmọ rẹ ni amuaradagba kanna. Ounjẹ yi din owo ṣugbọn o lagbara pupọ fun aboyun.',
      'Ọ bụrụ na ị nweghị ike ịzụta anụ taa, iri wara (tofu) ma ọ bụ ịṅụ mmiri ara soya ga-enye nwa gị otu protein ahụ. Ọ bụ nri dị ọnụ ala ma dị ike nke ukwuu maka nwanyị dị ime.',
      'Idan ba za ki iya sayen nama ba a yau, cin wara (tofu) ko shan madarar soya zai ba jaririnki irin wannan furotin. Abinci ne mai arha amma mai matukar karfi ga mace mai ciki.',
    ),
    dangerWarning: t(
      'Some women with thyroid problems should moderate soy intake — consult your doctor. In general food amounts, soy is safe for pregnant and breastfeeding women.',
      'Awọn obinrin kan ti o ni isoro tairodu yẹ ki o dinku bi wọn ṣe njẹ soya - ba dokita rẹ sọrọ. Ṣugbọn ni gbogbogbo, soya wa ni aabo fun aboyun ati awọn iya ti nmu ọmu.',
      'Ụfọdụ ndị inyom nwere nsogbu thyroid kwesịrị ibelata ohere ha na-eri soya - jụta dọkịta gị ase. N\'ozuzu, soya bụ ihe dị mma na nchekwa maka nwanyị dị ime na ndị na-enye nwa ara.',
      'Wasu mata masu matsalar thyroid ya kamata su rage yawan cin soya - tuntuɓi likitanki. Amma gabaɗaya, soya abinci ne mai aminci ga mata masu ciki da masu shayarwa.',
    ),
    preparationTips: t(
      'Cook soybean as wara (Nigerian tofu) — fry in oil and add to soups. Blend as soy milk. Roast soybeans and grind as soy powder to add to pap. Soy can replace or extend meat in any stew.',
      'Se soya bi wara (tofu ti ile Naijiria) - din ninu epo ki o si fi kun ọbẹ. Lọ o di wara soya. Yan soya ki o lọ o di iyẹfun soya lati fi kun pap. Soya le rọpo tabi fi kun si eran ninu obe eyikeyi.',
      'Sie soya ka wara (tofu Naịjirịa) - gwaa ya na mmanụ, tinye ya na ofe. Gwakọta ya ka ọ bụrụ mmiri ara soya. Hụọ soya ọkụ, gwaa ya ka ọ bụrụ ntụ ntụ soya iji tinye na pap. Soya nwere ike dochie ma ọ bụ gbatịa anụ n\'ime ofe ọ bụla.',
      'Dafa soya kamar wara (tofu na Najeriya) - soya a man ki sanya a miya. Nika ta zama madarar soya. Gasa wake soya ki nika ta zama garin soya don sanyawa a koko. Soya na iya maye gurbin ko ƙara wa kowace miya nama.',
    ),
    affordabilityRating: 1,
    availabilityRating: 1,
    imageUrl: [
      'https://res.cloudinary.com/djnl9luvi/image/upload/v1783792466/help-mum/foods/nigerian-tofu_bphxqz.jpg', "https://res.cloudinary.com/djnl9luvi/image/upload/v1783792465/help-mum/foods/fried-tofu_hdxtu2.jpg"
    ],
    nutritionalValues: per100g(173, 17.0, 10.0, 9.0, 6.0, 375, 4.4, 140, 6, 55, 1, 1.8),
    suitableFor: [FoodStageEnum.Both],
    trimesterRecommendation: [TrimesterEnum.All],
    keyNutrients: ['Protein', 'Calcium', 'Iron'],
    servingSuggestion: t(
      'One cup of cooked soybean, 2–3 pieces of fried wara, or a glass of soy milk daily.',
      'Ago kan ti soya ti a se, ege wara meji si meta ti a din, tabi gilasi kan ti wara soya lojoojumọ.',
      'Otu iko soya esiri esi, iberibe wara abụọ ruo atọ a ghere aghe, ma ọ bụ otu iko mmiri ara soya kwa ụbọchị.',
      'Kofi ɗaya na soya da aka dafa, guda biyu zuwa uku na wara da aka soya, ko gilashin madarar soya kowace rana.',
    ),
    pairsWellWith: ['Pap (Ogi)', 'Jollof Rice', 'Egusi Soup', 'Yam Porridge'],
    avoidWith: tArr(
      ['Moderate if diagnosed with thyroid disorder'],
      ['Din i je ti o ba ni arun tairodu'],
      ['Belata ya ma ọ bụrụ na achọpụtara gị nsogbu thyroid'],
      ['Rage idan an gano matsalar thyroid'],
    ),
    isHighIron: true,
    isHighFolate: false,
    isHighCalcium: true,
    isHighProtein: true,
    isHighVitaminC: false,
  },

  {
    name: t('Melon Seeds', 'Egusi', 'Egwusi', 'Gujiya'),
    category: FoodCategoryEnum.Legumes,
    benefits: t(
      'Energy-dense and rich in protein, zinc, magnesium, and healthy unsaturated fats. Zinc supports immune function and baby\'s cell growth. Magnesium helps reduce leg cramps in the third trimester.',
      'O ni agbara ounje ti o ga ati amuaradagba, zinc, magnesium, ati ọra ilera. Zinc ran eto ajesara ati idagbasoke sẹẹli ọmọ lọwọ. Magnesium ran lọwọ lati dinku ihamọ ẹsẹ ni oṣu mẹta ẹkẹta.',
      'O nwere ike nri dị elu na ọtụtụ protein, zinc, magnesium, na mmanụ dị mma. Zinc na-akwado ọrụ ahụ ike na uto sel nwa. Magnesium na-enyere aka belata mgbawa ụkwụ n\'ọnwa atọ nke atọ.',
      'Yana da yawan makamashi kuma yana da furotin, zinc, magnesium, da man lafiya. Zinc yana taimakawa garkuwar jiki da girman kwayoyin halittar jariri. Magnesium yana taimakawa rage kamun kafa a watanni ukun karshe.',
    ),
    mamaVoiceTip: t(
      'Egusi soup is not just delicious — it gives your baby zinc for growing cells and helps you with the leg cramps that often happen in the last months of pregnancy.',
      'Obe Egusi ko dun lasan - o fun ọmọ rẹ ni zinc fun idagbasoke sẹẹli o si ran ọ lọwọ pẹlu ihamọ ẹsẹ ti o maa nwaye ni awọn oṣu ikẹhin oyun.',
      'Ofe egwusi adịghị atọ ụtọ naanị - ọ na-enye nwa gị zinc maka uto sel ma na-enyere gị aka na mgbawa ụkwụ nke na-abịakarị n\'ọnwa ikpeazụ nke ime.',
      'Miyar gujiya ba dandano kawai take bayarwa ba - tana ba jaririnki zinc don girman kwayoyin halitta kuma tana taimaka miki da kamun kafa da ke faruwa a watanni na karshe na ciki.',
    ),
    dangerWarning: t(
      'High in calories — moderate consumption is ideal for women managing gestational diabetes or excessive weight gain.',
      'O ni kalori pupọ - o dara lati je e ni iwontunwonsi fun awọn obinrin ti o ni ito suga oyun tabi ti won n je iwuwo pupọ ju.',
      'O nwere ọtụtụ kalorii - iri ya n\'ọnụ ọgụgụ kwesịrị ekwesị dị mma maka ụmụ nwanyị na-ejikwa ọrịa shuga nke ime ime ma ọ bụ ịba ibu oke.',
      'Yana da yawan calories - cin shi cikin matsakaici ya fi dacewa da mata masu fama da ciwon suga na ciki ko karuwar nauyi mai yawa.',
    ),
    preparationTips: t(
      'Grind egusi seeds and fry in palm oil before adding to water/stock for soup. Combine with ugu, bitter leaf, or waterleaf. Add smoked fish, crayfish, and stockfish for complete nutrition.',
      'Lọ egusi ki o si din ninu epo pupa ki o to fi kun omi/omi obe fun obe. Fi kun ugu, ewuro, tabi gbure. Fi eja gbigbe, ede, ati okporoko kun fun ounje pipe.',
      'Gwaa mkpụrụ egwusi ma gwaa ya na mmanụ aki na ụrị tupu itinye ya na mmiri/ofe. Jikọta ya na ugu, onugbu, ma ọ bụ mmiri mmiri (waterleaf). Tinye azụ a nọ anọ, ede mmiri, na okporoko maka nri zuru oke.',
      'Nika iri gujiya ka soya a man ja kafin ka sanya a ruwa/miya. Haɗa da ganyen ugu, ganyen bitter leaf, ko waterleaf. Ƙara kifin da aka shanye, ɗanyen kifi (crayfish), da stockfish don cikakken abinci mai gina jiki.',
    ),
    affordabilityRating: 1,
    availabilityRating: 1,
    imageUrl: [
      'https://res.cloudinary.com/djnl9luvi/image/upload/v1783792820/help-mum/foods/melon-seeds_drizvx.webp', "https://res.cloudinary.com/djnl9luvi/image/upload/v1783793081/help-mum/foods/egusi-soup_fhnfxo.webp",
    ],
    nutritionalValues: per100g(559, 28.0, 11.0, 47.0, 3.5, 58, 3.7, 40, 2, 58, 28, 7.3),
    suitableFor: [FoodStageEnum.Both],
    trimesterRecommendation: [TrimesterEnum.All],
    keyNutrients: ['Zinc', 'Protein', 'Magnesium'],
    servingSuggestion: t(
      'Egusi soup (2–3 tablespoons of seeds per serving) 3–4 times per week.',
      'Obe Egusi (sibi nla meji si meta fun ipin kan) ni igba mẹta si mẹrin ni ọsẹ kan.',
      'Ofe egwusi (spuun nnukwu abụọ ruo atọ kwa oke) ugboro atọ ruo anọ n\'izu.',
      'Miyar gujiya (cokali biyu zuwa uku a kowace kaso) sau uku zuwa hudu a mako.',
    ),
    pairsWellWith: ['Ugu Leaves', 'Waterleaf', 'Smoked Fish', 'Stockfish', 'Fufu', 'Eba'],
    avoidWith: tArr(
      ['Large portions if managing gestational diabetes or weight gain'],
      ['Ipin nla ti o ba ni ito suga oyun tabi iwuwo pupọ'],
      ['Oke nri buru ibu ma ọ bụrụ na ị na-ejikwa ọrịa shuga nke ime ime ma ọ bụ ịba ibu'],
      ['Yawan cin abinci idan ana fama da ciwon suga na ciki ko karuwar nauyi'],
    ),
    isHighIron: false,
    isHighFolate: false,
    isHighCalcium: false,
    isHighProtein: true,
    isHighVitaminC: false,
  },

  // ──────────────────────────────────────────────────────────────
  //  PROTEINS
  // ──────────────────────────────────────────────────────────────
  {
    name: t('Smoked Fish', 'Eja Ẹfin', 'Azụ Anwụrụ Ọkụ', 'Kifin Shan Hayaki'),
    category: FoodCategoryEnum.Proteins,
    benefits: t(
      'High-quality protein and omega-3 fatty acids (DHA and EPA) that are critical for baby\'s brain, eye, and nervous system development. Also provides iodine for thyroid function, which controls the baby\'s brain development in the first trimester.',
      'Amuaradagba to dara ati ọra omega-3 (DHA ati EPA) ti o se pataki fun opolo, oju, ati eto iṣan ara ọmọ. O tun ni iodine fun tairodu, eyi ti o n dari idagbasoke opolo ọmọ ni oṣu mẹta akọkọ.',
      'Protein dị elu na omega-3 (DHA na EPA) nke dị mkpa maka ụbụrụ, anya, na sistemu akwara nwa. O nwekwara iodine maka ọrụ thyroid, nke na-achịkwa uto ụbụrụ nwa n\'ọnwa atọ mbụ.',
      'Furotin mai inganci da man omega-3 (DHA da EPA) wanda yake da matukar muhimmanci ga bunkasar kwakwalwa, ido, da tsarin jijiyoyin jariri. Har wa yau yana samar da iodine don aikin thyroid, wanda ke sarrafa bunkasar kwakwalwar jariri a watanni ukun farko.',
    ),
    mamaVoiceTip: t(
      'Smoked fish in your soup is one of the best things for your baby\'s brain. The omega-3 fat in fish builds the part of the brain responsible for thinking and seeing.',
      'Eja ẹfin ninu obe rẹ jẹ ọkan ninu awọn ohun to dara julọ fun opolo ọmọ rẹ. Ọra omega-3 ti o wa ninu eja n kọ apa opolo ti o ni idaamu fun ironu ati riran.',
      'Azụ anwụrụ ọkụ dị n\'ofe gị bụ otu n\'ime ihe kacha mma maka ụbụrụ nwa gị. Mmanụ omega-3 dị n\'azụ na-ewulite akụkụ ụbụrụ na-ahụ maka iche echiche na ịhụ ụzọ.',
      'Kifin shan hayaki a miyarki na daga cikin abubuwa mafi kyau ga kwakwalwar jaririnki. Man omega-3 da ke cikin kifi yana gina sashen kwakwalwar da ke da alhakin tunani da gani.',
    ),
    dangerWarning: t(
      'Avoid high-mercury fish (large tuna, shark, swordfish). Small smoked fish like panla, titus (mackerel), and herrings are safe. Ensure fish is fully cooked — avoid raw or undercooked fish.',
      'Yago fun eja ti o ni mercury pupọ (tuna nla, yanyan, swordfish). Awon eja kekere bi panla, titus (mackerel), ati herring wa ni aabo. Ri i daju pe eja ti jinna daadaa - yago fun eja aise tabi ti ko jinna daadaa.',
      'Zere azụ nwere ọtụtụ mercury (nnukwu tuna, shark, swordfish). Obere azụ dịka panla, titus (mackerel), na herring dị nchekwa. Gbaa mbọ hụ na azụ esiela nke ọma - zere azụ na-esighị ma ọ bụ na-esighị nke ọma.',
      'Ka guji kifaye masu yawan mercury (babban tuna, shark, swordfish). Kananan kifayen shan hayaki kamar panla, titus (mackerel), da herring suna da aminci. Ka tabbata an dafa kifin sosai - ka guji kifi danye ko wanda bai dafu sosai ba.',
    ),
    preparationTips: t(
      'Soak briefly in hot water to soften and remove excess salt before adding to soups. Use in egusi, edikaikong, ofe owerri, or okro soup. Dried/smoked crayfish is a safe, affordable alternative.',
      'Fi sinu omi gbigbona fun igba diẹ lati mu u rọ ati mu iyọ pupọ jade ki o to fi kun obe. Lo ninu obe egusi, edikaikong, ofe owerri, tabi obe ọka. Ede gbigbẹ jẹ aropo miiran ti o wa ni aabo ti ko si ni owo pupọ.',
      'Tinye ya na mmiri ọkụ obere oge iji mee ka ọ dị nro ma wepụ nnu ọzọ tupu itinye ya na ofe. Jiri ya mee egwusi, edikaikong, ofe owerri, ma ọ bụ ofe okwuru. Ede mmiri akpọnwụrụ akpọnwụ bụ ihe nchọpụta ọzọ dị nchekwa na ọnụ ala.',
      'Ka tsoma shi a ruwan zafi na dan lokaci don ya sassauta kuma ya rage yawan gishiri kafin ka sanya shi a miya. Ka yi amfani da shi a miyar gujiya, edikaikong, ofe owerri, ko miyar kubewa. Ɗanyen kifi mai bushewa (crayfish) zaɓi ne mai aminci kuma mai araha.',
    ),
    affordabilityRating: 1,
    availabilityRating: 1,
    imageUrl: [
      'https://res.cloudinary.com/djnl9luvi/image/upload/v1783793322/help-mum/foods/smoked-fish_cvrgyo.webp',
    ],
    nutritionalValues: per100g(120, 22.0, 0.0, 3.0, 0.0, 420, 1.0, 60, 0, 8, 14, 0.8),
    suitableFor: [FoodStageEnum.Pregnant, FoodStageEnum.Postpartum, FoodStageEnum.Both],
    trimesterRecommendation: [TrimesterEnum.All],
    keyNutrients: ['Omega-3 (DHA)', 'Protein', 'Iodine'],
    servingSuggestion: t(
      '60–100g of smoked fish in your daily soup.',
      'Giramu 60 si 100 ti eja ẹfin ninu obe rẹ lojoojumọ.',
      'Gram 60 ruo 100 nke azụ anwụrụ ọkụ n\'ime ofe gị kwa ụbọchị.',
      'Gram 60 zuwa 100 na kifin shan hayaki a miyarki kowace rana.',
    ),
    pairsWellWith: ['Egusi Soup', 'Okro Soup', 'Edikaikong', 'Ugu Leaves', 'Crayfish'],
    avoidWith: tArr(
      ['Large, high-mercury fish (shark, swordfish, large tuna)', 'Raw or undercooked fish'],
      ['Eja nla ti o ni mercury pupọ (yanyan, swordfish, tuna nla)', 'Eja aise tabi ti ko jinna daadaa'],
      ['Nnukwu azụ nwere ọtụtụ mercury (shark, swordfish, nnukwu tuna)', 'Azụ na-esighị ma ọ bụ na-esighị nke ọma'],
      ['Manyan kifaye masu yawan mercury (shark, swordfish, babban tuna)', 'Kifi danye ko wanda bai dafu sosai ba'],
    ),
    isHighIron: false,
    isHighFolate: false,
    isHighCalcium: false,
    isHighProtein: true,
    isHighVitaminC: false,
  },

  {
    name: t('Egg', 'Ẹyin', 'Akwa', 'Kwai'),
    category: FoodCategoryEnum.Proteins,
    benefits: t(
      'One of the most affordable and complete foods available. Contains choline — a nutrient essential for baby\'s brain and spinal cord development, often missing from prenatal supplements. Also provides vitamins D, B12, and selenium.',
      'O jẹ ọkan ninu awọn ounjẹ ti ko ni owo pupọ ti o si pe julọ. O ni choline ninu - ounjẹ pataki fun idagbasoke opolo ati ọpa ẹhin ọmọ, eyi ti igba miran ko si ninu awọn oogun oyun. O tun ni vitamin D, B12, ati selenium.',
      'Ọ bụ otu n\'ime nri kacha dị ọnụ ala ma zuo oke. O nwere choline - nutrient dị mkpa maka mmepe ụbụrụ na ọkpụkpụ azụ nwa, nke na-adịkarị na-adịghị na ọgwụ nrịba nne ime. O nwekwara vitamin D, B12, na selenium.',
      'Yana daya daga cikin abinci masu araha kuma cikakku da ake samu. Yana da choline - abu mai gina jiki mai matukar muhimmanci ga bunkasar kwakwalwa da kashin baya na jariri, wanda galibi baya cikin maganin ciki. Har wa yau yana da vitamin D, B12, da selenium.',
    ),
    mamaVoiceTip: t(
      'One egg a day is one of the cheapest ways to protect your baby\'s brain. The yellow yolk especially has choline which builds the memory part of the brain.',
      'Ẹyin kan lojoojumọ jẹ ọkan ninu awọn ọna ti ko gbowo lati dabobo opolo ọmọ rẹ. Pataki julọ, ẹyin ofeefee ni choline ti o kọ apa opolo ti o ni idaamu iranti.',
      'Otu akwa kwa ụbọchị bụ otu n\'ime ụzọ dị ọnụ ala iji chekwaba ụbụrụ nwa gị. Karịsịa, ọdụ akwa nwere odo edo nwere choline nke na-ewulite akụkụ ụbụrụ na-echekwa ncheta.',
      'Kwai daya a rana daya daga cikin hanyoyi mafi arha don kare kwakwalwar jaririnki. Musamman ma, gwaiduwa mai launin rawaya tana da choline wanda ke gina sashen kwakwalwar da ke da alhakin tunawa.',
    ),
    dangerWarning: t(
      'Always cook eggs fully during pregnancy — avoid runny yolks or raw eggs in drinks, which carry risk of salmonella infection. Hard-boiled or well-scrambled is safest.',
      'Se ẹyin daadaa nigbagbogbo nigba oyun - yago fun ẹyin ti ofeefee re ko jinna tabi ẹyin aise ninu ohun mimu, eyi ti o le fa arun salmonella. Ẹyin ti a bọ daadaa tabi ti a din daadaa ni o dara julọ.',
      'Sie akwa nke ọma mgbe niile n\'oge ime - zere ọdụ akwa na-agbaghị agba ma ọ bụ akwa na-esighị esi n\'ime ihe ọṅụṅụ, nke nwere ihe egwu ọrịa salmonella. Akwa e siri nke ọma ma ọ bụ nke a gwara nke ọma ka dịkarịsịrị nchekwa.',
      'Ko da yaushe a dafa kwai sosai lokacin ciki - ka guji gwaiduwa mai ruwa-ruwa ko kwan danye a cikin abin sha, wanda ke da hadarin cutar salmonella. Kwai da aka dahu sosai ko aka soya sosai (scramble) shi ne mafi aminci.',
    ),
    preparationTips: t(
      'Hard boil for an easy snack, scramble with tomatoes and onions (fried egg stew), add to moi moi, or include in vegetable stew. Egg sauce over yam or rice is a quick nutritious meal.',
      'Bọ daadaa fun ipanu to rọrun, din pelu tomati ati alubosa (ẹyin sisun), fi kun moi moi, tabi fi kun obe ẹfọ. Obe ẹyin lori isu tabi iresi jẹ ounjẹ to yara ti o si ni ounjẹ to peye.',
      'Sie ya nke ọma maka ihe oriri ngwa ngwa, gwaa ya na tomato na yabasị (ọfe akwa e ghere aghe), tinye ya na moi moi, ma ọ bụ tinye ya n\'ofe akwụkwọ nri. Ofe akwa na-eso ji ma ọ bụ osikapa bụ nri ngwa ngwa nwere nri zuru oke.',
      'Dafa sosai don sauki abun ci, soya da tumatir da albasa (kwan gasa), sanya a moi moi, ko haɗa da miyar ganye. Miyar kwai a kan doya ko shinkafa abinci ne mai sauri kuma mai gina jiki.',
    ),
    affordabilityRating: 1,
    availabilityRating: 1,
    imageUrl: [
      'https://res.cloudinary.com/djnl9luvi/image/upload/v1783793535/help-mum/foods/boiled-eggs_cwaqid.jpg',
    ],
    nutritionalValues: per100g(155, 13.0, 1.0, 11.0, 0.0, 124, 1.8, 56, 0, 44, 149, 1.3),
    suitableFor: [FoodStageEnum.Both],
    trimesterRecommendation: [TrimesterEnum.All],
    keyNutrients: ['Choline', 'Protein', 'Vitamin D'],
    servingSuggestion: t(
      '1–2 eggs daily, cooked thoroughly.',
      'Ẹyin kan si meji lojoojumọ, ti a se daadaa.',
      'Akwa otu ruo abụọ kwa ụbọchị, esiri esi nke ọma.',
      'Kwai daya zuwa biyu kowace rana, wanda aka dafa sosai.',
    ),
    pairsWellWith: ['Yam', 'Bread', 'Plantain', 'Moi Moi', 'Tomato Stew'],
    avoidWith: tArr(
      ['Raw or undercooked eggs (salmonella risk)'],
      ['Ẹyin aise tabi ti ko jinna daadaa (ewu salmonella)'],
      ['Akwa na-esighị ma ọ bụ na-esighị nke ọma (ihe egwu salmonella)'],
      ['Kwai danye ko wanda bai dafu sosai ba (hadarin salmonella)'],
    ),
    isHighIron: false,
    isHighFolate: false,
    isHighCalcium: false,
    isHighProtein: true,
    isHighVitaminC: false,
  },

  {
    name: t('Chicken', 'Adiye', 'Ọkụkọ', 'Kaza'),
    category: FoodCategoryEnum.Proteins,
    benefits: t(
      'Lean protein source with niacin (vitamin B3) and phosphorus that support baby\'s bone development and maternal tissue repair. Chicken broth/pepper soup is traditionally given to new mothers in many Nigerian communities for good reason — it is easy to digest and deeply nourishing.',
      'Orisun amuaradagba ti ko ni ọra pupọ, o ni niacin (vitamin B3) ati phosphorus ti o ran egungun ọmọ ati atunse ara iya lọwọ. Omi adiye/obe ata ni a maa fun awọn iya tuntun ni ọpọlọpọ awujọ Naijiria fun idi to dara - o rọrun lati jẹun o si n bọ ni kikun.',
      'Isi mmalite protein na-enweghị ọtụtụ abụba nwere niacin (vitamin B3) na phosphorus nke na-akwado mmepe ọkpụkpụ nwa na ndozi anụ ahụ nne. Ofe ọkụkọ/ofe ose bụ ihe a na-enyekarị ndị nne ọhụrụ n\'ọtụtụ obodo Naịjirịa n\'ihi ezigbo ihe kpatara ya - ọ dị mfe iripịa ma na-eri ezigbo nri.',
      'Tushen furotin marar yawan kitse wanda ke da niacin (vitamin B3) da phosphorus wadanda ke taimaka wa bunkasar kasusuwan jariri da gyaran nama na uwa. Ana ba sabbin uwaye miyar kaza/miyar barkono a al\'adance a garuruwa da dama na Najeriya saboda kyakkyawan dalili - yana da sauki narkewa kuma mai gina jiki sosai.',
    ),
    mamaVoiceTip: t(
      'Chicken pepper soup after delivery is not just tradition — it is real medicine. It helps your uterus heal, gives you protein, and warms your body from the inside.',
      'Obe ata adiye lẹhin ibimọ ki i se aṣa lasan - o jẹ oogun gidi. O ran ile-ọmọ rẹ lọwọ lati wo sàn, o fun ọ ni amuaradagba, o si mu ara rẹ gbona lati inu.',
      'Ofe ose ọkụkọ mgbe ọmụmụ nwa gasịrị abụghị naanị omenala - ọ bụ ezigbo ọgwụ. Ọ na-enyere akpa nwa gị aka ịgwọ ahụ, na-enye gị protein, ma na-eme ka ahụ gị dị ọkụ site n\'ime.',
      'Miyar barkono da kaza bayan haihuwa ba al\'ada ce kawai ba - magani ne na gaskiya. Yana taimaka wa mahaifarki warkarwa, yana ba ki furotin, kuma yana dumama jikinki daga ciki.',
    ),
    dangerWarning: t(
      'Ensure chicken is fully cooked to avoid listeria and salmonella. Avoid processed chicken products high in sodium.',
      'Ri i daju pe adiye ti jinna daadaa lati yago fun listeria ati salmonella. Yago fun awọn ọja adiye ti a ti se tẹlẹ ti o ni iyọ pupọ.',
      'Gbaa mbọ hụ na esiri ọkụkọ nke ọma iji zere listeria na salmonella. Zere ngwaahịa ọkụkọ e mepụtaranụ nwere ọtụtụ sodium.',
      'Ka tabbata an dafa kaza sosai don guje wa listeria da salmonella. Ka guji kayayyakin kaza da aka sarrafa masu yawan sodium.',
    ),
    preparationTips: t(
      'Chicken pepper soup with uziza and utazi leaves is the classic postpartum dish. Also use in stew, jollof rice, or ofe nsala (white soup). Grill or bake as a lighter option.',
      'Obe ata adiye pelu ewe uziza ati utazi ni ounjẹ ibile fun lẹhin ibimọ. Tun lo ninu obe, jollof rice, tabi ofe nsala (obe funfun). Yan tabi beki fun aṣayan to fẹẹrẹ.',
      'Ofe ose ọkụkọ na akwụkwọ uziza na utazi bụ ezigbo nri omenala mgbe ọmụmụ nwa gasịrị. Jirikwa ya mee ofe, jollof rice, ma ọ bụ ofe nsala (ofe ọcha). Hụọ ọkụ ma ọ bụ bake maka nhọrọ dị mfe.',
      'Miyar barkono da kaza tare da ganyen uziza da utazi shine abincin gargajiya bayan haihuwa. Hakanan a yi amfani da shi a miya, shinkafar jollof, ko ofe nsala (miya fari). A gasa ko a toya a matsayin zabi mai sauki.',
    ),
    affordabilityRating: 2,
    availabilityRating: 1,
    imageUrl: [
      'https://res.cloudinary.com/djnl9luvi/image/upload/v1783793925/help-mum/foods/chicken-1_vakhlp.jpg, https://res.cloudinary.com/djnl9luvi/image/upload/v1783793926/help-mum/foods/chicken-2_u0n6p1.jpg',
    ],
    nutritionalValues: per100g(165, 31.0, 0.0, 3.6, 0.0, 74, 1.0, 15, 0, 5, 21, 2.0),
    suitableFor: [FoodStageEnum.Both],
    trimesterRecommendation: [TrimesterEnum.All],
    keyNutrients: ['Protein', 'Niacin (B3)', 'Phosphorus'],
    servingSuggestion: t(
      '100–150g of cooked chicken 3–4 times per week.',
      'Giramu 100 si 150 ti adiye ti a se ni igba mẹta si mẹrin ni ọsẹ kan.',
      'Gram 100 ruo 150 nke ọkụkọ esiri esi ugboro atọ ruo anọ n\'izu.',
      'Gram 100 zuwa 150 na kaza da aka dafa sau uku zuwa hudu a mako.',
    ),
    pairsWellWith: ['Jollof Rice', 'Fried Plantain', 'Pepper Soup', 'Ofe Nsala', 'Ugba'],
    avoidWith: tArr(
      ['Undercooked chicken', 'High-sodium processed chicken products'],
      ['Adiye ti ko jinna daadaa', 'Awọn ọja adiye ti a ti se tẹlẹ ti o ni iyọ pupọ'],
      ['Ọkụkọ na-esighị nke ọma', 'Ngwaahịa ọkụkọ e mepụtaranụ nwere ọtụtụ sodium'],
      ['Kaza wanda bai dafu sosai ba', 'Kayayyakin kaza da aka sarrafa masu yawan sodium'],
    ),
    isHighIron: false,
    isHighFolate: false,
    isHighCalcium: false,
    isHighProtein: true,
    isHighVitaminC: false,
  },

  {
    name: t('Dried Crayfish', 'Ede Gbigbẹ', 'Ede Mmiri Akpọnwụrụ Akpọnwụ', 'Ɗanyen Kifi Mai Bushewa'),
    category: FoodCategoryEnum.Proteins,
    benefits: t(
      'Extremely nutrient-dense despite small serving sizes. Rich in calcium, zinc, selenium, and iodine. Iodine is critical in the first trimester for the baby\'s brain and thyroid development. Affordable and available year-round.',
      'O ni ounjẹ ti o pọ pupọ botilẹjẹpe a ko lo ọpọlọpọ rẹ. O ni kalisiomu, zinc, selenium, ati iodine pupọ. Iodine se pataki pupọ ni oṣu mẹta akọkọ fun opolo ọmọ ati idagbasoke tairodu. Ko wọn ati pe o wa ni gbogbo akoko.',
      'O nwere ọtụtụ nri n\'agbanyeghị na obere ego ka a na-eji ya. O nwere ọtụtụ calcium, zinc, selenium, na iodine. Iodine dị mkpa nke ukwuu n\'ọnwa atọ mbụ maka ụbụrụ nwa na mmepe thyroid. Ọ dị ọnụ ala ma dịrị mgbe niile n\'afọ.',
      'Yana da yawan abinci mai gina jiki duk kuwa da karancin yadda ake amfani da shi. Yana da yawan calcium, zinc, selenium, da iodine. Iodine yana da matukar muhimmanci a watanni ukun farko don kwakwalwar jariri da bunkasar thyroid. Yana da araha kuma ana samunsa duk shekara.',
    ),
    mamaVoiceTip: t(
      'The crayfish you add to your soup is doing so much work — it adds calcium for your baby\'s bones, iodine for the brain, and zinc for the immune system. Never skip your crayfish!',
      'Ede ti o fi kun obe rẹ n se ise pupọ - o fi kalisiomu kun fun egungun ọmọ rẹ, iodine fun opolo, ati zinc fun eto ajesara. Ma se fo ede rẹ rara!',
      'Ede mmiri ị na-etinye n\'ofe gị na-arụ ọtụtụ ọrụ - ọ na-agbakwunye calcium maka ọkpụkpụ nwa gị, iodine maka ụbụrụ, na zinc maka usoro ahụ ike. Ejila ede mmiri gị hapụ mgbe ọ bụla!',
      'Ɗanyen kifin da kike sanyawa a miyarki yana yin aiki mai yawa - yana kara wa kasusuwan jaririnki calcium, kwakwalwa iodine, da tsarin garkuwar jiki zinc. Kada ki taba barin ɗanyen kifinki!',
    ),
    dangerWarning: t(
      'High in sodium — if you have high blood pressure (pre-eclampsia risk), reduce the amount you use and avoid adding extra salt when cooking.',
      'O ni iyọ pupọ - ti o ba ni titẹ ẹjẹ giga (ewu pre-eclampsia), din iye ti o n lo ki o si yago fun fifi iyọ kun nigba ti o n se ounjẹ.',
      'O nwere ọtụtụ sodium - ọ bụrụ na ị nwere ọbara mgbali elu (ihe egwu pre-eclampsia), belata ọnụ ọgụgụ ị na-eji ma zere itinye nnu ọzọ mgbe ị na-esi nri.',
      'Yana da yawan sodium - idan kina da hawan jini (hadarin pre-eclampsia), rage yawan da kike amfani da shi kuma ki guji kara gishiri lokacin dafa abinci.',
    ),
    preparationTips: t(
      'Grind and add to soups, stews, and sauces. A standard serving in a pot of soup (2–3 tablespoons ground) significantly boosts the nutritional value of any meal.',
      'Lọ ki o si fi kun obe, ọbẹ, ati awọn obe miiran. Iye deede fun ikoko obe kan (sibi nla meji si meta ti a lọ) n mu iye ounjẹ ti ounjẹ eyikeyi pọ si gan-an.',
      'Gwaa ma tinye n\'ofe, stew, na ọfe dị iche iche. Ọtụtụ nkezi maka otu ite ofe (spuun nnukwu abụọ ruo atọ e gwara egwa) na-abawanye uru nri nke nri ọ bụla nke ukwuu.',
      'Nika ki sanya a miya, stew, da kayan ƙanshi daban-daban. Yawan da ya dace a tukunyar miya (cokali biyu zuwa uku da aka nika) yana kara darajar abinci mai gina jiki na kowane abinci sosai.',
    ),
    affordabilityRating: 1,
    availabilityRating: 1,
    imageUrl: [
      'https://res.cloudinary.com/djnl9luvi/image/upload/v1783793806/help-mum/foods/Cray-fish_wnmegh.jpg',
    ],
    nutritionalValues: per100g(292, 61.0, 0.0, 4.0, 0.0, 1800, 12.0, 380, 0, 12, 7, 5.4),
    suitableFor: [FoodStageEnum.Pregnant, FoodStageEnum.Postpartum, FoodStageEnum.Both],
    trimesterRecommendation: [TrimesterEnum.All],
    keyNutrients: ['Iodine', 'Calcium', 'Zinc'],
    servingSuggestion: t(
      '2–3 tablespoons of ground crayfish added to your daily soup or stew.',
      'Sibi nla meji si meta ti ede ti a lọ ti a fi kun obe tabi ọbẹ rẹ lojoojumọ.',
      'Spuun nnukwu abụọ ruo atọ nke ede mmiri e gwara egwa a na-agbakwunye n\'ofe gị ma ọ bụ stew kwa ụbọchị.',
      'Cokali biyu zuwa uku na ɗanyen kifin da aka nika a sanya a miyarki ko stew kowace rana.',
    ),
    pairsWellWith: ['All Nigerian Soups', 'Egusi', 'Ugu Leaves', 'Okro'],
    avoidWith: tArr(
      ['Reduce if managing high blood pressure (high sodium)'],
      ['Din i lo ti o ba ni titẹ ẹjẹ giga (iyọ pupọ)'],
      ['Belata ya ma ọ bụrụ na ị na-ejikwa ọbara mgbali elu (ọtụtụ sodium)'],
      ['Rage idan ana fama da hawan jini (yawan sodium)'],
    ),
    isHighIron: true,
    isHighFolate: false,
    isHighCalcium: true,
    isHighProtein: true,
    isHighVitaminC: false,
  },

  {
    name: t('Liver', 'Ẹdọ', 'Imeju', 'Hanta'),
    category: FoodCategoryEnum.Proteins,
    benefits: t(
      'The single most nutrient-dense food for iron and folate. One serving of beef liver provides more than a full day\'s requirement of folate and iron. Also extremely high in vitamin B12, vitamin A, and copper.',
      'O jẹ ounjẹ to ni irin ati folate julọ ju gbogbo re lọ. Ipin ẹdọ malu kan n pese irin ati folate to ju eyi ti a nilo fun ọjọ kan lọ. O tun ga pupọ ninu vitamin B12, vitamin A, ati bàbà (copper).',
      'Ọ bụ otu nri nwere ọtụtụ ígwè na folate karịa nri ọ bụla ọzọ. Otu oke ẹdọ ehi na-enye karịa ihe achọrọ kwa ụbọchị nke folate na ígwè. Ọ dịkwa oke elu na vitamin B12, vitamin A, na ọla kọpa (copper).',
      'Shi ne abinci mafi yawan gina jiki na iron da folate. Kaso daya na hantar shanu yana samar da fiye da bukatun kwana daya na folate da iron. Har wa yau yana da yawan vitamin B12, vitamin A, da copper.',
    ),
    mamaVoiceTip: t(
      'Liver once or twice a week is a powerful way to fight anaemia in pregnancy. Just a small piece gives you more iron and folate than many supplements.',
      'Ẹdọ lẹẹkan tabi lẹẹmeji ni ọsẹ kan jẹ ọna to lagbara lati ja aisan ẹjẹ ninu oyun. Ege kekere kan lasan a fun ọ ni irin ati folate ti o ju awọn oogun elera pupọ lọ.',
      'Ịrị ẹdọ otu ugboro ma ọ bụ ugboro abụọ n\'izu bụ ụzọ dị ike ị ga-eji lụso ọrịa anaemia n\'oge ime ime. Naanị obere iberibe ga-enye gị karịa ígwè na folate karịa ọtụtụ ọgwụ mgbakwunye.',
      'Cin hanta sau daya ko biyu a mako hanya ce mai karfi ta yaƙar anemia a lokacin ciki. Karamin yanki kadai zai ba ki iron da folate fiye da yawancin magungunan karin abinci.',
    ),
    dangerWarning: t(
      'Do NOT eat liver more than once or twice per week during pregnancy — it is very high in vitamin A (retinol), and too much can harm the baby. Once or twice weekly is safe and beneficial.',
      'MA se je ẹdọ ju lẹẹkan tabi lẹẹmeji lọ ni ọsẹ kan nigba oyun - o ga pupọ ninu vitamin A (retinol), ati pe pipọ le ṣe ipalara fun ọmọ. Lẹẹkan tabi lẹẹmeji ni ọsẹ wa ni aabo ati pe o ni anfani.',
      'EWEZUGA iri ẹdọ karịa otu ugboro ma ọ bụ ugboro abụọ n\'izu n\'oge ime ime - o dị oke elu na vitamin A (retinol), ma ọ bụrụ na ị riri karịa, ọ nwere ike imerụ nwa ahụ. Otu ugboro ma ọ bụ ugboro abụọ n\'izu dị nchekwa ma bara uru.',
      'KADA ki ci hanta fiye da sau daya ko biyu a mako yayin ciki - tana da matukar yawan vitamin A (retinol), kuma yawaita zai iya cutar da jariri. Sau daya ko biyu a mako yana da aminci kuma yana da amfani.',
    ),
    preparationTips: t(
      'Add to pepper soup, stew, or fried with onions and tomatoes. Slice thinly for quicker cooking. Combine with ugu soup for a maximum iron-folate meal.',
      'Fi kun obe ata, ọbẹ, tabi din pelu alubosa ati tomati. Ge e ni tinrin fun sise to yara. Fi kun obe ugu fun ounjẹ to ni irin ati folate pupọ julọ.',
      'Tinye n\'ofe ose, stew, ma ọ bụ ghee ya na yabasị na tomato. Bee ya obere obere maka isi ngwa ngwa. Jikọta ya na ofe ugu maka nri kacha nwee ígwè na folate.',
      'Ƙara a miyar barkono, stew, ko soya da albasa da tumatir. Yanka shi siriri don sauri dafawa. Haɗa da miyar ugu don abinci mafi yawan iron da folate.',
    ),
    affordabilityRating: 1,
    availabilityRating: 1,
    imageUrl: ["https://res.cloudinary.com/djnl9luvi/image/upload/v1783794051/help-mum/foods/liver-1_n14qug.webp", "https://res.cloudinary.com/djnl9luvi/image/upload/v1783794051/help-mum/foods/liver-1_n14qug.webp"],
    nutritionalValues: per100g(175, 27.0, 4.0, 5.0, 0.0, 78, 6.2, 6, 2, 215, 4968, 4.0),
    suitableFor: [FoodStageEnum.Pregnant, FoodStageEnum.Both],
    trimesterRecommendation: [TrimesterEnum.Second, TrimesterEnum.Third],
    keyNutrients: ['Iron', 'Folate', 'Vitamin B12'],
    servingSuggestion: t(
      'A small portion (50–80g) once or twice per week ONLY.',
      'Ipin kekere (giramu 50 si 80) lẹẹkan tabi lẹẹmeji NIKAN ni ọsẹ kan.',
      'Obere oke (gram 50 ruo 80) otu ugboro ma ọ bụ ugboro abụọ NANI n\'izu.',
      'Kadan kaso (gram 50 zuwa 80) sau daya ko biyu KAWAI a mako.',
    ),
    pairsWellWith: ['Ugu Soup', 'Pepper Soup', 'Stew with Rice or Yam'],
    avoidWith: tArr(
      ['More than twice per week (excessive vitamin A toxicity risk)'],
      ['Ju lẹẹmeji lọ ni ọsẹ kan (ewu majele vitamin A pupọ ju)'],
      ['Karịa ugboro abụọ n\'izu (ihe egwu nsi vitamin A karịrị akarị)'],
      ['Fiye da sau biyu a mako (hadarin yawan guba na vitamin A)'],
    ),
    isHighIron: true,
    isHighFolate: true,
    isHighCalcium: false,
    isHighProtein: true,
    isHighVitaminC: false,
  },

  // ──────────────────────────────────────────────────────────────
  //  GRAINS / STAPLES
  // ──────────────────────────────────────────────────────────────
  {
    name: t('Fermented Maize Porridge', 'Ogi (Pap)', 'Akamu (Pap)', 'Koko'),
    category: FoodCategoryEnum.Grains,
    benefits: t(
      'Fermented cereal porridge made from maize, millet, or sorghum. Easy to digest, gentle on the stomach, and naturally probiotic from the fermentation process. Ideal postpartum food that restores energy without straining the digestive system.',
      'Eyin oka (pap) ti a se lati agbado, ọka baba, tabi ọka. O rọrun lati jẹun, ko le fun ikun, o si ni awọn kokoro to dara fun ikun nipa ti ilana bíbà. Ounjẹ to dara julọ fun lẹhin ibimọ ti o mu agbara pada wa lai ṣe wahala fun eto ounjẹ.',
      'Achịcha ọka a kpọziri akpọzi sitere na ọka, ọka mmiri (millet), ma ọ bụ sorghum. Ọ dị mfe iripịa, dị nro n\'afọ, ma nwere ezigbo nje ọma (probiotics) site na usoro ịkpọzi ya. Nri kacha mma maka mgbe a mụsịrị nwa nke na-eweghachi ike n\'enweghị ịrụsi sistemu nri ọrụ ike.',
      'Koko na hatsi wanda aka yi shi daga masara, gero, ko dawa ta hanyar tsagawa (fermentation). Yana da sauki narkewa, mai laushi ga ciki, kuma yana da probiotics na dabi\'a sakamakon tsagawa. Abinci mafi kyau bayan haihuwa wanda ke maido da karfi ba tare da damun tsarin narkewa ba.',
    ),
    mamaVoiceTip: t(
      'Pap after delivery is tradition for a reason. It is easy on your stomach, hydrating, and gives you quick energy. Make it thicker and add moringa or soybean powder to make it even more powerful.',
      'Ogi lẹhin ibimọ jẹ aṣa fun idi to dara. O rọrun fun ikun rẹ, o n fun ara ni omi, o si n fun ọ ni agbara kiakia. Se e ni pọn diẹ ki o si fi iyẹfun moringa tabi soya kun lati mu u lagbara sii.',
      'Akamu mgbe a mụsịrị nwa bụ omenala n\'ihi ezigbo ihe. Ọ dị mfe n\'afọ gị, na-enye ahụ mmiri, ma na-enye gị ike ngwa ngwa. Mee ka ọ kpọchie karịa ma tinye ntụ ntụ moringa ma ọ bụ soya iji mee ka ọ dị ike karịa.',
      'Koko bayan haihuwa al\'ada ce saboda kyakkyawan dalili. Yana da sauki ga ciki, yana kara ruwa a jiki, kuma yana ba da sauri karfi. Ki dana ki kuma sanya garin moringa ko soya don kara masa karfi.',
    ),
    dangerWarning: t(
      'Plain pap is low in protein and fat — always fortify with soy powder, groundnut, moringa, or milk to make it nutritionally complete. Do not rely on pap alone.',
      'Ogi lasan ko ni amuaradagba ati ọra pupọ - ma fi iyẹfun soya, epa, moringa, tabi wara kun nigbagbogbo lati mu u pe. Ma gbẹkẹle ogi nikan.',
      'Naanị akamu enweghị ọtụtụ protein na abụba - jiri ntụ ntụ soya, ahụekere, moringa, ma ọ bụ mmiri ara ehi mee ya zuru oke mgbe niile. Ejila naanị akamu dabere.',
      'Koko kadai yana da karancin furotin da kitse - ko da yaushe a kara garin soya, gyada, moringa, ko madara don yin cikakken abinci mai gina jiki. Kada ki dogara da koko kadai.',
    ),
    preparationTips: t(
      'Mix pap powder with cold water, then add boiling water while stirring. Fortify with: soy powder (protein), moringa powder (iron/vitamins), groundnut paste (healthy fat), or full-cream milk (calcium). Sweeten with a little honey or sugar.',
      'Da iyẹfun ogi pọ pelu omi tutu, leyin naa fi omi gbigbona kun bi o se n rún. Fikun: iyẹfun soya (amuaradagba), iyẹfun moringa (irin/vitamin), ọsan epa (ọra to dara), tabi wara ọra kikun (kalisiomu). Fi oyin diẹ tabi suga dun un.',
      'Gwakọta ntụ ntụ akamu na mmiri oyi, mgbe ahụ tinye mmiri na-esi ọkụ ka ị na-akpagharị ya. Jiri ihe ndị a mee ya ka ọ zuo oke: ntụ ntụ soya (protein), ntụ ntụ moringa (ígwè/vitamin), ntụ ahụekere (abụba dị mma), ma ọ bụ mmiri ara ehi juru eju (calcium). Jiri obere mmanụ aṅụ ma ọ bụ shuga mee ka ọ tọọ ụtọ.',
      'Kwaba garin koko da ruwan sanyi, sannan a zuba ruwan zafi tare da tada shi. Ki kara masa karfi da: garin soya (furotin), garin moringa (iron/vitamins), man gyada (kitse mai lafiya), ko madara mai cikakken kitse (calcium). Ki dandana da dan zuma ko sukari.',
    ),
    affordabilityRating: 1,
    availabilityRating: 1,
    imageUrl: ["https://res.cloudinary.com/djnl9luvi/image/upload/v1783794604/help-mum/foods/pap_im94dr.jpg"],
    nutritionalValues: per100g(87, 2.0, 19.0, 0.5, 0.8, 10, 0.5, 10, 0, 8, 0, 0.3),
    suitableFor: [FoodStageEnum.Postpartum, FoodStageEnum.Both],
    trimesterRecommendation: [TrimesterEnum.All],
    keyNutrients: ['Carbohydrates', 'Probiotics', 'Energy'],
    servingSuggestion: t(
      'One bowl (300ml) fortified with moringa powder and milk, for breakfast.',
      'Ago kan (300ml) ti a fi iyẹfun moringa ati wara kun, fun ounjẹ owurọ.',
      'Otu efere (300ml) e ji ntụ ntụ moringa na mmiri ara ehi mee ka ọ zuo oke, maka nri ụtụtụ.',
      'Kwano daya (300ml) da aka kara wa garin moringa da madara, don karin kumallo.',
    ),
    pairsWellWith: ['Moringa Powder', 'Soy Powder', 'Milk', 'Groundnut Paste', 'Akara (Bean Cakes)', 'Moi Moi'],
    avoidWith: tArr(
      ['Plain pap alone as a complete meal — always fortify'],
      ['Ogi lasan gege bi ounjẹ pipe - ma fi kun nigbagbogbo'],
      ['Naanị akamu dị ka nri zuru oke - jiri ihe mgbakwunye mgbe niile'],
      ['Koko kadai a matsayin cikakken abinci - ko da yaushe a kara masa karfi'],
    ),
    isHighIron: false,
    isHighFolate: false,
    isHighCalcium: false,
    isHighProtein: false,
    isHighVitaminC: false,
  },

  {
    name: t('Oatmeal', 'Oatmeal', 'Oatmeal', 'Hatsin Oat'),
    category: FoodCategoryEnum.Grains,
    benefits: t(
      'Rich in beta-glucan fibre, which helps manage cholesterol and blood sugar. Contains iron, magnesium, and B vitamins. A filling breakfast that prevents the blood sugar spikes that contribute to gestational diabetes.',
      'Ó ní ọ̀pọ̀lọpọ̀ okun beta-glucan, èyí tí ó ń ràn ọ́ lọ́wọ́ láti darí kolesterol àti suga ẹ̀jẹ̀. Ó ní irin, magnesium, àti fitamini B nínú. Oúnjẹ àárọ̀ tí ó ń mú ọ dùn tán, tí kì í jẹ́ kí suga ẹ̀jẹ̀ ga lójijì, èyí tí ó lè fa àtọ̀gbẹ oyún.',
      'O nwere ọtụtụ eriri nri beta-glucan, nke na-enyere aka ijikwa kọlesterọl na shuga ọbara. O nwere igwe (iron), magnesium, na vitamin B. Nri ụtụtụ na-eju afọ nke na-egbochi mmụba mberede nke shuga ọbara nke na-akpata ọrịa shuga afọ ime.',
      'Yana da wadataccen fiber na beta-glucan, wanda ke taimakawa wajen sarrafa cholesterol da sukarin jini. Yana dauke da baƙin ƙarfe, magnesium, da bitamin B. Karin kumallo mai ƙoshi wanda ke hana hauhawar sukarin jini kwatsam wanda ke haddasa ciwon suga na ciki.',
    ),
    mamaVoiceTip: t(
      'Oats for breakfast keeps your blood sugar steady all morning. This helps you avoid the tiredness that comes when sugar goes up and down. It also helps if you have constipation.',
      'Jíjẹ oats ní àárọ̀ máa ń jẹ́ kí suga ẹ̀jẹ̀ rẹ dúró ṣinṣin ní gbogbo òwúrọ̀. Èyí máa ń ràn ọ́ lọ́wọ́ láti yẹra fún àárẹ̀ tí ń wá nígbà tí suga bá ń gòkè tí ó sì ń sọ̀kalẹ̀. Ó tún ń ràn ọ́ lọ́wọ́ bí inú rẹ bá le.',
      'Iri oats maka nri ụtụtụ na-eme ka shuga ọbara gị dịgide ọnụ ọgụgụ n\'ụtụtụ niile. Nke a na-enyere gị aka izere ike ọgwụgwụ nke na-abịa mgbe shuga na-arịgo na-agbadata. Ọ na-enyekwara aka ma ọ bụrụ na afọ na-esiri gị ike.',
      'Cin oats da safe yana taimakawa sukarin jinin ki ya kasance daidai a duk lokacin safiya. Wannan yana taimaka miki guje wa gajiyar da ke faruwa lokacin da sukari ya hau ya sauka. Har ila yau yana taimakawa idan kina da matsalar maƙarƙashiya.',
    ),
    dangerWarning: null,
    preparationTips: t(
      'Cook with milk or water, add banana slices, a spoon of groundnut paste, and a sprinkle of moringa powder for a complete fortified breakfast bowl. Available affordably at most markets.',
      'Se pẹ̀lú wàrà tàbí omi, fi ege ọ̀gẹ̀dẹ̀ kún un, ṣíbí kan ata ẹ̀pà, àti ìwọ̀nba lulú moringa láti rí oúnjẹ àárọ̀ pípé tí ó ní ọ̀pọ̀lọpọ̀ èròjà oúnjẹ. Ó wà ní ọ̀pọ̀ ọjà pẹ̀lú owó kékeré.',
      'Sie ya na mmiri ara ehi ma ọ bụ mmiri, tinye iberibe unere, otu ngaji ose groundnut, na ntakịrị ntụ moringa iji nweta nri ụtụtụ zuru ezu nke jupụtara na nutrient. A na-enweta ya n\'ọnụ ahịa dị mma n\'ọtụtụ ahịa.',
      'A dafa da madara ko ruwa, a ƙara guntun ayaba, cokali na man gyada, da ɗan kaɗan na garin moringa domin samun cikakken karin kumallo mai gina jiki. Ana samunsa da araha a kasuwanni da yawa.',
    ),
    affordabilityRating: 1,
    availabilityRating: 1,
    imageUrl: ["https://res.cloudinary.com/djnl9luvi/image/upload/v1783794851/help-mum/foods/oat-meal_m2jbu3.jpg"],
    nutritionalValues: per100g(389, 17.0, 66.0, 7.0, 11.0, 2, 4.7, 54, 0, 56, 0, 4.0),
    suitableFor: [FoodStageEnum.Both],
    trimesterRecommendation: [TrimesterEnum.All],
    keyNutrients: ['Fibre (beta-glucan)', 'Iron', 'Magnesium'],
    servingSuggestion: t(
      'One cup of cooked oats (180g) fortified with milk, banana, and groundnut paste.',
      'Ago kan oats tí a ti se (180g) tí a fi wàrà, ọ̀gẹ̀dẹ̀, àti ata ẹ̀pà kún un.',
      'Otu iko oats esiri esi (180g) e ji mmiri ara ehi, unere, na ose groundnut mee ka o bara ụba.',
      'Kofi ɗaya na oats da aka dafa (giram 180) tare da madara, ayaba, da man gyada.',
    ),
    pairsWellWith: ['Banana', 'Milk', 'Groundnut Paste', 'Moringa Powder', 'Honey'],
    avoidWith: null,
    isHighIron: true,
    isHighFolate: true,
    isHighCalcium: false,
    isHighProtein: true,
    isHighVitaminC: false,
  },

  {
    name: t('Rice', 'Iresi', 'Osikapa', 'Shinkafa'),
    category: FoodCategoryEnum.Grains,
    benefits: t(
      'The most widely consumed staple in Nigeria. Provides steady energy from complex carbohydrates. Parboiled rice retains more B vitamins than white rice. Combining with beans creates a complete protein meal with all essential amino acids.',
      'Ó jẹ́ oúnjẹ pàtàkì tí ó gbajúmọ̀ jùlọ ní Nàìjíríà. Ó ń fún ọ ní agbára tí ó dúró ṣinṣin láti inú carbohydrate tí ó díjú. Iresi parboiled ní fitamini B jù iresi funfun lọ. Bí a bá fi ẹ̀wà kún un, a máa ń rí oúnjẹ protein pípé tí ó ní gbogbo amino acid tí ara nílò.',
      'Ọ bụ nri kachasị a na-eri na Naijiria. Ọ na-enye ike na-adịgide site na carbohydrate dị mgbagwoju anya. Osikapa parboiled nwere vitamin B karịa osikapa ọcha. Ijikọ ya na agwa na-enye nri protein zuru oke nwere amino acid niile dị mkpa.',
      'Shine abincin da aka fi ci a ko\'ina cikin Najeriya. Yana ba da kuzari mai dorewa daga carbohydrate masu sarƙaƙƙiya. Shinkafar parboiled tana da bitamin B fiye da shinkafa fari. Haɗa ta da wake yana samar da cikakken abincin furotin mai dukkan amino acid masu muhimmanci.',
    ),
    mamaVoiceTip: t(
      'Rice and beans together is one of the best combinations you can eat in pregnancy. Together they form a complete protein — like eating chicken, but cheaper.',
      'Iresi àti ẹ̀wà papọ̀ jẹ́ ọ̀kan lára àkópọ̀ tí ó dára jùlọ tí o lè jẹ nígbà oyún. Papọ̀, wọ́n ń dá protein pípé — bí ẹni pé o ń jẹ adìẹ, àmọ́ ó din owó.',
      'Osikapa na agwa ejikọta bụ otu n\'ime mgwakọta kachasị mma i nwere ike iri n\'oge ime. Mgbe ejikọtara ha, ha na-emepụta protein zuru oke — dị ka iri anụ ọkụkọ, mana ọ dị ọnụ ala.',
      'Shinkafa da wake tare shine ɗaya daga cikin mafi kyawun haɗin abinci da za ki ci a lokacin ciki. Tare, suna samar da cikakken furotin — kamar cin kaza, amma mai arha.',
    ),
    dangerWarning: t(
      'White rice alone causes rapid blood sugar spikes. Always pair with vegetables and protein. If you have gestational diabetes, prefer smaller portions of parboiled rice with a lot of vegetables and protein.',
      'Iresi funfun nìkan lè mú kí suga ẹ̀jẹ̀ gòkè lójijì. Máa fi ewébẹ̀ àti protein kún un nígbà gbogbo. Bí o bá ní àtọ̀gbẹ oyún, yan ìwọ̀nba kékeré ti iresi parboiled pẹ̀lú ọ̀pọ̀lọpọ̀ ewébẹ̀ àti protein.',
      'Osikapa ọcha naanị na-akpata mmụba mberede nke shuga ọbara. Jikọtaa ya mgbe niile na akwụkwọ nri na protein. Ọ bụrụ na ị nwere ọrịa shuga afọ ime, họrọ obere ọnụọgụgụ osikapa parboiled na akwụkwọ nri na protein buru ibu.',
      'Shinkafa fari kaɗai tana haddasa hauhawar sukarin jini kwatsam. Ko da yaushe a haɗa ta da kayan lambu da furotin. Idan kina da ciwon suga na ciki, ki fi son ƙaramin adadin shinkafar parboiled tare da yawan kayan lambu da furotin.',
    ),
    preparationTips: t(
      'Cook as jollof rice with tomato, peppers, and vegetables. Pair with stew and ugu soup. Add to rice and beans (waakye style) for maximum nutrition. Parboiled rice is more nutritious than regular white rice.',
      'Se bí jollof rice pẹ̀lú tòmátì, ata, àti ewébẹ̀. Fi ọbẹ̀ àti ọbẹ̀ ugu jẹun. Fi kún iresi àti ẹ̀wà (bí waakye) fún oúnjẹ tí ó pé jùlọ. Iresi parboiled ní èròjà oúnjẹ ju iresi funfun lásán lọ.',
      'Sie ya dị ka osikapa jollof jiri tomato, ose, na akwụkwọ nri. Jikọta ya na ofe na ofe ugu. Tinye ya na osikapa na agwa (dị ka waakye) maka nri kachasị. Osikapa parboiled bara uru karịa osikapa ọcha nkịtị.',
      'A dafa a matsayin shinkafar jollof da tumatir, barkono, da kayan lambu. A haɗa da miya da miyar ugu. A ƙara wa shinkafa da wake (kamar salon waakye) domin cikakken gina jiki. Shinkafar parboiled tana da amfanin gina jiki fiye da shinkafa fari ta yau da kullum.',
    ),
    affordabilityRating: 1,
    availabilityRating: 1,
    imageUrl: ["https://res.cloudinary.com/djnl9luvi/image/upload/v1783796061/help-mum/foods/rice-1_wg5rlv.webp", "https://res.cloudinary.com/djnl9luvi/image/upload/v1783796062/help-mum/foods/rice-2_aosvqg.webp"],
    nutritionalValues: per100g(130, 2.7, 28.0, 0.3, 0.4, 1, 0.2, 10, 0, 8, 0, 0.5),
    suitableFor: [FoodStageEnum.Both],
    trimesterRecommendation: [TrimesterEnum.All],
    keyNutrients: ['Carbohydrates', 'B Vitamins', 'Energy'],
    servingSuggestion: t(
      'One medium plate of rice paired with protein (fish, chicken, beans) and a vegetable soup.',
      'Àwo iresi kan tí ó din, tí a fi protein (ẹja, adìẹ, ẹ̀wà) àti ọbẹ̀ ewébẹ̀ kún un.',
      'Otu efere osikapa etiti jikọtara na protein (azụ, anụ ọkụkọ, agwa) na ofe akwụkwọ nri.',
      'Farantin shinkafa matsakaici ɗaya tare da furotin (kifi, kaza, wake) da miyar kayan lambu.',
    ),
    pairsWellWith: ['Beans', 'Egusi Soup', 'Tomato Stew', 'Chicken', 'Smoked Fish', 'Plantain'],
    avoidWith: tArr(
      ['Eating rice alone in large portions if managing gestational diabetes'],
      ['Jíjẹ iresi nìkan ní ọ̀pọ̀lọpọ̀ iye bí o bá ní àtọ̀gbẹ oyún'],
      ['Iri naanị osikapa n\'ọnụọgụgụ buru ibu ma ọ bụrụ na ị na-eji ọrịa shuga afọ ime'],
      ['Cin shinkafa kaɗai a yawan adadi idan kina fama da ciwon suga na ciki'],
    ),
    isHighIron: false,
    isHighFolate: false,
    isHighCalcium: false,
    isHighProtein: false,
    isHighVitaminC: false,
  },

  {
    name: t('Yam', 'Isu', 'Ji', 'Doya'),
    category: FoodCategoryEnum.Grains,
    benefits: t(
      'A good source of complex carbohydrates, potassium, and vitamin B6. Potassium helps manage blood pressure and reduces fluid retention (oedema). Vitamin B6 is known to help with morning sickness in the first trimester.',
      'Ó jẹ́ orísun tí ó dára fún carbohydrate tí ó díjú, potassium, àti fitamini B6. Potassium ń ràn ọ́ lọ́wọ́ láti darí ẹ̀jẹ̀ ríru àti láti dín wíwú ara kù (oedema). A mọ̀ fitamini B6 pé ó ń ràn ọ́ lọ́wọ́ pẹ̀lú àìsàn òwúrọ̀ ní oṣù mẹ́ta àkọ́kọ́.',
      'Ọ bụ ezigbo isi iyi carbohydrate dị mgbagwoju anya, potassium, na vitamin B6. Potassium na-enyere aka ijikwa ọbara mgbali elu ma belata mmiri jupụtara n\'ahụ (oedema). A maara vitamin B6 na ọ na-enyere aka na ọgbụgbọ ụtụtụ n\'ọnwa atọ mbụ nke ime.',
      'Tana da wadataccen carbohydrate mai sarƙaƙƙiya, potassium, da bitamin B6. Potassium yana taimakawa wajen sarrafa hawan jini kuma yana rage kumburin jiki (oedema). An san bitamin B6 yana taimakawa da tashin zuciya na safe a farkon watanni uku na ciki.',
    ),
    mamaVoiceTip: t(
      'If you are feeling sick in the morning, plain boiled yam can help settle your stomach. The vitamin B6 in yam is one of the natural remedies for nausea in early pregnancy.',
      'Bí ara rẹ bá ń rú ní òwúrọ̀, isu tí a bọ̀ lásán lè ràn ọ́ lọ́wọ́ láti mú inú rẹ balẹ̀. Fitamini B6 tí ó wà nínú isu jẹ́ ọ̀kan lára àwọn ìtọ́jú àdánidá fún ríru ní ìbẹ̀rẹ̀ oyún.',
      'Ọ bụrụ na afọ na-adịghị gị mma n\'ụtụtụ, ji a nyụrụ ọkụ n\'efu nwere ike inyere gị aka ime ka afọ gị dajụọ. Vitamin B6 dị na ji bụ otu n\'ime ọgwụgwọ eke maka ọgbụgbọ na mbido ime.',
      'Idan kina jin tashin zuciya da safe, doyar da aka dafa kawai za ta iya taimaka wa cikinki ya natsu. Bitamin B6 da ke cikin doya yana daya daga cikin hanyoyin dabi\'a na magance tashin zuciya a farkon ciki.',
    ),
    dangerWarning: null,
    preparationTips: t(
      'Boil and serve with egg sauce, garden egg sauce, or vegetable stew. Pound into pounded yam (iyan) to eat with egusi or okro soup. Yam porridge (asaro) with vegetables and fish is a complete one-pot meal.',
      'Bọ̀ ọ́, kí o sì fi ọbẹ̀ ẹyin, ọbẹ̀ igbá, tàbí ọbẹ̀ ewébẹ̀ jẹun. Gún un di iyán láti fi jẹ pẹ̀lú ọbẹ̀ egusi tàbí ọbẹ̀ ilá. Àsáró (isu tí a se pẹ̀lú ewébẹ̀ àti ẹja) jẹ́ oúnjẹ pípé tí a se nínú ìkòkò kan.',
      'Sie ya, jiri ofe akwa, ofe garden egg, ma ọ bụ ofe akwụkwọ nri rie ya. Zọọ ya ghọọ iyan iji soro ofe egusi ma ọ bụ ofe okwuru rie. Asaro (ji esiri esi na akwụkwọ nri na azụ) bụ nri zuru oke esiri n\'otu ite.',
      'A dafa a ci da miyar kwai, miyar garden egg, ko miyar kayan lambu. A daka ya zama iyan don a ci da miyar egusi ko okra. Asaro (doya da kayan lambu da kifi) cikakken abinci ne da ake dafawa a tukunya guda.',
    ),
    affordabilityRating: 1,
    availabilityRating: 1,
    imageUrl: ["https://res.cloudinary.com/djnl9luvi/image/upload/v1783796540/help-mum/foods/yam_wfhbwh.jpg"],
    nutritionalValues: per100g(116, 1.5, 28.0, 0.1, 4.1, 9, 0.5, 14, 12, 22, 8, 0.2),
    suitableFor: [FoodStageEnum.Both],
    trimesterRecommendation: [TrimesterEnum.All],
    keyNutrients: ['Potassium', 'Vitamin B6', 'Fibre'],
    servingSuggestion: t(
      '2–3 medium slices of boiled yam or one bowl of yam porridge.',
      'Ege isu méjì sí mẹ́ta tí ó din tí a bọ̀ tàbí àwo àsáró kan.',
      'Iberibe ji abụọ ruo atọ nke etiti a nyụrụ ọkụ ma ọ bụ otu efere asaro.',
      'Yankan doya biyu zuwa uku matsakaita da aka dafa ko kwano guda na asaro.',
    ),
    pairsWellWith: ['Egg Sauce', 'Garden Egg Sauce', 'Egusi Soup', 'Vegetable Stew', 'Smoked Fish'],
    avoidWith: null,
    isHighIron: false,
    isHighFolate: false,
    isHighCalcium: false,
    isHighProtein: false,
    isHighVitaminC: false,
  },

  {
    name: t('Plantain', 'Ọ̀gẹ̀dẹ̀ Agbagba', 'Ojoko', 'Ayaba Manya'),
    category: FoodCategoryEnum.Grains,
    benefits: t(
      'Rich in potassium, magnesium, vitamin B6, and vitamin C. Ripe plantain contains natural sugars for quick energy. Unripe plantain has a lower glycaemic index and more resistant starch — better for blood sugar control. Magnesium helps with leg cramps.',
      'Ó ní ọ̀pọ̀lọpọ̀ potassium, magnesium, fitamini B6, àti fitamini C. Ògèdè agbagba tí ó pọ́n ní suga àdánidá fún agbára kíákíá. Ògèdè agbagba tí kò tí ì pọ́n ní glycaemic index tí ó kéré àti starch tí ó le kojú, èyí tí ó dára fún ìdarí suga ẹ̀jẹ̀. Magnesium ń ràn ọ́ lọ́wọ́ pẹ̀lú ìrọ̀ ẹsẹ̀.',
      'O nwere ọtụtụ potassium, magnesium, vitamin B6, na vitamin C. Ojoko chara acha nwere shuga eke maka ike ngwa ngwa. Ojoko na-achabeghị nwere obere glycaemic index na starch na-eguzogide karịa — nke ka mma maka njikwa shuga ọbara. Magnesium na-enyere aka mgbe ụkwụ na-agba ọkụ.',
      'Tana da wadataccen potassium, magnesium, bitamin B6, da bitamin C. Ayaba manya da ta nuna tana da sukari na dabi\'a domin saurin samun kuzari. Ayaba manya wadda ba ta nuna ba tana da ƙarancin glycaemic index da tarin sitaci mai jinkirin narkewa — wanda ya fi kyau don sarrafa sukarin jini. Magnesium yana taimakawa da kumburin ƙafa.',
    ),
    mamaVoiceTip: t(
      'Roasted plantain (boli) is one of the best roadside snacks you can choose in pregnancy. It gives you potassium for your blood pressure and magnesium for those painful night cramps.',
      'Ògèdè agbagba tí a yan (bọ́lì) jẹ́ ọ̀kan lára àwọn ìpanu tí ó dára jùlọ tí o lè yàn ní ẹ̀gbẹ́ ọ̀nà nígbà oyún. Ó ń fún ọ ní potassium fún ẹ̀jẹ̀ rẹ àti magnesium fún ìrọ̀ ẹsẹ̀ tí ń dun ọ́ ní alẹ́.',
      'Ojoko a hụrụ n\'ọkụ (boli) bụ otu n\'ime nri ntakịrị kachasị mma ị nwere ike ịhọrọ n\'akụkụ okporo ụzọ n\'oge ime. Ọ na-enye gị potassium maka ọbara mgbali gị na magnesium maka mgbaàkwụ na-egbu gị n\'abalị.',
      'Ayaba manya da aka gasa (boli) yana daya daga cikin mafi kyawun abincin hanya da za ki zaba a lokacin ciki. Yana ba ki potassium don hawan jinin ki da magnesium don wancan kumburin ƙafa mai raɗaɗi da dare.',
    ),
    dangerWarning: t(
      'Overripe plantain has a high sugar content — eat in moderation if managing gestational diabetes. Prefer roasted or boiled over fried (reduces unhealthy fat).',
      'Ògèdè agbagba tí ó ti gbó jù ní suga púpọ̀ — jẹ ní ìwọ̀ntúnwọ̀nsì bí o bá ní àtọ̀gbẹ oyún. Yan èyí tí a yan tàbí tí a bọ̀ ju èyí tí a dín (láti dín ọ̀rá tí kò dára kù).',
      'Ojoko chasịrị oke acha nwere ọtụtụ shuga — rie ya nke ọma ma ọ bụrụ na ị na-eji ọrịa shuga afọ ime. Họrọ nke a hụrụ n\'ọkụ ma ọ bụ nke a nyụrụ ọkụ karịa nke a ghere (na-ebelata abụba na-adịghị mma).',
      'Ayaba manya da ta yi ruwan zuma sosai tana da sukari mai yawa — a ci a hankali idan kina fama da ciwon suga na ciki. A fi son wadda aka gasa ko aka dafa maimakon wadda aka soya (yana rage mai marar amfani).',
    ),
    preparationTips: t(
      'Roast over open flame (boli) as a snack with groundnut. Fry ripe plantain (dodo) as a side dish. Boil unripe plantain for a blood-sugar-friendly version. Add to mixed bean pottage for a balanced meal.',
      'Yan lórí iná gbangba (bọ́lì) gẹ́gẹ́ bí ìpanu pẹ̀lú ẹ̀pà. Dín ògèdè agbagba tí ó pọ́n (dodo) gẹ́gẹ́ bí oúnjẹ ẹ̀gbẹ́. Bọ̀ ògèdè agbagba tí kò tí ì pọ́n fún ẹ̀yà tí ó dára fún suga ẹ̀jẹ̀. Fi kún ẹ̀wà aró fún oúnjẹ tí ó dọ́gba.',
      'Hụọ ya n\'ọkụ na-enwughị mkpuchi (boli) dị ka nri ntakịrị na groundnut. Ghee ojoko chara acha (dodo) dị ka nri akụkụ. Nyụọ ọkụ ojoko na-achabeghị maka ụdị dị mma nye shuga ọbara. Tinye ya na ofe agwa agwakọtara maka nri jikọrọ ọnụ.',
      'A gasa a kan buɗaɗɗen wuta (boli) a matsayin abinci tare da gyada. A soya ayaba manya da ta nuna (dodo) a matsayin abincin gefe. A dafa ayaba manya wadda ba ta nuna ba domin sigar da ta dace da sukarin jini. A ƙara wa miyar wake gauraya domin abinci mai daidaito.',
    ),
    affordabilityRating: 1,
    availabilityRating: 1,
    imageUrl: ["https://res.cloudinary.com/djnl9luvi/image/upload/v1783796798/help-mum/foods/plantain_mpwsmw.jpg"],
    nutritionalValues: per100g(122, 1.3, 32.0, 0.4, 2.3, 4, 0.6, 3, 18, 22, 56, 0.1),
    suitableFor: [FoodStageEnum.Both],
    trimesterRecommendation: [TrimesterEnum.All],
    keyNutrients: ['Potassium', 'Magnesium', 'Vitamin B6'],
    servingSuggestion: t(
      '1–2 medium plantains (roasted or boiled preferred).',
      'Ògèdè agbagba kan sí méjì tí ó din (tí a yan tàbí tí a bọ̀ ni ó dára jù).',
      'Ojoko otu ma ọ bụ abụọ nke etiti (nke a hụrụ n\'ọkụ ma ọ bụ nke a nyụrụ ọkụ ka mma).',
      'Ayaba manya guda ɗaya zuwa biyu matsakaita (a fi son wadda aka gasa ko aka dafa).',
    ),
    pairsWellWith: ['Groundnut', 'Beans', 'Egg Sauce', 'Grilled Fish'],
    avoidWith: tArr(
      ['Large amounts of fried plantain if managing weight or gestational diabetes'],
      ['Ọ̀pọ̀lọpọ̀ ògèdè agbagba tí a dín bí o bá ń darí ìwúwo tàbí àtọ̀gbẹ oyún'],
      ['Nnukwu ojoko a ghere aghe ma ọ bụrụ na ị na-ejikwa ibu ahụ ma ọ bụ ọrịa shuga afọ ime'],
      ['Yawan ayaba manya da aka soya idan kina sarrafa nauyi ko ciwon suga na ciki'],
    ),
    isHighIron: false,
    isHighFolate: false,
    isHighCalcium: false,
    isHighProtein: false,
    isHighVitaminC: false,
  },

  {
    name: t('Garri', 'Garri', 'Garri', 'Garri'),
    category: FoodCategoryEnum.Grains,
    benefits: t(
      'Provides quick carbohydrate energy. Widely available and affordable across Nigeria. Yellow garri (made with palm oil) contains vitamin A. Eba (soaked garri used as swallow) is a carrier for nutritious soups.',
      'Ó ń fún ni agbára carbohydrate kíákíá. Ó wà ní ibi gbogbo ní Nàìjíríà pẹ̀lú owó tí kò wọ́n. Garri pupa (tí a fi epo pupa ṣe) ní fitamini A nínú. Eba (garri tí a bọ̀ tí a ń jẹ gẹ́gẹ́ bí swallow) jẹ́ ohun tí ó ń gbé ọbẹ̀ oúnjẹ oníjẹ̀wọ̀n kalẹ̀.',
      'Ọ na-enye ike carbohydrate ngwa ngwa. A na-enweta ya n\'ọnụ ahịa dị mma na saịtị niile na Naijiria. Garri odo acha (nke e ji mmanụ nkwụ mee) nwere vitamin A. Eba (garri a fụrụ na mmiri e ji rie ihe) bụ ihe na-ebu ofe bara uru.',
      'Yana ba da kuzarin carbohydrate cikin sauri. Ana samun sa ko\'ina cikin Najeriya da araha. Garrin rawaya (wanda aka yi da man dabino) yana dauke da bitamin A. Eba (garri da aka jiƙa ake amfani da ita azaman abincin swallow) shine mai ɗaukar miya masu gina jiki.',
    ),
    mamaVoiceTip: t(
      'Garri alone has very little nutrition. The nutrition comes from the soup you eat it with. Make sure your egusi, ugu, or okro soup is rich — that is where all the goodness is.',
      'Garri nìkan kò ní èròjà oúnjẹ púpọ̀. Èròjà oúnjẹ náà wá láti inú ọbẹ̀ tí o fi jẹ ẹ́. Rí i dájú pé ọbẹ̀ egusi, ugu, tàbí ilá rẹ ní ọ̀pọ̀lọpọ̀ èròjà — ibẹ̀ ni gbogbo àǹfààní náà ti wà.',
      'Garri naanị enweghị nri bara uru nke ukwuu. Nri ahụ na-esite n\'ofe i ji rie ya. Hụ na ofe egusi, ugu, ma ọ bụ okwuru gị bara ụba — ebe ahụ ka ihe ọma niile dị.',
      'Garri kaɗai ba shi da wadataccen abinci mai gina jiki. Abincin mai gina jiki yana zuwa daga miyar da kika ci ta tare da ita. Ki tabbata miyar egusi, ugu, ko okra dinki tana da wadata — a nan ne dukkan amfanin yake.',
    ),
    dangerWarning: t(
      'Garri soaked in cold water with groundnut and sugar is low in nutritional value — do not use this as a meal replacement during pregnancy. Raw cassava can contain low levels of cyanide — proper processing (fermentation) in commercial garri eliminates this risk.',
      'Garri tí a fi omi tútù bọ̀ pẹ̀lú ẹ̀pà àti suga kò ní èròjà oúnjẹ tó pọ̀ — má lo èyí gẹ́gẹ́ bí ìyẹ̀wù oúnjẹ nígbà oyún. Ẹ̀gẹ́ tí kò tí ì jinná lè ní cyanide díẹ̀ nínú — ìṣèlọ́po tí ó tọ́ (fermentation) nínú garri tí a rà ní ọjà ń mú ewu yìí kúrò.',
      'Garri a fụrụ na mmiri oyi na groundnut na shuga adịghị bara uru — ejila nke a dochie nri n\'oge ime. Akpu na-akachaghị nwere ike inwe cyanide dị ala — nhazi ziri ezi (ifermentị) na garri a na-ere n\'ahịa na-ewepu ihe egwu a.',
      'Garri da aka jiƙa a ruwan sanyi tare da gyada da sukari ba shi da wadataccen abinci mai gina jiki — kada a yi amfani da wannan a matsayin madadin abinci a lokacin ciki. Rogon danye na iya ɗauke da ƙananan matakan cyanide — sarrafa shi yadda ya kamata (fermentation) a cikin garrin kasuwanci yana kawar da wannan haɗarin.',
    ),
    preparationTips: t(
      'Use as eba (swallow) with any soup. Yellow garri is preferred — it has more vitamin A from palm oil added during processing. Always pair with a nutritious, protein-rich soup.',
      'Lò ó gẹ́gẹ́ bí eba (swallow) pẹ̀lú ọbẹ̀ èyíkéyìí. Garri pupa ni ó dára jù — ó ní fitamini A tí ó pọ̀ jù láti inú epo pupa tí a fi kún un nígbà tí a ń ṣe é. Máa fi ọbẹ̀ tí ó ní protein àti èròjà oúnjẹ púpọ̀ jẹun nígbà gbogbo.',
      'Jiri ya mee eba (swallow) soro ofe ọ bụla. Garri odo acha ka a na-ahọrọ karịa — o nwere vitamin A karịa site na mmanụ nkwụ agbakwunyere n\'oge nhazi ya. Jikọtaa ya mgbe niile na ofe bara ụba, nke nwere protein.',
      'A yi amfani da ita a matsayin eba (swallow) tare da kowace irin miya. An fi son garrin rawaya — yana da bitamin A mai yawa daga man dabinon da aka ƙara a lokacin sarrafawa. Ko da yaushe a haɗa da miya mai wadataccen furotin da gina jiki.',
    ),
    affordabilityRating: 1,
    availabilityRating: 1,
    imageUrl: ["https://res.cloudinary.com/djnl9luvi/image/upload/v1783798349/help-mum/foods/eba_me0khr.jpg"],
    nutritionalValues: per100g(357, 1.4, 84.0, 0.5, 1.8, 27, 0.3, 20, 0, 0, 0, 0.1),
    suitableFor: [FoodStageEnum.Both],
    trimesterRecommendation: [TrimesterEnum.All],
    keyNutrients: ['Carbohydrates', 'Energy', 'Vitamin A (yellow garri)'],
    servingSuggestion: t(
      'One ball of eba as a swallow paired with a rich, protein-vegetable soup.',
      'Bọ́ọ̀lù eba kan gẹ́gẹ́ bí swallow tí a fi ọbẹ̀ protein àti ewébẹ̀ tí ó ní èròjà oúnjẹ púpọ̀ jẹun.',
      'Otu bọọlụ eba dị ka swallow jikọtara na ofe protein na akwụkwọ nri bara ụba.',
      'Zoben eba guda ɗaya a matsayin swallow tare da miya mai wadataccen furotin da kayan lambu.',
    ),
    pairsWellWith: ['Egusi Soup', 'Okro Soup', 'Edikaikong', 'Ogbono Soup', 'Bitter Leaf Soup'],
    avoidWith: tArr(
      ['Garri soaked in cold water as a meal substitute — nutritionally empty'],
      ['Garri tí a fi omi tútù bọ̀ gẹ́gẹ́ bí ìyẹ̀wù oúnjẹ — kò ní èròjà oúnjẹ kankan'],
      ['Garri a fụrụ na mmiri oyi dị ka ihe na-anọchi anya nri — enweghị nri bara uru'],
      ['Garri da aka jiƙa a ruwan sanyi a matsayin madadin abinci — babu wadataccen abinci mai gina jiki a ciki'],
    ),
    isHighIron: false,
    isHighFolate: false,
    isHighCalcium: false,
    isHighProtein: false,
    isHighVitaminC: false,
  },

  // ──────────────────────────────────────────────────────────────
  //  FRUITS
  // ──────────────────────────────────────────────────────────────
  {
    name: t('Orange', 'Ọsàn', 'Oroma', 'Lemu'),
    category: FoodCategoryEnum.Fruits,
    benefits: t(
      'Exceptionally rich in vitamin C, which greatly increases the body\'s absorption of iron from plant-based foods like beans, ugu, and moringa. Also contains folate and immune-boosting antioxidants. Keeps the skin healthy and elastic.',
      'Ó ní fitamini C tí ó pọ̀ jọjọ, èyí tí ó ń mú kí ara gba irin dáradára láti inú oúnjẹ ewéko bí ẹ̀wà, ugu, àti moringa. Ó tún ní folate àti antioxidant tí ó ń mú ara le. Ó ń jẹ́ kí awọ ara wà ní ìlera àti tí ó ní ìrọ̀rùn nà.',
      'O nwere vitamin C nke ukwuu, nke na-eme ka ahụ nweta igwe (iron) nke ọma karịa site na nri sitere na osisi dị ka agwa, ugu, na moringa. Ọ nwekwara folate na antioxidant na-eme ka ahụ ike sikwụọ ọrịa. Ọ na-eme ka akpụkpọ ahụ dị ike ma na-agbatịpụ nke ọma.',
      'Tana da wadataccen bitamin C sosai, wanda ke ƙara yawan shan baƙin ƙarfe da jiki ke yi daga abincin da aka samo daga tsire-tsire kamar wake, ugu, da moringa. Har ila yau tana dauke da folate da antioxidant masu ƙarfafa garkuwar jiki. Tana kiyaye fatar jiki lafiyayye kuma mai laushi.',
    ),
    mamaVoiceTip: t(
      'Drink orange juice or eat an orange right after your bean or ugu soup meal. The vitamin C will help your body absorb up to three times more iron from the food.',
      'Mu oje ọsàn tàbí jẹ ọsàn kan lẹ́sẹ̀kẹsẹ̀ lẹ́yìn tí o bá ti jẹ ẹ̀wà tàbí ọbẹ̀ ugu rẹ. Fitamini C náà yóò ràn ara rẹ lọ́wọ́ láti gba irin tí ó ju ìlọ́po mẹ́ta lọ láti inú oúnjẹ náà.',
      'Ṅụọ mmiri oroma ma ọ bụ rie otu oroma ozugbo i risịrị nri agwa ma ọ bụ ofe ugu gị. Vitamin C ga-enyere ahụ gị aka ịnata ihe ka ọ bụrụ okpukpu atọ nke igwe (iron) karịa site na nri ahụ.',
      'Ki sha ruwan lemu ko ki ci lemu nan take bayan cin abincin wake ko miyar ugu. Bitamin C zai taimaka wa jikinki ya sha ninki uku na baƙin ƙarfe daga abincin.',
    ),
    dangerWarning: t(
      'Orange juice from cartons in Nigeria is often high in added sugar. Fresh oranges or freshly squeezed juice are far better. Avoid if you have severe heartburn.',
      'Oje ọsàn tí a fi sínú páálí ní Nàìjíríà sábà máa ń ní suga tí a fi kún un lọ́pọ̀ ìgbà. Ọsàn tuntun tàbí oje tí a sá tuntun dára jù. Yẹra fún un bí ọkàn rẹ bá ń jó lọ́nà tí ó le koko.',
      'Mmiri oroma dị na katọn na Naijiria na-abụkarị nke nwere ọtụtụ shuga agbakwunyere. Oroma ọhụrụ ma ọ bụ mmiri a pịrị apị ọhụrụ ka mma karịa. Zere ya ma ọ bụrụ na ị na-enwe ọkụ afọ (heartburn) siri ike.',
      'Ruwan lemu daga katin da ake sayarwa a Najeriya galibi yana da yawan sukari da aka ƙara. Sabbin lemu ko ruwan da aka matse sabo sun fi kyau sosai. A guji shi idan kina da matsanancin ƙuna a ciki (heartburn).',
    ),
    preparationTips: t(
      'Eat fresh after meals to boost iron absorption. Squeeze as fresh juice. Add orange slices to fruit salads. Use orange zest in cooking for flavour. Peak season December–April.',
      'Jẹ ẹ́ ní tuntun lẹ́yìn oúnjẹ láti mú kí gbígba irin pọ̀ síi. Sá a di oje tuntun. Fi ege ọsàn kún saladi èso. Lo èpo ọsàn nínú sísè fún adùn. Àsìkò tí ó pọ̀ jù ni December sí April.',
      'Rie ya n\'ọhụrụ mgbe i risịrị nri iji kwalite iri igwe. Pịa ya ka ọ bụrụ mmiri ọhụrụ. Tinye iberibe oroma na saladi mkpụrụ osisi. Jiri akpụkpọ oroma sie nri maka ụtọ. Oge kachasị mma bụ Disemba ruo Eprel.',
      'A ci shi sabo bayan abinci domin ƙara shan baƙin ƙarfe. A matse shi a matsayin sabon ruwan \'ya\'yan itace. A ƙara guntun lemu a cikin salatin \'ya\'yan itace. A yi amfani da bawon lemu wajen dafa abinci domin dandano. Lokacin da ya fi yawa shine Disamba zuwa Afrilu.',
    ),
    affordabilityRating: 1,
    availabilityRating: 1,
    imageUrl: ["https://res.cloudinary.com/djnl9luvi/image/upload/v1783813925/help-mum/foods/orange_hewhca.jpg"],
    nutritionalValues: per100g(47, 0.9, 12.0, 0.1, 2.4, 0, 0.1, 40, 53, 30, 11, 0.1),
    suitableFor: [FoodStageEnum.Pregnant, FoodStageEnum.Postpartum, FoodStageEnum.Both],
    trimesterRecommendation: [TrimesterEnum.All],
    keyNutrients: ['Vitamin C', 'Folate', 'Antioxidants'],
    servingSuggestion: t(
      '1–2 fresh oranges daily, ideally after iron-rich meals.',
      'Ọsàn tuntun kan sí méjì lójoojúmọ́, ó dára jù bí ó bá jẹ́ lẹ́yìn oúnjẹ tí ó ní irin púpọ̀.',
      'Oroma ọhụrụ otu ma ọ bụ abụọ kwa ụbọchị, ọkacha mma mgbe i risịrị nri jupụtara na igwe.',
      'Sabbin lemu guda ɗaya zuwa biyu kowace rana, mafi kyau bayan cin abincin da ke da yawan baƙin ƙarfe.',
    ),
    pairsWellWith: ['Beans', 'Ugu Soup', 'Moringa', 'Iron-rich foods (enhances absorption)'],
    avoidWith: tArr(
      ['Avoid commercial sugary orange juice', 'Reduce if severe heartburn/GERD'],
      ['Yẹra fún oje ọsàn oníṣòwò tí ó ní suga', 'Dín kù bí ọkàn rẹ bá ń jó lọ́nà tí ó le koko/GERD'],
      ['Zere mmiri oroma ahịa nwere ọtụtụ shuga', 'Belata ya ma ọ bụrụ na ọkụ afọ siri ike/GERD'],
      ['A guji ruwan lemu na kasuwanci mai sukari', 'A rage shi idan matsanancin ƙuna a ciki/GERD'],
    ),
    isHighIron: false,
    isHighFolate: false,
    isHighCalcium: false,
    isHighProtein: false,
    isHighVitaminC: true,
  },

  {
    name: t('Banana', 'Ògèdè Wẹ́wẹ́', 'Unere', 'Ayaba'),
    category: FoodCategoryEnum.Fruits,
    benefits: t(
      'Rich in potassium, vitamin B6, and magnesium. Vitamin B6 helps with nausea and morning sickness in early pregnancy. Potassium helps control blood pressure. Easy to digest and gentle on a queasy stomach.',
      'Ó ní ọ̀pọ̀lọpọ̀ potassium, fitamini B6, àti magnesium. Fitamini B6 ń ràn ọ́ lọ́wọ́ pẹ̀lú ríru àti àìsàn òwúrọ̀ ní ìbẹ̀rẹ̀ oyún. Potassium ń ràn ọ́ lọ́wọ́ láti darí ẹ̀jẹ̀ ríru. Ó rọrùn láti dá, kò sì ní ìṣòro fún inú tí ó bá ń rú.',
      'O nwere ọtụtụ potassium, vitamin B6, na magnesium. Vitamin B6 na-enyere aka ọgbụgbọ na ọrịa ụtụtụ na mbido ime. Potassium na-enyere aka ijikwa ọbara mgbali elu. Ọ na-agbaze ngwa ngwa, ọ dịghịkwa arọ nye afọ na-akpọ ọgbụgbọ.',
      'Tana da wadataccen potassium, bitamin B6, da magnesium. Bitamin B6 tana taimakawa da tashin zuciya da rashin lafiyar safe a farkon ciki. Potassium tana taimakawa wajen sarrafa hawan jini. Yana da sauƙin narkewa kuma yana da tausasawa ga cikin da ke jin tashin zuciya.',
    ),
    mamaVoiceTip: t(
      'If you are feeling sick in the morning, try eating a banana before you even get out of bed. It is gentle on the stomach and the vitamin B6 helps reduce nausea.',
      'Bí ara rẹ bá ń rú ní òwúrọ̀, gbìyànjú láti jẹ ọ̀gẹ̀dẹ̀ kan kí o tó dìde lórí ibùsùn. Kò ní ìṣòro fún inú, fitamini B6 náà sì ń ràn ọ́ lọ́wọ́ láti dín ríru kù.',
      'Ọ bụrụ na afọ na-adịghị gị mma n\'ụtụtụ, gbalịa iri otu unere tupu ị bilite n\'akwa. Ọ dịghị arọ nye afọ, vitamin B6 dịkwa na ya na-enyere aka belata ọgbụgbọ.',
      'Idan kina jin tashin zuciya da safe, ki yi ƙoƙarin cin ayaba kafin ma ki tashi daga gado. Yana da tausasawa ga ciki kuma bitamin B6 din yana taimakawa wajen rage tashin zuciyar.',
    ),
    dangerWarning: t(
      'High in natural sugar — eat in moderation if managing gestational diabetes. One banana per day is generally fine.',
      'Ó ní suga àdánidá púpọ̀ — jẹ ní ìwọ̀ntúnwọ̀nsì bí o bá ní àtọ̀gbẹ oyún. Ọ̀gẹ̀dẹ̀ kan lójoojúmọ́ dára ní gbogbogbòò.',
      'O nwere ọtụtụ shuga eke — rie ya nke ọma ma ọ bụrụ na ị na-eji ọrịa shuga afọ ime. Otu unere kwa ụbọchị adịkarị mma.',
      'Tana da yawan sukari na dabi\'a — a ci a hankali idan kina fama da ciwon suga na ciki. Ayaba guda ɗaya a rana yawanci ba matsala.',
    ),
    preparationTips: t(
      'Eat as a snack at any time. Blend into smoothies with milk. Add to pap or oatmeal for breakfast. Overripe bananas are sweeter and easier to digest.',
      'Jẹ ẹ́ gẹ́gẹ́ bí ìpanu ní àsìkò èyíkéyìí. Da pọ̀ mọ́ smoothie pẹ̀lú wàrà. Fi kún ogi tàbí oats fún oúnjẹ àárọ̀. Ọ̀gẹ̀dẹ̀ tí ó ti gbó jù dùn ju, ó sì rọrùn láti dá.',
      'Rie ya dị ka nri ntakịrị mgbe ọ bụla. Gwakọta ya na smoothie na mmiri ara ehi. Tinye ya na ogi ma ọ bụ oats maka nri ụtụtụ. Unere chasịrị oke acha na-atọkarị ụtọ ma dị mfe iji gbaze.',
      'A ci a matsayin abinci a kowane lokaci. A gauraya cikin smoothie da madara. A ƙara wa pap ko oats domin karin kumallo. Ayaba da ta yi ruwan zuma sosai tana da zaki fiye kuma tana da sauƙin narkewa.',
    ),
    affordabilityRating: 1,
    availabilityRating: 1,
    imageUrl: ["https://res.cloudinary.com/djnl9luvi/image/upload/v1783813974/help-mum/foods/banana_rwqluv.avif"],
    nutritionalValues: per100g(89, 1.1, 23.0, 0.3, 2.6, 1, 0.3, 5, 9, 20, 3, 0.2),
    suitableFor: [FoodStageEnum.Both],
    trimesterRecommendation: [TrimesterEnum.All],
    keyNutrients: ['Vitamin B6', 'Potassium', 'Magnesium'],
    servingSuggestion: t(
      '1 medium banana daily as a snack or added to breakfast.',
      'Ọ̀gẹ̀dẹ̀ kan tí ó din lójoojúmọ́ gẹ́gẹ́ bí ìpanu tàbí kí a fi kún oúnjẹ àárọ̀.',
      'Otu unere etiti kwa ụbọchị dị ka nri ntakịrị ma ọ bụ tinye ya na nri ụtụtụ.',
      'Ayaba matsakaici guda ɗaya kowace rana a matsayin abinci ko a ƙara wa karin kumallo.',
    ),
    pairsWellWith: ['Oatmeal', 'Pap (Ogi)', 'Milk', 'Groundnut'],
    avoidWith: tArr(
      ['More than 1–2 per day if managing gestational diabetes'],
      ['Ju ọ̀gẹ̀dẹ̀ kan sí méjì lọ lójúmọ́ bí o bá ní àtọ̀gbẹ oyún'],
      ['Karịa otu ma ọ bụ abụọ kwa ụbọchị ma ọ bụrụ na ị na-eji ọrịa shuga afọ ime'],
      ['Fiye da ɗaya zuwa biyu a rana idan kina fama da ciwon suga na ciki'],
    ),
    isHighIron: false,
    isHighFolate: false,
    isHighCalcium: false,
    isHighProtein: false,
    isHighVitaminC: false,
  },

  {
    name: t('Watermelon', 'Bàrà', 'Melon Mmiri', 'Kankana'),
    category: FoodCategoryEnum.Fruits,
    benefits: t(
      'Over 90% water — excellent for hydration in the Nigerian heat. Contains lycopene (antioxidant), vitamin C, and vitamin A. Helps with oedema (swollen feet and ankles) by supporting kidney function and fluid balance.',
      'Ó ní omi ju 90% lọ nínú — ó dára gan-an fún fífi omi kún ara nínú ooru Nàìjíríà. Ó ní lycopene (antioxidant), fitamini C, àti fitamini A nínú. Ó ń ràn ọ́ lọ́wọ́ pẹ̀lú wíwú ẹsẹ̀ (oedema) nípa ríràn kíndìnrín lọ́wọ́ àti dídarí omi ara.',
      'O ruru mmiri karịrị 90% n\'ime ya — ọ dị mma nke ukwuu maka inye ahụ mmiri n\'oke okpomọkụ Naijiria. O nwere lycopene (antioxidant), vitamin C, na vitamin A. Ọ na-enyere aka na mgbaàkwụ na ụkwụ na-afụ afụ (oedema) site n\'ịkwado ọrụ akụrụ na nguzozi mmiri n\'ahụ.',
      'Yana da ruwa fiye da kashi 90 cikin 100 — yana da kyau sosai wajen samar da ruwan jiki a cikin zafin Najeriya. Yana dauke da lycopene (antioxidant), bitamin C, da bitamin A. Yana taimakawa da kumburi (oedema) wato kumburin ƙafa da idon ƙafa ta hanyar tallafawa aikin koda da daidaiton ruwan jiki.',
    ),
    mamaVoiceTip: t(
      'When your legs are swollen and the heat is too much, watermelon is your friend. It hydrates you, reduces the swelling, and has vitamins for your baby too.',
      'Nígbà tí ẹsẹ̀ rẹ bá wú tí ooru sì pọ̀jù, bàrà ni ọ̀rẹ́ rẹ. Ó ń fi omi kún ara rẹ, ó ń dín wíwú kù, ó sì ní fitamini fún ọmọ rẹ pẹ̀lú.',
      'Mgbe ụkwụ gị na-afụ afụ na okpomọkụ dị oke ọnụ, melon mmiri bụ enyi gị. Ọ na-enye ahụ gị mmiri, na-ebelata mfụ ahụ, o nwekwara vitamin maka nwa gị.',
      'Idan ƙafafunki sun kumbura kuma zafi ya yi yawa, kankana ita ce abokiyarki. Tana ba ki ruwan jiki, tana rage kumburi, kuma tana da bitamin domin ɗanki ma.',
    ),
    dangerWarning: t(
      'Eat in moderation if you have gestational diabetes — watermelon has a moderately high glycaemic index despite containing natural sugars. Always buy fresh and refrigerate.',
      'Jẹ ní ìwọ̀ntúnwọ̀nsì bí o bá ní àtọ̀gbẹ oyún — bàrà ní glycaemic index tí ó ga níwọ̀ntúnwọ̀nsì bí ó tilẹ̀ jẹ́ pé ó ní suga àdánidá nínú. Máa ra èyí tí ó tuntun kí o sì fi sínú firíìjì.',
      'Rie ya nke ọma ma ọ bụrụ na ị nwere ọrịa shuga afọ ime — melon mmiri nwere glycaemic index dị elu nke onwunwe ọ bụ ezie na o nwere shuga eke. Zụrụ ya mgbe ọ bụ ọhụrụ ma debe ya na ngwa mmiri oyi.',
      'A ci a hankali idan kina da ciwon suga na ciki — kankana tana da matsakaicin girman glycaemic index duk da cewa tana dauke da sukarin dabi\'a. Ko da yaushe a saya sabo kuma a ajiye a firji.',
    ),
    preparationTips: t(
      'Eat chilled as a snack. Blend as a refreshing drink without added sugar. Great as a fruit salad with banana and orange. Buy from clean, reputable vendors.',
      'Jẹ ẹ́ tí ó tutù gẹ́gẹ́ bí ìpanu. Da pọ̀ di ohun mímu tí ó ń tu ara nínú láìsí fífi suga kún un. Ó dára gẹ́gẹ́ bí saladi èso pẹ̀lú ọ̀gẹ̀dẹ̀ àti ọsàn. Ra á lọ́dọ̀ àwọn tí wọ́n mọ̀ tónítóní tí wọ́n sì ń tà á ní ìmọ́tótó.',
      'Rie ya mgbe ọ jụrụ oyi dị ka nri ntakịrị. Gwakọta ya ka ọ bụrụ ihe ọṅụṅụ na-eme ka ahụ dị mma na-enweghị shuga agbakwunyere. Ọ dị mma dị ka saladi mkpụrụ osisi na unere na oroma. Zụta ya n\'aka ndị na-ere ihe dị ọcha ma bụrụ ndị a maara aha ha.',
      'A ci mai sanyi a matsayin abinci. A gauraya ya zama abin sha mai wartsakewa ba tare da an ƙara sukari ba. Yana da kyau a matsayin salatin \'ya\'yan itace tare da ayaba da lemu. A saya daga masu sayarwa masu tsafta da suka amince da su.',
    ),
    affordabilityRating: 1,
    availabilityRating: 1,
    imageUrl: ["https://res.cloudinary.com/djnl9luvi/image/upload/v1783814049/help-mum/foods/watermelon_tedggi.jpg"],
    nutritionalValues: per100g(30, 0.6, 8.0, 0.2, 0.4, 1, 0.2, 7, 8, 3, 28, 0.1),
    suitableFor: [FoodStageEnum.Both],
    trimesterRecommendation: [TrimesterEnum.All],
    keyNutrients: ['Hydration', 'Lycopene', 'Vitamin C'],
    servingSuggestion: t(
      '2–3 slices (about 300g) as a snack or part of fruit plate.',
      'Ege méjì sí mẹ́ta (nǹkan bí 300g) gẹ́gẹ́ bí ìpanu tàbí apá kan àwo èso.',
      'Iberibe abụọ ruo atọ (ihe dị ka 300g) dị ka nri ntakịrị ma ọ bụ akụkụ efere mkpụrụ osisi.',
      'Yankuna biyu zuwa uku (kimanin gram 300) a matsayin abinci ko wani ɓangare na farantin \'ya\'yan itace.',
    ),
    pairsWellWith: ['Banana', 'Orange', 'Other Fruits'],
    avoidWith: tArr(
      ['Moderate if managing gestational diabetes'],
      ['Dín kù bí o bá ní àtọ̀gbẹ oyún'],
      ['Belata ya ma ọ bụrụ na ị na-eji ọrịa shuga afọ ime'],
      ['A rage shi idan kina fama da ciwon suga na ciki'],
    ),
    isHighIron: false,
    isHighFolate: false,
    isHighCalcium: false,
    isHighProtein: false,
    isHighVitaminC: false,
  },

  {
    name: t('Papaya', 'Ìbepe', 'Paw-paw', 'Gwanda'),
    category: FoodCategoryEnum.Fruits,
    benefits: t(
      'Ripe pawpaw is rich in vitamin C, vitamin A (beta-carotene), folate, and the enzyme papain, which aids digestion. Helps relieve constipation — a common complaint in pregnancy. Also supports the immune system.',
      'Ìbepe tí ó ti pọ́n ní ọ̀pọ̀lọpọ̀ vitamin C, vitamin A (beta-carotene), folate, àti enzaimu papain tí ń ṣèrànwọ́ nínú ìjẹunjẹ. Ó ń ràn ẹ́ lọ́wọ́ láti dín ìṣòro àìlégbẹ̀ kù — ìṣòro tí ó wọ́pọ̀ nígbà oyún. Ó tún ń fún ètò ajẹ́sára lókun.',
      'Paw-paw chara acha nwere ọtụtụ vitamin C, vitamin A (beta-carotene), folate, na enzaịm papain nke na-enyere afọ ọrịa aka. Ọ na-enyere aka belata ike ịmị nsị — nsogbu a na-ahụkarị n\'oge afọ ime. Ọ na-akwadokwa usoro mgbochi ọrịa.',
      'Gwanda mai nuni yana da yawan bitamin C, bitamin A (beta-carotene), folate, da enzyme na papain wanda ke taimakawa narkewar abinci. Yana taimakawa rage maƙarƙashiya — matsalar da ta zama ruwan dare a lokacin daukar ciki. Har ila yau yana taimaka wa garkuwar jiki.',
    ),
    mamaVoiceTip: t(
      'Ripe pawpaw helps with the constipation that many pregnant women suffer from. It also gives your baby vitamin A for healthy eyes and skin.',
      'Ìbepe tí ó pọ́n ń ràn ọ́ lọ́wọ́ pẹ̀lú àìlégbẹ̀ tí ọ̀pọ̀lọpọ̀ aboyun máa ń ní. Ó tún ń fún ọmọ rẹ ní vitamin A fún ojú àti awọ ara tí ó dára.',
      'Paw-paw chara acha na-enyere gị aka na nsogbu ịmị nsị nke ọtụtụ ndị inyom dị ime na-enwe. Ọ na-enyekwa nwa gị vitamin A maka anya na akpụkpọ ahụ dị mma.',
      'Gwanda mai nuni tana taimakawa wajen rage maƙarƙashiyar da mata masu juna biyu da yawa ke fama da ita. Har ila yau tana ba jaririnki bitamin A domin idanu da fata masu koshin lafiya.',
    ),
    dangerWarning: t(
      'ONLY eat fully RIPE pawpaw during pregnancy. UNRIPE or semi-ripe pawpaw contains high concentrations of latex and papain that can cause uterine contractions — this is a traditional abortifacient in some communities. Avoid unripe pawpaw completely.',
      'Jẹ ìbepe tí ó pọ́n dáadáa NÍKANṢOṢO nígbà oyún. Ìbepe tí kò tíì pọ́n tàbí tí ó pọ́n díẹ̀ ní ọ̀pọ̀lọpọ̀ latex àti papain tí ó lè fa ìsúnkì ilé-ọmọ (uterine contractions) — a máa ń lò ó ní àṣà àtijọ́ láti sọ oyún nù ní àwọn àgbègbè kan. Yẹra fún ìbepe tí kò tíì pọ́n pátápátá.',
      'Rijụ naanị paw-paw chara acha zuru oke n\'oge afọ ime. Paw-paw na-achabeghịzu ma ọ bụ nke ọ na-acha na-enwe ọtụtụ latex na papain nwere ike ịkpata mkpọtụ akpa nwa (uterine contractions) — nke a bụ ihe ejiri egbupu afọ ime n\'omenala n\'ụfọdụ obodo. Zere paw-paw na-achabeghị kpamkpam.',
      'Ku ci gwanda mai nuni KAWAI a lokacin daukar ciki. Gwandar da ba ta nuna ba ko wadda ta ɗan nuna kaɗan tana da yawan latex da papain wanda zai iya haddasa naƙuda ta mahaifa — wannan hanya ce ta gargajiya da wasu al\'ummomi ke amfani da ita don zubar da ciki. Ku guji gwandar da ba ta nuna ba gaba ɗaya.',
    ),
    preparationTips: t(
      'Eat fresh ripe pawpaw (fully orange flesh) as a snack. Add to fruit salads. Blend as a smoothie with banana and milk. Only use fully ripe fruit.',
      'Jẹ ìbepe tútù tí ó pọ́n (tí inú rẹ̀ jẹ́ osan ní kíkún) gẹ́gẹ́bí ìpanu. Fi kún sínú saladi èso. Lọ̀ ọ́ pẹ̀lú ọ̀gẹ̀dẹ̀ àti wàrà láti ṣe smoothie. Lo èso tí ó pọ́n dáadáa nìkan.',
      'Rie paw-paw ọhụrụ chara acha (nke anụ ya na-acha odo odo kpamkpam) dịka nri nta. Tinye ya na saịlad mkpụrụ osisi. Gwaa ya ọnụ na banana na mmiri ara ehi mee smoothie. Jiri naanị mkpụrụ chara acha kpamkpam.',
      'Ku ci gwanda sabuwa mai nuni (wadda cikinta orange ne gaba ɗaya) a matsayin abinci mai sauƙi. Ku ƙara ta a cikin salad na \'ya\'yan itace. Ku murtsuke ta tare da ayaba da madara don yin smoothie. Ku yi amfani da \'ya\'yan itacen da suka nuna sosai kawai.',
    ),
    affordabilityRating: 1,
    availabilityRating: 1,
    imageUrl: ["https://res.cloudinary.com/djnl9luvi/image/upload/v1783814094/help-mum/foods/Papaya_t5lxdt.webp"],
    nutritionalValues: per100g(43, 0.5, 11.0, 0.3, 1.7, 8, 0.3, 20, 62, 37, 47, 0.1),
    suitableFor: [FoodStageEnum.Both],
    trimesterRecommendation: [TrimesterEnum.Second, TrimesterEnum.Third],
    keyNutrients: ['Vitamin C', 'Vitamin A', 'Folate'],
    servingSuggestion: t(
      '1 cup of ripe pawpaw cubes (about 150g) daily.',
      'Ago 1 ti ìbepe tí a gé sí kúbù (nǹkan bí 150g) lójoojúmọ́.',
      'Iko 1 nke paw-paw chara acha e wepụtara na kwube (ihe dị ka 150g) kwa ụbọchị.',
      'Kofi 1 na gwandar da aka yayyanka (kimanin gram 150) kowace rana.',
    ),
    pairsWellWith: ['Banana', 'Orange', 'Yoghurt', 'Milk'],
    avoidWith: tArr(
      ['Unripe or semi-ripe pawpaw — serious pregnancy risk'],
      ['Ìbepe tí kò tíì pọ́n tàbí tí ó pọ́n díẹ̀ — ewu ńlá fún oyún'],
      ['Paw-paw na-achabeghịzu ma ọ bụ nke ọ na-acha — ihe ize ndụ dị oke egwu maka afọ ime'],
      ['Gwandar da ba ta nuna ba ko wadda ta ɗan nuna kaɗan — babban haɗari ga ciki'],
    ),
    isHighIron: false,
    isHighFolate: true,
    isHighCalcium: false,
    isHighProtein: false,
    isHighVitaminC: true,
  },

  // ──────────────────────────────────────────────────────────────
  //  DAIRY
  // ──────────────────────────────────────────────────────────────
  {
    name: t('Full-Cream Milk', 'Wàrà Ọ̀rá Kíkún', 'Mmiri Ara Ehi Nwere Ude Zuru Oke', 'Madarar Cikakken Kirim'),
    category: FoodCategoryEnum.Dairy,
    benefits: t(
      'The best dietary source of calcium and vitamin D together — both needed to build your baby\'s bones and teeth. Also provides high-quality protein and vitamin B12 for nervous system development.',
      'Orísun oúnjẹ tí ó dára jùlọ fún calcium àti vitamin D papọ̀ — méjèèjì ni a nílò láti kọ́ egungun àti eyín ọmọ rẹ. Ó tún ń pèsè protein tí ó ga ní ìwọ̀n àti vitamin B12 fún ìdàgbàsókè ẹ̀yà ara ìṣàn (nervous system).',
      'Ọ bụ ebe kacha mma e si enweta calcium na vitamin D ọnụ — ihe abụọ ndị a dị mkpa iji wuo ọkpụkpụ na ezé nwa gị. Ọ na-enyekwa protein dị elu na vitamin B12 maka mmepe nke usoro akwara ozi ahụ (nervous system).',
      'Mafi kyawun tushen abinci na alli da bitamin D tare — dukansu ana bukatarsu domin gina ƙasusuwa da haƙoran jariri. Har ila yau tana ba da furotin mai inganci da bitamin B12 domin bunƙasar tsarin jijiyoyi.',
    ),
    mamaVoiceTip: t(
      'One glass of milk a day helps your baby grow strong bones. If you cannot get fresh milk, Peak or Cowbell evaporated milk added to pap or tea works too.',
      'Gíláàsì wàrà kan lóòjọ́ ń ràn ọmọ rẹ lọ́wọ́ láti ní egungun tí ó lágbára. Bí o kò bá le rí wàrà tútù, wàrà tí a fi ọwọ́ dì bí Peak tàbí Cowbell tí a fi kún àkàmu tàbí tíì náà ó tún wúlò.',
      'Iko mmiri ara ehi otu n\'ụbọchị na-enyere nwa gị aka ito ọkpụkpụ siri ike. Ọ bụrụ na ị nweghị ike ịnweta mmiri ara ehi ọhụrụ, mmiri ara ehi e wepụrụ mmiri (Peak ma ọ bụ Cowbell) a gwakọtara na akamu ma ọ bụ tii na-arụkwa ọrụ.',
      'Gilashin madara ɗaya a kowace rana yana taimaka wa jaririnki ya girma da ƙasusuwa masu ƙarfi. Idan ba za ki iya samun madara sabuwa ba, madarar gwangwani irin su Peak ko Cowbell da aka ƙara a pap ko shayi ma yana aiki.',
    ),
    dangerWarning: t(
      'Avoid unpasteurised (raw) milk — it carries risk of listeria, which is dangerous in pregnancy. Use pasteurised full-cream milk (Peak, Three Crowns, etc).',
      'Yẹra fún wàrà tí a kò tíì pasteurize (wàrà tútù àìdáná) — ó ní ewu listeria nínú, tí ó léwu nígbà oyún. Lo wàrà ọ̀rá kíkún tí a ti pasteurize (Peak, Three Crowns, àti bẹ́ẹ̀ bẹ́ẹ̀ lọ).',
      'Zere mmiri ara ehi a na-esighị (raw milk) — o nwere ihe ize ndụ nke listeria, nke dị ize ndụ n\'oge afọ ime. Jiri mmiri ara ehi e siri esi nke nwere ude zuru oke (Peak, Three Crowns, wdg.).',
      'Ku guji madarar da ba a dafa ba (raw milk) — tana ɗauke da haɗarin listeria, wanda yake da haɗari a lokacin daukar ciki. Ku yi amfani da madarar cikakken kirim da aka pasteurize (Peak, Three Crowns, da sauransu).',
    ),
    preparationTips: t(
      'Add to pap (ogi) for a fortified breakfast. Drink a glass warm in the evening. Use in tea or malt drinks. Evaporated milk (Peak tin) is affordable and widely available in Nigerian markets.',
      'Fi kun àkàmu (ogi) fún oúnjẹ àárọ̀ tí ó lágbára. Mu gíláàsì kan tí ó gbóná ní alẹ́. Lò ó nínú tíì tàbí ohun mímu malt. Wàrà tí a fi ọwọ́ dì (agolo Peak) wà ní ọ̀wọ́n tí ó rọrùn tí ó sì wà ní ọ̀pọ̀lọpọ̀ ọjà ní Nàìjíríà.',
      'Tinye na akamu (ogi) maka nri ụtụtụ e mere ka o guzosie ike. Ṅụọ otu iko mmiri ara ehi na-ekpo ọkụ n\'uhuruchi. Jiri ya na tii ma ọ bụ ihe ọṅụṅụ malt. Mmiri ara ehi e wepụrụ mmiri (Peak) dị ọnụ ala ma dịkwa n\'ọtụtụ ahịa Naịjiria.',
      'Ki ƙara a cikin pap (ogi) don karin kumallo mai gina jiki. Ki sha gilashi ɗaya mai ɗumi da yamma. Ki yi amfani da ita a shayi ko abin sha na malt. Madarar gwangwani (Peak) tana da araha kuma ana samun ta cikin sauƙi a kasuwannin Najeriya.',
    ),
    affordabilityRating: 2,
    availabilityRating: 1,
    imageUrl: ["https://res.cloudinary.com/djnl9luvi/image/upload/v1783814218/help-mum/foods/milk_qgtcgo.jpg"],
    nutritionalValues: per100g(61, 3.2, 4.8, 3.3, 0.0, 43, 0.1, 113, 0, 5, 46, 0.4),
    suitableFor: [FoodStageEnum.Both],
    trimesterRecommendation: [TrimesterEnum.All],
    keyNutrients: ['Calcium', 'Vitamin D', 'Protein'],
    servingSuggestion: t(
      '1–2 glasses of milk (250–500ml) daily, or milk fortified pap.',
      'Gíláàsì 1–2 ti wàrà (250–500ml) lójoojúmọ́, tàbí àkàmu tí a fi wàrà kún.',
      'Iko 1–2 nke mmiri ara ehi (250–500ml) kwa ụbọchị, ma ọ bụ akamu e ji mmiri ara ehi mee ka o guzosie ike.',
      'Gilashi 1–2 na madara (250–500ml) kowace rana, ko pap da aka ƙara madara.',
    ),
    pairsWellWith: ['Pap (Ogi)', 'Oatmeal', 'Banana', 'Tea'],
    avoidWith: tArr(
      ['Unpasteurised / raw milk (listeria risk)'],
      ['Wàrà tí a kò tíì pasteurize / wàrà tútù àìdáná (ewu listeria)'],
      ['Mmiri ara ehi a na-esighị / raw milk (ihe ize ndụ listeria)'],
      ['Madarar da ba a dafa ba / raw milk (haɗarin listeria)'],
    ),
    isHighIron: false,
    isHighFolate: false,
    isHighCalcium: true,
    isHighProtein: false,
    isHighVitaminC: false,
  },

  {
    name: t('Palm Oil', 'Òróró Pupa', 'Mmanụ Nkwu', 'Man Ja'),
    category: FoodCategoryEnum.Dairy,
    benefits: t(
      'Nigeria\'s most important cooking fat. Red palm oil is one of the richest natural sources of vitamin A (as beta-carotene) and vitamin E. Vitamin A is critical for the baby\'s eye development, immune system, and skin. Supports absorption of fat-soluble vitamins.',
      'Ọ̀rá sísè tí ó ṣe pàtàkì jùlọ ní Nàìjíríà. Òróró pupa jẹ́ ọ̀kan lára àwọn orísun àdánidá tí ó pọ̀ jùlọ fún vitamin A (gẹ́gẹ́ bí beta-carotene) àti vitamin E. Vitamin A ṣe pàtàkì gidigidi fún ìdàgbàsókè ojú ọmọ, ètò ajẹsára, àti awọ ara. Ó ń ràn lọ́wọ́ láti mú kí ara gba àwọn vitamin tí ó dá lórí ọ̀rá.',
      'Mmanụ nri kachasị mkpa na Naịjiria. Mmanụ nkwu na-acha uhie uhie bụ otu n\'ime isi mmalite eke ndị bara ụba maka vitamin A (dị ka beta-carotene) na vitamin E. Vitamin A dị oke mkpa maka mmepe anya nwa, usoro mgbochi ọrịa, na akpụkpọ ahụ. Ọ na-enyere aka ka ahụ họrọ vitamin ndị na-agbaze na mmanụ.',
      'Mai mafi mahimmanci na dafa abinci a Najeriya. Man ja yana daya daga cikin tushen halitta mafi arziki na bitamin A (a matsayin beta-carotene) da bitamin E. Bitamin A yana da matukar muhimmanci ga bunkasar idon jariri, garkuwar jiki, da fata. Yana taimakawa wajen shan bitamin da ke narkewa cikin mai.',
    ),
    mamaVoiceTip: t(
      'The red colour of palm oil is vitamin A — it goes straight to your baby\'s eyes and immune system. Use it in your soups every day, but not too much.',
      'Àwọ̀ pupa tí ó wà nínú òróró jẹ́ vitamin A — ó ń lọ tààrà sí ojú àti ètò ajẹsára ọmọ rẹ. Lò ó nínú obè rẹ lójoojúmọ́, ṣùgbọ́n má ṣe lò ó jù.',
      'Agba uhie uhie nke mmanụ nkwu bụ vitamin A — ọ na-aga kpọmkwem n\'anya na usoro mgbochi ọrịa nke nwa gị. Jiri ya na ofe gị kwa ụbọchị, mana ejila oke.',
      'Launin ja na man ja bitamin A ne — yana tafiya kai tsaye zuwa idanu da garkuwar jikin jaririnki. Ki yi amfani da shi a miyarki kowace rana, amma kada ki wuce gona da iri.',
    ),
    dangerWarning: t(
      'High in saturated fat — use in moderation (1–2 tablespoons per meal). Excessive palm oil intake can raise cholesterol. Avoid in large quantities if managing gestational hypertension.',
      'Ó ní ọ̀rá saturated tí ó ga — lò ó ní ìwọ̀nba (sìbí 1–2 fún oúnjẹ kọ̀ọ̀kan). Lílo òróró jù lè mú cholesterol ga sí i. Yẹra fún lílo rẹ̀ ní ọ̀pọ̀lọpọ̀ bí o bá ní ìtọ́jú ẹ̀jẹ̀ tí ó ga nígbà oyún (gestational hypertension).',
      'Nwere mmanụ saturated dị elu — jiri ya na ọtụtụ zuru oke (spoon 1–2 kwa oriri). Iri mmanụ nkwu karịrị ekworo nwere ike ibuli cholesterol. Zere iri ya nnukwu ego ma ọ bụrụ na ị na-elekọta ọbara mgbali dị elu n\'oge afọ ime (gestational hypertension).',
      'Yana da yawan mai mai kitse (saturated fat) — ki yi amfani da shi cikin daidaito (cokali 1–2 a kowane abinci). Yawan cin man ja na iya ƙara cholesterol. Ki guji yawan amfani da shi idan kina fama da hawan jini na daukar ciki (gestational hypertension).',
    ),
    preparationTips: t(
      'Use as the base for all Nigerian soups and stews. 1–2 tablespoons per pot is sufficient. Red palm oil (unrefined) is significantly more nutritious than bleached/refined palm oil.',
      'Lò ó gẹ́gẹ́bí ìpìlẹ̀ fún gbogbo obè àti stew ní Nàìjíríà. Sìbí 1–2 fún ìkòkò kan tó pọ̀. Òróró pupa (tí a kò tíì túnṣe) ní èròjà oúnjẹ púpọ̀ ju èyí tí a ti fọ̀ tàbí túnṣe lọ.',
      'Jiri ya dịka ntọala maka ofe na stew niile nke Naịjiria. Spoon 1–2 kwa ite ezuola. Mmanụ nkwu na-acha uhie uhie (a na-emeghị ya ihe) bara uru karịa nke a chachara ma ọ bụ nke edoziri edozi.',
      'Ki yi amfani da shi a matsayin tushen kowace miya da stew na Najeriya. Cokali 1–2 a kowane tukunya ya isa. Man ja (wanda ba a sarrafa ba) yana da abinci mai gina jiki fiye da man da aka wanke ko sarrafa.',
    ),
    affordabilityRating: 1,
    availabilityRating: 1,
    imageUrl: ["https://res.cloudinary.com/djnl9luvi/image/upload/v1783814331/help-mum/foods/palm-oil_j8yaz9.jpg"],
    nutritionalValues: per100g(884, 0.0, 0.0, 100.0, 0.0, 0, 0.0, 0, 0, 0, 500, 0.0),
    suitableFor: [FoodStageEnum.Both],
    trimesterRecommendation: [TrimesterEnum.All],
    keyNutrients: ['Vitamin A (beta-carotene)', 'Vitamin E', 'Healthy Fats'],
    servingSuggestion: t(
      '1–2 tablespoons per meal in soups and stews.',
      'Sìbí 1–2 fún oúnjẹ kọ̀ọ̀kan nínú obè àti stew.',
      'Spoon 1–2 kwa oriri n\'ime ofe na stew.',
      'Cokali 1–2 a kowane abinci a cikin miya da stew.',
    ),
    pairsWellWith: ['All Nigerian Soups', 'Stews', 'Rice', 'Yam'],
    avoidWith: tArr(
      ['Large amounts if managing hypertension or gestational diabetes'],
      ['Ìwọ̀n ńlá bí o bá ní ìtọ́jú ẹ̀jẹ̀ tí ó ga tàbí àtọ̀gbẹ oyún'],
      ['Nnukwu ọnụ ọgụgụ ma ọ bụrụ na ị na-elekọta ọbara mgbali dị elu ma ọ bụ ọrịa shuga nke afọ ime'],
      ['Yawan shi idan kina fama da hawan jini ko ciwon suga na daukar ciki'],
    ),
    isHighIron: false,
    isHighFolate: false,
    isHighCalcium: false,
    isHighProtein: false,
    isHighVitaminC: false,
  },

  // ──────────────────────────────────────────────────────────────
  //  SOUPS (Whole Meal Context)
  // ──────────────────────────────────────────────────────────────
  {
    name: t('Mixed Vegetable Soup', 'Ọbẹ̀ Ewébẹ̀ Aládàpọ̀', 'Ofe Akwụkwọ Nri Agwakọtara', 'Miyar Ganye Gauraye'),
    category: FoodCategoryEnum.Soups,
    benefits: t(
      'Considered the most nutritious Nigerian soup for pregnant women. Made with ugu and waterleaf, smoked fish, periwinkle, and crayfish — it combines iron, folate, omega-3, iodine, zinc, and calcium in one bowl. Strongly recommended throughout pregnancy.',
      'A kà á sí obè Nàìjíríà tí ó ní èròjà oúnjẹ jùlọ fún aboyun. A fi ugu àti gbọ̀gbọ̀ (waterleaf), ẹja tí a fi èéfín sè, ìgbín òkun (periwinkle), àti ede (crayfish) ṣe é — ó kó irin, folate, omega-3, iodine, zinc, àti calcium jọ sínú abọ̀ kan. A gbà á níyànjú gidigidi jálẹ̀ oyún.',
      'A na-ewere ya dị ka ofe nri kachasị baa uru na Naịjiria maka ndị inyom dị ime. E ji ugu na akwụkwọ mmiri (waterleaf), azụ e si anwụrụ ọkụ, periwinkle, na crayfish mee ya — ọ na-ejikọta iron, folate, omega-3, iodine, zinc, na calcium n\'otu efere. A na-akwado ya ike ike n\'oge afọ ime dum.',
      'Ana ɗaukarta a matsayin miya mafi gina jiki a Najeriya ga mata masu juna biyu. An yi ta da ganyen ugu da waterleaf, kifi da aka shanye, periwinkle, da crayfish — tana haɗa baƙin ƙarfe, folate, omega-3, iodine, zinc, da alli a cikin kwano ɗaya. Ana ba da shawarar cin ta sosai a duk lokacin daukar ciki.',
    ),
    mamaVoiceTip: t(
      'Edikaikong is the number one soup for pregnancy in Nigeria. It has almost everything your baby needs — iron from ugu, omega-3 from fish, calcium from periwinkle, and vitamins from waterleaf. Try to eat it at least twice a week.',
      'Edikaikong ni obè nọ́mbà kan fún oyún ní Nàìjíríà. Ó fẹ́rẹ̀ẹ́ ní gbogbo ohun tí ọmọ rẹ nílò — irin láti inú ugu, omega-3 láti inú ẹja, calcium láti inú ìgbín òkun, àti vitamin láti inú gbọ̀gbọ̀. Gbìyànjú láti jẹ ẹ́ ó kéré tán lẹ́ẹ̀méjì lọ́sẹ̀.',
      'Edikaikong bụ ofe nke mbụ maka afọ ime na Naịjiria. Ọ fọrọ nke nta ka ọ bụrụ ihe niile nwa gị chọrọ — iron sitere na ugu, omega-3 sitere na azụ, calcium sitere na periwinkle, na vitamin sitere na waterleaf. Gbalịa iri ya opekata mpe ugboro abụọ n\'izu.',
      'Edikaikong ita ce miya ta farko domin daukar ciki a Najeriya. Tana da kusan kome da jaririnki ke bukata — baƙin ƙarfe daga ugu, omega-3 daga kifi, alli daga periwinkle, da bitamin daga waterleaf. Ki yi ƙoƙarin cin ta akalla sau biyu a mako.',
    ),
    dangerWarning: null,
    preparationTips: t(
      'Combine ugu and waterleaf (equal amounts). Fry in palm oil with crayfish, stockfish, smoked fish, and periwinkle. No water added. The soup should be dry. Add less salt if managing blood pressure.',
      'Da ugu àti gbọ̀gbọ̀ pọ̀ (ìwọ̀n tí ó dọ́gba). Sè é nínú òróró pupa pẹ̀lú ede, ẹja gbígbẹ (stockfish), ẹja tí a fi èéfín sè, àti ìgbín òkun. Má ṣe fi omi kún un. Obè náà gbọ́dọ̀ gbẹ. Fi iyọ̀ díẹ̀ sí i bí o bá ní ìtọ́jú ẹ̀jẹ̀ tí ó ga.',
      'Gwakọta ugu na waterleaf (ọtụtụ ha ka ha ha). Ghee ya na mmanụ nkwu na crayfish, okporoko, azụ e si anwụrụ ọkụ, na periwinkle. Anaghị agbakwunye mmiri. Ofe ahụ kwesịrị ịkọ. Tinye obere nnu ma ọ bụrụ na ị na-elekọta ọbara mgbali gị.',
      'Ku haɗa ugu da waterleaf (daidai gwargwado). Ku soya a cikin man ja tare da crayfish, stockfish, kifi da aka shanye, da periwinkle. Kada a ƙara ruwa. Miyar ya kamata ta bushe. Ku rage gishiri idan kina fama da hawan jini.',
    ),
    affordabilityRating: 1,
    availabilityRating: 1,
    imageUrl: ["https://res.cloudinary.com/djnl9luvi/image/upload/v1783789121/help-mum/foods/bitter-leaf-2_imxwhp.jpg"],
    nutritionalValues: per100g(85, 7.0, 5.0, 5.0, 2.5, 350, 3.2, 90, 28, 55, 280, 1.5),
    suitableFor: [FoodStageEnum.Pregnant, FoodStageEnum.Postpartum, FoodStageEnum.Both],
    trimesterRecommendation: [TrimesterEnum.All],
    keyNutrients: ['Iron', 'Folate', 'Omega-3', 'Calcium'],
    servingSuggestion: t(
      'A generous serving with eba, fufu, or pounded yam, 2–3 times per week.',
      'Ìpín tí ó tóbi pẹ̀lú eba, fufu, tàbí iyán, ní ìgbà 2–3 lọ́sẹ̀.',
      'Oke ihe oriri buru ibu ya na eba, fufu, ma ọ bụ nri poundo, ugboro 2–3 n\'izu.',
      'Isashi mai yawa tare da eba, fufu, ko pounded yam, sau 2–3 a mako.',
    ),
    pairsWellWith: ['Eba (Garri)', 'Pounded Yam', 'Fufu', 'Semovita'],
    avoidWith: null,
    isHighIron: true,
    isHighFolate: true,
    isHighCalcium: true,
    isHighProtein: true,
    isHighVitaminC: false,
  },

  {
    name: t('Okra Soup', 'Ọbẹ̀ Ilá', 'Ofe Okwuru', 'Miyar Kubewa'),
    category: FoodCategoryEnum.Soups,
    benefits: t(
      'Okra (lady\'s finger) is rich in folate, vitamin K, and mucilage (the slippery substance) that soothes the digestive tract. Excellent for constipation, heartburn, and reducing cholesterol. Folate content supports neural tube development in early pregnancy.',
      'Ilá (lady\'s finger) ní ọ̀pọ̀lọpọ̀ folate, vitamin K, àti nǹkan yíyọ (mucilage) tí ó ń tù inú ìjẹunjẹ nínú. Ó dára gidigidi fún àìlégbẹ̀, ọkàn sísun (heartburn), àti mímú cholesterol dín kù. Folate tí ó wà nínú rẹ̀ ń ràn lọ́wọ́ fún ìdàgbàsókè ọ̀pá-ẹ̀yìn ọmọ (neural tube) ní ìbẹ̀rẹ̀ oyún.',
      'Okwuru nwere ọtụtụ folate, vitamin K, na mmiri na-apụta na ya (mucilage) nke na-eme ka eriri afọ dị jụụ. Ọ dị mma nke ukwuu maka ịmị nsị, ọkụ obi (heartburn), na ibelata cholesterol. Ọnụ ọgụgụ folate na-akwado mmepe eriri akwara azụ nwa (neural tube) na mbido afọ ime.',
      'Kubewa tana da yawan folate, bitamin K, da abin sanyaya (mucilage) da ke kwantar da hankalin hanjin narkewa. Tana da kyau sosai ga maƙarƙashiya, ƙuna zuciya (heartburn), da rage cholesterol. Yawan folate a cikinta yana taimakawa bunkasar tsarin jijiyar kashin baya na jariri (neural tube) a farkon daukar ciki.',
    ),
    mamaVoiceTip: t(
      'Okro soup is very good for the first three months of pregnancy because of the folate. It also helps with constipation and heartburn that many women suffer in early pregnancy.',
      'Ọbẹ̀ ilá dára gidigidi fún oṣù mẹ́ta àkọ́kọ́ oyún nítorí folate tí ó wà nínú rẹ̀. Ó tún ń ràn lọ́wọ́ pẹ̀lú àìlégbẹ̀ àti ọkàn sísun tí ọ̀pọ̀lọpọ̀ obìnrin máa ń ní ní ìbẹ̀rẹ̀ oyún.',
      'Ofe okwuru dị ezigbo mma maka ọnwa atọ mbụ nke afọ ime n\'ihi folate dị na ya. Ọ na-enyerekwa aka na ịmị nsị na ọkụ obi nke ọtụtụ ndị inyom na-enwe na mbido afọ ime.',
      'Miyar kubewa tana da kyau sosai ga watanni uku na farko na daukar ciki saboda folate a cikinta. Tana kuma taimakawa wajen rage maƙarƙashiya da ƙuna zuciya da mata da yawa ke fama da su a farkon daukar ciki.',
    ),
    dangerWarning: null,
    preparationTips: t(
      'Slice okra finely (or blend for draw soup). Cook with palm oil, crayfish, smoked fish, and meat. Add ugu or waterleaf for extra nutrients. Can be combined with ogbono for a super nutritious draw soup.',
      'Gé ilá kékeré (tàbí lọ̀ ọ́ láti ṣe obè yíyọ). Sè é pẹ̀lú òróró pupa, ede, ẹja tí a fi èéfín sè, àti ẹran. Fi ugu tàbí gbọ̀gbọ̀ kún un fún àwọn èròjà oúnjẹ mìíràn. A lè dà pọ̀ mọ́ ogbono láti ṣe obè yíyọ tí ó ní èròjà oúnjẹ gidigidi.',
      'Bee okwuru nke ọma (ma ọ bụ gwaa ya ka ọ bụrụ ofe na-adọkpụ adọkpụ). Sie ya na mmanụ nkwu, crayfish, azụ e si anwụrụ ọkụ, na anụ. Tinye ugu ma ọ bụ waterleaf maka nri ọzọ. Enwere ike ijikọta ya na ogbono maka ofe na-adọkpụ adọkpụ nwere ọtụtụ nri.',
      'Ku yayyanka kubewa kanana (ko ku murtsuke don yin miya mai jan zare). Ku dafa da man ja, crayfish, kifi da aka shanye, da nama. Ku ƙara ugu ko waterleaf domin ƙarin abinci mai gina jiki. Ana iya haɗa ta da ogbono don yin miya mai jan zare mai gina jiki sosai.',
    ),
    affordabilityRating: 1,
    availabilityRating: 1,
    imageUrl: ["https://res.cloudinary.com/djnl9luvi/image/upload/v1783814613/help-mum/foods/okra-soup_qgyvt6.jpg"],
    nutritionalValues: per100g(33, 2.0, 7.0, 0.2, 3.2, 8, 0.6, 82, 23, 60, 36, 0.6),
    suitableFor: [FoodStageEnum.Both],
    trimesterRecommendation: [TrimesterEnum.First, TrimesterEnum.All],
    keyNutrients: ['Folate', 'Vitamin K', 'Fibre'],
    servingSuggestion: t(
      'A bowl of okro soup with swallow, 2–3 times per week, especially in first trimester.',
      'Abọ̀ ọbẹ̀ ilá kan pẹ̀lú swallow, ní ìgbà 2–3 lọ́sẹ̀, pàápàá jùlọ ní oṣù mẹ́ta àkọ́kọ́ oyún.',
      'Otu efere ofe okwuru ya na swallow, ugboro 2–3 n\'izu, karịsịa n\'ọnwa atọ mbụ nke afọ ime.',
      'Kwano na miyar kubewa tare da swallow, sau 2–3 a mako, musamman a watanni uku na farko.',
    ),
    pairsWellWith: ['Eba', 'Fufu', 'Pounded Yam', 'Smoked Fish', 'Ogbono'],
    avoidWith: null,
    isHighIron: false,
    isHighFolate: true,
    isHighCalcium: false,
    isHighProtein: false,
    isHighVitaminC: false,
  },

  // ──────────────────────────────────────────────────────────────
  //  DRINKS
  // ──────────────────────────────────────────────────────────────
  {
    name: t('Hibiscus Drink', 'Ohun Mímu Sóbò', 'Mmanya Zobo', 'Ruwan Zobo'),
    category: FoodCategoryEnum.Drinks,
    benefits: t(
      'When consumed in moderate amounts in the second and third trimester, zobo provides vitamin C, iron, antioxidants, and can help manage blood pressure. A popular and affordable Nigerian drink.',
      'Nígbà tí a bá mu sóbò ní ìwọ̀nba nínú oṣù kẹrin sí kẹfà àti keje sí kẹsan oyún, ó ń pèsè vitamin C, irin, antioxidants, ó sì lè ràn lọ́wọ́ láti darí ẹ̀jẹ̀ tí ó ga. Ó jẹ́ ohun mímu tí ó gbajúmọ̀ tí ó sì wọ́n rọrùn ní Nàìjíríà.',
      'Mgbe a ṅụrụ zobo n\'ọtụtụ dị ntakịrị n\'ọnwa anọ ruo isii na asaa ruo itoolu nke afọ ime, ọ na-enye vitamin C, iron, antioxidants, ọ nwekwara ike inyere aka ijikwa ọbara mgbali. Ọ bụ ihe ọṅụṅụ a ma ama nke dịkwa ọnụ ala na Naịjiria.',
      'Idan aka sha zobo cikin ƙarancin adadi a watanni na huɗu zuwa shida da bakwai zuwa tara na daukar ciki, tana ba da bitamin C, baƙin ƙarfe, antioxidants, kuma tana iya taimakawa wajen sarrafa hawan jini. Abin sha ne sanannen kuma mai araha a Najeriya.',
    ),
    mamaVoiceTip: t(
      'Zobo is okay in small amounts in the second and third months of pregnancy, but avoid it in the first three months. Always make it at home without too much sugar.',
      'Sóbò dára ní ìwọ̀nba nínú oṣù kejì àti kẹta oyún, ṣùgbọ́n yẹra fún un ní oṣù mẹ́ta àkọ́kọ́. Ṣe é ní ilé nígbà gbogbo láìsí fífi ṣúgà kún un jù.',
      'Zobo dị mma na obere ọnụ ọgụgụ n\'ọnwa nke abụọ na nke atọ nke afọ ime, mana zere ya n\'ọnwa atọ mbụ. Mee ya n\'ụlọ mgbe niile na-enweghị oke shuga.',
      'Zobo yana da kyau cikin ƙananan adadi a wata na biyu da na uku na daukar ciki, amma ku guji shi a cikin watanni uku na farko. Ku yi ta a gida koyaushe ba tare da yawan sukari ba.',
    ),
    dangerWarning: t(
      'AVOID in the first trimester — hibiscus has been shown in studies to stimulate uterine contractions and may increase risk of early pregnancy loss. In the second and third trimester, small amounts (1 glass occasionally) are generally considered safe. Avoid commercial zobo with high sugar content. Do NOT use zobo as a treatment for high blood pressure without medical supervision.',
      'YẸRA FÚN un ní oṣù mẹ́ta àkọ́kọ́ oyún (first trimester) — àwọn ìwádìí ti fi hàn pé sóbò lè mú ilé-ọmọ máa ṣe ìsúnkì (uterine contractions), ó sì lè mú kí ewu sísọ oyún nù ní kùtùkùtù pọ̀ sí i. Ní oṣù kẹrin sí kẹsan oyún (second àti third trimester), ìwọ̀nba díẹ̀ (gíláàsì 1 lẹ́ẹ̀kọ̀ọ̀kan) ni a kà sí ohun tí kò léwu ní gbogbogbòò. Yẹra fún sóbò tí a rà tí ó ní ṣúgà púpọ̀ nínú. MÁA ṢE lo sóbò láti tọ́jú ẹ̀jẹ̀ tí ó ga láìsí àbojútó dókítà.',
      'ZERE ya n\'ọnwa atọ mbụ nke afọ ime (first trimester) — nchọpụta ọmụmụ ihe egosila na zobo nwere ike ịkpali mkpọtụ akpa nwa (uterine contractions), o nwekwara ike ịbawanye ihe ize ndụ nke ịla n\'iyi afọ ime n\'oge mbụ. N\'ọnwa nke abụọ na nke atọ nke afọ ime (second na third trimester), obere ọnụ ọgụgụ (otu iko mgbe ụfọdụ) ka a na-ewere na ọ dịghị ize ndụ n\'ọtụtụ ọnọdụ. Zere zobo a na-azụ ahịa nke nwere oke shuga. EJILA zobo mee ọgwụgwọ maka ọbara mgbali dị elu na-enweghị nlekọta ndị dọkịta.',
      'KI GUJI shi a cikin watanni uku na farko (first trimester) — bincike ya nuna cewa zobo yana iya haddasa naƙudar mahaifa (uterine contractions) kuma yana iya ƙara haɗarin zubar da ciki tun da wuri. A wata na biyu da na uku (second da third trimester), ƙananan adadi (gilashi 1 lokaci-lokaci) ana ɗaukarsu a matsayin lafiya gabaɗaya. Ku guji zobo na kasuwanci mai yawan sukari. KADA ku yi amfani da zobo don maganin hawan jini ba tare da lura da likita ba.',
    ),
    preparationTips: t(
      'Boil dried hibiscus flowers with ginger, cloves, and a little sugar. Strain and serve cold. Add pineapple for flavour. Make at home to control sugar content.',
      'Sè òdòdó sóbò tí ó ti gbẹ pẹ̀lú Ata-oyìnbó (ginger), kloves, àti ṣúgà díẹ̀. Yọ àpò rẹ̀ kúrò, sìn ín tútù. Fi ope oyinbo kún un fún adùn. Ṣe é ní ilé láti darí iye ṣúgà tí ó wà nínú rẹ̀.',
      'Sie okooko zobo akpọnwụrụ akpọnwụ na jinja, cloves, na obere shuga. Wụpụ ihe ndị dị n\'ime ya, ṅụọ ya mgbe ọ jụrụ oyi. Tinye ube bekee (pineapple) maka ụtọ. Mee ya n\'ụlọ ka ị nwee ike ijikwa ọnụ ọgụgụ shuga.',
      'Ku dafa furannin zobo bushasshu tare da citta, cloves, da ɗan sukari. Ku tace sannan ku sha da sanyi. Ku ƙara abarba domin ɗanɗano. Ku yi ta a gida domin sarrafa yawan sukari.',
    ),
    affordabilityRating: 1,
    availabilityRating: 1,
    imageUrl: ["https://res.cloudinary.com/djnl9luvi/image/upload/v1783814687/help-mum/foods/hibiscus_Drink_je4syk.jpg"],
    nutritionalValues: per100g(37, 0.1, 9.0, 0.1, 0.0, 6, 0.9, 9, 12, 0, 0, 0.0),
    suitableFor: [FoodStageEnum.Both],
    trimesterRecommendation: [TrimesterEnum.Second, TrimesterEnum.Third],
    keyNutrients: ['Vitamin C', 'Antioxidants', 'Iron'],
    servingSuggestion: t(
      '1 small glass (200ml) occasionally in second or third trimester only.',
      'Gíláàsì kékeré 1 (200ml) lẹ́ẹ̀kọ̀ọ̀kan nínú oṣù kẹrin sí kẹsan oyún nìkan.',
      'Otu obere iko (200ml) mgbe ụfọdụ n\'ọnwa nke abụọ ma ọ bụ nke atọ nke afọ ime naanị.',
      'Ƙaramin gilashi 1 (200ml) lokaci-lokaci a wata na biyu ko na uku na daukar ciki kawai.',
    ),
    pairsWellWith: ['Ginger', 'Pineapple', 'Cloves'],
    avoidWith: tArr(
      ['Avoid in first trimester entirely', 'Commercial high-sugar versions', 'Avoid large amounts throughout pregnancy'],
      ['Yẹra fún un pátápátá ní oṣù mẹ́ta àkọ́kọ́ oyún', 'Àwọn tí a rà tí ó ní ṣúgà púpọ̀ nínú', 'Yẹra fún ìwọ̀n ńlá jálẹ̀ oyún'],
      ['Zere ya kpamkpam n\'ọnwa atọ mbụ nke afọ ime', 'Ụdị a na-azụ ahịa nke nwere oke shuga', 'Zere nnukwu ọnụ ọgụgụ n\'oge afọ ime dum'],
      ['Ku guji shi gaba ɗaya a watanni uku na farko', 'Nau\'in kasuwanci masu yawan sukari', 'Ku guji yawan sha a duk lokacin daukar ciki'],
    ),
    isHighIron: false,
    isHighFolate: false,
    isHighCalcium: false,
    isHighProtein: false,
    isHighVitaminC: false,
  },

  {
    name: t('Millet Drink', 'Kunu (Ohun Mímu Ọkà Bàbà)', 'Kunu (Mmanya Ọka)', 'Kunun Gero'),
    category: FoodCategoryEnum.Drinks,
    benefits: t(
      'A traditional Nigerian fermented grain drink rich in B vitamins, calcium, phosphorus, and natural probiotics from fermentation. Kunu aya (with tiger nuts) is especially nutritious — tiger nuts are high in iron and vitamin E.',
      'Ohun mímu ọkà tí a ti sè fún ìgbà pípẹ́ (fermented) tí ó gbajúmọ̀ ní àṣà Nàìjíríà, tí ó ní ọ̀pọ̀lọpọ̀ vitamin B, calcium, phosphorus, àti probiotics àdánidá láti inú fermentation. Kunu aya (pẹ̀lú àyà) ní èròjà oúnjẹ púpọ̀ jùlọ — àyà ní irin àti vitamin E púpọ̀.',
      'Ihe ọṅụṅụ ọka a kọwapụtara n\'omenala Naịjiria, nke a họpụtara ma kwụsie ike (fermented), nke nwere ọtụtụ vitamin B, calcium, phosphorus, na probiotics eke sitere na nkwụsi ike. Kunu aya (nke e ji aya mee) bara uru karịsịa — aya nwere ọtụtụ iron na vitamin E.',
      'Abin sha na hatsi na gargajiya na Najeriya wanda aka yi ta hanyar sarrafa (fermentation), mai wadata da bitamin B, alli, phosphorus, da probiotics na halitta daga sarrafawar. Kunun aya (da tiger nuts) yana da gina jiki musamman — aya tana da yawan baƙin ƙarfe da bitamin E.',
    ),
    mamaVoiceTip: t(
      'Kunu aya made with tiger nuts is very good for pregnant women. It gives you iron, calcium, and energy. Make it at home to avoid buying versions mixed with water from the roadside that can make you sick.',
      'Kunu aya tí a fi àyà ṣe dára gidigidi fún aboyun. Ó ń fún ọ ní irin, calcium, àti agbára. Ṣe é ní ilé láti yẹra fún rírà àwọn tí a fi omi tí kò mọ́ dà pọ̀ ní ẹ̀gbẹ́ ojú ọ̀nà tí ó lè mú ọ ṣàìsàn.',
      'Kunu aya nke e ji aya mee dị ezigbo mma maka ndị inyom dị ime. Ọ na-enye gị iron, calcium, na ike. Mee ya n\'ụlọ ka ị wee zere ịzụta ụdị e ji mmiri na-adịghị ọcha gwakọta n\'akụkụ okporo ụzọ nke nwere ike ime ka ị rịa ọrịa.',
      'Kunun aya da aka yi da tiger nuts yana da kyau sosai ga mata masu juna biyu. Yana ba ki baƙin ƙarfe, alli, da ƙarfi. Ki yi shi a gida domin guje wa siyan nau\'in da aka gauraya da ruwa marar tsafta a bakin hanya wanda zai iya sanya ki rashin lafiya.',
    ),
    dangerWarning: t(
      'Always make kunu at home or buy from very trusted, clean sources. Roadside kunu is frequently made with contaminated water and causes severe diarrhoea — very dangerous in pregnancy. Avoid unpasteurised commercial kunu in sachets.',
      'Ṣe kunu ní ilé nígbà gbogbo tàbí ra á lọ́wọ́ àwọn tí o gbẹ́kẹ̀lé tí ó sì mọ́. Kunu tí a ń tà ní ẹ̀gbẹ́ ojú ọ̀nà máa ń fi omi tí kò mọ́ ṣe, ó sì lè fa gbuuru tí ó le koko — èyí léwu gidigidi nígbà oyún. Yẹra fún kunu tí a fi sáṣẹ́ tà tí a kò tíì pasteurize.',
      'Mee kunu n\'ụlọ mgbe niile ma ọ bụ zụta ya n\'aka ndị a tụkwasịrị obi, ndị dị ọcha. Kunu a na-ere n\'akụkụ okporo ụzọ na-ejikarị mmiri na-adịghị ọcha eme, nke nwere ike ịkpata afọ ọsịsa dị egwu — nke a dị oke ize ndụ n\'oge afọ ime. Zere kunu a na-ere n\'akpa nke a na-esighị esi.',
      'Ku yi kunu a gida koyaushe ko ku saya daga wurin da aka amince da shi kuma mai tsabta. Kunun bakin hanya galibi ana yin sa da ruwa marar tsabta kuma yana haddasa gudawa mai tsanani — mai haɗari sosai a lokacin daukar ciki. Ku guji kunun kasuwanci da ba a dafa ba a cikin sachet.',
    ),
    preparationTips: t(
      'Blend millet or sorghum with ginger and pepper, ferment for 24 hours, then cook. Kunu aya: blend tiger nuts and dates with water, strain, and serve chilled. Both are best homemade.',
      'Lọ̀ ọkà bàbà tàbí ọkà baba pẹ̀lú ata-oyìnbó àti ata, jẹ́ kí ó sè fún wákàtí 24, lẹ́yìn náà sè é. Kunu aya: lọ̀ àyà àti dàtẹ́ pẹ̀lú omi, yọ àpò rẹ̀ kúrò, sìn ín tí ó tutù. Méjèèjì dára jùlọ tí a bá ṣe ní ilé.',
      'Gwaa ọka fio fio ma ọ bụ ọka nkịtị na jinja na ose, hapụ ka o guzosie ike ruo elekere 24, wee sie ya. Kunu aya: gwaa aya na dates na mmiri, wụpụ ihe dị n\'ime ya, ṅụọ ya mgbe ọ jụrụ oyi. Ha abụọ kacha mma mgbe e mere ha n\'ụlọ.',
      'Ku murtsuke gero ko dawa tare da citta da barkono, ku bar shi ya tsage har sa\'o\'i 24, sannan ku dafa. Kunun aya: ku murtsuke aya da dabino tare da ruwa, ku tace, ku sha da sanyi. Duk biyun sun fi kyau idan an yi su a gida.',
    ),
    affordabilityRating: 1,
    availabilityRating: 2,
    imageUrl: ["https://res.cloudinary.com/djnl9luvi/image/upload/v1783814745/help-mum/foods/millet-drink_vwrmld.jpg"],
    nutritionalValues: per100g(60, 1.5, 13.0, 0.5, 0.5, 15, 0.8, 35, 0, 8, 0, 0.4),
    suitableFor: [FoodStageEnum.Both],
    trimesterRecommendation: [TrimesterEnum.Second, TrimesterEnum.Third],
    keyNutrients: ['B Vitamins', 'Calcium', 'Probiotics'],
    servingSuggestion: t(
      '1–2 glasses of homemade kunu per day.',
      'Gíláàsì 1–2 ti kunu tí a ṣe ní ilé lójoojúmọ́.',
      'Iko 1–2 nke kunu e mere n\'ụlọ kwa ụbọchị.',
      'Gilashi 1–2 na kunun gida kowace rana.',
    ),
    pairsWellWith: ['Akara (Bean Cakes)', 'Masa (Rice Cakes)', 'Puff Puff'],
    avoidWith: tArr(
      ['Commercially prepared roadside kunu (contamination risk)', 'Avoid in first trimester if unsure of preparation safety'],
      ['Kunu tí a ti ṣe tí a ń tà ní ẹ̀gbẹ́ ojú ọ̀nà (ewu àìmọ́)', 'Yẹra fún un ní oṣù mẹ́ta àkọ́kọ́ oyún bí o kò bá dá ọ lójú nípa ìmọ́tótó ìṣíṣe rẹ̀'],
      ['Kunu a na-ere n\'akụkụ okporo ụzọ (ihe ize ndụ nke adịghị ọcha)', 'Zere ya n\'ọnwa atọ mbụ nke afọ ime ma ọ bụrụ na ị amaghị ma e mere ya n\'ụzọ dị ọcha'],
      ['Kunun bakin hanya na kasuwanci (haɗarin gurɓatawa)', 'Ku guji shi a watanni uku na farko idan ba ki tabbata da tsaftar shirye-shiryensa ba'],
    ),
    isHighIron: false,
    isHighFolate: false,
    isHighCalcium: false,
    isHighProtein: false,
    isHighVitaminC: false,
  },
];

// ─────────────────────────────────────────────────────────────────────────────
//  CONVENIENCE EXPORTS — Filtered subsets for quick UI queries
// ─────────────────────────────────────────────────────────────────────────────

export const HIGH_IRON_FOODS = FOOD_SEED_DATA.filter(f => f.isHighIron);
export const HIGH_FOLATE_FOODS = FOOD_SEED_DATA.filter(f => f.isHighFolate);
export const HIGH_CALCIUM_FOODS = FOOD_SEED_DATA.filter(f => f.isHighCalcium);
export const HIGH_PROTEIN_FOODS = FOOD_SEED_DATA.filter(f => f.isHighProtein);
export const HIGH_VITAMIN_C_FOODS = FOOD_SEED_DATA.filter(f => f.isHighVitaminC);
export const AFFORDABLE_FOODS = FOOD_SEED_DATA.filter(f => f.affordabilityRating === 1);
export const FIRST_TRIMESTER_FOODS = FOOD_SEED_DATA.filter(f =>
  f.trimesterRecommendation.includes(TrimesterEnum.First) ||
  f.trimesterRecommendation.includes(TrimesterEnum.All),
);
export const POSTPARTUM_FOODS = FOOD_SEED_DATA.filter(f =>
  f.suitableFor.includes(FoodStageEnum.Postpartum) ||
  f.suitableFor.includes(FoodStageEnum.Both),
);
export const FOODS_WITH_WARNINGS = FOOD_SEED_DATA.filter(f => f.dangerWarning !== null);