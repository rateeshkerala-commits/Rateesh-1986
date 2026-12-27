export const REFERRAL_CHANNELS = [
  'whatsapp',
  'facebook',
  'instagram',
  'youtube',
  'telegram',
  'x',
  'threads',
  'bluesky',
  'linkedin',
  'reddit',
  'pinterest',
  'qr_poster',
  'google_search',
  'temple_committee',
  'direct',
  'other',
] as const;

export type ReferralChannel = (typeof REFERRAL_CHANNELS)[number];

export type GrowthEntryType = 'revenue' | 'devotees';

export interface GrowthRecord {
  id: string;
  authorId: string;
  entryType: GrowthEntryType;
  recordDate: string; // YYYY-MM-DD
  channel: ReferralChannel;
  templeSlug: string;
  category: string;
  amountInr: number;
  devoteesAdded: number;
  note: string;
  createdAtMs: number;
}

export interface GrowthDraftInput {
  entryType: GrowthEntryType;
  recordDate: string;
  channel: ReferralChannel;
  templeSlug: string;
  category: string;
  amountInr: string | number;
  devoteesAdded: string | number;
  note: string;
}

export interface GrowthChannelSummary {
  channel: ReferralChannel;
  label: string;
  visits: number;
  revenueInr: number;
  devoteesAdded: number;
}

export interface MonthlyGrowthPoint {
  month: string; // YYYY-MM
  label: string;
  revenueInr: number;
  devoteesAdded: number;
}

export interface GrowthSummary {
  totalRevenueInr: number;
  totalDevoteesAdded: number;
  totalReferralVisits: number;
  revenuePer1000Visits: number | null;
  devoteesPer100Visits: number | null;
  byChannel: GrowthChannelSummary[];
  byMonth: MonthlyGrowthPoint[];
}

export const GROWTH_LIMITS = {
  CATEGORY_MIN: 2,
  CATEGORY_MAX: 60,
  NOTE_MAX: 300,
  TEMPLE_SLUG_MAX: 64,
  AMOUNT_INR_MAX: 100_000_000,
  DEVOTEES_MAX: 1_000_000,
} as const;

export const REFERRAL_SESSION_STORAGE_KEY = 'sacred_kerala_referral_recorded_v1';

export const REVENUE_CATEGORIES = [
  'Sponsorship',
  'Donation / Seva',
  'Vazhipadu Referral',
  'Ad Revenue',
  'Committee Listing',
  'Affiliate / Partner',
  'Membership',
] as const;

export const DEVOTEE_CATEGORIES = [
  'New Devotees',
  'WhatsApp Group Joined',
  'Committee Onboarded',
  'QR Scan Signup',
  'Festival Referral',
  'Forum Member',
] as const;

export const CHANNEL_LABELS: Record<ReferralChannel, string> = {
  whatsapp: 'WhatsApp',
  facebook: 'Facebook',
  instagram: 'Instagram',
  youtube: 'YouTube',
  telegram: 'Telegram',
  x: 'X (Twitter)',
  threads: 'Threads',
  bluesky: 'Bluesky',
  linkedin: 'LinkedIn',
  reddit: 'Reddit',
  pinterest: 'Pinterest',
  qr_poster: 'QR Poster / Print',
  google_search: 'Google Search',
  temple_committee: 'Temple Committee',
  direct: 'Direct Visit',
  other: 'Other Referral',
};

const ADMIN_EMAILS = new Set([
  'rateesh@nikkoucorporation.com',
  'rateeshkerala@gmail.com',
]);

export function isKnownAdminEmail(email: string | null | undefined, verified?: boolean): boolean {
  if (!email || verified === false) return false;
  return ADMIN_EMAILS.has(email.trim().toLowerCase());
}

export function isValidReferralChannel(val: string): val is ReferralChannel {
  return (REFERRAL_CHANNELS as readonly string[]).includes(val);
}

export function normalizeReferralChannel(
  utmSource?: string | null,
  referrerUrl?: string | null,
): ReferralChannel {
  const cleanUtm = (utmSource ?? '').trim().toLowerCase();
  if (cleanUtm) {
    if (isValidReferralChannel(cleanUtm)) return cleanUtm;
    if (cleanUtm.includes('wa') || cleanUtm.includes('whatsapp')) return 'whatsapp';
    if (cleanUtm.includes('fb') || cleanUtm.includes('face')) return 'facebook';
    if (cleanUtm.includes('ig') || cleanUtm.includes('insta')) return 'instagram';
    if (cleanUtm.includes('yt') || cleanUtm.includes('youtube')) return 'youtube';
    if (cleanUtm.includes('tg') || cleanUtm.includes('telegram')) return 'telegram';
    if (cleanUtm.includes('twit') || cleanUtm === 'x') return 'x';
    if (cleanUtm.includes('qr')) return 'qr_poster';
    if (cleanUtm.includes('google')) return 'google_search';
    if (cleanUtm.includes('committee') || cleanUtm.includes('temple')) return 'temple_committee';
    return 'other';
  }

  const cleanRef = (referrerUrl ?? '').trim().toLowerCase();
  if (!cleanRef) return 'direct';
  if (cleanRef.includes('whatsapp') || cleanRef.includes('wa.me')) return 'whatsapp';
  if (cleanRef.includes('facebook.') || cleanRef.includes('fb.com')) return 'facebook';
  if (cleanRef.includes('instagram.')) return 'instagram';
  if (cleanRef.includes('youtube.') || cleanRef.includes('youtu.be')) return 'youtube';
  if (cleanRef.includes('t.me') || cleanRef.includes('telegram.')) return 'telegram';
  if (cleanRef.includes('twitter.') || cleanRef.includes('x.com')) return 'x';
  if (cleanRef.includes('threads.net')) return 'threads';
  if (cleanRef.includes('bsky.app')) return 'bluesky';
  if (cleanRef.includes('linkedin.')) return 'linkedin';
  if (cleanRef.includes('reddit.')) return 'reddit';
  if (cleanRef.includes('pinterest.')) return 'pinterest';
  if (cleanRef.includes('google.')) return 'google_search';
  return 'other';
}

export function shouldRecordReferral(flag: string | null): boolean {
  return flag !== '1';
}

export function formatInr(amount: number): string {
  if (!Number.isFinite(amount) || amount < 0) return '₹0';
  return `₹${Math.floor(amount).toLocaleString('en-IN')}`;
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const SLUG_RE = /^[a-zA-Z0-9_-]{1,64}$/;

export function validateGrowthDraft(draft: GrowthDraftInput):
  | {
      ok: true;
      value: {
        entryType: GrowthEntryType;
        recordDate: string;
        channel: ReferralChannel;
        templeSlug: string;
        category: string;
        amountInr: number;
        devoteesAdded: number;
        note: string;
      };
    }
  | { ok: false; error: string } {
  const entryType: GrowthEntryType = draft.entryType === 'devotees' ? 'devotees' : 'revenue';
  const recordDate = draft.recordDate.trim();
  if (!DATE_RE.test(recordDate)) {
    return { ok: false, error: 'Please select a valid date (YYYY-MM-DD).' };
  }

  const channel = isValidReferralChannel(draft.channel) ? draft.channel : 'other';
  const rawSlug = draft.templeSlug.trim() || 'all';
  if (!SLUG_RE.test(rawSlug)) {
    return { ok: false, error: 'Invalid temple reference.' };
  }

  const category = draft.category.trim();
  if (category.length < GROWTH_LIMITS.CATEGORY_MIN || category.length > GROWTH_LIMITS.CATEGORY_MAX) {
    return {
      ok: false,
      error: `Category must be between ${GROWTH_LIMITS.CATEGORY_MIN} and ${GROWTH_LIMITS.CATEGORY_MAX} characters.`,
    };
  }

  const parsedAmount = Math.floor(Number(draft.amountInr || 0));
  const parsedDevotees = Math.floor(Number(draft.devoteesAdded || 0));

  if (!Number.isFinite(parsedAmount) || parsedAmount < 0 || parsedAmount > GROWTH_LIMITS.AMOUNT_INR_MAX) {
    return { ok: false, error: 'Amount must be between ₹0 and ₹10,00,00,000.' };
  }
  if (!Number.isFinite(parsedDevotees) || parsedDevotees < 0 || parsedDevotees > GROWTH_LIMITS.DEVOTEES_MAX) {
    return { ok: false, error: 'Devotees added must be between 0 and 10,00,000.' };
  }

  const amountInr = entryType === 'revenue' ? parsedAmount : parsedAmount;
  const devoteesAdded = parsedDevotees;

  if (amountInr === 0 && devoteesAdded === 0) {
    return { ok: false, error: 'Enter a revenue amount (₹) or number of devotees added.' };
  }

  const note = draft.note.trim().slice(0, GROWTH_LIMITS.NOTE_MAX);

  return {
    ok: true,
    value: {
      entryType,
      recordDate,
      channel,
      templeSlug: rawSlug,
      category,
      amountInr,
      devoteesAdded,
      note,
    },
  };
}

function formatMonthLabel(monthKey: string): string {
  const [y, m] = monthKey.split('-');
  const monthIdx = Number(m) - 1;
  const names = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  if (!y || !Number.isInteger(monthIdx) || monthIdx < 0 || monthIdx > 11) return monthKey;
  return `${names[monthIdx]} ${y.slice(-2)}`;
}

export function summarizeGrowthRecords(
  records: ReadonlyArray<GrowthRecord>,
  referralVisits: Partial<Record<ReferralChannel, number>>,
  totalSiteVisits: number | null,
): GrowthSummary {
  let totalRevenueInr = 0;
  let totalDevoteesAdded = 0;

  const channelMap = new Map<ReferralChannel, { visits: number; revenueInr: number; devoteesAdded: number }>();
  const ensure = (ch: ReferralChannel) => {
    let bucket = channelMap.get(ch);
    if (!bucket) {
      bucket = { visits: 0, revenueInr: 0, devoteesAdded: 0 };
      channelMap.set(ch, bucket);
    }
    return bucket;
  };

  let totalReferralVisits = 0;
  for (const ch of REFERRAL_CHANNELS) {
    const v = referralVisits[ch];
    if (typeof v === 'number' && Number.isFinite(v) && v > 0) {
      const safe = Math.floor(v);
      ensure(ch).visits += safe;
      totalReferralVisits += safe;
    }
  }

  const monthMap = new Map<string, { revenueInr: number; devoteesAdded: number }>();

  for (const rec of records) {
    const rev = Number.isFinite(rec.amountInr) && rec.amountInr > 0 ? Math.floor(rec.amountInr) : 0;
    const dev = Number.isFinite(rec.devoteesAdded) && rec.devoteesAdded > 0 ? Math.floor(rec.devoteesAdded) : 0;
    totalRevenueInr += rev;
    totalDevoteesAdded += dev;

    const bucket = ensure(rec.channel);
    bucket.revenueInr += rev;
    bucket.devoteesAdded += dev;

    const month = rec.recordDate.slice(0, 7);
    if (/^\d{4}-\d{2}$/.test(month)) {
      const mb = monthMap.get(month) ?? { revenueInr: 0, devoteesAdded: 0 };
      mb.revenueInr += rev;
      mb.devoteesAdded += dev;
      monthMap.set(month, mb);
    }
  }

  const byChannel: GrowthChannelSummary[] = [...channelMap.entries()]
    .map(([channel, stats]) => ({
      channel,
      label: CHANNEL_LABELS[channel],
      visits: stats.visits,
      revenueInr: stats.revenueInr,
      devoteesAdded: stats.devoteesAdded,
    }))
    .filter((row) => row.visits > 0 || row.revenueInr > 0 || row.devoteesAdded > 0)
    .sort((a, b) => b.revenueInr - a.revenueInr || b.devoteesAdded - a.devoteesAdded || b.visits - a.visits);

  const byMonth: MonthlyGrowthPoint[] = [...monthMap.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-6)
    .map(([month, stats]) => ({
      month,
      label: formatMonthLabel(month),
      revenueInr: stats.revenueInr,
      devoteesAdded: stats.devoteesAdded,
    }));

  const visitBase = totalSiteVisits && totalSiteVisits > 0 ? totalSiteVisits : totalReferralVisits;
  const revenuePer1000Visits =
    visitBase > 0 ? Math.round((totalRevenueInr / visitBase) * 1000) : null;
  const devoteesPer100Visits =
    visitBase > 0 ? Number(((totalDevoteesAdded / visitBase) * 100).toFixed(1)) : null;

  return {
    totalRevenueInr,
    totalDevoteesAdded,
    totalReferralVisits,
    revenuePer1000Visits,
    devoteesPer100Visits,
    byChannel,
    byMonth,
  };
}

function escapeCsvCell(val: string | number): string {
  const str = String(val ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function buildGrowthCsv(records: ReadonlyArray<GrowthRecord>): string {
  const headers = [
    'Date',
    'Type',
    'Channel',
    'Temple',
    'Category',
    'Amount (INR)',
    'Devotees Added',
    'Note',
  ];
  const lines = [headers.join(',')];
  for (const r of records) {
    lines.push(
      [
        r.recordDate,
        r.entryType,
        CHANNEL_LABELS[r.channel],
        r.templeSlug,
        r.category,
        r.amountInr,
        r.devoteesAdded,
        r.note,
      ]
        .map(escapeCsvCell)
        .join(','),
    );
  }
  return lines.join('\n');
}
