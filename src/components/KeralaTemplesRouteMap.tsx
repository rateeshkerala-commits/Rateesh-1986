import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
  Bus,
  Car,
  Compass,
  ExternalLink,
  Footprints,
  Globe,
  Loader2,
  LocateFixed,
  MapPin,
  Navigation,
  Phone,
  RotateCcw,
  Route,
  X,
} from 'lucide-react';
import type { AnyDeityRouteSlug } from './DeityPortalView';
import {
  getCachedTemplePlace,
  KERALA_TEMPLE_MAP_ENTRIES,
  QUICK_START_ORIGINS,
  setCachedTemplePlace,
  TEMPLE_MAP_GROUP_META,
  type KeralaTempleMapEntry,
  type ResolvedTemplePlace,
  type TempleMapGroup,
} from '../data/keralaTempleMapData';
import { isSafeExternalHttpsUrl } from '../utils/mediaHelpers';
import {
  buildGoogleMapsDirectionsUrl,
  formatRouteDistance,
  formatRouteDuration,
  isMapsQuotaError,
  serializeRouteEndpoint,
  type RouteLatLngLiteral,
  type RouteTravelMode,
} from '../utils/templeMapHelpers';

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) ?? '';
const ATTRIBUTION_ID = 'gmp_mcp_codeassist_v1_aistudio';
const KERALA_DEFAULT_CENTER = { lat: 10.8505, lng: 76.2711 };
const KERALA_DEFAULT_ZOOM = 7;

type GroupFilter = 'all' | TempleMapGroup;

interface RouteSummaryState {
  distanceMeters: number;
  durationMillis: number;
  originLabel: string;
  destinationLabel: string;
  travelMode: RouteTravelMode;
}

interface ActiveRouteRequest {
  origin: string | RouteLatLngLiteral;
  originLabel: string;
  destination: string | RouteLatLngLiteral;
  destinationLabel: string;
  travelMode: RouteTravelMode;
  nonce: number;
}

interface MapsRoutePolyline {
  setOptions: (options: { strokeColor?: string; strokeWeight?: number; strokeOpacity?: number }) => void;
  setMap: (map: unknown) => void;
  getMap: () => unknown;
}

interface MapsComputedRoute {
  createPolylines: () => MapsRoutePolyline[];
  viewport?: unknown;
  distanceMeters?: number;
  durationMillis?: number;
}

interface MapsComputeRoutesResponse {
  routes?: MapsComputedRoute[];
}

type ComputeRoutesPromise = Promise<MapsComputeRoutesResponse>;

export interface KeralaTemplesRouteMapProps {
  /** Which temples to display on the map (defaults to all 28 Kerala pages). */
  entries?: ReadonlyArray<KeralaTempleMapEntry>;
  /** Initial category filter when viewing multiple temples. */
  initialGroupFilter?: GroupFilter;
  /** Controlled group filter synced from parent slide deck if desired. */
  activeGroupFilter?: GroupFilter;
  onGroupFilterChange?: (group: GroupFilter) => void;
  /** Pre-selects a single temple as focus/destination (ideal for individual deity/temple pages). */
  focusedSlug?: AnyDeityRouteSlug;
  /** Optional handler to jump straight into a temple's dedicated page. */
  onOpenPage?: (slug: AnyDeityRouteSlug) => void;
  /** Compact header styling for embedding beneath individual temple pages. */
  compact?: boolean;
  /** Optional accent color for buttons & route line. */
  accentColor?: string;
  /** Optional custom heading copy. */
  title?: string;
  subtitle?: string;
  /** DOM anchor id for smooth jumping from slide buttons. */
  sectionId?: string;
}

function toTelHref(phone: string): string {
  return `tel:${phone.replace(/[^+\d]/g, '')}`;
}

interface TemplePinProps {
  entry: KeralaTempleMapEntry;
  place: ResolvedTemplePlace;
  isSelected: boolean;
  isDestination: boolean;
  isOrigin: boolean;
  onSelect: () => void;
  onClose: () => void;
  onSetDestination: (entry: KeralaTempleMapEntry, place: ResolvedTemplePlace) => void;
  onSetOrigin: (entry: KeralaTempleMapEntry, place: ResolvedTemplePlace) => void;
  onOpenPage?: (slug: AnyDeityRouteSlug) => void;
}

function TemplePinMarker({
  entry,
  place,
  isSelected,
  isDestination,
  isOrigin,
  onSelect,
  onClose,
  onSetDestination,
  onSetOrigin,
  onOpenPage,
}: TemplePinProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const safeWebsite =
    place.website && isSafeExternalHttpsUrl(place.website)
      ? place.website
      : entry.website && isSafeExternalHttpsUrl(entry.website)
        ? entry.website
        : null;
  const mapsDirectionsUrl = buildGoogleMapsDirectionsUrl({
    destination: { lat: place.lat, lng: place.lng },
    travelMode: 'DRIVING',
  });
  const safeMapsUri =
    place.googleMapsUri && isSafeExternalHttpsUrl(place.googleMapsUri)
      ? place.googleMapsUri
      : mapsDirectionsUrl;

  const pinBg = isDestination
    ? '#B45309'
    : isOrigin
      ? '#14532D'
      : entry.accentColor;
  const pinBorder = isSelected || isDestination || isOrigin ? '#FDE68A' : '#1C1917';

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{ lat: place.lat, lng: place.lng }}
        title={entry.shortLabel}
        zIndex={isSelected ? 50 : isDestination || isOrigin ? 40 : 10}
        onClick={onSelect}
      >
        <Pin
          background={pinBg}
          borderColor={pinBorder}
          glyphColor="#FBF9F5"
          scale={isSelected || isDestination ? 1.2 : 1.0}
        />
      </AdvancedMarker>

      {isSelected && marker && (
        <InfoWindow anchor={marker} onCloseClick={onClose} maxWidth={300}>
          <div className="p-1 space-y-2 text-[#1C1917] font-sans">
            <div className="space-y-0.5">
              <p className="text-[10px] uppercase tracking-[0.14em] font-semibold text-[#7C2D12]">
                {TEMPLE_MAP_GROUP_META[entry.group].shortLabel} · {entry.region}
              </p>
              <h3 className="font-serif text-base font-semibold leading-snug text-[#1C1917]">
                {place.displayName || entry.name}
              </h3>
              <p className="text-xs text-[#57534E] leading-relaxed">
                {place.formattedAddress || entry.addressHint}
              </p>
            </div>

            {(place.phone || entry.phone) && (
              <a
                href={toTelHref(place.phone || entry.phone || '')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3A5F] hover:underline"
              >
                <Phone className="w-3 h-3 shrink-0" />
                {place.phone || entry.phone}
              </a>
            )}

            <div className="flex flex-wrap gap-1.5 pt-1 border-t border-[#E5DDD0]">
              <button
                type="button"
                onClick={() => onSetDestination(entry, place)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#9B1C1C] text-[#FBF9F5] text-[11px] font-medium hover:bg-[#7C1414] transition-colors"
              >
                <Navigation className="w-3 h-3" />
                Route Here
              </button>
              <button
                type="button"
                onClick={() => onSetOrigin(entry, place)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#D6CEBE] bg-[#F4EFE6] text-[#1C1917] text-[11px] font-medium hover:bg-[#EAE1D2] transition-colors"
              >
                Start Here
              </button>
              {onOpenPage && (
                <button
                  type="button"
                  onClick={() => onOpenPage(entry.slug)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#1E3A5F] text-[#FBF9F5] text-[11px] font-medium hover:bg-[#152B47] transition-colors"
                >
                  Open Page
                  <ExternalLink className="w-3 h-3" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px]">
              <a
                href={safeMapsUri}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#1E3A5F] font-medium hover:underline"
              >
                Google Maps
                <ExternalLink className="w-3 h-3" />
              </a>
              {safeWebsite && (
                <a
                  href={safeWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#57534E] hover:text-[#1C1917] hover:underline"
                >
                  <Globe className="w-3 h-3" />
                  Official Site
                </a>
              )}
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

interface InnerMapSceneProps {
  visibleEntries: ReadonlyArray<KeralaTempleMapEntry>;
  resolvedMap: Record<string, ResolvedTemplePlace>;
  onPlacesResolved: (updates: ResolvedTemplePlace[]) => void;
  selectedSlug: AnyDeityRouteSlug | null;
  destinationSlug: AnyDeityRouteSlug;
  originSlug: AnyDeityRouteSlug | null;
  activeRoute: ActiveRouteRequest | null;
  routeLineColor: string;
  resolveBatchToken: number;
  allowAutoResolve: boolean;
  onSelectSlug: (slug: AnyDeityRouteSlug | null) => void;
  onSetDestinationFromPin: (entry: KeralaTempleMapEntry, place: ResolvedTemplePlace) => void;
  onSetOriginFromPin: (entry: KeralaTempleMapEntry, place: ResolvedTemplePlace) => void;
  onOpenPage?: (slug: AnyDeityRouteSlug) => void;
  onLookupStatusChange: (status: { loading: boolean; error: string | null }) => void;
  onRouteStatusChange: (status: {
    loading: boolean;
    error: string | null;
    summary: RouteSummaryState | null;
  }) => void;
  onQuotaHit: () => void;
}

function InnerMapScene({
  visibleEntries,
  resolvedMap,
  onPlacesResolved,
  selectedSlug,
  destinationSlug,
  originSlug,
  activeRoute,
  routeLineColor,
  resolveBatchToken,
  allowAutoResolve,
  onSelectSlug,
  onSetDestinationFromPin,
  onSetOriginFromPin,
  onOpenPage,
  onLookupStatusChange,
  onRouteStatusChange,
  onQuotaHit,
}: InnerMapSceneProps) {
  const map = useMap();
  const apiStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');
  const routesLib = useMapsLibrary('routes');
  const coreLib = useMapsLibrary('core');

  // Primitive refs to avoid stale closures or infinite useEffect loops
  const resolvedMapRef = useRef(resolvedMap);
  const visibleEntriesRef = useRef(visibleEntries);
  const onPlacesResolvedRef = useRef(onPlacesResolved);
  const onLookupStatusRef = useRef(onLookupStatusChange);
  const onRouteStatusRef = useRef(onRouteStatusChange);
  const onQuotaHitRef = useRef(onQuotaHit);
  const failedSlugsRef = useRef<Set<string>>(new Set());
  const polylinesRef = useRef<MapsRoutePolyline[]>([]);
  const lastRouteKeyRef = useRef<string | null>(null);
  const inFlightRouteRef = useRef<{ key: string; promise: ComputeRoutesPromise } | null>(null);
  const lastFittedKeyRef = useRef<string>('');
  const activeRouteRef = useRef(activeRoute);

  useEffect(() => {
    resolvedMapRef.current = resolvedMap;
    visibleEntriesRef.current = visibleEntries;
    onPlacesResolvedRef.current = onPlacesResolved;
    onLookupStatusRef.current = onLookupStatusChange;
    onRouteStatusRef.current = onRouteStatusChange;
    onQuotaHitRef.current = onQuotaHit;
    activeRouteRef.current = activeRoute;
  });

  // Resolve visible temple entries via Places API (New) `Place.searchByText`
  const visibleKey = useMemo(
    () => visibleEntries.map((e) => e.slug).join(','),
    [visibleEntries],
  );

  useEffect(() => {
    if (apiStatus !== APILoadingStatus.LOADED || !placesLib) return;
    if (!allowAutoResolve && resolveBatchToken === 0) return;

    const candidates = visibleEntriesRef.current.filter(
      (entry) =>
        !resolvedMapRef.current[entry.slug] &&
        !getCachedTemplePlace(entry.slug) &&
        !failedSlugsRef.current.has(entry.slug),
    );

    if (candidates.length === 0) {
      // Pull any cached items into local state immediately
      const fromCache = visibleEntriesRef.current
        .map((e) => getCachedTemplePlace(e.slug))
        .filter((p): p is ResolvedTemplePlace => Boolean(p) && !resolvedMapRef.current[p!.slug]);
      if (fromCache.length > 0) {
        onPlacesResolvedRef.current(fromCache);
      }
      onLookupStatusRef.current({ loading: false, error: null });
      return;
    }

    let cancelled = false;
    onLookupStatusRef.current({ loading: true, error: null });

    const runBatch = async () => {
      const BATCH_SIZE = 3;
      let abortedByQuota = false;

      for (let i = 0; i < candidates.length; i += BATCH_SIZE) {
        if (cancelled || abortedByQuota) break;
        const batch = candidates.slice(i, i + BATCH_SIZE);
        const batchResults: ResolvedTemplePlace[] = [];

        await Promise.all(
          batch.map(async (entry) => {
            try {
              const request = {
                textQuery: entry.placeSearchQuery,
                fields: [
                  'id',
                  'displayName',
                  'formattedAddress',
                  'location',
                  'googleMapsURI',
                  'websiteURI',
                  'internationalPhoneNumber',
                ],
                maxResultCount: 1,
                language: 'en',
                region: 'IN',
              } as Parameters<typeof placesLib.Place.searchByText>[0];

              const { places } = await placesLib.Place.searchByText(request);
              const first = places?.[0];
              if (!first || !first.location) {
                failedSlugsRef.current.add(entry.slug);
                return;
              }
              const lat = typeof first.location.lat === 'function' ? first.location.lat() : Number(first.location.lat);
              const lng = typeof first.location.lng === 'function' ? first.location.lng() : Number(first.location.lng);
              if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
                failedSlugsRef.current.add(entry.slug);
                return;
              }

              const place: ResolvedTemplePlace = {
                slug: entry.slug,
                placeId: first.id ?? entry.slug,
                displayName: first.displayName ?? entry.name,
                formattedAddress: first.formattedAddress ?? entry.addressHint,
                lat,
                lng,
                phone: first.internationalPhoneNumber ?? entry.phone,
                website: first.websiteURI ?? entry.website,
                googleMapsUri: first.googleMapsURI ?? undefined,
              };
              setCachedTemplePlace(entry.slug, place);
              batchResults.push(place);
            } catch (err) {
              failedSlugsRef.current.add(entry.slug);
              if (isMapsQuotaError(err)) {
                abortedByQuota = true;
                onQuotaHitRef.current();
                if (!cancelled) {
                  onLookupStatusRef.current({
                    loading: false,
                    error: 'Google Maps lookup limit reached for now. Already loaded pins remain interactive.',
                  });
                }
              }
            }
          }),
        );

        if (!cancelled && batchResults.length > 0) {
          onPlacesResolvedRef.current(batchResults);
        }

        if (i + BATCH_SIZE < candidates.length && !cancelled && !abortedByQuota) {
          await new Promise((r) => window.setTimeout(r, 120));
        }
      }

      if (!cancelled && !abortedByQuota) {
        onLookupStatusRef.current({ loading: false, error: null });
      }
    };

    void runBatch();
    return () => {
      cancelled = true;
    };
  }, [apiStatus, placesLib, visibleKey, allowAutoResolve, resolveBatchToken]);

  // Fit bounds when visible markers change (only when no route is actively displayed)
  useEffect(() => {
    if (!map || !coreLib || activeRoute) return;
    const coords = visibleEntries
      .map((e) => resolvedMap[e.slug])
      .filter((p): p is ResolvedTemplePlace => Boolean(p));
    if (coords.length === 0) return;

    const fitKey = `${visibleKey}|${coords.map((c) => c.slug).join(',')}`;
    if (lastFittedKeyRef.current === fitKey) return;
    lastFittedKeyRef.current = fitKey;

    if (coords.length === 1) {
      map.panTo({ lat: coords[0].lat, lng: coords[0].lng });
      map.setZoom(13);
      return;
    }

    const bounds = new coreLib.LatLngBounds();
    coords.forEach((p) => bounds.extend({ lat: p.lat, lng: p.lng }));
    map.fitBounds(bounds, 56);
  }, [map, coreLib, visibleEntries, visibleKey, resolvedMap, activeRoute]);

  // Compute route via modern Routes JS SDK (`routesLib.Route.computeRoutes`)
  const originKey = activeRoute ? serializeRouteEndpoint(activeRoute.origin) : '';
  const destinationKey = activeRoute ? serializeRouteEndpoint(activeRoute.destination) : '';
  const travelMode = activeRoute?.travelMode ?? 'DRIVING';
  const routeNonce = activeRoute?.nonce ?? 0;

  useEffect(() => {
    if (!activeRoute || !originKey || !destinationKey) {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
      lastRouteKeyRef.current = null;
      inFlightRouteRef.current = null;
      onRouteStatusRef.current({ loading: false, error: null, summary: null });
      return;
    }

    if (apiStatus !== APILoadingStatus.LOADED || !routesLib || !map) return;

    const requestKey = `${originKey}->${destinationKey}:${travelMode}#${routeNonce}`;
    if (lastRouteKeyRef.current === requestKey) {
      polylinesRef.current.forEach((p) => {
        if (p.getMap() !== map) p.setMap(map);
      });
      return;
    }

    let cancelled = false;
    let activePromise: ComputeRoutesPromise;

    if (inFlightRouteRef.current?.key === requestKey) {
      activePromise = inFlightRouteRef.current.promise;
    } else {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
      lastRouteKeyRef.current = null;

      const reqPayload = activeRouteRef.current!;
      const routesApi = routesLib as unknown as {
        Route: {
          computeRoutes: (req: {
            origin: string | RouteLatLngLiteral;
            destination: string | RouteLatLngLiteral;
            travelMode: RouteTravelMode;
            fields: string[];
          }) => ComputeRoutesPromise;
        };
      };
      activePromise = routesApi.Route.computeRoutes({
        origin: reqPayload.origin,
        destination: reqPayload.destination,
        travelMode: reqPayload.travelMode,
        fields: ['path', 'distanceMeters', 'durationMillis', 'viewport', 'legs'],
      });
      inFlightRouteRef.current = { key: requestKey, promise: activePromise };
    }

    onRouteStatusRef.current({ loading: true, error: null, summary: null });

    activePromise
      .then(({ routes }: MapsComputeRoutesResponse) => {
        if (cancelled) return;
        if (inFlightRouteRef.current?.key === requestKey) {
          inFlightRouteRef.current = null;
        }
        lastRouteKeyRef.current = requestKey;

        const primaryRoute = routes?.[0];
        if (!primaryRoute) {
          onRouteStatusRef.current({
            loading: false,
            error: `No ${travelMode.toLowerCase()} route was found between these points. Try Driving mode or another origin.`,
            summary: null,
          });
          return;
        }

        const newPolylines = primaryRoute.createPolylines();
        newPolylines.forEach((polyline: MapsRoutePolyline) => {
          polyline.setOptions({
            strokeColor: routeLineColor,
            strokeWeight: 5,
            strokeOpacity: 0.9,
          });
          polyline.setMap(map);
        });
        polylinesRef.current = newPolylines;

        if (primaryRoute.viewport) {
          map.fitBounds(primaryRoute.viewport as Parameters<typeof map.fitBounds>[0], 60);
        }

        const reqPayload = activeRouteRef.current;
        onRouteStatusRef.current({
          loading: false,
          error: null,
          summary: {
            distanceMeters: primaryRoute.distanceMeters ?? 0,
            durationMillis: primaryRoute.durationMillis ?? 0,
            originLabel: reqPayload?.originLabel ?? originKey,
            destinationLabel: reqPayload?.destinationLabel ?? destinationKey,
            travelMode,
          },
        });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        if (inFlightRouteRef.current?.key === requestKey) {
          inFlightRouteRef.current = null;
        }
        // Latch failed requestKey so errors never auto-retry
        lastRouteKeyRef.current = requestKey;

        if (isMapsQuotaError(err)) {
          onQuotaHitRef.current();
          onRouteStatusRef.current({
            loading: false,
            error: 'Google Maps route quota reached for now. Use "Open in Google Maps App" below for live directions.',
            summary: null,
          });
          return;
        }

        onRouteStatusRef.current({
          loading: false,
          error:
            err instanceof Error && err.message
              ? err.message
              : 'Could not compute this route right now. Try Driving mode or open Google Maps directly.',
          summary: null,
        });
      });

    return () => {
      cancelled = true;
    };
  }, [apiStatus, routesLib, map, originKey, destinationKey, travelMode, routeNonce, routeLineColor, activeRoute]);

  // Clear polylines on unmount
  useEffect(() => {
    return () => {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
    };
  }, []);

  // Pan to marker when selected from sidebar
  useEffect(() => {
    if (!map || !selectedSlug) return;
    const place = resolvedMap[selectedSlug];
    if (!place) return;
    map.panTo({ lat: place.lat, lng: place.lng });
  }, [map, selectedSlug, resolvedMap]);

  return (
    <>
      {visibleEntries.map((entry) => {
        const place = resolvedMap[entry.slug];
        if (!place) return null;
        return (
          <TemplePinMarker
            key={entry.slug}
            entry={entry}
            place={place}
            isSelected={selectedSlug === entry.slug}
            isDestination={destinationSlug === entry.slug}
            isOrigin={originSlug === entry.slug}
            onSelect={() => onSelectSlug(entry.slug)}
            onClose={() => onSelectSlug(null)}
            onSetDestination={onSetDestinationFromPin}
            onSetOrigin={onSetOriginFromPin}
            onOpenPage={onOpenPage}
          />
        );
      })}
    </>
  );
}

export function KeralaTemplesRouteMap({
  entries = KERALA_TEMPLE_MAP_ENTRIES,
  initialGroupFilter = 'kannur',
  activeGroupFilter,
  onGroupFilterChange,
  focusedSlug,
  onOpenPage,
  compact = false,
  accentColor = '#1E3A5F',
  title,
  subtitle,
  sectionId,
}: KeralaTemplesRouteMapProps) {
  const isSingleFocusMode = Boolean(focusedSlug);
  const [internalGroup, setInternalGroup] = useState<GroupFilter>(
    isSingleFocusMode ? 'all' : initialGroupFilter,
  );
  const groupFilter = activeGroupFilter ?? internalGroup;

  const setGroupFilter = useCallback(
    (next: GroupFilter) => {
      setInternalGroup(next);
      onGroupFilterChange?.(next);
    },
    [onGroupFilterChange],
  );

  // Hydrate initial resolved places from shared session cache
  const [resolvedMap, setResolvedMap] = useState<Record<string, ResolvedTemplePlace>>(() => {
    const initial: Record<string, ResolvedTemplePlace> = {};
    for (const e of entries) {
      const cached = getCachedTemplePlace(e.slug);
      if (cached) initial[e.slug] = cached;
    }
    return initial;
  });

  const [selectedSlug, setSelectedSlug] = useState<AnyDeityRouteSlug | null>(
    focusedSlug ?? null,
  );
  const [destinationSlug, setDestinationSlug] = useState<AnyDeityRouteSlug>(
    focusedSlug ?? entries[0]?.slug ?? 'muchilot',
  );
  const [originMode, setOriginMode] = useState<'hub' | 'custom' | 'temple' | 'gps'>('hub');
  const [originHubId, setOriginHubId] = useState<string>(QUICK_START_ORIGINS[0].id);
  const [customOriginText, setCustomOriginText] = useState<string>('');
  const [originTempleSlug, setOriginTempleSlug] = useState<AnyDeityRouteSlug | ''>('');
  const [gpsCoords, setGpsCoords] = useState<RouteLatLngLiteral | null>(null);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState<string | null>(null);
  const [travelMode, setTravelMode] = useState<RouteTravelMode>('DRIVING');
  const [activeRoute, setActiveRoute] = useState<ActiveRouteRequest | null>(null);
  const [routeNonce, setRouteNonce] = useState(1);

  const [lookupStatus, setLookupStatus] = useState<{ loading: boolean; error: string | null }>({
    loading: false,
    error: null,
  });
  const [routeStatus, setRouteStatus] = useState<{
    loading: boolean;
    error: string | null;
    summary: RouteSummaryState | null;
  }>({ loading: false, error: null, summary: null });

  const [resolveBatchToken, setResolveBatchToken] = useState(0);
  const [loadAllRequested, setLoadAllRequested] = useState(false);

  // Sync focusedSlug when user switches between dedicated deity/temple pages
  useEffect(() => {
    if (!focusedSlug) return;
    setDestinationSlug(focusedSlug);
    setSelectedSlug(focusedSlug);
    setActiveRoute(null);
    setRouteStatus({ loading: false, error: null, summary: null });
    setGpsError(null);
    // Keep same-origin temple from matching destination
    setOriginTempleSlug((prev) => (prev === focusedSlug ? '' : prev));
  }, [focusedSlug]);

  const handlePlacesResolved = useCallback((updates: ResolvedTemplePlace[]) => {
    setResolvedMap((prev) => {
      const next = { ...prev };
      for (const p of updates) {
        next[p.slug] = p;
      }
      return next;
    });
  }, []);

  const handleQuotaHit = useCallback(() => {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }, []);

  const groupCounts = useMemo(() => {
    const counts: Record<TempleMapGroup, number> = {
      featured: 0,
      kannur: 0,
      major: 0,
      local: 0,
    };
    for (const e of entries) counts[e.group] += 1;
    return counts;
  }, [entries]);

  const visibleEntries = useMemo(() => {
    if (isSingleFocusMode && focusedSlug) {
      const focused = entries.find((e) => e.slug === focusedSlug);
      if (originMode === 'temple' && originTempleSlug && originTempleSlug !== focusedSlug) {
        const orig = entries.find((e) => e.slug === originTempleSlug);
        return [focused, orig].filter((x): x is KeralaTempleMapEntry => Boolean(x));
      }
      return focused ? [focused] : entries.slice(0, 1);
    }
    if (groupFilter === 'all') return entries;
    return entries.filter((e) => e.group === groupFilter);
  }, [entries, groupFilter, isSingleFocusMode, focusedSlug, originMode, originTempleSlug]);

  const unresolvedVisibleCount = useMemo(
    () => visibleEntries.filter((e) => !resolvedMap[e.slug]).length,
    [visibleEntries, resolvedMap],
  );

  // Auto-resolve small groups & focused temple immediately; for 'all' (28), wait for explicit click to protect quota
  const allowAutoResolve = isSingleFocusMode || groupFilter !== 'all' || loadAllRequested;

  const destinationEntry = useMemo(
    () =>
      entries.find((e) => e.slug === destinationSlug) ??
      KERALA_TEMPLE_MAP_ENTRIES.find((e) => e.slug === destinationSlug) ??
      entries[0],
    [entries, destinationSlug],
  );

  const computeOriginEndpoint = useCallback((): {
    endpoint: string | RouteLatLngLiteral | null;
    label: string;
  } => {
    if (originMode === 'gps') {
      return gpsCoords
        ? { endpoint: gpsCoords, label: 'My Current Location' }
        : { endpoint: null, label: '' };
    }
    if (originMode === 'custom') {
      const trimmed = customOriginText.trim();
      return trimmed ? { endpoint: trimmed, label: trimmed } : { endpoint: null, label: '' };
    }
    if (originMode === 'temple' && originTempleSlug) {
      const entry = KERALA_TEMPLE_MAP_ENTRIES.find((e) => e.slug === originTempleSlug);
      const cached = resolvedMap[originTempleSlug] ?? getCachedTemplePlace(originTempleSlug);
      if (cached) {
        return {
          endpoint: { lat: cached.lat, lng: cached.lng },
          label: entry?.shortLabel ?? cached.displayName,
        };
      }
      if (entry) {
        return { endpoint: entry.placeSearchQuery, label: entry.shortLabel };
      }
    }
    const hub = QUICK_START_ORIGINS.find((h) => h.id === originHubId) ?? QUICK_START_ORIGINS[0];
    return { endpoint: hub.query, label: hub.label };
  }, [originMode, gpsCoords, customOriginText, originTempleSlug, resolvedMap, originHubId]);

  const computeDestinationEndpoint = useCallback((): {
    endpoint: string | RouteLatLngLiteral;
    label: string;
  } => {
    const resolved = resolvedMap[destinationEntry.slug] ?? getCachedTemplePlace(destinationEntry.slug);
    if (resolved) {
      return {
        endpoint: { lat: resolved.lat, lng: resolved.lng },
        label: destinationEntry.shortLabel,
      };
    }
    return {
      endpoint: destinationEntry.placeSearchQuery,
      label: destinationEntry.shortLabel,
    };
  }, [destinationEntry, resolvedMap]);

  const handleComputeRoute = useCallback(
    (overrideDestEntry?: KeralaTempleMapEntry, overrideDestPlace?: ResolvedTemplePlace) => {
      const originInfo = computeOriginEndpoint();
      if (!originInfo.endpoint) {
        setRouteStatus({
          loading: false,
          error:
            originMode === 'gps'
              ? 'Click "Locate Me" first or select a starting town.'
              : originMode === 'temple'
                ? 'Choose a starting temple from the list.'
                : 'Enter a starting town, station, or address.',
          summary: null,
        });
        return;
      }

      const destInfo =
        overrideDestEntry && overrideDestPlace
          ? {
              endpoint: { lat: overrideDestPlace.lat, lng: overrideDestPlace.lng },
              label: overrideDestEntry.shortLabel,
            }
          : computeDestinationEndpoint();

      if (
        serializeRouteEndpoint(originInfo.endpoint) ===
        serializeRouteEndpoint(destInfo.endpoint)
      ) {
        setRouteStatus({
          loading: false,
          error: 'Origin and destination are the same shrine. Please select a different starting point.',
          summary: null,
        });
        return;
      }

      const nextNonce = routeNonce + 1;
      setRouteNonce(nextNonce);
      setActiveRoute({
        origin: originInfo.endpoint,
        originLabel: originInfo.label,
        destination: destInfo.endpoint,
        destinationLabel: destInfo.label,
        travelMode,
        nonce: nextNonce,
      });
    },
    [computeOriginEndpoint, computeDestinationEndpoint, originMode, routeNonce, travelMode],
  );

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      setGpsError('Geolocation is not supported in this browser. Pick a starting city instead.');
      return;
    }
    setGpsLoading(true);
    setGpsError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGpsCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setOriginMode('gps');
        setGpsLoading(false);
      },
      () => {
        setGpsError('Location permission denied or unavailable. Select a Kerala city or type an address.');
        setGpsLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  const handleSetDestinationFromPin = useCallback(
    (entry: KeralaTempleMapEntry, place: ResolvedTemplePlace) => {
      setDestinationSlug(entry.slug);
      setSelectedSlug(entry.slug);
      handleComputeRoute(entry, place);
    },
    [handleComputeRoute],
  );

  const handleSetOriginFromPin = useCallback(
    (entry: KeralaTempleMapEntry) => {
      setOriginMode('temple');
      setOriginTempleSlug(entry.slug);
      setSelectedSlug(entry.slug);
      setRouteStatus((prev) => ({ ...prev, error: null }));
    },
    [],
  );

  const clearRoute = () => {
    setActiveRoute(null);
    setRouteStatus({ loading: false, error: null, summary: null });
  };

  const externalDirectionsUrl = useMemo(() => {
    const originInfo = computeOriginEndpoint();
    const destInfo = computeDestinationEndpoint();
    return buildGoogleMapsDirectionsUrl({
      origin: originInfo.endpoint,
      destination: destInfo.endpoint,
      travelMode,
    });
  }, [computeOriginEndpoint, computeDestinationEndpoint, travelMode]);

  const effectiveTitle =
    title ??
    (isSingleFocusMode
      ? `${destinationEntry.shortLabel} — Location & Route Guide`
      : `Interactive Kerala Sacred Map & Route Guidance (All ${KERALA_TEMPLE_MAP_ENTRIES.length} Pages)`);

  const effectiveSubtitle =
    subtitle ??
    (isSingleFocusMode
      ? `Plan driving, walking, or transit directions to ${destinationEntry.name} or link pilgrimage routes across all ${KERALA_TEMPLE_MAP_ENTRIES.length} Kerala temples.`
      : `Explore interactive pins resolved live via Google Maps and calculate turn-by-turn routes between cities, your location, or any of the ${KERALA_TEMPLE_MAP_ENTRIES.length} sacred pages.`);

  const resolvedCountInAll = useMemo(
    () => entries.filter((e) => Boolean(resolvedMap[e.slug])).length,
    [entries, resolvedMap],
  );

  return (
    <section
      id={sectionId}
      aria-label={effectiveTitle}
      className={
        compact
          ? 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6'
          : 'w-full'
      }
    >
      <div className="rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0E1525] overflow-hidden shadow-[0_14px_38px_-20px_rgba(28,25,23,0.18)]">
        {/* Header Bar */}
        <div className="px-5 sm:px-6 py-5 border-b border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/95 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <p className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#7C2D12] dark:text-[#FCD34D] inline-flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              {isSingleFocusMode
                ? 'Live Google Maps · Single Shrine & Pilgrimage Routing'
                : `Live Google Maps · ${resolvedCountInAll}/${entries.length} Pins Located`}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-tight">
              {effectiveTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#ABA397] max-w-2xl leading-relaxed">
              {effectiveSubtitle}
            </p>
          </div>

          <a
            href={externalDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF] dark:bg-[#18223A] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#1E3A5F] dark:hover:border-[#93C5FD]/70 transition-colors whitespace-nowrap shrink-0"
          >
            Open in Google Maps App
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Category Filter Tabs (shown when browsing multiple temples) */}
        {!isSingleFocusMode && entries.length > 2 && (
          <div className="px-5 sm:px-6 py-3 border-b border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/70 dark:bg-[#101729]/85 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Temple groups on map">
              {(['featured', 'kannur', 'major', 'local', 'all'] as const).map((group) => {
                const isActive = groupFilter === group;
                const label =
                  group === 'all'
                    ? `All (${entries.length})`
                    : `${TEMPLE_MAP_GROUP_META[group].shortLabel} (${groupCounts[group]})`;
                return (
                  <button
                    key={group}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setGroupFilter(group)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-[#1E3A5F] dark:bg-[#253D6E] text-[#FBF9F5] shadow-sm'
                        : 'border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/80 dark:bg-[#131B2E] text-[#44403C] dark:text-[#D6CEC2] hover:bg-[#EAE1D2] dark:hover:bg-[#1E2A45]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {groupFilter === 'all' && unresolvedVisibleCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  setLoadAllRequested(true);
                  setResolveBatchToken((n) => n + 1);
                }}
                disabled={lookupStatus.loading}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#9B1C1C] text-[#FBF9F5] text-xs font-medium hover:bg-[#7C1414] disabled:opacity-60 transition-colors whitespace-nowrap"
              >
                {lookupStatus.loading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <MapPin className="w-3.5 h-3.5" />
                )}
                Locate All Remaining ({unresolvedVisibleCount})
              </button>
            )}
          </div>
        )}

        {/* Route Guidance Controls Bar */}
        <div className="px-5 sm:px-6 py-4 border-b border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/45 dark:bg-[#11192B]/80 space-y-3">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-end">
            {/* Origin Selector */}
            <div className="lg:col-span-5 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#57534E] dark:text-[#ABA397]">
                  Starting From
                </label>
                <div className="flex items-center gap-1">
                  {([
                    { id: 'hub', label: 'City Hub' },
                    { id: 'temple', label: 'Temple' },
                    { id: 'custom', label: 'Address' },
                  ] as const).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setOriginMode(m.id)}
                      className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors ${
                        originMode === m.id
                          ? 'bg-[#1C1917] dark:bg-[#F59E0B] text-[#FBF9F5] dark:text-[#0C111E]'
                          : 'text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#F5EDE0]'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={handleUseMyLocation}
                    disabled={gpsLoading}
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium transition-colors ${
                      originMode === 'gps'
                        ? 'bg-[#14532D] text-[#FBF9F5]'
                        : 'text-[#14532D] dark:text-[#86EFAC] hover:underline'
                    }`}
                  >
                    {gpsLoading ? (
                      <Loader2 className="w-3 h-3 animate-spin" />
                    ) : (
                      <LocateFixed className="w-3 h-3" />
                    )}
                    My Location
                  </button>
                </div>
              </div>

              {originMode === 'hub' && (
                <select
                  aria-label="Choose starting city hub"
                  value={originHubId}
                  onChange={(e) => setOriginHubId(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF] dark:bg-[#131B2E] text-sm text-[#1C1917] dark:text-[#F5EDE0] focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]/40"
                >
                  {QUICK_START_ORIGINS.map((hub) => (
                    <option key={hub.id} value={hub.id}>
                      {hub.label}
                    </option>
                  ))}
                </select>
              )}

              {originMode === 'temple' && (
                <select
                  aria-label="Choose starting temple"
                  value={originTempleSlug}
                  onChange={(e) => setOriginTempleSlug(e.target.value as AnyDeityRouteSlug | '')}
                  className="w-full h-10 px-3 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF] dark:bg-[#131B2E] text-sm text-[#1C1917] dark:text-[#F5EDE0] focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]/40"
                >
                  <option value="">Select any of the {KERALA_TEMPLE_MAP_ENTRIES.length} Kerala temples…</option>
                  {KERALA_TEMPLE_MAP_ENTRIES.filter((t) => t.slug !== destinationSlug).map((t) => (
                    <option key={t.slug} value={t.slug}>
                      {t.shortLabel} ({t.region})
                    </option>
                  ))}
                </select>
              )}

              {originMode === 'custom' && (
                <input
                  type="text"
                  value={customOriginText}
                  onChange={(e) => setCustomOriginText(e.target.value)}
                  placeholder="Enter town, railway station, airport, or address…"
                  className="w-full h-10 px-3 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF] dark:bg-[#131B2E] text-sm text-[#1C1917] dark:text-[#F5EDE0] placeholder:text-[#A8A29E] focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]/40"
                />
              )}

              {originMode === 'gps' && (
                <div className="h-10 px-3 rounded-lg border border-[#14532D]/40 bg-[#ECFDF5] dark:bg-[#0C261B] text-xs font-medium text-[#14532D] dark:text-[#86EFAC] flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <LocateFixed className="w-3.5 h-3.5 shrink-0" />
                    {gpsCoords ? 'Using your current device location' : 'Waiting for device location…'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setOriginMode('hub')}
                    className="text-[11px] underline shrink-0"
                  >
                    Switch
                  </button>
                </div>
              )}

              {gpsError && (
                <p className="text-[11px] text-[#9B1C1C] dark:text-[#FCA5A5]">{gpsError}</p>
              )}
            </div>

            {/* Destination Selector */}
            <div className="lg:col-span-4 space-y-1.5">
              <label
                htmlFor={sectionId ? `${sectionId}-dest` : 'kerala-map-dest'}
                className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#57534E] dark:text-[#ABA397] block"
              >
                Destination Shrine
              </label>
              <select
                id={sectionId ? `${sectionId}-dest` : 'kerala-map-dest'}
                value={destinationSlug}
                onChange={(e) => {
                  const nextSlug = e.target.value as AnyDeityRouteSlug;
                  setDestinationSlug(nextSlug);
                  setSelectedSlug(nextSlug);
                }}
                className="w-full h-10 px-3 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF] dark:bg-[#131B2E] text-sm text-[#1C1917] dark:text-[#F5EDE0] focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]/40"
              >
                {(['featured', 'kannur', 'major', 'local'] as const).map((grp) => (
                  <optgroup key={grp} label={TEMPLE_MAP_GROUP_META[grp].label}>
                    {KERALA_TEMPLE_MAP_ENTRIES.filter((t) => t.group === grp).map((t) => (
                      <option key={t.slug} value={t.slug}>
                        {t.shortLabel} — {t.region}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            {/* Mode + Show Route Action */}
            <div className="lg:col-span-3 flex flex-wrap sm:flex-nowrap items-center gap-2">
              <div className="inline-flex rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF] dark:bg-[#131B2E] p-0.5 shrink-0">
                {([
                  { id: 'DRIVING', icon: Car, label: 'Drive' },
                  { id: 'WALKING', icon: Footprints, label: 'Walk' },
                  { id: 'TRANSIT', icon: Bus, label: 'Transit' },
                ] as const).map((m) => {
                  const Icon = m.icon;
                  const active = travelMode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      title={m.label}
                      aria-label={m.label}
                      onClick={() => setTravelMode(m.id)}
                      className={`h-9 w-9 rounded-md inline-flex items-center justify-center transition-colors ${
                        active
                          ? 'bg-[#1E3A5F] dark:bg-[#F59E0B] text-[#FBF9F5] dark:text-[#0C111E]'
                          : 'text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#F5EDE0]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => handleComputeRoute()}
                disabled={!MAPS_API_KEY || routeStatus.loading}
                style={{ backgroundColor: accentColor }}
                className="flex-1 h-10 px-3.5 rounded-lg text-[#FBF9F5] text-xs font-semibold inline-flex items-center justify-center gap-1.5 shadow-sm hover:opacity-95 disabled:opacity-60 transition-opacity whitespace-nowrap"
              >
                {routeStatus.loading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Route className="w-3.5 h-3.5" />
                )}
                Show Route
              </button>

              {activeRoute && (
                <button
                  type="button"
                  onClick={clearRoute}
                  aria-label="Clear active route"
                  title="Clear route"
                  className="h-10 w-10 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF] dark:bg-[#131B2E] text-[#57534E] dark:text-[#ABA397] hover:text-[#9B1C1C] dark:hover:text-[#FCA5A5] inline-flex items-center justify-center shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Live Route Summary Strip */}
          {routeStatus.summary && (
            <div className="rounded-xl border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF] dark:bg-[#141D33] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm">
                <span className="font-semibold text-[#1C1917] dark:text-[#F5EDE0] inline-flex items-center gap-1.5">
                  <Navigation className="w-4 h-4 text-[#B45309] dark:text-[#FCD34D]" />
                  {routeStatus.summary.originLabel} → {routeStatus.summary.destinationLabel}
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-[#F4EFE6] dark:bg-[#1D2842] text-xs font-semibold text-[#1E3A5F] dark:text-[#93C5FD] tabular-nums">
                  {formatRouteDistance(routeStatus.summary.distanceMeters)}
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-[#FEF3C7] dark:bg-[#3A2A12] text-xs font-semibold text-[#92400E] dark:text-[#FDE68A] tabular-nums">
                  {formatRouteDuration(routeStatus.summary.durationMillis)}
                </span>
                <span className="text-xs uppercase tracking-[0.1em] text-[#78716C] dark:text-[#ABA397]">
                  {routeStatus.summary.travelMode}
                </span>
              </div>

              <a
                href={externalDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-[#1E3A5F] dark:text-[#93C5FD] inline-flex items-center gap-1 hover:underline whitespace-nowrap"
              >
                Turn-by-Turn Directions
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}

          {routeStatus.error && (
            <div className="rounded-lg border border-amber-300 dark:border-amber-700/60 bg-amber-50 dark:bg-amber-950/40 px-3.5 py-2.5 text-xs text-amber-950 dark:text-amber-200 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 shrink-0 text-amber-700 dark:text-amber-400" />
                {routeStatus.error}
              </span>
              <a
                href={externalDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline whitespace-nowrap shrink-0"
              >
                Open Maps
              </a>
            </div>
          )}
        </div>

        {/* Map Canvas + Side Temple List */}
        {!MAPS_API_KEY ? (
          <div className="p-8 text-center space-y-4 bg-[#FBF9F5] dark:bg-[#0C111E]">
            <AlertCircle className="w-6 h-6 text-[#9B1C1C] dark:text-[#F87171] mx-auto" aria-hidden="true" />
            <div className="space-y-1">
              <p className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                Interactive Map Key Not Configured
              </p>
              <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#ABA397] max-w-lg mx-auto">
                Add <code className="px-1 py-0.5 rounded bg-[#EFE7DA] dark:bg-[#1E2A45] text-[#1C1917] dark:text-[#F5EDE0]">VITE_GOOGLE_MAPS_API_KEY</code> to display live pins and in-app polylines. Direct Google Maps route links work right away:
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-2 max-w-3xl mx-auto">
              {visibleEntries.slice(0, 8).map((entry) => (
                <a
                  key={entry.slug}
                  href={buildGoogleMapsDirectionsUrl({
                    destination: entry.placeSearchQuery,
                    travelMode,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6] dark:bg-[#131B2E] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#1E3A5F]"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#9B1C1C] dark:text-[#FCD34D]" />
                  {entry.shortLabel}
                  <ExternalLink className="w-3 h-3" />
                </a>
              ))}
            </div>
          </div>
        ) : (
          <div className={isSingleFocusMode ? 'grid grid-cols-1 lg:grid-cols-12' : 'grid grid-cols-1 lg:grid-cols-12'}>
            {/* Explicit-height Map Container (CF2) */}
            <div
              className={`${
                isSingleFocusMode ? 'lg:col-span-8 h-[360px] sm:h-[420px]' : 'lg:col-span-8 h-[420px] sm:h-[500px]'
              } relative w-full bg-[#E9E2D4] dark:bg-[#131B2E]`}
            >
              <APIProvider
                apiKey={MAPS_API_KEY}
                language="en"
                region="IN"
                libraries={['places', 'marker', 'routes']}
              >
                <GoogleMap
                  mapId="DEMO_MAP_ID"
                  defaultCenter={KERALA_DEFAULT_CENTER}
                  defaultZoom={KERALA_DEFAULT_ZOOM}
                  gestureHandling="greedy"
                  mapTypeControl={false}
                  streetViewControl={false}
                  fullscreenControl={true}
                  internalUsageAttributionIds={[ATTRIBUTION_ID]}
                  className="w-full h-full"
                >
                  <InnerMapScene
                    visibleEntries={visibleEntries}
                    resolvedMap={resolvedMap}
                    onPlacesResolved={handlePlacesResolved}
                    selectedSlug={selectedSlug}
                    destinationSlug={destinationSlug}
                    originSlug={originMode === 'temple' && originTempleSlug ? originTempleSlug : null}
                    activeRoute={activeRoute}
                    routeLineColor={accentColor === '#1C1917' ? '#1E3A5F' : accentColor}
                    resolveBatchToken={resolveBatchToken}
                    allowAutoResolve={allowAutoResolve}
                    onSelectSlug={setSelectedSlug}
                    onSetDestinationFromPin={handleSetDestinationFromPin}
                    onSetOriginFromPin={handleSetOriginFromPin}
                    onOpenPage={onOpenPage}
                    onLookupStatusChange={setLookupStatus}
                    onRouteStatusChange={setRouteStatus}
                    onQuotaHit={handleQuotaHit}
                  />
                </GoogleMap>
              </APIProvider>

              {lookupStatus.loading && (
                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FBF9F5]/95 dark:bg-[#0C111E]/95 border border-[#D6CEBE] dark:border-[#344263] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] shadow-sm pointer-events-none">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#B45309] dark:text-[#FCD34D]" />
                  Resolving temple locations…
                </div>
              )}

              {lookupStatus.error && (
                <div className="absolute inset-x-3 bottom-3 rounded-xl border border-amber-300 bg-amber-50/95 px-3.5 py-2 text-xs text-amber-950 shadow-sm flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 shrink-0 text-amber-700" />
                    {lookupStatus.error}
                  </span>
                  <button
                    type="button"
                    onClick={() => setResolveBatchToken((n) => n + 1)}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded border border-amber-400 bg-white font-semibold hover:bg-amber-100 shrink-0"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Retry
                  </button>
                </div>
              )}
            </div>

            {/* Sidebar Temple Directory / Details */}
            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/80 dark:bg-[#101729]/90 flex flex-col max-h-[420px] sm:max-h-[500px]">
              <div className="px-4 py-3 border-b border-[#E5DDD0] dark:border-[#26324E] flex items-center justify-between gap-2 shrink-0">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] dark:text-[#ABA397]">
                  {isSingleFocusMode
                    ? 'Active Shrine & Pilgrimage Links'
                    : `${visibleEntries.length} ${groupFilter === 'all' ? 'Kerala Shrines' : TEMPLE_MAP_GROUP_META[groupFilter].shortLabel}`}
                </p>
                {!isSingleFocusMode && (
                  <span className="text-[11px] text-[#78716C] dark:text-[#9AA3B5] tabular-nums">
                    {visibleEntries.filter((e) => Boolean(resolvedMap[e.slug])).length}/{visibleEntries.length} pinned
                  </span>
                )}
              </div>

              <div className="overflow-y-auto divide-y divide-[#EFE7DA] dark:divide-[#1E2A45] flex-1">
                {visibleEntries.map((entry) => {
                  const place = resolvedMap[entry.slug];
                  const isSelected = selectedSlug === entry.slug;
                  const isDest = destinationSlug === entry.slug;

                  return (
                    <div
                      key={entry.slug}
                      onClick={() => {
                        setSelectedSlug(entry.slug);
                        if (!isSingleFocusMode) {
                          setDestinationSlug(entry.slug);
                        }
                      }}
                      className={`p-3.5 cursor-pointer transition-colors space-y-1.5 ${
                        isSelected
                          ? 'bg-[#F4EFE6] dark:bg-[#1B2742]'
                          : 'hover:bg-[#FAF6EE] dark:hover:bg-[#151F36]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span
                              className="w-2.5 h-2.5 rounded-full shrink-0"
                              style={{ backgroundColor: isDest ? '#B45309' : entry.accentColor }}
                              aria-hidden="true"
                            />
                            <p className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F5EDE0] truncate">
                              {entry.shortLabel}
                            </p>
                          </div>
                          <p className="text-[11px] text-[#78716C] dark:text-[#ABA397] pl-4">
                            {entry.region}
                          </p>
                        </div>
                        {place ? (
                          <span className="px-1.5 py-0.5 rounded bg-[#ECFDF5] dark:bg-[#0E291D] text-[#14532D] dark:text-[#86EFAC] text-[10px] font-semibold shrink-0">
                            Pinned
                          </span>
                        ) : (
                          <span className="px-1.5 py-0.5 rounded bg-[#F4EFE6] dark:bg-[#1D2842] text-[#78716C] dark:text-[#ABA397] text-[10px] shrink-0">
                            Pending
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-[#57534E] dark:text-[#C5BFAF] pl-4 leading-relaxed line-clamp-2">
                        {place?.formattedAddress || entry.addressHint}
                      </p>

                      <div className="pl-4 pt-1 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setDestinationSlug(entry.slug);
                            setSelectedSlug(entry.slug);
                            handleComputeRoute(entry, place);
                          }}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#9B1C1C] dark:text-[#FCA5A5] hover:underline"
                        >
                          <Navigation className="w-3 h-3" />
                          Route Here
                        </button>
                        {onOpenPage && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenPage(entry.slug);
                            }}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1E3A5F] dark:text-[#93C5FD] hover:underline"
                          >
                            Open Page
                            <ExternalLink className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}

                {isSingleFocusMode && (
                  <div className="p-4 space-y-2.5 bg-[#FBF9F5]/80 dark:bg-[#0D1322]">
                    <p className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#57534E] dark:text-[#ABA397]">
                      Quick Pilgrimage Hops
                    </p>
                    <p className="text-xs text-[#57534E] dark:text-[#ABA397] leading-relaxed">
                      Pick another temple to view the live distance &amp; route from there to{' '}
                      <strong className="text-[#1C1917] dark:text-[#F5EDE0]">{destinationEntry.shortLabel}</strong>.
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {KERALA_TEMPLE_MAP_ENTRIES.filter(
                        (e) =>
                          e.slug !== destinationSlug &&
                          (e.group === 'featured' || e.group === destinationEntry.group),
                      )
                        .slice(0, 6)
                        .map((hop) => (
                          <button
                            key={hop.slug}
                            type="button"
                            onClick={() => {
                              setOriginMode('temple');
                              setOriginTempleSlug(hop.slug);
                              const cachedHop = resolvedMap[hop.slug] ?? getCachedTemplePlace(hop.slug);
                              const destPlace = resolvedMap[destinationSlug] ?? getCachedTemplePlace(destinationSlug);
                              const nextNonce = routeNonce + 1;
                              setRouteNonce(nextNonce);
                              setActiveRoute({
                                origin: cachedHop
                                  ? { lat: cachedHop.lat, lng: cachedHop.lng }
                                  : hop.placeSearchQuery,
                                originLabel: hop.shortLabel,
                                destination: destPlace
                                  ? { lat: destPlace.lat, lng: destPlace.lng }
                                  : destinationEntry.placeSearchQuery,
                                destinationLabel: destinationEntry.shortLabel,
                                travelMode,
                                nonce: nextNonce,
                              });
                            }}
                            className="px-2.5 py-1 rounded-md border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF] dark:bg-[#131B2E] text-[11px] font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#1E3A5F] dark:hover:border-[#93C5FD]/60 transition-colors"
                          >
                            From {hop.shortLabel}
                          </button>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
