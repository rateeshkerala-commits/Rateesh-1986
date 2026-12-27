import type { AnyDeityRouteSlug } from '../components/DeityPortalView';

export type FestivalCategory = 'mandala' | 'kaliyattam' | 'solar';

export interface MalayalamDateParts {
  yearME: number;
  monthIndex: number; // 0 = Chingam .. 11 = Karkidakam
  monthEnglish: string;
  monthMalayalam: string;
  day: number;
}

export interface KeralaFestivalDefinition {
  id: string;
  title: string;
  titleMalayalam: string;
  category: FestivalCategory;
  categoryLabel: string;
  malayalamDateLabel: string;
  malayalamDateLabelMl: string;
  month: number; // 1-12 Gregorian anchor (approximate solar date)
  day: number; // 1-31
  durationDays: number;
  location: string;
  description: string;
  portalSlug: AnyDeityRouteSlug;
  portalLabel: string;
  accentColor: string;
}

export interface ComputedFestivalCountdown extends KeralaFestivalDefinition {
  targetStartUtcMs: number;
  targetEndUtcMs: number;
  status: 'active' | 'upcoming';
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  gregorianLabel: string;
}

export const MALAYALAM_MONTHS: ReadonlyArray<{
  en: string;
  ml: string;
  startMonth: number; // 1-12 Gregorian approx
  startDay: number;
}> = [
  { en: 'Chingam', ml: 'ചിങ്ങം', startMonth: 8, startDay: 17 },
  { en: 'Kanni', ml: 'കന്നി', startMonth: 9, startDay: 17 },
  { en: 'Thulam', ml: 'തുലാം', startMonth: 10, startDay: 17 },
  { en: 'Vrishchikam', ml: 'വൃശ്ചികം', startMonth: 11, startDay: 16 },
  { en: 'Dhanu', ml: 'ധനു', startMonth: 12, startDay: 16 },
  { en: 'Makaram', ml: 'മകരം', startMonth: 1, startDay: 14 },
  { en: 'Kumbham', ml: 'കുംഭം', startMonth: 2, startDay: 13 },
  { en: 'Meenam', ml: 'മീനം', startMonth: 3, startDay: 14 },
  { en: 'Medam', ml: 'മേടം', startMonth: 4, startDay: 14 },
  { en: 'Edavam', ml: 'ഇടവം', startMonth: 5, startDay: 15 },
  { en: 'Mithunam', ml: 'മിഥുനം', startMonth: 6, startDay: 15 },
  { en: 'Karkidakam', ml: 'കർക്കടകം', startMonth: 7, startDay: 17 },
];

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

/** Converts a Date into IST calendar components (year, 1..12 month, 1..31 day). */
export function getIstDateParts(date: Date): { year: number; month: number; day: number } {
  const ist = new Date(date.getTime() + IST_OFFSET_MS);
  return {
    year: ist.getUTCFullYear(),
    month: ist.getUTCMonth() + 1,
    day: ist.getUTCDate(),
  };
}

/** Creates a UTC epoch timestamp corresponding to 00:00:00 IST on the given date. */
export function istMidnightUtcMs(year: number, month: number, day: number): number {
  return Date.UTC(year, month - 1, day, 0, 0, 0) - IST_OFFSET_MS;
}

/** Computes approximate Kollavarsham (Malayalam Era) date from a Gregorian Date in IST. */
export function getApproximateMalayalamDate(date: Date): MalayalamDateParts {
  const { year, month, day } = getIstDateParts(date);
  const currentUtc = istMidnightUtcMs(year, month, day);

  // Build candidate month starts covering previous year through current year
  const candidates: Array<{ idx: number; startMs: number; startYear: number }> = [];
  for (const y of [year - 1, year]) {
    MALAYALAM_MONTHS.forEach((m, idx) => {
      candidates.push({
        idx,
        startMs: istMidnightUtcMs(y, m.startMonth, m.startDay),
        startYear: y,
      });
    });
  }
  candidates.sort((a, b) => a.startMs - b.startMs);

  let active = candidates[0];
  for (const cand of candidates) {
    if (cand.startMs <= currentUtc) {
      active = cand;
    } else {
      break;
    }
  }

  const dayInMonth = Math.floor((currentUtc - active.startMs) / DAY_MS) + 1;
  // Kollavarsham year turns on Chingam 1 (monthIndex 0)
  const chingamThisYearMs = istMidnightUtcMs(year, 8, 17);
  const yearME = currentUtc >= chingamThisYearMs ? year - 824 : year - 825;
  const meta = MALAYALAM_MONTHS[active.idx];

  return {
    yearME,
    monthIndex: active.idx,
    monthEnglish: meta.en,
    monthMalayalam: meta.ml,
    day: Math.max(1, Math.min(32, dayInMonth)),
  };
}

export const KERALA_FESTIVALS: ReadonlyArray<KeralaFestivalDefinition> = [
  {
    id: 'mandala-pooja',
    title: 'Mandala Pooja (Sabarimala)',
    titleMalayalam: 'മണ്ഡലപൂജ (ശബരിമല)',
    category: 'mandala',
    categoryLabel: 'Mandala–Makaravilakku',
    malayalamDateLabel: 'Dhanu 11',
    malayalamDateLabelMl: 'ധനു 11',
    month: 12,
    day: 27,
    durationDays: 1,
    location: 'Sabarimala Sannidhanam, Pathanamthitta',
    description:
      'Culmination of the 41-day Mandala Vratham season marked by the sacred Thanka Anki procession and Deeparadhana.',
    portalSlug: 'ayyappa',
    portalLabel: 'Sabarimala Portal',
    accentColor: '#14532D',
  },
  {
    id: 'makaravilakku',
    title: 'Makaravilakku & Makarajyothi',
    titleMalayalam: 'മകരവിളക്ക് · മകരജ്യോതി',
    category: 'mandala',
    categoryLabel: 'Mandala–Makaravilakku',
    malayalamDateLabel: 'Makaram 1',
    malayalamDateLabelMl: 'മകരം 1',
    month: 1,
    day: 14,
    durationDays: 1,
    location: 'Sabarimala & Ponnambalamedu',
    description:
      'Sacred Makara Sankrama evening when the Thiruvabharanam ornaments adorn Lord Ayyappa and the celestial jyothi shines.',
    portalSlug: 'ayyappa',
    portalLabel: 'Sabarimala Portal',
    accentColor: '#14532D',
  },
  {
    id: 'mandala-opening',
    title: 'Mandala Kalam Opening',
    titleMalayalam: 'മണ്ഡലകാല ആരംഭം',
    category: 'mandala',
    categoryLabel: 'Mandala–Makaravilakku',
    malayalamDateLabel: 'Vrishchikam 1',
    malayalamDateLabelMl: 'വൃശ്ചികം 1',
    month: 11,
    day: 16,
    durationDays: 42,
    location: 'Sabarimala & Kerala Ayyappa Shrines',
    description:
      'Beginning of the auspicious 41-day Mandala Vratham pilgrimage marked by Mudra Mala wearing and daily Saranam chants.',
    portalSlug: 'ayyappa',
    portalLabel: '41-Day Vratham',
    accentColor: '#14532D',
  },
  {
    id: 'kaliyattam-season-start',
    title: 'Kaliyattam Season Opening (Thulam 10)',
    titleMalayalam: 'കളിയാട്ടക്കാലം · പത്താമുദയം',
    category: 'kaliyattam',
    categoryLabel: 'Kaliyattam',
    malayalamDateLabel: 'Thulam 10',
    malayalamDateLabelMl: 'തുലാം 10',
    month: 10,
    day: 27,
    durationDays: 1,
    location: 'Kolathunadu & North Malabar Kavus',
    description:
      'Traditional Pathamudayam dawn lighting of ancestral nilavilakku lamps opening the Theyyam and Kaliyattam festival season.',
    portalSlug: 'muchilot',
    portalLabel: 'Muchilot Sangam',
    accentColor: '#9B1C1C',
  },
  {
    id: 'parassini-puthari',
    title: 'Parassinikadavu Puthari & Tiruvappana',
    titleMalayalam: 'പറശ്ശിനിക്കടവ് പുത്തരി മഹോത്സവം',
    category: 'kaliyattam',
    categoryLabel: 'Kaliyattam',
    malayalamDateLabel: 'Vrishchikam 16',
    malayalamDateLabelMl: 'വൃശ്ചികം 16',
    month: 12,
    day: 2,
    durationDays: 3,
    location: 'Parassinikadavu Madappura, Kannur',
    description:
      'Annual riverbank harvest utsavam honouring Sree Muthappan with grand Tiruvappana, Vellattam, and universal Annadanam.',
    portalSlug: 'parashinni-muthappan',
    portalLabel: 'Parassini Temple',
    accentColor: '#7C2D12',
  },
  {
    id: 'muchilot-kumbham-kaliyattam',
    title: 'Muchilot Kavu Annual Kaliyattam',
    titleMalayalam: 'മുച്ചിലോട്ട് കാവ് വാർഷിക കളിയാട്ടം',
    category: 'kaliyattam',
    categoryLabel: 'Kaliyattam',
    malayalamDateLabel: 'Kumbham (Annual Window)',
    malayalamDateLabelMl: 'കുംഭം (വാർഷികം)',
    month: 2,
    day: 25,
    durationDays: 4,
    location: 'Karivellur & Kolathunadu Muchilot Kavus',
    description:
      'Sacred four-day Kumbham Kaliyattam and Perumkaliyattam window featuring Muchilot Bhagavathi Amma and community Annadanam.',
    portalSlug: 'muchilot',
    portalLabel: 'Kavu Directory',
    accentColor: '#9B1C1C',
  },
  {
    id: 'madayikavu-pooram-kaliyattam',
    title: 'Madayikavu Pooram & Kaliyattam',
    titleMalayalam: 'മാടായിക്കാവ് പൂരവും കളിയാട്ടവും',
    category: 'kaliyattam',
    categoryLabel: 'Kaliyattam',
    malayalamDateLabel: 'Meenam (Pooram Window)',
    malayalamDateLabelMl: 'മീനം (പൂരം)',
    month: 3,
    day: 26,
    durationDays: 7,
    location: 'Madayikavu Bhagavathi Shrine, Kannur',
    description:
      'Revered spring Pooram festival at historic Madayikavu drawing families across North Malabar for Devi darshan.',
    portalSlug: 'madayikavu-bhagavathi',
    portalLabel: 'Madayikavu Shrine',
    accentColor: '#9B1C1C',
  },
  {
    id: 'vishu-medam',
    title: 'Vishu (Medam 1 Solar New Year)',
    titleMalayalam: 'വിഷു · മേടം 1',
    category: 'solar',
    categoryLabel: 'Malayalam Solar Date',
    malayalamDateLabel: 'Medam 1',
    malayalamDateLabelMl: 'മേടം 1',
    month: 4,
    day: 14,
    durationDays: 1,
    location: 'Homes & All Kerala Temples',
    description:
      'Dawn Vishukkani darshan with brass lamp, golden konna blooms, rice, and auspicious blessings for the year ahead.',
    portalSlug: 'kerala',
    portalLabel: 'Gods of Kerala',
    accentColor: '#B45309',
  },
  {
    id: 'chingam-new-year',
    title: 'Chingam 1 (Kollavarsham New Year)',
    titleMalayalam: 'ചിങ്ങം 1 · മലയാള പുതുവർഷം',
    category: 'solar',
    categoryLabel: 'Malayalam Solar Date',
    malayalamDateLabel: 'Chingam 1',
    malayalamDateLabelMl: 'ചിങ്ങം 1',
    month: 8,
    day: 17,
    durationDays: 1,
    location: 'Across Kerala',
    description:
      'First day of the Malayalam solar calendar ushering in the harvest month of Chingam and special morning temple poojas.',
    portalSlug: 'kerala',
    portalLabel: 'Gods of Kerala',
    accentColor: '#1E3A5F',
  },
];

function splitCountdown(msRemaining: number): {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
} {
  const safe = Math.max(0, msRemaining);
  const totalSeconds = Math.floor(safe / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

function formatGregorianShort(ms: number): string {
  const ist = new Date(ms + IST_OFFSET_MS);
  return ist.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/**
 * Computes live countdowns for every Kerala festival relative to `now`,
 * rolling passed events forward automatically to the next solar year.
 */
export function computeUpcomingFestivals(
  now: Date = new Date()
): ComputedFestivalCountdown[] {
  const nowMs = now.getTime();
  const { year } = getIstDateParts(now);

  const computed = KERALA_FESTIVALS.map((fest): ComputedFestivalCountdown => {
    let startMs = istMidnightUtcMs(year, fest.month, fest.day);
    let endMs = startMs + fest.durationDays * DAY_MS;

    // Roll forward if this year's window has completely ended
    if (nowMs >= endMs) {
      startMs = istMidnightUtcMs(year + 1, fest.month, fest.day);
      endMs = startMs + fest.durationDays * DAY_MS;
    } else {
      // Also check previous year in case a multi-day festival straddles Dec->Jan
      const prevStart = istMidnightUtcMs(year - 1, fest.month, fest.day);
      const prevEnd = prevStart + fest.durationDays * DAY_MS;
      if (nowMs >= prevStart && nowMs < prevEnd) {
        startMs = prevStart;
        endMs = prevEnd;
      }
    }

    const isActive = nowMs >= startMs && nowMs < endMs;
    const refMs = isActive ? endMs - nowMs : startMs - nowMs;
    const parts = splitCountdown(refMs);

    return {
      ...fest,
      targetStartUtcMs: startMs,
      targetEndUtcMs: endMs,
      status: isActive ? 'active' : 'upcoming',
      ...parts,
      gregorianLabel: formatGregorianShort(startMs),
    };
  });

  // Sort active festivals first, then soonest upcoming
  return computed.sort((a, b) => {
    if (a.status !== b.status) return a.status === 'active' ? -1 : 1;
    const aTarget = a.status === 'active' ? a.targetEndUtcMs : a.targetStartUtcMs;
    const bTarget = b.status === 'active' ? b.targetEndUtcMs : b.targetStartUtcMs;
    return aTarget - bTarget;
  });
}

/** Returns true if North Malabar Kaliyattam season (Thulam 10 – Edavam 30) is currently active. */
export function isKaliyattamSeasonActive(date: Date): boolean {
  const { month, day } = getIstDateParts(date);
  if (month === 10 && day >= 27) return true;
  if (month === 11 || month === 12 || month === 1 || month === 2 || month === 3 || month === 4 || month === 5) {
    return true;
  }
  if (month === 6 && day <= 14) return true;
  return false;
}
