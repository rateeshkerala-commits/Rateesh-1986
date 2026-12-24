// Traditional Kerala Jyotisha daily horoscope engine for all 27 Malayalam Nakshatras.
// Derives every birth star's daily prediction live from the Lahiri sidereal
// Moon Nakshatram (Tarabala), Chandra Gochara house transit, Vara (weekday lord),
// and Paksha inside DailyPanchangam.

import { NAKSHATRAMS, type DailyPanchangam } from './panchangamLogic';
import { getNakshatramGana, type GanaType } from './poruthamLogic';
import {
  calculateTarabala,
  getPrimaryRashiForNakshatram,
  getTransitHouse,
  KERALA_RASHIS,
  type TarabalaInfo,
  type TransitTone,
} from './rashiPhalamLogic';

export type StarLord =
  | 'Ketu'
  | 'Shukra'
  | 'Surya'
  | 'Chandra'
  | 'Kuja'
  | 'Rahu'
  | 'Guru'
  | 'Shani'
  | 'Budha';

export interface NakshatraMeta {
  index: number; // 0 = Aswathi .. 26 = Revathi
  malayalamName: string;
  malayalamScript: string;
  sanskritName: string;
  ruler: StarLord;
  deity: string;
  gana: GanaType;
  nature: string;
  symbol: string;
  luckyColor: string;
  luckyColorMalayalam: string;
  luckyNumber: number;
  templeDeity: string;
  suggestedVazhipadu: string;
  suggestedVazhipaduMalayalam: string;
  mantra: string;
  mantraMalayalam: string;
  dailyFocusHint: string;
}

interface StarStaticSeed {
  malayalamScript: string;
  nature: string;
  symbol: string;
  templeDeity: string;
  suggestedVazhipadu: string;
  suggestedVazhipaduMalayalam: string;
  mantra: string;
  mantraMalayalam: string;
  dailyFocusHint: string;
}

const VIMSHOTTARI_LORDS: ReadonlyArray<StarLord> = [
  'Ketu',
  'Shukra',
  'Surya',
  'Chandra',
  'Kuja',
  'Rahu',
  'Guru',
  'Shani',
  'Budha',
];

const LORD_LUCKY_STYLE: Record<
  StarLord,
  { color: string; colorMl: string; number: number; weekdays: readonly string[] }
> = {
  Ketu: { color: 'Warm Ochre', colorMl: 'കാവി / മഞ്ഞൾ', number: 7, weekdays: ['Tuesday', 'Thursday'] },
  Shukra: { color: 'Ivory White', colorMl: 'തൂവെള്ള', number: 6, weekdays: ['Friday', 'Wednesday'] },
  Surya: { color: 'Saffron Gold', colorMl: 'കുങ്കുമ സ്വർണ്ണം', number: 1, weekdays: ['Sunday', 'Thursday'] },
  Chandra: { color: 'Pearl White', colorMl: 'മുത്ത് വെള്ള', number: 2, weekdays: ['Monday', 'Friday'] },
  Kuja: { color: 'Vermilion Red', colorMl: 'ചുവപ്പ്', number: 9, weekdays: ['Tuesday', 'Sunday'] },
  Rahu: { color: 'Indigo Blue', colorMl: 'നീല', number: 4, weekdays: ['Saturday', 'Wednesday'] },
  Guru: { color: 'Turmeric Yellow', colorMl: 'മഞ്ഞ', number: 3, weekdays: ['Thursday', 'Tuesday'] },
  Shani: { color: 'Deep Navy', colorMl: 'കടും നീല', number: 8, weekdays: ['Saturday', 'Friday'] },
  Budha: { color: 'Emerald Green', colorMl: 'പച്ച', number: 5, weekdays: ['Wednesday', 'Saturday'] },
};

const STAR_SEEDS: ReadonlyArray<StarStaticSeed> = [
  {
    malayalamScript: 'അശ്വതി',
    nature: 'Swift & Healing (Laghu)',
    symbol: 'Horse head',
    templeDeity: 'Maha Ganapathy & Ashwini Kumaras',
    suggestedVazhipadu: 'Ganapathy Homam / Ashtadravya Offering',
    suggestedVazhipaduMalayalam: 'ഗണപതി ഹോമം / കറുകമാല',
    mantra: 'Om Gam Ganapataye Namah',
    mantraMalayalam: 'ഓം ഗം ഗണപതയേ നമഃ',
    dailyFocusHint: 'Swift starts, health care, and decisive initiative.',
  },
  {
    malayalamScript: 'ഭരണി',
    nature: 'Fierce & Transformative (Ugra)',
    symbol: 'Sacred vessel',
    templeDeity: 'Devi Bhagavathi & Bhadrakali',
    suggestedVazhipadu: 'Raktha Pushpanjali / Ghee Lamp',
    suggestedVazhipaduMalayalam: 'രക്തപുഷ്പാഞ്ജലി / നെയ്‌വിളക്ക്',
    mantra: 'Om Dum Durgayai Namah',
    mantraMalayalam: 'ഓം ദും ദുർഗ്ഗായൈ നമഃ',
    dailyFocusHint: 'Discipline, resolving old debts, and quiet perseverance.',
  },
  {
    malayalamScript: 'കാർത്തിക',
    nature: 'Sharp & Illuminating (Mishra)',
    symbol: 'Flame / Razor',
    templeDeity: 'Lord Subrahmanya & Agni',
    suggestedVazhipadu: 'Karthika Vilakku / Panchamritham',
    suggestedVazhipaduMalayalam: 'കാർത്തിക വിളക്ക് / പഞ്ചാമൃതം',
    mantra: 'Om Saravanabhavaya Namah',
    mantraMalayalam: 'ഓം ശരവണഭവായ നമഃ',
    dailyFocusHint: 'Clarity, leadership, and burning away doubt.',
  },
  {
    malayalamScript: 'രോഹിണി',
    nature: 'Fixed & Nurturing (Dhruva)',
    symbol: 'Chariot / Lotus',
    templeDeity: 'Lord Sri Krishna (Guruvayurappan)',
    suggestedVazhipadu: 'Palpayasam / Tulasi Garland',
    suggestedVazhipaduMalayalam: 'പാൽപായസം / തുളസിമാല',
    mantra: 'Om Namo Bhagavate Vasudevaya',
    mantraMalayalam: 'ഓം നമോ ഭഗവതേ വാസുദേവായ',
    dailyFocusHint: 'Growth, creative beauty, and family abundance.',
  },
  {
    malayalamScript: 'മകയിരം',
    nature: 'Gentle & Curious (Mridu)',
    symbol: 'Deer head',
    templeDeity: 'Lord Shiva & Subrahmanya',
    suggestedVazhipadu: 'Jaladhara / Mrityunjaya Archana',
    suggestedVazhipaduMalayalam: 'ജലധാര / അർച്ചന',
    mantra: 'Om Namah Shivaya',
    mantraMalayalam: 'ഓം നമഃ ശിവായ',
    dailyFocusHint: 'Research, peaceful travel, and gentle dialogue.',
  },
  {
    malayalamScript: 'തിരുവാതിര',
    nature: 'Intense & Renewing (Tikshna)',
    symbol: 'Teardrop / Jewel',
    templeDeity: 'Lord Shiva (Nataraja)',
    suggestedVazhipadu: 'Koovalam Garland / Bilva Archana',
    suggestedVazhipaduMalayalam: 'കൂവളമാല / ശിവസഹസ്രനാമം',
    mantra: 'Om Tryambakam Yajamahe',
    mantraMalayalam: 'ഓം ത്രയംബകം യജാമഹേ',
    dailyFocusHint: 'Releasing stress, honest reflection, and steady focus.',
  },
  {
    malayalamScript: 'പുണർതം',
    nature: 'Movable & Hopeful (Chara)',
    symbol: 'Quiver of arrows',
    templeDeity: 'Lord Sri Rama',
    suggestedVazhipadu: 'Sree Rama Pushpanjali / Neyvilakku',
    suggestedVazhipaduMalayalam: 'ശ്രീരാമ പുഷ്പാഞ്ജലി / നെയ്‌വിളക്ക്',
    mantra: 'Sri Rama Jaya Rama Jaya Jaya Rama',
    mantraMalayalam: 'ശ്രീരാമ ജയരാമ ജയജയ രാമ',
    dailyFocusHint: 'Second chances, homecoming, and steady optimism.',
  },
  {
    malayalamScript: 'പൂയം',
    nature: 'Swift & Nourishing (Laghu)',
    symbol: 'Cow udder / Blossom',
    templeDeity: 'Swamy Ayyappa & Brihaspati',
    suggestedVazhipadu: 'Neeranjanam / Annadanam Support',
    suggestedVazhipaduMalayalam: 'നീരാഞ്ജനം / അന്നദാനം',
    mantra: 'Om Gurave Namah',
    mantraMalayalam: 'ഓം ഗുരവേ നമഃ',
    dailyFocusHint: 'Mentoring, charitable giving, and auspicious foundations.',
  },
  {
    malayalamScript: 'ആയില്യം',
    nature: 'Sharp & Intuitive (Tikshna)',
    symbol: 'Coiled serpent',
    templeDeity: 'Sree Nagaraja & Sarpa Devas',
    suggestedVazhipadu: 'Noorum Palum / Ayilyam Pooja',
    suggestedVazhipaduMalayalam: 'നൂറും പാലും / ആയില്യം പൂജ',
    mantra: 'Om Nagarajaya Namah',
    mantraMalayalam: 'ഓം നാഗരാജായ നമഃ',
    dailyFocusHint: 'Strategic insight, protecting trust, and calm boundaries.',
  },
  {
    malayalamScript: 'മകം',
    nature: 'Dignified & Ancestral (Ugra)',
    symbol: 'Royal throne',
    templeDeity: 'Pitru Devatas & Lord Shiva',
    suggestedVazhipadu: 'Thila Homam / Pithru Smaranam',
    suggestedVazhipaduMalayalam: 'തിലഹോമം / വിളക്ക് വെയ്പ്പ്',
    mantra: 'Om Namo Narayanaya',
    mantraMalayalam: 'ഓം നമോ നാരായണായ',
    dailyFocusHint: 'Honoring elders, integrity, and responsible leadership.',
  },
  {
    malayalamScript: 'പൂരം',
    nature: 'Creative & Warm (Ugra)',
    symbol: 'Hammock / Hearth',
    templeDeity: 'Devi Bhagavathi & Bhaga',
    suggestedVazhipadu: 'Bhagavathi Seva / Kumkumarchana',
    suggestedVazhipaduMalayalam: 'ഭഗവതി സേവ / കുങ്കുമാർച്ചന',
    mantra: 'Amme Bhagavathi Saranam',
    mantraMalayalam: 'അമ്മേ ഭഗവതി ശരണം',
    dailyFocusHint: 'Artistic expression, warmth in kinship, and joyful balance.',
  },
  {
    malayalamScript: 'ഉത്രം',
    nature: 'Steady & Generous (Dhruva)',
    symbol: 'Bed / Support beam',
    templeDeity: 'Swamy Ayyappa & Surya',
    suggestedVazhipadu: 'Ayyappa Pushpanjali / Neyyabhishekam',
    suggestedVazhipaduMalayalam: 'അയ്യപ്പ പുഷ്പാഞ്ജലി / നെയ്യഭിഷേകം',
    mantra: 'Swamiye Saranam Ayyappa',
    mantraMalayalam: 'സ്വാമിയേ ശരണം അയ്യപ്പാ',
    dailyFocusHint: 'Commitments, partnerships, and dependable service.',
  },
  {
    malayalamScript: 'അത്തം',
    nature: 'Skillful & Swift (Laghu)',
    symbol: 'Open palm',
    templeDeity: 'Surya Narayana & Devi',
    suggestedVazhipadu: 'Saraswati Pushpanjali / Deeparadhana',
    suggestedVazhipaduMalayalam: 'പുഷ്പാഞ്ജലി / ദീപാരാധന',
    mantra: 'Om Suryaya Namah',
    mantraMalayalam: 'ഓം സൂര്യായ നമഃ',
    dailyFocusHint: 'Craftsmanship, practical problem-solving, and clear writing.',
  },
  {
    malayalamScript: 'ചിത്തിര',
    nature: 'Radiant & Gentle (Mridu)',
    symbol: 'Bright pearl / Jewel',
    templeDeity: 'Vishwakarma & Devi',
    suggestedVazhipadu: 'Chandanam Chaarthu / Vilakku',
    suggestedVazhipaduMalayalam: 'ചന്ദനം ചാർത്തൽ / വിളക്ക്',
    mantra: 'Om Sri Mahalakshmyai Namah',
    mantraMalayalam: 'ഓം ശ്രീ മഹാലക്ഷ്മ്യൈ നമഃ',
    dailyFocusHint: 'Design, refinement, and elevating small details.',
  },
  {
    malayalamScript: 'ചോതി',
    nature: 'Independent & Agile (Chara)',
    symbol: 'Coral / Young sprout',
    templeDeity: 'Vayu Deva & Lord Hanuman',
    suggestedVazhipadu: 'Vada Mala / Aval Nivedyam',
    suggestedVazhipaduMalayalam: 'വടമാല / അവൽ നിവേദ്യം',
    mantra: 'Om Hanumate Namah',
    mantraMalayalam: 'ഓം ഹനുമതേ നമഃ',
    dailyFocusHint: 'Adaptability, diplomacy, and fair trade choices.',
  },
  {
    malayalamScript: 'വിശാഖം',
    nature: 'Purposeful & Driven (Mishra)',
    symbol: 'Triumphal arch',
    templeDeity: 'Indra, Agni & Subrahmanya',
    suggestedVazhipadu: 'Vel Archana / Payasam',
    suggestedVazhipaduMalayalam: 'പാൽപായസം / അർച്ചന',
    mantra: 'Om Saravanabhavaya Namah',
    mantraMalayalam: 'ഓം ശരവണഭവായ നമഃ',
    dailyFocusHint: 'Sustained ambition, patient teamwork, and ethical focus.',
  },
  {
    malayalamScript: 'അനിഴം',
    nature: 'Devoted & Friendly (Mridu)',
    symbol: 'Lotus blossom',
    templeDeity: 'Mitra & Maha Vishnu',
    suggestedVazhipadu: 'Sahasranama Archana / Neyvilakku',
    suggestedVazhipaduMalayalam: 'സഹസ്രനാമാർച്ചന / നെയ്‌വിളക്ക്',
    mantra: 'Om Namo Narayanaya',
    mantraMalayalam: 'ഓം നമോ നാരായണായ',
    dailyFocusHint: 'Friendship, quiet devotion, and bridging differences.',
  },
  {
    malayalamScript: 'തൃക്കേട്ട',
    nature: 'Protective & Alert (Tikshna)',
    symbol: 'Circular amulet',
    templeDeity: 'Indra & Devi Durga',
    suggestedVazhipadu: 'Kadina / Raktha Pushpanjali',
    suggestedVazhipaduMalayalam: 'രക്തപുഷ്പാഞ്ജലി / ധാര',
    mantra: 'Om Sri Matre Namah',
    mantraMalayalam: 'ഓം ശ്രീ മാത്രേ നമഃ',
    dailyFocusHint: 'Wise stewardship, calm courage, and guarding privacy.',
  },
  {
    malayalamScript: 'മൂലം',
    nature: 'Rooted & Searching (Tikshna)',
    symbol: 'Tied roots',
    templeDeity: 'Lord Hanuman & Maha Ganapathy',
    suggestedVazhipadu: 'Malar Nivedyam / Ganapathy Homam',
    suggestedVazhipaduMalayalam: 'മലർ നിവേദ്യം / ഗണപതി ഹോമം',
    mantra: 'Om Gam Ganapataye Namah',
    mantraMalayalam: 'ഓം ഗം ഗണപതയേ നമഃ',
    dailyFocusHint: 'Getting to root causes, humility, and inner grounding.',
  },
  {
    malayalamScript: 'പൂരാടം',
    nature: 'Resilient & Invigorating (Ugra)',
    symbol: 'Elephant tusk / Winnow',
    templeDeity: 'Devi Annapoorneshwari & Apas',
    suggestedVazhipadu: 'Pushpanjali / Thrikala Pooja Support',
    suggestedVazhipaduMalayalam: 'പുഷ്പാഞ്ജലി / അന്നദാനം',
    mantra: 'Om Annapoornayai Namah',
    mantraMalayalam: 'ഓം അന്നപൂർണ്ണായൈ നമഃ',
    dailyFocusHint: 'Perseverance, healthy enthusiasm, and clear speech.',
  },
  {
    malayalamScript: 'ഉത്രാടം',
    nature: 'Enduring & Victorious (Dhruva)',
    symbol: 'Elephant tusk',
    templeDeity: 'Vishvedevas & Maha Vishnu',
    suggestedVazhipadu: 'Ksheerabhishekam / Payasam',
    suggestedVazhipaduMalayalam: 'ക്ഷീരാഭിഷേകം / പാൽപായസം',
    mantra: 'Om Namo Bhagavate Vasudevaya',
    mantraMalayalam: 'ഓം നമോ ഭഗവതേ വാസുദേവായ',
    dailyFocusHint: 'Long-term duty, steady triumph, and calm gratitude.',
  },
  {
    malayalamScript: 'തിരുവോണം',
    nature: 'Listening & Sacred (Chara)',
    symbol: 'Three footprints',
    templeDeity: 'Maha Vishnu (Vamana / Padmanabha)',
    suggestedVazhipadu: 'Thiruvonam Sadya / Tulasi Archana',
    suggestedVazhipaduMalayalam: 'തുളസിമാല / ഭാഗ്യസൂക്തം',
    mantra: 'Om Namo Narayanaya',
    mantraMalayalam: 'ഓം നമോ നാരായണായ',
    dailyFocusHint: 'Listening deeply, learning from wisdom, and harmony.',
  },
  {
    malayalamScript: 'അവിട്ടം',
    nature: 'Rhythmic & Prosperous (Chara)',
    symbol: 'Temple drum (Mridangam)',
    templeDeity: 'Lord Shiva & Subrahmanya',
    suggestedVazhipadu: 'Mrityunjaya Pushpanjali / Lamp',
    suggestedVazhipaduMalayalam: 'പുഷ്പാഞ്ജലി / നെയ്‌വിളക്ക്',
    mantra: 'Om Namah Shivaya',
    mantraMalayalam: 'ഓം നമഃ ശിവായ',
    dailyFocusHint: 'Team rhythm, financial prudence, and creative energy.',
  },
  {
    malayalamScript: 'ചതയം',
    nature: 'Healing & Reflective (Chara)',
    symbol: 'Empty circle',
    templeDeity: 'Varuna & Lord Shiva',
    suggestedVazhipadu: 'Jala Dhara / Neeranjanam',
    suggestedVazhipaduMalayalam: 'ജലധാര / നീരാഞ്ജനം',
    mantra: 'Om Shanti Shanti Shanti',
    mantraMalayalam: 'ഓം ശാന്തിഃ ശാന്തിഃ ശാന്തിഃ',
    dailyFocusHint: 'Restorative solitude, honesty, and patient healing.',
  },
  {
    malayalamScript: 'പൂരുരുട്ടാതി',
    nature: 'Insightful & Intense (Ugra)',
    symbol: 'Double-faced sword',
    templeDeity: 'Aja Ekapada & Dakshinamurthy',
    suggestedVazhipadu: 'Dhara / Guru Stotra Archana',
    suggestedVazhipaduMalayalam: 'ധാര / പുഷ്പാഞ്ജലി',
    mantra: 'Om Gurave Namah',
    mantraMalayalam: 'ഓം ഗുരവേ നമഃ',
    dailyFocusHint: 'Thoughtful perspective, spiritual study, and calm restraint.',
  },
  {
    malayalamScript: 'ഉത്രട്ടാതി',
    nature: 'Deep & Compassionate (Dhruva)',
    symbol: 'Twin pillars',
    templeDeity: 'Mahadeva & Dharma Sastha',
    suggestedVazhipadu: 'Neeranjanam / Vilakku Archana',
    suggestedVazhipaduMalayalam: 'നീരാഞ്ജനം / വിളക്ക് അർച്ചന',
    mantra: 'Om Namah Shivaya',
    mantraMalayalam: 'ഓം നമഃ ശിവായ',
    dailyFocusHint: 'Compassion, steady emotional wisdom, and grounded work.',
  },
  {
    malayalamScript: 'രേവതി',
    nature: 'Gentle & Guiding (Mridu)',
    symbol: 'Pair of fish / Drum',
    templeDeity: 'Pushan & Sri Krishna',
    suggestedVazhipadu: 'Venna Nivedyam / Saraswati Archana',
    suggestedVazhipaduMalayalam: 'വെണ്ണ നിവേദ്യം / പുഷ്പാഞ്ജലി',
    mantra: 'Om Namo Bhagavate Vasudevaya',
    mantraMalayalam: 'ഓം നമോ ഭഗവതേ വാസുദേവായ',
    dailyFocusHint: 'Safe journeys, kindness to creatures, and peaceful closure.',
  },
];

export const MALAYALAM_NAKSHATRA_META: ReadonlyArray<NakshatraMeta> = NAKSHATRAMS.map((n, index) => {
  const ruler = VIMSHOTTARI_LORDS[index % 9];
  const style = LORD_LUCKY_STYLE[ruler];
  const seed = STAR_SEEDS[index];
  return {
    index,
    malayalamName: n.malayalam,
    malayalamScript: seed.malayalamScript,
    sanskritName: n.sanskrit,
    ruler,
    deity: n.deity,
    gana: getNakshatramGana(index),
    nature: seed.nature,
    symbol: seed.symbol,
    luckyColor: style.color,
    luckyColorMalayalam: style.colorMl,
    luckyNumber: style.number,
    templeDeity: seed.templeDeity,
    suggestedVazhipadu: seed.suggestedVazhipadu,
    suggestedVazhipaduMalayalam: seed.suggestedVazhipaduMalayalam,
    mantra: seed.mantra,
    mantraMalayalam: seed.mantraMalayalam,
    dailyFocusHint: seed.dailyFocusHint,
  };
});

export interface DailyNakshatraPrediction {
  star: NakshatraMeta;
  primaryRashiIndex: number;
  primaryRashiLabel: string;
  primaryRashiMalayalam: string;
  transitHouse: number;
  tarabala: TarabalaInfo;
  isJanmaStar: boolean;
  isChandrashtama: boolean;
  isWeekdayFriendly: boolean;
  tone: TransitTone;
  overallScore: number; // 1..5
  careerScore: number;
  harmonyScore: number;
  healthScore: number;
  devotionScore: number;
  headline: string;
  malayalamHeadline: string;
  predictionText: string;
  malayalamPrediction: string;
  mindfulTip: string;
  luckyWindowLabel: string;
  cautionWindowLabel: string;
}

function clampScore(v: number): number {
  return Math.max(1, Math.min(5, Math.round(v)));
}

function toneFromScore(overall: number, tarabala: TarabalaInfo, isChandrashtama: boolean): TransitTone {
  if (isChandrashtama || tarabala.index === 2 || tarabala.index === 6) return 'caution';
  if (overall >= 4 && tarabala.tone === 'auspicious') return 'auspicious';
  if (overall <= 2) return 'caution';
  return 'balanced';
}

export function calculateNakshatraHoroscope(
  birthStarIndex: number,
  panchangam: DailyPanchangam,
): DailyNakshatraPrediction {
  const safeIdx = ((Math.floor(birthStarIndex) % 27) + 27) % 27;
  const star = MALAYALAM_NAKSHATRA_META[safeIdx];
  const primaryRashiIndex = getPrimaryRashiForNakshatram(safeIdx);
  const primaryRashi = KERALA_RASHIS[primaryRashiIndex] ?? KERALA_RASHIS[0];
  const transitHouse = getTransitHouse(primaryRashiIndex, panchangam.moonRashiIndex);
  const tarabala = calculateTarabala(safeIdx, panchangam.nakshatram.index);

  const isJanmaStar = safeIdx === panchangam.nakshatram.index;
  const isChandrashtama = transitHouse === 8;
  const isWeekdayFriendly = LORD_LUCKY_STYLE[star.ruler].weekdays.includes(panchangam.vara.english);
  const isShukla = panchangam.tithi.paksha === 'Shukla Paksha';

  // Compute deterministic scores grounded in Tarabala + Gochara house + Vara harmony + Paksha
  const houseBonus =
    transitHouse === 3 || transitHouse === 6 || transitHouse === 10 || transitHouse === 11
      ? 1
      : transitHouse === 4 || transitHouse === 8 || transitHouse === 12
        ? -1
        : 0;
  const taraBonus =
    tarabala.tone === 'auspicious' ? 1 : tarabala.index === 0 ? 0 : -1;
  const varaBonus = isWeekdayFriendly ? 0.5 : 0;
  const pakshaBonus = isShukla ? 0.3 : 0;

  const overallScore = clampScore(3.2 + houseBonus * 0.9 + taraBonus * 1.1 + varaBonus + pakshaBonus);
  const careerScore = clampScore(3.0 + (transitHouse === 10 || transitHouse === 11 || transitHouse === 6 ? 1.5 : houseBonus * 0.8) + taraBonus * 0.8 + varaBonus);
  const harmonyScore = clampScore(3.2 + (transitHouse === 7 || transitHouse === 11 || transitHouse === 5 ? 1.2 : houseBonus * 0.6) + (tarabala.index === 7 || tarabala.index === 8 || tarabala.index === 3 ? 1 : taraBonus * 0.6));
  const healthScore = clampScore(3.2 + (isJanmaStar || isChandrashtama ? -1 : 0.4) + taraBonus * 0.7 + (tarabala.index === 3 ? 0.8 : 0));
  const devotionScore = clampScore(4 + (isJanmaStar || isChandrashtama || transitHouse === 9 || transitHouse === 12 ? 1 : 0));

  const tone = toneFromScore(overallScore, tarabala, isChandrashtama);

  let headline: string;
  let malayalamHeadline: string;
  let predictionText: string;
  let malayalamPrediction: string;
  let mindfulTip: string;

  if (isJanmaStar) {
    headline = 'Janma Nakshatram (Pirannal) — Sacred Renewal & Grace';
    malayalamHeadline = 'ഇന്ന് ജന്മനക്ഷത്രം (പിറന്നാൾ) — പ്രാർത്ഥനയ്ക്കും അനുഗ്രഹത്തിനും ഉത്തമം';
    predictionText = `Today’s Moon aligns directly with your birth star ${star.malayalamName} (${star.sanskritName}). In Kerala tradition, a Janma Nakshatram day magnifies inner sensitivity and spiritual grace—ideal for temple archana, lighting a morning brass lamp, and focusing on ${star.dailyFocusHint.toLowerCase()}`;
    malayalamPrediction = `ചന്ദ്രൻ ഇന്ന് നിങ്ങളുടെ ജന്മനക്ഷത്രമായ ${star.malayalamScript}യിൽ സഞ്ചരിക്കുന്നു. ${star.suggestedVazhipaduMalayalam} പോലുള്ള പ്രാർത്ഥനകൾക്കും ശാന്തമായ തുടക്കങ്ങൾക്കും ഏറ്റവും അനുയോജ്യമായ ദിനം.`;
    mindfulTip = 'Pace demanding schedules gently, eat simple sattvic food, and offer gratitude at your shrine.';
  } else if (isChandrashtama) {
    headline = `Chandrashtama Transit — ${tarabala.name} Calls for Calm`;
    malayalamHeadline = `ചന്ദ്രാഷ്ടമം · ${tarabala.malayalam} — ശാന്തതയും സംയമനവും പാലിക്കുക`;
    predictionText = `With the Moon passing through the 8th house from ${primaryRashi.malayalamName} and ${tarabala.name} active, ${star.malayalamName} natives benefit most from steady patience. Keep major commitments light today and lean into ${star.mantra}.`;
    malayalamPrediction = `${primaryRashi.malayalamScript} രാശിയിൽ നിന്ന് എട്ടാം ഭാവത്തിൽ ചന്ദ്രനും ${tarabala.malayalam}യും ചേരുന്നതിനാൽ വലിയ തീരുമാനങ്ങൾ മാറ്റിവച്ച് പ്രാർത്ഥനയും ധ്യാനവും ശീലിക്കുക.`;
    mindfulTip = 'Avoid rushing agreements or heated conversations; double-check travel and paperwork during Rahu Kalam.';
  } else if (tone === 'auspicious') {
    headline = `${tarabala.name} Strength — Favourable Progress`;
    malayalamHeadline = `${tarabala.malayalam} ബലം — കാര്യവിജയവും സന്തോഷവും`;
    predictionText = `${tarabala.name} aligns harmoniously with today’s ${panchangam.nakshatram.malayalam} star and House ${transitHouse} Moon transit. ${star.malayalamName} natives can move confidently toward ${star.dailyFocusHint.toLowerCase()}${isWeekdayFriendly ? ` ${panchangam.vara.english}’s planetary ruler further supports ${star.ruler}.` : ''}`;
    malayalamPrediction = `${tarabala.malayalam}യുടെ അനുകൂലതയും ${primaryRashi.malayalamScript} രാശിയ്ക്ക് ${transitHouse}-ാം ഭാവത്തിലുള്ള ചന്ദ്രസഞ്ചാരവും ${star.malayalamScript} നക്ഷത്രക്കാർക്ക് ഉത്സാഹവും നേട്ടങ്ങളും നൽകും.`;
    mindfulTip = `Schedule important conversations or new steps inside Abhijit Muhurtam (${panchangam.abhijitMuhurtam.startLabel} – ${panchangam.abhijitMuhurtam.endLabel}).`;
  } else if (tone === 'caution') {
    headline = `${tarabala.name} — Measured Steps & Devotional Focus`;
    malayalamHeadline = `${tarabala.malayalam} — ശ്രദ്ധയും ക്ഷമയും അനിവാര്യം`;
    predictionText = `${tarabala.name} advises steady care for ${star.malayalamName} (${star.sanskritName}) today. Stick to familiar priorities, honour quiet routines, and seek balance through ${star.suggestedVazhipadu} or silent mantra chanting.`;
    malayalamPrediction = `${tarabala.malayalam} ദിനമായതിനാൽ ${star.malayalamScript} നക്ഷത്രക്കാർ തിരക്കുകൂട്ടിയുള്ള തീരുമാനങ്ങൾ ഒഴിവാക്കുക. ദൈവസ്മരണയും കൃത്യനിഷ്ഠയും സമാധാനം നൽകും.`;
    mindfulTip = `Keep finances conservative and pause before reacting during Rahu Kalam (${panchangam.rahuKalam.startLabel} – ${panchangam.rahuKalam.endLabel}).`;
  } else {
    headline = `${tarabala.name} — Steady Balance & Thoughtful Work`;
    malayalamHeadline = `${tarabala.malayalam} — സമതുലിതമായ ദിനം`;
    predictionText = `Today brings a calm, workable blend of ${tarabala.name} and House ${transitHouse} lunar energy for ${star.malayalamName} natives. Focus steadily on ${star.dailyFocusHint.toLowerCase()} and finish lingering tasks peacefully.`;
    malayalamPrediction = `${star.malayalamScript} നക്ഷത്രക്കാർക്ക് ഇന്ന് ${tarabala.malayalam}യുടെ സമതുലിത ഫലമാണ്. മുടങ്ങിക്കിടന്ന ജോലികൾ പൂർത്തിയാക്കാനും കുടുംബത്തോടൊപ്പം സമയം ചെലവഴിക്കാനും നല്ല ദിനം.`;
    mindfulTip = isWeekdayFriendly
      ? `${panchangam.vara.english} resonates well with your star lord ${star.ruler}; trust steady effort.`
      : 'Pair practical planning with a few quiet minutes of evening Deeparadhana.';
  }

  return {
    star,
    primaryRashiIndex,
    primaryRashiLabel: primaryRashi.malayalamName,
    primaryRashiMalayalam: primaryRashi.malayalamScript,
    transitHouse,
    tarabala,
    isJanmaStar,
    isChandrashtama,
    isWeekdayFriendly,
    tone,
    overallScore,
    careerScore,
    harmonyScore,
    healthScore,
    devotionScore,
    headline,
    malayalamHeadline,
    predictionText,
    malayalamPrediction,
    mindfulTip,
    luckyWindowLabel: `${panchangam.abhijitMuhurtam.startLabel} – ${panchangam.abhijitMuhurtam.endLabel}`,
    cautionWindowLabel: `${panchangam.rahuKalam.startLabel} – ${panchangam.rahuKalam.endLabel}`,
  };
}

export function calculateAllNakshatraHoroscopes(
  panchangam: DailyPanchangam,
): DailyNakshatraPrediction[] {
  return MALAYALAM_NAKSHATRA_META.map((s) => calculateNakshatraHoroscope(s.index, panchangam));
}
