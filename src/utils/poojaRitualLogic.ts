import type { PoojaOfferingType, PoojaStage } from '../lib/firebase';

export const MALA_TOTAL_BEADS = 108;

export const RITUAL_STAGES_ORDER: PoojaStage[] = [
  'Dhyanam',
  'Deeparadhana',
  'Pushpanjali',
  'Bhajan Chorus',
  'Harivarasanam',
];

export type JapaMilestone = 'quarter' | 'half' | 'three-quarter' | 'complete' | null;

export interface JapaMalaState {
  beadCount: number;
  malaCount: number;
  lastMilestone: JapaMilestone;
}

export function createInitialJapaMalaState(): JapaMalaState {
  return {
    beadCount: 0,
    malaCount: 0,
    lastMilestone: null,
  };
}

export function advanceJapaBead(state: JapaMalaState): JapaMalaState {
  const safeBead = Math.max(0, Math.min(MALA_TOTAL_BEADS, Math.floor(state.beadCount)));
  const nextBead = safeBead >= MALA_TOTAL_BEADS ? 1 : safeBead + 1;

  let milestone: JapaMilestone = null;
  if (nextBead === 27) milestone = 'quarter';
  else if (nextBead === 54) milestone = 'half';
  else if (nextBead === 81) milestone = 'three-quarter';
  else if (nextBead === MALA_TOTAL_BEADS) milestone = 'complete';

  return {
    beadCount: nextBead,
    malaCount: nextBead === MALA_TOTAL_BEADS ? state.malaCount + 1 : state.malaCount,
    lastMilestone: milestone,
  };
}

export function getRitualStageIndex(stage: PoojaStage): number {
  const idx = RITUAL_STAGES_ORDER.indexOf(stage);
  return idx >= 0 ? idx : 0;
}

export function getNextRitualStage(current: PoojaStage): PoojaStage {
  const idx = getRitualStageIndex(current);
  return RITUAL_STAGES_ORDER[(idx + 1) % RITUAL_STAGES_ORDER.length];
}

export function getRitualStagePercent(stage: PoojaStage): number {
  const idx = getRitualStageIndex(stage);
  return Math.round(((idx + 1) / RITUAL_STAGES_ORDER.length) * 100);
}

export interface OfferingCounts {
  diyaCount: number;
  flowerCount: number;
  saranamCount: number;
}

export function applyOfferingCountUpdate(
  counts: OfferingCounts,
  type: PoojaOfferingType
): OfferingCounts {
  if (type === 'diya') {
    return { ...counts, diyaCount: counts.diyaCount + 1 };
  }
  if (type === 'flowers' || type === 'camphor') {
    return { ...counts, flowerCount: counts.flowerCount + 1 };
  }
  return { ...counts, saranamCount: counts.saranamCount + 1 };
}
