export type RouteTravelMode = 'DRIVING' | 'WALKING' | 'TRANSIT';

export interface RouteLatLngLiteral {
  lat: number;
  lng: number;
}

export function serializeRouteEndpoint(
  value: string | RouteLatLngLiteral | null | undefined,
): string {
  if (!value) return '';
  if (typeof value === 'string') return value.trim();
  if (Number.isFinite(value.lat) && Number.isFinite(value.lng)) {
    return `${value.lat.toFixed(6)},${value.lng.toFixed(6)}`;
  }
  return '';
}

export function formatRouteDistance(distanceMeters: number): string {
  if (!Number.isFinite(distanceMeters) || distanceMeters <= 0) return '0 km';
  if (distanceMeters < 1000) return `${Math.round(distanceMeters)} m`;
  const km = distanceMeters / 1000;
  return km >= 100 ? `${Math.round(km)} km` : `${km.toFixed(1)} km`;
}

export function formatRouteDuration(durationMillis: number): string {
  if (!Number.isFinite(durationMillis) || durationMillis <= 0) return '—';
  const totalMinutes = Math.max(1, Math.round(durationMillis / 60000));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours === 0) return `${minutes} min`;
  if (minutes === 0) return `${hours} hr`;
  return `${hours} hr ${minutes} min`;
}

export function buildGoogleMapsDirectionsUrl(options: {
  origin?: string | RouteLatLngLiteral | null;
  destination: string | RouteLatLngLiteral;
  travelMode?: RouteTravelMode;
}): string {
  const params = new URLSearchParams();
  params.set('api', '1');
  const originStr = serializeRouteEndpoint(options.origin);
  if (originStr) params.set('origin', originStr);
  const destStr = serializeRouteEndpoint(options.destination);
  if (destStr) params.set('destination', destStr);
  if (options.travelMode) {
    params.set('travelmode', options.travelMode.toLowerCase());
  }
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

export function isMapsQuotaError(err: unknown): boolean {
  const raw = err instanceof Error ? err.message : String(err);
  const upper = raw.toUpperCase();
  return (
    upper.includes('RESOURCE_EXHAUSTED') ||
    upper.includes('OVER_QUERY_LIMIT') ||
    upper.includes('QUOTA') ||
    upper.includes('429')
  );
}
