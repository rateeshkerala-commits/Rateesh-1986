import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildCampaignUrl,
  composeMarketingPost,
  MARKETING_TEMPLATES,
} from './marketingCampaigns.ts';

test('buildCampaignUrl adds UTM parameters and optional hash safely', () => {
  const url = buildCampaignUrl('https://example.org/', {
    utmSource: 'WhatsApp',
    utmMedium: 'social',
    utmCampaign: 'launch_2026',
    hash: 'live-telecasts',
  });
  const parsed = new URL(url);
  assert.equal(parsed.origin, 'https://example.org');
  assert.equal(parsed.searchParams.get('utm_source'), 'whatsapp');
  assert.equal(parsed.searchParams.get('utm_medium'), 'social');
  assert.equal(parsed.searchParams.get('utm_campaign'), 'launch_2026');
  assert.equal(parsed.hash, '#live-telecasts');
});

test('buildCampaignUrl falls back cleanly when origin is invalid', () => {
  const url = buildCampaignUrl('javascript:alert(1)', { utmSource: 'facebook' });
  assert.ok(url.startsWith('https://'));
  assert.ok(url.includes('utm_source=facebook'));
});

test('composeMarketingPost formats English and Malayalam copy with target and hashtags', () => {
  const tpl = MARKETING_TEMPLATES[0];
  const en = composeMarketingPost({
    template: tpl,
    language: 'English',
    targetName: 'Swamy Ayyappa (Sabarimala)',
    shareUrl: 'https://example.org/?utm_source=whatsapp',
  });
  assert.ok(en.includes('Swamy Ayyappa (Sabarimala)'));
  assert.ok(en.includes('https://example.org/?utm_source=whatsapp'));
  assert.ok(en.includes('#GodsWorldOfKerala'));

  const ml = composeMarketingPost({
    template: tpl,
    language: 'Malayalam',
    targetName: 'മുച്ചിലോട്ട് ഭഗവതി',
    shareUrl: 'https://example.org/?utm_source=telegram',
  });
  assert.ok(ml.includes('മുച്ചിലോട്ട് ഭഗവതി'));
  assert.ok(ml.includes('ഇവിടെ തുറക്കൂ:'));
});
