import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Compass,
  Copy,
  Download,
  ExternalLink,
  Hash,
  Image as ImageIcon,
  Mail,
  MessageCircle,
  MessageSquarePlus,
  Search,
  Send,
  Share2,
  Smartphone,
  Trash2,
} from 'lucide-react';
import {
  AYYAPPA_CAMPAIGN_TEMPLATES,
  AYYAPPA_COPY_FIRST_CHANNELS,
  AYYAPPA_DISCOVERY_PRESETS,
  AYYAPPA_HASHTAGS,
  AYYAPPA_VERIFIED_PORTALS,
} from '../data/ayyappaDirectoryData';
import {
  DIRECT_SHARE_PLATFORMS,
  OPEN_SOCIAL_DISCOVERY_FEEDS,
  type CampaignLanguage,
  type SocialPlatformId,
} from '../data/socialConnectData';
import {
  buildOpenDiscoveryUrl,
  buildSocialShareUrl,
  formatCampaignMessage,
  getSafeShareUrl,
} from '../utils/socialShareHelpers';

type CardAspect = 'square' | 'wide';

interface SavedSabhaChannel {
  id: string;
  sabhaName: string;
  platform: string;
  handleOrLink: string;
  city: string;
  createdAt: string;
}

const SABHA_CHANNELS_STORAGE_KEY = 'ayyappa_social_channels_v1';

function loadSavedChannels(): SavedSabhaChannel[] {
  try {
    const raw = window.localStorage.getItem(SABHA_CHANNELS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number,
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  if (lines.length === maxLines && words.join(' ').length > lines.join(' ').length) {
    lines[maxLines - 1] = `${lines[maxLines - 1].replace(/[.,;:—-]+$/, '')}…`;
  }
  return lines;
}

function drawAyyappaShareCard(
  canvas: HTMLCanvasElement,
  opts: {
    aspect: CardAspect;
    category: string;
    headline: string;
    templeName: string;
    location: string;
    dates: string;
    hashtags: ReadonlyArray<string>;
    shareUrl: string;
  },
) {
  const width = opts.aspect === 'square' ? 1080 : 1200;
  const height = opts.aspect === 'square' ? 1080 : 630;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Forest emerald & deep Sabarimala sanctuary gradient backdrop
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#0F2E1E');
  bg.addColorStop(0.55, '#14532D');
  bg.addColorStop(1, '#0B1F14');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle brass radial glow behind top motif
  const glow = ctx.createRadialGradient(
    width * 0.5,
    height * 0.24,
    20,
    width * 0.5,
    height * 0.24,
    width * 0.55,
  );
  glow.addColorStop(0, 'rgba(217, 119, 6, 0.28)');
  glow.addColorStop(1, 'rgba(217, 119, 6, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Double brass ornamental frame
  const pad = opts.aspect === 'square' ? 48 : 34;
  ctx.strokeStyle = 'rgba(253, 230, 138, 0.55)';
  ctx.lineWidth = 3;
  ctx.strokeRect(pad, pad, width - pad * 2, height - pad * 2);

  ctx.strokeStyle = 'rgba(253, 230, 138, 0.24)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(pad + 14, pad + 14, width - (pad + 14) * 2, height - (pad + 14) * 2);

  const innerPad = pad + (opts.aspect === 'square' ? 62 : 52);
  const contentWidth = width - innerPad * 2;
  ctx.textAlign = 'center';
  const cx = width / 2;

  // Sacred invocation
  ctx.fillStyle = '#FDE68A';
  ctx.font = `600 ${opts.aspect === 'square' ? 24 : 18}px "Plus Jakarta Sans", sans-serif`;
  ctx.fillText(
    'SWAMIYE SARANAM AYYAPPA  ·  SARANAM AYYAPPA',
    cx,
    innerPad + (opts.aspect === 'square' ? 44 : 24),
  );

  // Decorative divider dot
  const divY = innerPad + (opts.aspect === 'square' ? 88 : 54);
  ctx.strokeStyle = 'rgba(253, 230, 138, 0.5)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - 120, divY);
  ctx.lineTo(cx - 16, divY);
  ctx.moveTo(cx + 16, divY);
  ctx.lineTo(cx + 120, divY);
  ctx.stroke();

  ctx.fillStyle = '#F59E0B';
  ctx.beginPath();
  ctx.arc(cx, divY, 6, 0, Math.PI * 2);
  ctx.fill();

  // Campaign category label
  ctx.fillStyle = '#FCD34D';
  ctx.font = `600 ${opts.aspect === 'square' ? 22 : 16}px "Plus Jakarta Sans", sans-serif`;
  ctx.fillText(opts.category.toUpperCase(), cx, divY + (opts.aspect === 'square' ? 64 : 44));

  // Main Headline (Cormorant Garamond / Georgia serif fallback)
  const headlineSize = opts.aspect === 'square' ? 62 : 46;
  const lineH = opts.aspect === 'square' ? 76 : 56;
  ctx.fillStyle = '#FBF9F5';
  ctx.font = `600 ${headlineSize}px "Cormorant Garamond", Georgia, serif`;
  const headlineLines = wrapCanvasText(
    ctx,
    opts.headline,
    contentWidth,
    opts.aspect === 'square' ? 4 : 3,
  );
  const startHeadlineY = divY + (opts.aspect === 'square' ? 156 : 110);
  headlineLines.forEach((line, idx) => {
    ctx.fillText(line, cx, startHeadlineY + idx * lineH);
  });

  // Details block (Temple/Sabha, Location, Dates)
  let metaY = startHeadlineY + headlineLines.length * lineH + (opts.aspect === 'square' ? 62 : 34);
  ctx.fillStyle = '#FEF3C7';
  ctx.font = `600 ${opts.aspect === 'square' ? 30 : 22}px "Plus Jakarta Sans", sans-serif`;
  if (opts.templeName.trim()) {
    const templeLines = wrapCanvasText(ctx, opts.templeName, contentWidth, 2);
    templeLines.forEach((line) => {
      ctx.fillText(line, cx, metaY);
      metaY += opts.aspect === 'square' ? 40 : 30;
    });
  }

  ctx.fillStyle = 'rgba(251, 249, 245, 0.88)';
  ctx.font = `500 ${opts.aspect === 'square' ? 24 : 18}px "Plus Jakarta Sans", sans-serif`;
  const locDate = [opts.location.trim(), opts.dates.trim()].filter(Boolean).join('  ·  ');
  if (locDate) {
    const locLines = wrapCanvasText(ctx, locDate, contentWidth, 2);
    locLines.forEach((line) => {
      ctx.fillText(line, cx, metaY + 8);
      metaY += opts.aspect === 'square' ? 34 : 26;
    });
  }

  // Bottom bar: Hashtags + clean domain
  const footerY = height - innerPad - (opts.aspect === 'square' ? 24 : 10);
  const tagText = opts.hashtags.slice(0, 4).join('   ');
  if (tagText) {
    ctx.fillStyle = 'rgba(253, 230, 138, 0.85)';
    ctx.font = `500 ${opts.aspect === 'square' ? 21 : 15}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText(tagText, cx, footerY - (opts.aspect === 'square' ? 46 : 32));
  }

  const displayHost = opts.shareUrl.replace(/^https?:\/\//i, '').replace(/\/$/, '');
  ctx.fillStyle = 'rgba(251, 249, 245, 0.78)';
  ctx.font = `500 ${opts.aspect === 'square' ? 22 : 16}px "Plus Jakarta Sans", sans-serif`;
  ctx.fillText(displayHost, cx, footerY);
}

function getPlatformIcon(id: SocialPlatformId) {
  switch (id) {
    case 'whatsapp':
      return <MessageCircle className="w-4 h-4 shrink-0" />;
    case 'telegram':
      return <Send className="w-4 h-4 shrink-0" />;
    case 'email':
      return <Mail className="w-4 h-4 shrink-0" />;
    case 'sms':
      return <Smartphone className="w-4 h-4 shrink-0" />;
    default:
      return <Share2 className="w-4 h-4 shrink-0" />;
  }
}

interface AyyappaSocialConnectHubProps {
  defaultLanguage?: CampaignLanguage;
  onGlobalLanguageChange?: (lang: CampaignLanguage) => void;
}

export function AyyappaSocialConnectHub({
  defaultLanguage = 'English',
  onGlobalLanguageChange,
}: AyyappaSocialConnectHubProps) {
  const [templateId, setTemplateId] = useState<string>(AYYAPPA_CAMPAIGN_TEMPLATES[0].id);
  const [language, setLanguage] = useState<CampaignLanguage>(defaultLanguage);
  const [templeName, setTempleName] = useState<string>(AYYAPPA_CAMPAIGN_TEMPLATES[0].defaultTemple);
  const [location, setLocation] = useState<string>(AYYAPPA_CAMPAIGN_TEMPLATES[0].defaultLocation);
  const [dates, setDates] = useState<string>(AYYAPPA_CAMPAIGN_TEMPLATES[0].defaultDates);
  const [extraNote, setExtraNote] = useState<string>('');
  const [selectedTags, setSelectedTags] = useState<string[]>([
    ...AYYAPPA_CAMPAIGN_TEMPLATES[0].defaultHashtags,
  ]);
  const [cardAspect, setCardAspect] = useState<CardAspect>('square');
  const [copiedKey, setCopiedKey] = useState<'post' | 'tags' | 'link' | 'channel' | null>(null);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
  const [discoveryQuery, setDiscoveryQuery] = useState<string>('Sabarimala Ayyappa');

  // Local Bhaktha Sabha channel listing helper (strictly isolated from Muchilot Firestore)
  const [showChannelForm, setShowChannelForm] = useState(false);
  const [sabhaName, setSabhaName] = useState('');
  const [channelPlatform, setChannelPlatform] = useState('YouTube');
  const [channelLink, setChannelLink] = useState('');
  const [channelCity, setChannelCity] = useState('');
  const [channelNotice, setChannelNotice] = useState<string | null>(null);
  const [savedChannels, setSavedChannels] = useState<SavedSabhaChannel[]>(loadSavedChannels);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    setLanguage(defaultLanguage);
  }, [defaultLanguage]);

  const shareUrl = useMemo(() => {
    const base = getSafeShareUrl();
    return base.includes('#') ? base : `${base.replace(/\/$/, '')}/#/ayyappa`;
  }, []);

  const activeTemplate = useMemo(
    () =>
      AYYAPPA_CAMPAIGN_TEMPLATES.find((t) => t.id === templateId) ?? AYYAPPA_CAMPAIGN_TEMPLATES[0],
    [templateId],
  );

  const handleSelectTemplate = (nextId: string) => {
    setTemplateId(nextId);
    const tpl = AYYAPPA_CAMPAIGN_TEMPLATES.find((t) => t.id === nextId);
    if (tpl) {
      setTempleName(tpl.defaultTemple);
      setLocation(tpl.defaultLocation);
      setDates(tpl.defaultDates);
      setSelectedTags([...tpl.defaultHashtags]);
    }
  };

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  };

  const headline = activeTemplate.headline[language];
  const body = activeTemplate.body[language];

  const formattedPost = useMemo(
    () =>
      formatCampaignMessage({
        headline,
        body,
        kavuName: templeName,
        location,
        dates,
        extraNote,
        hashtags: selectedTags,
        shareUrl,
      }),
    [headline, body, templeName, location, dates, extraNote, selectedTags, shareUrl],
  );

  useEffect(() => {
    if (!canvasRef.current) return;
    drawAyyappaShareCard(canvasRef.current, {
      aspect: cardAspect,
      category: activeTemplate.category,
      headline,
      templeName,
      location,
      dates,
      hashtags: selectedTags,
      shareUrl,
    });
  }, [cardAspect, activeTemplate.category, headline, templeName, location, dates, selectedTags, shareUrl]);

  const copyText = async (key: 'post' | 'tags' | 'link' | 'channel', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((cur) => (cur === key ? null : cur)), 2000);
    } catch {
      setShareFeedback('Could not copy automatically — please select and copy the text box.');
    }
  };

  const handleNativeShare = async () => {
    setShareFeedback(null);
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: headline,
          text: formattedPost,
          url: shareUrl,
        });
      } catch (err) {
        if ((err as DOMException)?.name !== 'AbortError') {
          setShareFeedback('Native share was cancelled or unavailable on this browser.');
        }
      }
    } else {
      await copyText('post', formattedPost);
      setShareFeedback('Post copied to clipboard — paste it into any social app.');
    }
  };

  const handleDownloadCard = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `saranam-ayyappa-${activeTemplate.id}-${cardAspect}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleSaveChannelDraft = (e: React.FormEvent) => {
    e.preventDefault();
    setChannelNotice(null);
    const cleanName = sabhaName.trim();
    const cleanLink = channelLink.trim();
    const cleanCity = channelCity.trim();
    if (!cleanName || !cleanLink) {
      setChannelNotice('Please enter both your temple / Bhaktha Sabha name and channel link.');
      return;
    }
    const entry: SavedSabhaChannel = {
      id: `ay-ch-${Date.now()}`,
      sabhaName: cleanName,
      platform: channelPlatform,
      handleOrLink: cleanLink,
      city: cleanCity,
      createdAt: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
    };
    const next = [entry, ...savedChannels].slice(0, 12);
    setSavedChannels(next);
    try {
      window.localStorage.setItem(SABHA_CHANNELS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
    setSabhaName('');
    setChannelLink('');
    setChannelCity('');
    setChannelNotice('Saved locally on this device — copy or share it directly with fellow Swamys.');
  };

  const handleRemoveChannel = (id: string) => {
    const next = savedChannels.filter((c) => c.id !== id);
    setSavedChannels(next);
    try {
      window.localStorage.setItem(SABHA_CHANNELS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const formatChannelAnnouncement = (ch: SavedSabhaChannel) =>
    [
      'Swamiye Saranam Ayyappa!',
      `Official ${ch.platform} Channel: ${ch.sabhaName}${ch.city ? ` (${ch.city})` : ''}`,
      ch.handleOrLink,
      `Shared via Saranam Ayyappa: ${shareUrl}`,
      '#SwamiyeSaranamAyyappa #Sabarimala',
    ].join('\n');

  const supportsNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  return (
    <div className="space-y-10">
      {/* Intro Header */}
      <section className="space-y-3 border-b border-[#E5DDD0] dark:border-[#26324E] pb-6">
        <p className="text-xs uppercase tracking-[0.16em] text-[#14532D] dark:text-[#6EE7B7] font-semibold">
          One Shared Pilgrim Platform · Cross-Media Outreach
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] text-balance">
          Social Connect &amp; Community Share Hub
        </h2>
        <p className="text-sm sm:text-base text-[#44403C] dark:text-[#D1C6B5] leading-relaxed max-w-3xl">
          Prepare bilingual Mandala–Makaravilakku updates, Annadanam &amp; eco-seva calls, Saturday
          Saranam Vili reminders, and heritage posts once—then broadcast them together across{' '}
          {DIRECT_SHARE_PLATFORMS.length} direct open share platforms (including WhatsApp, Facebook,
          X, Threads, Bluesky, Telegram, LinkedIn, Reddit, Pinterest, Tumblr, Mastodon, Flipboard,
          Email &amp; SMS) and explore live public devotee feeds right below.
        </p>
      </section>

      {/* Campaign Builder + Live Preview */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Composer Controls */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/85 dark:bg-[#12192B]/85 p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                1. Choose Campaign &amp; Details
              </h3>

              <div className="inline-flex rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6] dark:bg-[#131B2E] p-0.5 text-xs font-medium">
                {(['English', 'Malayalam'] as const).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => {
                      setLanguage(lang);
                      onGlobalLanguageChange?.(lang);
                    }}
                    className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      language === lang
                        ? 'bg-[#14532D] text-[#FBF9F5]'
                        : 'text-[#44403C] dark:text-[#D1C6B5] hover:text-[#1C1917] dark:hover:text-[#FFFBEB]'
                    }`}
                  >
                    {lang === 'Malayalam' ? 'മലയാളം' : 'English'}
                  </button>
                ))}
              </div>
            </div>

            {/* Template Switcher */}
            <div className="flex flex-wrap gap-1.5">
              {AYYAPPA_CAMPAIGN_TEMPLATES.map((tpl) => {
                const active = tpl.id === templateId;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => handleSelectTemplate(tpl.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#14532D] text-[#FBF9F5] shadow-xs'
                        : 'bg-[#F4EFE6] dark:bg-[#131B2E] border border-[#D6CEBE] dark:border-[#344263] text-[#44403C] dark:text-[#D1C6B5] hover:border-[#14532D] dark:hover:border-[#6EE7B7]/70'
                    }`}
                  >
                    {tpl.label}
                  </button>
                );
              })}
            </div>

            {/* Editable Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1">
                  Temple / Bhaktha Sabha Name
                </label>
                <input
                  type="text"
                  value={templeName}
                  onChange={(e) => setTempleName(e.target.value)}
                  placeholder="e.g. Sabarimala Sree Dharma Sastha Temple"
                  className="w-full px-3 py-2 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#14532D] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1">
                  City / District / Region
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Erumely, Kottayam"
                  className="w-full px-3 py-2 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#14532D] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1">
                  Dates / Pilgrimage Schedule
                </label>
                <input
                  type="text"
                  value={dates}
                  onChange={(e) => setDates(e.target.value)}
                  placeholder="e.g. Vrishchikam 1 – Makaram 1"
                  className="w-full px-3 py-2 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#14532D] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1">
                  Extra Note / Official Contact (Optional)
                </label>
                <input
                  type="text"
                  value={extraNote}
                  onChange={(e) => setExtraNote(e.target.value)}
                  placeholder="e.g. Helpline 7025800100 · Annadanam at 12:30 PM"
                  className="w-full px-3 py-2 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#14532D] focus:outline-none"
                />
              </div>
            </div>

            {/* Hashtag Selector */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#44403C] dark:text-[#D1C6B5]">
                  <Hash className="w-3.5 h-3.5 text-[#14532D] dark:text-[#6EE7B7]" />
                  Community Hashtags ({selectedTags.length} selected)
                </span>
                <button
                  type="button"
                  onClick={() => void copyText('tags', selectedTags.join(' '))}
                  className="text-xs font-medium text-[#14532D] dark:text-[#6EE7B7] hover:underline whitespace-nowrap shrink-0"
                >
                  {copiedKey === 'tags' ? 'Copied Hashtags' : 'Copy Hashtags'}
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {AYYAPPA_HASHTAGS.map((tag) => {
                  const active = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={`px-2.5 py-1 rounded-md text-xs transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5]'
                          : 'bg-[#F4EFE6] dark:bg-[#131B2E] border border-[#D6CEBE] dark:border-[#344263] text-[#57534E] dark:text-[#ABA397] hover:border-[#14532D] dark:hover:border-[#6EE7B7]/70'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Formatted Post Preview */}
            <div className="space-y-2">
              <label
                htmlFor="ayyappa-social-post-preview"
                className="block text-xs font-semibold uppercase tracking-wider text-[#92400E] dark:text-[#FCD34D]"
              >
                Formatted Post Ready for Sharing
              </label>
              <textarea
                id="ayyappa-social-post-preview"
                readOnly
                rows={7}
                value={formattedPost}
                className="w-full px-3.5 py-3 rounded-xl text-xs sm:text-sm bg-[#F4EFE6]/70 dark:bg-[#131B2E]/70 border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] leading-relaxed font-sans focus:outline-none"
              />
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => void copyText('post', formattedPost)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] text-xs font-medium hover:bg-[#332E2A] dark:hover:bg-[#304067] transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedKey === 'post' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedKey === 'post' ? 'Post Copied' : 'Copy Full Post'}
                </button>
                <button
                  type="button"
                  onClick={() => void copyText('link', shareUrl)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] text-[#1C1917] dark:text-[#F5EDE0] text-xs font-medium hover:border-[#14532D] dark:hover:border-[#6EE7B7]/70 transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedKey === 'link' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedKey === 'link' ? 'Link Copied' : 'Copy Page Link'}
                </button>
                {supportsNativeShare && (
                  <button
                    type="button"
                    onClick={() => void handleNativeShare()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#14532D] text-[#FBF9F5] text-xs font-medium hover:bg-[#0F3F22] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    Share via Device
                  </button>
                )}
              </div>
              {shareFeedback && <p className="text-xs text-[#92400E] dark:text-[#FCD34D]">{shareFeedback}</p>}
            </div>
          </div>
        </div>

        {/* Right: Downloadable Branded Share Card Generator */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="space-y-0.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#14532D] dark:text-[#6EE7B7] inline-flex items-center gap-1.5">
                  <ImageIcon className="w-3.5 h-3.5" />
                  2. Download Share Graphic
                </p>
                <p className="text-xs text-[#57534E] dark:text-[#ABA397]">
                  Auto-generated PNG for Instagram, Status, Facebook &amp; X
                </p>
              </div>
              <div className="inline-flex rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] p-0.5 text-[11px] font-medium shrink-0">
                <button
                  type="button"
                  onClick={() => setCardAspect('square')}
                  className={`px-2.5 py-1 rounded-md whitespace-nowrap ${
                    cardAspect === 'square'
                      ? 'bg-[#14532D] text-[#FBF9F5]'
                      : 'text-[#44403C] dark:text-[#D1C6B5]'
                  }`}
                >
                  1:1
                </button>
                <button
                  type="button"
                  onClick={() => setCardAspect('wide')}
                  className={`px-2.5 py-1 rounded-md whitespace-nowrap ${
                    cardAspect === 'wide'
                      ? 'bg-[#14532D] text-[#FBF9F5]'
                      : 'text-[#44403C] dark:text-[#D1C6B5]'
                  }`}
                >
                  16:9
                </button>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-[#C7B89E] dark:border-[#49587B] bg-[#0B1F14] shadow-sm">
              <canvas
                ref={canvasRef}
                className="w-full h-auto block"
                aria-label="Generated Saranam Ayyappa social media share card preview"
              />
            </div>

            <button
              type="button"
              onClick={handleDownloadCard}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#14532D] text-[#FBF9F5] text-sm font-medium hover:bg-[#0F3F22] transition-colors shadow-xs"
            >
              <Download className="w-4 h-4" />
              Download PNG ({cardAspect === 'square' ? '1080×1080' : '1200×630'})
            </button>
          </div>
        </div>
      </section>

      {/* One-Click Broadcast Across All Platforms */}
      <section className="space-y-4 border-t border-[#E5DDD0] dark:border-[#26324E] pt-8">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-[#14532D] dark:text-[#6EE7B7] font-semibold mb-1">
            3. Publish Everywhere
          </p>
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
            Share Across All Major Media Channels
          </h3>
          <p className="text-sm text-[#57534E] dark:text-[#ABA397] mt-1">
            Every link opens the official share composer pre-filled with your current message,
            temple or Bhaktha Sabha details, and Saranam Ayyappa link.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {DIRECT_SHARE_PLATFORMS.map((platform) => {
            const href = buildSocialShareUrl(platform.id, {
              title: headline,
              message: formattedPost,
              url: shareUrl,
            });
            const isWeb = href.startsWith('https://');
            return (
              <a
                key={platform.id}
                href={href}
                target={isWeb ? '_blank' : undefined}
                rel={isWeb ? 'noopener noreferrer' : undefined}
                className={`p-4 rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/85 dark:bg-[#12192B]/85 flex items-center justify-between gap-3 text-[#1C1917] dark:text-[#F5EDE0] transition-all duration-150 ${platform.accentClass}`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="p-2 rounded-lg bg-[#F4EFE6] dark:bg-[#131B2E] text-[#14532D] dark:text-[#6EE7B7] shrink-0">
                    {getPlatformIcon(platform.id)}
                  </span>
                  <div className="min-w-0">
                    <p className="font-serif text-lg font-semibold leading-tight truncate">
                      {platform.name}
                    </p>
                    <p className="text-xs text-[#57534E] dark:text-[#ABA397] truncate">{platform.tagline}</p>
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-[#57534E] dark:text-[#ABA397] shrink-0" />
              </a>
            );
          })}
        </div>

        {/* Copy-first channels (Instagram, YouTube, WhatsApp Status, Threads) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          {AYYAPPA_COPY_FIRST_CHANNELS.map((ch) => (
            <div
              key={ch.id}
              className="p-4 rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/60 dark:bg-[#131B2E]/60 space-y-1.5"
            >
              <p className="text-sm font-semibold text-[#1C1917] dark:text-[#F5EDE0]">{ch.name}</p>
              <p className="text-xs text-[#57534E] dark:text-[#ABA397] leading-relaxed">{ch.guidance}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Direct Open Social Media Live Discovery Feeds */}
      <section className="space-y-5 border-t border-[#E5DDD0] dark:border-[#26324E] pt-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs uppercase tracking-[0.16em] text-[#14532D] dark:text-[#6EE7B7] font-semibold inline-flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" />
              4. Live Open Community Feeds
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
              Connect Directly to Open Swamy Discussions
            </h3>
            <p className="text-sm text-[#57534E] dark:text-[#ABA397] leading-relaxed">
              Type any Ayyappa shrine, festival, or hashtag to jump directly into live public posts
              on open social media sites and connect with Swamys worldwide.
            </p>
          </div>

          <div className="relative w-full lg:w-80 shrink-0">
            <Search className="w-4 h-4 text-[#57534E] dark:text-[#ABA397] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={discoveryQuery}
              onChange={(e) => setDiscoveryQuery(e.target.value)}
              placeholder="e.g. Makaravilakku"
              aria-label="Search topic across open social media platforms for Ayyappa"
              className="w-full pl-10 pr-3.5 py-2.5 rounded-lg text-sm bg-[#FFFFFF] dark:bg-[#12192B] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#14532D] focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {AYYAPPA_DISCOVERY_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setDiscoveryQuery(preset)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                discoveryQuery === preset
                  ? 'bg-[#14532D] text-[#FBF9F5]'
                  : 'bg-[#F4EFE6] dark:bg-[#131B2E] border border-[#D6CEBE] dark:border-[#344263] text-[#44403C] dark:text-[#D1C6B5] hover:border-[#14532D] dark:hover:border-[#6EE7B7]/70'
              }`}
            >
              {preset}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {OPEN_SOCIAL_DISCOVERY_FEEDS.map((feed) => (
            <a
              key={feed.id}
              href={buildOpenDiscoveryUrl(feed.id, discoveryQuery)}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/85 dark:bg-[#12192B]/85 hover:border-[#14532D] dark:hover:border-[#6EE7B7]/70 transition-colors flex flex-col justify-between gap-3"
            >
              <div className="space-y-1">
                <p className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-snug">
                  {feed.name}
                </p>
                <p className="text-xs text-[#57534E] dark:text-[#ABA397] leading-relaxed">{feed.description}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#14532D] dark:text-[#6EE7B7]">
                Open Live Feed
                <ExternalLink className="w-3 h-3 shrink-0" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Verified Official Portals & Bring Your Bhaktha Sabha Channels Together */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 border-t border-[#E5DDD0] dark:border-[#26324E] pt-8">
        <div className="lg:col-span-7 space-y-4">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#14532D] dark:text-[#6EE7B7] font-semibold mb-1">
              Verified Official Hubs
            </p>
            <h3 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
              Official Portals &amp; Public Channels
            </h3>
            <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#ABA397] mt-1">
              Only verified public Travancore Devaswom Board and Government of Kerala portals are
              listed below—no unverified or placeholder social media handles are shown.
            </p>
          </div>
          <div className="divide-y divide-[#E5DDD0] dark:divide-[#26324E] border-y border-[#E5DDD0] dark:border-[#26324E] rounded-xl overflow-hidden bg-[#FFFFFF]/80 dark:bg-[#12192B]/80">
            {AYYAPPA_VERIFIED_PORTALS.map((portal) => (
              <div
                key={portal.id}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <p className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F5EDE0]">{portal.name}</p>
                  <p className="text-xs text-[#57534E] dark:text-[#ABA397]">{portal.description}</p>
                </div>
                <a
                  href={portal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#14532D] dark:text-[#6EE7B7] hover:underline whitespace-nowrap shrink-0"
                >
                  {portal.domainLabel}
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 p-6 h-full flex flex-col justify-between gap-5">
            <div className="space-y-2.5">
              <p className="text-xs uppercase tracking-[0.16em] text-[#92400E] dark:text-[#FCD34D] font-semibold">
                Bring Every Sabha Together
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                Prepare Your Temple or Bhaktha Sabha Channel Card
              </h3>
              <p className="text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">
                Does your Ayyappa temple committee or Mandala Bhaktha Sabha run an official YouTube
                channel, Instagram page, or WhatsApp announcement group? Save a quick local card
                here to copy and broadcast the verified link cleanly across groups.
              </p>
            </div>

            {showChannelForm ? (
              <form onSubmit={handleSaveChannelDraft} className="space-y-3 pt-2 border-t border-[#D6CEBE] dark:border-[#344263]">
                <input
                  type="text"
                  value={sabhaName}
                  onChange={(e) => setSabhaName(e.target.value)}
                  placeholder="Temple / Bhaktha Sabha Name"
                  className="w-full px-3 py-2 rounded-lg text-xs sm:text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#14532D] focus:outline-none"
                />
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={channelPlatform}
                    onChange={(e) => setChannelPlatform(e.target.value)}
                    className="px-3 py-2 rounded-lg text-xs sm:text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#14532D] focus:outline-none"
                  >
                    <option value="YouTube">YouTube</option>
                    <option value="Instagram">Instagram</option>
                    <option value="Facebook">Facebook</option>
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="Telegram">Telegram</option>
                  </select>
                  <input
                    type="text"
                    value={channelCity}
                    onChange={(e) => setChannelCity(e.target.value)}
                    placeholder="City (Optional)"
                    className="px-3 py-2 rounded-lg text-xs sm:text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#14532D] focus:outline-none"
                  />
                </div>
                <input
                  type="text"
                  value={channelLink}
                  onChange={(e) => setChannelLink(e.target.value)}
                  placeholder="Official channel URL or @handle"
                  className="w-full px-3 py-2 rounded-lg text-xs sm:text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#14532D] focus:outline-none"
                />
                {channelNotice && <p className="text-xs text-[#14532D] dark:text-[#6EE7B7]">{channelNotice}</p>}
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#14532D] text-[#FBF9F5] text-xs font-medium hover:bg-[#0F3F22]"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Save Channel Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowChannelForm(false)}
                    className="px-3 py-2.5 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] text-[#44403C] dark:text-[#D1C6B5] text-xs font-medium"
                  >
                    Close
                  </button>
                </div>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setShowChannelForm(true)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] text-sm font-medium hover:bg-[#332E2A] dark:hover:bg-[#304067] transition-colors"
              >
                <MessageSquarePlus className="w-4 h-4" />
                Add &amp; Share Your Official Channel
              </button>
            )}

            {savedChannels.length > 0 && (
              <div className="space-y-2 pt-3 border-t border-[#D6CEBE] dark:border-[#344263]">
                <p className="text-[11px] uppercase tracking-wider font-semibold text-[#57534E] dark:text-[#ABA397]">
                  Saved On This Device ({savedChannels.length})
                </p>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {savedChannels.map((ch) => (
                    <div
                      key={ch.id}
                      className="p-2.5 rounded-lg bg-[#FFFFFF] dark:bg-[#12192B] border border-[#E5DDD0] dark:border-[#26324E] flex items-center justify-between gap-2 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-[#1C1917] dark:text-[#F5EDE0] truncate">
                          {ch.sabhaName} · {ch.platform}
                        </p>
                        <p className="text-[#57534E] dark:text-[#ABA397] truncate">{ch.handleOrLink}</p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => void copyText('channel', formatChannelAnnouncement(ch))}
                          aria-label={`Copy announcement for ${ch.sabhaName}`}
                          className="p-1.5 rounded-md bg-[#F4EFE6] dark:bg-[#131B2E] text-[#14532D] dark:text-[#6EE7B7] hover:bg-[#E5DDD0]"
                        >
                          {copiedKey === 'channel' ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveChannel(ch.id)}
                          aria-label={`Remove ${ch.sabhaName}`}
                          className="p-1.5 rounded-md bg-[#F4EFE6] dark:bg-[#131B2E] text-[#78716C] dark:text-[#8E877D] hover:text-[#991B1B]"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
