import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  Clapperboard,
  Info,
  Radio,
  Search,
  Tv,
  Youtube,
} from 'lucide-react';
import type { AnyDeityRouteSlug } from './DeityPortalView';
import {
  SEASONAL_BROADCAST_NOTES,
  TEMPLE_LIVE_CHANNELS,
  getLiveChannelsForDeity,
  getSeasonalNotesForDeity,
  type LiveChannelCategory,
} from '../data/templeLiveChannelsData';
import { usePilgrimProfile } from '../hooks/usePilgrimProfile';

type FilterValue = 'all' | LiveChannelCategory;

interface TempleLiveTelecastsCardProps {
  onOpenDeity?: (slug: AnyDeityRouteSlug) => void;
  deitySlug?: AnyDeityRouteSlug;
  compact?: boolean;
}

const CATEGORY_META: Record<
  LiveChannelCategory,
  {
    icon: typeof Youtube;
    badgeClass: string;
    labelEn: string;
    labelMl: string;
  }
> = {
  official: {
    icon: Building2,
    badgeClass:
      'bg-[#ECFDF5] dark:bg-[#0D2E22] text-[#065F46] dark:text-[#86EFAC] border-[#A7F3D0] dark:border-[#1E5B43]',
    labelEn: 'Official Channel',
    labelMl: 'ഔദ്യോഗിക ചാനൽ',
  },
  'regional-tv': {
    icon: Tv,
    badgeClass:
      'bg-[#FEF3C7] dark:bg-[#33240B] text-[#92400E] dark:text-[#FDE68A] border-[#FCD34D]/60 dark:border-[#785315]',
    labelEn: 'TV & News',
    labelMl: 'ടിവി & വാർത്ത',
  },
  'festival-media': {
    icon: Clapperboard,
    badgeClass:
      'bg-[#FEE2E2]/70 dark:bg-[#33181A] text-[#9B1C1C] dark:text-[#FCA5A5] border-[#FECACA] dark:border-[#6B262B]',
    labelEn: 'Festival Media',
    labelMl: 'ഉത്സവ ചാനൽ',
  },
};

export function TempleLiveTelecastsCard({
  onOpenDeity,
  deitySlug,
  compact = false,
}: TempleLiveTelecastsCardProps) {
  const { showMalayalam } = usePilgrimProfile();
  const [filter, setFilter] = useState<FilterValue>('all');
  const [query, setQuery] = useState('');

  const scopedChannels = useMemo(
    () => (deitySlug ? getLiveChannelsForDeity(deitySlug) : TEMPLE_LIVE_CHANNELS),
    [deitySlug],
  );

  const scopedNotes = useMemo(
    () => (deitySlug ? getSeasonalNotesForDeity(deitySlug) : SEASONAL_BROADCAST_NOTES),
    [deitySlug],
  );

  const filteredChannels = useMemo(() => {
    const q = query.trim().toLowerCase();
    return scopedChannels.filter((ch) => {
      if (filter !== 'all' && ch.category !== filter) return false;
      if (!q) return true;
      return (
        ch.channelName.toLowerCase().includes(q) ||
        ch.channelNameMl.toLowerCase().includes(q) ||
        ch.templeFocus.toLowerCase().includes(q) ||
        ch.templeFocusMl.toLowerCase().includes(q) ||
        ch.district.toLowerCase().includes(q) ||
        ch.coverageSummary.toLowerCase().includes(q)
      );
    });
  }, [scopedChannels, filter, query]);

  if (deitySlug && scopedChannels.length === 0 && scopedNotes.length === 0) {
    return null;
  }

  return (
    <div id={compact ? undefined : 'live-telecasts'} className={compact ? 'space-y-4' : 'pt-4 space-y-5'}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9B1C1C] dark:text-[#FDE68A]">
            <Radio className="w-3.5 h-3.5" />
            {showMalayalam ? 'തത്സമയ സംപ്രേഷണ ചാനലുകൾ' : 'Verified Live Telecast Directory'}
          </p>
          <h3 className={`font-serif font-semibold text-[#1C1917] dark:text-[#F5EDE0] ${compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'}`}>
            {showMalayalam
              ? 'ഔദ്യോഗിക ക്ഷേത്ര ചാനലുകളും ഉത്സവ സംപ്രേഷണവും'
              : 'Official Temple Channels & Festival Broadcasts'}
          </h3>
          {!compact && (
            <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#ABA397] max-w-3xl leading-relaxed">
              {showMalayalam
                ? 'കേരളത്തിലെ പ്രധാന ക്ഷേത്രങ്ങളിൽ 24/7 ശ്രീകോവിൽ വെബ്ക്യാം സാധാരണമല്ല. ഔദ്യോഗിക ദേവസ്വം ചാനലുകളും ഉത്സവ കാലങ്ങളിൽ തത്സമയ സംപ്രേഷണം നടത്തുന്ന മലയാളം ടിവി/പ്രാദേശിക ചാനലുകളുമാണ് താഴെ ചേർത്തിട്ടുള്ളത്.'
                : 'Most Kerala temples do not run 24/7 sanctum webcams due to ritual protocol. Below are verified official Devaswom/trust channels alongside regional Malayalam TV and festival broadcasters that telecast major utsavams live.'}
            </p>
          )}
        </div>
        {!compact && (
          <p className="text-xs font-medium text-[#57534E] dark:text-[#ABA397] tabular-nums whitespace-nowrap shrink-0">
            {filteredChannels.length} {filteredChannels.length === 1 ? 'channel' : 'channels'}
          </p>
        )}
      </div>

      {/* Filters & Search (full hub view) */}
      {!compact && (
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {(
              [
                { id: 'all' as FilterValue, en: 'All Channels', ml: 'എല്ലാം' },
                { id: 'official' as FilterValue, en: 'Official Temple', ml: 'ഔദ്യോഗികം' },
                { id: 'regional-tv' as FilterValue, en: 'TV & News', ml: 'ടിവി & വാർത്ത' },
                { id: 'festival-media' as FilterValue, en: 'Festival Live', ml: 'ഉത്സവ ചാനൽ' },
              ] as const
            ).map((opt) => {
              const active = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFilter(opt.id)}
                  className={`h-9 inline-flex items-center justify-center px-3.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#1C1917] dark:bg-[#F59E0B] text-[#FFFFFF] dark:text-[#0C111E] border-[#1C1917] dark:border-[#F59E0B]'
                      : 'bg-[#FFFFFF]/80 dark:bg-[#12192B]/80 text-[#44403C] dark:text-[#D1C6B5] border-[#D6CEBE] dark:border-[#344263] hover:border-[#9B1C1C] dark:hover:border-[#FCD34D]'
                  }`}
                >
                  {showMalayalam ? opt.ml : opt.en}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:max-w-xs">
            <Search className="w-3.5 h-3.5 text-[#57534E] dark:text-[#ABA397] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                showMalayalam
                  ? 'ക്ഷേത്രം, ചാനൽ അല്ലെങ്കിൽ ജില്ല...'
                  : 'Search temple, channel, or district...'
              }
              aria-label="Search live telecast channels"
              className="w-full h-9 pl-9 pr-3 rounded-lg text-xs bg-[#FFFFFF] dark:bg-[#12192B] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] dark:focus:border-[#FCD34D] focus:outline-none"
            />
          </div>
        </div>
      )}

      {/* Channel Grid */}
      {filteredChannels.length > 0 ? (
        <div className={`grid grid-cols-1 ${compact ? 'md:grid-cols-2' : 'md:grid-cols-2 xl:grid-cols-3'} gap-4 items-stretch`}>
          {filteredChannels.map((ch) => {
            const meta = CATEGORY_META[ch.category];
            const CatIcon = meta.icon;
            return (
              <article
                key={ch.id}
                className="brass-lamp-card h-full rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/90 dark:bg-[#12192B]/90 p-4 flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[10px] font-semibold tracking-wide ${meta.badgeClass}`}
                  >
                    <CatIcon className="w-3 h-3 shrink-0" />
                    {showMalayalam ? meta.labelMl : meta.labelEn}
                  </span>
                  <span className="text-[11px] font-medium text-[#57534E] dark:text-[#ABA397] text-right">
                    {ch.district}
                  </span>
                </div>

                <div className="space-y-1 flex-1">
                  <h4 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-snug">
                    {ch.channelName}
                  </h4>
                  {showMalayalam && (
                    <p className="text-xs text-[#9B1C1C] dark:text-[#FDE68A] font-[var(--font-malayalam)]">
                      {ch.channelNameMl}
                    </p>
                  )}
                  <p className="text-xs font-medium text-[#9B1C1C] dark:text-[#FCA5A5]">
                    {showMalayalam ? ch.templeFocusMl : ch.templeFocus}
                  </p>
                  <p className="text-xs text-[#57534E] dark:text-[#ABA397] leading-relaxed">
                    {ch.coverageSummary}
                  </p>
                </div>

                <div className="mt-auto text-[11px] text-[#44403C] dark:text-[#D1C6B5] pt-2.5 border-t border-[#EFE9DD] dark:border-[#212C45]">
                  <span className="font-semibold">
                    {showMalayalam ? 'സംപ്രേഷണം: ' : 'Schedule: '}
                  </span>
                  {showMalayalam ? ch.cadenceMl : ch.cadence}
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                  <a
                    href={ch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#9B1C1C] dark:bg-[#B45309] text-[#FFFFFF] text-xs font-medium hover:opacity-90 transition-opacity"
                  >
                    <Youtube className="w-3.5 h-3.5 shrink-0" />
                    <span>{showMalayalam ? 'ചാനൽ തുറക്കുക' : 'Open Channel'}</span>
                    <ArrowUpRight className="w-3 h-3 shrink-0" />
                  </a>
                  <a
                    href={ch.searchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#17213A] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C] dark:hover:border-[#FCD34D] transition-colors"
                  >
                    <span>{showMalayalam ? 'ലൈവ് തിരയുക' : 'Find Live'}</span>
                    <ArrowUpRight className="w-3 h-3 shrink-0" />
                  </a>
                  {onOpenDeity && (
                    <button
                      type="button"
                      onClick={() => onOpenDeity(ch.deitySlug)}
                      className="ml-auto text-xs font-medium text-[#57534E] dark:text-[#ABA397] hover:text-[#9B1C1C] dark:hover:text-[#FDE68A] underline underline-offset-4 transition-colors"
                    >
                      {showMalayalam ? 'ക്ഷേത്ര പേജ്' : 'Temple Page'}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-[#D6CEBE] dark:border-[#344263] p-6 text-center text-xs text-[#57534E] dark:text-[#ABA397]">
          No channels match your current filter. Try clearing the search box or switching to All Channels.
        </div>
      )}

      {/* Honest Seasonal Note for Major Temples Without 24/7 Streams */}
      {scopedNotes.length > 0 && (
        <div className="rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/70 dark:bg-[#101829]/80 p-4 space-y-3">
          <div className="flex items-start gap-2">
            <Info className="w-4 h-4 text-[#9B1C1C] dark:text-[#FDE68A] shrink-0 mt-0.5" />
            <div>
              <h4 className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                {showMalayalam
                  ? 'ഉത്സവ സമയത്ത് മാത്രം ലഭ്യമാകുന്ന പ്രധാന ക്ഷേത്രങ്ങൾ'
                  : 'Major Temples Without 24/7 Webcams (Festival-Only Broadcasts)'}
              </h4>
              <p className="text-xs text-[#57534E] dark:text-[#ABA397] mt-0.5">
                {showMalayalam
                  ? 'ഈ ക്ഷേത്രങ്ങൾക്ക് സ്ഥിരം തത്സമയ ക്യാമറ ഇല്ല; വാർഷിക ഉത്സവ സമയത്ത് YouTube-ൽ നേരിട്ട് തിരയാൻ താഴെയുള്ള ലിങ്കുകൾ ഉപയോഗിക്കാം.'
                  : 'Search links below open live coverage on YouTube during each shrine’s annual festival window.'}
              </p>
            </div>
          </div>

          <div className={`grid grid-cols-1 ${compact ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'} gap-2.5 items-stretch`}>
            {scopedNotes.map((note) => (
              <div
                key={note.id}
                className="h-full rounded-lg border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/85 dark:bg-[#12192B]/85 p-3 flex flex-col gap-1.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    {showMalayalam ? note.templeNameMl : note.templeName}
                  </p>
                  <span className="text-[10px] font-medium text-[#9B1C1C] dark:text-[#FDE68A] whitespace-nowrap">
                    {note.festivalName}
                  </span>
                </div>
                <p className="text-[11px] text-[#57534E] dark:text-[#ABA397] leading-relaxed flex-1">
                  {note.typicalCoverage}
                </p>
                <div className="mt-auto flex items-center justify-between gap-2 pt-1.5">
                  <a
                    href={note.searchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-[#9B1C1C] dark:text-[#FCA5A5] hover:underline"
                  >
                    <span>{showMalayalam ? 'ഉത്സവ ലൈവ് തിരയുക' : 'Search Festival Live'}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                  {onOpenDeity && (
                    <button
                      type="button"
                      onClick={() => onOpenDeity(note.deitySlug)}
                      className="text-[11px] font-medium text-[#57534E] dark:text-[#ABA397] hover:underline"
                    >
                      {showMalayalam ? 'പേജ്' : 'Portal'}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
