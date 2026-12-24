import type { DiscoveryNetworkId, SocialPlatformId } from '../data/socialConnectData';

export interface CampaignMessageInput {
  headline: string;
  body: string;
  kavuName?: string;
  location?: string;
  dates?: string;
  extraNote?: string;
  hashtags: ReadonlyArray<string>;
  shareUrl: string;
}

export function getSafeShareUrl(rawUrl?: string): string {
  if (rawUrl && /^https?:\/\//i.test(rawUrl.trim())) {
    return rawUrl.trim();
  }
  if (typeof window !== 'undefined' && /^https?:\/\//i.test(window.location.href)) {
    return window.location.origin;
  }
  return 'https://sreemuchilotbhagavathi.org';
}

export function formatCampaignMessage(input: CampaignMessageInput): string {
  const lines: string[] = [];
  const headline = input.headline.trim();
  const body = input.body.trim();
  if (headline) lines.push(headline);
  if (body) lines.push('', body);

  const metaLines: string[] = [];
  if (input.kavuName?.trim()) metaLines.push(`Kavu / Circle: ${input.kavuName.trim()}`);
  if (input.location?.trim()) metaLines.push(`Location: ${input.location.trim()}`);
  if (input.dates?.trim()) metaLines.push(`Schedule: ${input.dates.trim()}`);
  if (metaLines.length > 0) {
    lines.push('', ...metaLines);
  }

  if (input.extraNote?.trim()) {
    lines.push('', input.extraNote.trim());
  }

  if (input.shareUrl.trim()) {
    lines.push('', `Join & learn more: ${input.shareUrl.trim()}`);
  }

  const cleanTags = input.hashtags
    .map((t) => t.trim())
    .filter((t) => t.startsWith('#') && t.length > 1);
  if (cleanTags.length > 0) {
    lines.push('', cleanTags.join(' '));
  }

  return lines.join('\n');
}

export function buildSocialShareUrl(
  platform: SocialPlatformId,
  payload: { title: string; message: string; url: string },
): string {
  const encUrl = encodeURIComponent(payload.url);
  const encTitle = encodeURIComponent(payload.title);
  const encMsg = encodeURIComponent(payload.message);

  switch (platform) {
    case 'whatsapp':
      return `https://wa.me/?text=${encMsg}`;
    case 'facebook':
      return `https://www.facebook.com/sharer/sharer.php?u=${encUrl}&quote=${encTitle}`;
    case 'x':
      return `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        payload.title.slice(0, 220),
      )}&url=${encUrl}`;
    case 'threads':
      return `https://www.threads.net/intent/post?text=${encodeURIComponent(
        `${payload.title}\n\n${payload.url}`.slice(0, 480),
      )}`;
    case 'bluesky':
      return `https://bsky.app/intent/compose?text=${encodeURIComponent(
        `${payload.title}\n${payload.url}`.slice(0, 280),
      )}`;
    case 'telegram':
      return `https://t.me/share/url?url=${encUrl}&text=${encodeURIComponent(
        payload.title.slice(0, 260),
      )}`;
    case 'linkedin':
      return `https://www.linkedin.com/sharing/share-offsite/?url=${encUrl}`;
    case 'reddit':
      return `https://www.reddit.com/submit?url=${encUrl}&title=${encTitle}`;
    case 'pinterest':
      return `https://pinterest.com/pin/create/button/?url=${encUrl}&description=${encTitle}`;
    case 'tumblr':
      return `https://www.tumblr.com/widgets/share/tool?canonicalUrl=${encUrl}&title=${encTitle}&caption=${encTitle}`;
    case 'mastodon':
      return `https://mastodonshare.com/?text=${encodeURIComponent(
        `${payload.title} ${payload.url}`.slice(0, 460),
      )}`;
    case 'flipboard':
      return `https://share.flipboard.com/bookmarklet/popout?v=2&title=${encTitle}&url=${encUrl}`;
    case 'email':
      return `mailto:?subject=${encTitle}&body=${encMsg}`;
    case 'sms':
      return `sms:?&body=${encMsg}`;
  }
}

export function buildOpenDiscoveryUrl(network: DiscoveryNetworkId, rawQuery: string): string {
  const cleanQuery = rawQuery.trim() || 'Muchilot Bhagavathi';
  const encQuery = encodeURIComponent(cleanQuery);
  const compactTag =
    cleanQuery.replace(/^#/, '').replace(/[^a-zA-Z0-9\u0D00-\u0D7F]/g, '').toLowerCase() ||
    'muchilotbhagavathi';

  switch (network) {
    case 'youtube':
      return `https://www.youtube.com/results?search_query=${encQuery}`;
    case 'instagram':
      return `https://www.instagram.com/explore/tags/${encodeURIComponent(compactTag)}/`;
    case 'facebook':
      return `https://www.facebook.com/search/posts/?q=${encQuery}`;
    case 'x':
      return `https://x.com/search?q=${encQuery}&src=typed_query&f=live`;
    case 'threads':
      return `https://www.threads.net/search?q=${encQuery}`;
    case 'bluesky':
      return `https://bsky.app/search?q=${encQuery}`;
    case 'reddit':
      return `https://www.reddit.com/search/?q=${encQuery}`;
    case 'pinterest':
      return `https://www.pinterest.com/search/pins/?q=${encQuery}`;
  }
}
