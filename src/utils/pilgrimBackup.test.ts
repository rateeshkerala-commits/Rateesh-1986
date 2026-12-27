import assert from 'node:assert/strict';
import test from 'node:test';
import {
  applyPilgrimBackup,
  buildPilgrimBackupPayload,
  parseAndValidatePilgrimBackup,
  PILGRIM_ITINERARY_KEY,
} from './pilgrimBackup.ts';
import {
  PILGRIM_CHECKLIST_KEY,
  PILGRIM_FAVORITES_KEY,
  PILGRIM_MALAYALAM_KEY,
  PILGRIM_RASHI_PREF_KEY,
  PILGRIM_REMINDER_KEY,
} from './pilgrimProfileHelpers.ts';

function createMemoryStorage(initial: Record<string, string> = {}): Storage {
  const map = new Map(Object.entries(initial));
  return {
    get length() {
      return map.size;
    },
    clear() {
      map.clear();
    },
    getItem(key: string) {
      return map.has(key) ? map.get(key)! : null;
    },
    key(index: number) {
      return Array.from(map.keys())[index] ?? null;
    },
    removeItem(key: string) {
      map.delete(key);
    },
    setItem(key: string, value: string) {
      map.set(key, String(value));
    },
  };
}

test('buildPilgrimBackupPayload exports all saved sanctuary keys cleanly', () => {
  const store = createMemoryStorage({
    [PILGRIM_RASHI_PREF_KEY]: JSON.stringify({ rashiIndex: 3, birthNakshatramIndex: 7 }),
    [PILGRIM_FAVORITES_KEY]: JSON.stringify(['ayyappa', 'muchilot']),
    [PILGRIM_CHECKLIST_KEY]: JSON.stringify([
      { id: 'c1', label: 'Pack Virtual-Q', category: 'booking', done: true },
    ]),
    [PILGRIM_REMINDER_KEY]: JSON.stringify({
      templeSlug: 'ayyappa',
      templeLabel: 'Sabarimala',
      visitDateIso: '2026-12-27',
      slotLabel: 'Morning Darshan',
      notes: 'Group of 4',
    }),
    [PILGRIM_MALAYALAM_KEY]: 'true',
    [PILGRIM_ITINERARY_KEY]: JSON.stringify({
      title: 'North Malabar Trip',
      originQuery: 'Kannur',
      slugs: ['parashinni-muthappan', 'madayikavu-bhagavathi'],
    }),
  });

  const payload = buildPilgrimBackupPayload(store);
  assert.equal(payload.version, 1);
  assert.deepEqual(payload.data.favoriteSlugs, ['ayyappa', 'muchilot']);
  assert.equal(payload.data.birthStarPref?.birthNakshatramIndex, 7);
  assert.equal(payload.data.checklist?.length, 1);
  assert.equal(payload.data.reminder?.visitDateIso, '2026-12-27');
  assert.equal(payload.data.showMalayalam, true);
  assert.equal(payload.data.itinerary?.slugs.length, 2);
});

test('parseAndValidatePilgrimBackup rejects invalid JSON and unsupported versions', () => {
  const badJson = parseAndValidatePilgrimBackup('{broken');
  assert.equal(badJson.ok, false);

  const wrongVersion = parseAndValidatePilgrimBackup(JSON.stringify({ version: 99, data: {} }));
  assert.equal(wrongVersion.ok, false);

  const emptyData = parseAndValidatePilgrimBackup(JSON.stringify({ version: 1, data: {} }));
  assert.equal(emptyData.ok, false);
});

test('parseAndValidatePilgrimBackup deduplicates favorites, filters malformed items, and applies safely', () => {
  const raw = JSON.stringify({
    version: 1,
    data: {
      birthStarPref: { rashiIndex: 5, birthNakshatramIndex: 99 },
      favoriteSlugs: ['muchilot', 'muchilot', 'ayyappa', ''],
      checklist: [
        { id: '1', label: 'Valid item', category: 'travel', done: false },
        { id: '2', done: true }, // missing label, ignored
      ],
      reminder: {
        templeSlug: 'surya',
        visitDateIso: 'not-a-date', // invalid date, ignored
      },
      showMalayalam: true,
    },
  });

  const parsed = parseAndValidatePilgrimBackup(raw);
  assert.equal(parsed.ok, true);
  if (!parsed.ok) return;
  assert.deepEqual(parsed.payload.data.favoriteSlugs, ['muchilot', 'ayyappa']);
  assert.equal(parsed.payload.data.birthStarPref?.birthNakshatramIndex, null);
  assert.equal(parsed.payload.data.checklist?.length, 1);
  assert.equal(parsed.payload.data.reminder, undefined);

  const target = createMemoryStorage();
  applyPilgrimBackup(parsed.payload, target);
  assert.equal(target.getItem(PILGRIM_MALAYALAM_KEY), 'true');
  assert.deepEqual(JSON.parse(target.getItem(PILGRIM_FAVORITES_KEY)!), ['muchilot', 'ayyappa']);
});

test('parseAndValidatePilgrimBackup rejects oversized backup payloads', () => {
  const huge = ' '.repeat(260_000);
  const res = parseAndValidatePilgrimBackup(huge);
  assert.equal(res.ok, false);
});
