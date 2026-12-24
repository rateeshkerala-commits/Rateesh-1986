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
} from 'lucide-react';
import {
  ALL_CAMPAIGN_HASHTAGS,
  COPY_FIRST_CHANNELS,
  DIRECT_SHARE_PLATFORMS,
  OPEN_SOCIAL_DISCOVERY_FEEDS,
  OUTREACH_CAMPAIGN_TEMPLATES,
  VERIFIED_COMMUNITY_PORTALS,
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

function drawShareCard(
  canvas: HTMLCanvasElement,
  opts: {
    aspect: CardAspect;
    category: string;
    headline: string;
    kavuName: string;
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

  // Warm crimson-to-maroon sanctuary gradient backdrop
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#5C0F0F');
  bg.addColorStop(0.55, '#8B1A1A');
  bg.addColorStop(1, '#3A0B0B');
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
  ctx.fillText('AMME BHAGAVATHI SARANAM  ·  MUCHILOT SANGAM', cx, innerPad + (opts.aspect === 'square' ? 44 : 24));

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
  const headlineSize = opts.aspect === 'square' ? 64 : 48;
  const lineH = opts.aspect === 'square' ? 78 : 58;
  ctx.fillStyle = '#FBF9F5';
  ctx.font = `600 ${headlineSize}px "Cormorant Garamond", Georgia, serif`;
  const headlineLines = wrapCanvasText(
    ctx,
    opts.headline,
    contentWidth,
    opts.aspect === 'square' ? 4 : 3,
  );
  const startHeadlineY = divY + (opts.aspect === 'square' ? 158 : 112);
  headlineLines.forEach((line, idx) => {
    ctx.fillText(line, cx, startHeadlineY + idx * lineH);
  });

  // Details block (Kavu, Location, Dates)
  let metaY = startHeadlineY + headlineLines.length * lineH + (opts.aspect === 'square' ? 64 : 36);
  ctx.fillStyle = '#FEF3C7';
  ctx.font = `600 ${opts.aspect === 'square' ? 30 : 22}px "Plus Jakarta Sans", sans-serif`;
  if (opts.kavuName.trim()) {
    const kavuLines = wrapCanvasText(ctx, opts.kavuName, contentWidth, 2);
    kavuLines.forEach((line) => {
      ctx.fillText(line, cx, metaY);
      metaY += opts.aspect === 'square' ? 40 : 30;
    });
  }

  ctx.fillStyle = 'rgba(251, 249, 245, 0.88)';
  ctx.font = `500 ${opts.aspect === 'square' ? 25 : 19}px "Plus Jakarta Sans", sans-serif`;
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

interface SocialConnectHubProps {
  defaultLanguage?: CampaignLanguage;
  onGlobalLanguageChange?: (lang: CampaignLanguage) => void;
  onShareChannelInForum: () => void;
}

export function SocialConnectHub({
  defaultLanguage = 'English',
  onGlobalLanguageChange,
  onShareChannelInForum,
}: SocialConnectHubProps) {
  const [templateId, setTemplateId] = useState<string>(OUTREACH_CAMPAIGN_TEMPLATES[0].id);
  const [language, setLanguage] = useState<CampaignLanguage>(defaultLanguage);

  useEffect(() => {
    setLanguage(defaultLanguage);
  }, [defaultLanguage]);
  const [kavuName, setKavuName] = useState<string>(OUTREACH_CAMPAIGN_TEMPLATES[0].defaultKavu);
  const [location, setLocation] = useState<string>(OUTREACH_CAMPAIGN_TEMPLATES[0].defaultLocation);
  const [dates, setDates] = useState<string>(OUTREACH_CAMPAIGN_TEMPLATES[0].defaultDates);
  const [extraNote, setExtraNote] = useState<string>('');
  const [selectedTags, setSelectedTags] = useState<string[]>([
    ...OUTREACH_CAMPAIGN_TEMPLATES[0].defaultHashtags,
  ]);
  const [cardAspect, setCardAspect] = useState<CardAspect>('square');
  const [copiedKey, setCopiedKey] = useState<'post' | 'tags' | 'link' | null>(null);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
  const [discoveryQuery, setDiscoveryQuery] = useState<string>('Muchilot Bhagavathi');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shareUrl = useMemo(() => getSafeShareUrl(), []);

  const activeTemplate = useMemo(
    () =>
      OUTREACH_CAMPAIGN_TEMPLATES.find((t) => t.id === templateId) ??
      OUTREACH_CAMPAIGN_TEMPLATES[0],
    [templateId],
  );

  const handleSelectTemplate = (nextId: string) => {
    setTemplateId(nextId);
    const tpl = OUTREACH_CAMPAIGN_TEMPLATES.find((t) => t.id === nextId);
    if (tpl) {
      setKavuName(tpl.defaultKavu);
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
        kavuName,
        location,
        dates,
        extraNote,
        hashtags: selectedTags,
        shareUrl,
      }),
    [headline, body, kavuName, location, dates, extraNote, selectedTags, shareUrl],
  );

  useEffect(() => {
    if (!canvasRef.current) return;
    drawShareCard(canvasRef.current, {
      aspect: cardAspect,
      category: activeTemplate.category,
      headline,
      kavuName,
      location,
      dates,
      hashtags: selectedTags,
      shareUrl,
    });
  }, [cardAspect, activeTemplate.category, headline, kavuName, location, dates, selectedTags, shareUrl]);

  const copyText = async (key: 'post' | 'tags' | 'link', text: string) => {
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
    link.download = `muchilot-sangam-${activeTemplate.id}-${cardAspect}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const supportsNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  return (
    <div className="space-y-10">
      {/* Intro Header */}
      <section className="space-y-3 border-b border-[#E5DDD0] dark:border-[#26324E] pb-6">
        <p className="text-xs uppercase tracking-[0.16em] text-[#9B1C1C] dark:text-[#F87171] font-semibold">
          One Common Community Platform · Cross-Media Outreach
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] text-balance">
          Social Connect &amp; Community Share Hub
        </h2>
        <p className="text-sm sm:text-base text-[#44403C] dark:text-[#D1C6B5] leading-relaxed max-w-3xl">
          Prepare bilingual invitations, Kaliyattam announcements, Annadanam calls, and heritage
          posts once—then broadcast them together across {DIRECT_SHARE_PLATFORMS.length} direct open
          share platforms (including WhatsApp, Facebook, X, Threads, Bluesky, Telegram, LinkedIn,
          Reddit, Pinterest, Tumblr, Mastodon, Flipboard, Email &amp; SMS) and explore live public
          devotee feeds right below.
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
                        ? 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5]'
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
              {OUTREACH_CAMPAIGN_TEMPLATES.map((tpl) => {
                const active = tpl.id === templateId;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => handleSelectTemplate(tpl.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#9B1C1C] text-[#FBF9F5] shadow-xs'
                        : 'bg-[#F4EFE6] dark:bg-[#131B2E] border border-[#D6CEBE] dark:border-[#344263] text-[#44403C] dark:text-[#D1C6B5] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70'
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
                  Kavu / Committee Name
                </label>
                <input
                  type="text"
                  value={kavuName}
                  onChange={(e) => setKavuName(e.target.value)}
                  placeholder="e.g. Karivellur Muchilot Kavu"
                  className="w-full px-3 py-2 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1">
                  Town / District
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Payyanur, Kannur"
                  className="w-full px-3 py-2 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1">
                  Dates / Schedule
                </label>
                <input
                  type="text"
                  value={dates}
                  onChange={(e) => setDates(e.target.value)}
                  placeholder="e.g. Kumbham 10–12"
                  className="w-full px-3 py-2 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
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
                  placeholder="e.g. Annadanam daily at 12:30 PM"
                  className="w-full px-3 py-2 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                />
              </div>
            </div>

            {/* Hashtag Selector */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#44403C] dark:text-[#D1C6B5]">
                  <Hash className="w-3.5 h-3.5 text-[#9B1C1C] dark:text-[#F87171]" />
                  Community Hashtags ({selectedTags.length} selected)
                </span>
                <button
                  type="button"
                  onClick={() => void copyText('tags', selectedTags.join(' '))}
                  className="text-xs font-medium text-[#9B1C1C] dark:text-[#F87171] hover:underline whitespace-nowrap shrink-0"
                >
                  {copiedKey === 'tags' ? 'Copied Hashtags' : 'Copy Hashtags'}
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {ALL_CAMPAIGN_HASHTAGS.map((tag) => {
                  const active = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={`px-2.5 py-1 rounded-md text-xs transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5]'
                          : 'bg-[#F4EFE6] dark:bg-[#131B2E] border border-[#D6CEBE] dark:border-[#344263] text-[#57534E] dark:text-[#ABA397] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70'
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
                htmlFor="social-post-preview"
                className="block text-xs font-semibold uppercase tracking-wider text-[#92400E] dark:text-[#FCD34D]"
              >
                Formatted Post Ready for Sharing
              </label>
              <textarea
                id="social-post-preview"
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
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] text-[#1C1917] dark:text-[#F5EDE0] text-xs font-medium hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedKey === 'link' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedKey === 'link' ? 'Link Copied' : 'Copy Platform Link'}
                </button>
                {supportsNativeShare && (
                  <button
                    type="button"
                    onClick={() => void handleNativeShare()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#9B1C1C] text-[#FBF9F5] text-xs font-medium hover:bg-[#7F1D1D] transition-colors whitespace-nowrap shrink-0"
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
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9B1C1C] dark:text-[#F87171] inline-flex items-center gap-1.5">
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
                      ? 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5]'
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
                      ? 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5]'
                      : 'text-[#44403C] dark:text-[#D1C6B5]'
                  }`}
                >
                  16:9
                </button>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-[#C7B89E] dark:border-[#49587B] bg-[#3A0B0B] shadow-sm">
              <canvas
                ref={canvasRef}
                className="w-full h-auto block"
                aria-label="Generated Muchilot Sangam social media share card preview"
              />
            </div>

            <button
              type="button"
              onClick={handleDownloadCard}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#9B1C1C] text-[#FBF9F5] text-sm font-medium hover:bg-[#7F1D1D] transition-colors shadow-xs"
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
          <p className="text-xs uppercase tracking-[0.16em] text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-1">
            3. Publish Everywhere
          </p>
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
            Share Across All Major Media Channels
          </h3>
          <p className="text-sm text-[#57534E] dark:text-[#ABA397] mt-1">
            Every link opens the official share composer pre-filled with your current message, Kavu
            details, and platform link.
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
                  <span className="p-2 rounded-lg bg-[#F4EFE6] dark:bg-[#131B2E] text-[#9B1C1C] dark:text-[#F87171] shrink-0">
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
          {COPY_FIRST_CHANNELS.map((ch) => (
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
            <p className="text-xs uppercase tracking-[0.16em] text-[#9B1C1C] dark:text-[#F87171] font-semibold inline-flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" />
              4. Live Open Community Feeds
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
              Connect Directly to Open Devotee Discussions
            </h3>
            <p className="text-sm text-[#57534E] dark:text-[#ABA397] leading-relaxed">
              Type any Kavu name, festival, or hashtag to jump directly into live public posts on
              open social media sites and connect with devotees worldwide.
            </p>
          </div>

          <div className="relative w-full lg:w-80 shrink-0">
            <Search className="w-4 h-4 text-[#57534E] dark:text-[#ABA397] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={discoveryQuery}
              onChange={(e) => setDiscoveryQuery(e.target.value)}
              placeholder="e.g. Karivellur Perumkaliyattam"
              aria-label="Search topic across open social media platforms"
              className="w-full pl-10 pr-3.5 py-2.5 rounded-lg text-sm bg-[#FFFFFF] dark:bg-[#12192B] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            'Muchilot Bhagavathi',
            'Karivellur Perumkaliyattam',
            'Muchilot Kavu Theyyam',
            'Perne Muchilot',
            'Thrikkarippur Muchilot',
            'Amme Bhagavathi Saranam',
          ].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setDiscoveryQuery(preset)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                discoveryQuery === preset
                  ? 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5]'
                  : 'bg-[#F4EFE6] dark:bg-[#131B2E] border border-[#D6CEBE] dark:border-[#344263] text-[#44403C] dark:text-[#D1C6B5] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70'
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
              className="p-4 rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/85 dark:bg-[#12192B]/85 hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 transition-colors flex flex-col justify-between gap-3"
            >
              <div className="space-y-1">
                <p className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-snug">
                  {feed.name}
                </p>
                <p className="text-xs text-[#57534E] dark:text-[#ABA397] leading-relaxed">{feed.description}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9B1C1C] dark:text-[#F87171]">
                Open Live Feed
                <ExternalLink className="w-3 h-3 shrink-0" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Verified Official Portals & Bring Your Kavu Channels Together */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 border-t border-[#E5DDD0] dark:border-[#26324E] pt-8">
        <div className="lg:col-span-7 space-y-4">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-1">
              Verified Official Hubs
            </p>
            <h3 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
              Official Portals &amp; Public Channels
            </h3>
            <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#ABA397] mt-1">
              Only verified public temple and foundation portals are listed below—no unverified or
              placeholder social media handles are shown.
            </p>
          </div>
          <div className="divide-y divide-[#E5DDD0] dark:divide-[#26324E] border-y border-[#E5DDD0] dark:border-[#26324E] rounded-xl overflow-hidden bg-[#FFFFFF]/80 dark:bg-[#12192B]/80">
            {VERIFIED_COMMUNITY_PORTALS.map((portal) => (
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
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9B1C1C] dark:text-[#F87171] hover:underline whitespace-nowrap shrink-0"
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
                Bring Every Kavu Together
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                List Your Kavu’s Official Social Channels
              </h3>
              <p className="text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">
                Does your ancestral Kavu committee or diaspora circle run an official YouTube live
                channel, Facebook page, Instagram handle, or WhatsApp announcement group? Share the
                verified link inside the community forum so devotees everywhere can follow from one
                common platform.
              </p>
            </div>
            <button
              type="button"
              onClick={onShareChannelInForum}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] text-sm font-medium hover:bg-[#332E2A] dark:hover:bg-[#304067] transition-colors"
            >
              <MessageSquarePlus className="w-4 h-4" />
              Post Your Official Channel in Forum
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
