// Traditional Kerala Jyotisha daily Rashi Phalam & Tarabala engine.
// Derives every sign's daily guidance directly from the live Lahiri sidereal
// Moon transit (Chandra Gochara), Sun Rashi, Vara, and Paksha in DailyPanchangam.

import { NAKSHATRAMS, type DailyPanchangam } from './panchangamLogic';

export interface RashiMeta {
  index: number; // 0 = Medam .. 11 = Meenam
  id: string;
  symbol: string;
  malayalamName: string;
  malayalamScript: string;
  sanskritName: string;
  englishName: string;
  lord: string;
  element: 'Fire' | 'Earth' | 'Air' | 'Water';
  color: string;
  colorMalayalam: string;
  direction: string;
  remedyDeity: string;
  defaultChant: string;
  defaultChantMalayalam: string;
  luckyNumbers: readonly [number, number];
}

export const KERALA_RASHIS: ReadonlyArray<RashiMeta> = [
  {
    index: 0,
    id: 'medam',
    symbol: '♈',
    malayalamName: 'Medam',
    malayalamScript: 'മേടം',
    sanskritName: 'Mesha',
    englishName: 'Aries',
    lord: 'Kuja (Mars)',
    element: 'Fire',
    color: 'Saffron Red',
    colorMalayalam: 'ചുവപ്പ് / കുങ്കുമം',
    direction: 'East',
    remedyDeity: 'Lord Subrahmanya & Bhagavathi',
    defaultChant: 'Om Saravanabhavaya Namah',
    defaultChantMalayalam: 'ഓം ശരവണഭവായ നമഃ',
    luckyNumbers: [1, 9],
  },
  {
    index: 1,
    id: 'edavam',
    symbol: '♉',
    malayalamName: 'Edavam',
    malayalamScript: 'ഇടവം',
    sanskritName: 'Vrishabha',
    englishName: 'Taurus',
    lord: 'Shukra (Venus)',
    element: 'Earth',
    color: 'Ivory White',
    colorMalayalam: 'വെള്ള / ചന്ദനം',
    direction: 'South-East',
    remedyDeity: 'Mahalakshmi & Devi Bhagavathi',
    defaultChant: 'Om Sri Mahalakshmyai Namah',
    defaultChantMalayalam: 'ഓം ശ്രീ മഹാലക്ഷ്മ്യൈ നമഃ',
    luckyNumbers: [2, 6],
  },
  {
    index: 2,
    id: 'mithunam',
    symbol: '♊',
    malayalamName: 'Mithunam',
    malayalamScript: 'മിഥുനം',
    sanskritName: 'Mithuna',
    englishName: 'Gemini',
    lord: 'Budha (Mercury)',
    element: 'Air',
    color: 'Emerald Green',
    colorMalayalam: 'പച്ച',
    direction: 'North',
    remedyDeity: 'Maha Vishnu / Sri Krishna',
    defaultChant: 'Om Namo Bhagavate Vasudevaya',
    defaultChantMalayalam: 'ഓം നമോ ഭഗവതേ വാസുദേവായ',
    luckyNumbers: [5, 3],
  },
  {
    index: 3,
    id: 'karkidakam',
    symbol: '♋',
    malayalamName: 'Karkidakam',
    malayalamScript: 'കർക്കിടകം',
    sanskritName: 'Karka',
    englishName: 'Cancer',
    lord: 'Chandra (Moon)',
    element: 'Water',
    color: 'Pearl White',
    colorMalayalam: 'മുത്ത് വെള്ള',
    direction: 'North-West',
    remedyDeity: 'Rajarajeshwari & Shiva',
    defaultChant: 'Om Namah Shivaya',
    defaultChantMalayalam: 'ഓം നമഃ ശിവായ',
    luckyNumbers: [2, 7],
  },
  {
    index: 4,
    id: 'chingam',
    symbol: '♌',
    malayalamName: 'Chingam',
    malayalamScript: 'ചിങ്ങം',
    sanskritName: 'Simha',
    englishName: 'Leo',
    lord: 'Surya (Sun)',
    element: 'Fire',
    color: 'Golden Amber',
    colorMalayalam: 'സ്വർണ്ണ മഞ്ഞ',
    direction: 'East',
    remedyDeity: 'Surya Narayana & Shiva',
    defaultChant: 'Om Suryaya Namah',
    defaultChantMalayalam: 'ഓം സൂര്യായ നമഃ',
    luckyNumbers: [1, 4],
  },
  {
    index: 5,
    id: 'kanni',
    symbol: '♍',
    malayalamName: 'Kanni',
    malayalamScript: 'കന്നി',
    sanskritName: 'Kanya',
    englishName: 'Virgo',
    lord: 'Budha (Mercury)',
    element: 'Earth',
    color: 'Leaf Green',
    colorMalayalam: 'ഇളം പച്ച',
    direction: 'South',
    remedyDeity: 'Sri Krishna & Saraswati',
    defaultChant: 'Om Namo Narayanaya',
    defaultChantMalayalam: 'ഓം നമോ നാരായണായ',
    luckyNumbers: [5, 6],
  },
  {
    index: 6,
    id: 'thulam',
    symbol: '♎',
    malayalamName: 'Thulam',
    malayalamScript: 'തുലാം',
    sanskritName: 'Tula',
    englishName: 'Libra',
    lord: 'Shukra (Venus)',
    element: 'Air',
    color: 'Soft Cream',
    colorMalayalam: 'തൂവെള്ള / ക്രീം',
    direction: 'West',
    remedyDeity: 'Annapoorneswari & Devi',
    defaultChant: 'Amme Bhagavathi Saranam',
    defaultChantMalayalam: 'അമ്മേ ഭഗവതി ശരണം',
    luckyNumbers: [6, 9],
  },
  {
    index: 7,
    id: 'vrischikam',
    symbol: '♏',
    malayalamName: 'Vrischikam',
    malayalamScript: 'വൃശ്ചികം',
    sanskritName: 'Vrishchika',
    englishName: 'Scorpio',
    lord: 'Kuja (Mars)',
    element: 'Water',
    color: 'Deep Crimson',
    colorMalayalam: 'ചെന്താമര ചുവപ്പ്',
    direction: 'North',
    remedyDeity: 'Bhadrakali & Subrahmanya',
    defaultChant: 'Om Dum Durgayai Namah',
    defaultChantMalayalam: 'ഓം ദും ദുർഗ്ഗായൈ നമഃ',
    luckyNumbers: [9, 3],
  },
  {
    index: 8,
    id: 'dhanu',
    symbol: '♐',
    malayalamName: 'Dhanu',
    malayalamScript: 'ധനു',
    sanskritName: 'Dhanu',
    englishName: 'Sagittarius',
    lord: 'Brihaspati (Jupiter)',
    element: 'Fire',
    color: 'Turmeric Yellow',
    colorMalayalam: 'മഞ്ഞൾ മഞ്ഞ',
    direction: 'North-East',
    remedyDeity: 'Guruvayurappan & Dakshinamurthy',
    defaultChant: 'Om Gurave Namah',
    defaultChantMalayalam: 'ഓം ഗുരവേ നമഃ',
    luckyNumbers: [3, 9],
  },
  {
    index: 9,
    id: 'makaram',
    symbol: '♑',
    malayalamName: 'Makaram',
    malayalamScript: 'മകരം',
    sanskritName: 'Makara',
    englishName: 'Capricorn',
    lord: 'Shani (Saturn)',
    element: 'Earth',
    color: 'Indigo / Navy',
    colorMalayalam: 'കടും നീല',
    direction: 'West',
    remedyDeity: 'Swamy Ayyappa & Dharma Sastha',
    defaultChant: 'Swamiye Saranam Ayyappa',
    defaultChantMalayalam: 'സ്വാമിയേ ശരണം അയ്യപ്പാ',
    luckyNumbers: [8, 4],
  },
  {
    index: 10,
    id: 'kumbham',
    symbol: '♒',
    malayalamName: 'Kumbham',
    malayalamScript: 'കുംഭം',
    sanskritName: 'Kumbha',
    englishName: 'Aquarius',
    lord: 'Shani (Saturn)',
    element: 'Air',
    color: 'Royal Blue',
    colorMalayalam: 'നീല',
    direction: 'West',
    remedyDeity: 'Sree Dharma Sastha & Shiva',
    defaultChant: 'Om Sri Dharma Sasthre Namah',
    defaultChantMalayalam: 'ഓം ശ്രീ ധർമ്മശാസ്ത്രേ നമഃ',
    luckyNumbers: [8, 6],
  },
  {
    index: 11,
    id: 'meenam',
    symbol: '♓',
    malayalamName: 'Meenam',
    malayalamScript: 'മീനം',
    sanskritName: 'Meena',
    englishName: 'Pisces',
    lord: 'Brihaspati (Jupiter)',
    element: 'Water',
    color: 'Sandal Gold',
    colorMalayalam: 'ചന്ദന മഞ്ഞ',
    direction: 'North-East',
    remedyDeity: 'Maha Vishnu & Maha Ganapathy',
    defaultChant: 'Om Gam Ganapataye Namah',
    defaultChantMalayalam: 'ഓം ഗം ഗണപതയേ നമഃ',
    luckyNumbers: [3, 7],
  },
];

export type TransitTone = 'auspicious' | 'balanced' | 'caution';

export interface TransitHouseRule {
  house: number;
  sanskritLabel: string;
  malayalamLabel: string;
  tone: TransitTone;
  overallScore: number; // 1..5
  careerScore: number;
  harmonyScore: number;
  healthScore: number;
  devotionScore: number;
  headline: string;
  malayalamSummary: string;
  guidance: string;
  remedyNote: string;
}

const TRANSIT_RULES: Record<number, TransitHouseRule> = {
  1: {
    house: 1,
    sanskritLabel: 'Janma Chandra',
    malayalamLabel: 'ജന്മരാശിയിൽ ചന്ദ്രൻ',
    tone: 'balanced',
    overallScore: 4,
    careerScore: 4,
    harmonyScore: 4,
    healthScore: 3,
    devotionScore: 5,
    headline: 'Fresh clarity & self-renewal',
    malayalamSummary: 'മനസ്സിന് പുതിയ ഉന്മേഷവും വ്യക്തതയും ലഭിക്കുന്ന ദിനം. ധ്യാനത്തിനും പ്രാർത്ഥനയ്ക്കും അനുയോജ്യം.',
    guidance:
      'The Moon illuminates your own Rashi today, sharpening intuition and presence. Begin personal tasks steadily and honour a calm morning lamp ritual.',
    remedyNote: 'Light a brass oil lamp at dawn and offer simple floral archana.',
  },
  2: {
    house: 2,
    sanskritLabel: 'Dhana Bhava',
    malayalamLabel: 'രണ്ടാം ഭാവത്തിൽ ചന്ദ്രൻ',
    tone: 'balanced',
    overallScore: 3,
    careerScore: 3,
    harmonyScore: 3,
    healthScore: 4,
    devotionScore: 4,
    headline: 'Measured speech & household care',
    malayalamSummary: 'സംസാരത്തിൽ സംയമനം പാലിക്കുക. കുടുംബകാര്യങ്ങളിലും ധനവിഷയങ്ങളിലും ശ്രദ്ധ വേണം.',
    guidance:
      'Focus on family stability and clear financial choices. Gentle words dissolve lingering misunderstandings quickly.',
    remedyNote: 'Share sattvic food or support Annadanam to strengthen domestic harmony.',
  },
  3: {
    house: 3,
    sanskritLabel: 'Sahaja / Parakrama',
    malayalamLabel: 'മൂന്നാം ഭാവത്തിൽ ചന്ദ്രൻ',
    tone: 'auspicious',
    overallScore: 5,
    careerScore: 5,
    harmonyScore: 4,
    healthScore: 5,
    devotionScore: 4,
    headline: 'Courage, momentum & good news',
    malayalamSummary: 'പരിശ്രമങ്ങൾക്ക് വിജയം, സഹോദരങ്ങളുമായും സുഹൃത്തുക്കളുമായും നല്ല സഹകരണം.',
    guidance:
      'A classic Upachaya Moon transit brings energy for pending work, short journeys, and creative conversations. Act with confident humility.',
    remedyNote: 'Offer gratitude to elders and chant your Ishta Devata mantra 21 times.',
  },
  4: {
    house: 4,
    sanskritLabel: 'Sukha Bhava',
    malayalamLabel: 'നാലാം ഭാവത്തിൽ ചന്ദ്രൻ',
    tone: 'caution',
    overallScore: 2,
    careerScore: 3,
    harmonyScore: 2,
    healthScore: 3,
    devotionScore: 4,
    headline: 'Tend to inner calm & home peace',
    malayalamSummary: 'മനസ്സിന് അല്പം അസ്വസ്ഥത തോന്നാം; വീട്ടുകാര്യങ്ങളിൽ സമാധാനം പാലിക്കുക.',
    guidance:
      'Avoid rushing decisions around property, travel, or emotional disagreements. Quiet evening prayer restores balance swiftly.',
    remedyNote: 'Listen to sacred evening chants or spend ten quiet minutes at the home lamp.',
  },
  5: {
    house: 5,
    sanskritLabel: 'Putra / Buddhi Bhava',
    malayalamLabel: 'അഞ്ചാം ഭാവത്തിൽ ചന്ദ്രൻ',
    tone: 'balanced',
    overallScore: 4,
    careerScore: 4,
    harmonyScore: 4,
    healthScore: 4,
    devotionScore: 5,
    headline: 'Wisdom, learning & devotion',
    malayalamSummary: 'പഠനത്തിനും സർഗ്ഗാത്മക പ്രവർത്തനങ്ങൾക്കും അനുഗ്രഹീതമായ ദിനം.',
    guidance:
      'Favourable for study, mentoring children, devotional reading, and thoughtful planning. Keep expectations grounded in steady effort.',
    remedyNote: 'Read a few lines of a stotra or teach something good to someone younger.',
  },
  6: {
    house: 6,
    sanskritLabel: 'Shatru / Roga Jayam',
    malayalamLabel: 'ആറാം ഭാവത്തിൽ ചന്ദ്രൻ',
    tone: 'auspicious',
    overallScore: 4,
    careerScore: 5,
    harmonyScore: 3,
    healthScore: 4,
    devotionScore: 4,
    headline: 'Overcoming hurdles & disciplined wins',
    malayalamSummary: 'തടസ്സങ്ങൾ നീങ്ങും; ദൈനംദിന ഉത്തരവാദിത്തങ്ങൾ ഭംഗിയായി പൂർത്തിയാക്കാം.',
    guidance:
      'Practical grit serves you well today. Resolve overdue chores, clarify workplace duties, and maintain light, sattvic meals.',
    remedyNote: 'Recite a protective kavacham or dedicate honest service to someone in need.',
  },
  7: {
    house: 7,
    sanskritLabel: 'Kalatra Bhava',
    malayalamLabel: 'ഏഴാം ഭാവത്തിൽ ചന്ദ്രൻ',
    tone: 'auspicious',
    overallScore: 4,
    careerScore: 4,
    harmonyScore: 5,
    healthScore: 4,
    devotionScore: 4,
    headline: 'Partnership, grace & cooperation',
    malayalamSummary: 'പങ്കാളിത്ത കാര്യങ്ങളിലും കുടുംബബന്ധങ്ങളിലും സന്തോഷവും സൗഹൃദവും.',
    guidance:
      'Mutual respect opens doors in both personal and professional collaborations. Listen carefully and meet others halfway.',
    remedyNote: 'Light two wicks together at Sandhya Deeparadhana for household warmth.',
  },
  8: {
    house: 8,
    sanskritLabel: 'Chandrashtama',
    malayalamLabel: 'ചന്ദ്രാഷ്ടമം (എട്ടാം ഭാവം)',
    tone: 'caution',
    overallScore: 2,
    careerScore: 2,
    harmonyScore: 2,
    healthScore: 2,
    devotionScore: 5,
    headline: 'Chandrashtama — tread gently & reflect',
    malayalamSummary: 'ചന്ദ്രാഷ്ടമ ദിനമായതിനാൽ പുതിയ സംരംഭങ്ങൾ മാറ്റിവയ്ക്കുക. ശാന്തതയും പ്രാർത്ഥനയും അഭികാമ്യം.',
    guidance:
      'Traditional Kerala astrology advises calm restraint on Chandrashtama days. Postpone major agreements, guard your temper, and lean into steady prayer.',
    remedyNote: 'Observe quiet remembrance, avoid arguments, and chant 108 times with devotion.',
  },
  9: {
    house: 9,
    sanskritLabel: 'Bhagya Bhava',
    malayalamLabel: 'ഒമ്പതാം ഭാവത്തിൽ ചന്ദ്രൻ',
    tone: 'balanced',
    overallScore: 4,
    careerScore: 4,
    harmonyScore: 4,
    healthScore: 4,
    devotionScore: 5,
    headline: 'Grace, dharma & fortunate guidance',
    malayalamSummary: 'ഗുരുജനങ്ങളുടെ അനുഗ്രഹവും ആത്മീയ ഉണർവും ലഭിക്കുന്ന ശുഭദിനം.',
    guidance:
      'A wonderful day for temple visits, seeking counsel from elders, long-range planning, and charitable acts rooted in gratitude.',
    remedyNote: 'Perform a simple Sankalpam or offer flowers at a shrine or home altar.',
  },
  10: {
    house: 10,
    sanskritLabel: 'Karma Bhava',
    malayalamLabel: 'പത്താം ഭാവത്തിൽ ചന്ദ്രൻ',
    tone: 'auspicious',
    overallScore: 5,
    careerScore: 5,
    harmonyScore: 4,
    healthScore: 4,
    devotionScore: 4,
    headline: 'Recognition & purposeful action',
    malayalamSummary: 'തൊഴിൽ രംഗത്ത് അംഗീകാരവും പുതിയ അവസരങ്ങളും പ്രതീക്ഷിക്കാം.',
    guidance:
      'Leadership and conscientious work stand out naturally. Dedicate your finest effort without attachment to hurried praise.',
    remedyNote: 'Begin work remembering your elders and keep your desk orderly and clean.',
  },
  11: {
    house: 11,
    sanskritLabel: 'Labha Bhava',
    malayalamLabel: 'പതിനൊന്നാം ഭാവത്തിൽ ചന്ദ്രൻ',
    tone: 'auspicious',
    overallScore: 5,
    careerScore: 5,
    harmonyScore: 5,
    healthScore: 4,
    devotionScore: 5,
    headline: 'Abundance, gains & fellowship',
    malayalamSummary: 'ലാഭവും ആഗ്രഹസാക്ഷാത്കാരവും സുഹൃത്തുക്കളുടെ സഹായവും ഉണ്ടാകുന്ന ഉത്തമ ദിനം.',
    guidance:
      'One of the brightest lunar transits of the month—ideal for community seva, fulfilling promises, and welcoming joyful news.',
    remedyNote: 'Give thanks openly and share a small offering or sweet prasadam with others.',
  },
  12: {
    house: 12,
    sanskritLabel: 'Vyaya Bhava',
    malayalamLabel: 'പന്ത്രണ്ടാം ഭാവത്തിൽ ചന്ദ്രൻ',
    tone: 'caution',
    overallScore: 2,
    careerScore: 2,
    harmonyScore: 3,
    healthScore: 3,
    devotionScore: 5,
    headline: 'Rest, release & mindful spending',
    malayalamSummary: 'അനാവശ്യ ചെലവുകൾ ഒഴിവാക്കുക. വിശ്രമത്തിനും ആത്മീയ ചിന്തയ്ക്കും സമയം കണ്ടെത്തുക.',
    guidance:
      'Keep expenses modest, conclude lingering tasks gently, and gift yourself deeper rest. Solitude and prayer bring quiet renewal.',
    remedyNote: 'Turn off late-night distractions and close the day with a calm prayer.',
  },
};

export interface TarabalaInfo {
  index: number; // 0..8
  name: string;
  malayalam: string;
  tone: TransitTone;
  meaning: string;
}

const TARABALA_TABLE: ReadonlyArray<TarabalaInfo> = [
  { index: 0, name: 'Janma Tara', malayalam: 'ജന്മതാര', tone: 'caution', meaning: 'Heightened sensitivity; prioritise calm health and patience.' },
  { index: 1, name: 'Sampat Tara', malayalam: 'സമ്പത്താര', tone: 'auspicious', meaning: 'Favourable for prosperity, goodwill, and fruitful efforts.' },
  { index: 2, name: 'Vipat Tara', malayalam: 'വിപത്താര', tone: 'caution', meaning: 'Avoid needless risks or haste; proceed thoughtfully.' },
  { index: 3, name: 'Kshema Tara', malayalam: 'ക്ഷേമതാര', tone: 'auspicious', meaning: 'Supports peace, well-being, and steady domestic comfort.' },
  { index: 4, name: 'Pratyak Tara', malayalam: 'പ്രത്യക് താര', tone: 'caution', meaning: 'Double-check details and stay composed amidst minor delays.' },
  { index: 5, name: 'Sadhaka Tara', malayalam: 'സാധകതാര', tone: 'auspicious', meaning: 'Excellent star strength for completing meaningful goals.' },
  { index: 6, name: 'Naidhana Tara', malayalam: 'വധതാര / നൈധന', tone: 'caution', meaning: 'Restrain big initiatives today; focus on routine & prayer.' },
  { index: 7, name: 'Mitra Tara', malayalam: 'മിത്രതാര', tone: 'auspicious', meaning: 'Warm support from friends, family, and trusted allies.' },
  { index: 8, name: 'Parama Mitra Tara', malayalam: 'പരമമിത്രതാര', tone: 'auspicious', meaning: 'Deeply auspicious star alignment for blessings and harmony.' },
];

export function calculateTarabala(
  birthNakshatramIndex: number,
  todayNakshatramIndex: number
): TarabalaInfo {
  const safeBirth = ((Math.floor(birthNakshatramIndex) % 27) + 27) % 27;
  const safeToday = ((Math.floor(todayNakshatramIndex) % 27) + 27) % 27;
  const diff = (safeToday - safeBirth + 27) % 27;
  return TARABALA_TABLE[diff % 9];
}

export interface DailyRashiPrediction {
  rashi: RashiMeta;
  transitHouse: number;
  rule: TransitHouseRule;
  isChandrashtama: boolean;
  isMoonInOwnSign: boolean;
  pakshaNote: string;
  luckyWindowLabel: string;
  cautionWindowLabel: string;
}

export function getTransitHouse(natalRashiIndex: number, moonRashiIndex: number): number {
  const safeNatal = ((Math.floor(natalRashiIndex) % 12) + 12) % 12;
  const safeMoon = ((Math.floor(moonRashiIndex) % 12) + 12) % 12;
  return ((safeMoon - safeNatal + 12) % 12) + 1;
}

export function calculateAllRashiPredictions(
  panchangam: DailyPanchangam
): DailyRashiPrediction[] {
  const isShukla = panchangam.tithi.paksha === 'Shukla Paksha';
  const pakshaNote = isShukla
    ? `Shukla Paksha (${panchangam.tithi.name}) favours constructive growth and auspicious starts.`
    : `Krishna Paksha (${panchangam.tithi.name}) supports completion, reflection, and inward grace.`;

  return KERALA_RASHIS.map((rashi) => {
    const transitHouse = getTransitHouse(rashi.index, panchangam.moonRashiIndex);
    const rule = TRANSIT_RULES[transitHouse] ?? TRANSIT_RULES[1];
    return {
      rashi,
      transitHouse,
      rule,
      isChandrashtama: transitHouse === 8,
      isMoonInOwnSign: transitHouse === 1,
      pakshaNote,
      luckyWindowLabel: `${panchangam.abhijitMuhurtam.startLabel} – ${panchangam.abhijitMuhurtam.endLabel}`,
      cautionWindowLabel: `${panchangam.rahuKalam.startLabel} – ${panchangam.rahuKalam.endLabel}`,
    };
  });
}

export function getPrimaryRashiForNakshatram(nakshatramIndex: number): number {
  // Approximate primary moon sign index (each Rashi covers 2.25 nakshatrams)
  const safeIdx = ((Math.floor(nakshatramIndex) % 27) + 27) % 27;
  return Math.floor((safeIdx * 4 + 1) / 9) % 12;
}

export function getNakshatramOptionLabel(index: number, showMalayalam: boolean): string {
  const item = NAKSHATRAMS[index];
  if (!item) return '';
  return showMalayalam ? `${item.malayalam} (${item.sanskrit})` : `${item.sanskrit} / ${item.malayalam}`;
}
