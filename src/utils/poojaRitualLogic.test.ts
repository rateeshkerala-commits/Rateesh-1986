import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceJapaBead,
  applyOfferingCountUpdate,
  createInitialJapaMalaState,
  getNextRitualStage,
  getRitualStagePercent,
  MALA_TOTAL_BEADS,
} from './poojaRitualLogic';

test('advanceJapaBead increments through 108 beads, tracks milestones, and wraps cleanly', () => {
  let state = createInitialJapaMalaState();
  for (let i = 1; i <= MALA_TOTAL_BEADS; i += 1) {
    state = advanceJapaBead(state);
    if (i === 27) assert.equal(state.lastMilestone, 'quarter');
    if (i === 54) assert.equal(state.lastMilestone, 'half');
    if (i === 81) assert.equal(state.lastMilestone, 'three-quarter');
    if (i === 108) assert.equal(state.lastMilestone, 'complete');
  }
  assert.equal(state.beadCount, 108);
  assert.equal(state.malaCount, 1);

  const nextCycle = advanceJapaBead(state);
  assert.equal(nextCycle.beadCount, 1);
  assert.equal(nextCycle.malaCount, 1);
  assert.equal(nextCycle.lastMilestone, null);
});

test('getNextRitualStage and getRitualStagePercent cycle through all 5 stages', () => {
  assert.equal(getNextRitualStage('Dhyanam'), 'Deeparadhana');
  assert.equal(getNextRitualStage('Harivarasanam'), 'Dhyanam');
  assert.equal(getRitualStagePercent('Dhyanam'), 20);
  assert.equal(getRitualStagePercent('Harivarasanam'), 100);
});

test('applyOfferingCountUpdate increments the matching counter without mutating input', () => {
  const base = { diyaCount: 4, flowerCount: 7, saranamCount: 12 };
  const afterDiya = applyOfferingCountUpdate(base, 'diya');
  const afterFlowers = applyOfferingCountUpdate(base, 'flowers');
  const afterCamphor = applyOfferingCountUpdate(base, 'camphor');
  const afterSaranam = applyOfferingCountUpdate(base, 'saranam');

  assert.equal(afterDiya.diyaCount, 5);
  assert.equal(afterFlowers.flowerCount, 8);
  assert.equal(afterCamphor.flowerCount, 8);
  assert.equal(afterSaranam.saranamCount, 13);
  assert.equal(base.diyaCount, 4);
});
