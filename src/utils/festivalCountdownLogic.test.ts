import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computeUpcomingFestivals,
  getApproximateMalayalamDate,
  isKaliyattamSeasonActive,
} from './festivalCountdownLogic';

test('getApproximateMalayalamDate maps Dec 25, 2026 to Dhanu 1202 ME', () => {
  const parts = getApproximateMalayalamDate(new Date('2026-12-25T06:00:00Z'));
  assert.equal(parts.monthEnglish, 'Dhanu');
  assert.equal(parts.monthMalayalam, 'ധനു');
  assert.equal(parts.yearME, 1202);
  assert.equal(parts.day, 10);
});

test('getApproximateMalayalamDate maps Jan 14, 2027 to Makaram 1, 1202 ME', () => {
  const parts = getApproximateMalayalamDate(new Date('2027-01-14T06:00:00Z'));
  assert.equal(parts.monthEnglish, 'Makaram');
  assert.equal(parts.day, 1);
  assert.equal(parts.yearME, 1202);
});

test('computeUpcomingFestivals highlights Mandala Pooja and Makaravilakku accurately on Dec 25, 2026', () => {
  const list = computeUpcomingFestivals(new Date('2026-12-25T10:00:00+05:30'));
  assert.ok(list.length >= 9);

  const mandalaPooja = list.find((f) => f.id === 'mandala-pooja');
  assert.ok(mandalaPooja);
  assert.equal(mandalaPooja.status, 'upcoming');
  assert.equal(mandalaPooja.days, 1);

  const makaravilakku = list.find((f) => f.id === 'makaravilakku');
  assert.ok(makaravilakku);
  assert.equal(makaravilakku.status, 'upcoming');
  assert.equal(makaravilakku.days, 19);

  // Mandala Kalam Opening (Nov 16 -> 42 days) is active on Dec 25
  const opening = list.find((f) => f.id === 'mandala-opening');
  assert.ok(opening);
  assert.equal(opening.status, 'active');
});

test('computeUpcomingFestivals rolls passed festivals into next year without negative values', () => {
  const list = computeUpcomingFestivals(new Date('2027-05-01T12:00:00+05:30'));
  for (const fest of list) {
    assert.ok(fest.days >= 0);
    assert.ok(fest.hours >= 0 && fest.hours < 24);
    assert.ok(fest.minutes >= 0 && fest.minutes < 60);
    assert.ok(fest.seconds >= 0 && fest.seconds < 60);
  }
});

test('isKaliyattamSeasonActive returns true in December and false in August', () => {
  assert.equal(isKaliyattamSeasonActive(new Date('2026-12-25T12:00:00+05:30')), true);
  assert.equal(isKaliyattamSeasonActive(new Date('2026-08-20T12:00:00+05:30')), false);
});
