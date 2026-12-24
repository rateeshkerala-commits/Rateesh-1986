import { useCallback, useEffect, useRef, useState } from 'react';
import { Bell, Flame, Flower2, Sparkles, StepForward } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { IMAGES, POOJA_STAGE_LABELS } from '../data/muchilotGuideData';
import type { PoojaOfferingType, PoojaStage } from '../lib/firebase';
import { recitationAudio } from '../utils/recitationAudio';
import {
  getRitualStageIndex,
  getRitualStagePercent,
  RITUAL_STAGES_ORDER,
} from '../utils/poojaRitualLogic';

interface DigitalPoojaAltarProps {
  sessionTitle: string;
  currentStage: PoojaStage;
  diyaCount: number;
  flowerCount: number;
  saranamCount: number;
  canAdvanceStage: boolean;
  submittingOffering: PoojaOfferingType | null;
  onOffer: (type: PoojaOfferingType, defaultPrayer: string) => Promise<void>;
  onAdvanceStage?: () => Promise<void>;
}

interface PetalParticle {
  id: number;
  startX: number;
  peakY: number;
  driftX: number;
  endY: number;
  size: number;
  delay: number;
  duration: number;
  color: string;
  accentColor: string;
  rotateStart: number;
  rotateEnd: number;
  shape: 'teardrop' | 'hibiscus' | 'jasmine';
}

interface EmberParticle {
  id: number;
  originX: number;
  originY: number;
  driftX: number;
  midDriftX: number;
  riseY: number;
  size: number;
  delay: number;
  duration: number;
  color: string;
  glow: string;
}

interface RippleWave {
  id: number;
  originX: string;
  originY: string;
  maxScale: number;
  delay: number;
  duration: number;
  borderColor: string;
  glowColor: string;
  baseSize: number;
}

const FLOWER_PALETTE = [
  { color: '#DC2626', accentColor: '#FCA5A5', shape: 'teardrop' as const },
  { color: '#B91C1C', accentColor: '#FDBA74', shape: 'hibiscus' as const },
  { color: '#F59E0B', accentColor: '#FEF3C7', shape: 'teardrop' as const },
  { color: '#EA580C', accentColor: '#FED7AA', shape: 'hibiscus' as const },
  { color: '#FFFBEB', accentColor: '#FDE68A', shape: 'jasmine' as const },
  { color: '#E11D48', accentColor: '#FECDD3', shape: 'teardrop' as const },
];

const EMBER_COLORS = [
  { color: '#FEF3C7', glow: 'rgba(251, 191, 36, 0.9)' },
  { color: '#FDE68A', glow: 'rgba(245, 158, 11, 0.85)' },
  { color: '#FDBA74', glow: 'rgba(234, 88, 12, 0.8)' },
  { color: '#FFFBEB', glow: 'rgba(253, 230, 138, 0.95)' },
];

function PetalSvg({
  color,
  accentColor,
  shape,
}: {
  color: string;
  accentColor: string;
  shape: PetalParticle['shape'];
}) {
  if (shape === 'jasmine') {
    return (
      <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-[0_2px_6px_rgba(253,230,138,0.55)]" aria-hidden="true">
        <path
          d="M12 2 C15 7, 17 10, 12 21 C7 10, 9 7, 12 2 Z"
          fill={color}
        />
        <ellipse cx="12" cy="11" rx="2.2" ry="4" fill={accentColor} opacity="0.65" />
      </svg>
    );
  }
  if (shape === 'hibiscus') {
    return (
      <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-[0_2px_8px_rgba(220,38,38,0.45)]" aria-hidden="true">
        <path
          d="M12 21 C6 18, 2 12, 5 7 C8 3, 12 5, 12 8 C12 5, 16 3, 19 7 C22 12, 18 18, 12 21 Z"
          fill={color}
        />
        <path d="M12 19 C10 14, 10 10, 12 7 C14 10, 14 14, 12 19 Z" fill={accentColor} opacity="0.35" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-[0_2px_6px_rgba(249,115,22,0.45)]" aria-hidden="true">
      <path
        d="M12 2 C18 9, 19 16, 12 22 C5 16, 6 9, 12 2 Z"
        fill={color}
      />
      <path d="M12 6 C14 10, 14 14, 12 18 C10 14, 10 10, 12 6 Z" fill={accentColor} opacity="0.4" />
    </svg>
  );
}

function NilavilakkuSvg({
  lit,
  surgeKey,
  size = 'md',
}: {
  lit: boolean;
  surgeKey: number;
  size?: 'sm' | 'md';
}) {
  const dim = size === 'sm' ? 'w-14 h-20' : 'w-16 h-24 sm:w-20 sm:h-28';
  return (
    <div className="relative flex items-center justify-center">
      {/* Radiant surge halo behind lamp flame */}
      <AnimatePresence>
        {surgeKey > 0 && (
          <motion.span
            key={surgeKey}
            aria-hidden="true"
            initial={{ opacity: 0.9, scale: 0.4 }}
            animate={{ opacity: 0, scale: 2.35 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute top-0 w-16 h-16 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(254, 243, 199, 0.78) 0%, rgba(245, 158, 11, 0.42) 45%, transparent 74%)',
            }}
          />
        )}
      </AnimatePresence>

      <svg
        viewBox="0 0 80 120"
        className={`${dim} select-none relative z-10`}
        aria-hidden="true"
      >
        {/* Flame */}
        {lit && (
          <motion.g
            key={`flame-${surgeKey}`}
            initial={surgeKey > 0 ? { scale: 1.38 } : false}
            animate={{ scale: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: '40px 33px' }}
            className="animate-flame-flicker"
          >
            <ellipse cx="40" cy="24" rx="13" ry="18" fill="#F59E0B" opacity="0.28" />
            <ellipse cx="40" cy="23" rx="8.5" ry="12" fill="#FBBF24" opacity="0.3" />
            <path
              d="M40 7 C47 18, 49 26, 40 34 C31 26, 33 18, 40 7 Z"
              fill="#F59E0B"
            />
            <path
              d="M40 14 C44 21, 44.5 27, 40 31.5 C35.5 27, 36 21, 40 14 Z"
              fill="#FEF3C7"
            />
          </motion.g>
        )}
        {/* Brass Oil Bowl */}
        <path
          d="M22 36 Q40 44 58 36 L53 45 Q40 50 27 45 Z"
          fill="#B45309"
          stroke="#FDE68A"
          strokeWidth="0.8"
        />
        <ellipse cx="40" cy="36" rx="18" ry="4" fill="#D97706" />
        {/* Stem */}
        <rect x="37" y="47" width="6" height="44" rx="2" fill="#92400E" />
        <ellipse cx="40" cy="60" rx="7" ry="3" fill="#B45309" />
        <ellipse cx="40" cy="74" rx="8" ry="3" fill="#B45309" />
        {/* Base */}
        <path d="M24 91 L56 91 L62 104 L18 104 Z" fill="#B45309" />
        <rect x="14" y="104" width="52" height="5" rx="2" fill="#78350F" />
      </svg>
    </div>
  );
}

export function DigitalPoojaAltar({
  sessionTitle,
  currentStage,
  diyaCount,
  flowerCount,
  saranamCount,
  canAdvanceStage,
  submittingOffering,
  onOffer,
  onAdvanceStage,
}: DigitalPoojaAltarProps) {
  const prefersReducedMotion = useReducedMotion();
  const [lampLit, setLampLit] = useState(true);
  const [bellPulse, setBellPulse] = useState(0);
  const [diyaSurge, setDiyaSurge] = useState(0);
  const [auraFlash, setAuraFlash] = useState(0);
  const [aarathiActive, setAarathiActive] = useState(false);
  const [petals, setPetals] = useState<PetalParticle[]>([]);
  const [embers, setEmbers] = useState<EmberParticle[]>([]);
  const [ripples, setRipples] = useState<RippleWave[]>([]);
  const [ritualFeedback, setRitualFeedback] = useState<string | null>(null);

  const nextIdRef = useRef(1);
  const timersRef = useRef<Set<number>>(new Set());

  const scheduleCleanup = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timersRef.current.delete(id);
      fn();
    }, ms);
    timersRef.current.add(id);
  }, []);

  useEffect(() => {
    const activeTimers = timersRef.current;
    return () => {
      activeTimers.forEach((id) => window.clearTimeout(id));
      activeTimers.clear();
    };
  }, []);

  const spawnRipples = useCallback(
    (specs: Omit<RippleWave, 'id'>[]) => {
      const created = specs.map((spec) => ({
        ...spec,
        id: nextIdRef.current++,
      }));
      const ids = new Set(created.map((r) => r.id));
      setRipples((prev) => [...prev, ...created].slice(-24));
      const maxLife = Math.max(...created.map((r) => (r.delay + r.duration) * 1000)) + 160;
      scheduleCleanup(() => {
        setRipples((prev) => prev.filter((r) => !ids.has(r.id)));
      }, maxLife);
    },
    [scheduleCleanup],
  );

  const spawnFlowerBurst = useCallback(() => {
    spawnRipples([
      {
        originX: '50%',
        originY: '72%',
        baseSize: 96,
        maxScale: 3.1,
        delay: 0,
        duration: 1.35,
        borderColor: 'rgba(248, 113, 113, 0.72)',
        glowColor: 'rgba(220, 38, 38, 0.32)',
      },
      {
        originX: '50%',
        originY: '72%',
        baseSize: 82,
        maxScale: 2.6,
        delay: 0.16,
        duration: 1.25,
        borderColor: 'rgba(253, 230, 138, 0.78)',
        glowColor: 'rgba(245, 158, 11, 0.3)',
      },
      {
        originX: '50%',
        originY: '50%',
        baseSize: 120,
        maxScale: 2.75,
        delay: 0.28,
        duration: 1.4,
        borderColor: 'rgba(251, 146, 60, 0.55)',
        glowColor: 'rgba(234, 88, 12, 0.22)',
      },
    ]);

    if (prefersReducedMotion) return;

    const batch: PetalParticle[] = Array.from({ length: 22 }, (_, idx) => {
      const spread = (idx / 21 - 0.5) * 68;
      const palette = FLOWER_PALETTE[idx % FLOWER_PALETTE.length];
      return {
        id: nextIdRef.current++,
        startX: 50 + (Math.random() * 14 - 7),
        peakY: -95 - Math.random() * 90,
        driftX: spread * 4.4 + (Math.random() * 28 - 14),
        endY: 165 + Math.random() * 75,
        size: 11 + (idx % 4) * 3.5,
        delay: (idx % 6) * 0.045,
        duration: 1.95 + (idx % 5) * 0.22,
        color: palette.color,
        accentColor: palette.accentColor,
        rotateStart: (idx % 2 === 0 ? -1 : 1) * (15 + (idx % 5) * 12),
        rotateEnd: (idx % 2 === 0 ? 1 : -1) * (180 + (idx % 6) * 42),
        shape: palette.shape,
      };
    });

    const petalIds = new Set(batch.map((p) => p.id));
    setPetals((prev) => [...prev, ...batch].slice(-48));

    const goldMotes: EmberParticle[] = Array.from({ length: 10 }, (_, idx) => {
      const tone = EMBER_COLORS[idx % EMBER_COLORS.length];
      return {
        id: nextIdRef.current++,
        originX: 34 + idx * 3.6,
        originY: 66 + (idx % 3) * 4,
        midDriftX: (idx % 2 === 0 ? 1 : -1) * (8 + (idx % 4) * 4),
        driftX: (idx % 2 === 0 ? -1 : 1) * (12 + (idx % 3) * 9),
        riseY: 110 + (idx % 4) * 26,
        size: 4 + (idx % 3) * 1.6,
        delay: idx * 0.04,
        duration: 1.25 + (idx % 3) * 0.25,
        color: tone.color,
        glow: tone.glow,
      };
    });

    const moteIds = new Set(goldMotes.map((m) => m.id));
    setEmbers((prev) => [...prev, ...goldMotes].slice(-56));

    scheduleCleanup(() => {
      setPetals((prev) => prev.filter((p) => !petalIds.has(p.id)));
    }, 3150);
    scheduleCleanup(() => {
      setEmbers((prev) => prev.filter((m) => !moteIds.has(m.id)));
    }, 2400);
  }, [prefersReducedMotion, scheduleCleanup, spawnRipples]);

  const spawnDiyaBurst = useCallback(() => {
    setDiyaSurge((prev) => prev + 1);
    setAuraFlash((prev) => prev + 1);

    spawnRipples([
      {
        originX: '21%',
        originY: '58%',
        baseSize: 56,
        maxScale: 3.1,
        delay: 0,
        duration: 1.2,
        borderColor: 'rgba(253, 230, 138, 0.85)',
        glowColor: 'rgba(245, 158, 11, 0.42)',
      },
      {
        originX: '79%',
        originY: '58%',
        baseSize: 56,
        maxScale: 3.1,
        delay: 0,
        duration: 1.2,
        borderColor: 'rgba(253, 230, 138, 0.85)',
        glowColor: 'rgba(245, 158, 11, 0.42)',
      },
      {
        originX: '21%',
        originY: '58%',
        baseSize: 66,
        maxScale: 3.7,
        delay: 0.18,
        duration: 1.35,
        borderColor: 'rgba(251, 191, 36, 0.5)',
        glowColor: 'rgba(217, 119, 6, 0.22)',
      },
      {
        originX: '79%',
        originY: '58%',
        baseSize: 66,
        maxScale: 3.7,
        delay: 0.18,
        duration: 1.35,
        borderColor: 'rgba(251, 191, 36, 0.5)',
        glowColor: 'rgba(217, 119, 6, 0.22)',
      },
      {
        originX: '50%',
        originY: '48%',
        baseSize: 120,
        maxScale: 2.95,
        delay: 0.08,
        duration: 1.45,
        borderColor: 'rgba(254, 243, 199, 0.52)',
        glowColor: 'rgba(245, 158, 11, 0.28)',
      },
    ]);

    if (prefersReducedMotion) return;

    const batch: EmberParticle[] = Array.from({ length: 24 }, (_, idx) => {
      const originGroup = idx % 3;
      const originX =
        originGroup === 0
          ? 21 + (Math.random() * 6 - 3)
          : originGroup === 1
          ? 79 + (Math.random() * 6 - 3)
          : 50 + (Math.random() * 24 - 12);
      const originY = originGroup === 2 ? 70 : 53;
      const tone = EMBER_COLORS[idx % EMBER_COLORS.length];
      return {
        id: nextIdRef.current++,
        originX,
        originY,
        midDriftX: (idx % 2 === 0 ? 1 : -1) * (10 + (idx % 4) * 5),
        driftX: (idx % 2 === 0 ? -1 : 1) * (16 + (idx % 5) * 6),
        riseY: 125 + (idx % 5) * 28,
        size: 3.5 + (idx % 4) * 1.6,
        delay: (idx % 6) * 0.045,
        duration: 1.25 + (idx % 4) * 0.22,
        color: tone.color,
        glow: tone.glow,
      };
    });

    const emberIds = new Set(batch.map((e) => e.id));
    setEmbers((prev) => [...prev, ...batch].slice(-56));
    scheduleCleanup(() => {
      setEmbers((prev) => prev.filter((e) => !emberIds.has(e.id)));
    }, 2600);
  }, [prefersReducedMotion, scheduleCleanup, spawnRipples]);

  const spawnAarathiBurst = useCallback(() => {
    setAarathiActive(true);
    setAuraFlash((prev) => prev + 1);
    spawnRipples([
      {
        originX: '50%',
        originY: '48%',
        baseSize: 100,
        maxScale: 2.8,
        delay: 0,
        duration: 1.5,
        borderColor: 'rgba(254, 243, 199, 0.85)',
        glowColor: 'rgba(251, 191, 36, 0.38)',
      },
      {
        originX: '50%',
        originY: '48%',
        baseSize: 118,
        maxScale: 3.25,
        delay: 0.25,
        duration: 1.6,
        borderColor: 'rgba(245, 158, 11, 0.55)',
        glowColor: 'rgba(217, 119, 6, 0.26)',
      },
    ]);
    scheduleCleanup(() => setAarathiActive(false), 3200);
  }, [scheduleCleanup, spawnRipples]);

  const handleLightDiya = async () => {
    setLampLit(true);
    spawnDiyaBurst();
    recitationAudio.playSwaraNote(130.81, 7, 0.55);
    setRitualFeedback('Sacred brass Nilavilakku lit in unison inside the Kavu courtyard.');
    await onOffer('diya', 'Lit the sacred brass Nilavilakku lamp for Muchilot Bhagavathi Amma.');
  };

  const handleOfferFlowers = async () => {
    spawnFlowerBurst();
    recitationAudio.playSwaraNote(130.81, 10, 0.45);
    setRitualFeedback('Red chethi, hibiscus, and jasmine offered with turmeric and vermilion.');
    await onOffer('flowers', 'Offered red chethi, hibiscus, and jasmine blossoms at Amma’s feet.');
  };

  const handleWaveCamphor = async () => {
    spawnAarathiBurst();
    recitationAudio.playTempleBell(0.18);
    setRitualFeedback('Karpoora Camphor Aarathi waved clockwise before the Thirumudi.');
    await onOffer('camphor', 'Waved Karpoora Camphor Aarathi with devotion to Muchilot Bhagavathi.');
  };

  const handleRingBell = () => {
    setBellPulse((p) => p + 1);
    spawnRipples([
      {
        originX: '50%',
        originY: '16%',
        baseSize: 42,
        maxScale: 3.4,
        delay: 0,
        duration: 1.15,
        borderColor: 'rgba(253, 230, 138, 0.72)',
        glowColor: 'rgba(217, 119, 6, 0.3)',
      },
    ]);
    recitationAudio.playTempleBell(0.24);
    setRitualFeedback('Sanctum bronze bell sounded.');
  };

  const stageIndex = getRitualStageIndex(currentStage);
  const stagePercent = getRitualStagePercent(currentStage);

  return (
    <div className="rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] overflow-hidden shadow-[0_14px_40px_-20px_rgba(28,25,23,0.18)]">
      {/* Digital Sanctum Stage */}
      <div className="relative bg-[#1A1410] text-[#FBF9F5] px-4 py-5 sm:px-7 sm:py-6 overflow-hidden">
        {/* Warm Radial Sanctum Glow */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
            lampLit ? 'opacity-100' : 'opacity-25'
          }`}
          style={{
            background:
              'radial-gradient(circle at 50% 44%, rgba(185, 28, 28, 0.32), rgba(217, 119, 6, 0.14) 48%, transparent 74%)',
          }}
        />

        {/* Sanctum Aura Surge on Diya / Aarathi */}
        <AnimatePresence>
          {auraFlash > 0 && (
            <motion.div
              key={auraFlash}
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.72, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 50%, rgba(254, 243, 199, 0.34), rgba(245, 158, 11, 0.22) 38%, rgba(185, 28, 28, 0.14) 64%, transparent 80%)',
              }}
            />
          )}
        </AnimatePresence>

        {/* Glowing Concentric Ripple Waves Layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden z-10"
        >
          <AnimatePresence>
            {ripples.map((ripple) => (
              <motion.span
                key={ripple.id}
                initial={{ opacity: 0.9, scale: 0.28 }}
                animate={{ opacity: 0, scale: ripple.maxScale }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: ripple.duration,
                  delay: ripple.delay,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{
                  left: ripple.originX,
                  top: ripple.originY,
                  width: ripple.baseSize,
                  height: ripple.baseSize,
                  marginLeft: -ripple.baseSize / 2,
                  marginTop: -ripple.baseSize / 2,
                  border: `1.5px solid ${ripple.borderColor}`,
                  boxShadow: `0 0 22px 4px ${ripple.glowColor}, inset 0 0 18px 2px ${ripple.glowColor}`,
                }}
                className="absolute rounded-full will-change-transform"
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Rising Glowing Embers & Golden Motes Layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden z-20"
        >
          <AnimatePresence>
            {embers.map((ember) => (
              <motion.span
                key={ember.id}
                initial={{ opacity: 0, x: 0, y: 0, scale: 0.45 }}
                animate={{
                  opacity: [0, 1, 0.9, 0],
                  x: [0, ember.midDriftX, ember.driftX],
                  y: [0, -ember.riseY * 0.55, -ember.riseY],
                  scale: [0.45, 1.15, 0.3],
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: ember.duration,
                  delay: ember.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  left: `${ember.originX}%`,
                  top: `${ember.originY}%`,
                  width: ember.size,
                  height: ember.size,
                  backgroundColor: ember.color,
                  boxShadow: `0 0 12px 3px ${ember.glow}`,
                }}
                className="absolute rounded-full will-change-transform"
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Smooth Arching & Falling Pushpanjali Petal Burst Layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden z-20"
        >
          <AnimatePresence>
            {petals.map((petal) => (
              <motion.span
                key={petal.id}
                initial={{
                  opacity: 0,
                  x: 0,
                  y: 120,
                  rotate: petal.rotateStart,
                  scale: 0.35,
                }}
                animate={{
                  opacity: [0, 1, 0.95, 0.85, 0],
                  x: [0, petal.driftX * 0.48, petal.driftX * 0.84, petal.driftX],
                  y: [120, petal.peakY, petal.peakY + 48, petal.endY],
                  rotate: [
                    petal.rotateStart,
                    petal.rotateStart + (petal.rotateEnd - petal.rotateStart) * 0.4,
                    petal.rotateEnd,
                  ],
                  scale: [0.35, 1.12, 0.95, 0.72],
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: petal.duration,
                  delay: petal.delay,
                  times: [0, 0.28, 0.56, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  left: `${petal.startX}%`,
                  top: '50%',
                  width: petal.size,
                  height: petal.size * 1.15,
                  marginLeft: -petal.size / 2,
                  marginTop: -petal.size / 2,
                }}
                className="absolute will-change-transform"
              >
                <PetalSvg
                  color={petal.color}
                  accentColor={petal.accentColor}
                  shape={petal.shape}
                />
              </motion.span>
            ))}
          </AnimatePresence>
        </div>

        {/* Hanging Temple Bell at Top Center */}
        <div className="relative z-10 flex justify-center mb-3">
          <motion.button
            type="button"
            key={bellPulse}
            onClick={handleRingBell}
            aria-label="Ring Sanctum Temple Bell"
            initial={{ rotate: bellPulse > 0 ? -14 : 0 }}
            animate={{ rotate: bellPulse > 0 ? [0, 14, -10, 6, -3, 0] : 0 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
            className="origin-top inline-flex flex-col items-center gap-1 group cursor-pointer focus-visible:outline-none"
          >
            <span className="w-0.5 h-3 bg-[#D97706]/80" aria-hidden="true" />
            <span className="w-9 h-9 rounded-full bg-[#2B211A] border border-[#D97706]/60 flex items-center justify-center text-[#FDE68A] group-hover:border-[#F59E0B] group-hover:bg-[#3A2B20] transition-colors shadow-sm">
              <Bell className="w-4 h-4" />
            </span>
          </motion.button>
        </div>

        {/* Altar Ensemble: Left Nilavilakku · Central Darshan Frame · Right Nilavilakku */}
        <div className="relative z-10 grid grid-cols-12 items-end gap-2 sm:gap-6 max-w-2xl mx-auto">
          <div className="col-span-3 flex flex-col items-center justify-end pb-1">
            <NilavilakkuSvg lit={lampLit} surgeKey={diyaSurge} />
          </div>

          <div className="col-span-6 relative flex flex-col items-center">
            <div className="relative w-full max-w-[240px] aspect-[4/3.8] rounded-t-[999px] rounded-b-xl overflow-hidden border-2 border-[#B45309]/70 bg-[#120D0A] shadow-[0_0_45px_-12px_rgba(245,158,11,0.4)]">
              <img
                src={IMAGES.darshan}
                alt={`Sanctum Darshan for ${sessionTitle}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A1410]/70 via-transparent to-[#1A1410]/20"
              />
              {lampLit && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 animate-aura-breathe"
                  style={{
                    background:
                      'radial-gradient(ellipse at 50% 100%, rgba(251, 191, 36, 0.42), transparent 72%)',
                  }}
                />
              )}

              {/* Animated Camphor Aarathi Orbit */}
              <AnimatePresence>
                {aarathiActive && (
                  <motion.div
                    aria-hidden="true"
                    initial={{ opacity: 0, rotate: 0 }}
                    animate={{ opacity: [0, 1, 1, 0], rotate: 360 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 3, ease: 'easeInOut' }}
                    className="pointer-events-none absolute inset-6 flex items-start justify-center"
                  >
                    <div className="relative flex flex-col items-center">
                      <span className="w-6 h-6 rounded-full bg-[#FFFBEB] dark:bg-[#2C2111] shadow-[0_0_28px_12px_rgba(251,191,36,0.88)]" />
                      <span className="mt-0.5 w-9 h-1.5 rounded-full bg-[#D97706]" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="col-span-3 flex flex-col items-center justify-end pb-1">
            <NilavilakkuSvg lit={lampLit} surgeKey={diyaSurge} />
          </div>
        </div>

        {/* Live Sanctum Metrics Bar with Tactile Count Pulse */}
        <div className="relative z-10 mt-4 pt-3.5 border-t border-[#FBF9F5]/12 grid grid-cols-3 gap-2 text-center sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-6 sm:gap-y-2 text-xs text-[#E7DFD3] tabular-nums">
          <span className="flex flex-col sm:inline">
            <motion.strong
              key={`diya-${diyaCount}`}
              initial={prefersReducedMotion ? false : { scale: 1.28, color: '#FFFBEB' }}
              animate={{ scale: 1, color: '#FDE68A' }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="inline-block text-[#FDE68A] font-semibold"
            >
              {diyaCount}
            </motion.strong>{' '}
            <span>Diyas Lit</span>
          </span>
          <span aria-hidden="true" className="hidden sm:inline text-[#78716C] dark:text-[#8E877D]">
            ·
          </span>
          <span className="flex flex-col sm:inline">
            <motion.strong
              key={`flower-${flowerCount}`}
              initial={prefersReducedMotion ? false : { scale: 1.28, color: '#FECACA' }}
              animate={{ scale: 1, color: '#FDE68A' }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="inline-block text-[#FDE68A] font-semibold"
            >
              {flowerCount}
            </motion.strong>{' '}
            <span>Pushpanjali &amp; Aarathi</span>
          </span>
          <span aria-hidden="true" className="hidden sm:inline text-[#78716C] dark:text-[#8E877D]">
            ·
          </span>
          <span className="flex flex-col sm:inline">
            <motion.strong
              key={`saranam-${saranamCount}`}
              initial={prefersReducedMotion ? false : { scale: 1.28, color: '#FFFBEB' }}
              animate={{ scale: 1, color: '#FDE68A' }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="inline-block text-[#FDE68A] font-semibold"
            >
              {saranamCount}
            </motion.strong>{' '}
            <span>Amme Saranam Chants</span>
          </span>
        </div>
      </div>

      {/* Interactive Digital Pooja Controls & Stage Stepper */}
      <div className="p-5 sm:p-6 space-y-5 bg-[#FBF9F5] dark:bg-[#0C111E]">
        {/* Stage Progress */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[#9B1C1C] dark:text-[#F87171] uppercase tracking-wider">
              Live Ritual Stage · {POOJA_STAGE_LABELS[currentStage]} ({stageIndex + 1} of {RITUAL_STAGES_ORDER.length})
            </span>
            {canAdvanceStage && onAdvanceStage && (
              <button
                type="button"
                onClick={() => void onAdvanceStage()}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6] dark:bg-[#131B2E] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 transition-colors whitespace-nowrap shrink-0"
              >
                <StepForward className="w-3.5 h-3.5" />
                Advance Stage
              </button>
            )}
          </div>
          <div
            role="progressbar"
            aria-label="Live ritual progression"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={stagePercent}
            className="w-full h-1.5 rounded-full bg-[#EFE9DD] dark:bg-[#1A243C] overflow-hidden"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#9B1C1C] to-[#D97706] transition-all duration-300"
              style={{ width: `${stagePercent}%` }}
            />
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#57534E] dark:text-[#ABA397]">
            {RITUAL_STAGES_ORDER.map((stage, idx) => {
              const active = stage === currentStage;
              const passed = idx < stageIndex;
              return (
                <span
                  key={stage}
                  className={
                    active
                      ? 'font-semibold text-[#9B1C1C] dark:text-[#F87171]'
                      : passed
                      ? 'text-[#1C1917] dark:text-[#F5EDE0]'
                      : 'text-[#A8A29E] dark:text-[#6E778B]'
                  }
                >
                  0{idx + 1} {POOJA_STAGE_LABELS[stage]}
                </span>
              );
            })}
          </div>
        </div>

        {/* 4 Digital Worship Actions */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <button
            type="button"
            onClick={() => void handleLightDiya()}
            disabled={submittingOffering !== null}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#9B1C1C] text-[#FBF9F5] text-xs font-medium hover:bg-[#7F1D1D] active:scale-[0.97] disabled:opacity-60 transition-all whitespace-nowrap shadow-xs"
          >
            <Flame className="w-3.5 h-3.5 shrink-0" />
            {submittingOffering === 'diya' ? 'Lighting...' : 'Light Nilavilakku'}
          </button>

          <button
            type="button"
            onClick={() => void handleOfferFlowers()}
            disabled={submittingOffering !== null}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6] dark:bg-[#131B2E] text-[#1C1917] dark:text-[#F5EDE0] text-xs font-medium hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 active:scale-[0.97] disabled:opacity-60 transition-all whitespace-nowrap"
          >
            <Flower2 className="w-3.5 h-3.5 shrink-0 text-[#9B1C1C] dark:text-[#F87171]" />
            {submittingOffering === 'flowers' ? 'Offering...' : 'Offer Chethi'}
          </button>

          <button
            type="button"
            onClick={() => void handleWaveCamphor()}
            disabled={submittingOffering !== null}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6] dark:bg-[#131B2E] text-[#1C1917] dark:text-[#F5EDE0] text-xs font-medium hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 active:scale-[0.97] disabled:opacity-60 transition-all whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0 text-[#9B1C1C] dark:text-[#F87171]" />
            {submittingOffering === 'camphor' ? 'Waving...' : 'Camphor Aarathi'}
          </button>

          <button
            type="button"
            onClick={handleRingBell}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] text-[#1C1917] dark:text-[#F5EDE0] text-xs font-medium hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 active:scale-[0.97] transition-all whitespace-nowrap"
          >
            <Bell className="w-3.5 h-3.5 shrink-0 text-[#9B1C1C] dark:text-[#F87171]" />
            Ring Bell
          </button>
        </div>

        {ritualFeedback && (
          <p className="text-xs text-[#57534E] dark:text-[#ABA397] font-serif italic">{ritualFeedback}</p>
        )}
      </div>
    </div>
  );
}
