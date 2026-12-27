import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computeChecklistProgress,
  computeDaysUntilVisit,
  createChecklistFromPreset,
  formatReminderCountdownLabel,
  toggleFavoriteSlug,
} from './pilgrimProfileHelpers.ts';

test('toggleFavoriteSlug adds new favorites at front and removes existing ones', () => {
  const start = ['ayyappa', 'muchilot'];
  assert.deepEqual(toggleFavoriteSlug(start, 'vishnu'), ['vishnu', 'ayyappa', 'muchilot']);
  assert.deepEqual(toggleFavoriteSlug(start, 'muchilot'), ['ayyappa']);
});

test('createChecklistFromPreset returns unchecked items and progress updates accurately', () => {
  const list = createChecklistFromPreset('sabarimala');
  assert.ok(list.length >= 4);
  assert.equal(computeChecklistProgress(list).percent, 0);

  list[0].done = true;
  list[1].done = true;
  const prog = computeChecklistProgress(list);
  assert.equal(prog.done, 2);
  assert.equal(prog.total, list.length);
  assert.equal(prog.percent, Math.round((2 / list.length) * 100));
});

test('computeDaysUntilVisit calculates whole IST calendar days accurately', () => {
  // 2026-12-25 18:00 UTC is 2026-12-25 23:30 IST
  const now = new Date('2026-12-25T18:00:00Z');
  assert.equal(computeDaysUntilVisit('2026-12-25', now), 0);
  assert.equal(computeDaysUntilVisit('2026-12-26', now), 1);
  assert.equal(computeDaysUntilVisit('2026-12-28', now), 3);
  assert.equal(computeDaysUntilVisit('2026-12-24', now), -1);
  assert.equal(computeDaysUntilVisit('invalid', now), null);
});

test('formatReminderCountdownLabel returns English and Malayalam labels', () => {
  assert.equal(formatReminderCountdownLabel(0, false), 'Darshan is today!');
  assert.equal(formatReminderCountdownLabel(1, false), 'Tomorrow');
  assert.equal(formatReminderCountdownLabel(4, false), 'In 4 days');
  assert.equal(formatReminderCountdownLabel(1, true), 'നാളെയാണ് യാത്ര');
});
