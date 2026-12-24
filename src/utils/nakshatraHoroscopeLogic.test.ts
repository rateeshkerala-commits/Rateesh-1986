import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateDailyPanchangam, PANCHANGAM_LOCATIONS } from './panchangamLogic';
import {
  calculateAllNakshatraHoroscopes,
  calculateNakshatraHoroscope,
  MALAYALAM_NAKSHATRA_META,
} from './nakshatraHoroscopeLogic';

test('MALAYALAM_NAKSHATRA_META includes all 27 authentic Malayalam stars with lords and script', () => {
  assert.equal(MALAYALAM_NAKSHATRA_META.length, 27);
  assert.equal(MALAYALAM_NAKSHATRA_META[0].malayalamName, 'Aswathi');
  assert.equal(MALAYALAM_NAKSHATRA_META[0].malayalamScript, 'അശ്വതി');
  assert.equal(MALAYALAM_NAKSHATRA_META[0].ruler, 'Ketu');
  assert.equal(MALAYALAM_NAKSHATRA_META[21].malayalamName, 'Thiruvonam');
  assert.equal(MALAYALAM_NAKSHATRA_META[26].malayalamName, 'Revathi');
  assert.equal(MALAYALAM_NAKSHATRA_META[26].malayalamScript, 'രേവതി');
});

test('calculateAllNakshatraHoroscopes returns 27 bounded predictions with one Janma star', () => {
  const p = calculateDailyPanchangam(new Date('2026-12-24T06:30:00+05:30'), PANCHANGAM_LOCATIONS[0]);
  const all = calculateAllNakshatraHoroscopes(p);
  assert.equal(all.length, 27);

  const janmaStars = all.filter((item) => item.isJanmaStar);
  assert.equal(janmaStars.length, 1);
  assert.equal(janmaStars[0].star.index, p.nakshatram.index);

  for (const item of all) {
    assert.ok(item.overallScore >= 1 && item.overallScore <= 5);
    assert.ok(item.careerScore >= 1 && item.careerScore <= 5);
    assert.ok(item.harmonyScore >= 1 && item.harmonyScore <= 5);
    assert.ok(item.healthScore >= 1 && item.healthScore <= 5);
    assert.ok(item.devotionScore >= 1 && item.devotionScore <= 5);
    assert.ok(item.predictionText.length > 20);
    assert.ok(item.malayalamPrediction.length > 10);
  }
});

test('calculateNakshatraHoroscope wraps out-of-range star indices safely', () => {
  const p = calculateDailyPanchangam(new Date('2026-12-24T06:30:00+05:30'), PANCHANGAM_LOCATIONS[0]);
  const wrapped = calculateNakshatraHoroscope(27, p);
  assert.equal(wrapped.star.index, 0);
  assert.equal(wrapped.star.malayalamName, 'Aswathi');
});
