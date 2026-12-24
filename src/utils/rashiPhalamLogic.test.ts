import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateDailyPanchangam, PANCHANGAM_LOCATIONS } from './panchangamLogic';
import {
  calculateAllRashiPredictions,
  calculateTarabala,
  getPrimaryRashiForNakshatram,
  getTransitHouse,
  KERALA_RASHIS,
} from './rashiPhalamLogic';

test('getTransitHouse calculates 1-indexed lunar houses and wraps cleanly', () => {
  assert.equal(getTransitHouse(0, 0), 1); // Moon in own sign
  assert.equal(getTransitHouse(0, 7), 8); // Chandrashtama for Medam when Moon is in Vrischikam
  assert.equal(getTransitHouse(11, 0), 2); // Wrap around Meenam -> Medam
  assert.equal(getTransitHouse(4, 3), 12); // Moon in 12th house from Chingam
});

test('calculateTarabala maps birth and current nakshatram into classical 9 Taras', () => {
  assert.equal(calculateTarabala(0, 0).name, 'Janma Tara');
  assert.equal(calculateTarabala(0, 1).name, 'Sampat Tara');
  assert.equal(calculateTarabala(0, 5).name, 'Sadhaka Tara');
  assert.equal(calculateTarabala(0, 8).name, 'Parama Mitra Tara');
  assert.equal(calculateTarabala(0, 9).name, 'Janma Tara');
  assert.equal(calculateTarabala(26, 0).name, 'Sampat Tara');
});

test('calculateAllRashiPredictions produces 12 complete predictions with one Chandrashtama sign', () => {
  const p = calculateDailyPanchangam(new Date('2026-12-23T06:00:00Z'), PANCHANGAM_LOCATIONS[0]);
  assert.ok(p.moonRashiIndex >= 0 && p.moonRashiIndex < 12);
  assert.ok(p.sunRashiIndex >= 0 && p.sunRashiIndex < 12);

  const preds = calculateAllRashiPredictions(p);
  assert.equal(preds.length, 12);
  assert.equal(KERALA_RASHIS.length, 12);

  const chandrashtamaCount = preds.filter((pr) => pr.isChandrashtama).length;
  const ownSignCount = preds.filter((pr) => pr.isMoonInOwnSign).length;
  assert.equal(chandrashtamaCount, 1);
  assert.equal(ownSignCount, 1);

  for (const pr of preds) {
    assert.ok(pr.transitHouse >= 1 && pr.transitHouse <= 12);
    assert.ok(pr.rashi.malayalamScript.length > 0);
    assert.ok(pr.rule.guidance.length > 10);
    assert.ok(pr.luckyWindowLabel.length > 0);
  }
});

test('getPrimaryRashiForNakshatram maps all 27 stars into valid 0..11 rashi indices', () => {
  for (let i = 0; i < 27; i += 1) {
    const r = getPrimaryRashiForNakshatram(i);
    assert.ok(Number.isInteger(r) && r >= 0 && r <= 11);
  }
  assert.equal(getPrimaryRashiForNakshatram(0), 0); // Ashwini -> Medam
  assert.equal(getPrimaryRashiForNakshatram(26), 11); // Revati -> Meenam
});
