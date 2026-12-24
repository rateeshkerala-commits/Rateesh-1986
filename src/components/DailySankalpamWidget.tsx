import { useEffect, useMemo, useState } from 'react';
import {
  Bell,
  Check,
  Copy,
  Flame,
  Flower2,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { calculateDailyPanchangam, PANCHANGAM_LOCATIONS } from '../utils/panchangamLogic';
import { recitationAudio } from '../utils/recitationAudio';

const SANKALPAM_STORAGE_KEY = 'muchilot_daily_sankalpam_v1';

interface FlowerOption {
  id: 'chethi' | 'lotus' | 'jasmine' | 'marigold';
  name: string;
  localName: string;
  color: string;
  petalBg: string;
  meaning: string;
}

const SACRED_FLOWERS: ReadonlyArray<FlowerOption> = [
  {
    id: 'chethi',
    name: 'Red Chethi',
    localName: 'Thechi Poovu',
    color: '#B91C1C',
    petalBg: '#FEE2E2',
    meaning: 'Beloved offering of Muchilot Bhagavathi for fearless grace',
  },
  {
    id: 'lotus',
    name: 'Sacred Lotus',
    localName: 'Thamara',
    color: '#BE185D',
    petalBg: '#FCE7F3',
    meaning: 'Purity of heart, discernment, and serene devotion',
  },
  {
    id: 'jasmine',
    name: 'White Jasmine',
    localName: 'Mullapoo',
    color: '#78716C',
    petalBg: '#F5F5F4',
    meaning: 'Gentle humility, peaceful speech, and family harmony',
  },
  {
    id: 'marigold',
    name: 'Golden Marigold',
    localName: 'Chendumalli',
    color: '#B45309',
    petalBg: '#FEF3C7',
    meaning: 'Auspicious light, gratitude, and abundant goodwill',
  },
];

const PRESET_INTENTIONS: ReadonlyArray<{ id: string; label: string; pledge: string }> = [
  {
    id: 'satya',
    label: 'Satya & Gentle Speech',
    pledge: 'speak with quiet truth, patience, and kindness in every conversation today',
  },
  {
    id: 'annadanam',
    label: 'Annadanam & Sharing',
    pledge: 'share nourishment, warmth, or timely help with someone in need today',
  },
  {
    id: 'lamp',
    label: 'Evening Nilavilakku',
    pledge: 'light the evening lamp with gratitude and offer a calm prayer for all beings',
  },
  {
    id: 'japa',
    label: '108× Devi Nama Japa',
    pledge: 'set aside quiet moments to chant “Amme Bhagavathi Saranam” with steady focus',
  },
  {
    id: 'family',
    label: 'Peace & Forgiveness',
    pledge: 'release lingering resentment and bring calm understanding within my family',
  },
  {
    id: 'elders',
    label: 'Respect & Seva',
    pledge: 'honour elders, care for nature, and act humbly without seeking praise',
  },
];

interface OfferedPetal {
  id: number;
  flowerId: FlowerOption['id'];
  offsetX: number;
}

interface StoredSankalpam {
  dateIso: string;
  devoteeName: string;
  familyPlace: string;
  intentionId: string;
  customIntention: string;
  sealed: boolean;
  todayOfferings: Record<FlowerOption['id'], number>;
  totalLifetimeFlowers: number;
  lastSealedDate: string | null;
  streakDays: number;
}

const EMPTY_COUNTS: Record<FlowerOption['id'], number> = {
  chethi: 0,
  lotus: 0,
  jasmine: 0,
  marigold: 0,
};

function loadStored(todayIso: string): StoredSankalpam {
  const fallback: StoredSankalpam = {
    dateIso: todayIso,
    devoteeName: '',
    familyPlace: '',
    intentionId: PRESET_INTENTIONS[0].id,
    customIntention: '',
    sealed: false,
    todayOfferings: { ...EMPTY_COUNTS },
    totalLifetimeFlowers: 0,
    lastSealedDate: null,
    streakDays: 0,
  };
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(SANKALPAM_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<StoredSankalpam>;
    const isSameDay = parsed.dateIso === todayIso;
    return {
      dateIso: todayIso,
      devoteeName: typeof parsed.devoteeName === 'string' ? parsed.devoteeName : '',
      familyPlace: typeof parsed.familyPlace === 'string' ? parsed.familyPlace : '',
      intentionId:
        typeof parsed.intentionId === 'string' &&
        PRESET_INTENTIONS.some((p) => p.id === parsed.intentionId)
          ? parsed.intentionId
          : PRESET_INTENTIONS[0].id,
      customIntention:
        isSameDay && typeof parsed.customIntention === 'string' ? parsed.customIntention : '',
      sealed: isSameDay ? Boolean(parsed.sealed) : false,
      todayOfferings:
        isSameDay && parsed.todayOfferings
          ? {
              chethi: Number(parsed.todayOfferings.chethi) || 0,
              lotus: Number(parsed.todayOfferings.lotus) || 0,
              jasmine: Number(parsed.todayOfferings.jasmine) || 0,
              marigold: Number(parsed.todayOfferings.marigold) || 0,
            }
          : { ...EMPTY_COUNTS },
      totalLifetimeFlowers: Number(parsed.totalLifetimeFlowers) || 0,
      lastSealedDate: typeof parsed.lastSealedDate === 'string' ? parsed.lastSealedDate : null,
      streakDays: Number(parsed.streakDays) || 0,
    };
  } catch {
    return fallback;
  }
}

interface DailySankalpamWidgetProps {
  defaultName?: string | null;
}

export function DailySankalpamWidget({ defaultName }: DailySankalpamWidgetProps) {
  const kannurLocation = useMemo(
    () => PANCHANGAM_LOCATIONS.find((l) => l.id === 'kannur') ?? PANCHANGAM_LOCATIONS[0],
    []
  );
  const panchangam = useMemo(
    () => calculateDailyPanchangam(new Date(), kannurLocation),
    [kannurLocation]
  );

  const [state, setState] = useState<StoredSankalpam>(() => {
    const initial = loadStored(panchangam.dateIso);
    if (!initial.devoteeName && defaultName) {
      return { ...initial, devoteeName: defaultName };
    }
    return initial;
  });

  const [soundEnabled, setSoundEnabled] = useState(true);
  const [copied, setCopied] = useState(false);
  const [petals, setPetals] = useState<OfferedPetal[]>([]);
  const [petalSeq, setPetalSeq] = useState(0);

  useEffect(() => {
    try {
      window.localStorage.setItem(SANKALPAM_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const activePreset =
    PRESET_INTENTIONS.find((p) => p.id === state.intentionId) ?? PRESET_INTENTIONS[0];

  const todayTotalFlowers =
    state.todayOfferings.chethi +
    state.todayOfferings.lotus +
    state.todayOfferings.jasmine +
    state.todayOfferings.marigold;

  const finalIntentionText = state.customIntention.trim() || activePreset.pledge;
  const resolvedName = state.devoteeName.trim() || 'a humble devotee';
  const placeClause = state.familyPlace.trim() ? ` of ${state.familyPlace.trim()}` : '';

  const generatedSankalpam = `Amme Bhagavathi Saranam. On this auspicious ${panchangam.vara.malayalam} (${panchangam.vara.english}), ${panchangam.tithi.paksha} ${panchangam.tithi.name}, ${panchangam.nakshatram.malayalam} Nakshatram, I, ${resolvedName}${placeClause}, bow before Sri Muchilot Bhagavathi Amma and resolve to ${finalIntentionText}. Lokāḥ Samastāḥ Sukhino Bhavantu.`;

  const handleSealSankalpam = () => {
    const alreadySealedToday = state.lastSealedDate === panchangam.dateIso;
    const yesterdayDate = new Date();
    yesterdayDate.setDate(yesterdayDate.getDate() - 1);
    const yesterdayIso = calculateDailyPanchangam(yesterdayDate, kannurLocation).dateIso;

    const nextStreak = alreadySealedToday
      ? state.streakDays
      : state.lastSealedDate === yesterdayIso
        ? state.streakDays + 1
        : 1;

    setState((prev) => ({
      ...prev,
      sealed: true,
      lastSealedDate: panchangam.dateIso,
      streakDays: nextStreak,
    }));

    if (soundEnabled) {
      recitationAudio.playTempleBell(0.18);
    }
  };

  const handleOfferFlower = (flower: FlowerOption) => {
    setState((prev) => ({
      ...prev,
      todayOfferings: {
        ...prev.todayOfferings,
        [flower.id]: prev.todayOfferings[flower.id] + 1,
      },
      totalLifetimeFlowers: prev.totalLifetimeFlowers + 1,
    }));

    const nextId = petalSeq + 1;
    setPetalSeq(nextId);
    const offsetX = ((nextId * 37) % 120) - 60;
    setPetals((prev) => [...prev.slice(-7), { id: nextId, flowerId: flower.id, offsetX }]);
    window.setTimeout(() => {
      setPetals((prev) => prev.filter((p) => p.id !== nextId));
    }, 1150);

    if (soundEnabled) {
      recitationAudio.playTempleBell(0.11);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedSankalpam);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const handleResetToday = () => {
    setState((prev) => ({
      ...prev,
      sealed: false,
      customIntention: '',
      todayOfferings: { ...EMPTY_COUNTS },
    }));
  };

  const offeredTypesPresent = SACRED_FLOWERS.filter((f) => state.todayOfferings[f.id] > 0);

  return (
    <section
      id="sec-sankalpam"
      aria-labelledby="sankalpam-heading"
      className="border-t border-[#E5DDD0] dark:border-[#26324E] pt-12 lg:pt-16"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-2 inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            Daily Sankalpam &amp; Pushpanjali
          </p>
          <h2
            id="sankalpam-heading"
            className="font-serif text-3xl lg:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] text-balance"
          >
            Set Today’s Devotional Resolution &amp; Offer Flowers
          </h2>
          <p className="text-sm text-[#57534E] dark:text-[#ABA397] mt-2 max-w-2xl leading-relaxed">
            Compose a quiet daily intention guided by today’s{' '}
            <strong className="font-medium text-[#1C1917] dark:text-[#F5EDE0]">
              {panchangam.nakshatram.malayalam} Nakshatram
            </strong>{' '}
            and <strong className="font-medium text-[#1C1917] dark:text-[#F5EDE0]">{panchangam.tithi.name}</strong>,
            then offer sacred blossoms at the digital brass uruli. Saved privately on this device.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start md:self-end">
          <button
            type="button"
            onClick={() => setSoundEnabled((s) => !s)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6] dark:bg-[#131B2E] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 transition-colors whitespace-nowrap"
          >
            {soundEnabled ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#9B1C1C] dark:text-[#F87171]" />
                Bell Sound On
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 text-[#57534E] dark:text-[#ABA397]" />
                Muted
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleResetToday}
            aria-label="Reset today's Sankalpam and flower tray"
            className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] text-xs font-medium text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left 7 Cols: Daily Sankalpam Generator */}
        <div className="lg:col-span-7 rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/85 dark:bg-[#12192B]/85 p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-xs">
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor="sankalpam-name"
                  className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1.5"
                >
                  Your Name (optional)
                </label>
                <input
                  id="sankalpam-name"
                  type="text"
                  maxLength={60}
                  value={state.devoteeName}
                  onChange={(e) =>
                    setState((prev) => ({ ...prev, devoteeName: e.target.value, sealed: false }))
                  }
                  placeholder="e.g., Meera Nair"
                  className="w-full px-3.5 py-2 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] placeholder:text-[#A8A29E] focus:border-[#9B1C1C] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="sankalpam-place"
                  className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1.5"
                >
                  Tharavad / City (optional)
                </label>
                <input
                  id="sankalpam-place"
                  type="text"
                  maxLength={60}
                  value={state.familyPlace}
                  onChange={(e) =>
                    setState((prev) => ({ ...prev, familyPlace: e.target.value, sealed: false }))
                  }
                  placeholder="e.g., Payyanur, Kannur"
                  className="w-full px-3.5 py-2 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] placeholder:text-[#A8A29E] focus:border-[#9B1C1C] focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-medium text-[#44403C] dark:text-[#D1C6B5]">Choose a Daily Resolution Focus</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {PRESET_INTENTIONS.map((item) => {
                  const active = state.intentionId === item.id && !state.customIntention.trim();
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        setState((prev) => ({
                          ...prev,
                          intentionId: item.id,
                          customIntention: '',
                          sealed: false,
                        }))
                      }
                      className={`px-3 py-2 rounded-lg border text-xs font-medium text-left transition-colors ${
                        active
                          ? 'bg-[#9B1C1C] border-[#9B1C1C] text-[#FBF9F5]'
                          : 'bg-[#F4EFE6]/80 dark:bg-[#131B2E]/80 border-[#E5DDD0] dark:border-[#26324E] text-[#292524] dark:text-[#EAE0D0] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="sankalpam-custom"
                className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1.5"
              >
                Or Write Your Own Personal Intention
              </label>
              <input
                id="sankalpam-custom"
                type="text"
                maxLength={180}
                value={state.customIntention}
                onChange={(e) =>
                  setState((prev) => ({ ...prev, customIntention: e.target.value, sealed: false }))
                }
                placeholder="e.g., spend 15 minutes reading Thottam verses with my children"
                className="w-full px-3.5 py-2 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] placeholder:text-[#A8A29E] focus:border-[#9B1C1C] focus:outline-none"
              />
            </div>

            {/* Generated Sankalpam Statement */}
            <div className="rounded-xl border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 p-5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#9B1C1C] dark:text-[#F87171] font-semibold">
                <span className="uppercase tracking-[0.14em]">Generated Daily Sankalpam</span>
                {state.sealed && (
                  <span className="inline-flex items-center gap-1 text-[#065F46] dark:text-[#6EE7B7]">
                    <Check className="w-3.5 h-3.5" />
                    Sealed for Today
                  </span>
                )}
              </div>
              <p className="font-serif italic text-lg sm:text-xl leading-relaxed text-[#1C1917] dark:text-[#F5EDE0]">
                “{generatedSankalpam}”
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E5DDD0] dark:border-[#26324E]">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleSealSankalpam}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] text-sm font-medium hover:bg-[#332E2A] dark:hover:bg-[#304067] transition-colors whitespace-nowrap"
              >
                {state.sealed ? (
                  <>
                    <Check className="w-4 h-4 text-[#FDE68A]" />
                    Intention Sealed
                  </>
                ) : (
                  <>
                    <Bell className="w-4 h-4 text-[#FDE68A]" />
                    Seal Today’s Sankalpam
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6] dark:bg-[#131B2E] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 transition-colors whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#065F46] dark:text-[#6EE7B7]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy Prayer
                  </>
                )}
              </button>
            </div>

            {state.streakDays > 0 && (
              <p className="text-xs text-[#57534E] dark:text-[#ABA397] tabular-nums">
                Daily Streak:{' '}
                <strong className="text-[#9B1C1C] dark:text-[#F87171] font-semibold">
                  {state.streakDays} {state.streakDays === 1 ? 'day' : 'days'}
                </strong>
              </p>
            )}
          </div>
        </div>

        {/* Right 5 Cols: Sacred Online Flower Offering (Pushpanjali) */}
        <div className="lg:col-span-5 rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 p-6 sm:p-7 flex flex-col justify-between gap-5 shadow-xs">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#9B1C1C] dark:text-[#F87171] font-semibold">
                  Virtual Pushpanjali
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] mt-0.5">
                  Offer Sacred Flowers
                </h3>
              </div>
              <div className="text-right tabular-nums shrink-0">
                <p className="font-serif text-2xl font-semibold text-[#9B1C1C] dark:text-[#F87171] leading-none">
                  {todayTotalFlowers}
                </p>
                <p className="text-[10px] text-[#57534E] dark:text-[#ABA397] mt-0.5">offered today</p>
              </div>
            </div>

            {/* Interactive Sacred Lamp & Brass Uruli Offering Tray */}
            <div className="relative h-44 rounded-xl border border-[#D6CEBE] dark:border-[#344263] bg-gradient-to-b from-[#2A1B16] via-[#3A1E19] to-[#231411] overflow-hidden flex flex-col items-center justify-end pb-5 px-4">
              {/* Warm sanctum lamp glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full bg-[#F59E0B]/20 blur-2xl animate-aura-breathe"
              />

              {/* Falling / Offered Floating Petals */}
              <AnimatePresence>
                {petals.map((p) => {
                  const fl = SACRED_FLOWERS.find((x) => x.id === p.flowerId) ?? SACRED_FLOWERS[0];
                  return (
                    <motion.span
                      key={p.id}
                      aria-hidden="true"
                      initial={{ opacity: 0, y: -64, x: p.offsetX, scale: 0.7, rotate: -18 }}
                      animate={{ opacity: 1, y: 8, x: p.offsetX * 0.4, scale: 1.05, rotate: 12 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                      style={{ color: fl.color, backgroundColor: fl.petalBg }}
                      className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full flex items-center justify-center shadow-md"
                    >
                      <Flower2 className="w-4 h-4" />
                    </motion.span>
                  );
                })}
              </AnimatePresence>

              {/* Glowing Brass Nilavilakku Emblem */}
              <div className="relative z-10 flex flex-col items-center mb-3">
                <Flame
                  aria-hidden="true"
                  className="w-7 h-7 text-[#FBBF24] fill-[#F59E0B] animate-flame-flicker drop-shadow-[0_0_12px_rgba(251,191,36,0.75)]"
                />
                <span className="text-[10px] tracking-[0.18em] uppercase text-[#FDE68A]/90 mt-1">
                  Amme Bhagavathi Saranam
                </span>
              </div>

              {/* Brass Uruli Rim & Accumulated Offerings */}
              <div className="relative z-10 w-full max-w-[260px] rounded-full border border-[#D97706]/60 bg-[#78350F]/45 px-3 py-1.5 min-h-[34px] flex items-center justify-center flex-wrap gap-1.5">
                {offeredTypesPresent.length === 0 ? (
                  <span className="text-[11px] text-[#FEF3C7]/70 italic">
                    Tap any blossom below to offer
                  </span>
                ) : (
                  offeredTypesPresent.map((fl) => (
                    <span
                      key={fl.id}
                      style={{ backgroundColor: fl.petalBg, color: fl.color }}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold tabular-nums shadow-xs"
                    >
                      <Flower2 className="w-3 h-3" />
                      {state.todayOfferings[fl.id]}
                    </span>
                  ))
                )}
              </div>
            </div>

            {/* 2x2 Flower Offering Buttons */}
            <div className="grid grid-cols-2 gap-2.5">
              {SACRED_FLOWERS.map((fl) => (
                <button
                  key={fl.id}
                  type="button"
                  onClick={() => handleOfferFlower(fl)}
                  title={fl.meaning}
                  className="p-3 rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/90 dark:bg-[#12192B]/90 hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 active:scale-[0.98] transition-all text-left flex items-center gap-2.5 cursor-pointer group"
                >
                  <span
                    style={{ backgroundColor: fl.petalBg, color: fl.color }}
                    className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-transform group-hover:scale-105"
                  >
                    <Flower2 className="w-4.5 h-4.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-tight truncate">
                      {fl.name}
                    </p>
                    <p className="text-[10px] text-[#57534E] dark:text-[#ABA397] truncate">{fl.localName}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <p className="text-[11px] text-[#57534E] dark:text-[#ABA397] pt-3 border-t border-[#D6CEBE] dark:border-[#344263] tabular-nums">
            Total flowers offered in this browser:{' '}
            <strong className="text-[#1C1917] dark:text-[#F5EDE0]">{state.totalLifetimeFlowers}</strong>
          </p>
        </div>
      </div>
    </section>
  );
}
