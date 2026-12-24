import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildOpenDiscoveryUrl,
  buildSocialShareUrl,
  formatCampaignMessage,
  getSafeShareUrl,
} from './socialShareHelpers.ts';

test('getSafeShareUrl keeps valid https URLs and falls back safely', () => {
  assert.equal(getSafeShareUrl('https://example.org/kavu'), 'https://example.org/kavu');
  assert.equal(getSafeShareUrl('javascript:alert(1)'), 'https://sreemuchilotbhagavathi.org');
});

test('formatCampaignMessage composes headline, details, URL, and hashtags cleanly', () => {
  const msg = formatCampaignMessage({
    headline: 'Annual Kaliyattam',
    body: 'Join families in prayer.',
    kavuName: 'Karivellur Kavu',
    location: 'Kannur',
    dates: 'Kumbham 10–12',
    hashtags: ['#MuchilotBhagavathi', 'invalid', '#Theyyam'],
    shareUrl: 'https://example.org',
  });
  assert.match(msg, /Annual Kaliyattam/);
  assert.match(msg, /Kavu \/ Circle: Karivellur Kavu/);
  assert.match(msg, /Join & learn more: https:\/\/example\.org/);
  assert.match(msg, /#MuchilotBhagavathi #Theyyam/);
  assert.doesNotMatch(msg, /invalid/);
});

test('buildSocialShareUrl returns valid intent URLs for all 14 platforms', () => {
  const payload = {
    title: 'Muchilot Sangam',
    message: 'Amme Bhagavathi Saranam https://example.org',
    url: 'https://example.org',
  };
  assert.match(buildSocialShareUrl('whatsapp', payload), /^https:\/\/wa\.me\/\?text=/);
  assert.match(
    buildSocialShareUrl('facebook', payload),
    /^https:\/\/www\.facebook\.com\/sharer\/sharer\.php\?u=/,
  );
  assert.match(buildSocialShareUrl('x', payload), /^https:\/\/twitter\.com\/intent\/tweet\?text=/);
  assert.match(
    buildSocialShareUrl('threads', payload),
    /^https:\/\/www\.threads\.net\/intent\/post\?text=/,
  );
  assert.match(
    buildSocialShareUrl('bluesky', payload),
    /^https:\/\/bsky\.app\/intent\/compose\?text=/,
  );
  assert.match(buildSocialShareUrl('telegram', payload), /^https:\/\/t\.me\/share\/url\?url=/);
  assert.match(
    buildSocialShareUrl('linkedin', payload),
    /^https:\/\/www\.linkedin\.com\/sharing\/share-offsite\/\?url=/,
  );
  assert.match(buildSocialShareUrl('reddit', payload), /^https:\/\/www\.reddit\.com\/submit\?url=/);
  assert.match(
    buildSocialShareUrl('pinterest', payload),
    /^https:\/\/pinterest\.com\/pin\/create\/button\/\?url=/,
  );
  assert.match(
    buildSocialShareUrl('tumblr', payload),
    /^https:\/\/www\.tumblr\.com\/widgets\/share\/tool\?canonicalUrl=/,
  );
  assert.match(buildSocialShareUrl('mastodon', payload), /^https:\/\/mastodonshare\.com\/\?text=/);
  assert.match(
    buildSocialShareUrl('flipboard', payload),
    /^https:\/\/share\.flipboard\.com\/bookmarklet\/popout\?v=2/,
  );
  assert.match(buildSocialShareUrl('email', payload), /^mailto:\?subject=/);
  assert.match(buildSocialShareUrl('sms', payload), /^sms:\?&body=/);
});

test('buildOpenDiscoveryUrl builds live public search and hashtag links', () => {
  assert.equal(
    buildOpenDiscoveryUrl('instagram', 'Muchilot Bhagavathi'),
    'https://www.instagram.com/explore/tags/muchilotbhagavathi/',
  );
  assert.match(
    buildOpenDiscoveryUrl('youtube', 'Karivellur Perumkaliyattam'),
    /^https:\/\/www\.youtube\.com\/results\?search_query=Karivellur%20Perumkaliyattam$/,
  );
  assert.match(
    buildOpenDiscoveryUrl('bluesky', 'Muchilot Bhagavathi'),
    /^https:\/\/bsky\.app\/search\?q=Muchilot%20Bhagavathi$/,
  );
  assert.match(
    buildOpenDiscoveryUrl('x', 'Theyyam'),
    /^https:\/\/x\.com\/search\?q=Theyyam&src=typed_query&f=live$/,
  );
});
