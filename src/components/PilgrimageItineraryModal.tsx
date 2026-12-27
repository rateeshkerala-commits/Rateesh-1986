import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Copy,
  ExternalLink,
  MapPin,
  Plus,
  Route,
  Trash2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  KERALA_TEMPLE_MAP_ENTRIES,
  QUICK_START_ORIGINS,
  type KeralaTempleMapEntry,
} from '../data/keralaTempleMapData';
import type { AnyDeityRouteSlug } from './DeityPortalView';
import {
  buildMultiStopGoogleMapsUrl,
  CURATED_CIRCUITS,
  formatItineraryShareText,
  moveItineraryStop,
} from '../utils/itineraryHelpers';

const STORAGE_KEY = 'kerala_pilgrimage_itinerary_v1';

interface SavedItineraryState {
  title: string;
  originQuery: string;
  slugs: AnyDeityRouteSlug[];
}

function loadSavedItinerary(): SavedItineraryState {
  if (typeof window === 'undefined') {
    return {
      title: 'My Kerala Darshan Route',
      originQuery: QUICK_START_ORIGINS[0].query,
      slugs: [...CURATED_CIRCUITS[0].slugs],
    };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        title: 'My Kerala Darshan Route',
        originQuery: QUICK_START_ORIGINS[0].query,
        slugs: [...CURATED_CIRCUITS[0].slugs],
      };
    }
    const parsed = JSON.parse(raw) as Partial<SavedItineraryState>;
    const validSet = new Set<string>(KERALA_TEMPLE_MAP_ENTRIES.map((e) => e.slug));
    const slugs = Array.isArray(parsed.slugs)
      ? parsed.slugs.filter((s): s is AnyDeityRouteSlug => typeof s === 'string' && validSet.has(s))
      : [...CURATED_CIRCUITS[0].slugs];
    return {
      title:
        typeof parsed.title === 'string' && parsed.title.trim()
          ? parsed.title.trim().slice(0, 80)
          : 'My Kerala Darshan Route',
      originQuery:
        typeof parsed.originQuery === 'string'
          ? parsed.originQuery
          : QUICK_START_ORIGINS[0].query,
      slugs,
    };
  } catch {
    return {
      title: 'My Kerala Darshan Route',
      originQuery: QUICK_START_ORIGINS[0].query,
      slugs: [...CURATED_CIRCUITS[0].slugs],
    };
  }
}

interface PilgrimageItineraryModalProps {
  open: boolean;
  onClose: () => void;
  accentColor: string;
  onOpenTemple: (slug: AnyDeityRouteSlug) => void;
}

export function PilgrimageItineraryModal({
  open,
  onClose,
  accentColor,
  onOpenTemple,
}: PilgrimageItineraryModalProps) {
  const [itinerary, setItinerary] = useState<SavedItineraryState>(() => loadSavedItinerary());
  const [addFilter, setAddFilter] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(itinerary));
    } catch {
      // ignore quota errors
    }
  }, [itinerary]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const entryBySlug = useMemo(() => {
    const map = new Map<AnyDeityRouteSlug, KeralaTempleMapEntry>();
    for (const e of KERALA_TEMPLE_MAP_ENTRIES) map.set(e.slug, e);
    return map;
  }, []);

  const orderedStops = useMemo(
    () =>
      itinerary.slugs
        .map((slug) => entryBySlug.get(slug))
        .filter((e): e is KeralaTempleMapEntry => Boolean(e)),
    [itinerary.slugs, entryBySlug]
  );

  const availableToAdd = useMemo(() => {
    const chosen = new Set(itinerary.slugs);
    const q = addFilter.trim().toLowerCase();
    return KERALA_TEMPLE_MAP_ENTRIES.filter((entry) => {
      if (chosen.has(entry.slug)) return false;
      if (!q) return true;
      return `${entry.shortLabel} ${entry.name} ${entry.region} ${entry.group}`
        .toLowerCase()
        .includes(q);
    });
  }, [itinerary.slugs, addFilter]);

  const mapsUrl = useMemo(
    () =>
      buildMultiStopGoogleMapsUrl({
        origin: itinerary.originQuery,
        stops: orderedStops,
        travelMode: 'DRIVING',
      }),
    [itinerary.originQuery, orderedStops]
  );

  const handleCopy = async () => {
    const text = formatItineraryShareText({
      title: itinerary.title,
      origin: itinerary.originQuery,
      stops: orderedStops,
      mapsUrl,
    });
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Multi-temple pilgrimage itinerary builder"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#0C111E]/55 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0F1629] shadow-2xl overflow-hidden flex flex-col max-h-[88vh]"
          >
            {/* Header */}
            <div className="px-4 sm:px-5 py-3.5 border-b border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-[#FBF9F5] shrink-0"
                  style={{ backgroundColor: accentColor }}
                >
                  <Route className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] truncate">
                    Pilgrimage Itinerary Builder
                  </h2>
                  <p className="text-[11px] text-[#57534E] dark:text-[#ABA397] truncate">
                    Saved automatically on this device · Multi-stop Google Maps directions
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close itinerary builder"
                className="p-1.5 rounded-lg text-[#57534E] dark:text-[#ABA397] hover:bg-[#E5DDD0]/80 dark:hover:bg-[#1E2A45]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
              {/* Starter circuits */}
              <div className="space-y-2">
                <p className="text-[10px] uppercase tracking-[0.14em] font-semibold text-[#78716C] dark:text-[#8E877D]">
                  One-Tap Starter Circuits
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {CURATED_CIRCUITS.map((circuit) => (
                    <button
                      key={circuit.id}
                      type="button"
                      onClick={() =>
                        setItinerary({
                          title: circuit.title,
                          originQuery: circuit.originQuery,
                          slugs: [...circuit.slugs],
                        })
                      }
                      className="text-left p-2.5 rounded-xl border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF]/80 dark:bg-[#131B2E] hover:border-[#9B1C1C] dark:hover:border-[#FCD34D]/60 transition-colors"
                    >
                      <p className="text-xs font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                        {circuit.title}
                      </p>
                      <p className="text-[10px] text-[#57534E] dark:text-[#ABA397] mt-0.5 line-clamp-2">
                        {circuit.subtitle}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Trip title & starting point */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="space-y-1">
                  <span className="text-[10px] uppercase tracking-[0.12em] font-semibold text-[#57534E] dark:text-[#ABA397]">
                    Trip Name
                  </span>
                  <input
                    type="text"
                    value={itinerary.title}
                    onChange={(e) =>
                      setItinerary((prev) => ({ ...prev, title: e.target.value.slice(0, 80) }))
                    }
                    className="w-full h-9 px-3 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF] dark:bg-[#0C111E] text-xs text-[#1C1917] dark:text-[#F5EDE0] focus:outline-none focus:ring-1 focus:ring-[#B45309]"
                  />
                </label>

                <label className="space-y-1">
                  <span className="text-[10px] uppercase tracking-[0.12em] font-semibold text-[#57534E] dark:text-[#ABA397]">
                    Start From
                  </span>
                  <select
                    value={itinerary.originQuery}
                    onChange={(e) =>
                      setItinerary((prev) => ({ ...prev, originQuery: e.target.value }))
                    }
                    className="w-full h-9 px-3 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF] dark:bg-[#0C111E] text-xs text-[#1C1917] dark:text-[#F5EDE0] focus:outline-none focus:ring-1 focus:ring-[#B45309]"
                  >
                    <option value="">Start at Stop 1</option>
                    {QUICK_START_ORIGINS.map((origin) => (
                      <option key={origin.id} value={origin.query}>
                        {origin.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {/* Ordered stops */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] uppercase tracking-[0.14em] font-semibold text-[#78716C] dark:text-[#8E877D]">
                    Your Darshan Stops ({orderedStops.length})
                  </p>
                  {orderedStops.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setItinerary((prev) => ({ ...prev, slugs: [] }))}
                      className="text-[11px] text-[#9B1C1C] dark:text-[#FCA5A5] hover:underline"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                {orderedStops.length === 0 ? (
                  <div className="p-4 rounded-xl border border-dashed border-[#D6CEBE] dark:border-[#344263] text-center text-xs text-[#57534E] dark:text-[#ABA397]">
                    Add temples below or pick a starter circuit above to build your pilgrimage route.
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    {orderedStops.map((stop, idx) => (
                      <div
                        key={stop.slug}
                        className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF] dark:bg-[#131B2E]"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onOpenTemple(stop.slug);
                          }}
                          className="flex items-center gap-2.5 min-w-0 text-left flex-1 group"
                        >
                          <span
                            className="w-6 h-6 rounded-full text-[11px] font-semibold text-[#FBF9F5] flex items-center justify-center shrink-0 tabular-nums"
                            style={{ backgroundColor: stop.accentColor }}
                          >
                            {idx + 1}
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-medium text-[#1C1917] dark:text-[#F5EDE0] truncate group-hover:underline">
                              {stop.shortLabel}
                            </p>
                            <p className="text-[10px] text-[#57534E] dark:text-[#ABA397] truncate">
                              {stop.region} · {stop.addressHint}
                            </p>
                          </div>
                        </button>
                        <div className="flex items-center gap-0.5 shrink-0">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() =>
                              setItinerary((prev) => ({
                                ...prev,
                                slugs: moveItineraryStop(prev.slugs, idx, idx - 1),
                              }))
                            }
                            aria-label={`Move ${stop.shortLabel} up`}
                            className="p-1.5 rounded-md text-[#57534E] dark:text-[#ABA397] hover:bg-[#EFE9DD] dark:hover:bg-[#1E2A45] disabled:opacity-30"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === orderedStops.length - 1}
                            onClick={() =>
                              setItinerary((prev) => ({
                                ...prev,
                                slugs: moveItineraryStop(prev.slugs, idx, idx + 1),
                              }))
                            }
                            aria-label={`Move ${stop.shortLabel} down`}
                            className="p-1.5 rounded-md text-[#57534E] dark:text-[#ABA397] hover:bg-[#EFE9DD] dark:hover:bg-[#1E2A45] disabled:opacity-30"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setItinerary((prev) => ({
                                ...prev,
                                slugs: prev.slugs.filter((s) => s !== stop.slug),
                              }))
                            }
                            aria-label={`Remove ${stop.shortLabel}`}
                            className="p-1.5 rounded-md text-[#9B1C1C] dark:text-[#FCA5A5] hover:bg-[#FEE2E2]/70 dark:hover:bg-[#2F1419]"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Add more temples */}
              <div className="space-y-2 pt-2 border-t border-[#E5DDD0] dark:border-[#26324E]">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[10px] uppercase tracking-[0.14em] font-semibold text-[#78716C] dark:text-[#8E877D]">
                    Add Temple ({availableToAdd.length} available)
                  </p>
                  <input
                    type="search"
                    value={addFilter}
                    onChange={(e) => setAddFilter(e.target.value)}
                    placeholder="Filter by temple or district..."
                    className="h-7 px-2.5 rounded-md border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF] dark:bg-[#0C111E] text-[11px] text-[#1C1917] dark:text-[#F5EDE0] placeholder:text-[#A8A29E] focus:outline-none focus:ring-1 focus:ring-[#B45309] w-48 sm:w-56"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-44 overflow-y-auto pr-0.5">
                  {availableToAdd.map((entry) => (
                    <button
                      key={entry.slug}
                      type="button"
                      onClick={() =>
                        setItinerary((prev) => ({
                          ...prev,
                          slugs: [...prev.slugs, entry.slug],
                        }))
                      }
                      className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg border border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/70 dark:bg-[#131B2E]/80 hover:border-[#1C1917] dark:hover:border-[#FCD34D]/60 text-left transition-colors"
                    >
                      <span className="min-w-0 flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: entry.accentColor }} />
                        <span className="min-w-0">
                          <span className="block text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] truncate">
                            {entry.shortLabel}
                          </span>
                          <span className="block text-[10px] text-[#57534E] dark:text-[#ABA397] truncate">
                            {entry.region}
                          </span>
                        </span>
                      </span>
                      <Plus className="w-3.5 h-3.5 text-[#57534E] dark:text-[#ABA397] shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer actions */}
            <div className="px-4 sm:px-5 py-3 border-t border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                disabled={orderedStops.length === 0}
                onClick={() => void handleCopy()}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF] dark:bg-[#0C111E] text-[#1C1917] dark:text-[#F5EDE0] hover:bg-[#EFE9DD] dark:hover:bg-[#1E2A45] disabled:opacity-45"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#14532D] dark:text-[#A7F3D0]" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied!' : 'Copy Plan'}
              </button>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ backgroundColor: accentColor }}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-[#FBF9F5] hover:opacity-90 transition-opacity ${
                  orderedStops.length === 0 ? 'pointer-events-none opacity-45' : ''
                }`}
              >
                Open Route in Google Maps
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
