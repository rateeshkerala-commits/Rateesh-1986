import assert from 'node:assert/strict';
import test from 'node:test';
import {
  SEASONAL_BROADCAST_NOTES,
  TEMPLE_LIVE_CHANNELS,
  getLiveChannelsForDeity,
} from '../data/templeLiveChannelsData';

test('all live telecast channel URLs use HTTPS and valid YouTube hosts', () => {
  const seenUrls = new Set<string>();

  for (const ch of TEMPLE_LIVE_CHANNELS) {
    assert.ok(ch.id.trim().length > 0, 'Channel id must be non-empty');
    assert.ok(ch.channelName.trim().length > 0, 'Channel name must be non-empty');
    assert.ok(ch.url.startsWith('https://www.youtube.com/@'), `Expected verified YouTube handle URL for ${ch.id}: ${ch.url}`);
    assert.ok(ch.searchUrl.startsWith('https://www.youtube.com/results?search_query='), `Expected safe YouTube search URL for ${ch.id}`);
    assert.ok(!seenUrls.has(ch.url), `Duplicate channel URL detected: ${ch.url}`);
    seenUrls.add(ch.url);
  }
});

test('all seasonal broadcast notes use safe YouTube search URLs', () => {
  for (const note of SEASONAL_BROADCAST_NOTES) {
    assert.ok(note.searchUrl.startsWith('https://www.youtube.com/results?search_query='));
    assert.ok(note.templeName.trim().length > 0);
    assert.ok(note.festivalName.trim().length > 0);
  }
});

test('getLiveChannelsForDeity matches both primary and related slugs', () => {
  const guruvayur = getLiveChannelsForDeity('vishnu');
  assert.ok(guruvayur.some((c) => c.id === 'guruvayur-devaswom-official'));

  const sabarimala = getLiveChannelsForDeity('ayyappa');
  assert.ok(sabarimala.some((c) => c.id === 'tdb-official-sabarimala'));

  const parassini = getLiveChannelsForDeity('parashinni-muthappan');
  assert.ok(parassini.some((c) => c.id === 'kannur-vision'));

  const koodal = getLiveChannelsForDeity('bharatha-koodalmanikyam');
  assert.ok(koodal.some((c) => c.id === 'city-channel-irinjalakuda'));
});
