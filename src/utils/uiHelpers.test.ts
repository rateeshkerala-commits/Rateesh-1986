import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getNextVrathamDay,
  getVrathamProgress,
  stepSacredStepNumber,
  TOTAL_SACRED_STEPS,
  TOTAL_VRATHAM_DAYS,
} from './uiHelpers';

test('getNextVrathamDay finds earliest uncompleted day or null when full', () => {
  assert.equal(getNextVrathamDay([]), 1);
  assert.equal(getNextVrathamDay([1, 2, 4]), 3);
  const allDays = Array.from({ length: TOTAL_VRATHAM_DAYS }, (_, i) => i + 1);
  assert.equal(getNextVrathamDay(allDays), null);
});

test('getVrathamProgress computes unique valid days, percent, and milestone label', () => {
  assert.deepEqual(getVrathamProgress([]), {
    completed: 0,
    remaining: 41,
    percent: 0,
    milestoneLabel: 'Begin your 41-day Devi Vratham observance',
  });

  const mid = getVrathamProgress([1, 2, 2, 21, 99, -1]);
  assert.equal(mid.completed, 3);
  assert.equal(mid.remaining, 38);
  assert.equal(mid.percent, 7);

  const done = getVrathamProgress(
    Array.from({ length: TOTAL_VRATHAM_DAYS }, (_, i) => i + 1)
  );
  assert.equal(done.completed, 41);
  assert.equal(done.remaining, 0);
  assert.equal(done.percent, 100);
  assert.equal(done.milestoneLabel, 'Mandala completed — Ready for Kavu Darshan & Perumkaliyattam');
});

test('stepSacredStepNumber wraps cleanly between 1 and 18', () => {
  assert.equal(stepSacredStepNumber(1, -1), TOTAL_SACRED_STEPS);
  assert.equal(stepSacredStepNumber(18, 1), 1);
  assert.equal(stepSacredStepNumber(10, 1), 11);
  assert.equal(stepSacredStepNumber(10, -1), 9);
});
