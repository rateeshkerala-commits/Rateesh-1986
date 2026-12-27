import {
  calculateDailyPanchangam,
  formatMinutes12h,
  getLocalDateParts,
  type PanchangamLocation,
  type TimeWindow,
} from './panchangamLogic.ts';

export type TempleWeatherHubId =
  | 'sabarimala'
  | 'pamba'
  | 'kannur'
  | 'taliparamba'
  | 'parassini'
  | 'madayikavu';

export interface TempleWeatherHub extends PanchangamLocation {
  id: TempleWeatherHubId;
  shortLabel: string;
  malayalamLabel: string;
  group: 'sabarimala' | 'north-malabar';
  isHillTrek: boolean;
  travelTip: string;
  travelTipMalayalam: string;
}

export const TEMPLE_WEATHER_HUBS: ReadonlyArray<TempleWeatherHub> = [
  {
    id: 'sabarimala',
    label: 'Sabarimala Sannidhanam',
    shortLabel: 'Sabarimala',
    malayalamLabel: 'ശബരിമല സന്നിധാനം',
    region: 'Pathanamthitta',
    group: 'sabarimala',
    lat: 9.4337,
    lon: 77.0825,
    utcOffsetHours: 5.5,
    isHillTrek: true,
    travelTip: 'Start the Pamba–Sannidhanam climb before dawn to beat midday heat and crowd queues.',
    travelTipMalayalam: 'ഉച്ചചൂടും തിരക്കും ഒഴിവാക്കാൻ പുലർച്ചെ പമ്പയിൽ നിന്ന് കയറ്റം ആരംഭിക്കുക.',
  },
  {
    id: 'pamba',
    label: 'Pamba & Nilakkal Base',
    shortLabel: 'Pamba Base',
    malayalamLabel: 'പമ്പ & നിലയ്ക്കൽ',
    region: 'Pathanamthitta',
    group: 'sabarimala',
    lat: 9.4126,
    lon: 77.0659,
    utcOffsetHours: 5.5,
    isHillTrek: true,
    travelTip: 'Carry a reusable flask, light woollen layer for early morning, and waterproof Irumudi wrap.',
    travelTipMalayalam: 'കുടിവെള്ള കുപ്പിയും പുലർച്ചെ തണുപ്പിനെ ചെറുക്കാനുള്ള വസ്ത്രവും കരുതുക.',
  },
  {
    id: 'kannur',
    label: 'Kannur (Muchilot & Chirakkal)',
    shortLabel: 'Kannur',
    malayalamLabel: 'കണ്ണൂർ (മുച്ചിലോട്ട്)',
    region: 'North Malabar',
    group: 'north-malabar',
    lat: 11.8745,
    lon: 75.3704,
    utcOffsetHours: 5.5,
    isHillTrek: false,
    travelTip: 'Morning darshan and evening Deeparadhana offer the calmest weather across coastal Kavus.',
    travelTipMalayalam: 'തീരദേശ കാവുകളിൽ രാവിലെയോ ദീപാരാധന സമയത്തോ ദർശനം ഉത്തമമാണ്.',
  },
  {
    id: 'taliparamba',
    label: 'Taliparamba (Rajarajeshwara)',
    shortLabel: 'Taliparamba',
    malayalamLabel: 'തളിപ്പറമ്പ് (രാജരാജേശ്വര)',
    region: 'North Malabar',
    group: 'north-malabar',
    lat: 12.0439,
    lon: 75.3602,
    utcOffsetHours: 5.5,
    isHillTrek: false,
    travelTip: 'Confirm men’s evening entry timings for Rajarajeshwara and early morning darshan at Trichambaram.',
    travelTipMalayalam: 'രാജരാജേശ്വര ക്ഷേത്രത്തിൽ വൈകുന്നേരത്തെ പ്രവേശന സമയവും തൃച്ചംബരത്ത് പ്രഭാത ദർശനവും ശ്രദ്ധിക്കുക.',
  },
  {
    id: 'parassini',
    label: 'Parassinikadavu Muthappan',
    shortLabel: 'Parassinikadavu',
    malayalamLabel: 'പറശ്ശിനിക്കടവ് മുത്തപ്പൻ',
    region: 'North Malabar',
    group: 'north-malabar',
    lat: 11.9845,
    lon: 75.3941,
    utcOffsetHours: 5.5,
    isHillTrek: false,
    travelTip: 'Riverside breeze keeps mornings pleasant; arrive early for Vellattam and Thiruvappana.',
    travelTipMalayalam: 'വളപട്ടണം പുഴയോരത്തെ പ്രഭാതം ശാന്തമാണ്; വെള്ളാട്ടവും തിരുവപ്പനയും കാണാൻ നേരത്തെ എത്തുക.',
  },
  {
    id: 'madayikavu',
    label: 'Madayikavu & Payyanur',
    shortLabel: 'Madayikavu',
    malayalamLabel: 'മാടായിക്കാവ് & പയ്യന്നൂർ',
    region: 'North Malabar',
    group: 'north-malabar',
    lat: 12.0308,
    lon: 75.2528,
    utcOffsetHours: 5.5,
    isHillTrek: false,
    travelTip: 'Open laterite plateau warms quickly by noon—plan Madayipara shrine visits before 10:30 AM.',
    travelTipMalayalam: 'മാടായിപ്പാറയിൽ ഉച്ചയ്ക്ക് ചൂട് കൂടും; രാവിലെ 10:30-ന് മുമ്പ് ദർശനം നടത്തുന്നതാണ് ഉത്തമം.',
  },
];

export type WeatherIconKind = 'sun' | 'moon' | 'cloud-sun' | 'cloud' | 'fog' | 'rain' | 'storm';
export type TravelSeverity = 'clear' | 'mild' | 'rain' | 'storm';

export interface WmoWeatherInfo {
  label: string;
  malayalamLabel: string;
  icon: WeatherIconKind;
  severity: TravelSeverity;
}

export function describeWmoWeather(code: number, isDay = true): WmoWeatherInfo {
  if (code === 0) {
    return {
      label: isDay ? 'Clear Sky' : 'Clear Night',
      malayalamLabel: isDay ? 'തെളിഞ്ഞ ആകാശം' : 'തെളിഞ്ഞ രാത്രി',
      icon: isDay ? 'sun' : 'moon',
      severity: 'clear',
    };
  }
  if (code === 1 || code === 2) {
    return {
      label: 'Partly Cloudy',
      malayalamLabel: 'ഭാഗികമായി മേഘാവൃതം',
      icon: isDay ? 'cloud-sun' : 'cloud',
      severity: 'clear',
    };
  }
  if (code === 3) {
    return {
      label: 'Overcast',
      malayalamLabel: 'മേഘാവൃതം',
      icon: 'cloud',
      severity: 'mild',
    };
  }
  if (code === 45 || code === 48) {
    return {
      label: 'Hill Mist / Fog',
      malayalamLabel: 'മൂടൽമഞ്ഞ്',
      icon: 'fog',
      severity: 'mild',
    };
  }
  if (code >= 51 && code <= 57) {
    return {
      label: 'Light Drizzle',
      malayalamLabel: 'ചാറ്റൽമഴ',
      icon: 'rain',
      severity: 'rain',
    };
  }
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) {
    const heavy = code === 65 || code === 67 || code === 82;
    return {
      label: heavy ? 'Heavy Rain' : 'Passing Showers',
      malayalamLabel: heavy ? 'ശക്തമായ മഴ' : 'നേരിയ മഴ',
      icon: 'rain',
      severity: heavy ? 'storm' : 'rain',
    };
  }
  if (code >= 95) {
    return {
      label: 'Thunderstorm',
      malayalamLabel: 'ഇടിമിന്നലോടുകൂടിയ മഴ',
      icon: 'storm',
      severity: 'storm',
    };
  }
  return {
    label: 'Mild Weather',
    malayalamLabel: 'മിതമായ കാലാവസ്ഥ',
    icon: 'cloud-sun',
    severity: 'mild',
  };
}

export interface TempleWeatherCurrent {
  time: string;
  tempC: number;
  feelsLikeC: number;
  humidity: number;
  precipitationMm: number;
  weatherCode: number;
  windKmh: number;
  isDay: boolean;
}

export interface TempleWeatherDay {
  dateIso: string;
  weatherCode: number;
  tempMaxC: number;
  tempMinC: number;
  precipProbMax: number;
  precipSumMm: number;
  uvIndexMax: number;
  windMaxKmh: number;
}

export interface TempleWeatherHour {
  time: string;
  tempC: number;
  precipProb: number;
  weatherCode: number;
  windKmh: number;
}

export interface TempleWeatherPayload {
  fetchedAt: string;
  elevationM: number | null;
  location: {
    id: string;
    label: string;
    region: string;
    lat: number;
    lon: number;
    isHillTrek: boolean;
  };
  current: TempleWeatherCurrent;
  today: TempleWeatherDay;
  tomorrow: TempleWeatherDay;
  hourly: TempleWeatherHour[];
  cached?: boolean;
}

export interface KeyTravelHourSlot {
  slotLabel: string;
  slotMalayalam: string;
  hour24: number;
  tempC: number;
  precipProb: number;
  weatherCode: number;
  windKmh: number;
}

const KEY_TRAVEL_HOURS: ReadonlyArray<{ hour24: number; label: string; malayalam: string }> = [
  { hour24: 5, label: 'Dawn 5 AM', malayalam: 'പുലർച്ചെ 5' },
  { hour24: 9, label: 'Morning 9 AM', malayalam: 'രാവിലെ 9' },
  { hour24: 13, label: 'Midday 1 PM', malayalam: 'ഉച്ച 1' },
  { hour24: 17, label: 'Evening 5 PM', malayalam: 'വൈകിട്ട് 5' },
  { hour24: 20, label: 'Night 8 PM', malayalam: 'രാത്രി 8' },
];

export function selectKeyHourlySlots(
  hourly: ReadonlyArray<TempleWeatherHour>,
  targetDateIso: string
): KeyTravelHourSlot[] {
  if (!targetDateIso || hourly.length === 0) return [];
  const byHour = new Map<number, TempleWeatherHour>();
  for (const point of hourly) {
    if (!point.time.startsWith(targetDateIso)) continue;
    const match = point.time.match(/T(\d{2}):/);
    if (match) {
      byHour.set(Number(match[1]), point);
    }
  }
  const results: KeyTravelHourSlot[] = [];
  for (const cfg of KEY_TRAVEL_HOURS) {
    const pt = byHour.get(cfg.hour24);
    if (!pt) continue;
    results.push({
      slotLabel: cfg.label,
      slotMalayalam: cfg.malayalam,
      hour24: cfg.hour24,
      tempC: Math.round(pt.tempC),
      precipProb: Math.round(pt.precipProb),
      weatherCode: pt.weatherCode,
      windKmh: Math.round(pt.windKmh),
    });
  }
  return results;
}

export interface PilgrimMuhurthamSummary {
  dateIso: string;
  displayDate: string;
  weekdayLabel: string;
  weekdayMalayalam: string;
  nakshatramLabel: string;
  nakshatramMalayalam: string;
  tithiLabel: string;
  sunriseLabel: string;
  sunsetLabel: string;
  brahmaMuhurtham: TimeWindow;
  abhijitMuhurtam: TimeWindow;
  sandhyaDeeparadhana: TimeWindow;
  rahuKalam: TimeWindow;
  gulikaKalam: TimeWindow;
  yamagandam: TimeWindow;
}

function buildWindow(startMin: number, endMin: number, currentMin: number, isFutureDay: boolean): TimeWindow {
  const status: TimeWindow['status'] = isFutureDay
    ? 'upcoming'
    : currentMin < startMin
      ? 'upcoming'
      : currentMin <= endMin
        ? 'active'
        : 'passed';
  return {
    startMinutes: startMin,
    endMinutes: endMin,
    startLabel: formatMinutes12h(startMin),
    endLabel: formatMinutes12h(endMin),
    status,
  };
}

/** Shifts a reference Date by whole calendar days in IST (UTC+5:30). */
export function getIstTargetDate(baseDate: Date, dayOffset: 0 | 1): Date {
  if (dayOffset === 0) return baseDate;
  const parts = getLocalDateParts(baseDate, 5.5);
  // Set to 06:00 IST on the target day so sunrise/nakshatram math stays strictly inside that IST day
  const utcMs = Date.UTC(parts.year, parts.month - 1, parts.day + dayOffset, 0, 30, 0);
  return new Date(utcMs);
}

export function computePilgrimMuhurthams(
  baseDate: Date,
  hub: TempleWeatherHub,
  dayOffset: 0 | 1
): PilgrimMuhurthamSummary {
  const targetDate = getIstTargetDate(baseDate, dayOffset);
  const p = calculateDailyPanchangam(targetDate, hub);
  const isFutureDay = dayOffset === 1;
  const currentMin = p.currentLocalMinutes;

  // Brahma Muhurtham: 96 min to 48 min before local sunrise
  const brahmaStart = Math.max(0, p.sunriseMinutes - 96);
  const brahmaEnd = Math.max(0, p.sunriseMinutes - 48);

  // Evening Sandhya / Deeparadhana auspicious window: 30 min before to 45 min after sunset
  const sandhyaStart = Math.max(0, p.sunsetMinutes - 30);
  const sandhyaEnd = Math.min(1439, p.sunsetMinutes + 45);

  return {
    dateIso: p.dateIso,
    displayDate: p.displayDate,
    weekdayLabel: p.vara.english,
    weekdayMalayalam: p.vara.malayalam,
    nakshatramLabel: p.nakshatram.sanskrit,
    nakshatramMalayalam: p.nakshatram.malayalam,
    tithiLabel: `${p.tithi.paksha === 'Shukla Paksha' ? 'Shukla' : 'Krishna'} ${p.tithi.name}`,
    sunriseLabel: p.sunriseLabel,
    sunsetLabel: p.sunsetLabel,
    brahmaMuhurtham: buildWindow(brahmaStart, brahmaEnd, currentMin, isFutureDay),
    abhijitMuhurtam: buildWindow(
      p.abhijitMuhurtam.startMinutes,
      p.abhijitMuhurtam.endMinutes,
      currentMin,
      isFutureDay
    ),
    sandhyaDeeparadhana: buildWindow(sandhyaStart, sandhyaEnd, currentMin, isFutureDay),
    rahuKalam: buildWindow(p.rahuKalam.startMinutes, p.rahuKalam.endMinutes, currentMin, isFutureDay),
    gulikaKalam: buildWindow(p.gulikaKalam.startMinutes, p.gulikaKalam.endMinutes, currentMin, isFutureDay),
    yamagandam: buildWindow(p.yamagandam.startMinutes, p.yamagandam.endMinutes, currentMin, isFutureDay),
  };
}

export interface PilgrimTravelAdvice {
  level: 'good' | 'caution' | 'alert';
  headline: string;
  headlineMalayalam: string;
  bullets: string[];
  bulletsMalayalam: string[];
}

export function buildPilgrimTravelAdvice(
  day: TempleWeatherDay,
  hub: TempleWeatherHub
): PilgrimTravelAdvice {
  const info = describeWmoWeather(day.weatherCode, true);
  const bullets: string[] = [];
  const bulletsMalayalam: string[] = [];
  let level: PilgrimTravelAdvice['level'] = 'good';

  if (info.severity === 'storm' || day.precipProbMax >= 70 || day.precipSumMm >= 12) {
    level = 'alert';
    bullets.push('Heavy rain or storms possible — carry rain ponchos and waterproof Irumudi/bag covers.');
    bulletsMalayalam.push('ശക്തമായ മഴയ്ക്ക് സാധ്യത; റെയിൻകോട്ടും ബാഗിനുള്ള വാട്ടർപ്രൂഫ് കവറും കരുതുക.');
  } else if (info.severity === 'rain' || day.precipProbMax >= 35) {
    level = 'caution';
    bullets.push(`Passing showers likely (${Math.round(day.precipProbMax)}% chance) — wear grippy footwear on wet stone steps.`);
    bulletsMalayalam.push(`നേരിയ മഴയ്ക്ക് സാധ്യത (${Math.round(day.precipProbMax)}%); വഴുക്കലുള്ള പടികളിൽ ശ്രദ്ധിക്കുക.`);
  }

  if (hub.isHillTrek && day.tempMinC <= 20) {
    bullets.push(`Cool hill dawn (~${Math.round(day.tempMinC)}°C) — carry a light shawl or jacket for early trekking.`);
    bulletsMalayalam.push(`പുലർച്ചെ തണുപ്പ് (${Math.round(day.tempMinC)}°C) അനുഭവപ്പെടാം; നേരിയ പുതപ്പോ ജാക്കറ്റോ കരുതുക.`);
  }

  if (day.uvIndexMax >= 8) {
    if (level === 'good') level = 'caution';
    bullets.push(`Strong midday UV (${day.uvIndexMax.toFixed(0)}) — finish open-courtyard walks before 11 AM and stay hydrated.`);
    bulletsMalayalam.push(`ഉച്ചയ്ക്ക് കടുത്ത വെയിലും ചൂടും (UV ${day.uvIndexMax.toFixed(0)}); രാവിലെ 11-ന് മുമ്പ് ദർശനം നടത്തുക.`);
  }

  if (day.windMaxKmh >= 28) {
    if (level === 'good') level = 'caution';
    bullets.push(`Gusty winds up to ${Math.round(day.windMaxKmh)} km/h — secure umbrellas and loose shawls.`);
    bulletsMalayalam.push(`${Math.round(day.windMaxKmh)} km/h വേഗതയിൽ കാറ്റിന് സാധ്യത; കുടയും ഷാളും ശ്രദ്ധിച്ചു കൈകാര്യം ചെയ്യുക.`);
  }

  if (bullets.length === 0) {
    bullets.push(hub.travelTip);
    bulletsMalayalam.push(hub.travelTipMalayalam);
    bullets.push('Clear visibility and comfortable walking temperatures expected for most of the day.');
    bulletsMalayalam.push('ദിവസം മുഴുവൻ വ്യക്തമായ കാഴ്ചയും സുഖകരമായ കാലാവസ്ഥയുമായിരിക്കും.');
  }

  const headline =
    level === 'alert'
      ? 'Plan Extra Buffer & Rain Protection'
      : level === 'caution'
        ? 'Favour Early Morning Travel Window'
        : 'Favourable Conditions for Pilgrimage';

  const headlineMalayalam =
    level === 'alert'
      ? 'മഴയ്ക്ക് തയ്യാറെടുപ്പോടെ യാത്ര ആസൂത്രണം ചെയ്യുക'
      : level === 'caution'
        ? 'പ്രഭാത യാത്രാ സമയം തിരഞ്ഞെടുക്കുന്നത് ഉത്തമം'
        : 'തീർത്ഥാടനത്തിന് അനുയോജ്യമായ കാലാവസ്ഥ';

  return {
    level,
    headline,
    headlineMalayalam,
    bullets,
    bulletsMalayalam,
  };
}
