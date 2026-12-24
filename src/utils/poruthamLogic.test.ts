import assert from 'node:assert/strict';
import test from 'node:test';
import {
  calculateCompatibilityReport,
  formatCompatibilitySummary,
  getNakshatramGana,
  getNakshatramRajju,
} from './poruthamLogic';

test('getNakshatramGana and getNakshatramRajju classify classical 27 stars consistently', () => {
  assert.equal(getNakshatramGana(0), 'Deva'); // Ashwini
  assert.equal(getNakshatramGana(3), 'Manushya'); // Rohini
  assert.equal(getNakshatramGana(8), 'Rakshasa'); // Ashlesha
  assert.equal(getNakshatramRajju(0), 'Pada');
  assert.equal(getNakshatramRajju(4), 'Siro');
  assert.equal(getNakshatramRajju(26), 'Pada');
});

test('calculateCompatibilityReport returns 8 scored checks and joint vazhipadu suggestions', () => {
  const report = calculateCompatibilityReport({
    nameA: 'Meera',
    rashiA: 0, // Medam
    nakshatramA: 0, // Ashwini
    nameB: 'Arjun',
    rashiB: 4, // Chingam
    nakshatramB: 10, // Purva Phalguni
  });

  assert.equal(report.checks.length, 8);
  assert.equal(report.maxPoints, 16);
  assert.ok(report.totalPoints >= 0 && report.totalPoints <= 16);
  assert.ok(report.percent >= 0 && report.percent <= 100);
  assert.equal(report.rashiDistance, 5);
  assert.equal(report.starDistance, 11);
  assert.ok(report.suggestedVazhipadus.length >= 2);
});

test('calculateCompatibilityReport flags same-Rajju pairs for Pariharam guidance', () => {
  const report = calculateCompatibilityReport({
    nameA: 'Devotee A',
    rashiA: 0,
    nakshatramA: 0, // Pada
    nameB: 'Devotee B',
    rashiB: 3,
    nakshatramB: 8, // Pada
  });

  const rajjuCheck = report.checks.find((c) => c.id === 'rajju');
  assert.ok(rajjuCheck);
  assert.equal(rajjuCheck.status, 'pariharam');
  assert.equal(rajjuCheck.score, 0);
  assert.ok(report.suggestedVazhipadus.some((v) => v.name.includes('Mrityunjaya')));
});

test('formatCompatibilitySummary includes both devotees, score, and vazhipadu suggestions', () => {
  const report = calculateCompatibilityReport({
    nameA: 'Ananya',
    rashiA: 1,
    nakshatramA: 3,
    nameB: 'Karthik',
    rashiB: 5,
    nakshatramB: 12,
  });
  const text = formatCompatibilitySummary(report);
  assert.match(text, /Ananya/);
  assert.match(text, /Karthik/);
  assert.match(text, /SUGGESTED JOINT VAZHIPADUS/);
});
