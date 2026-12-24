import test from 'node:test';
import assert from 'node:assert/strict';
import {
  countOnlineDevotees,
  formatPlatformCount,
  generatePresenceSessionId,
  isPresenceActive,
  isValidPresenceSessionId,
  PRESENCE_WINDOW_MS,
  shouldRecordSiteVisit,
} from './platformStatsLogic.ts';

test('generatePresenceSessionId produces a valid Firestore-safe session ID', () => {
  const generated = generatePresenceSessionId();
  assert.equal(isValidPresenceSessionId(generated), true);
  assert.equal(isValidPresenceSessionId('bad/id/with/slashes'), false);
  assert.equal(isValidPresenceSessionId('short'), false);
});

test('isPresenceActive respects the 2-minute window', () => {
  const now = 1_700_000_000_000;
  assert.equal(isPresenceActive(now - 30_000, now), true);
  assert.equal(isPresenceActive(now - PRESENCE_WINDOW_MS, now), true);
  assert.equal(isPresenceActive(now - PRESENCE_WINDOW_MS - 1, now), false);
  assert.equal(isPresenceActive(null, now), false);
});

test('countOnlineDevotees deduplicates sessions, drops stale ones, and includes local session', () => {
  const now = 1_700_000_000_000;
  const count = countOnlineDevotees(
    [
      { sessionId: 'session-alpha-1234', lastSeenMs: now - 10_000 },
      { sessionId: 'session-alpha-1234', lastSeenMs: now - 5_000 },
      { sessionId: 'session-beta-5678', lastSeenMs: now - 90_000 },
      { sessionId: 'session-stale-9999', lastSeenMs: now - PRESENCE_WINDOW_MS - 5_000 },
    ],
    now,
    'session-local-0001'
  );
  assert.equal(count, 3);
});

test('shouldRecordSiteVisit records only once per browser session', () => {
  assert.equal(shouldRecordSiteVisit(null), true);
  assert.equal(shouldRecordSiteVisit(''), true);
  assert.equal(shouldRecordSiteVisit('1'), false);
});

test('formatPlatformCount formats counts cleanly', () => {
  assert.equal(formatPlatformCount(0), '0');
  assert.equal(formatPlatformCount(-5), '0');
  assert.equal(formatPlatformCount(1254.9), '1,254');
});
