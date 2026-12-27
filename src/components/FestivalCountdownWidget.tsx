import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CalendarDays, Flame, MapPin } from 'lucide-react';
import type { AnyDeityRouteSlug } from './DeityPortalView';
import {
  computeUpcomingFestivals,
  getApproximateMalayalamDate,
  isKaliyattamSeasonActive,
  type FestivalCategory,
} from '../utils/festivalCountdownLogic';

type CountdownFilter = 'all' | FestivalCategory;

interface FestivalCountdownWidgetProps {
  onOpenDeity: (slug: AnyDeityRouteSlug) => void;
  defaultMalayalam?: boolean;
  compact?: boolean;
}

function pad2(n: number): string {
  return String(Math.max(0, Math.floor(n))).padStart(2, '0');
}

export function FestivalCountdownWidget({
  onOpenDeity,
  defaultMalayalam = false,
  compact = false,
}: FestivalCountdownWidgetProps) {
  const [now, setNow] = useState<Date>(() => new Date());
  const [filter, setFilter] = useState<CountdownFilter>('all');
  const [selectedId, setSelectedId] = useState<string>('mandala-pooja');
  const [showMalayalam, setShowMalayalam] = useState(defaultMalayalam);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const malayalamToday = useMemo(() => getApproximateMalayalamDate(now), [now]);
  const kaliyattamActive = useMemo(() => isKaliyattamSeasonActive(now), [now]);
  const allFestivals = useMemo(() => computeUpcomingFestivals(now), [now]);

  const filteredFestivals = useMemo(() => {
    if (filter === 'all') return allFestivals;
    return allFestivals.filter((f) => f.category === filter);
  }, [allFestivals, filter]);

  // Keep featured selection synced to filtered list when switching tabs
  const featured = useMemo(() => {
    const byId = filteredFestivals.find((f) => f.id === selectedId);
    if (byId) return byId;
    const soonestUpcoming = filteredFestivals.find((f) => f.status === 'upcoming');
    return soonestUpcoming ?? filteredFestivals[0] ?? allFestivals[0];
  }, [filteredFestivals, selectedId, allFestivals]);

  const secondaryList = useMemo(
    () => filteredFestivals.filter((f) => f.id !== featured?.id).slice(0, compact ? 4 : 6),
    [filteredFestivals, featured, compact]
  );

  if (!featured) return null;

  const gregorianToday = now.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  });

  return (
    <section
      id="festival-countdown"
      aria-label="Malayalam Calendar Festival Countdown"
      className={`scroll-mt-20 ${compact ? 'pt-8' : 'pt-10 sm:pt-12'} space-y-5`}
    >
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5DDD0] dark:border-[#26324E] pb-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] font-semibold text-[#9B1C1C] dark:text-[#FCA5A5]">
            <CalendarDays className="w-3.5 h-3.5" />
            <span>
              {showMalayalam
                ? `${malayalamToday.monthMalayalam} ${malayalamToday.day}, ${malayalamToday.yearME} കൊ.വ.`
                : `${malayalamToday.monthEnglish} ${malayalamToday.day}, ${malayalamToday.yearME} ME`}
            </span>
            <span className="text-[#C7B89E] dark:text-[#4B5B7D]">·</span>
            <span className="text-[#57534E] dark:text-[#ABA397] normal-case tracking-normal font-medium">
              {gregorianToday} IST
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F5EDE0]">
            {showMalayalam
              ? 'മലയാള കലണ്ടർ · ഉത്സവ കൗണ്ട്ഡൗൺ'
              : 'Malayalam Calendar & Festival Countdown'}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {kaliyattamActive && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#F59E0B]/40 bg-[#FEF3C7]/80 dark:bg-[#3A2A12]/75 text-[#92400E] dark:text-[#FDE68A] text-[11px] font-medium">
              <Flame className="w-3 h-3 shrink-0" />
              {showMalayalam ? 'കളിയാട്ടക്കാലം സജീവം' : 'Kaliyattam Season Active'}
            </span>
          )}
          <button
            type="button"
            aria-pressed={showMalayalam}
            onClick={() => setShowMalayalam((s) => !s)}
            className={`px-3 py-1 rounded-md text-xs font-medium border transition-colors ${
              showMalayalam
                ? 'bg-[#9B1C1C] border-[#9B1C1C] text-[#FBF9F5]'
                : 'bg-[#F4EFE6] dark:bg-[#131B2E] border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C]'
            }`}
          >
            {showMalayalam ? 'മലയാളം ✓' : 'മലയാളം'}
          </button>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Festival category filter"
        className="flex items-center gap-1.5 p-1 rounded-xl bg-[#EFE9DD] dark:bg-[#131B2E] border border-[#E5DDD0] dark:border-[#26324E] overflow-x-auto w-full sm:w-fit"
      >
        {(
          [
            { id: 'all', label: showMalayalam ? 'എല്ലാം' : 'All Festivals' },
            { id: 'mandala', label: showMalayalam ? 'മണ്ഡല–മകരവിളക്ക്' : 'Mandala–Makaravilakku' },
            { id: 'kaliyattam', label: showMalayalam ? 'കളിയാട്ടം' : 'Kaliyattam' },
            { id: 'solar', label: showMalayalam ? 'സൗര ദിനങ്ങൾ' : 'Solar Dates' },
          ] as const
        ).map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                active
                  ? 'bg-[#FFFFFF] dark:bg-[#253252] text-[#1C1917] dark:text-[#F5EDE0] shadow-xs'
                  : 'text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Featured Live Countdown Card + Upcoming Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Featured Countdown */}
        <article
          style={{ borderTopColor: featured.accentColor }}
          className="lg:col-span-5 rounded-2xl border border-[#D6CEBE] dark:border-[#344263] border-t-4 bg-[#FFFFFF]/95 dark:bg-[#11192C]/95 p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-[0_12px_32px_-20px_rgba(28,25,23,0.22)]"
        >
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <span
                className="font-semibold uppercase tracking-[0.14em]"
                style={{ color: featured.accentColor }}
              >
                {featured.categoryLabel}
              </span>
              <span
                className={`px-2 py-0.5 rounded font-semibold ${
                  featured.status === 'active'
                    ? 'bg-[#DCFCE7] dark:bg-[#112A1F] text-[#14532D] dark:text-[#86EFAC]'
                    : 'bg-[#FEF3C7] dark:bg-[#3A2A12] text-[#92400E] dark:text-[#FDE68A]'
                }`}
              >
                {featured.status === 'active'
                  ? showMalayalam
                    ? 'ഇപ്പോൾ സജീവം'
                    : 'Season Active'
                  : showMalayalam
                    ? 'വരാനിരിക്കുന്നത്'
                    : 'Countdown'}
              </span>
            </div>

            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-snug">
                {showMalayalam ? featured.titleMalayalam : featured.title}
              </h3>
              <p className="text-xs font-medium text-[#78716C] dark:text-[#ABA397] mt-1 tabular-nums">
                {showMalayalam ? featured.malayalamDateLabelMl : featured.malayalamDateLabel} ·{' '}
                {featured.gregorianLabel}
              </p>
            </div>

            <p className="text-xs text-[#57534E] dark:text-[#C5BEB2] leading-relaxed">
              {featured.description}
            </p>
            <p className="inline-flex items-center gap-1.5 text-[11px] text-[#78716C] dark:text-[#9CA3AF]">
              <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: featured.accentColor }} />
              {featured.location}
            </p>
          </div>

          {/* 4-Unit Live Countdown */}
          <div className="space-y-2">
            <p className="text-[10px] uppercase tracking-[0.14em] font-semibold text-[#78716C] dark:text-[#8E877D]">
              {featured.status === 'active'
                ? showMalayalam
                  ? 'സീസൺ അവസാനിക്കാൻ ബാക്കിയുള്ള സമയം'
                  : 'Time Remaining in Current Window'
                : showMalayalam
                  ? 'ആരംഭിക്കാൻ ബാക്കിയുള്ള സമയം (IST)'
                  : 'Time Until Festival Begins (IST)'}
            </p>
            <div className="grid grid-cols-4 gap-2">
              {[
                { label: showMalayalam ? 'ദിവസം' : 'Days', value: String(featured.days) },
                { label: showMalayalam ? 'മണിക്കൂർ' : 'Hours', value: pad2(featured.hours) },
                { label: showMalayalam ? 'മിനിറ്റ്' : 'Min', value: pad2(featured.minutes) },
                { label: showMalayalam ? 'സെക്കൻഡ്' : 'Sec', value: pad2(featured.seconds) },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="rounded-xl bg-[#F4EFE6] dark:bg-[#19233D] border border-[#E5DDD0] dark:border-[#26324E] py-3 px-1 text-center"
                >
                  <p
                    className="font-serif text-2xl sm:text-3xl font-semibold tabular-nums leading-none text-[#1C1917] dark:text-[#F5EDE0]"
                    style={unit.label === 'Days' || unit.label === 'ദിവസം' ? { color: featured.accentColor } : undefined}
                  >
                    {unit.value}
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.1em] text-[#78716C] dark:text-[#ABA397] mt-1">
                    {unit.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => onOpenDeity(featured.portalSlug)}
              style={{ backgroundColor: featured.accentColor }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-[#FBF9F5] hover:opacity-90 transition-opacity"
            >
              {featured.portalLabel}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </article>

        {/* Secondary Upcoming Festivals List */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 content-start">
          {secondaryList.map((fest) => {
            const isActive = fest.status === 'active';
            return (
              <button
                key={fest.id}
                type="button"
                onClick={() => setSelectedId(fest.id)}
                className="text-left rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FBF9F5]/90 dark:bg-[#131B2E]/90 hover:border-[#9B1C1C] dark:hover:border-[#FCD34D]/60 p-4 flex flex-col justify-between gap-3 transition-colors group"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[10px]">
                    <span className="font-semibold uppercase tracking-[0.1em]" style={{ color: fest.accentColor }}>
                      {showMalayalam ? fest.malayalamDateLabelMl : fest.malayalamDateLabel}
                    </span>
                    <span className="tabular-nums font-medium text-[#78716C] dark:text-[#ABA397]">
                      {fest.gregorianLabel}
                    </span>
                  </div>
                  <h4 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-snug group-hover:underline underline-offset-2">
                    {showMalayalam ? fest.titleMalayalam : fest.title}
                  </h4>
                  <p className="text-[11px] text-[#57534E] dark:text-[#ABA397] truncate">
                    {fest.location}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E5DDD0]/80 dark:border-[#26324E]">
                  <span
                    className={`text-xs font-semibold tabular-nums ${
                      isActive
                        ? 'text-[#14532D] dark:text-[#86EFAC]'
                        : 'text-[#1C1917] dark:text-[#F5EDE0]'
                    }`}
                  >
                    {isActive
                      ? `${fest.days}d ${pad2(fest.hours)}h left in season`
                      : fest.days === 0
                        ? `${pad2(fest.hours)}h ${pad2(fest.minutes)}m away`
                        : `${fest.days}d ${pad2(fest.hours)}h away`}
                  </span>
                  <span className="text-[10px] font-medium text-[#78716C] dark:text-[#8E877D]">
                    {showMalayalam ? 'കാണുക →' : 'Track →'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Respectful verification note */}
      <p className="text-[11px] text-[#78716C] dark:text-[#8E877D] leading-relaxed">
        Malayalam Kollavarsham dates are computed using traditional solar anchors in IST. Always confirm final annual Kaliyattam, Perumkaliyattam, and Devaswom muhurtham schedules directly with the respective ancestral Kavu committee or temple board.
      </p>
    </section>
  );
}
