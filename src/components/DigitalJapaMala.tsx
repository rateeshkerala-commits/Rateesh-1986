import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { getUiStrings, LANGUAGE_METADATA } from '../data/translations';
import type { ForumLanguage } from '../lib/firebase';
import { recitationAudio } from '../utils/recitationAudio';
import {
  advanceJapaBead,
  createInitialJapaMalaState,
  MALA_TOTAL_BEADS,
  type JapaMalaState,
} from '../utils/poojaRitualLogic';

interface DigitalJapaMalaProps {
  onSaranamChanted: () => Promise<void>;
  preferredLanguage?: ForumLanguage;
}

const VISUAL_BEADS = 36;
const RING_RADIUS = 72;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function DigitalJapaMala({
  onSaranamChanted,
  preferredLanguage = 'English',
}: DigitalJapaMalaProps) {
  const [mala, setMala] = useState<JapaMalaState>(createInitialJapaMalaState);
  const [pulseKey, setPulseKey] = useState(0);

  const ui = getUiStrings(preferredLanguage);
  const langMeta = LANGUAGE_METADATA[preferredLanguage];

  const handleChantTap = () => {
    const next = advanceJapaBead(mala);
    setMala(next);
    setPulseKey((k) => k + 1);

    if (next.lastMilestone === 'complete') {
      recitationAudio.playTempleBell(0.22);
    } else if (next.lastMilestone) {
      recitationAudio.playTempleBell(0.14);
    } else {
      recitationAudio.playSwaraNote(130.81, (next.beadCount % 5) * 2, 0.25);
    }

    // Record every 9th bead or milestone cleanly to avoid spamming writes while keeping responsiveness instant
    if (next.beadCount === 1 || next.beadCount % 9 === 0 || next.lastMilestone !== null) {
      void onSaranamChanted();
    }
  };

  const progressRatio = mala.beadCount / MALA_TOTAL_BEADS;
  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - progressRatio);
  const activeVisualBeads = Math.round(progressRatio * VISUAL_BEADS);

  const milestoneText =
    mala.lastMilestone === 'complete'
      ? `108 Mandala Mala Complete · ${langMeta.invocation}`
      : mala.lastMilestone === 'three-quarter'
      ? '81 Beads Reached · Three-Quarter Mala'
      : mala.lastMilestone === 'half'
      ? '54 Beads Reached · Half Mala'
      : mala.lastMilestone === 'quarter'
      ? '27 Beads Reached · Quarter Mala'
      : langMeta.invocation;

  return (
    <div className="rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 p-5 sm:p-6 space-y-5 shadow-xs">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-[#9B1C1C] dark:text-[#F87171] font-semibold">
            Digital 108-Bead Devi Nama Japa
          </p>
          <h3 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] mt-0.5">
            {ui.malaTitle}
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setMala(createInitialJapaMalaState())}
          aria-label="Reset 108-bead Japa Mala"
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] text-xs font-medium text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 transition-colors shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Circular SVG Rudraksha Ring + Center Tactile Tap Button */}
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
              stroke="#9B1C1C"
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
              return (
                <circle
                  key={idx}
                  cx={cx}
                  cy={cy}
                  r={lit ? 3.2 : 2.3}
                  fill={lit ? '#9B1C1C' : '#C7BBA8'}
                />
              );
            })}
          </svg>

          {/* Ripple Pulse on Chant */}
          <AnimatePresence>
            {pulseKey > 0 && (
              <motion.span
                key={pulseKey}
                aria-hidden="true"
                initial={{ opacity: 0.55, scale: 0.88 }}
                animate={{ opacity: 0, scale: 1.25 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="pointer-events-none absolute w-28 h-28 rounded-full border border-[#9B1C1C]/60"
              />
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={handleChantTap}
            data-testid="mala-chant-button"
            className="absolute w-28 h-28 rounded-full bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] hover:bg-[#332E2A] dark:hover:bg-[#304067] active:scale-95 transition-all duration-150 flex flex-col items-center justify-center p-2 text-center shadow-md cursor-pointer"
          >
            <span className="text-2xl font-serif font-semibold tabular-nums leading-none">
              {mala.beadCount}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-[#FDE68A] mt-1">
              of {MALA_TOTAL_BEADS} Beads
            </span>
            <span className="text-[11px] font-medium text-[#E7DFD3] mt-1 leading-tight">
              {ui.chantSaranam}
            </span>
          </button>
        </div>
      </div>

      <div className="pt-2 border-t border-[#D6CEBE] dark:border-[#344263] flex flex-col gap-1 text-center">
        <p className="text-xs font-medium text-[#9B1C1C] dark:text-[#F87171]">{milestoneText}</p>
        <p className="text-xs text-[#57534E] dark:text-[#ABA397] tabular-nums">
          Completed Malas: <strong className="text-[#1C1917] dark:text-[#F5EDE0]">{mala.malaCount}</strong>
        </p>
      </div>
    </div>
  );
}

