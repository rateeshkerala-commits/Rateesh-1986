import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildGrowthCsv,
  formatInr,
  isKnownAdminEmail,
  normalizeReferralChannel,
  summarizeGrowthRecords,
  validateGrowthDraft,
  type GrowthRecord,
} from './growthTrackerLogic.ts';

test('normalizeReferralChannel maps UTM parameters and referrers into allowed channels', () => {
  assert.equal(normalizeReferralChannel('WhatsApp', null), 'whatsapp');
  assert.equal(normalizeReferralChannel('qr_poster', null), 'qr_poster');
  assert.equal(normalizeReferralChannel('fb-post', null), 'facebook');
  assert.equal(normalizeReferralChannel(null, 'https://www.instagram.com/'), 'instagram');
  assert.equal(normalizeReferralChannel(null, 'https://www.google.com/search?q=sabarimala'), 'google_search');
  assert.equal(normalizeReferralChannel(null, ''), 'direct');
});

test('validateGrowthDraft enforces bounds and rejects zero-value entries', () => {
  const bad = validateGrowthDraft({
    entryType: 'revenue',
    recordDate: '2026-12-26',
    channel: 'whatsapp',
    templeSlug: 'ayyappa',
    category: 'Sponsorship',
    amountInr: 0,
    devoteesAdded: 0,
    note: '',
  });
  assert.equal(bad.ok, false);

  const ok = validateGrowthDraft({
    entryType: 'revenue',
    recordDate: '2026-12-26',
    channel: 'whatsapp',
    templeSlug: 'ayyappa',
    category: 'Sponsorship',
    amountInr: 2500.9,
    devoteesAdded: 12,
    note: 'Mandala season sponsor',
  });
  assert.equal(ok.ok, true);
  if (ok.ok) {
    assert.equal(ok.value.amountInr, 2500);
    assert.equal(ok.value.devoteesAdded, 12);
  }
});

test('summarizeGrowthRecords computes totals, channel breakdown, monthly trends, and RPM', () => {
  const records: GrowthRecord[] = [
    {
      id: '1',
      authorId: 'admin',
      entryType: 'revenue',
      recordDate: '2026-11-15',
      channel: 'whatsapp',
      templeSlug: 'ayyappa',
      category: 'Sponsorship',
      amountInr: 5000,
      devoteesAdded: 40,
      note: '',
      createdAtMs: 1,
    },
    {
      id: '2',
      authorId: 'admin',
      entryType: 'devotees',
      recordDate: '2026-12-02',
      channel: 'qr_poster',
      templeSlug: 'muchilot',
      category: 'QR Scan Signup',
      amountInr: 0,
      devoteesAdded: 25,
      note: '',
      createdAtMs: 2,
    },
  ];

  const summary = summarizeGrowthRecords(
    records,
    { whatsapp: 120, qr_poster: 80 },
    500,
  );
  assert.equal(summary.totalRevenueInr, 5000);
  assert.equal(summary.totalDevoteesAdded, 65);
  assert.equal(summary.totalReferralVisits, 200);
  assert.equal(summary.revenuePer1000Visits, 10000);
  assert.equal(summary.devoteesPer100Visits, 13);
  assert.equal(summary.byChannel[0].channel, 'whatsapp');
  assert.equal(summary.byMonth.length, 2);
});

test('formatInr and buildGrowthCsv format rupees and escape commas safely', () => {
  assert.equal(formatInr(125000), '₹1,25,000');
  assert.equal(isKnownAdminEmail('rateeshkerala@gmail.com', true), true);
  assert.equal(isKnownAdminEmail('rateeshkerala@gmail.com', false), false);
  assert.equal(isKnownAdminEmail('someone@example.com', true), false);

  const csv = buildGrowthCsv([
    {
      id: '1',
      authorId: 'admin',
      entryType: 'revenue',
      recordDate: '2026-12-26',
      channel: 'facebook',
      templeSlug: 'vishnu',
      category: 'Donation / Seva',
      amountInr: 1500,
      devoteesAdded: 3,
      note: 'Guruvayur, Thrissur',
      createdAtMs: 1,
    },
  ]);
  assert.ok(csv.includes('"Guruvayur, Thrissur"'));
});
