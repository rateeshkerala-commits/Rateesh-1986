export const TOTAL_VRATHAM_DAYS = 41;
export const TOTAL_SACRED_STEPS = 18;

export interface VrathamProgressSummary {
  completed: number;
  remaining: number;
  percent: number;
  milestoneLabel: string;
}

export function getNextVrathamDay(completedDays: number[]): number | null {
  const completedSet = new Set(completedDays);
  for (let day = 1; day <= TOTAL_VRATHAM_DAYS; day += 1) {
    if (!completedSet.has(day)) {
      return day;
    }
  }
  return null;
}

export function getVrathamProgress(completedDays: number[]): VrathamProgressSummary {
  const uniqueValid = new Set(
    completedDays.filter(
      (d) => Number.isInteger(d) && d >= 1 && d <= TOTAL_VRATHAM_DAYS
    )
  );
  const completed = uniqueValid.size;
  const remaining = Math.max(0, TOTAL_VRATHAM_DAYS - completed);
  const percent = Math.round((completed / TOTAL_VRATHAM_DAYS) * 100);

  let milestoneLabel = 'Begin your 41-day Devi Vratham observance';
  if (completed === TOTAL_VRATHAM_DAYS) {
    milestoneLabel = 'Mandala completed — Ready for Kavu Darshan & Perumkaliyattam';
  } else if (completed >= 31) {
    milestoneLabel = 'Final phase — Prepare lamp, chethi & Annadanam offerings';
  } else if (completed >= 21) {
    milestoneLabel = 'Halfway milestone passed — Steady devotion';
  } else if (completed >= 11) {
    milestoneLabel = 'Second quarter — Daily Thottam & restraint';
  } else if (completed >= 1) {
    milestoneLabel = 'Vratham begun — Lighting the daily brass lamp';
  }

  return {
    completed,
    remaining,
    percent,
    milestoneLabel,
  };
}

export function stepSacredStepNumber(currentStep: number, delta: -1 | 1): number {
  const clamped = Math.min(TOTAL_SACRED_STEPS, Math.max(1, Math.round(currentStep)));
  const next = clamped + delta;
  if (next < 1) return TOTAL_SACRED_STEPS;
  if (next > TOTAL_SACRED_STEPS) return 1;
  return next;
}
