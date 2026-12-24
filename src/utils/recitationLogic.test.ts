import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceRecitationOnVerseEnd,
  computeAiCooldownMs,
  formatDurationMs,
  getEffectiveVerseDurationMs,
  JAPA_TARGET,
  parseQuotaInfo,
  stepVerseIndex,
  type RecitationState,
} from './recitationLogic';

function makeState(overrides: Partial<RecitationState> = {}): RecitationState {
  return {
    trackId: 'harivarasanam',
    verseIndex: 0,
    verseCount: 3,
    status: 'playing',
    repeatMode: 'off',
    speed: 1,
    cycleCount: 0,
    japaCount: 0,
    ...overrides,
  };
}

test('repeat off advances through verses and stops cleanly at the end', () => {
  const s1 = advanceRecitationOnVerseEnd(makeState({ verseIndex: 0, repeatMode: 'off' }));
  assert.equal(s1.verseIndex, 1);
  assert.equal(s1.status, 'playing');

  const s2 = advanceRecitationOnVerseEnd(makeState({ verseIndex: 2, repeatMode: 'off' }));
  assert.equal(s2.verseIndex, 0);
  assert.equal(s2.status, 'idle');
});

test('repeat track wraps back to first verse and increments cycleCount', () => {
  const next = advanceRecitationOnVerseEnd(
    makeState({ verseIndex: 2, verseCount: 3, repeatMode: 'track', cycleCount: 1 })
  );
  assert.equal(next.verseIndex, 0);
  assert.equal(next.status, 'playing');
  assert.equal(next.cycleCount, 2);
});

test('repeat verse keeps the current verse index and increments cycleCount', () => {
  const next = advanceRecitationOnVerseEnd(
    makeState({ verseIndex: 1, verseCount: 3, repeatMode: 'verse', cycleCount: 0 })
  );
  assert.equal(next.verseIndex, 1);
  assert.equal(next.status, 'playing');
  assert.equal(next.cycleCount, 1);
});

test('108x japa increments count across cycles and stops at 108', () => {
  const mid = advanceRecitationOnVerseEnd(
    makeState({ verseIndex: 0, verseCount: 1, repeatMode: 'japa-108', japaCount: 4 })
  );
  assert.equal(mid.japaCount, 5);
  assert.equal(mid.status, 'playing');

  const final = advanceRecitationOnVerseEnd(
    makeState({ verseIndex: 0, verseCount: 1, repeatMode: 'japa-108', japaCount: JAPA_TARGET - 1 })
  );
  assert.equal(final.japaCount, JAPA_TARGET);
  assert.equal(final.status, 'idle');
});

test('stepVerseIndex respects bounds and wraps in track/japa repeat modes', () => {
  assert.equal(stepVerseIndex(0, -1, 4, 'off'), 0);
  assert.equal(stepVerseIndex(3, 1, 4, 'off'), 3);
  assert.equal(stepVerseIndex(0, -1, 4, 'track'), 3);
  assert.equal(stepVerseIndex(3, 1, 4, 'japa-108'), 0);
});

test('getEffectiveVerseDurationMs scales inversely with playback speed', () => {
  assert.equal(getEffectiveVerseDurationMs(10000, 1), 10000);
  assert.equal(getEffectiveVerseDurationMs(10000, 1.25), 8000);
  assert.equal(getEffectiveVerseDurationMs(9000, 0.75), 12000);
});

test('formatDurationMs formats mm:ss accurately', () => {
  assert.equal(formatDurationMs(0), '0:00');
  assert.equal(formatDurationMs(65000), '1:05');
  assert.equal(formatDurationMs(125900), '2:05');
});

test('parseQuotaInfo detects per-minute and daily Gemini TTS 429 quota limits', () => {
  const rpm = parseQuotaInfo(
    '{"error":{"code":429,"status":"RESOURCE_EXHAUSTED","quotaId":"GenerateRequestsPerMinutePerProjectPerModel-FreeTier","retryDelay":"54s"}}'
  );
  assert.equal(rpm.isQuotaExhausted, true);
  assert.equal(rpm.scope, 'minute');
  assert.equal(rpm.retryAfterSeconds, 54);
  assert.equal(computeAiCooldownMs(rpm), 54000);

  const rpd = parseQuotaInfo(
    '{"error":{"code":429,"status":"RESOURCE_EXHAUSTED","quotaId":"GenerateRequestsPerDayPerProjectPerModel-FreeTier","retryDelay":"82577s"}}'
  );
  assert.equal(rpd.isQuotaExhausted, true);
  assert.equal(rpd.scope, 'daily');
  assert.equal(rpd.retryAfterSeconds, 82577);
  assert.ok(computeAiCooldownMs(rpd) >= 30 * 60 * 1000);

  const normal = parseQuotaInfo('Network timeout');
  assert.equal(normal.isQuotaExhausted, false);
  assert.equal(computeAiCooldownMs(normal), 0);
});

