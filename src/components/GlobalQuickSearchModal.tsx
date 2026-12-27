import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Compass,
  Flame,
  MapPin,
  Music,
  Play,
  Route,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { KERALA_TEMPLE_MAP_ENTRIES } from '../data/keralaTempleMapData';
import { STOTRAM_TRACKS } from '../data/stotramData';
import type { AnyDeityRouteSlug } from './DeityPortalView';
import type { ActiveTab } from './MovementLaunchView';

type SearchScope = 'all' | 'temples' | 'audio' | 'tools';

interface QuickToolEntry {
  id: string;
  label: string;
  subtitle: string;
  keywords: string;
  action: 'tab' | 'deity' | 'itinerary';
  tab?: ActiveTab;
  slug?: AnyDeityRouteSlug;
}

const QUICK_TOOLS: ReadonlyArray<QuickToolEntry> = [
  {
    id: 'itinerary-planner',
    label: 'Pilgrimage Itinerary Builder',
    subtitle: 'Plan and save multi-temple Kerala darshan routes',
    keywords: 'trip route map planner itinerary travel multi stop pilgrimage',
    action: 'itinerary',
  },
  {
    id: 'live-pooja',
    label: 'Live Pooja & Digital Altar',
    subtitle: 'Light brass nilavilakku, ring bell & offer flowers',
    keywords: 'pooja altar lamp deepam aarathi bell flowers offering live',
    action: 'tab',
    tab: 'live',
  },
  {
    id: 'guide-stotrams',
    label: 'Stotrams & Complete Recitation Guide',
    subtitle: 'Chants, meanings, Malayalam & multi-script reader',
    keywords: 'stotram chant hymn lyric recitation panchangam horoscope nakshatra rashi',
    action: 'tab',
    tab: 'guide',
  },
  {
    id: 'daily-home',
    label: 'Muchilot Sangam Home',
    subtitle: 'Daily Panchangam, Nakshatra Horoscope & community news',
    keywords: 'home panchangam horoscope nakshatra star rashi astrology daily sankalpam',
    action: 'tab',
    tab: 'sangam',
  },
  {
    id: 'kavu-directory',
    label: 'Regional Kavu Directory',
    subtitle: 'Browse ancestral Bhagavathi Kavus & mandalams',
    keywords: 'kavu directory map north malabar kannur kasaragod mandalam',
    action: 'tab',
    tab: 'directory',
  },
  {
    id: 'vratham-journal',
    label: 'Kavu Offerings & Vratham Journal',
    subtitle: 'Track 41-day vratham, vazhipadu & personal prayer notes',
    keywords: 'vratham journal vow 41 days fasting prayer vazhipadu',
    action: 'tab',
    tab: 'vratham',
  },
  {
    id: 'devotee-forum',
    label: 'Community Devotee Forum',
    subtitle: 'Share prayers, photos, stories & festival schedules',
    keywords: 'forum community post discuss photo media share',
    action: 'tab',
    tab: 'forum',
  },
  {
    id: 'kerala-directory',
    label: 'Gods of Kerala Directory & Gallery',
    subtitle: `All ${KERALA_TEMPLE_MAP_ENTRIES.length} temple pages, Google Maps & 20-plate sacred gallery`,
    keywords: 'all gods kerala temples gallery photos theyyam architecture slides',
    action: 'deity',
    slug: 'kerala',
  },
];

interface GlobalQuickSearchModalProps {
  open: boolean;
  onClose: () => void;
  accentColor: string;
  onSelectDeity: (slug: AnyDeityRouteSlug) => void;
  onSelectMuchilotTab: (tab: ActiveTab) => void;
  onPlayTrack: (trackId: string) => void;
  onOpenItinerary: () => void;
}

export function GlobalQuickSearchModal({
  open,
  onClose,
  accentColor,
  onSelectDeity,
  onSelectMuchilotTab,
  onPlayTrack,
  onOpenItinerary,
}: GlobalQuickSearchModalProps) {
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<SearchScope>('all');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const q = query.trim().toLowerCase();

  const matchingTemples = useMemo(() => {
    if (scope !== 'all' && scope !== 'temples') return [];
    const list = !q
      ? KERALA_TEMPLE_MAP_ENTRIES.slice(0, 6)
      : KERALA_TEMPLE_MAP_ENTRIES.filter((entry) =>
          `${entry.name} ${entry.shortLabel} ${entry.region} ${entry.addressHint} ${entry.group}`
            .toLowerCase()
            .includes(q)
        );
    return list.slice(0, 12);
  }, [q, scope]);

  const matchingTracks = useMemo(() => {
    if (scope !== 'all' && scope !== 'audio') return [];
    const list = !q
      ? STOTRAM_TRACKS.slice(0, 5)
      : STOTRAM_TRACKS.filter((t) =>
          `${t.title} ${t.sanskritTitle} ${t.category} ${t.raga} ${t.audioSourceLabel ?? ''}`
            .toLowerCase()
            .includes(q)
        );
    return list.slice(0, 10);
  }, [q, scope]);

  const matchingTools = useMemo(() => {
    if (scope !== 'all' && scope !== 'tools') return [];
    return !q
      ? QUICK_TOOLS
      : QUICK_TOOLS.filter((tool) =>
          `${tool.label} ${tool.subtitle} ${tool.keywords}`.toLowerCase().includes(q)
        );
  }, [q, scope]);

  const totalMatches = matchingTemples.length + matchingTracks.length + matchingTools.length;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick search across temples, sacred chants, and tools"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#0C111E]/55 backdrop-blur-sm flex items-start justify-center px-3 pt-16 sm:pt-24 pb-6"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0F1629] shadow-2xl overflow-hidden flex flex-col max-h-[82vh]"
          >
            {/* Search input */}
            <div className="flex items-center gap-2.5 px-4 py-3 border-b border-[#E5DDD0] dark:border-[#26324E]">
              <Search className="w-4 h-4 shrink-0" style={{ color: accentColor }} />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${KERALA_TEMPLE_MAP_ENTRIES.length} temples, Sopana MP3s, horoscope, or tools...`}
                className="flex-1 bg-transparent text-sm text-[#1C1917] dark:text-[#F5EDE0] placeholder:text-[#8E877D] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-[11px] font-medium text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#F5EDE0]"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="p-1.5 rounded-lg text-[#57534E] dark:text-[#ABA397] hover:bg-[#EFE9DD] dark:hover:bg-[#1E2A45]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scope filter bar */}
            <div className="flex items-center gap-1.5 px-4 py-2 bg-[#F4EFE6]/85 dark:bg-[#131B2E]/90 border-b border-[#E5DDD0] dark:border-[#26324E] overflow-x-auto">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'temples', label: `Temples (${KERALA_TEMPLE_MAP_ENTRIES.length})` },
                  { id: 'audio', label: `Audio (${STOTRAM_TRACKS.length})` },
                  { id: 'tools', label: 'Daily Tools' },
                ] as const
              ).map((chip) => {
                const active = scope === chip.id;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => setScope(chip.id)}
                    style={active ? { backgroundColor: accentColor } : undefined}
                    className={`px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'text-[#FBF9F5]'
                        : 'text-[#44403C] dark:text-[#D1C6B5] hover:bg-[#E5DDD0]/80 dark:hover:bg-[#1E2A45]'
                    }`}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>

            {/* Results */}
            <div className="flex-1 overflow-y-auto p-3 space-y-4">
              {matchingTools.length > 0 && (
                <section className="space-y-1">
                  <p className="px-2 text-[10px] uppercase tracking-[0.14em] font-semibold text-[#78716C] dark:text-[#8E877D]">
                    Quick Actions &amp; Daily Tools
                  </p>
                  {matchingTools.map((tool) => {
                    const Icon =
                      tool.action === 'itinerary'
                        ? Route
                        : tool.id === 'live-pooja'
                          ? Flame
                          : tool.id === 'kerala-directory'
                            ? Compass
                            : Sparkles;
                    return (
                      <button
                        key={tool.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          if (tool.action === 'itinerary') onOpenItinerary();
                          else if (tool.action === 'deity' && tool.slug) onSelectDeity(tool.slug);
                          else if (tool.tab) onSelectMuchilotTab(tool.tab);
                        }}
                        className="w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-3 hover:bg-[#F4EFE6] dark:hover:bg-[#182138] transition-colors"
                      >
                        <span
                          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 bg-[#EFE9DD] dark:bg-[#1E2A45]"
                          style={{ color: accentColor }}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-medium text-[#1C1917] dark:text-[#F5EDE0] truncate">
                            {tool.label}
                          </span>
                          <span className="block text-[11px] text-[#57534E] dark:text-[#ABA397] truncate">
                            {tool.subtitle}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </section>
              )}

              {matchingTemples.length > 0 && (
                <section className="space-y-1">
                  <p className="px-2 text-[10px] uppercase tracking-[0.14em] font-semibold text-[#78716C] dark:text-[#8E877D]">
                    Temples &amp; Deities
                  </p>
                  {matchingTemples.map((entry) => (
                    <button
                      key={entry.slug}
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectDeity(entry.slug);
                      }}
                      className="w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-3 hover:bg-[#F4EFE6] dark:hover:bg-[#182138] transition-colors"
                    >
                      <span
                        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-[#FBF9F5]"
                        style={{ backgroundColor: entry.accentColor }}
                      >
                        <MapPin className="w-4 h-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium text-[#1C1917] dark:text-[#F5EDE0] truncate">
                          {entry.shortLabel}
                        </span>
                        <span className="block text-[11px] text-[#57534E] dark:text-[#ABA397] truncate">
                          {entry.region} · {entry.addressHint}
                        </span>
                      </span>
                    </button>
                  ))}
                </section>
              )}

              {matchingTracks.length > 0 && (
                <section className="space-y-1">
                  <p className="px-2 text-[10px] uppercase tracking-[0.14em] font-semibold text-[#78716C] dark:text-[#8E877D]">
                    Sacred Audio &amp; Sopana Sangeetham
                  </p>
                  {matchingTracks.map((track) => (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => {
                        onClose();
                        onPlayTrack(track.id);
                      }}
                      className="w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-3 hover:bg-[#F4EFE6] dark:hover:bg-[#182138] transition-colors"
                    >
                      <span
                        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 bg-[#EFE9DD] dark:bg-[#1E2A45]"
                        style={{ color: accentColor }}
                      >
                        <Music className="w-4 h-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium text-[#1C1917] dark:text-[#F5EDE0] truncate">
                          {track.title}
                        </span>
                        <span className="block text-[11px] text-[#57534E] dark:text-[#ABA397] truncate">
                          {track.category} · {track.raga}
                          {track.audioUrl ? ' · Open MP3' : ''}
                        </span>
                      </span>
                      <Play className="w-3.5 h-3.5 text-[#78716C] dark:text-[#8E877D] shrink-0" />
                    </button>
                  ))}
                </section>
              )}

              {totalMatches === 0 && (
                <p className="py-10 text-center text-sm text-[#57534E] dark:text-[#ABA397]">
                  No temples, chants, or tools matched &ldquo;{query}&rdquo;.
                </p>
              )}
            </div>

            {/* Subtle footer hint */}
            <div className="px-4 py-2 border-t border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/70 dark:bg-[#131B2E]/80 flex items-center justify-between text-[10px] text-[#78716C] dark:text-[#8E877D]">
              <span>Tap any result to jump straight there</span>
              <span className="hidden sm:inline">Press Esc to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
