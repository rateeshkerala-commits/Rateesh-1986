import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import {
  BarChart3,
  Download,
  IndianRupee,
  Lock,
  LogIn,
  Plus,
  RefreshCw,
  Trash2,
  TrendingUp,
  UserPlus,
  Users,
} from 'lucide-react';
import type { SanctuaryTempleEntry } from './MyPilgrimSanctuaryWidget';
import {
  db,
  handleFirestoreError,
  isFirestoreOfflineError,
  OperationType,
} from '../lib/firebase';
import {
  buildGrowthCsv,
  CHANNEL_LABELS,
  DEVOTEE_CATEGORIES,
  formatInr,
  GROWTH_LIMITS,
  isKnownAdminEmail,
  isValidReferralChannel,
  REFERRAL_CHANNELS,
  REVENUE_CATEGORIES,
  summarizeGrowthRecords,
  validateGrowthDraft,
  type GrowthEntryType,
  type GrowthRecord,
  type ReferralChannel,
} from '../utils/growthTrackerLogic';
import { formatPlatformCount } from '../utils/platformStatsLogic';

interface GrowthTrackerDashboardProps {
  allTemples: ReadonlyArray<SanctuaryTempleEntry>;
  activeDevotees: number;
  totalVisits: number | null;
  authReady: boolean;
  user: User | null;
  onSignIn: () => void;
}

const TODAY_ISO = () => new Date().toISOString().slice(0, 10);

function parseTimestampMs(raw: unknown): number {
  if (raw instanceof Timestamp) return raw.toMillis();
  return Date.now();
}

export function GrowthTrackerDashboard({
  allTemples,
  activeDevotees,
  totalVisits,
  authReady,
  user,
  onSignIn,
}: GrowthTrackerDashboardProps) {
  const isAdminUser = Boolean(
    user && isKnownAdminEmail(user.email, user.emailVerified),
  );

  const [records, setRecords] = useState<GrowthRecord[]>([]);
  const [referralVisits, setReferralVisits] = useState<Partial<Record<ReferralChannel, number>>>({});
  const [loading, setLoading] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);
  const [statusSuccess, setStatusSuccess] = useState<string | null>(null);

  // New entry form state
  const [entryType, setEntryType] = useState<GrowthEntryType>('revenue');
  const [recordDate, setRecordDate] = useState<string>(TODAY_ISO);
  const [channel, setChannel] = useState<ReferralChannel>('whatsapp');
  const [templeSlug, setTempleSlug] = useState<string>('all');
  const [category, setCategory] = useState<string>(REVENUE_CATEGORIES[0]);
  const [amountInr, setAmountInr] = useState<string>('');
  const [devoteesAdded, setDevoteesAdded] = useState<string>('');
  const [note, setNote] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);

  const loadData = useCallback(async () => {
    if (!authReady || !user || !isAdminUser) return;
    setLoading(true);
    setStatusError(null);
    try {
      const [recordsSnap, referralsSnap] = await Promise.all([
        getDocs(
          query(
            collection(db, 'growthRecords'),
            orderBy('recordDate', 'desc'),
            limit(250),
          ),
        ),
        getDocs(query(collection(db, 'referralStats'), limit(32))),
      ]);

      const nextRecords: GrowthRecord[] = recordsSnap.docs.map((snap) => {
        const d = snap.data();
        const ch = typeof d?.channel === 'string' && isValidReferralChannel(d.channel) ? d.channel : 'other';
        return {
          id: snap.id,
          authorId: typeof d?.authorId === 'string' ? d.authorId : '',
          entryType: d?.entryType === 'devotees' ? 'devotees' : 'revenue',
          recordDate: typeof d?.recordDate === 'string' ? d.recordDate : TODAY_ISO(),
          channel: ch,
          templeSlug: typeof d?.templeSlug === 'string' ? d.templeSlug : 'all',
          category: typeof d?.category === 'string' ? d.category : 'General',
          amountInr: typeof d?.amountInr === 'number' ? d.amountInr : 0,
          devoteesAdded: typeof d?.devoteesAdded === 'number' ? d.devoteesAdded : 0,
          note: typeof d?.note === 'string' ? d.note : '',
          createdAtMs: parseTimestampMs(d?.createdAt),
        };
      });

      const nextReferrals: Partial<Record<ReferralChannel, number>> = {};
      for (const snap of referralsSnap.docs) {
        const d = snap.data();
        const ch = typeof d?.channel === 'string' && isValidReferralChannel(d.channel)
          ? d.channel
          : isValidReferralChannel(snap.id)
            ? snap.id
            : null;
        if (ch && typeof d?.visits === 'number' && Number.isFinite(d.visits)) {
          nextReferrals[ch] = Math.floor(d.visits);
        }
      }

      setRecords(nextRecords);
      setReferralVisits(nextReferrals);
    } catch (err) {
      if (isFirestoreOfflineError(err)) {
        setStatusError('You appear offline. Reconnect to refresh your saved growth records.');
      } else {
        setStatusError('Unable to load growth records. Ensure you are signed in with a verified admin Google account.');
        try {
          handleFirestoreError(err, OperationType.LIST, 'growthRecords');
        } catch {
          // logged with full context by handleFirestoreError
        }
      }
    } finally {
      setLoading(false);
    }
  }, [authReady, user, isAdminUser]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const summary = useMemo(
    () => summarizeGrowthRecords(records, referralVisits, totalVisits),
    [records, referralVisits, totalVisits],
  );

  const templeNameMap = useMemo(() => {
    const map = new Map<string, string>();
    map.set('all', 'All Kerala Portal');
    for (const t of allTemples) {
      map.set(t.slug, t.name);
    }
    return map;
  }, [allTemples]);

  const maxChannelRevenue = useMemo(
    () => Math.max(1, ...summary.byChannel.map((c) => c.revenueInr)),
    [summary.byChannel],
  );
  const maxChannelVisits = useMemo(
    () => Math.max(1, ...summary.byChannel.map((c) => c.visits)),
    [summary.byChannel],
  );
  const maxMonthRev = useMemo(
    () => Math.max(1, ...summary.byMonth.map((m) => m.revenueInr)),
    [summary.byMonth],
  );
  const maxMonthDev = useMemo(
    () => Math.max(1, ...summary.byMonth.map((m) => m.devoteesAdded)),
    [summary.byMonth],
  );

  const handleTypeChange = (next: GrowthEntryType) => {
    setEntryType(next);
    setCategory(next === 'revenue' ? REVENUE_CATEGORIES[0] : DEVOTEE_CATEGORIES[0]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isAdminUser) return;
    setStatusError(null);
    setStatusSuccess(null);

    const validated = validateGrowthDraft({
      entryType,
      recordDate,
      channel,
      templeSlug,
      category,
      amountInr,
      devoteesAdded,
      note,
    });
    if (!validated.ok) {
      setStatusError(validated.error);
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        authorId: user.uid,
        entryType: validated.value.entryType,
        recordDate: validated.value.recordDate,
        channel: validated.value.channel,
        templeSlug: validated.value.templeSlug,
        category: validated.value.category,
        amountInr: validated.value.amountInr,
        devoteesAdded: validated.value.devoteesAdded,
        note: validated.value.note,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      const ref = await addDoc(collection(db, 'growthRecords'), payload);
      const created: GrowthRecord = {
        id: ref.id,
        authorId: user.uid,
        ...validated.value,
        createdAtMs: Date.now(),
      };
      setRecords((prev) =>
        [created, ...prev].sort((a, b) => b.recordDate.localeCompare(a.recordDate)),
      );
      setAmountInr('');
      setDevoteesAdded('');
      setNote('');
      setStatusSuccess('Growth entry saved to Firestore.');
      window.setTimeout(() => setStatusSuccess(null), 3000);
    } catch (err) {
      setStatusError('Could not save growth entry. Please try again.');
      try {
        handleFirestoreError(err, OperationType.CREATE, 'growthRecords');
      } catch {
        // logged with full context by handleFirestoreError
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (recordId: string) => {
    if (!user || !isAdminUser) return;
    setStatusError(null);
    try {
      await deleteDoc(doc(db, 'growthRecords', recordId));
      setRecords((prev) => prev.filter((r) => r.id !== recordId));
      setStatusSuccess('Entry removed.');
      window.setTimeout(() => setStatusSuccess(null), 2500);
    } catch (err) {
      setStatusError('Could not remove entry.');
      try {
        handleFirestoreError(err, OperationType.DELETE, `growthRecords/${recordId}`);
      } catch {
        // logged with full context by handleFirestoreError
      }
    }
  };

  const handleExportCsv = () => {
    if (records.length === 0) return;
    const csv = buildGrowthCsv(records);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `sacred-kerala-growth-ledger-${TODAY_ISO()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div id="growth-tracker" className="pt-4 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9B1C1C] dark:text-[#FDE68A]">
            <TrendingUp className="w-3.5 h-3.5" />
            Revenue &amp; Devotee Growth Tracker
          </p>
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
            Track Devotees Added &amp; Revenue by Channel
          </h3>
          <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#ABA397] max-w-2xl">
            Live visitor counts and online referral arrivals are captured automatically. Revenue
            (INR) and devotee signups are stored privately for verified site administrators only.
          </p>
        </div>

        {isAdminUser && (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => void loadData()}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF]/90 dark:bg-[#12192B] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C] transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              disabled={records.length === 0}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1C1917] dark:bg-[#F59E0B] text-[#FFFFFF] dark:text-[#0C111E] text-xs font-medium hover:opacity-90 transition-opacity disabled:opacity-40"
            >
              <Download className="w-3.5 h-3.5" />
              Export CSV
            </button>
          </div>
        )}
      </div>

      {/* Public Live Reach KPIs (always visible to everyone) */}
      <div className={`grid grid-cols-2 ${isAdminUser ? 'lg:grid-cols-4' : 'lg:grid-cols-2'} gap-3 items-stretch`}>
        <div className="brass-lamp-card h-full rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/90 dark:bg-[#12192B]/90 p-4 flex flex-col justify-between gap-1.5">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#57534E] dark:text-[#ABA397]">
            <Users className="w-3.5 h-3.5 text-[#14532D] dark:text-[#86EFAC] shrink-0" />
            Active Devotees Now
          </p>
          <p className="font-serif text-3xl font-semibold text-[#14532D] dark:text-[#86EFAC] tabular-nums leading-none">
            {formatPlatformCount(activeDevotees)}
          </p>
          <p className="text-[11px] text-[#57534E] dark:text-[#ABA397]">
            Real-time 2-minute window
          </p>
        </div>

        <div className="brass-lamp-card h-full rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/90 dark:bg-[#12192B]/90 p-4 flex flex-col justify-between gap-1.5">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#57534E] dark:text-[#ABA397]">
            <BarChart3 className="w-3.5 h-3.5 text-[#9B1C1C] dark:text-[#FDE68A] shrink-0" />
            Total Site Visits
          </p>
          <p className="font-serif text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] tabular-nums leading-none">
            {totalVisits !== null ? formatPlatformCount(totalVisits) : '—'}
          </p>
          <p className="text-[11px] text-[#57534E] dark:text-[#ABA397]">
            Auto-tracked once per session
          </p>
        </div>

        {isAdminUser && (
          <>
            <div className="brass-lamp-card h-full rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/90 dark:bg-[#12192B]/90 p-4 flex flex-col justify-between gap-1.5">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#57534E] dark:text-[#ABA397]">
                <IndianRupee className="w-3.5 h-3.5 text-[#B45309] dark:text-[#FCD34D] shrink-0" />
                Total Revenue Recorded
              </p>
              <p className="font-serif text-3xl font-semibold text-[#B45309] dark:text-[#FCD34D] tabular-nums leading-none">
                {formatInr(summary.totalRevenueInr)}
              </p>
              <p className="text-[11px] text-[#57534E] dark:text-[#ABA397] tabular-nums">
                {summary.revenuePer1000Visits !== null
                  ? `${formatInr(summary.revenuePer1000Visits)} per 1,000 visits`
                  : 'Log entries to measure RPM'}
              </p>
            </div>

            <div className="brass-lamp-card h-full rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/90 dark:bg-[#12192B]/90 p-4 flex flex-col justify-between gap-1.5">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#57534E] dark:text-[#ABA397]">
                <UserPlus className="w-3.5 h-3.5 text-[#9B1C1C] dark:text-[#FCA5A5] shrink-0" />
                Devotees Added (Ledger)
              </p>
              <p className="font-serif text-3xl font-semibold text-[#9B1C1C] dark:text-[#FCA5A5] tabular-nums leading-none">
                {formatPlatformCount(summary.totalDevoteesAdded)}
              </p>
              <p className="text-[11px] text-[#57534E] dark:text-[#ABA397] tabular-nums">
                {summary.devoteesPer100Visits !== null
                  ? `${summary.devoteesPer100Visits} added per 100 visits`
                  : 'Log entries to measure rate'}
              </p>
            </div>
          </>
        )}
      </div>

      {/* Admin Gate for non-admin / signed-out visitors */}
      {!isAdminUser ? (
        <div className="rounded-xl border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/85 dark:bg-[#101829]/85 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Lock className="w-5 h-5 text-[#9B1C1C] dark:text-[#FDE68A] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                Private Admin Revenue &amp; Attribution Ledger
              </h4>
              <p className="text-xs text-[#57534E] dark:text-[#ABA397] leading-relaxed max-w-xl">
                {user
                  ? `Signed in as ${user.email}. Financial records and channel attribution logs are restricted strictly to verified site administrators.`
                  : 'Sign in with the verified site administrator Google account to view referral breakdowns, record revenue (₹), track devotees added by campaign, and export CSV reports.'}
              </p>
            </div>
          </div>
          {!user && (
            <button
              type="button"
              onClick={onSignIn}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#9B1C1C] dark:bg-[#B45309] text-[#FFFFFF] text-xs font-medium hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
            >
              <LogIn className="w-4 h-4" />
              Admin Google Sign-In
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {/* Channel Performance + Monthly Trend */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-7 h-full flex flex-col rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/90 dark:bg-[#12192B]/90 p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                  Performance by Online Channel
                </h4>
                <span className="text-[11px] text-[#57534E] dark:text-[#ABA397] tabular-nums">
                  {formatPlatformCount(summary.totalReferralVisits)} tracked arrivals
                </span>
              </div>

              {summary.byChannel.length === 0 ? (
                <p className="text-xs text-[#57534E] dark:text-[#ABA397] py-6 text-center">
                  No channel visits or ledger entries recorded yet. Share UTM links from the Reach
                  &amp; Share tab or log your first entry below.
                </p>
              ) : (
                <div className="space-y-3">
                  {summary.byChannel.slice(0, 8).map((row) => (
                    <div key={row.channel} className="space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                          {row.label}
                        </span>
                        <span className="text-[11px] text-[#57534E] dark:text-[#ABA397] tabular-nums">
                          {formatPlatformCount(row.visits)} visits ·{' '}
                          <strong className="text-[#9B1C1C] dark:text-[#FCA5A5]">
                            {formatPlatformCount(row.devoteesAdded)} devotees
                          </strong>{' '}
                          ·{' '}
                          <strong className="text-[#B45309] dark:text-[#FCD34D]">
                            {formatInr(row.revenueInr)}
                          </strong>
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        <div className="h-2 rounded-full bg-[#EFE9DD] dark:bg-[#1F2A44] overflow-hidden" title="Arrival visits">
                          <div
                            className="h-full bg-[#14532D] dark:bg-[#6EE7B7] rounded-full transition-all"
                            style={{ width: `${Math.min(100, Math.round((row.visits / maxChannelVisits) * 100))}%` }}
                          />
                        </div>
                        <div className="h-2 rounded-full bg-[#EFE9DD] dark:bg-[#1F2A44] overflow-hidden" title="Revenue share">
                          <div
                            className="h-full bg-[#B45309] dark:bg-[#F59E0B] rounded-full transition-all"
                            style={{ width: `${Math.min(100, Math.round((row.revenueInr / maxChannelRevenue) * 100))}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                  <div className="flex items-center gap-4 pt-1 text-[10px] text-[#57534E] dark:text-[#ABA397]">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2 rounded-full bg-[#14532D] dark:bg-[#6EE7B7]" />
                      Auto-tracked visits
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2 rounded-full bg-[#B45309] dark:bg-[#F59E0B]" />
                      Revenue (₹)
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-5 h-full flex flex-col justify-between rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/90 dark:bg-[#12192B]/90 p-4 sm:p-5 space-y-4">
              <h4 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                Monthly Growth (Last 6 Months)
              </h4>

              {summary.byMonth.length === 0 ? (
                <p className="text-xs text-[#57534E] dark:text-[#ABA397] py-6 text-center">
                  Add your first revenue or devotee entry to see monthly trend bars.
                </p>
              ) : (
                <div className="grid grid-cols-6 gap-2 items-end h-40 pt-4">
                  {summary.byMonth.map((m) => (
                    <div key={m.month} className="flex flex-col items-center gap-1.5 h-full justify-end">
                      <div className="flex items-end gap-1 h-28 w-full justify-center">
                        <div
                          className="w-2.5 rounded-t bg-[#B45309] dark:bg-[#F59E0B] transition-all"
                          style={{ height: `${Math.max(m.revenueInr > 0 ? 8 : 0, Math.round((m.revenueInr / maxMonthRev) * 100))}%` }}
                          title={`${m.label}: ${formatInr(m.revenueInr)}`}
                        />
                        <div
                          className="w-2.5 rounded-t bg-[#9B1C1C] dark:bg-[#FCA5A5] transition-all"
                          style={{ height: `${Math.max(m.devoteesAdded > 0 ? 8 : 0, Math.round((m.devoteesAdded / maxMonthDev) * 100))}%` }}
                          title={`${m.label}: ${m.devoteesAdded} devotees`}
                        />
                      </div>
                      <span className="text-[10px] font-medium text-[#57534E] dark:text-[#ABA397] tabular-nums">
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}
              <div className="flex items-center gap-4 text-[10px] text-[#57534E] dark:text-[#ABA397]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#B45309] dark:bg-[#F59E0B]" />
                  Revenue (₹)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#9B1C1C] dark:bg-[#FCA5A5]" />
                  Devotees added
                </span>
              </div>
            </div>
          </div>

          {/* Add Entry Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/85 dark:bg-[#131B2E]/85 p-4 sm:p-5 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                Log Revenue or Devotees Added
              </h4>
              <div className="inline-flex rounded-lg border border-[#D6CEBE] dark:border-[#344263] overflow-hidden">
                {(
                  [
                    { id: 'revenue' as GrowthEntryType, label: 'Revenue (₹)' },
                    { id: 'devotees' as GrowthEntryType, label: 'Devotees Added' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleTypeChange(opt.id)}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                      entryType === opt.id
                        ? 'bg-[#9B1C1C] text-[#FFFFFF]'
                        : 'bg-[#FFFFFF] dark:bg-[#0C111E] text-[#44403C] dark:text-[#D1C6B5]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <div>
                <label htmlFor="growth-date" className="block text-[11px] font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1">
                  Date *
                </label>
                <input
                  id="growth-date"
                  type="date"
                  value={recordDate}
                  onChange={(e) => setRecordDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg text-xs bg-[#FFFFFF] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0]"
                />
              </div>

              <div>
                <label htmlFor="growth-channel" className="block text-[11px] font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1">
                  Online Channel *
                </label>
                <select
                  id="growth-channel"
                  value={channel}
                  onChange={(e) => setChannel(e.target.value as ReferralChannel)}
                  className="w-full px-3 py-2 rounded-lg text-xs bg-[#FFFFFF] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0]"
                >
                  {REFERRAL_CHANNELS.map((ch) => (
                    <option key={ch} value={ch}>
                      {CHANNEL_LABELS[ch]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="growth-temple" className="block text-[11px] font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1">
                  Temple Page
                </label>
                <select
                  id="growth-temple"
                  value={templeSlug}
                  onChange={(e) => setTempleSlug(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg text-xs bg-[#FFFFFF] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0]"
                >
                  <option value="all">All Kerala Portal</option>
                  {allTemples.map((t) => (
                    <option key={t.slug} value={t.slug}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="growth-category" className="block text-[11px] font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1">
                  Category *
                </label>
                <select
                  id="growth-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg text-xs bg-[#FFFFFF] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0]"
                >
                  {(entryType === 'revenue' ? REVENUE_CATEGORIES : DEVOTEE_CATEGORIES).map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="growth-amount" className="block text-[11px] font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1">
                  Revenue Amount (₹ INR)
                </label>
                <input
                  id="growth-amount"
                  type="number"
                  min={0}
                  max={GROWTH_LIMITS.AMOUNT_INR_MAX}
                  step={1}
                  value={amountInr}
                  onChange={(e) => setAmountInr(e.target.value)}
                  placeholder="e.g. 2500"
                  className="w-full px-3 py-2 rounded-lg text-xs bg-[#FFFFFF] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] tabular-nums"
                />
              </div>

              <div>
                <label htmlFor="growth-devotees" className="block text-[11px] font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1">
                  Devotees Added
                </label>
                <input
                  id="growth-devotees"
                  type="number"
                  min={0}
                  max={GROWTH_LIMITS.DEVOTEES_MAX}
                  step={1}
                  value={devoteesAdded}
                  onChange={(e) => setDevoteesAdded(e.target.value)}
                  placeholder="e.g. 15"
                  className="w-full px-3 py-2 rounded-lg text-xs bg-[#FFFFFF] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] tabular-nums"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
              <div className="flex-1">
                <label htmlFor="growth-note" className="block text-[11px] font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1">
                  Note (Optional, max 300 chars)
                </label>
                <input
                  id="growth-note"
                  type="text"
                  maxLength={GROWTH_LIMITS.NOTE_MAX}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. WhatsApp group drive for Mandala season"
                  className="w-full px-3 py-2 rounded-lg text-xs bg-[#FFFFFF] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0]"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#14532D] text-[#FFFFFF] text-xs font-medium hover:opacity-90 transition-opacity disabled:opacity-50 whitespace-nowrap shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                {submitting ? 'Saving...' : 'Save Entry'}
              </button>
            </div>

            {statusError && (
              <p role="alert" className="text-xs font-medium text-[#991B1B] dark:text-[#FCA5A5]">
                {statusError}
              </p>
            )}
            {statusSuccess && (
              <p className="text-xs font-medium text-[#14532D] dark:text-[#86EFAC]">
                {statusSuccess}
              </p>
            )}
          </form>

          {/* Ledger Table */}
          <div className="overflow-x-auto rounded-xl border border-[#E5DDD0] dark:border-[#26324E]">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-[#F4EFE6] dark:bg-[#131B2E] border-b border-[#E5DDD0] dark:border-[#26324E] text-[11px] uppercase tracking-wider text-[#1C1917] dark:text-[#F5EDE0]">
                  <th className="py-2.5 px-3 font-semibold">Date</th>
                  <th className="py-2.5 px-3 font-semibold">Channel</th>
                  <th className="py-2.5 px-3 font-semibold">Temple / Category</th>
                  <th className="py-2.5 px-3 font-semibold text-right">Revenue (₹)</th>
                  <th className="py-2.5 px-3 font-semibold text-right">Devotees</th>
                  <th className="py-2.5 px-3 font-semibold">Note</th>
                  <th className="py-2.5 px-3 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5DDD0] dark:divide-[#26324E] bg-[#FFFFFF]/90 dark:bg-[#12192B]/90 text-xs">
                {records.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-6 text-center text-[#57534E] dark:text-[#ABA397]">
                      No entries recorded yet.
                    </td>
                  </tr>
                ) : (
                  records.map((rec) => (
                    <tr key={rec.id} className="hover:bg-[#F4EFE6]/45 dark:hover:bg-[#1A243C]/45">
                      <td className="py-2.5 px-3 tabular-nums whitespace-nowrap text-[#44403C] dark:text-[#D1C6B5]">
                        {rec.recordDate}
                      </td>
                      <td className="py-2.5 px-3 font-medium text-[#1C1917] dark:text-[#F5EDE0] whitespace-nowrap">
                        {CHANNEL_LABELS[rec.channel]}
                      </td>
                      <td className="py-2.5 px-3">
                        <p className="font-medium text-[#1C1917] dark:text-[#F5EDE0]">
                          {templeNameMap.get(rec.templeSlug) ?? rec.templeSlug}
                        </p>
                        <p className="text-[11px] text-[#57534E] dark:text-[#ABA397]">
                          {rec.category}
                        </p>
                      </td>
                      <td className="py-2.5 px-3 text-right font-semibold tabular-nums text-[#B45309] dark:text-[#FCD34D] whitespace-nowrap">
                        {rec.amountInr > 0 ? formatInr(rec.amountInr) : '—'}
                      </td>
                      <td className="py-2.5 px-3 text-right font-semibold tabular-nums text-[#9B1C1C] dark:text-[#FCA5A5] whitespace-nowrap">
                        {rec.devoteesAdded > 0 ? formatPlatformCount(rec.devoteesAdded) : '—'}
                      </td>
                      <td className="py-2.5 px-3 text-[#57534E] dark:text-[#ABA397] max-w-xs truncate">
                        {rec.note || '—'}
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        <button
                          type="button"
                          onClick={() => void handleDelete(rec.id)}
                          aria-label={`Delete entry from ${rec.recordDate}`}
                          className="p-1 rounded text-[#57534E] hover:text-[#991B1B] dark:hover:text-[#FCA5A5] transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
