import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Clock,
  Compass,
  Copy,
  Flame,
  HeartHandshake,
  Languages,
  Moon,
  Sparkles,
  Star,
  Sun,
} from 'lucide-react';
import { RashiCompatibilityCalculator } from './RashiCompatibilityCalculator';
import { NakshatraHoroscopePanel } from './NakshatraHoroscopePanel';
import {
  calculateDailyPanchangam,
  NAKSHATRAMS,
  PANCHANGAM_LOCATIONS,
} from '../utils/panchangamLogic';
import {
  calculateAllRashiPredictions,
  calculateTarabala,
  getNakshatramOptionLabel,
  getPrimaryRashiForNakshatram,
  KERALA_RASHIS,
  type TransitTone,
} from '../utils/rashiPhalamLogic';
import { PILGRIM_PROFILE_EVENT } from '../utils/pilgrimProfileHelpers';

const PREF_STORAGE_KEY = 'sacred_rashi_phalam_pref_v1';
const LOCATION_STORAGE_KEY = 'panchangam_location_v1';
const MALAYALAM_PREF_KEY = 'sacred_malayalam_script_v1';

interface SavedRashiPref {
  rashiIndex: number;
  birthNakshatramIndex: number | null;
}

interface DailyRashiPhalamWidgetProps {
  accentColor: string;
  defaultLocationId?: string;
}

function loadSavedPref(): SavedRashiPref {
  if (typeof window === 'undefined') return { rashiIndex: 0, birthNakshatramIndex: null };
  try {
    const raw = window.localStorage.getItem(PREF_STORAGE_KEY);
    if (!raw) return { rashiIndex: 0, birthNakshatramIndex: null };
    const parsed = JSON.parse(raw) as Partial<SavedRashiPref>;
    const rashiIndex =
      typeof parsed.rashiIndex === 'number' && parsed.rashiIndex >= 0 && parsed.rashiIndex < 12
        ? Math.floor(parsed.rashiIndex)
        : 0;
    const birthNakshatramIndex =
      typeof parsed.birthNakshatramIndex === 'number' &&
      parsed.birthNakshatramIndex >= 0 &&
      parsed.birthNakshatramIndex < 27
        ? Math.floor(parsed.birthNakshatramIndex)
        : null;
    return { rashiIndex, birthNakshatramIndex };
  } catch {
    return { rashiIndex: 0, birthNakshatramIndex: null };
  }
}

function toneMeta(tone: TransitTone): { label: string; dot: string; text: string; border: string; bg: string } {
  if (tone === 'auspicious') {
    return {
      label: 'Auspicious',
      dot: '#14532D',
      text: '#065F46',
      border: '#BBF7D0',
      bg: '#F0FDF4',
    };
  }
  if (tone === 'caution') {
    return {
      label: 'Mindful',
      dot: '#9B1C1C',
      text: '#991B1B',
      border: '#FECACA',
      bg: '#FEF2F2',
    };
  }
  return {
    label: 'Balanced',
    dot: '#B45309',
    text: '#92400E',
    border: '#FDE68A',
    bg: '#FFFBEB',
  };
}

function ScoreMeter({
  label,
  value,
  accentColor,
}: {
  label: string;
  value: number;
  accentColor: string;
}) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-[11px]">
        <span className="font-medium text-[#44403C] dark:text-[#D1C6B5]">{label}</span>
        <span className="font-semibold text-[#1C1917] dark:text-[#F5EDE0] tabular-nums">{value}/5</span>
      </div>
      <div className="flex items-center gap-1" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((step) => (
          <span
            key={step}
            className="h-1.5 flex-1 rounded-full transition-colors"
            style={{
              backgroundColor: step <= value ? accentColor : '#E5DDD0',
              opacity: step <= value ? 1 : 0.7,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function DailyRashiPhalamWidget({
  accentColor,
  defaultLocationId,
}: DailyRashiPhalamWidgetProps) {
  const [pref, setPref] = useState<SavedRashiPref>(() => loadSavedPref());
  const [showMalayalam, setShowMalayalam] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    try {
      const saved = window.localStorage.getItem(MALAYALAM_PREF_KEY);
      return saved !== 'false' && saved !== '0';
    } catch {
      return true;
    }
  });
  const [copied, setCopied] = useState(false);
  const [activeView, setActiveView] = useState<'daily' | 'nakshatra' | 'compatibility'>('daily');

  // Sync Malayalam toggle and saved birth star across widgets/tabs
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === MALAYALAM_PREF_KEY) {
        setShowMalayalam(e.newValue !== 'false' && e.newValue !== '0');
      }
      if (e.key === PREF_STORAGE_KEY) {
        setPref(loadSavedPref());
      }
    };
    const onProfileChange = () => {
      setPref(loadSavedPref());
      try {
        const saved = window.localStorage.getItem(MALAYALAM_PREF_KEY);
        if (saved !== null) {
          setShowMalayalam(saved !== 'false' && saved !== '0');
        }
      } catch {
        // ignore
      }
    };
    window.addEventListener('storage', onStorage);
    window.addEventListener(PILGRIM_PROFILE_EVENT, onProfileChange);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener(PILGRIM_PROFILE_EVENT, onProfileChange);
    };
  }, []);

  const locationId = useMemo(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = window.localStorage.getItem(LOCATION_STORAGE_KEY);
        if (saved && PANCHANGAM_LOCATIONS.some((l) => l.id === saved)) return saved;
      } catch {
        // ignore storage restrictions
      }
    }
    return defaultLocationId && PANCHANGAM_LOCATIONS.some((l) => l.id === defaultLocationId)
      ? defaultLocationId
      : PANCHANGAM_LOCATIONS[0].id;
  }, [defaultLocationId]);

  const activeLocation = useMemo(
    () => PANCHANGAM_LOCATIONS.find((l) => l.id === locationId) ?? PANCHANGAM_LOCATIONS[0],
    [locationId]
  );

  const panchangam = useMemo(
    () => calculateDailyPanchangam(new Date(), activeLocation),
    [activeLocation]
  );

  const predictions = useMemo(
    () => calculateAllRashiPredictions(panchangam),
    [panchangam]
  );

  const selectedPrediction = predictions[pref.rashiIndex] ?? predictions[0];
  const moonRashi = KERALA_RASHIS[panchangam.moonRashiIndex] ?? KERALA_RASHIS[0];
  const sunRashi = KERALA_RASHIS[panchangam.sunRashiIndex] ?? KERALA_RASHIS[0];

  const tarabala = useMemo(() => {
    if (pref.birthNakshatramIndex === null) return null;
    return calculateTarabala(pref.birthNakshatramIndex, panchangam.nakshatram.index);
  }, [pref.birthNakshatramIndex, panchangam.nakshatram.index]);

  const persistPref = (next: SavedRashiPref) => {
    setPref(next);
    try {
      window.localStorage.setItem(PREF_STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new CustomEvent(PILGRIM_PROFILE_EVENT, { detail: { key: PREF_STORAGE_KEY } }));
    } catch {
      // ignore quota errors
    }
  };

  const handleSelectRashi = (rashiIndex: number) => {
    persistPref({ ...pref, rashiIndex });
  };

  const handleBirthStarChange = (rawVal: string) => {
    if (!rawVal) {
      persistPref({ ...pref, birthNakshatramIndex: null });
      return;
    }
    const idx = Number(rawVal);
    if (!Number.isInteger(idx) || idx < 0 || idx > 26) return;
    // Also gently align Rashi to the star's primary moon sign for instant personalization
    persistPref({
      rashiIndex: getPrimaryRashiForNakshatram(idx),
      birthNakshatramIndex: idx,
    });
  };

  const toggleMalayalam = () => {
    setShowMalayalam((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(MALAYALAM_PREF_KEY, String(next));
        window.dispatchEvent(new CustomEvent(PILGRIM_PROFILE_EVENT, { detail: { key: MALAYALAM_PREF_KEY } }));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleCopySummary = async () => {
    const r = selectedPrediction.rashi;
    const lines = [
      `Daily Rashi Phalam — ${panchangam.displayDate}`,
      `${r.malayalamName} (${r.malayalamScript} / ${r.englishName})`,
      `Chandra Transit: House ${selectedPrediction.transitHouse} (${selectedPrediction.rule.sanskritLabel})`,
      tarabala ? `Tarabala: ${tarabala.name} (${tarabala.malayalam}) — ${tarabala.meaning}` : '',
      `Guidance: ${selectedPrediction.rule.headline}. ${selectedPrediction.rule.guidance}`,
      `Chant: ${r.defaultChant} (${r.defaultChantMalayalam})`,
      `Lucky Window (Abhijit): ${selectedPrediction.luckyWindowLabel}`,
      `Caution Window (Rahu Kalam): ${selectedPrediction.cautionWindowLabel}`,
      `Lucky Color: ${r.color} · Direction: ${r.direction} · Numbers: ${r.luckyNumbers.join(', ')}`,
    ].filter(Boolean);

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard blocked — ignore silently
    }
  };

  const activeTone = toneMeta(selectedPrediction.rule.tone);
  const tarabalaTone = tarabala ? toneMeta(tarabala.tone) : null;

  return (
    <section
      id="sec-rashi-phalam"
      aria-labelledby="rashi-phalam-heading"
      className="max-w-6xl w-full mx-auto px-4 sm:px-6 pb-14"
    >
      <div className="rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 overflow-hidden shadow-[0_10px_30px_-18px_rgba(28,25,23,0.16)]">
        {/* Header */}
        <div className="px-5 sm:px-7 py-5 border-b border-[#E5DDD0] dark:border-[#26324E] bg-[#FBF9F5]/80 dark:bg-[#0C111E]/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div
              className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: accentColor }}
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Kerala Jyotisha · Live Panchangam Transit</span>
            </div>
            <h2
              id="rashi-phalam-heading"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-tight"
            >
              Daily Malayalam Rashi Phalam
              {showMalayalam && (
                <span className="ml-2.5 font-malayalam text-lg sm:text-xl font-medium text-[#57534E] dark:text-[#ABA397]">
                  ദൈനിക രാശിഫലം
                </span>
              )}
            </h2>
            <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#ABA397] max-w-2xl">
              Personalized daily predictions for all 12 zodiac signs calculated from today’s Lahiri sidereal Moon transit (<em>Chandra Gochara</em>), Nakshatram, and Paksha.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleMalayalam}
              aria-pressed={showMalayalam}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:bg-[#EFE7DA] transition-colors"
            >
              <Languages className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} aria-hidden="true" />
              <span>{showMalayalam ? 'Malayalam: On' : 'Malayalam: Off'}</span>
            </button>
          </div>
        </div>

        {/* Live Sky Snapshot Strip */}
        <div className="px-5 sm:px-7 py-3 border-b border-[#E5DDD0] dark:border-[#26324E] bg-[#EFE8DA]/60 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#44403C] dark:text-[#D1C6B5]">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#1C1917] dark:text-[#F5EDE0]">
            <Moon className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} aria-hidden="true" />
            <span>
              Chandra Rashi:{' '}
              <strong className="font-semibold">{moonRashi.malayalamName}</strong>
              {showMalayalam && (
                <span className="ml-1 font-malayalam text-[#57534E] dark:text-[#ABA397]">{moonRashi.malayalamScript}</span>
              )}{' '}
              <span className="text-[#78716C] dark:text-[#8E877D] tabular-nums">
                ({(panchangam.moonSiderealDeg % 30).toFixed(1)}°)
              </span>
            </span>
          </span>

          <span className="inline-flex items-center gap-1.5">
            <Sun className="w-3.5 h-3.5 shrink-0 text-[#B45309]" aria-hidden="true" />
            <span>
              Surya Rashi: <strong className="font-medium text-[#1C1917] dark:text-[#F5EDE0]">{sunRashi.malayalamName}</strong>
              {showMalayalam && (
                <span className="ml-1 font-malayalam text-[#57534E] dark:text-[#ABA397]">{sunRashi.malayalamScript}</span>
              )}
            </span>
          </span>

          <span className="inline-flex items-center gap-1.5">
            <Star className="w-3.5 h-3.5 shrink-0 text-[#92400E] dark:text-[#FCD34D]" aria-hidden="true" />
            <span>
              Today’s Star: <strong className="font-medium text-[#1C1917] dark:text-[#F5EDE0]">{panchangam.nakshatram.malayalam}</strong> ({panchangam.nakshatram.sanskrit}, Pada {panchangam.nakshatram.pada})
            </span>
          </span>
        </div>

        {/* Mode Tabs: Daily Rashi Phalam | Rashi & Nakshatra Compatibility */}
        <div
          className="px-5 sm:px-7 pt-4 flex flex-wrap items-center gap-2 border-b border-[#E5DDD0]/80 dark:border-[#26324E]/80 bg-[#F4EFE6]/70 dark:bg-[#131B2E]/70"
          role="tablist"
          aria-label="Rashi Phalam views"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeView === 'daily'}
            onClick={() => setActiveView('daily')}
            className={`relative inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              activeView === 'daily' ? 'text-[#1C1917] dark:text-[#F5EDE0]' : 'text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB]'
            }`}
          >
            <Sparkles
              className="w-3.5 h-3.5 shrink-0"
              style={{ color: activeView === 'daily' ? accentColor : undefined }}
              aria-hidden="true"
            />
            <span>Daily Rashi Phalam</span>
            {activeView === 'daily' && (
              <span
                className="absolute inset-x-0 bottom-0 h-[2px] rounded-full"
                style={{ backgroundColor: accentColor }}
                aria-hidden="true"
              />
            )}
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeView === 'nakshatra'}
            onClick={() => setActiveView('nakshatra')}
            className={`relative inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              activeView === 'nakshatra' ? 'text-[#1C1917] dark:text-[#F5EDE0]' : 'text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB]'
            }`}
          >
            <Star
              className="w-3.5 h-3.5 shrink-0"
              style={{ color: activeView === 'nakshatra' ? accentColor : undefined }}
              aria-hidden="true"
            />
            <span>Nakshatra Horoscope (27 Stars)</span>
            {activeView === 'nakshatra' && (
              <span
                className="absolute inset-x-0 bottom-0 h-[2px] rounded-full"
                style={{ backgroundColor: accentColor }}
                aria-hidden="true"
              />
            )}
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeView === 'compatibility'}
            onClick={() => setActiveView('compatibility')}
            className={`relative inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              activeView === 'compatibility' ? 'text-[#1C1917] dark:text-[#F5EDE0]' : 'text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB]'
            }`}
          >
            <HeartHandshake
              className="w-3.5 h-3.5 shrink-0"
              style={{ color: activeView === 'compatibility' ? accentColor : undefined }}
              aria-hidden="true"
            />
            <span>Compatibility / Porutham</span>
            {activeView === 'compatibility' && (
              <span
                className="absolute inset-x-0 bottom-0 h-[2px] rounded-full"
                style={{ backgroundColor: accentColor }}
                aria-hidden="true"
              />
            )}
          </button>
        </div>

        <div className="p-5 sm:p-7 space-y-6">
          {activeView === 'compatibility' ? (
            <RashiCompatibilityCalculator
              accentColor={accentColor}
              showMalayalam={showMalayalam}
              panchangam={panchangam}
            />
          ) : activeView === 'nakshatra' ? (
            <NakshatraHoroscopePanel
              accentColor={accentColor}
              showMalayalam={showMalayalam}
              panchangam={panchangam}
              selectedStarIndex={pref.birthNakshatramIndex ?? panchangam.nakshatram.index}
              onSelectStar={(idx) =>
                persistPref({
                  rashiIndex: getPrimaryRashiForNakshatram(idx),
                  birthNakshatramIndex: idx,
                })
              }
            />
          ) : (
            <>
          {/* Personalize with Birth Star + 12 Rashi Grid */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#57534E] dark:text-[#ABA397]">
                Choose Your Rashi (Moon Sign)
              </p>
              <p className="text-xs text-[#78716C] dark:text-[#8E877D]">
                Or pick your Janma Nakshatram to calculate today’s personalized <em>Tarabala</em> star compatibility.
              </p>
            </div>

            <div className="w-full md:w-72 space-y-1">
              <label htmlFor="rashi-birth-star" className="block text-[11px] font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                Personalize by Janma Nakshatram
              </label>
              <select
                id="rashi-birth-star"
                value={pref.birthNakshatramIndex === null ? '' : String(pref.birthNakshatramIndex)}
                onChange={(e) => handleBirthStarChange(e.target.value)}
                className="w-full rounded-lg border border-[#CFC6B4] bg-[#FBF9F5] dark:bg-[#0C111E] px-3 py-2 text-xs text-[#1C1917] dark:text-[#F5EDE0] focus:outline-none focus:ring-2 focus:ring-[#1C1917]/20"
              >
                <option value="">Select birth star (optional)</option>
                {NAKSHATRAMS.map((n, idx) => (
                  <option key={n.sanskrit} value={idx}>
                    {getNakshatramOptionLabel(idx, showMalayalam)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 12 Zodiac Sign Selector Grid */}
          <div
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5"
            role="tablist"
            aria-label="Select Malayalam Zodiac Sign (Rashi)"
          >
            {predictions.map((pred) => {
              const active = pred.rashi.index === pref.rashiIndex;
              const tMeta = toneMeta(pred.rule.tone);
              return (
                <button
                  key={pred.rashi.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectRashi(pred.rashi.index)}
                  className={`text-left rounded-xl border px-3 py-2.5 transition-all duration-150 space-y-0.5 ${
                    active
                      ? 'bg-[#FBF9F5] dark:bg-[#0C111E] shadow-sm'
                      : 'bg-[#FBF9F5]/60 dark:bg-[#0C111E]/60 border-[#DED5C5] hover:bg-[#FBF9F5] hover:border-[#C2B59E]'
                  }`}
                  style={
                    active
                      ? { borderColor: accentColor, boxShadow: `0 0 0 1px ${accentColor}33` }
                      : undefined
                  }
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-base leading-none text-[#1C1917] dark:text-[#F5EDE0]" aria-hidden="true">
                      {pred.rashi.symbol}
                    </span>
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: tMeta.dot }}
                      title={pred.isChandrashtama ? 'Chandrashtama caution' : tMeta.label}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-xs font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-tight truncate">
                    {pred.rashi.malayalamName}
                  </p>
                  {showMalayalam && (
                    <p className="font-malayalam text-[11px] text-[#57534E] dark:text-[#ABA397] leading-tight truncate">
                      {pred.rashi.malayalamScript}
                    </p>
                  )}
                  <p className="text-[10px] text-[#78716C] dark:text-[#8E877D] truncate">{pred.rashi.englishName}</p>
                </button>
              );
            })}
          </div>

          {/* Active Rashi Prediction Panel */}
          <div className="rounded-xl border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] p-5 sm:p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-[#E5DDD0] dark:border-[#26324E] pb-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="text-2xl leading-none" aria-hidden="true">
                    {selectedPrediction.rashi.symbol}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-tight">
                    {selectedPrediction.rashi.malayalamName}
                    {showMalayalam && (
                      <span className="ml-2 font-malayalam text-xl font-medium text-[#57534E] dark:text-[#ABA397]">
                        {selectedPrediction.rashi.malayalamScript}
                      </span>
                    )}
                  </h3>
                  <span
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[11px] font-semibold"
                    style={{
                      color: activeTone.text,
                      borderColor: activeTone.border,
                      backgroundColor: activeTone.bg,
                    }}
                  >
                    {selectedPrediction.isChandrashtama ? (
                      <AlertTriangle className="w-3 h-3 shrink-0" aria-hidden="true" />
                    ) : null}
                    {selectedPrediction.isChandrashtama
                      ? 'Chandrashtama'
                      : `${activeTone.label} · House ${selectedPrediction.transitHouse}`}
                  </span>
                </div>
                <p className="text-xs text-[#57534E] dark:text-[#ABA397]">
                  {selectedPrediction.rashi.englishName} ({selectedPrediction.rashi.sanskritName}) · Ruled by{' '}
                  <strong className="font-medium text-[#1C1917] dark:text-[#F5EDE0]">{selectedPrediction.rashi.lord}</strong> ·{' '}
                  {selectedPrediction.rule.sanskritLabel}
                  {showMalayalam && (
                    <span className="ml-1.5 font-malayalam">({selectedPrediction.rule.malayalamLabel})</span>
                  )}
                </p>
              </div>

              <button
                type="button"
                onClick={() => void handleCopySummary()}
                className="self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6] dark:bg-[#131B2E] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:bg-[#EAE2D3] transition-colors shrink-0"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-[#14532D] dark:text-[#6EE7B7] shrink-0" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#57534E] dark:text-[#ABA397] shrink-0" aria-hidden="true" />
                )}
                <span>{copied ? 'Copied' : 'Copy Prediction'}</span>
              </button>
            </div>

            {/* Optional Personalized Tarabala Banner */}
            {tarabala && tarabalaTone && pref.birthNakshatramIndex !== null && (
              <div
                className="rounded-lg border px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                style={{
                  backgroundColor: tarabalaTone.bg,
                  borderColor: tarabalaTone.border,
                  color: tarabalaTone.text,
                }}
              >
                <div className="space-y-0.5">
                  <p className="font-semibold">
                    Personalized Tarabala: {tarabala.name}
                    {showMalayalam && (
                      <span className="ml-1.5 font-malayalam font-medium">{tarabala.malayalam}</span>
                    )}
                  </p>
                  <p className="opacity-90">{tarabala.meaning}</p>
                </div>
                <span className="text-[11px] font-medium whitespace-nowrap shrink-0">
                  {NAKSHATRAMS[pref.birthNakshatramIndex]?.malayalam} → {panchangam.nakshatram.malayalam}
                </span>
              </div>
            )}

            {/* Main Guidance + 4 Area Meters */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 space-y-3">
                <p className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-snug">
                  {selectedPrediction.rule.headline}
                </p>
                {showMalayalam && (
                  <p className="font-malayalam text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed bg-[#F4EFE6]/70 dark:bg-[#131B2E]/70 border border-[#E5DDD0] dark:border-[#26324E] rounded-lg px-3.5 py-2.5">
                    {selectedPrediction.rule.malayalamSummary}
                  </p>
                )}
                <p className="text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">
                  {selectedPrediction.rule.guidance}
                </p>
                <p className="text-xs text-[#78716C] dark:text-[#8E877D]">{selectedPrediction.pakshaNote}</p>

                {/* Devotional Remedy & Chant */}
                <div className="rounded-lg border border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/65 dark:bg-[#131B2E]/65 p-3.5 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider" style={{ color: accentColor }}>
                    <Flame className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Today’s Pariharam &amp; Sacred Chant</span>
                  </div>
                  <p className="text-xs text-[#1C1917] dark:text-[#F5EDE0] leading-relaxed">
                    {selectedPrediction.rule.remedyNote} Honour{' '}
                    <strong>{selectedPrediction.rashi.remedyDeity}</strong>.
                  </p>
                  <p className="text-xs font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    “{selectedPrediction.rashi.defaultChant}”
                    {showMalayalam && (
                      <span className="ml-2 font-malayalam font-medium text-[#57534E] dark:text-[#ABA397]">
                        {selectedPrediction.rashi.defaultChantMalayalam}
                      </span>
                    )}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <div className="rounded-lg border border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/50 dark:bg-[#131B2E]/50 p-4 space-y-3">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#78716C] dark:text-[#8E877D]">
                    Daily Alignment Ratings
                  </p>
                  <ScoreMeter
                    label="Career & Dharma"
                    value={selectedPrediction.rule.careerScore}
                    accentColor={accentColor}
                  />
                  <ScoreMeter
                    label="Family & Harmony"
                    value={selectedPrediction.rule.harmonyScore}
                    accentColor={accentColor}
                  />
                  <ScoreMeter
                    label="Health & Vitality"
                    value={selectedPrediction.rule.healthScore}
                    accentColor={accentColor}
                  />
                  <ScoreMeter
                    label="Devotion & Inner Peace"
                    value={selectedPrediction.rule.devotionScore}
                    accentColor={accentColor}
                  />
                </div>

                <dl className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-lg border border-[#E5DDD0] dark:border-[#26324E] bg-[#FBF9F5] dark:bg-[#0C111E] p-3 space-y-0.5">
                    <dt className="text-[10px] uppercase tracking-wider font-semibold text-[#78716C] dark:text-[#8E877D] flex items-center gap-1">
                      <Clock className="w-3 h-3 shrink-0 text-[#14532D] dark:text-[#6EE7B7]" aria-hidden="true" />
                      Auspicious Slot
                    </dt>
                    <dd className="font-semibold text-[#065F46] dark:text-[#6EE7B7] tabular-nums">
                      {selectedPrediction.luckyWindowLabel}
                    </dd>
                  </div>

                  <div className="rounded-lg border border-[#E5DDD0] dark:border-[#26324E] bg-[#FBF9F5] dark:bg-[#0C111E] p-3 space-y-0.5">
                    <dt className="text-[10px] uppercase tracking-wider font-semibold text-[#78716C] dark:text-[#8E877D] flex items-center gap-1">
                      <Clock className="w-3 h-3 shrink-0 text-[#9B1C1C] dark:text-[#F87171]" aria-hidden="true" />
                      Rahu Kalam
                    </dt>
                    <dd className="font-semibold text-[#991B1B] dark:text-[#FCA5A5] tabular-nums">
                      {selectedPrediction.cautionWindowLabel}
                    </dd>
                  </div>

                  <div className="rounded-lg border border-[#E5DDD0] dark:border-[#26324E] bg-[#FBF9F5] dark:bg-[#0C111E] p-3 space-y-0.5">
                    <dt className="text-[10px] uppercase tracking-wider font-semibold text-[#78716C] dark:text-[#8E877D]">
                      Lucky Colour
                    </dt>
                    <dd className="font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                      {selectedPrediction.rashi.color}
                      {showMalayalam && (
                        <span className="block font-malayalam text-[11px] font-normal text-[#57534E] dark:text-[#ABA397]">
                          {selectedPrediction.rashi.colorMalayalam}
                        </span>
                      )}
                    </dd>
                  </div>

                  <div className="rounded-lg border border-[#E5DDD0] dark:border-[#26324E] bg-[#FBF9F5] dark:bg-[#0C111E] p-3 space-y-0.5">
                    <dt className="text-[10px] uppercase tracking-wider font-semibold text-[#78716C] dark:text-[#8E877D] flex items-center gap-1">
                      <Compass className="w-3 h-3 shrink-0 text-[#78716C] dark:text-[#8E877D]" aria-hidden="true" />
                      Direction &amp; Numbers
                    </dt>
                    <dd className="font-semibold text-[#1C1917] dark:text-[#F5EDE0] tabular-nums">
                      {selectedPrediction.rashi.direction} · {selectedPrediction.rashi.luckyNumbers.join(', ')}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          <p className="text-[11px] text-[#78716C] dark:text-[#8E877D] leading-relaxed">
            Computed locally for {panchangam.displayDate} ({activeLocation.label}) using classical Kerala Chandra Gochara (Moon transit) and Tarabala principles. Intended for devotional reflection and traditional guidance.
          </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
