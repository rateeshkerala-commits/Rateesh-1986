import type { AnyDeityRouteSlug } from '../components/DeityPortalView';
import type { KeralaTempleMapEntry } from '../data/keralaTempleMapData';
import type { RouteTravelMode } from './templeMapHelpers';

export interface CuratedPilgrimageCircuit {
  id: string;
  title: string;
  subtitle: string;
  originQuery: string;
  slugs: AnyDeityRouteSlug[];
}

export const CURATED_CIRCUITS: ReadonlyArray<CuratedPilgrimageCircuit> = [
  {
    id: 'kannur-shakti-trail',
    title: 'Kannur Sacred Trail',
    subtitle: '4 iconic North Malabar shrines from Parassinikadavu to Payyanur',
    originQuery: 'Kannur Railway Station, Kerala, India',
    slugs: [
      'parashinni-muthappan',
      'madayikavu-bhagavathi',
      'cherukunnu-annapoorneshwari',
      'payyanur-subrahmanya',
    ],
  },
  {
    id: 'north-malabar-kavus',
    title: 'Theyyam & Kavu Circuit',
    subtitle: 'Muchilot Bhagavathi, Kolathunadu guardian seats & Ramanthali',
    originQuery: 'Payyanur, Kannur, Kerala, India',
    slugs: [
      'muchilot',
      'ramanthali-thiruvillamkunnu-shiva',
      'ramanthali-shankaranarayana',
      'taliparamba-krishna-shiva',
    ],
  },
  {
    id: 'pan-kerala-mahakshetrams',
    title: 'Pan-Kerala Maha Kshetrams',
    subtitle: 'Major pilgrimage belt spanning Thrissur, Sabarimala & Trivandrum',
    originQuery: 'Ernakulam Junction, Kochi, Kerala, India',
    slugs: ['ayyappa', 'vishnu', 'shiva', 'devi'],
  },
];

export function moveItineraryStop<T>(items: ReadonlyArray<T>, fromIndex: number, toIndex: number): T[] {
  if (
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= items.length ||
    toIndex >= items.length ||
    fromIndex === toIndex
  ) {
    return [...items];
  }
  const next = [...items];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  return next;
}

export function buildMultiStopGoogleMapsUrl(options: {
  stops: ReadonlyArray<Pick<KeralaTempleMapEntry, 'placeSearchQuery'>>;
  origin?: string;
  travelMode?: RouteTravelMode;
}): string {
  const cleanStops = options.stops.map((s) => s.placeSearchQuery.trim()).filter(Boolean);
  if (cleanStops.length === 0) {
    return 'https://www.google.com/maps/search/?api=1&query=Kerala+Temples';
  }
  const params = new URLSearchParams();
  params.set('api', '1');
  const originTrimmed = (options.origin ?? '').trim();

  if (originTrimmed) {
    params.set('origin', originTrimmed);
    params.set('destination', cleanStops[cleanStops.length - 1]);
    if (cleanStops.length > 1) {
      params.set('waypoints', cleanStops.slice(0, -1).join('|'));
    }
  } else if (cleanStops.length === 1) {
    params.set('destination', cleanStops[0]);
  } else {
    params.set('origin', cleanStops[0]);
    params.set('destination', cleanStops[cleanStops.length - 1]);
    if (cleanStops.length > 2) {
      params.set('waypoints', cleanStops.slice(1, -1).join('|'));
    }
  }

  if (options.travelMode) {
    params.set('travelmode', options.travelMode.toLowerCase());
  }
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

export function formatItineraryShareText(options: {
  title: string;
  origin?: string;
  stops: ReadonlyArray<Pick<KeralaTempleMapEntry, 'shortLabel' | 'region' | 'addressHint'>>;
  mapsUrl: string;
}): string {
  const lines: string[] = [];
  lines.push(options.title.trim() || 'Kerala Pilgrimage Itinerary');
  if (options.origin?.trim()) {
    lines.push(`Start: ${options.origin.trim()}`);
  }
  lines.push('');
  options.stops.forEach((stop, idx) => {
    lines.push(`${idx + 1}. ${stop.shortLabel} (${stop.region})`);
  });
  lines.push('');
  lines.push(`Route: ${options.mapsUrl}`);
  return lines.join('\n');
}
