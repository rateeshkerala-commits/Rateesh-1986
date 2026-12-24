// Classical Kerala Rashi & Nakshatra compatibility (Porutham) engine
// for devotees planning joint temple vazhipadus, archana, and family sevas.

import { NAKSHATRAMS } from './panchangamLogic';
import { KERALA_RASHIS } from './rashiPhalamLogic';

export type GanaType = 'Deva' | 'Manushya' | 'Rakshasa';
export type RajjuGroup = 'Pada' | 'Kati' | 'Nabhi' | 'Kanta' | 'Siro';
export type PoruthamStatus = 'uttama' | 'madhyama' | 'pariharam';

export interface PoruthamCheckItem {
  id: string;
  name: string;
  malayalam: string;
  status: PoruthamStatus;
  score: number; // 0..2 (2 = Uttama, 1 = Madhyama, 0 = Pariharam/Caution)
  summary: string;
}

export interface JointVazhipaduSuggestion {
  name: string;
  malayalam: string;
  reason: string;
}

export interface CompatibilityReport {
  personA: { name: string; rashiIndex: number; nakshatramIndex: number };
  personB: { name: string; rashiIndex: number; nakshatramIndex: number };
  starDistance: number; // 1..27 (inclusive count from A to B)
  rashiDistance: number; // 1..12 (inclusive count from A to B)
  ganaA: GanaType;
  ganaB: GanaType;
  rajjuA: RajjuGroup;
  rajjuB: RajjuGroup;
  checks: PoruthamCheckItem[];
  totalPoints: number;
  maxPoints: number;
  percent: number;
  verdictLabel: string;
  verdictMalayalam: string;
  verdictTone: 'auspicious' | 'balanced' | 'caution';
  verdictSummary: string;
  suggestedVazhipadus: JointVazhipaduSuggestion[];
}

// Traditional Gana classification for the 27 Nakshatrams (0 = Ashwini .. 26 = Revati)
const NAKSHATRAM_GANA: ReadonlyArray<GanaType> = [
  'Deva',     // 0 Ashwini
  'Manushya', // 1 Bharani
  'Rakshasa', // 2 Krittika
  'Manushya', // 3 Rohini
  'Deva',     // 4 Mrigashirsha
  'Manushya', // 5 Ardra
  'Deva',     // 6 Punarvasu
  'Deva',     // 7 Pushya
  'Rakshasa', // 8 Ashlesha
  'Rakshasa', // 9 Magha
  'Manushya', // 10 Purva Phalguni
  'Manushya', // 11 Uttara Phalguni
  'Deva',     // 12 Hasta
  'Rakshasa', // 13 Chitra
  'Deva',     // 14 Swati
  'Rakshasa', // 15 Vishakha
  'Deva',     // 16 Anuradha
  'Rakshasa', // 17 Jyeshtha
  'Rakshasa', // 18 Mula
  'Manushya', // 19 Purva Ashadha
  'Manushya', // 20 Uttara Ashadha
  'Deva',     // 21 Shravana
  'Rakshasa', // 22 Dhanishta
  'Rakshasa', // 23 Shatabhisha
  'Manushya', // 24 Purva Bhadrapada
  'Manushya', // 25 Uttara Bhadrapada
  'Deva',     // 26 Revati
];

// Classical Rajju groups (cycle: Pada, Kati, Nabhi, Kanta, Siro ascending & descending)
const NAKSHATRAM_RAJJU: ReadonlyArray<RajjuGroup> = [
  'Pada', 'Kati', 'Nabhi', 'Kanta', 'Siro',
  'Kanta', 'Nabhi', 'Kati', 'Pada',
  'Pada', 'Kati', 'Nabhi', 'Kanta', 'Siro',
  'Kanta', 'Nabhi', 'Kati', 'Pada',
  'Pada', 'Kati', 'Nabhi', 'Kanta', 'Siro',
  'Kanta', 'Nabhi', 'Kati', 'Pada',
];

type PlanetLord = 'Sun' | 'Moon' | 'Mars' | 'Mercury' | 'Jupiter' | 'Venus' | 'Saturn';

const RASHI_PLANET: ReadonlyArray<PlanetLord> = [
  'Mars',    // 0 Medam
  'Venus',   // 1 Edavam
  'Mercury', // 2 Mithunam
  'Moon',    // 3 Karkidakam
  'Sun',     // 4 Chingam
  'Mercury', // 5 Kanni
  'Venus',   // 6 Thulam
  'Mars',    // 7 Vrischikam
  'Jupiter', // 8 Dhanu
  'Saturn',  // 9 Makaram
  'Saturn',  // 10 Kumbham
  'Jupiter', // 11 Meenam
];

// Classical Naisargika Maitri (natural planetary friendships)
const PLANET_FRIENDS: Record<PlanetLord, ReadonlyArray<PlanetLord>> = {
  Sun: ['Moon', 'Mars', 'Jupiter'],
  Moon: ['Sun', 'Mercury'],
  Mars: ['Sun', 'Moon', 'Jupiter'],
  Mercury: ['Sun', 'Venus'],
  Jupiter: ['Sun', 'Moon', 'Mars'],
  Venus: ['Mercury', 'Saturn'],
  Saturn: ['Mercury', 'Venus'],
};

const PLANET_ENEMIES: Record<PlanetLord, ReadonlyArray<PlanetLord>> = {
  Sun: ['Venus', 'Saturn'],
  Moon: [],
  Mars: ['Mercury'],
  Mercury: ['Moon'],
  Jupiter: ['Mercury', 'Venus'],
  Venus: ['Sun', 'Moon'],
  Saturn: ['Sun', 'Moon', 'Mars'],
};

// Traditional Vasya pairings between Rashi indices (0..11)
const VASYA_MAP: Record<number, ReadonlyArray<number>> = {
  0: [4, 7],
  1: [3, 6],
  2: [5],
  3: [7, 8],
  4: [6],
  5: [2, 11],
  6: [9, 5],
  7: [3],
  8: [11],
  9: [0, 10],
  10: [0],
  11: [9],
};

const MAHENDRA_DISTANCES = new Set([4, 7, 10, 13, 16, 19, 22, 25]);

function normalizeIndex(value: number, mod: number): number {
  return ((Math.floor(value) % mod) + mod) % mod;
}

export function getNakshatramGana(nakshatramIndex: number): GanaType {
  return NAKSHATRAM_GANA[normalizeIndex(nakshatramIndex, 27)];
}

export function getNakshatramRajju(nakshatramIndex: number): RajjuGroup {
  return NAKSHATRAM_RAJJU[normalizeIndex(nakshatramIndex, 27)];
}

export function calculateCompatibilityReport(input: {
  nameA: string;
  rashiA: number;
  nakshatramA: number;
  nameB: string;
  rashiB: number;
  nakshatramB: number;
}): CompatibilityReport {
  const rA = normalizeIndex(input.rashiA, 12);
  const rB = normalizeIndex(input.rashiB, 12);
  const nA = normalizeIndex(input.nakshatramA, 27);
  const nB = normalizeIndex(input.nakshatramB, 27);

  const starDistance = ((nB - nA + 27) % 27) + 1; // 1..27 inclusive
  const rashiDistance = ((rB - rA + 12) % 12) + 1; // 1..12 inclusive

  const ganaA = getNakshatramGana(nA);
  const ganaB = getNakshatramGana(nB);
  const rajjuA = getNakshatramRajju(nA);
  const rajjuB = getNakshatramRajju(nB);

  const checks: PoruthamCheckItem[] = [];

  // 1. Dina Porutham (health & daily rhythm)
  const dinaMod = starDistance % 9;
  const dinaStatus: PoruthamStatus =
    dinaMod === 2 || dinaMod === 4 || dinaMod === 6 || dinaMod === 8 || dinaMod === 0
      ? 'uttama'
      : starDistance === 1
        ? 'madhyama'
        : 'pariharam';
  checks.push({
    id: 'dina',
    name: 'Dina Porutham',
    malayalam: 'ദിനപൊരുത്തം',
    status: dinaStatus,
    score: dinaStatus === 'uttama' ? 2 : dinaStatus === 'madhyama' ? 1 : 0,
    summary:
      dinaStatus === 'uttama'
        ? 'Strong daily harmony, health, and mutual understanding.'
        : dinaStatus === 'madhyama'
          ? 'Same birth star rhythm; focus on patience and shared prayer.'
          : 'Mixed daily tempo; start joint ventures with a simple dawn lamp prayer.',
  });

  // 2. Gana Porutham (temperament)
  let ganaStatus: PoruthamStatus = 'madhyama';
  if (ganaA === ganaB) ganaStatus = 'uttama';
  else if (
    (ganaA === 'Deva' && ganaB === 'Manushya') ||
    (ganaA === 'Manushya' && ganaB === 'Deva')
  ) {
    ganaStatus = 'uttama';
  } else if (
    (ganaA === 'Deva' && ganaB === 'Rakshasa') ||
    (ganaA === 'Rakshasa' && ganaB === 'Deva')
  ) {
    ganaStatus = 'pariharam';
  }
  checks.push({
    id: 'gana',
    name: 'Gana Porutham',
    malayalam: 'ഗണപൊരുത്തം',
    status: ganaStatus,
    score: ganaStatus === 'uttama' ? 2 : ganaStatus === 'madhyama' ? 1 : 0,
    summary:
      ganaStatus === 'uttama'
        ? `${ganaA} & ${ganaB} temperaments blend gracefully.`
        : ganaStatus === 'madhyama'
          ? `${ganaA} & ${ganaB} pairing balances warmth with resilience.`
          : `${ganaA} & ${ganaB} natures differ in pace; cultivating calm speech helps.`,
  });

  // 3. Mahendra Porutham (prosperity & continuity)
  const mahendraMatch = MAHENDRA_DISTANCES.has(starDistance);
  checks.push({
    id: 'mahendra',
    name: 'Mahendra Porutham',
    malayalam: 'മഹേന്ദ്രപൊരുത്തം',
    status: mahendraMatch ? 'uttama' : 'madhyama',
    score: mahendraMatch ? 2 : 1,
    summary: mahendraMatch
      ? `Star count ${starDistance} supports shared prosperity and family continuity.`
      : `Neutral star count (${starDistance}); consistent Annadanam & gratitude strengthen gains.`,
  });

  // 4. Sthree Deergha Porutham (longevity & grace)
  const deerghaStatus: PoruthamStatus =
    starDistance >= 13 ? 'uttama' : starDistance >= 7 ? 'madhyama' : 'pariharam';
  checks.push({
    id: 'sthree-deergha',
    name: 'Deergha Porutham',
    malayalam: 'സ്ത്രീദീർഘപൊരുത്തം',
    status: deerghaStatus,
    score: deerghaStatus === 'uttama' ? 2 : deerghaStatus === 'madhyama' ? 1 : 0,
    summary:
      deerghaStatus === 'uttama'
        ? `Wide separation (${starDistance} stars) favours long-term well-being.`
        : deerghaStatus === 'madhyama'
          ? `Moderate separation (${starDistance} stars); steady devotion keeps momentum bright.`
          : `Close star count (${starDistance}); a joint longevity archana is traditionally advised.`,
  });

  // 5. Rashi Porutham (moon sign resonance)
  const rashiStatus: PoruthamStatus =
    [1, 3, 4, 5, 7, 9, 10, 11].includes(rashiDistance)
      ? 'uttama'
      : [2, 12].includes(rashiDistance)
        ? 'madhyama'
        : 'pariharam';
  checks.push({
    id: 'rashi',
    name: 'Rashi Porutham',
    malayalam: 'രാശിപൊരുത്തം',
    status: rashiStatus,
    score: rashiStatus === 'uttama' ? 2 : rashiStatus === 'madhyama' ? 1 : 0,
    summary:
      rashiStatus === 'uttama'
        ? `${KERALA_RASHIS[rA].malayalamName} & ${KERALA_RASHIS[rB].malayalamName} sit in harmonious houses (${rashiDistance}).`
        : rashiStatus === 'madhyama'
          ? `Adjacent Moon signs (${rashiDistance}); mindful communication keeps unity steady.`
          : `Shashtashtaka axis (6/8, distance ${rashiDistance}); Bhagavathi Seva or Aykya Archana helps harmonize.`,
  });

  // 6. Rashi Adhipathi Porutham (planetary lord friendship)
  const lordA = RASHI_PLANET[rA];
  const lordB = RASHI_PLANET[rB];
  let lordStatus: PoruthamStatus = 'madhyama';
  if (lordA === lordB) lordStatus = 'uttama';
  else {
    const aLikesB = PLANET_FRIENDS[lordA].includes(lordB);
    const bLikesA = PLANET_FRIENDS[lordB].includes(lordA);
    const aHatesB = PLANET_ENEMIES[lordA].includes(lordB);
    const bHatesA = PLANET_ENEMIES[lordB].includes(lordA);
    if (aLikesB && bLikesA) lordStatus = 'uttama';
    else if (aHatesB && bHatesA) lordStatus = 'pariharam';
    else if (aLikesB || bLikesA) lordStatus = 'uttama';
  }
  checks.push({
    id: 'rashi-adhipathi',
    name: 'Rashi Adhipathi',
    malayalam: 'രാശ്യാധിപപൊരുത്തം',
    status: lordStatus,
    score: lordStatus === 'uttama' ? 2 : lordStatus === 'madhyama' ? 1 : 0,
    summary:
      lordStatus === 'uttama'
        ? `Ruling planets ${lordA} & ${lordB} support cooperation and mutual respect.`
        : lordStatus === 'madhyama'
          ? `Ruling planets ${lordA} & ${lordB} hold neutral warmth.`
          : `Ruling planets ${lordA} & ${lordB} carry contrasting energies; Navagraha archana balances them.`,
  });

  // 7. Vasya Porutham (mutual draw)
  const vasyaMatch =
    rA === rB ||
    (VASYA_MAP[rA]?.includes(rB) ?? false) ||
    (VASYA_MAP[rB]?.includes(rA) ?? false);
  checks.push({
    id: 'vasya',
    name: 'Vasya Porutham',
    malayalam: 'വശ്യപൊരുത്തം',
    status: vasyaMatch ? 'uttama' : 'madhyama',
    score: vasyaMatch ? 2 : 1,
    summary: vasyaMatch
      ? 'Strong instinctive closeness and shared devotional focus.'
      : 'Independent viewpoints that flourish with respectful listening.',
  });

  // 8. Rajju Alignment Check
  const sameRajju = rajjuA === rajjuB;
  checks.push({
    id: 'rajju',
    name: 'Rajju Alignment',
    malayalam: 'രജ്ജുപൊരുത്തം',
    status: sameRajju ? 'pariharam' : 'uttama',
    score: sameRajju ? 0 : 2,
    summary: sameRajju
      ? `Both stars share the ${rajjuA} Rajju group; traditional Pariharam offerings like Mrityunjaya or Devi Seva are recommended.`
      : `Distinct Rajju groups (${rajjuA} & ${rajjuB}), traditionally auspicious for enduring companionship.`,
  });

  const totalPoints = checks.reduce((sum, c) => sum + c.score, 0);
  const maxPoints = checks.length * 2; // 16
  const percent = Math.round((totalPoints / maxPoints) * 100);

  let verdictLabel = 'Auspicious Harmony';
  let verdictMalayalam = 'ഉത്തമ പൊരുത്തം';
  let verdictTone: CompatibilityReport['verdictTone'] = 'auspicious';
  let verdictSummary =
    'A deeply harmonious pairing well suited for joint sankalpam, family archanas, and auspicious beginnings.';

  if (percent < 56) {
    verdictLabel = 'Consider Shanti Vazhipadu';
    verdictMalayalam = 'പരിഹാരപൂജ അഭികാമ്യം';
    verdictTone = 'caution';
    verdictSummary =
      'A few classical points call for gentle balancing. Performing a joint peace offering and confirming with a family Jyotishi is traditionally advised.';
  } else if (percent < 75) {
    verdictLabel = 'Balanced & Supportive';
    verdictMalayalam = 'മധ്യമ പൊരുത്തം';
    verdictTone = 'balanced';
    verdictSummary =
      'Good foundational compatibility for joint temple worship and shared commitments. Lighting lamps together nurtures steady harmony.';
  }

  // Tailored joint vazhipadu recommendations
  const suggestedVazhipadus: JointVazhipaduSuggestion[] = [];
  if (rashiStatus === 'pariharam' || lordStatus === 'pariharam') {
    suggestedVazhipadus.push({
      name: 'Bhagavathi Seva & Rakta Pushpanjali',
      malayalam: 'ഭഗവതിസേവ & രക്തപുഷ്പാഞ്ജലി',
      reason: 'Harmonizes contrasting planetary lords and Moon-sign energies.',
    });
  }
  if (sameRajju || deerghaStatus === 'pariharam') {
    suggestedVazhipadus.push({
      name: 'Mrityunjaya Homam / Ayushya Pushpanjali',
      malayalam: 'മൃത്യുഞ്ജയഹോമം / ആയുഷ്യ പുഷ്പാഞ്ജലി',
      reason: 'Traditional prayer for longevity, vitality, and shared protection.',
    });
  }
  suggestedVazhipadus.push({
    name: 'Swayamvara Archana / Aikya Sankalpam',
    malayalam: 'സ്വയംവര അർച്ചന / ഐക്യ സങ്കല്പം',
    reason: 'Classic joint offering dedicated to unity, peace, and mutual grace.',
  });
  suggestedVazhipadus.push({
    name: 'Niramala & Chuttuvilakku',
    malayalam: 'നിറമാല & ചുറ്റുവിളക്ക്',
    reason: 'Lighting temple lamps together welcomes clarity and auspicious warmth.',
  });
  if (suggestedVazhipadus.length < 4) {
    suggestedVazhipadus.push({
      name: 'Annadanam Samarpanam',
      malayalam: 'അന്നദാനം സമർപ്പണം',
      reason: 'Shared food offering blesses both Janma Nakshatrams with enduring goodwill.',
    });
  }

  return {
    personA: {
      name: input.nameA.trim() || 'Devotee 1',
      rashiIndex: rA,
      nakshatramIndex: nA,
    },
    personB: {
      name: input.nameB.trim() || 'Devotee 2',
      rashiIndex: rB,
      nakshatramIndex: nB,
    },
    starDistance,
    rashiDistance,
    ganaA,
    ganaB,
    rajjuA,
    rajjuB,
    checks,
    totalPoints,
    maxPoints,
    percent,
    verdictLabel,
    verdictMalayalam,
    verdictTone,
    verdictSummary,
    suggestedVazhipadus: suggestedVazhipadus.slice(0, 4),
  };
}

export function formatCompatibilitySummary(report: CompatibilityReport): string {
  const rA = KERALA_RASHIS[report.personA.rashiIndex];
  const rB = KERALA_RASHIS[report.personB.rashiIndex];
  const nA = NAKSHATRAMS[report.personA.nakshatramIndex];
  const nB = NAKSHATRAMS[report.personB.nakshatramIndex];

  const lines = [
    `RASHI & NAKSHATRA COMPATIBILITY (PORUTHAM)`,
    `${report.personA.name}: ${rA.malayalamName} (${rA.malayalamScript}) · ${nA.malayalam} (${nA.sanskrit})`,
    `${report.personB.name}: ${rB.malayalamName} (${rB.malayalamScript}) · ${nB.malayalam} (${nB.sanskrit})`,
    `Score: ${report.totalPoints}/${report.maxPoints} (${report.percent}%) — ${report.verdictLabel} (${report.verdictMalayalam})`,
    ``,
    `SUGGESTED JOINT VAZHIPADUS`,
    ...report.suggestedVazhipadus.map((v) => `- ${v.name} (${v.malayalam}): ${v.reason}`),
  ];
  return lines.join('\n');
}
