import assert from 'node:assert/strict';
import test from 'node:test';
import {
  classifyClientError,
  clearDisposableCaches,
  shouldTriggerAutoReload,
} from './selfHealing.ts';
import {
  pruneExpiredEntries,
  ServiceCircuitBreaker,
} from '../../server/resilience.ts';

test('classifyClientError identifies chunk, quota, service-worker, offline, and transient errors', () => {
  assert.equal(
    classifyClientError(new Error('Failed to fetch dynamically imported module: /assets/x.js')),
    'chunk-load'
  );
  assert.equal(classifyClientError(new Error('QuotaExceededError: storage full')), 'storage-quota');
  assert.equal(classifyClientError(new Error('ServiceWorker importScripts failed')), 'service-worker');
  assert.equal(classifyClientError(new Error('Failed to fetch')), 'offline-network');
  assert.equal(classifyClientError(new Error('ResizeObserver loop limit exceeded')), 'transient-render');
  assert.equal(classifyClientError(new Error('Some unexpected bug')), 'unknown');
});

test('clearDisposableCaches removes only disposable caches and preserves user favorites/sanctuary', () => {
  const store = new Map<string, string>([
    ['sacred_kerala_weather_v1', '{}'],
    ['sacred_open_audio_cache_v1', '[]'],
    ['sacred_pilgrim_favorites_v1', '["ayyappa"]'],
    ['kerala_pilgrimage_itinerary_v1', '[]'],
  ]);
  const removed = clearDisposableCaches({
    removeItem: (key: string) => {
      store.delete(key);
    },
  });
  assert.ok(removed >= 2);
  assert.equal(store.has('sacred_kerala_weather_v1'), false);
  assert.equal(store.has('sacred_open_audio_cache_v1'), false);
  assert.equal(store.has('sacred_pilgrim_favorites_v1'), true);
  assert.equal(store.has('kerala_pilgrimage_itinerary_v1'), true);
});

test('shouldTriggerAutoReload enforces cooldown to prevent reload loops', () => {
  assert.equal(shouldTriggerAutoReload(10_000, null), true);
  assert.equal(shouldTriggerAutoReload(20_000, 15_000), false);
  assert.equal(shouldTriggerAutoReload(40_000, 15_000), true);
});

test('ServiceCircuitBreaker transitions cleanly across closed, open, half-open, and recovered states', () => {
  const breaker = new ServiceCircuitBreaker({
    name: 'test-upstream',
    failureThreshold: 2,
    cooldownMs: 1000,
  });
  assert.equal(breaker.getState(100).status, 'closed');
  assert.equal(breaker.canAttempt(100), true);

  breaker.recordFailure(new Error('timeout'), 100);
  assert.equal(breaker.getState(100).status, 'closed');

  breaker.recordFailure(new Error('503'), 200);
  assert.equal(breaker.getState(300).status, 'open');
  assert.equal(breaker.canAttempt(300), false);

  assert.equal(breaker.getState(1500).status, 'half-open');
  assert.equal(breaker.canAttempt(1500), true);

  breaker.recordSuccess();
  assert.equal(breaker.getState(1600).status, 'closed');
});

test('pruneExpiredEntries removes only expired cache entries', () => {
  const cache = new Map<string, { expiresAt: number; value: string }>([
    ['expired', { expiresAt: 500, value: 'old' }],
    ['fresh', { expiresAt: 2000, value: 'new' }],
  ]);
  const removed = pruneExpiredEntries(cache, 1000);
  assert.equal(removed, 1);
  assert.equal(cache.has('expired'), false);
  assert.equal(cache.has('fresh'), true);
});
