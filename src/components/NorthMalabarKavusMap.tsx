import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  AlertCircle,
  Compass,
  ExternalLink,
  Loader2,
  MapPin,
  Phone,
  Search,
  Globe,
  RotateCcw,
} from 'lucide-react';
import type { KavuDistrict } from '../data/muchilotKavusDirectory';
import { isSafeExternalHttpsUrl } from '../utils/mediaHelpers';

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) ?? '';
const ATTRIBUTION_ID = 'gmp_mcp_codeassist_v1_aistudio';
const NORTH_MALABAR_DEFAULT_CENTER = { lat: 12.05, lng: 75.35 };
const NORTH_MALABAR_DEFAULT_ZOOM = 9;

type MapDistrictFilter = 'All' | KavuDistrict;

const DISTRICT_COLORS: Record<KavuDistrict, { bg: string; border: string; label: string }> = {
  Kasaragod: { bg: '#9B1C1C', border: '#5F1111', label: 'Kasaragod' },
  Kannur: { bg: '#B45309', border: '#78350F', label: 'Kannur' },
  Kozhikode: { bg: '#14532D', border: '#052E16', label: 'Kozhikode' },
};

const DISTRICT_QUERIES: Record<MapDistrictFilter, string> = {
  All: 'Muchilot Bhagavathi temple Kavu North Malabar Kerala',
  Kasaragod: 'Muchilot Bhagavathi temple Kavu Kasaragod Kerala',
  Kannur: 'Muchilot Bhagavathi temple Kavu Kannur Payyanur Kerala',
  Kozhikode: 'Muchilot Bhagavathi temple Kavu Vadakara Kozhikode Kerala',
};

interface ResolvedShrinePlace {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  district: KavuDistrict | 'North Malabar';
  phone?: string;
  website?: string;
  googleMapsUri?: string;
}

function detectDistrictFromAddress(address: string, fallback: MapDistrictFilter): KavuDistrict | 'North Malabar' {
  const lower = address.toLowerCase();
  if (lower.includes('kasaragod') || lower.includes('kanhangad') || lower.includes('nileshwar') || lower.includes('trikaripur')) {
    return 'Kasaragod';
  }
  if (lower.includes('kozhikode') || lower.includes('vadakara') || lower.includes('calicut') || lower.includes('koyilandy')) {
    return 'Kozhikode';
  }
  if (lower.includes('kannur') || lower.includes('payyanur') || lower.includes('taliparamba') || lower.includes('thalassery') || lower.includes('mayyil')) {
    return 'Kannur';
  }
  return fallback === 'All' ? 'North Malabar' : fallback;
}

function isQuotaError(err: unknown): boolean {
  const raw = err instanceof Error ? err.message : String(err);
  const upper = raw.toUpperCase();
  return (
    upper.includes('RESOURCE_EXHAUSTED') ||
    upper.includes('OVER_QUERY_LIMIT') ||
    upper.includes('QUOTA') ||
    upper.includes('429')
  );
}

interface ShrineMarkerProps {
  place: ResolvedShrinePlace;
  isSelected: boolean;
  onSelect: (placeId: string) => void;
  onClose: () => void;
}

function ShrineMarker({ place, isSelected, onSelect, onClose }: ShrineMarkerProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const colors =
    place.district === 'North Malabar'
      ? { bg: '#7C2D12', border: '#431407' }
      : DISTRICT_COLORS[place.district];

  const safeWebsite = place.website && isSafeExternalHttpsUrl(place.website) ? place.website : null;
  const safeMapsUri =
    place.googleMapsUri && isSafeExternalHttpsUrl(place.googleMapsUri) ? place.googleMapsUri : null;

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{ lat: place.lat, lng: place.lng }}
        title={place.name}
        zIndex={isSelected ? 50 : 10}
        onClick={() => onSelect(place.id)}
      >
        <Pin
          background={colors.bg}
          borderColor={isSelected ? '#F59E0B' : colors.border}
          glyphColor="#FBF9F5"
          scale={isSelected ? 1.25 : 0.98}
        />
      </AdvancedMarker>

      {isSelected && marker && (
        <InfoWindow anchor={marker} maxWidth={290} onCloseClick={onClose}>
          <div className="p-1 space-y-2 text-[#1C1917] dark:text-[#F5EDE0] font-sans">
            <div>
              <p
                className="text-[10px] font-semibold uppercase tracking-wider"
                style={{ color: colors.bg }}
              >
                {place.district}
              </p>
              <h4 className="font-serif text-base font-semibold leading-snug text-[#1C1917] dark:text-[#F5EDE0]">
                {place.name}
              </h4>
            </div>

            {place.address && (
              <p className="text-xs text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">{place.address}</p>
            )}

            <div className="flex flex-wrap gap-2 pt-1 text-xs">
              {place.phone && (
                <a
                  href={`tel:${place.phone.replace(/[^+\d]/g, '')}`}
                  className="inline-flex items-center gap-1 font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:text-[#9B1C1C] dark:hover:text-[#FCA5A5] tabular-nums"
                >
                  <Phone className="w-3 h-3 shrink-0" />
                  {place.phone}
                </a>
              )}
              {safeWebsite && (
                <a
                  href={safeWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#9B1C1C] dark:text-[#F87171] hover:underline"
                >
                  <Globe className="w-3 h-3 shrink-0" />
                  Website
                </a>
              )}
              {safeMapsUri && (
                <a
                  href={safeMapsUri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#14532D] dark:text-[#6EE7B7] hover:underline"
                >
                  <ExternalLink className="w-3 h-3 shrink-0" />
                  Open in Google Maps
                </a>
              )}
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

interface InnerMapProps {
  districtFilter: MapDistrictFilter;
  activeQuery: string;
  queryNonce: number;
  selectedPlaceId: string | null;
  onSelectPlace: (placeId: string | null) => void;
  onResultsChange: (places: ResolvedShrinePlace[]) => void;
  onStatusChange: (status: { loading: boolean; error: string | null }) => void;
  onQuotaHit: () => void;
  onRetryToken: number;
}

function NorthMalabarInnerMap({
  districtFilter,
  activeQuery,
  queryNonce,
  selectedPlaceId,
  onSelectPlace,
  onResultsChange,
  onStatusChange,
  onQuotaHit,
  onRetryToken,
}: InnerMapProps) {
  const map = useMap();
  const coreLib = useMapsLibrary('core');
  const placesLib = useMapsLibrary('places');
  const loadingStatus = useApiLoadingStatus();
  const [places, setPlaces] = useState<ResolvedShrinePlace[]>([]);

  // Store callback props in refs to avoid non-primitive effect dependencies
  const onResultsRef = useRef(onResultsChange);
  const onStatusRef = useRef(onStatusChange);
  const onSelectRef = useRef(onSelectPlace);
  const onQuotaRef = useRef(onQuotaHit);
  onResultsRef.current = onResultsChange;
  onStatusRef.current = onStatusChange;
  onSelectRef.current = onSelectPlace;
  onQuotaRef.current = onQuotaHit;

  const lastFetchedKeyRef = useRef<string>('');
  const inFlightRef = useRef<{ key: string; promise: Promise<ResolvedShrinePlace[]> } | null>(null);

  const requestKey = `${districtFilter}::${activeQuery.trim()}::${queryNonce}::${onRetryToken}`;

  // Handle Places API Text Search (New) with in-flight deduplication and no auto-retry on errors
  useEffect(() => {
    if (!placesLib || loadingStatus !== APILoadingStatus.LOADED) return;
    if (lastFetchedKeyRef.current === requestKey) return;

    let cancelled = false;
    const textQuery = activeQuery.trim() || DISTRICT_QUERIES[districtFilter];

    const runSearch = async (): Promise<ResolvedShrinePlace[]> => {
      const request = {
        textQuery,
        fields: [
          'id',
          'displayName',
          'formattedAddress',
          'location',
          'nationalPhoneNumber',
          'websiteURI',
          'googleMapsURI',
        ],
        maxResultCount: districtFilter === 'All' ? 14 : 12,
        language: 'en',
        region: 'in',
        locationBias: {
          lat:
            districtFilter === 'Kasaragod'
              ? 12.5
              : districtFilter === 'Kozhikode'
                ? 11.55
                : 12.05,
          lng:
            districtFilter === 'Kasaragod'
              ? 75.0
              : districtFilter === 'Kozhikode'
                ? 75.65
                : 75.35,
        },
        internalUsageAttributionIds: [ATTRIBUTION_ID],
      } as Parameters<typeof placesLib.Place.searchByText>[0];

      const { places: rawPlaces } = await placesLib.Place.searchByText(request);
      const list: ResolvedShrinePlace[] = [];
      for (const p of rawPlaces ?? []) {
        const loc = p.location;
        if (!loc) continue;
        const lat = typeof loc.lat === 'function' ? loc.lat() : Number(loc.lat);
        const lng = typeof loc.lng === 'function' ? loc.lng() : Number(loc.lng);
        if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue;
        const address = p.formattedAddress ?? '';
        list.push({
          id: p.id || `${lat}-${lng}`,
          name: p.displayName || 'Sacred Shrine',
          address,
          lat,
          lng,
          district: detectDistrictFromAddress(address, districtFilter),
          phone: p.nationalPhoneNumber ?? undefined,
          website: p.websiteURI ?? undefined,
          googleMapsUri: p.googleMapsURI ?? undefined,
        });
      }
      return list;
    };

    onStatusRef.current({ loading: true, error: null });

    let promise: Promise<ResolvedShrinePlace[]>;
    if (inFlightRef.current && inFlightRef.current.key === requestKey) {
      promise = inFlightRef.current.promise;
    } else {
      promise = runSearch();
      inFlightRef.current = { key: requestKey, promise };
    }

    promise
      .then((resolved) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        inFlightRef.current = null;
        setPlaces(resolved);
        onResultsRef.current(resolved);
        onStatusRef.current({ loading: false, error: null });

        if (resolved.length === 1) {
          onSelectRef.current(resolved[0].id);
        } else {
          onSelectRef.current(null);
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        inFlightRef.current = null;
        if (isQuotaError(err)) {
          onQuotaRef.current();
          onStatusRef.current({
            loading: false,
            error: 'Map search quota reached. Please try again later.',
          });
          return;
        }
        onStatusRef.current({
          loading: false,
          error:
            err instanceof Error
              ? err.message
              : 'Unable to load temple locations from Google Maps right now.',
        });
      });

    return () => {
      cancelled = true;
    };
  }, [placesLib, loadingStatus, requestKey, districtFilter, activeQuery]);

  // Fit bounds when resolved places update
  useEffect(() => {
    if (!map || !coreLib || places.length === 0) return;
    if (places.length === 1) {
      map.panTo({ lat: places[0].lat, lng: places[0].lng });
      map.setZoom(14);
      return;
    }
    const bounds = new coreLib.LatLngBounds();
    for (const p of places) {
      bounds.extend({ lat: p.lat, lng: p.lng });
    }
    map.fitBounds(bounds, { top: 48, right: 48, bottom: 48, left: 48 });
  }, [map, coreLib, places]);

  // Pan gently when user clicks a shrine from the side list
  useEffect(() => {
    if (!map || !selectedPlaceId) return;
    const match = places.find((p) => p.id === selectedPlaceId);
    if (!match) return;
    map.panTo({ lat: match.lat, lng: match.lng });
    const currentZoom = map.getZoom() ?? NORTH_MALABAR_DEFAULT_ZOOM;
    if (currentZoom < 12) {
      map.setZoom(13);
    }
  }, [map, selectedPlaceId, places]);

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={NORTH_MALABAR_DEFAULT_CENTER}
      defaultZoom={NORTH_MALABAR_DEFAULT_ZOOM}
      gestureHandling="cooperative"
      mapTypeControl
      streetViewControl={false}
      fullscreenControl
      internalUsageAttributionIds={[ATTRIBUTION_ID]}
      className="w-full h-full"
    >
      {places.map((place) => (
        <ShrineMarker
          key={place.id}
          place={place}
          isSelected={selectedPlaceId === place.id}
          onSelect={(id) => onSelectPlace(id)}
          onClose={() => onSelectPlace(null)}
        />
      ))}
    </GoogleMap>
  );
}

export interface NorthMalabarKavusMapProps {
  externalFocusQuery?: string | null;
  externalFocusNonce?: number;
  externalDistrict?: MapDistrictFilter;
}

export function NorthMalabarKavusMap({
  externalFocusQuery,
  externalFocusNonce = 0,
  externalDistrict,
}: NorthMalabarKavusMapProps) {
  const [districtFilter, setDistrictFilter] = useState<MapDistrictFilter>('All');
  const [searchInput, setSearchInput] = useState('');
  const [activeQuery, setActiveQuery] = useState('');
  const [queryNonce, setQueryNonce] = useState(0);
  const [retryToken, setRetryToken] = useState(0);
  const [places, setPlaces] = useState<ResolvedShrinePlace[]>([]);
  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(null);
  const [status, setStatus] = useState<{ loading: boolean; error: string | null }>({
    loading: false,
    error: null,
  });

  // React to "Locate on Map" clicks from the Kavus Directory table below
  useEffect(() => {
    if (!externalFocusQuery || externalFocusNonce === 0) return;
    if (externalDistrict) setDistrictFilter(externalDistrict);
    setSearchInput(externalFocusQuery);
    setActiveQuery(externalFocusQuery);
    setQueryNonce((n) => n + 1);
  }, [externalFocusQuery, externalFocusNonce, externalDistrict]);

  const districtCounts = useMemo(() => {
    const counts: Record<KavuDistrict, number> = {
      Kasaragod: 0,
      Kannur: 0,
      Kozhikode: 0,
    };
    for (const p of places) {
      if (p.district === 'Kasaragod' || p.district === 'Kannur' || p.district === 'Kozhikode') {
        counts[p.district] += 1;
      }
    }
    return counts;
  }, [places]);

  const handleDistrictChange = (next: MapDistrictFilter) => {
    setDistrictFilter(next);
    setActiveQuery('');
    setSearchInput('');
    setSelectedPlaceId(null);
    setQueryNonce((n) => n + 1);
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    setActiveQuery(searchInput.trim());
    setSelectedPlaceId(null);
    setQueryNonce((n) => n + 1);
  };

  const handleReset = () => {
    setDistrictFilter('All');
    setSearchInput('');
    setActiveQuery('');
    setSelectedPlaceId(null);
    setQueryNonce((n) => n + 1);
  };

  const handleQuotaHit = () => {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  };

  return (
    <section
      id="sec-north-malabar-map"
      aria-labelledby="north-malabar-map-heading"
      className="rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 overflow-hidden shadow-[0_10px_30px_-18px_rgba(28,25,23,0.16)]"
    >
      {/* Header & Controls */}
      <div className="p-5 sm:p-6 border-b border-[#E5DDD0] dark:border-[#26324E] bg-[#FBF9F5]/85 dark:bg-[#0C111E]/85 space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9B1C1C] dark:text-[#F87171]">
              <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>North Malabar Sacred Geography · Kasaragod · Kannur · Kozhikode</span>
            </div>
            <h2
              id="north-malabar-map-heading"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-tight"
            >
              Interactive Kavus &amp; Temples Map
            </h2>
            <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#ABA397] max-w-2xl">
              Explore live Google Maps locations for sacred Muchilot Kavus and temples across North Malabar. Select a district or click <em>Locate on Map</em> on any shrine row in the register below.
            </p>
          </div>

          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="w-3.5 h-3.5 text-[#78716C] dark:text-[#8E877D] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search Kavu or temple..."
                aria-label="Search temples on North Malabar map"
                className="w-full pl-9 pr-3 py-2 rounded-lg text-xs bg-[#FFFFFF] dark:bg-[#12192B] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="px-3.5 py-2 rounded-lg bg-[#9B1C1C] text-[#FBF9F5] text-xs font-medium hover:bg-[#7F1D1D] transition-colors shrink-0"
            >
              Find
            </button>
          </form>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter map by district">
            {(['All', 'Kasaragod', 'Kannur', 'Kozhikode'] as const).map((dist) => {
              const active = districtFilter === dist && !activeQuery;
              const swatch = dist === 'All' ? null : DISTRICT_COLORS[dist];
              return (
                <button
                  key={dist}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleDistrictChange(dist)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                    active
                      ? 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] shadow-xs'
                      : 'bg-[#FFFFFF] dark:bg-[#12192B] border border-[#D6CEBE] dark:border-[#344263] text-[#44403C] dark:text-[#D1C6B5] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70'
                  }`}
                >
                  {swatch && (
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: swatch.bg }}
                      aria-hidden="true"
                    />
                  )}
                  <span>
                    {dist === 'All' ? 'All Districts' : `${dist}${districtCounts[dist] ? ` (${districtCounts[dist]})` : ''}`}
                  </span>
                </button>
              );
            })}
            {(activeQuery || districtFilter !== 'All') && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#9B1C1C] dark:text-[#F87171] hover:underline"
              >
                <RotateCcw className="w-3 h-3 shrink-0" aria-hidden="true" />
                Reset View
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 text-[11px] text-[#57534E] dark:text-[#ABA397]">
            {(['Kasaragod', 'Kannur', 'Kozhikode'] as const).map((d) => (
              <span key={d} className="inline-flex items-center gap-1">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: DISTRICT_COLORS[d].bg }}
                  aria-hidden="true"
                />
                {d}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Map + Live Results Panel */}
      {!MAPS_API_KEY ? (
        <div className="p-10 text-center space-y-2 bg-[#FBF9F5] dark:bg-[#0C111E]">
          <AlertCircle className="w-6 h-6 text-[#9B1C1C] dark:text-[#F87171] mx-auto" aria-hidden="true" />
          <p className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
            Google Maps API Key Required
          </p>
          <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#ABA397] max-w-md mx-auto">
            Set <code className="px-1 py-0.5 rounded bg-[#EFE7DA] text-[#1C1917] dark:text-[#F5EDE0]">VITE_GOOGLE_MAPS_API_KEY</code> in your environment to activate the live North Malabar Kavus map.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Explicit-height Map Container (CF2) */}
          <div className="lg:col-span-8 relative h-[420px] sm:h-[470px] w-full bg-[#E9E2D4]">
            <APIProvider apiKey={MAPS_API_KEY} language="en" region="IN" libraries={['places', 'marker', 'routes']}>
              <NorthMalabarInnerMap
                districtFilter={districtFilter}
                activeQuery={activeQuery}
                queryNonce={queryNonce}
                selectedPlaceId={selectedPlaceId}
                onSelectPlace={setSelectedPlaceId}
                onResultsChange={setPlaces}
                onStatusChange={setStatus}
                onQuotaHit={handleQuotaHit}
                onRetryToken={retryToken}
              />
            </APIProvider>

            {status.loading && (
              <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FBF9F5]/95 dark:bg-[#0C111E]/95 border border-[#D6CEBE] dark:border-[#344263] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] shadow-sm pointer-events-none">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#9B1C1C] dark:text-[#F87171]" aria-hidden="true" />
                <span>Locating sacred shrines...</span>
              </div>
            )}

            {status.error && (
              <div className="absolute inset-x-3 bottom-3 rounded-xl border border-amber-300 bg-amber-50/95 px-4 py-2.5 text-xs text-amber-950 shadow-sm flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 shrink-0 text-amber-700" aria-hidden="true" />
                  {status.error}
                </span>
                <button
                  type="button"
                  onClick={() => setRetryToken((t) => t + 1)}
                  className="px-2.5 py-1 rounded-md border border-amber-400 bg-white dark:bg-[#12192B] font-semibold hover:bg-amber-100 shrink-0"
                >
                  Retry
                </button>
              </div>
            )}
          </div>

          {/* Live Results Sidebar */}
          <aside className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#E5DDD0] dark:border-[#26324E] bg-[#FBF9F5] dark:bg-[#0C111E] flex flex-col h-[340px] lg:h-[470px]">
            <div className="px-4 py-3 border-b border-[#E5DDD0] dark:border-[#26324E] flex items-center justify-between text-xs">
              <span className="font-semibold text-[#1C1917] dark:text-[#F5EDE0] tabular-nums">
                Mapped Shrines ({places.length})
              </span>
              <span className="text-[11px] text-[#78716C] dark:text-[#8E877D] truncate max-w-[160px]">
                {activeQuery ? `"${activeQuery}"` : districtFilter === 'All' ? 'North Malabar' : `${districtFilter} District`}
              </span>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-[#EDE6D8]">
              {!status.loading && places.length === 0 ? (
                <div className="p-6 text-center text-xs text-[#57534E] dark:text-[#ABA397] space-y-2">
                  <MapPin className="w-5 h-5 mx-auto text-[#A8A29E] dark:text-[#6E778B]" aria-hidden="true" />
                  <p>No shrines matched this map query. Try a broader district filter or shrine name.</p>
                </div>
              ) : (
                places.map((place) => {
                  const selected = selectedPlaceId === place.id;
                  const swatch =
                    place.district === 'North Malabar'
                      ? '#7C2D12'
                      : DISTRICT_COLORS[place.district].bg;
                  return (
                    <button
                      key={place.id}
                      type="button"
                      onClick={() => setSelectedPlaceId(place.id)}
                      className={`w-full text-left px-4 py-3 transition-colors space-y-0.5 ${
                        selected ? 'bg-[#F4EFE6] dark:bg-[#131B2E]' : 'hover:bg-[#F4EFE6]/60 dark:hover:bg-[#1A243C]/60'
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: swatch }}
                          aria-hidden="true"
                        />
                        <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: swatch }}>
                          {place.district}
                        </span>
                      </div>
                      <p className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-snug">
                        {place.name}
                      </p>
                      {place.address && (
                        <p className="text-[11px] text-[#57534E] dark:text-[#ABA397] line-clamp-2 leading-relaxed">
                          {place.address}
                        </p>
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}
