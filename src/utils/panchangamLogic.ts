// Offline astronomical Panchangam engine for Kerala & India (IST / UTC+5:30).
// Computes sunrise, sunset (NOAA solar equation), Lahiri ayanamsa (Nirayana),
// lunar Nakshatram & Pada, Tithi & Paksha, Vara, Rahu Kalam, Gulika Kalam,
// Yamagandam, and Abhijit Muhurtam without any external API calls.

export interface PanchangamLocation {
  id: string;
  label: string;
  region: string;
  lat: number;
  lon: number;
  utcOffsetHours: number;
}

export const PANCHANGAM_LOCATIONS: ReadonlyArray<PanchangamLocation> = [
  { id: 'thiruvananthapuram', label: 'Thiruvananthapuram', region: 'South Kerala', lat: 8.5241, lon: 76.9366, utcOffsetHours: 5.5 },
  { id: 'sabarimala', label: 'Sabarimala', region: 'Pathanamthitta', lat: 9.4337, lon: 77.0825, utcOffsetHours: 5.5 },
  { id: 'kochi', label: 'Kochi (Ernakulam)', region: 'Central Kerala', lat: 9.9312, lon: 76.2673, utcOffsetHours: 5.5 },
  { id: 'guruvayur', label: 'Guruvayur / Thrissur', region: 'Central Kerala', lat: 10.5941, lon: 76.0389, utcOffsetHours: 5.5 },
  { id: 'kozhikode', label: 'Kozhikode', region: 'North Kerala', lat: 11.2588, lon: 75.7804, utcOffsetHours: 5.5 },
  { id: 'kannur', label: 'Kannur / Kolathunadu', region: 'North Malabar', lat: 11.8745, lon: 75.3704, utcOffsetHours: 5.5 },
  { id: 'bengaluru', label: 'Bengaluru', region: 'Karnataka', lat: 12.9716, lon: 77.5946, utcOffsetHours: 5.5 },
  { id: 'chennai', label: 'Chennai', region: 'Tamil Nadu', lat: 13.0827, lon: 80.2707, utcOffsetHours: 5.5 },
];

export const NAKSHATRAMS: ReadonlyArray<{ sanskrit: string; malayalam: string; deity: string }> = [
  { sanskrit: 'Ashwini', malayalam: 'Aswathi', deity: 'Ashwini Kumaras' },
  { sanskrit: 'Bharani', malayalam: 'Bharani', deity: 'Yama' },
  { sanskrit: 'Krittika', malayalam: 'Karthika', deity: 'Agni' },
  { sanskrit: 'Rohini', malayalam: 'Rohini', deity: 'Brahma / Prajapati' },
  { sanskrit: 'Mrigashirsha', malayalam: 'Makayiram', deity: 'Soma (Chandra)' },
  { sanskrit: 'Ardra', malayalam: 'Thiruvathira', deity: 'Rudra (Shiva)' },
  { sanskrit: 'Punarvasu', malayalam: 'Punartham', deity: 'Aditi' },
  { sanskrit: 'Pushya', malayalam: 'Pooyam', deity: 'Brihaspati' },
  { sanskrit: 'Ashlesha', malayalam: 'Ayilyam', deity: 'Nagas' },
  { sanskrit: 'Magha', malayalam: 'Makam', deity: 'Pitrs' },
  { sanskrit: 'Purva Phalguni', malayalam: 'Pooram', deity: 'Bhaga' },
  { sanskrit: 'Uttara Phalguni', malayalam: 'Uthram', deity: 'Aryaman' },
  { sanskrit: 'Hasta', malayalam: 'Atham', deity: 'Savitr (Surya)' },
  { sanskrit: 'Chitra', malayalam: 'Chithira', deity: 'Vishwakarma' },
  { sanskrit: 'Swati', malayalam: 'Chothi', deity: 'Vayu' },
  { sanskrit: 'Vishakha', malayalam: 'Vishakham', deity: 'Indra–Agni' },
  { sanskrit: 'Anuradha', malayalam: 'Anizham', deity: 'Mitra' },
  { sanskrit: 'Jyeshtha', malayalam: 'Thrikketta', deity: 'Indra' },
  { sanskrit: 'Mula', malayalam: 'Moolam', deity: 'Nirriti' },
  { sanskrit: 'Purva Ashadha', malayalam: 'Pooradam', deity: 'Apas' },
  { sanskrit: 'Uttara Ashadha', malayalam: 'Uthradam', deity: 'Vishvedevas' },
  { sanskrit: 'Shravana', malayalam: 'Thiruvonam', deity: 'Vishnu' },
  { sanskrit: 'Dhanishta', malayalam: 'Avittam', deity: 'Vasus' },
  { sanskrit: 'Shatabhisha', malayalam: 'Chathayam', deity: 'Varuna' },
  { sanskrit: 'Purva Bhadrapada', malayalam: 'Poororuttathi', deity: 'Aja Ekapada' },
  { sanskrit: 'Uttara Bhadrapada', malayalam: 'Uthrattathi', deity: 'Ahir Budhnya' },
  { sanskrit: 'Revati', malayalam: 'Revathi', deity: 'Pushan' },
];

export const VARA_NAMES: ReadonlyArray<{ english: string; sanskrit: string; malayalam: string }> = [
  { english: 'Sunday', sanskrit: 'Ravivara', malayalam: 'Njayar' },
  { english: 'Monday', sanskrit: 'Somavara', malayalam: 'Thingal' },
  { english: 'Tuesday', sanskrit: 'Mangalavara', malayalam: 'Chovva' },
  { english: 'Wednesday', sanskrit: 'Budhavara', malayalam: 'Budhan' },
  { english: 'Thursday', sanskrit: 'Guruvara', malayalam: 'Vyazham' },
  { english: 'Friday', sanskrit: 'Shukravara', malayalam: 'Velli' },
  { english: 'Saturday', sanskrit: 'Shanivara', malayalam: 'Shani' },
];

const TITHI_NAMES: ReadonlyArray<string> = [
  'Prathama',
  'Dwitiya',
  'Tritiya',
  'Chaturthi',
  'Panchami',
  'Shashthi',
  'Saptami',
  'Ashtami',
  'Navami',
  'Dashami',
  'Ekadashi',
  'Dwadashi',
  'Trayodashi',
  'Chaturdashi',
];

// 0-indexed octant of daytime (sunrise -> sunset split into 8 equal parts), by JS weekday (0=Sun .. 6=Sat)
const RAHU_KALAM_OCTANT: readonly number[] = [7, 1, 6, 4, 5, 3, 2];
const GULIKA_KALAM_OCTANT: readonly number[] = [6, 5, 4, 3, 2, 1, 0];
const YAMAGANDAM_OCTANT: readonly number[] = [4, 3, 2, 1, 0, 6, 5];

export interface TimeWindow {
  startMinutes: number; // minutes from midnight local time (0..1440)
  endMinutes: number;
  startLabel: string;
  endLabel: string;
  status: 'upcoming' | 'active' | 'passed';
}

export interface DailyPanchangam {
  dateIso: string;
  displayDate: string;
  location: PanchangamLocation;
  vara: { english: string; sanskrit: string; malayalam: string };
  sunriseMinutes: number;
  sunsetMinutes: number;
  sunriseLabel: string;
  sunsetLabel: string;
  nakshatram: {
    index: number;
    sanskrit: string;
    malayalam: string;
    deity: string;
    pada: 1 | 2 | 3 | 4;
    nextSanskrit: string;
    nextMalayalam: string;
    changesDuringDay: boolean;
  };
  tithi: {
    number: number; // 1..30
    name: string;
    paksha: 'Shukla Paksha' | 'Krishna Paksha';
  };
  rahuKalam: TimeWindow;
  gulikaKalam: TimeWindow;
  yamagandam: TimeWindow;
  abhijitMuhurtam: TimeWindow;
  currentLocalMinutes: number;
  currentTimeLabel: string;
  daylightNote: string;
  moonSiderealDeg: number;
  moonRashiIndex: number;
  sunSiderealDeg: number;
  sunRashiIndex: number;
}

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

function normalizeDeg(deg: number): number {
  const m = deg % 360;
  return m < 0 ? m + 360 : m;
}

/** Formats minutes from midnight into crisp 12-hour clock label like "6:24 AM" */
export function formatMinutes12h(totalMinutes: number): string {
  const wrapped = ((Math.round(totalMinutes) % 1440) + 1440) % 1440;
  const h24 = Math.floor(wrapped / 60);
  const mins = wrapped % 60;
  const suffix = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(mins).padStart(2, '0')} ${suffix}`;
}

/** Extracts calendar year, month (1..12), day (1..31), weekday (0..6), and minutes from midnight in the target UTC offset. */
export function getLocalDateParts(date: Date, utcOffsetHours: number): {
  year: number;
  month: number;
  day: number;
  weekday: number;
  minutesOfDay: number;
} {
  const shiftedMs = date.getTime() + utcOffsetHours * 3600_000;
  const s = new Date(shiftedMs);
  return {
    year: s.getUTCFullYear(),
    month: s.getUTCMonth() + 1,
    day: s.getUTCDate(),
    weekday: s.getUTCDay(),
    minutesOfDay: s.getUTCHours() * 60 + s.getUTCMinutes(),
  };
}

/** Computes Julian Day (UTC) for a given calendar date and fractional UTC hour. */
export function toJulianDay(year: number, month: number, day: number, utcHour = 0): number {
  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);
  return (
    Math.floor(365.25 * (y + 4716)) +
    Math.floor(30.6001 * (m + 1)) +
    day +
    utcHour / 24 +
    b -
    1524.5
  );
}

/** Day of year (1..366) */
function getDayOfYear(year: number, month: number, day: number): number {
  const start = Date.UTC(year, 0, 1);
  const cur = Date.UTC(year, month - 1, day);
  return Math.floor((cur - start) / 86_400_000) + 1;
}

/**
 * NOAA approximate sunrise and sunset times in local minutes from midnight.
 * Accurate to within ~1–2 minutes for Kerala latitudes.
 */
export function computeSunriseSunsetMinutes(
  year: number,
  month: number,
  day: number,
  lat: number,
  lon: number,
  utcOffsetHours: number
): { sunrise: number; sunset: number } {
  const n = getDayOfYear(year, month, day);
  const gamma = ((2 * Math.PI) / 365) * (n - 1);

  const eqTime =
    229.18 *
    (0.000075 +
      0.001868 * Math.cos(gamma) -
      0.032077 * Math.sin(gamma) -
      0.014615 * Math.cos(2 * gamma) -
      0.040849 * Math.sin(2 * gamma));

  const decl =
    0.006918 -
    0.399912 * Math.cos(gamma) +
    0.070257 * Math.sin(gamma) -
    0.006758 * Math.cos(2 * gamma) +
    0.000907 * Math.sin(2 * gamma) -
    0.002697 * Math.cos(3 * gamma) +
    0.00148 * Math.sin(3 * gamma);

  const latRad = lat * DEG2RAD;
  const zenithRad = 90.833 * DEG2RAD; // atmospheric refraction + solar radius
  const cosHa = Math.cos(zenithRad) / (Math.cos(latRad) * Math.cos(decl)) - Math.tan(latRad) * Math.tan(decl);
  const clamped = Math.max(-1, Math.min(1, cosHa));
  const haDeg = Math.acos(clamped) * RAD2DEG;

  const solarNoonUtcMin = 720 - 4 * lon - eqTime;
  const sunrise = solarNoonUtcMin - haDeg * 4 + utcOffsetHours * 60;
  const sunset = solarNoonUtcMin + haDeg * 4 + utcOffsetHours * 60;

  return {
    sunrise: Math.max(0, Math.min(1439, sunrise)),
    sunset: Math.max(0, Math.min(1439, sunset)),
  };
}

/** Sun's apparent geocentric tropical ecliptic longitude (degrees). */
function getSunTropicalLongitude(jd: number): number {
  const t = (jd - 2451545.0) / 36525.0;
  const l0 = normalizeDeg(280.46646 + 36000.76983 * t + 0.0003032 * t * t);
  const m = normalizeDeg(357.52911 + 35999.05029 * t - 0.0001537 * t * t);
  const mRad = m * DEG2RAD;
  const c =
    (1.914602 - 0.004817 * t - 0.000014 * t * t) * Math.sin(mRad) +
    (0.019993 - 0.000101 * t) * Math.sin(2 * mRad) +
    0.000289 * Math.sin(3 * mRad);
  const sunTrue = l0 + c;
  const omega = 125.04 - 1934.136 * t;
  return normalizeDeg(sunTrue - 0.00569 - 0.00478 * Math.sin(omega * DEG2RAD));
}

/** Moon's geocentric tropical ecliptic longitude (degrees), truncated Meeus series (~0.1° accuracy). */
function getMoonTropicalLongitude(jd: number): number {
  const t = (jd - 2451545.0) / 36525.0;
  const lPrime = normalizeDeg(218.3164477 + 481267.88123421 * t - 0.0015786 * t * t);
  const d = normalizeDeg(297.8501921 + 445267.1114034 * t - 0.0018819 * t * t);
  const m = normalizeDeg(357.5291092 + 35999.0502909 * t - 0.0001536 * t * t);
  const mPrime = normalizeDeg(134.9633964 + 477198.8675055 * t + 0.0087414 * t * t);
  const f = normalizeDeg(93.272095 + 483202.0175233 * t - 0.0036539 * t * t);

  const dr = d * DEG2RAD;
  const mr = m * DEG2RAD;
  const mpr = mPrime * DEG2RAD;
  const fr = f * DEG2RAD;

  const lonCorr =
    6.288774 * Math.sin(mpr) +
    1.274027 * Math.sin(2 * dr - mpr) +
    0.658314 * Math.sin(2 * dr) +
    0.213618 * Math.sin(2 * mpr) -
    0.185116 * Math.sin(mr) -
    0.114332 * Math.sin(2 * fr) +
    0.058793 * Math.sin(2 * dr - 2 * mpr) +
    0.057066 * Math.sin(2 * dr - mr - mpr) +
    0.053322 * Math.sin(2 * dr + mpr) +
    0.045758 * Math.sin(2 * dr - mr) -
    0.040923 * Math.sin(mr - mpr) -
    0.03472 * Math.sin(dr) -
    0.030383 * Math.sin(mr + mpr) +
    0.015327 * Math.sin(2 * dr - 2 * fr) -
    0.012528 * Math.sin(mpr + 2 * fr) +
    0.01098 * Math.sin(mpr - 2 * fr);

  return normalizeDeg(lPrime + lonCorr);
}

/** Approximate Chitrapaksha (Lahiri) Ayanamsa in degrees for Nirayana conversion. */
export function getLahiriAyanamsa(jd: number): number {
  const t = (jd - 2451545.0) / 36525.0; // centuries since J2000.0
  // Mean Lahiri ayanamsa ~23.8531° at J2000.0, precessing at ~50.29"/year (1.39697°/century)
  return 23.8531 + 1.39697 * t;
}

function makeWindow(
  startMinutes: number,
  endMinutes: number,
  currentMinutes: number
): TimeWindow {
  const status: TimeWindow['status'] =
    currentMinutes < startMinutes
      ? 'upcoming'
      : currentMinutes <= endMinutes
        ? 'active'
        : 'passed';
  return {
    startMinutes,
    endMinutes,
    startLabel: formatMinutes12h(startMinutes),
    endLabel: formatMinutes12h(endMinutes),
    status,
  };
}

function resolveTithi(tropicalMoon: number, tropicalSun: number): DailyPanchangam['tithi'] {
  const elongation = normalizeDeg(tropicalMoon - tropicalSun);
  const idx = Math.floor(elongation / 12); // 0..29
  const num = idx + 1;
  if (idx < 14) {
    return { number: num, name: TITHI_NAMES[idx], paksha: 'Shukla Paksha' };
  }
  if (idx === 14) {
    return { number: 15, name: 'Purnima', paksha: 'Shukla Paksha' };
  }
  if (idx < 29) {
    return { number: num, name: TITHI_NAMES[idx - 15], paksha: 'Krishna Paksha' };
  }
  return { number: 30, name: 'Amavasya', paksha: 'Krishna Paksha' };
}

export function calculateDailyPanchangam(
  now: Date = new Date(),
  location: PanchangamLocation = PANCHANGAM_LOCATIONS[0]
): DailyPanchangam {
  const parts = getLocalDateParts(now, location.utcOffsetHours);
  const { sunrise, sunset } = computeSunriseSunsetMinutes(
    parts.year,
    parts.month,
    parts.day,
    location.lat,
    location.lon,
    location.utcOffsetHours
  );

  const dayLen = Math.max(60, sunset - sunrise);
  const octant = dayLen / 8;

  const rahuStart = sunrise + RAHU_KALAM_OCTANT[parts.weekday] * octant;
  const gulikaStart = sunrise + GULIKA_KALAM_OCTANT[parts.weekday] * octant;
  const yamaStart = sunrise + YAMAGANDAM_OCTANT[parts.weekday] * octant;

  // Abhijit Muhurtam: 8th of 15 daytime muhurtas, centered around local solar noon
  const muhurta = dayLen / 15;
  const abhijitStart = sunrise + 7 * muhurta;
  const abhijitEnd = sunrise + 8 * muhurta;

  // Evaluate Moon & Sun at local sunrise for the ruling Udaya Nakshatram & Tithi
  const sunriseUtcHour = sunrise / 60 - location.utcOffsetHours;
  const jdSunrise = toJulianDay(parts.year, parts.month, parts.day, sunriseUtcHour);
  const jdSunset = toJulianDay(parts.year, parts.month, parts.day, sunset / 60 - location.utcOffsetHours);

  const ayanamsa = getLahiriAyanamsa(jdSunrise);
  const moonTropSunrise = getMoonTropicalLongitude(jdSunrise);
  const sunTropSunrise = getSunTropicalLongitude(jdSunrise);
  const moonSiderealSunrise = normalizeDeg(moonTropSunrise - ayanamsa);
  const sunSiderealSunrise = normalizeDeg(sunTropSunrise - ayanamsa);
  const moonSiderealSunset = normalizeDeg(getMoonTropicalLongitude(jdSunset) - ayanamsa);
  const moonRashiIndex = Math.floor(moonSiderealSunrise / 30) % 12;
  const sunRashiIndex = Math.floor(sunSiderealSunrise / 30) % 12;

  const nakSpan = 360 / 27; // 13°20'
  const nakIndex = Math.floor(moonSiderealSunrise / nakSpan) % 27;
  const nextNakIndex = (nakIndex + 1) % 27;
  const sunsetNakIndex = Math.floor(moonSiderealSunset / nakSpan) % 27;
  const padaRaw = Math.floor((moonSiderealSunrise % nakSpan) / (nakSpan / 4)) + 1;
  const pada = Math.max(1, Math.min(4, padaRaw)) as 1 | 2 | 3 | 4;

  const nakEntry = NAKSHATRAMS[nakIndex];
  const nextNakEntry = NAKSHATRAMS[nextNakIndex];

  const dateIso = `${parts.year}-${String(parts.month).padStart(2, '0')}-${String(parts.day).padStart(2, '0')}`;
  const displayDate = new Date(Date.UTC(parts.year, parts.month - 1, parts.day)).toLocaleDateString('en-IN', {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const hours = Math.floor(dayLen / 60);
  const mins = Math.round(dayLen % 60);

  return {
    dateIso,
    displayDate,
    location,
    vara: VARA_NAMES[parts.weekday],
    sunriseMinutes: sunrise,
    sunsetMinutes: sunset,
    sunriseLabel: formatMinutes12h(sunrise),
    sunsetLabel: formatMinutes12h(sunset),
    nakshatram: {
      index: nakIndex,
      sanskrit: nakEntry.sanskrit,
      malayalam: nakEntry.malayalam,
      deity: nakEntry.deity,
      pada,
      nextSanskrit: nextNakEntry.sanskrit,
      nextMalayalam: nextNakEntry.malayalam,
      changesDuringDay: sunsetNakIndex !== nakIndex,
    },
    tithi: resolveTithi(moonTropSunrise, sunTropSunrise),
    rahuKalam: makeWindow(rahuStart, rahuStart + octant, parts.minutesOfDay),
    gulikaKalam: makeWindow(gulikaStart, gulikaStart + octant, parts.minutesOfDay),
    yamagandam: makeWindow(yamaStart, yamaStart + octant, parts.minutesOfDay),
    abhijitMuhurtam: makeWindow(abhijitStart, abhijitEnd, parts.minutesOfDay),
    currentLocalMinutes: parts.minutesOfDay,
    currentTimeLabel: formatMinutes12h(parts.minutesOfDay),
    daylightNote: `${hours}h ${String(mins).padStart(2, '0')}m daylight`,
    moonSiderealDeg: moonSiderealSunrise,
    moonRashiIndex,
    sunSiderealDeg: sunSiderealSunrise,
    sunRashiIndex,
  };
}
