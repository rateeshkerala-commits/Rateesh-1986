import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildGoogleMapsDirectionsUrl,
  formatRouteDistance,
  formatRouteDuration,
  isMapsQuotaError,
  serializeRouteEndpoint,
} from './templeMapHelpers';

test('serializeRouteEndpoint handles strings, coordinates, and empty values', () => {
  assert.equal(serializeRouteEndpoint('  Kannur Railway Station, Kerala  '), 'Kannur Railway Station, Kerala');
  assert.equal(serializeRouteEndpoint({ lat: 11.8744771, lng: 75.3703662 }), '11.874477,75.370366');
  assert.equal(serializeRouteEndpoint(null), '');
  assert.equal(serializeRouteEndpoint(undefined), '');
  assert.equal(serializeRouteEndpoint({ lat: Number.NaN, lng: 75.3 }), '');
});

test('formatRouteDistance formats meters and kilometers cleanly', () => {
  assert.equal(formatRouteDistance(0), '0 km');
  assert.equal(formatRouteDistance(420), '420 m');
  assert.equal(formatRouteDistance(12450), '12.4 km');
  assert.equal(formatRouteDistance(148200), '148 km');
});

test('formatRouteDuration formats minutes and hours cleanly', () => {
  assert.equal(formatRouteDuration(0), '—');
  assert.equal(formatRouteDuration(35 * 60000), '35 min');
  assert.equal(formatRouteDuration(60 * 60000), '1 hr');
  assert.equal(formatRouteDuration(135 * 60000), '2 hr 15 min');
});

test('buildGoogleMapsDirectionsUrl constructs safe HTTPS Google Maps deep links', () => {
  const url = buildGoogleMapsDirectionsUrl({
    origin: 'Kannur Railway Station, Kerala',
    destination: 'Parassinikkadavu Sree Muthappan Temple Kannur Kerala',
    travelMode: 'DRIVING',
  });
  const parsed = new URL(url);
  assert.equal(parsed.origin, 'https://www.google.com');
  assert.equal(parsed.pathname, '/maps/dir/');
  assert.equal(parsed.searchParams.get('api'), '1');
  assert.equal(parsed.searchParams.get('origin'), 'Kannur Railway Station, Kerala');
  assert.equal(parsed.searchParams.get('destination'), 'Parassinikkadavu Sree Muthappan Temple Kannur Kerala');
  assert.equal(parsed.searchParams.get('travelmode'), 'driving');
});

test('isMapsQuotaError detects quota and rate-limit error messages only', () => {
  assert.equal(isMapsQuotaError(new Error('RESOURCE_EXHAUSTED: Quota exceeded')), true);
  assert.equal(isMapsQuotaError(new Error('OVER_QUERY_LIMIT')), true);
  assert.equal(isMapsQuotaError('HTTP 429 Too Many Requests'), true);
  assert.equal(isMapsQuotaError(new Error('No route found')), false);
});
