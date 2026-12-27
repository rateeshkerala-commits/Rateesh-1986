import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildPilgrimTravelAdvice,
  computePilgrimMuhurthams,
  describeWmoWeather,
  selectKeyHourlySlots,
  TEMPLE_WEATHER_HUBS,
} from './templeWeatherLogic.ts';

test('describeWmoWeather maps clear, mist, rain, and thunderstorm codes accurately', () => {
  assert.equal(describeWmoWeather(0, true).icon, 'sun');
  assert.equal(describeWmoWeather(0, false).icon, 'moon');
  assert.equal(describeWmoWeather(45, true).severity, 'mild');
  assert.equal(describeWmoWeather(61, true).severity, 'rain');
  assert.equal(describeWmoWeather(95, true).severity, 'storm');
});

test('computePilgrimMuhurthams returns ordered dawn, midday, and evening auspicious windows for tomorrow', () => {
  const sabarimala = TEMPLE_WEATHER_HUBS[0];
  const base = new Date('2026-12-25T10:00:00Z');
  const today = computePilgrimMuhurthams(base, sabarimala, 0);
  const tomorrow = computePilgrimMuhurthams(base, sabarimala, 1);

  assert.equal(today.dateIso, '2026-12-25');
  assert.equal(tomorrow.dateIso, '2026-12-26');
  assert.ok(tomorrow.brahmaMuhurtham.startMinutes < tomorrow.brahmaMuhurtham.endMinutes);
  assert.ok(tomorrow.brahmaMuhurtham.endMinutes < tomorrow.abhijitMuhurtam.startMinutes);
  assert.ok(tomorrow.abhijitMuhurtam.endMinutes < tomorrow.sandhyaDeeparadhana.startMinutes);
  assert.equal(tomorrow.brahmaMuhurtham.status, 'upcoming');
  assert.ok(tomorrow.nakshatramLabel.length > 0);
});

test('selectKeyHourlySlots picks the 5 pilgrim travel checkpoints for the requested date', () => {
  const hourly = [
    '2026-12-26T05:00',
    '2026-12-26T09:00',
    '2026-12-26T13:00',
    '2026-12-26T17:00',
    '2026-12-26T20:00',
    '2026-12-25T05:00',
  ].map((time, idx) => ({
    time,
    tempC: 20 + idx,
    precipProb: idx * 10,
    weatherCode: 1,
    windKmh: 8,
  }));

  const slots = selectKeyHourlySlots(hourly, '2026-12-26');
  assert.equal(slots.length, 5);
  assert.equal(slots[0].slotLabel, 'Dawn 5 AM');
  assert.equal(slots[4].slotLabel, 'Night 8 PM');
});

test('buildPilgrimTravelAdvice escalates to alert on heavy rain and stays good on calm dry days', () => {
  const sabarimala = TEMPLE_WEATHER_HUBS[0];
  const dry = buildPilgrimTravelAdvice(
    {
      dateIso: '2026-12-26',
      weatherCode: 0,
      tempMaxC: 27,
      tempMinC: 22,
      precipProbMax: 5,
      precipSumMm: 0,
      uvIndexMax: 6,
      windMaxKmh: 10,
    },
    sabarimala
  );
  assert.equal(dry.level, 'good');

  const storm = buildPilgrimTravelAdvice(
    {
      dateIso: '2026-12-26',
      weatherCode: 95,
      tempMaxC: 24,
      tempMinC: 18,
      precipProbMax: 85,
      precipSumMm: 22,
      uvIndexMax: 4,
      windMaxKmh: 34,
    },
    sabarimala
  );
  assert.equal(storm.level, 'alert');
  assert.ok(storm.bullets.length >= 2);
});
