import { useEffect, useMemo, useState } from 'react';
import {
  Bell,
  Check,
  Music,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AYYAPPA_INVOCATIONS } from '../data/ayyappaDirectoryData';
import type { ForumLanguage } from '../lib/firebase';
import {
  advanceJapaBead,
  createInitialJapaMalaState,
  MALA_TOTAL_BEADS,
  type JapaMalaState,
} from '../utils/poojaRitualLogic';
import { recitationAudio } from '../utils/recitationAudio';
import { transliterateIast } from '../utils/indicTransliterator';

const VRATHAM_STORAGE_KEY = 'ayyappa_mandala_vratham_v1';
const MALA_STORAGE_KEY = 'ayyappa_saranam_mala_v1';
const IRUMUDI_STORAGE_KEY = 'ayyappa_irumudi_v1';
const MALAYALAM_SCRIPT_KEY = 'sacred_malayalam_script_v1';

const MANDALA_DAYS = 41;
const VISUAL_BEADS = 36;
const RING_RADIUS = 72;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const DAILY_VRATHAM_VOWS: ReadonlyArray<{ id: string; label: string; detail: string }> = [
  { id: 'vow-bath', label: 'Dawn & Dusk Sacred Bath', detail: 'Purify body and mind before lighting the home lamp.' },
  { id: 'vow-saranam', label: 'Morning & Evening Saranaghosham', detail: 'Chant “Swamiye Saranam Ayyappa” with steady devotion.' },
  { id: 'vow-attire', label: 'Simple Black, Blue, or Ochre Attire', detail: 'Signifies humility, equality, and renunciation of ego.' },
  { id: 'vow-sattvic', label: 'Simple Sattvic Vegetarian Meals', detail: 'Avoid alcohol, tobacco, and harsh food habits throughout.' },
  { id: 'vow-brahmacharya', label: 'Brahmacharya & Mindful Restraint', detail: 'Cultivate inner stillness, truthfulness, and self-mastery.' },
  { id: 'vow-ahimsa', label: 'Ahimsa & Gentle Speech', detail: 'Treat every being as Ayyappa — free from anger or harshness.' },
  { id: 'vow-mala', label: 'Wearing Tulasi or Rudraksha Mala', detail: 'Quiet reminder of the 41-day Mandala vow.' },
  { id: 'vow-lamp', label: 'Lighting the Nilavilakku / Home Lamp', detail: 'Offer a small prayer and dedicate goodwill to all pilgrims.' },
];

const MUNMUDI_ITEMS: ReadonlyArray<string> = [
  'Ghee-filled sacred coconut (Neyy Thenga)',
  'Two plain coconuts for Ganapathy & Maligappuram',
  'Betel leaves, arecanut & auspicious coins (Kanikka)',
  'Turmeric powder, kumkum & vibhuti',
  'Raw rice (Pachari) for Annadanam & offering',
  'Camphor, incense sticks & sandalwood paste',
  'Jaggery, aval (beaten rice) & malar (puffed rice)',
];

const PINMUDI_ITEMS: ReadonlyArray<string> = [
  'Reusable steel water bottle (plastic-free trek)',
  'Simple spare dhoti, towel & warm night shawl',
  'Basic first-aid, bandages & personal medicines',
  'Small flashlight / headlamp for dawn hill climb',
  'Cloth bag for wet items and waste carry-back',
  'Offline copy of Virtual-Q ticket & TDB helplines',
  'Light dry snacks & oral hydration salts',
];

const AYYAPPA_HYMNS: ReadonlyArray<{
  id: string;
  label: string;
  sanskritTitle: string;
  lines: ReadonlyArray<string>;
  meaning: string;
  note: string;
  droneBaseHz: number;
  melodyPattern: ReadonlyArray<number>;
}> = [
  {
    id: 'dhyana',
    label: 'Dhyana Sloka',
    sanskritTitle: 'भूतनाथ सदानन्द सर्वभूतदयापर',
    lines: [
      'Bhūtanātha sadānanda',
      'Sarvabhūta dayāpara',
      'Rakṣa rakṣa mahābāho',
      'Śāstre tubhyaṁ namo namaḥ',
    ],
    meaning:
      'O Lord of all beings, embodiment of eternal bliss and compassion for every living creature — protect us, O mighty-armed Dharma Sastha. Salutations to You again and again.',
    note: 'Recited at the start of Mandala Vratham prayers and evening Bhajan sandhya.',
    droneBaseHz: 130.81,
    melodyPattern: [0, 2, 4, 7, 9, 7, 4, 0],
  },
  {
    id: 'harivarasanam',
    label: 'Harivarasanam (Opening)',
    sanskritTitle: 'हरिवरासनं विश्वमोहनम्',
    lines: [
      'Harivarāsanaṁ viśvamohanaṁ',
      'Haridadhīśvaraṁ ārādhyapādukam',
      'Arivimardanaṁ nityanartanaṁ',
      'Hariharātmajaṁ devam āśraye',
    ],
    meaning:
      'I take refuge in the radiant Lord Hariharatmaja (son of Hari and Hara), seated on the cosmic throne, enchanting the universe, worshipped by all, vanquisher of inner enemies, ever serene in divine dance.',
    note: 'Opening stanza of the sacred eight-verse lullaby composed by Kambankudi Kulathu Sastrikal and sung each night as the Sabarimala Sannidhanam sanctum closes.',
    droneBaseHz: 146.83,
    melodyPattern: [0, 4, 7, 11, 12, 11, 7, 4, 0],
  },
  {
    id: 'saranam-cadence',
    label: 'Saranaghosham',
    sanskritTitle: 'സ്വാമിയേ ശരണം അയ്യപ്പാ',
    lines: [
      'Swāmiye śaraṇam Ayyappā',
      'Hariharasutane śaraṇam Ayyappā',
      'Kāntimala vāsane śaraṇam Ayyappā',
      'Maṇikaṇṭha bhagavāne śaraṇam Ayyappā',
      'Pathineṭṭām paḍi vāsane śaraṇam Ayyappā',
      'Sabari girīśane śaraṇam Ayyappā',
    ],
    meaning:
      'We take refuge in You, Lord Ayyappa — son of Hari and Hara, radiant dweller of Kantimala and Sabari hills, wearer of the golden bell, presiding over the eighteen sacred steps.',
    note: 'Traditional call-and-response chant recited during 41-day Mandala gatherings, Irumudi Kattu, and the climb from Pamba to Sannidhanam.',
    droneBaseHz: 130.81,
    melodyPattern: [0, 2, 5, 7, 5, 2, 0],
  },
];

interface MandalaVrathamData {
  startDate: string;
  completedDays: number[];
  dailyChecklist: string[];
  reflectionNote: string;
}

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function loadJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

interface AyyappaPracticeSuiteProps {
  preferredLanguage: ForumLanguage;
}

export function AyyappaPracticeSuite({ preferredLanguage }: AyyappaPracticeSuiteProps) {
  const invocation = AYYAPPA_INVOCATIONS[preferredLanguage] ?? AYYAPPA_INVOCATIONS.English;

  // --- 41-Day Mandala Vratham (localStorage only) ---
  const [vratham, setVratham] = useState<MandalaVrathamData>(() =>
    loadJson<MandalaVrathamData>(VRATHAM_STORAGE_KEY, {
      startDate: getTodayIso(),
      completedDays: [],
      dailyChecklist: ['vow-saranam'],
      reflectionNote: '',
    }),
  );
  const [confirmResetVratham, setConfirmResetVratham] = useState(false);

  // --- 108-Bead Saranam Japa Mala (localStorage only) ---
  const [mala, setMala] = useState<JapaMalaState>(() =>
    loadJson<JapaMalaState>(MALA_STORAGE_KEY, createInitialJapaMalaState()),
  );
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [pulseKey, setPulseKey] = useState(0);

  // --- Harivarasanam & Saranam Reflection Card ---
  const [activeHymnId, setActiveHymnId] = useState<string>(AYYAPPA_HYMNS[0].id);
  const [showMalayalamScript, setShowMalayalamScript] = useState<boolean>(() => {
    if (preferredLanguage === 'Malayalam') return true;
    return loadJson<boolean>(MALAYALAM_SCRIPT_KEY, true);
  });

  useEffect(() => {
    if (preferredLanguage === 'Malayalam') {
      setShowMalayalamScript(true);
    }
  }, [preferredLanguage]);

  const toggleMalayalamScript = () => {
    setShowMalayalamScript((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(MALAYALAM_SCRIPT_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  // --- Irumudi Kattu Checklist (localStorage only) ---
  const [checkedIrumudi, setCheckedIrumudi] = useState<string[]>(() =>
    loadJson<string[]>(IRUMUDI_STORAGE_KEY, []),
  );

  // Persist strictly to Ayyappa localStorage keys (zero Firestore mixing)
  useEffect(() => {
    try {
      window.localStorage.setItem(VRATHAM_STORAGE_KEY, JSON.stringify(vratham));
    } catch {
      // ignore storage quota errors
    }
  }, [vratham]);

  useEffect(() => {
    try {
      window.localStorage.setItem(MALA_STORAGE_KEY, JSON.stringify(mala));
    } catch {
      // ignore storage quota errors
    }
  }, [mala]);

  useEffect(() => {
    try {
      window.localStorage.setItem(IRUMUDI_STORAGE_KEY, JSON.stringify(checkedIrumudi));
    } catch {
      // ignore storage quota errors
    }
  }, [checkedIrumudi]);

  const activeHymn = useMemo(
    () => AYYAPPA_HYMNS.find((h) => h.id === activeHymnId) ?? AYYAPPA_HYMNS[0],
    [activeHymnId],
  );

  const completedCount = vratham.completedDays.length;
  const vrathamPercent = Math.round((completedCount / MANDALA_DAYS) * 100);
  const nextRecommendedDay = useMemo(() => {
    const done = new Set(vratham.completedDays);
    for (let d = 1; d <= MANDALA_DAYS; d += 1) {
      if (!done.has(d)) return d;
    }
    return MANDALA_DAYS;
  }, [vratham.completedDays]);

  const toggleDay = (day: number) => {
    setConfirmResetVratham(false);
    setVratham((prev) => {
      const exists = prev.completedDays.includes(day);
      const nextDays = exists
        ? prev.completedDays.filter((d) => d !== day)
        : [...prev.completedDays, day].sort((a, b) => a - b);
      return { ...prev, completedDays: nextDays };
    });
  };

  const markNextDay = () => {
    setConfirmResetVratham(false);
    if (completedCount >= MANDALA_DAYS) return;
    toggleDay(nextRecommendedDay);
  };

  const toggleVow = (id: string) => {
    setVratham((prev) => {
      const exists = prev.dailyChecklist.includes(id);
      return {
        ...prev,
        dailyChecklist: exists
          ? prev.dailyChecklist.filter((v) => v !== id)
          : [...prev.dailyChecklist, id],
      };
    });
  };

  const resetVratham = () => {
    if (!confirmResetVratham) {
      setConfirmResetVratham(true);
      return;
    }
    setVratham({
      startDate: getTodayIso(),
      completedDays: [],
      dailyChecklist: [],
      reflectionNote: '',
    });
    setConfirmResetVratham(false);
  };

  const handleChantTap = () => {
    const next = advanceJapaBead(mala);
    setMala(next);
    setPulseKey((k) => k + 1);

    if (!soundEnabled) return;
    if (next.lastMilestone === 'complete') {
      recitationAudio.playTempleBell(0.22);
    } else if (next.lastMilestone) {
      recitationAudio.playTempleBell(0.14);
    } else {
      recitationAudio.playSwaraNote(130.81, (next.beadCount % 5) * 2, 0.25);
    }
  };

  const playHymnCadence = () => {
    if (!soundEnabled) return;
    recitationAudio.playTempleBell(0.16);
    activeHymn.melodyPattern.slice(0, 4).forEach((semi, idx) => {
      window.setTimeout(() => {
        recitationAudio.playSwaraNote(activeHymn.droneBaseHz, semi, 0.35);
      }, 220 + idx * 360);
    });
  };

  const toggleIrumudiItem = (item: string) => {
    setCheckedIrumudi((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item],
    );
  };

  const totalIrumudi = MUNMUDI_ITEMS.length + PINMUDI_ITEMS.length;
  const progressRatio = mala.beadCount / MALA_TOTAL_BEADS;
  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - progressRatio);
  const activeVisualBeads = Math.round(progressRatio * VISUAL_BEADS);

  const milestoneText =
    mala.lastMilestone === 'complete'
      ? `108 Saranam Mala Complete · ${invocation}`
      : mala.lastMilestone === 'three-quarter'
      ? '81 Beads Reached · Three-Quarter Mala'
      : mala.lastMilestone === 'half'
      ? '54 Beads Reached · Half Mala'
      : mala.lastMilestone === 'quarter'
      ? '27 Beads Reached · Quarter Mala'
      : invocation;

  return (
    <div className="space-y-12">
      {/* Header + Local-Only Notice */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E5DDD0] dark:border-[#26324E]">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[#14532D] dark:text-[#6EE7B7] font-semibold mb-2">
            Sabarimala Sadhana · Stored Privately On This Device
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] text-balance">
            41-Day Mandala Vratham, Saranam Mala &amp; Irumudi Guide
          </h2>
          <p className="text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed max-w-2xl mt-2">
            Keep your personal Mandala vow, 108-bead <em>Saranaghosham</em> count, daily
            observances, and <em>Irumudi Kattu</em> checklist strictly on your own device — separate
            from every other deity page and database.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSoundEnabled((s) => !s)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6] dark:bg-[#131B2E] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#14532D] dark:hover:border-[#6EE7B7]/70 self-start sm:self-end whitespace-nowrap shrink-0"
        >
          {soundEnabled ? (
            <>
              <Volume2 className="w-3.5 h-3.5 text-[#14532D] dark:text-[#6EE7B7]" />
              Bell &amp; Swara Sound On
            </>
          ) : (
            <>
              <VolumeX className="w-3.5 h-3.5 text-[#57534E] dark:text-[#ABA397]" />
              Sound Muted
            </>
          )}
        </button>
      </div>

      {/* Primary Practice Grid: 41-Day Mandala Vratham (7 cols) + 108-Bead Mala (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* 41-Day Mandala Vratham Tracker */}
        <section className="lg:col-span-7 rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/90 dark:bg-[#12192B]/90 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5DDD0] dark:border-[#26324E] pb-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#14532D] dark:text-[#6EE7B7] font-semibold mb-1">
                Mandala Kala Vow
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                41-Day Mandala Vratham Tracker
              </h3>
            </div>
            <div className="text-left sm:text-right tabular-nums">
              <p className="font-serif text-2xl font-semibold text-[#14532D] dark:text-[#6EE7B7]">
                {completedCount} <span className="text-base text-[#57534E] dark:text-[#ABA397] font-normal">/ {MANDALA_DAYS} Days</span>
              </p>
              <p className="text-xs text-[#57534E] dark:text-[#ABA397]">{vrathamPercent}% completed</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="h-2.5 w-full rounded-full bg-[#EFE9DD] dark:bg-[#1A243C] overflow-hidden">
              <div
                className="h-full bg-[#14532D] transition-all duration-300"
                style={{ width: `${vrathamPercent}%` }}
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="inline-flex items-center gap-2 text-xs text-[#57534E] dark:text-[#ABA397]">
                <span>Start Date:</span>
                <input
                  type="date"
                  value={vratham.startDate}
                  onChange={(e) => setVratham((prev) => ({ ...prev, startDate: e.target.value }))}
                  className="px-2.5 py-1 rounded-md border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] text-[#1C1917] dark:text-[#F5EDE0] text-xs focus:border-[#14532D] focus:outline-none tabular-nums"
                />
              </label>
              <div className="flex items-center gap-2">
                {completedCount < MANDALA_DAYS && (
                  <button
                    type="button"
                    onClick={markNextDay}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#14532D] text-[#FBF9F5] text-xs font-medium hover:bg-[#0F3F22] transition-colors whitespace-nowrap"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Mark Day {nextRecommendedDay}
                  </button>
                )}
                <button
                  type="button"
                  onClick={resetVratham}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6] dark:bg-[#131B2E] text-xs font-medium text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB] hover:border-[#14532D] dark:hover:border-[#6EE7B7]/70 transition-colors whitespace-nowrap"
                >
                  <RotateCcw className="w-3 h-3" />
                  {confirmResetVratham ? 'Confirm Reset' : 'Reset'}
                </button>
              </div>
            </div>
          </div>

          {/* 41-Day Interactive Grid */}
          <div className="grid grid-cols-7 sm:grid-cols-10 md:grid-cols-11 gap-1.5">
            {Array.from({ length: MANDALA_DAYS }, (_, idx) => {
              const day = idx + 1;
              const isDone = vratham.completedDays.includes(day);
              const isNext = !isDone && day === nextRecommendedDay && completedCount < MANDALA_DAYS;
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => toggleDay(day)}
                  aria-pressed={isDone}
                  aria-label={`Day ${day} ${isDone ? 'completed' : 'not completed'}`}
                  className={`h-9 rounded-lg text-xs font-semibold tabular-nums transition-colors border ${
                    isDone
                      ? 'bg-[#14532D] border-[#14532D] text-[#FBF9F5]'
                      : isNext
                      ? 'bg-[#FEF3C7] border-[#B45309] text-[#1C1917] dark:text-[#F5EDE0]'
                      : 'bg-[#FBF9F5] dark:bg-[#0C111E] border-[#E5DDD0] dark:border-[#26324E] text-[#44403C] dark:text-[#D1C6B5] hover:border-[#14532D] dark:hover:border-[#6EE7B7]/70'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          {/* Daily Observance Checklist */}
          <div className="pt-4 border-t border-[#E5DDD0] dark:border-[#26324E] space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <h4 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                Daily Vratham Observances
              </h4>
              <span className="text-xs text-[#57534E] dark:text-[#ABA397] tabular-nums">
                {vratham.dailyChecklist.length} / {DAILY_VRATHAM_VOWS.length} selected
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {DAILY_VRATHAM_VOWS.map((vow) => {
                const checked = vratham.dailyChecklist.includes(vow.id);
                return (
                  <button
                    key={vow.id}
                    type="button"
                    onClick={() => toggleVow(vow.id)}
                    className={`p-3 rounded-xl border text-left transition-colors flex items-start gap-2.5 ${
                      checked
                        ? 'bg-[#F0F7F2] border-[#14532D]'
                        : 'bg-[#FBF9F5] dark:bg-[#0C111E] border-[#E5DDD0] dark:border-[#26324E] hover:border-[#14532D] dark:hover:border-[#6EE7B7]/70'
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-4 h-4 rounded shrink-0 flex items-center justify-center border ${
                        checked
                          ? 'bg-[#14532D] border-[#14532D] text-[#FBF9F5]'
                          : 'border-[#B8AE9C] bg-[#FFFFFF] dark:bg-[#12192B]'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3" />}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                        {vow.label}
                      </span>
                      <span className="block text-[11px] text-[#57534E] dark:text-[#ABA397] leading-snug mt-0.5">
                        {vow.detail}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Personal Sankalpa / Reflection Note */}
          <div className="pt-4 border-t border-[#E5DDD0] dark:border-[#26324E] space-y-2">
            <label
              htmlFor="ayyappa-reflection-note"
              className="block font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F5EDE0]"
            >
              Personal Sankalpa &amp; Pilgrimage Note
            </label>
            <textarea
              id="ayyappa-reflection-note"
              rows={3}
              maxLength={600}
              value={vratham.reflectionNote}
              onChange={(e) =>
                setVratham((prev) => ({ ...prev, reflectionNote: e.target.value }))
              }
              placeholder="Write your Mandala prayer intention, Guruswamy notes, or travel reminders..."
              className="w-full rounded-xl border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] p-3 text-sm text-[#1C1917] dark:text-[#F5EDE0] placeholder:text-[#A8A29E] focus:border-[#14532D] focus:outline-none"
            />
            <p className="text-[11px] text-[#57534E] dark:text-[#ABA397]">
              Auto-saved locally in this browser. Never shared or mixed with other deity records.
            </p>
          </div>
        </section>

        {/* Right 5 Cols: Digital 108-Bead Saranam Japa Mala + Harivarasanam Card */}
        <div className="lg:col-span-5 space-y-6">
          {/* 108-Bead Saranam Japa Mala */}
          <section className="rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 p-5 sm:p-6 space-y-5 shadow-xs">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#14532D] dark:text-[#6EE7B7] font-semibold">
                  Digital 108-Bead Saranaghosham
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] mt-0.5">
                  Saranam Japa Mala
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setMala(createInitialJapaMalaState())}
                aria-label="Reset 108-bead Saranam Japa Mala"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] text-xs font-medium text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB] hover:border-[#14532D] dark:hover:border-[#6EE7B7]/70 transition-colors shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>

            <div className="relative flex items-center justify-center py-2">
              <div className="relative w-48 h-48 flex items-center justify-center">
                <svg
                  viewBox="0 0 180 180"
                  className="w-full h-full -rotate-90"
                  aria-hidden="true"
                >
                  <circle
                    cx="90"
                    cy="90"
                    r={RING_RADIUS}
                    fill="none"
                    stroke="#E5DDD0"
                    strokeWidth="4"
                  />
                  <circle
                    cx="90"
                    cy="90"
                    r={RING_RADIUS}
                    fill="none"
                    stroke="#14532D"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray={RING_CIRCUMFERENCE}
                    strokeDashoffset={strokeDashoffset}
                    className="transition-[stroke-dashoffset] duration-200 ease-out"
                  />
                  {Array.from({ length: VISUAL_BEADS }, (_, idx) => {
                    const angle = (idx / VISUAL_BEADS) * 2 * Math.PI;
                    const cx = 90 + RING_RADIUS * Math.cos(angle);
                    const cy = 90 + RING_RADIUS * Math.sin(angle);
                    const lit = idx < activeVisualBeads;
                    const isQuarter = idx % 9 === 0 && lit;
                    return (
                      <circle
                        key={idx}
                        cx={cx}
                        cy={cy}
                        r={isQuarter ? 4 : lit ? 3.2 : 2.3}
                        fill={isQuarter ? '#B45309' : lit ? '#14532D' : '#C7BBA8'}
                      />
                    );
                  })}
                </svg>

                <AnimatePresence>
                  {pulseKey > 0 && (
                    <motion.span
                      key={pulseKey}
                      aria-hidden="true"
                      initial={{ opacity: 0.55, scale: 0.88 }}
                      animate={{ opacity: 0, scale: 1.25 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45, ease: 'easeOut' }}
                      className="pointer-events-none absolute w-28 h-28 rounded-full border border-[#14532D]/60"
                    />
                  )}
                </AnimatePresence>

                <button
                  type="button"
                  onClick={handleChantTap}
                  className="absolute w-28 h-28 rounded-full bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] hover:bg-[#332E2A] dark:hover:bg-[#304067] active:scale-95 transition-all duration-150 flex flex-col items-center justify-center p-2 text-center shadow-md cursor-pointer"
                >
                  <span className="text-2xl font-serif font-semibold tabular-nums leading-none">
                    {mala.beadCount}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-[#FDE68A] mt-1">
                    of {MALA_TOTAL_BEADS} Beads
                  </span>
                  <span className="text-[11px] font-medium text-[#E7DFD3] mt-1 leading-tight">
                    Chant Saranam
                  </span>
                </button>
              </div>
            </div>

            <div className="pt-2 border-t border-[#D6CEBE] dark:border-[#344263] flex flex-col gap-1 text-center">
              <p className="text-xs font-medium text-[#14532D] dark:text-[#6EE7B7]">{milestoneText}</p>
              <p className="text-xs text-[#57534E] dark:text-[#ABA397] tabular-nums">
                Completed Malas: <strong className="text-[#1C1917] dark:text-[#F5EDE0]">{mala.malaCount}</strong>
              </p>
            </div>
          </section>

          {/* Harivarasanam & Saranam Reflection Card */}
          <section className="rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/90 dark:bg-[#12192B]/90 p-5 sm:p-6 space-y-4 shadow-xs">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#14532D] dark:text-[#6EE7B7] font-semibold">
                  Daily Recitation &amp; Contemplation
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                  Harivarasanam &amp; Dhyanam
                </h3>
              </div>
              <button
                type="button"
                onClick={() => recitationAudio.playTempleBell(0.2)}
                aria-label="Ring Sabarimala brass temple bell"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6] dark:bg-[#131B2E] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#B45309] shrink-0"
              >
                <Bell className="w-3.5 h-3.5 text-[#B45309]" />
                Bell
              </button>
            </div>

            <div className="p-1 rounded-xl bg-[#EFE9DD] dark:bg-[#1A243C] flex flex-wrap gap-1">
              {AYYAPPA_HYMNS.map((hymn) => (
                <button
                  key={hymn.id}
                  type="button"
                  onClick={() => setActiveHymnId(hymn.id)}
                  className={`flex-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-colors whitespace-nowrap ${
                    activeHymnId === hymn.id
                      ? 'bg-[#FFFFFF] dark:bg-[#12192B] text-[#14532D] dark:text-[#6EE7B7] shadow-xs'
                      : 'text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB]'
                  }`}
                >
                  {hymn.label}
                </button>
              ))}
            </div>

            <div className="rounded-xl bg-[#F4EFE6]/85 dark:bg-[#131B2E]/85 border border-[#E5DDD0] dark:border-[#26324E] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-[#B45309] font-medium">
                  {showMalayalamScript
                    ? transliterateIast(activeHymn.lines[0], 'malayalam')
                    : activeHymn.sanskritTitle}
                </p>
                <button
                  type="button"
                  aria-pressed={showMalayalamScript}
                  onClick={toggleMalayalamScript}
                  className={`px-2.5 py-1 rounded-md border text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                    showMalayalamScript
                      ? 'bg-[#14532D] border-[#14532D] text-[#FBF9F5]'
                      : 'bg-[#FFFFFF] dark:bg-[#12192B] border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#14532D] dark:hover:border-[#6EE7B7]/70'
                  }`}
                >
                  {showMalayalamScript ? 'മലയാളം ലിപി ✓' : 'Read in മലയാളം'}
                </button>
              </div>
              {showMalayalamScript ? (
                <div className="space-y-2.5">
                  <div className="space-y-1.5 font-[var(--font-malayalam)] text-xl leading-relaxed text-[#1C1917] dark:text-[#F5EDE0]">
                    {activeHymn.lines.map((line) => (
                      <p key={line}>{transliterateIast(line, 'malayalam')}</p>
                    ))}
                  </div>
                  <div className="space-y-0.5 font-serif text-sm leading-snug text-[#57534E] dark:text-[#ABA397] italic border-t border-[#E5DDD0] dark:border-[#26324E] pt-2">
                    {activeHymn.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-1 font-serif text-xl leading-snug text-[#1C1917] dark:text-[#F5EDE0] italic">
                  {activeHymn.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              )}
              <p className="text-xs text-[#44403C] dark:text-[#D1C6B5] leading-relaxed border-t border-[#D6CEBE] dark:border-[#344263] pt-2.5">
                {activeHymn.meaning}
              </p>
              <p className="text-[11px] text-[#57534E] dark:text-[#ABA397] leading-relaxed">{activeHymn.note}</p>
              <button
                type="button"
                onClick={playHymnCadence}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#14532D] text-[#FBF9F5] text-xs font-medium hover:bg-[#0F3F22] transition-colors"
              >
                <Music className="w-3.5 h-3.5" />
                Play Gentle Swara Cadence
              </button>
            </div>
          </section>
        </div>
      </div>

      {/* Irumudi Kattu Preparation Checklist */}
      <section className="rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/90 dark:bg-[#12192B]/90 p-6 sm:p-8 space-y-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5DDD0] dark:border-[#26324E] pb-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#14532D] dark:text-[#6EE7B7] font-semibold mb-1">
              Pallikettu · Two-Compartment Pilgrimage Bundle
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
              Irumudi Kattu Preparation Checklist
            </h3>
            <p className="text-xs sm:text-sm text-[#44403C] dark:text-[#D1C6B5] mt-1">
              Traditional items differ subtly by region and Guruswamy lineage — always confirm
              specific offerings with your family or pilgrimage group.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs font-semibold text-[#14532D] dark:text-[#6EE7B7] tabular-nums">
              {checkedIrumudi.length} / {totalIrumudi} prepared
            </span>
            {checkedIrumudi.length > 0 && (
              <button
                type="button"
                onClick={() => setCheckedIrumudi([])}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6] dark:bg-[#131B2E] text-xs font-medium text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB]"
              >
                <RotateCcw className="w-3 h-3" />
                Clear
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <h4 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
              Munmudi — Sacred Front Bundle
            </h4>
            <div className="space-y-2">
              {MUNMUDI_ITEMS.map((item) => {
                const checked = checkedIrumudi.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleIrumudiItem(item)}
                    className={`w-full p-3 rounded-xl border text-left transition-colors flex items-center gap-3 ${
                      checked
                        ? 'bg-[#F0F7F2] border-[#14532D]'
                        : 'bg-[#FBF9F5] dark:bg-[#0C111E] border-[#E5DDD0] dark:border-[#26324E] hover:border-[#14532D] dark:hover:border-[#6EE7B7]/70'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded shrink-0 flex items-center justify-center border ${
                        checked
                          ? 'bg-[#14532D] border-[#14532D] text-[#FBF9F5]'
                          : 'border-[#B8AE9C] bg-[#FFFFFF] dark:bg-[#12192B]'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3" />}
                    </span>
                    <span
                      className={`text-xs sm:text-sm ${
                        checked ? 'text-[#14532D] dark:text-[#6EE7B7] font-medium line-through' : 'text-[#1C1917] dark:text-[#F5EDE0]'
                      }`}
                    >
                      {item}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
              Pinmudi — Trek &amp; Forest Essentials
            </h4>
            <div className="space-y-2">
              {PINMUDI_ITEMS.map((item) => {
                const checked = checkedIrumudi.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleIrumudiItem(item)}
                    className={`w-full p-3 rounded-xl border text-left transition-colors flex items-center gap-3 ${
                      checked
                        ? 'bg-[#F0F7F2] border-[#14532D]'
                        : 'bg-[#FBF9F5] dark:bg-[#0C111E] border-[#E5DDD0] dark:border-[#26324E] hover:border-[#14532D] dark:hover:border-[#6EE7B7]/70'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded shrink-0 flex items-center justify-center border ${
                        checked
                          ? 'bg-[#14532D] border-[#14532D] text-[#FBF9F5]'
                          : 'border-[#B8AE9C] bg-[#FFFFFF] dark:bg-[#12192B]'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3" />}
                    </span>
                    <span
                      className={`text-xs sm:text-sm ${
                        checked ? 'text-[#14532D] dark:text-[#6EE7B7] font-medium line-through' : 'text-[#1C1917] dark:text-[#F5EDE0]'
                      }`}
                    >
                      {item}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
