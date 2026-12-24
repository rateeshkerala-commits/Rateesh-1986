import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeftRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Flame,
  HeartHandshake,
  Scale,
} from 'lucide-react';
import { NAKSHATRAMS, type DailyPanchangam } from '../utils/panchangamLogic';
import {
  calculateCompatibilityReport,
  formatCompatibilitySummary,
  type PoruthamStatus,
} from '../utils/poruthamLogic';
import {
  getNakshatramOptionLabel,
  getPrimaryRashiForNakshatram,
  KERALA_RASHIS,
} from '../utils/rashiPhalamLogic';

const PORUTHAM_STORAGE_KEY = 'sacred_rashi_porutham_pref_v1';

interface SavedPairPref {
  nameA: string;
  rashiA: number;
  nakshatramA: number;
  nameB: string;
  rashiB: number;
  nakshatramB: number;
}

const DEFAULT_PAIR: SavedPairPref = {
  nameA: '',
  rashiA: 0, // Medam
  nakshatramA: 0, // Aswathi
  nameB: '',
  rashiB: 4, // Chingam
  nakshatramB: 10, // Pooram
};

function loadPairPref(): SavedPairPref {
  if (typeof window === 'undefined') return DEFAULT_PAIR;
  try {
    const raw = window.localStorage.getItem(PORUTHAM_STORAGE_KEY);
    if (!raw) return DEFAULT_PAIR;
    const p = JSON.parse(raw) as Partial<SavedPairPref>;
    const rA = typeof p.rashiA === 'number' && p.rashiA >= 0 && p.rashiA < 12 ? Math.floor(p.rashiA) : 0;
    const rB = typeof p.rashiB === 'number' && p.rashiB >= 0 && p.rashiB < 12 ? Math.floor(p.rashiB) : 4;
    const nA = typeof p.nakshatramA === 'number' && p.nakshatramA >= 0 && p.nakshatramA < 27 ? Math.floor(p.nakshatramA) : 0;
    const nB = typeof p.nakshatramB === 'number' && p.nakshatramB >= 0 && p.nakshatramB < 27 ? Math.floor(p.nakshatramB) : 10;
    return {
      nameA: typeof p.nameA === 'string' ? p.nameA.slice(0, 60) : '',
      rashiA: rA,
      nakshatramA: nA,
      nameB: typeof p.nameB === 'string' ? p.nameB.slice(0, 60) : '',
      rashiB: rB,
      nakshatramB: nB,
    };
  } catch {
    return DEFAULT_PAIR;
  }
}

function statusBadge(status: PoruthamStatus): {
  label: string;
  text: string;
  border: string;
  bg: string;
} {
  if (status === 'uttama') {
    return {
      label: 'Uttama',
      text: '#065F46',
      border: '#BBF7D0',
      bg: '#F0FDF4',
    };
  }
  if (status === 'pariharam') {
    return {
      label: 'Pariharam',
      text: '#991B1B',
      border: '#FECACA',
      bg: '#FEF2F2',
    };
  }
  return {
    label: 'Madhyama',
    text: '#92400E',
    border: '#FDE68A',
    bg: '#FFFBEB',
  };
}

interface RashiCompatibilityCalculatorProps {
  accentColor: string;
  showMalayalam: boolean;
  panchangam: DailyPanchangam;
}

export function RashiCompatibilityCalculator({
  accentColor,
  showMalayalam,
  panchangam,
}: RashiCompatibilityCalculatorProps) {
  const [pair, setPair] = useState<SavedPairPref>(() => loadPairPref());
  const [copied, setCopied] = useState(false);

  const updatePair = (patch: Partial<SavedPairPref>) => {
    setPair((prev) => {
      const next = { ...prev, ...patch };
      try {
        window.localStorage.setItem(PORUTHAM_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };

  const handleSwap = () => {
    updatePair({
      nameA: pair.nameB,
      rashiA: pair.rashiB,
      nakshatramA: pair.nakshatramB,
      nameB: pair.nameA,
      rashiB: pair.rashiA,
      nakshatramB: pair.nakshatramA,
    });
  };

  const report = useMemo(() => calculateCompatibilityReport(pair), [pair]);

  const verdictStyle =
    report.verdictTone === 'auspicious'
      ? { text: '#065F46', border: '#BBF7D0', bg: '#F0FDF4', Icon: CheckCircle2 }
      : report.verdictTone === 'caution'
        ? { text: '#991B1B', border: '#FECACA', bg: '#FEF2F2', Icon: AlertTriangle }
        : { text: '#92400E', border: '#FDE68A', bg: '#FFFBEB', Icon: Scale };

  const VerdictIcon = verdictStyle.Icon;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formatCompatibilitySummary(report));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard blocked
    }
  };

  const scrollToVazhipadu = () => {
    const el = document.getElementById('sec-vazhipadu');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-6">
      {/* Intro & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em]" style={{ color: accentColor }}>
            Traditional Kerala Porutham Check
            {showMalayalam && (
              <span className="ml-2 font-malayalam font-medium tracking-normal text-[#57534E] dark:text-[#ABA397]">
                പൊരുത്ത പരിശോധന
              </span>
            )}
          </p>
          <p className="text-xs text-[#57534E] dark:text-[#ABA397] max-w-2xl">
            Compare two devotees’ Rashis and Janma Nakshatrams before booking joint archana, family homam, or vows to see classical alignment points and suggested temple offerings.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSwap}
          className="self-start md:self-center inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:bg-[#EFE7DA] transition-colors shrink-0"
        >
          <ArrowLeftRight className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} aria-hidden="true" />
          <span>Swap Pair</span>
        </button>
      </div>

      {/* Dual Devotee Input Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Devotee 1 */}
        <div className="rounded-xl border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-[#E5DDD0] dark:border-[#26324E] pb-2">
            <span className="text-xs font-semibold text-[#1C1917] dark:text-[#F5EDE0]">Devotee 1</span>
            <span className="text-[11px] text-[#78716C] dark:text-[#8E877D]">
              {report.ganaA} Gana · {report.rajjuA} Rajju
            </span>
          </div>

          <div className="space-y-2.5">
            <div>
              <label htmlFor="porutham-name-a" className="block text-[11px] font-medium text-[#57534E] dark:text-[#ABA397] mb-1">
                Name (optional)
              </label>
              <input
                id="porutham-name-a"
                type="text"
                maxLength={60}
                placeholder="e.g. First devotee"
                value={pair.nameA}
                onChange={(e) => updatePair({ nameA: e.target.value })}
                className="w-full rounded-lg border border-[#CFC6B4] bg-[#FFFFFF] dark:bg-[#12192B] px-3 py-2 text-xs text-[#1C1917] dark:text-[#F5EDE0] placeholder:text-[#A8A29E] focus:outline-none focus:ring-2 focus:ring-[#1C1917]/20"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label htmlFor="porutham-star-a" className="block text-[11px] font-medium text-[#57534E] dark:text-[#ABA397] mb-1">
                  Janma Nakshatram
                </label>
                <select
                  id="porutham-star-a"
                  value={pair.nakshatramA}
                  onChange={(e) => {
                    const idx = Number(e.target.value);
                    updatePair({
                      nakshatramA: idx,
                      rashiA: getPrimaryRashiForNakshatram(idx),
                    });
                  }}
                  className="w-full rounded-lg border border-[#CFC6B4] bg-[#FFFFFF] dark:bg-[#12192B] px-2.5 py-2 text-xs text-[#1C1917] dark:text-[#F5EDE0] focus:outline-none focus:ring-2 focus:ring-[#1C1917]/20"
                >
                  {NAKSHATRAMS.map((n, idx) => (
                    <option key={n.sanskrit} value={idx}>
                      {getNakshatramOptionLabel(idx, showMalayalam)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="porutham-rashi-a" className="block text-[11px] font-medium text-[#57534E] dark:text-[#ABA397] mb-1">
                  Rashi (Moon Sign)
                </label>
                <select
                  id="porutham-rashi-a"
                  value={pair.rashiA}
                  onChange={(e) => updatePair({ rashiA: Number(e.target.value) })}
                  className="w-full rounded-lg border border-[#CFC6B4] bg-[#FFFFFF] dark:bg-[#12192B] px-2.5 py-2 text-xs text-[#1C1917] dark:text-[#F5EDE0] focus:outline-none focus:ring-2 focus:ring-[#1C1917]/20"
                >
                  {KERALA_RASHIS.map((r) => (
                    <option key={r.id} value={r.index}>
                      {r.symbol} {r.malayalamName}{showMalayalam ? ` · ${r.malayalamScript}` : ` (${r.englishName})`}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Devotee 2 */}
        <div className="rounded-xl border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-[#E5DDD0] dark:border-[#26324E] pb-2">
            <span className="text-xs font-semibold text-[#1C1917] dark:text-[#F5EDE0]">Devotee 2</span>
            <span className="text-[11px] text-[#78716C] dark:text-[#8E877D]">
              {report.ganaB} Gana · {report.rajjuB} Rajju
            </span>
          </div>

          <div className="space-y-2.5">
            <div>
              <label htmlFor="porutham-name-b" className="block text-[11px] font-medium text-[#57534E] dark:text-[#ABA397] mb-1">
                Name (optional)
              </label>
              <input
                id="porutham-name-b"
                type="text"
                maxLength={60}
                placeholder="e.g. Second devotee"
                value={pair.nameB}
                onChange={(e) => updatePair({ nameB: e.target.value })}
                className="w-full rounded-lg border border-[#CFC6B4] bg-[#FFFFFF] dark:bg-[#12192B] px-3 py-2 text-xs text-[#1C1917] dark:text-[#F5EDE0] placeholder:text-[#A8A29E] focus:outline-none focus:ring-2 focus:ring-[#1C1917]/20"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label htmlFor="porutham-star-b" className="block text-[11px] font-medium text-[#57534E] dark:text-[#ABA397] mb-1">
                  Janma Nakshatram
                </label>
                <select
                  id="porutham-star-b"
                  value={pair.nakshatramB}
                  onChange={(e) => {
                    const idx = Number(e.target.value);
                    updatePair({
                      nakshatramB: idx,
                      rashiB: getPrimaryRashiForNakshatram(idx),
                    });
                  }}
                  className="w-full rounded-lg border border-[#CFC6B4] bg-[#FFFFFF] dark:bg-[#12192B] px-2.5 py-2 text-xs text-[#1C1917] dark:text-[#F5EDE0] focus:outline-none focus:ring-2 focus:ring-[#1C1917]/20"
                >
                  {NAKSHATRAMS.map((n, idx) => (
                    <option key={n.sanskrit} value={idx}>
                      {getNakshatramOptionLabel(idx, showMalayalam)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="porutham-rashi-b" className="block text-[11px] font-medium text-[#57534E] dark:text-[#ABA397] mb-1">
                  Rashi (Moon Sign)
                </label>
                <select
                  id="porutham-rashi-b"
                  value={pair.rashiB}
                  onChange={(e) => updatePair({ rashiB: Number(e.target.value) })}
                  className="w-full rounded-lg border border-[#CFC6B4] bg-[#FFFFFF] dark:bg-[#12192B] px-2.5 py-2 text-xs text-[#1C1917] dark:text-[#F5EDE0] focus:outline-none focus:ring-2 focus:ring-[#1C1917]/20"
                >
                  {KERALA_RASHIS.map((r) => (
                    <option key={r.id} value={r.index}>
                      {r.symbol} {r.malayalamName}{showMalayalam ? ` · ${r.malayalamScript}` : ` (${r.englishName})`}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Verdict Summary Banner */}
      <div
        className="rounded-xl border p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        style={{
          backgroundColor: verdictStyle.bg,
          borderColor: verdictStyle.border,
        }}
      >
        <div className="space-y-1 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-sm font-semibold" style={{ color: verdictStyle.text }}>
            <VerdictIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{report.verdictLabel}</span>
            {showMalayalam && (
              <span className="font-malayalam text-xs font-medium opacity-90">
                · {report.verdictMalayalam}
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">
            {report.verdictSummary}
          </p>
          <p className="text-[11px] text-[#57534E] dark:text-[#ABA397] tabular-nums">
            Star count: <strong>{report.starDistance}</strong> · Rashi house span:{' '}
            <strong>{report.rashiDistance}</strong> · Best window today (Abhijit):{' '}
            <strong>
              {panchangam.abhijitMuhurtam.startLabel} – {panchangam.abhijitMuhurtam.endLabel}
            </strong>
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="text-right">
            <p className="font-serif text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] tabular-nums leading-none">
              {report.totalPoints}
              <span className="text-base font-normal text-[#78716C] dark:text-[#8E877D]">/{report.maxPoints}</span>
            </p>
            <p className="text-[11px] font-semibold tabular-nums mt-0.5" style={{ color: verdictStyle.text }}>
              {report.percent}% Alignment
            </p>
          </div>
        </div>
      </div>

      {/* 8 Classical Porutham Breakdown Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {report.checks.map((item) => {
          const badge = statusBadge(item.status);
          return (
            <div
              key={item.id}
              className="rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FBF9F5] dark:bg-[#0C111E] p-3.5 space-y-1.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-snug">{item.name}</p>
                  {showMalayalam && (
                    <p className="font-malayalam text-[11px] text-[#78716C] dark:text-[#8E877D] leading-tight">
                      {item.malayalam}
                    </p>
                  )}
                </div>
                <span
                  className="px-1.5 py-0.5 rounded border text-[10px] font-semibold shrink-0"
                  style={{
                    color: badge.text,
                    borderColor: badge.border,
                    backgroundColor: badge.bg,
                  }}
                >
                  {badge.label}
                </span>
              </div>
              <p className="text-[11px] text-[#57534E] dark:text-[#ABA397] leading-relaxed">{item.summary}</p>
            </div>
          );
        })}
      </div>

      {/* Recommended Joint Vazhipadus + Actions */}
      <div className="rounded-xl border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E5DDD0] dark:border-[#26324E] pb-3">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 shrink-0" style={{ color: accentColor }} aria-hidden="true" />
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-tight">
                Recommended Joint Temple Vazhipadus
              </h3>
              <p className="text-[11px] text-[#78716C] dark:text-[#8E877D]">
                Tailored to {report.personA.name} &amp; {report.personB.name}’s Rashi and star alignment
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 text-[11px] text-[#57534E] dark:text-[#ABA397] tabular-nums">
            <Clock className="w-3.5 h-3.5 shrink-0 text-[#9B1C1C] dark:text-[#F87171]" aria-hidden="true" />
            <span>
              Avoid Rahu Kalam: {panchangam.rahuKalam.startLabel} – {panchangam.rahuKalam.endLabel}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {report.suggestedVazhipadus.map((v) => (
            <div
              key={v.name}
              className="rounded-lg border border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/60 dark:bg-[#131B2E]/60 px-3.5 py-2.5 space-y-0.5"
            >
              <p className="text-xs font-semibold text-[#1C1917] dark:text-[#F5EDE0]">{v.name}</p>
              {showMalayalam && (
                <p className="font-malayalam text-[11px] text-[#57534E] dark:text-[#ABA397]">{v.malayalam}</p>
              )}
              <p className="text-[11px] text-[#78716C] dark:text-[#8E877D] leading-relaxed">{v.reason}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={scrollToVazhipadu}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium text-[#FBF9F5] transition-opacity hover:opacity-90"
            style={{ backgroundColor: accentColor }}
          >
            <HeartHandshake className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Plan Joint Vazhipadu Inquiry</span>
            <ArrowDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => void handleCopy()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6] dark:bg-[#131B2E] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:bg-[#EAE2D3] transition-colors"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-[#14532D] dark:text-[#6EE7B7] shrink-0" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-[#57534E] dark:text-[#ABA397] shrink-0" aria-hidden="true" />
            )}
            <span>{copied ? 'Copied Summary' : 'Copy Porutham Summary'}</span>
          </button>
        </div>

        <p className="text-[11px] text-[#78716C] dark:text-[#8E877D] leading-relaxed">
          Reference guide based on classical Kerala Porutham principles for devotional planning. For marriage matching or formal muhurtam fixation, always consult a qualified family Jyotishi with complete birth horoscopes (Jathakam).
        </p>
      </div>
    </div>
  );
}
