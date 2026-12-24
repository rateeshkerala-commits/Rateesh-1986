import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateDailyPanchangam,
  computeSunriseSunsetMinutes,
  formatMinutes12h,
  getLahiriAyanamsa,
  PANCHANGAM_LOCATIONS,
  toJulianDay,
} from './panchangamLogic';

test('formatMinutes12h formats morning, noon, midnight, and evening cleanly', () => {
  assert.equal(formatMinutes12h(0), '12:00 AM');
  assert.equal(formatMinutes12h(384), '6:24 AM');
  assert.equal(formatMinutes12h(720), '12:00 PM');
  assert.equal(formatMinutes12h(1095), '6:15 PM');
});

test('computeSunriseSunsetMinutes produces realistic Kerala timings around December solstice', () => {
  const tvm = PANCHANGAM_LOCATIONS[0]; // Thiruvananthapuram
  const { sunrise, sunset } = computeSunriseSunsetMinutes(2026, 12, 23, tvm.lat, tvm.lon, 5.5);
  // Sunrise ~6:25-6:45 AM (385..405), Sunset ~6:00-6:20 PM (1080..1100)
  assert.ok(sunrise > 360 && sunrise < 420, `unexpected sunrise: ${sunrise}`);
  assert.ok(sunset > 1060 && sunset < 1120, `unexpected sunset: ${sunset}`);
  assert.ok(sunset - sunrise > 680 && sunset - sunrise < 740);
});

test('getLahiriAyanamsa returns ~24.2 degrees in 2026', () => {
  const jd2026 = toJulianDay(2026, 12, 23, 0);
  const ayanamsa = getLahiriAyanamsa(jd2026);
  assert.ok(ayanamsa > 24.15 && ayanamsa < 24.3, `unexpected ayanamsa: ${ayanamsa}`);
});

test('calculateDailyPanchangam computes classical octants and Abhijit Muhurtam cleanly', () => {
  // Wednesday, 23 Dec 2026 at 12:30 PM IST (07:00 UTC)
  const wedNoonIst = new Date(Date.UTC(2026, 11, 23, 7, 0, 0));
  const p = calculateDailyPanchangam(wedNoonIst, PANCHANGAM_LOCATIONS[0]);

  assert.equal(p.vara.english, 'Wednesday');
  assert.equal(p.vara.malayalam, 'Budhan');

  const dayLen = p.sunsetMinutes - p.sunriseMinutes;
  const octant = dayLen / 8;

  // Wednesday Rahu Kalam is 5th octant (index 4), Gulika is 4th octant (index 3)
  assert.ok(Math.abs(p.rahuKalam.startMinutes - (p.sunriseMinutes + 4 * octant)) < 0.01);
  assert.ok(Math.abs(p.gulikaKalam.startMinutes - (p.sunriseMinutes + 3 * octant)) < 0.01);
  // Abhijit Muhurtam is centered at solar noon
  const midDay = (p.sunriseMinutes + p.sunsetMinutes) / 2;
  const midAbhijit = (p.abhijitMuhurtam.startMinutes + p.abhijitMuhurtam.endMinutes) / 2;
  assert.ok(Math.abs(midAbhijit - midDay) < 0.01);

  assert.ok(p.nakshatram.index >= 0 && p.nakshatram.index < 27);
  assert.ok(p.nakshatram.pada >= 1 && p.nakshatram.pada <= 4);
  assert.ok(p.tithi.number >= 1 && p.tithi.number <= 30);
});
