import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildMultiStopGoogleMapsUrl,
  CURATED_CIRCUITS,
  formatItineraryShareText,
  moveItineraryStop,
} from './itineraryHelpers';

test('moveItineraryStop reorders immutably and guards out-of-range indices', () => {
  const input = ['a', 'b', 'c', 'd'];
  assert.deepEqual(moveItineraryStop(input, 0, 2), ['b', 'c', 'a', 'd']);
  assert.deepEqual(moveItineraryStop(input, 3, 1), ['a', 'd', 'b', 'c']);
  assert.deepEqual(moveItineraryStop(input, -1, 2), input);
  assert.deepEqual(moveItineraryStop(input, 1, 10), input);
  assert.deepEqual(input, ['a', 'b', 'c', 'd']);
});

test('buildMultiStopGoogleMapsUrl encodes origin, waypoints, destination, and mode safely', () => {
  const url = buildMultiStopGoogleMapsUrl({
    origin: 'Kannur Railway Station, Kerala, India',
    travelMode: 'DRIVING',
    stops: [
      { placeSearchQuery: 'Parassinikkadavu Temple Kannur' },
      { placeSearchQuery: 'Madayikavu Bhagavathi Temple' },
      { placeSearchQuery: 'Payyanur Subrahmanya Temple' },
    ],
  });
  assert.ok(url.startsWith('https://www.google.com/maps/dir/?'));
  const parsed = new URL(url);
  assert.equal(parsed.searchParams.get('api'), '1');
  assert.equal(parsed.searchParams.get('origin'), 'Kannur Railway Station, Kerala, India');
  assert.equal(parsed.searchParams.get('destination'), 'Payyanur Subrahmanya Temple');
  assert.equal(
    parsed.searchParams.get('waypoints'),
    'Parassinikkadavu Temple Kannur|Madayikavu Bhagavathi Temple'
  );
  assert.equal(parsed.searchParams.get('travelmode'), 'driving');
});

test('buildMultiStopGoogleMapsUrl handles single-stop and empty lists without broken links', () => {
  const emptyUrl = buildMultiStopGoogleMapsUrl({ stops: [] });
  assert.ok(emptyUrl.startsWith('https://www.google.com/maps/search/?'));
  const oneUrl = buildMultiStopGoogleMapsUrl({
    stops: [{ placeSearchQuery: 'Guruvayur Temple Kerala' }],
  });
  const parsed = new URL(oneUrl);
  assert.equal(parsed.searchParams.get('destination'), 'Guruvayur Temple Kerala');
  assert.equal(parsed.searchParams.get('waypoints'), null);
});

test('formatItineraryShareText lists numbered stops and route link cleanly', () => {
  const txt = formatItineraryShareText({
    title: 'Kannur Morning Darshan',
    origin: 'Kannur',
    stops: [
      { shortLabel: 'Parassini Muthappan', region: 'Kannur', addressHint: 'Parassinikadavu' },
      { shortLabel: 'Madayikavu Bhagavathi', region: 'Madayi', addressHint: 'Pazhayangadi' },
    ],
    mapsUrl: 'https://www.google.com/maps/dir/?api=1',
  });
  assert.ok(txt.includes('Kannur Morning Darshan'));
  assert.ok(txt.includes('Start: Kannur'));
  assert.ok(txt.includes('1. Parassini Muthappan (Kannur)'));
  assert.ok(txt.includes('2. Madayikavu Bhagavathi (Madayi)'));
  assert.ok(txt.includes('Route: https://www.google.com/maps/dir/?api=1'));
});

test('CURATED_CIRCUITS each have at least 3 distinct temple slugs', () => {
  assert.ok(CURATED_CIRCUITS.length >= 3);
  for (const circuit of CURATED_CIRCUITS) {
    assert.ok(circuit.slugs.length >= 3);
    assert.equal(new Set(circuit.slugs).size, circuit.slugs.length);
  }
});
