import { useEffect, useMemo, useRef, useState } from 'react';
import QRCode from 'qrcode';
import {
  Check,
  Copy,
  Download,
  Hash,
  Mail,
  Megaphone,
  MessageCircle,
  QrCode,
  Send,
  Share2,
  Smartphone,
  Users,
} from 'lucide-react';
import type { AnyDeityRouteSlug } from './DeityPortalView';
import type { SanctuaryTempleEntry } from './MyPilgrimSanctuaryWidget';
import {
  DIRECT_SHARE_PLATFORMS,
  type CampaignLanguage,
  type SocialPlatformId,
} from '../data/socialConnectData';
import { buildSocialShareUrl, getSafeShareUrl } from '../utils/socialShareHelpers';
import {
  buildCampaignUrl,
  composeMarketingPost,
  MARKETING_HASHTAG_PACKS,
  MARKETING_TEMPLATES,
  type MarketingTemplateId,
} from '../utils/marketingCampaigns';
import { formatPlatformCount } from '../utils/platformStatsLogic';
import { usePilgrimProfile } from '../hooks/usePilgrimProfile';

type PosterFormat = 'square' | 'wide' | 'story';

const POSTER_DIMENSIONS: Record<PosterFormat, { width: number; height: number; label: string }> = {
  square: { width: 1080, height: 1080, label: 'Square 1080×1080 (Instagram / WhatsApp)' },
  wide: { width: 1200, height: 630, label: 'Wide 1200×630 (Facebook / LinkedIn / X)' },
  story: { width: 1080, height: 1920, label: 'Story 1080×1920 (Reels / Shorts / Status)' },
};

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

function getPlatformIcon(id: SocialPlatformId) {
  switch (id) {
    case 'whatsapp':
      return <MessageCircle className="w-3.5 h-3.5 shrink-0" />;
    case 'telegram':
      return <Send className="w-3.5 h-3.5 shrink-0" />;
    case 'email':
      return <Mail className="w-3.5 h-3.5 shrink-0" />;
    case 'sms':
      return <Smartphone className="w-3.5 h-3.5 shrink-0" />;
    default:
      return <Share2 className="w-3.5 h-3.5 shrink-0" />;
  }
}

interface PlatformMarketingKitProps {
  allTemples: ReadonlyArray<SanctuaryTempleEntry>;
  activeDevotees: number;
  totalVisits: number | null;
  onOpenDeity?: (slug: AnyDeityRouteSlug) => void;
  compact?: boolean;
}

export function PlatformMarketingKit({
  allTemples,
  activeDevotees,
  totalVisits,
  onOpenDeity,
  compact = false,
}: PlatformMarketingKitProps) {
  const { showMalayalam } = usePilgrimProfile();
  const [targetSlug, setTargetSlug] = useState<'home' | AnyDeityRouteSlug>('home');
  const [templateId, setTemplateId] = useState<MarketingTemplateId>('global-launch');
  const [language, setLanguage] = useState<CampaignLanguage>(showMalayalam ? 'Malayalam' : 'English');
  const [hashtagPackId, setHashtagPackId] = useState<string>('kerala-core');
  const [posterFormat, setPosterFormat] = useState<PosterFormat>('square');
  const [copiedKey, setCopiedKey] = useState<'post' | 'link' | 'tags' | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [canNativeShare, setCanNativeShare] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    setCanNativeShare(typeof navigator !== 'undefined' && typeof navigator.share === 'function');
  }, []);

  const baseOrigin = useMemo(() => {
    const safe = getSafeShareUrl();
    try {
      return new URL(safe).origin;
    } catch {
      return 'https://ais-pre-iclesxcl2qcsw3ohnuh3yr-236296110024.asia-northeast1.run.app';
    }
  }, []);

  const selectedTemple = useMemo(
    () => (targetSlug === 'home' ? null : allTemples.find((t) => t.slug === targetSlug) ?? null),
    [targetSlug, allTemples],
  );

  const targetDisplayName = selectedTemple ? selectedTemple.name : 'Gods world of Kerala';

  const template = useMemo(
    () => MARKETING_TEMPLATES.find((t) => t.id === templateId) ?? MARKETING_TEMPLATES[0],
    [templateId],
  );

  const activeTags = useMemo(
    () =>
      MARKETING_HASHTAG_PACKS.find((p) => p.id === hashtagPackId)?.tags ??
      template.hashtags,
    [hashtagPackId, template],
  );

  const canonicalTargetUrl = useMemo(
    () =>
      buildCampaignUrl(baseOrigin, {
        utmSource: 'share',
        utmMedium: 'social',
        utmCampaign: selectedTemple ? `temple_${selectedTemple.slug}` : 'kerala_launch',
      }),
    [baseOrigin, selectedTemple],
  );

  const postText = useMemo(
    () =>
      composeMarketingPost({
        template,
        language,
        targetName: targetDisplayName,
        shareUrl: canonicalTargetUrl,
        customTags: activeTags,
      }),
    [template, language, targetDisplayName, canonicalTargetUrl, activeTags],
  );

  const qrUrl = useMemo(
    () =>
      buildCampaignUrl(baseOrigin, {
        utmSource: 'qr_poster',
        utmMedium: 'print_or_status',
        utmCampaign: selectedTemple ? `temple_${selectedTemple.slug}` : 'temple_notice',
      }),
    [baseOrigin, selectedTemple],
  );

  // Generate crisp QR data URL for preview & standalone download
  useEffect(() => {
    let active = true;
    void QRCode.toDataURL(qrUrl, {
      width: 480,
      margin: 2,
      color: {
        dark: '#3A0B0B',
        light: '#FBF9F5',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });
    return () => {
      active = false;
    };
  }, [qrUrl]);

  // Render live downloadable PNG marketing poster with embedded scannable QR code
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { width, height } = POSTER_DIMENSIONS[posterFormat];
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const bg = ctx.createLinearGradient(0, 0, width, height);
    bg.addColorStop(0, '#4A0D0D');
    bg.addColorStop(0.52, '#8A1414');
    bg.addColorStop(1, '#2D0A0A');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    const glow = ctx.createRadialGradient(width * 0.5, height * 0.22, 24, width * 0.5, height * 0.22, width * 0.58);
    glow.addColorStop(0, 'rgba(252, 211, 77, 0.28)');
    glow.addColorStop(1, 'rgba(252, 211, 77, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    const pad = posterFormat === 'wide' ? 32 : 46;
    ctx.strokeStyle = 'rgba(253, 230, 138, 0.55)';
    ctx.lineWidth = 3;
    ctx.strokeRect(pad, pad, width - pad * 2, height - pad * 2);

    ctx.strokeStyle = 'rgba(253, 230, 138, 0.24)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(pad + 14, pad + 14, width - (pad + 14) * 2, height - (pad + 14) * 2);

    const headlineText = template.headline[language].replace('{TARGET}', targetDisplayName);
    const bodyText = template.body[language];
    const displayHost = baseOrigin.replace(/^https?:\/\//i, '').replace(/\/$/, '');

    if (posterFormat === 'wide') {
      // Two-column landscape banner: copy on left, scannable QR card on right
      const leftX = pad + 56;
      const maxLeftW = width - 420;
      ctx.textAlign = 'left';

      ctx.fillStyle = '#FDE68A';
      ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`GODS WORLD OF KERALA  ·  ${allTemples.length} TEMPLE PORTALS`, leftX, 118);

      ctx.fillStyle = '#FBF9F5';
      ctx.font = '600 44px "Cormorant Garamond", Georgia, serif';
      const lines = wrapCanvasText(ctx, headlineText, maxLeftW, 3);
      lines.forEach((line, idx) => {
        ctx.fillText(line, leftX, 194 + idx * 54);
      });

      ctx.fillStyle = 'rgba(251, 249, 245, 0.88)';
      ctx.font = '400 20px "Plus Jakarta Sans", sans-serif';
      const bodyLines = wrapCanvasText(ctx, bodyText, maxLeftW, 3);
      const bodyStart = 194 + lines.length * 54 + 34;
      bodyLines.forEach((line, idx) => {
        ctx.fillText(line, leftX, bodyStart + idx * 29);
      });

      ctx.fillStyle = '#FDE68A';
      ctx.font = '500 17px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(activeTags.slice(0, 4).join('  '), leftX, height - 108);

      ctx.fillStyle = 'rgba(251, 249, 245, 0.78)';
      ctx.font = '500 16px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(displayHost, leftX, height - 74);

      if (qrDataUrl) {
        const qrImg = new Image();
        qrImg.onload = () => {
          const qrBox = 230;
          const qx = width - pad - qrBox - 52;
          const qy = (height - qrBox) / 2 - 14;
          ctx.fillStyle = '#FBF9F5';
          ctx.fillRect(qx - 14, qy - 14, qrBox + 28, qrBox + 62);
          ctx.drawImage(qrImg, qx, qy, qrBox, qrBox);
          ctx.textAlign = 'center';
          ctx.fillStyle = '#3A0B0B';
          ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
          ctx.fillText('SCAN TO OPEN FREE', qx + qrBox / 2, qy + qrBox + 28);
        };
        qrImg.src = qrDataUrl;
      }
    } else {
      // Centered square & vertical story poster layout
      const cx = width / 2;
      const isStory = posterFormat === 'story';
      const innerW = width - pad * 2 - 112;
      ctx.textAlign = 'center';

      ctx.fillStyle = '#FDE68A';
      ctx.font = `600 ${isStory ? 26 : 22}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText(
        `GODS WORLD OF KERALA  ·  ${allTemples.length} PORTALS`,
        cx,
        isStory ? 196 : 158,
      );

      ctx.fillStyle = '#FCD34D';
      ctx.font = `500 ${isStory ? 22 : 18}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText(template.labelEn.toUpperCase(), cx, isStory ? 258 : 210);

      ctx.fillStyle = '#FBF9F5';
      ctx.font = `600 ${isStory ? 72 : 58}px "Cormorant Garamond", Georgia, serif`;
      const hLines = wrapCanvasText(ctx, headlineText, innerW, isStory ? 4 : 3);
      const hStart = isStory ? 390 : 300;
      const hStep = isStory ? 88 : 70;
      hLines.forEach((line, idx) => {
        ctx.fillText(line, cx, hStart + idx * hStep);
      });

      ctx.fillStyle = 'rgba(251, 249, 245, 0.9)';
      ctx.font = `400 ${isStory ? 30 : 24}px "Plus Jakarta Sans", sans-serif`;
      const bLines = wrapCanvasText(ctx, bodyText, innerW, isStory ? 5 : 3);
      const bStart = hStart + hLines.length * hStep + (isStory ? 68 : 34);
      const bStep = isStory ? 44 : 34;
      bLines.forEach((line, idx) => {
        ctx.fillText(line, cx, bStart + idx * bStep);
      });

      if (qrDataUrl) {
        const qrImg = new Image();
        qrImg.onload = () => {
          const qrSize = isStory ? 360 : 220;
          const qx = cx - qrSize / 2;
          const qy = isStory ? height - 670 : height - 385;
          ctx.fillStyle = '#FBF9F5';
          ctx.fillRect(qx - 18, qy - 18, qrSize + 36, qrSize + 72);
          ctx.drawImage(qrImg, qx, qy, qrSize, qrSize);
          ctx.fillStyle = '#3A0B0B';
          ctx.font = `700 ${isStory ? 22 : 17}px "Plus Jakarta Sans", sans-serif`;
          ctx.fillText('SCAN TO VISIT FREE', cx, qy + qrSize + 32);
        };
        qrImg.src = qrDataUrl;
      }

      ctx.fillStyle = 'rgba(253, 230, 138, 0.88)';
      ctx.font = `500 ${isStory ? 24 : 19}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText(activeTags.slice(0, 4).join('   '), cx, height - (isStory ? 185 : 108));

      ctx.fillStyle = 'rgba(251, 249, 245, 0.78)';
      ctx.font = `500 ${isStory ? 22 : 17}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText(displayHost, cx, height - (isStory ? 132 : 76));
    }
  }, [posterFormat, template, language, targetDisplayName, allTemples.length, activeTags, baseOrigin, qrDataUrl]);

  const handleCopy = async (key: 'post' | 'link' | 'tags', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // clipboard blocked
    }
  };

  const handleNativeShare = async () => {
    if (!canNativeShare) return;
    try {
      await navigator.share({
        title: `${targetDisplayName} — Gods world of Kerala`,
        text: postText,
        url: canonicalTargetUrl,
      });
    } catch {
      // user cancelled share sheet
    }
  };

  const handleDownloadPoster = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `sacred-kerala-${targetSlug}-${posterFormat}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleDownloadQrOnly = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.download = `sacred-kerala-qr-${targetSlug}.png`;
    link.href = qrDataUrl;
    link.click();
  };

  return (
    <div id={compact ? undefined : 'reach-marketing'} className={compact ? 'space-y-5' : 'pt-4 space-y-6'}>
      {/* Header + Real Community Reach */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9B1C1C] dark:text-[#FDE68A]">
            <Megaphone className="w-3.5 h-3.5" />
            {showMalayalam ? 'ഓൺലൈൻ പ്രചാരണവും പങ്കിടലും' : 'Online Reach & Marketing Kit'}
          </p>
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
            {showMalayalam
              ? 'എല്ലാ ഓൺലൈൻ പ്ലാറ്റ്ഫോമുകളിലും ഈ പേജുകൾ എത്തിക്കൂ'
              : 'Share & Promote All 52 Pages Across Every Online Platform'}
          </h3>
          <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#ABA397] leading-relaxed">
            Pick any temple page, generate a ready-made English or Malayalam post with campaign
            links, download a scannable QR poster for Instagram, YouTube Shorts, WhatsApp Status, or
            temple notice boards, and share across 14 online platforms.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="px-3.5 py-2 rounded-xl border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF]/90 dark:bg-[#12192B]/90 flex items-center gap-2">
            <Users className="w-4 h-4 text-[#14532D] dark:text-[#86EFAC] shrink-0" />
            <div className="leading-tight">
              <p className="text-sm font-semibold text-[#1C1917] dark:text-[#F5EDE0] tabular-nums">
                {formatPlatformCount(activeDevotees)}
              </p>
              <p className="text-[10px] text-[#57534E] dark:text-[#ABA397]">Active now</p>
            </div>
          </div>
          {totalVisits !== null && (
            <div className="px-3.5 py-2 rounded-xl border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF]/90 dark:bg-[#12192B]/90 flex items-center gap-2">
              <div className="leading-tight">
                <p className="text-sm font-semibold text-[#1C1917] dark:text-[#F5EDE0] tabular-nums">
                  {formatPlatformCount(totalVisits)}
                </p>
                <p className="text-[10px] text-[#57534E] dark:text-[#ABA397]">Total visits</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Controls + Live Poster Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Campaign Composer */}
        <div className="lg:col-span-7 h-full flex flex-col justify-between gap-4 rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/90 dark:bg-[#12192B]/90 p-4 sm:p-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="marketing-target-page"
                className="block text-[11px] font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#ABA397] mb-1"
              >
                Page to Promote
              </label>
              <select
                id="marketing-target-page"
                value={targetSlug}
                onChange={(e) => setTargetSlug(e.target.value as 'home' | AnyDeityRouteSlug)}
                className="w-full px-3 py-2 rounded-lg text-xs bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
              >
                <option value="home">Main Portal — All {allTemples.length} Kerala Pages</option>
                {allTemples.map((t) => (
                  <option key={t.slug} value={t.slug}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="marketing-template"
                className="block text-[11px] font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#ABA397] mb-1"
              >
                Message Style
              </label>
              <select
                id="marketing-template"
                value={templateId}
                onChange={(e) => setTemplateId(e.target.value as MarketingTemplateId)}
                className="w-full px-3 py-2 rounded-lg text-xs bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
              >
                {MARKETING_TEMPLATES.map((tpl) => (
                  <option key={tpl.id} value={tpl.id}>
                    {language === 'Malayalam' ? tpl.labelMl : tpl.labelEn} — {tpl.bestFor}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-lg border border-[#D6CEBE] dark:border-[#344263] overflow-hidden">
              {(['English', 'Malayalam'] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLanguage(lang)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                    language === lang
                      ? 'bg-[#9B1C1C] text-[#FFFFFF]'
                      : 'bg-[#FBF9F5] dark:bg-[#0C111E] text-[#44403C] dark:text-[#D1C6B5] hover:text-[#1C1917]'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <Hash className="w-3.5 h-3.5 text-[#57534E] dark:text-[#ABA397]" />
              {MARKETING_HASHTAG_PACKS.map((pack) => (
                <button
                  key={pack.id}
                  type="button"
                  onClick={() => setHashtagPackId(pack.id)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors ${
                    hashtagPackId === pack.id
                      ? 'border-[#B45309] bg-[#FEF3C7] dark:bg-[#33240B] text-[#92400E] dark:text-[#FDE68A]'
                      : 'border-[#E5DDD0] dark:border-[#26324E] text-[#57534E] dark:text-[#ABA397] hover:border-[#C7B89E]'
                  }`}
                >
                  {pack.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="marketing-post-preview" className="sr-only">
              Ready-to-post promotional caption
            </label>
            <textarea
              id="marketing-post-preview"
              readOnly
              value={postText}
              rows={6}
              className="w-full p-3 rounded-lg text-xs leading-relaxed bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] resize-none focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void handleCopy('post', postText)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1C1917] dark:bg-[#F59E0B] text-[#FFFFFF] dark:text-[#0C111E] text-xs font-medium hover:opacity-90 transition-opacity"
            >
              {copiedKey === 'post' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedKey === 'post' ? 'Caption Copied' : 'Copy Post Caption'}
            </button>

            <button
              type="button"
              onClick={() => void handleCopy('link', canonicalTargetUrl)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6] dark:bg-[#17213A] text-[#1C1917] dark:text-[#F5EDE0] text-xs font-medium hover:border-[#9B1C1C] transition-colors"
            >
              {copiedKey === 'link' ? <Check className="w-3.5 h-3.5 text-[#14532D]" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedKey === 'link' ? 'Link Copied' : 'Copy Tracked Link'}
            </button>

            <button
              type="button"
              onClick={() => void handleCopy('tags', activeTags.join(' '))}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF] dark:bg-[#12192B] text-[#44403C] dark:text-[#D1C6B5] text-xs font-medium hover:border-[#9B1C1C] transition-colors"
            >
              {copiedKey === 'tags' ? <Check className="w-3.5 h-3.5 text-[#14532D]" /> : <Hash className="w-3.5 h-3.5" />}
              {copiedKey === 'tags' ? 'Tags Copied' : 'Copy Hashtags'}
            </button>

            {canNativeShare && (
              <button
                type="button"
                onClick={() => void handleNativeShare()}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#14532D] text-[#FFFFFF] text-xs font-medium hover:opacity-90 transition-opacity"
              >
                <Share2 className="w-3.5 h-3.5" />
                Share via Phone
              </button>
            )}

            {selectedTemple && onOpenDeity && (
              <button
                type="button"
                onClick={() => onOpenDeity(selectedTemple.slug)}
                className="ml-auto text-xs font-medium text-[#9B1C1C] dark:text-[#FDE68A] hover:underline"
              >
                Open Page
              </button>
            )}
          </div>
        </div>

        {/* Right: Downloadable QR Poster Generator */}
        <div className="lg:col-span-5 h-full flex flex-col justify-between gap-3 rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/90 dark:bg-[#12192B]/90 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
              <QrCode className="w-3.5 h-3.5 text-[#9B1C1C] dark:text-[#FDE68A]" />
              Shareable QR Poster
            </p>
            <div className="flex items-center gap-1">
              {(['square', 'wide', 'story'] as const).map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setPosterFormat(fmt)}
                  className={`px-2 py-1 rounded text-[10px] font-semibold uppercase border transition-colors ${
                    posterFormat === fmt
                      ? 'bg-[#9B1C1C] text-[#FFFFFF] border-[#9B1C1C]'
                      : 'border-[#D6CEBE] dark:border-[#344263] text-[#57534E] dark:text-[#ABA397]'
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-lg overflow-hidden border border-[#E5DDD0] dark:border-[#26324E] bg-[#2D0A0A] flex items-center justify-center">
            <canvas
              ref={canvasRef}
              className="w-full h-auto max-h-64 object-contain"
              aria-label="Preview of downloadable social media marketing poster with QR code"
            />
          </div>

          <p className="text-[11px] text-[#57534E] dark:text-[#ABA397]">
            {POSTER_DIMENSIONS[posterFormat].label}
          </p>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleDownloadPoster}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#9B1C1C] dark:bg-[#B45309] text-[#FFFFFF] text-xs font-medium hover:opacity-90 transition-opacity"
            >
              <Download className="w-3.5 h-3.5" />
              Download Poster PNG
            </button>
            <button
              type="button"
              onClick={handleDownloadQrOnly}
              disabled={!qrDataUrl}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#17213A] text-[#1C1917] dark:text-[#F5EDE0] text-xs font-medium hover:border-[#9B1C1C] transition-colors disabled:opacity-50"
            >
              <QrCode className="w-3.5 h-3.5" />
              QR Only
            </button>
          </div>
        </div>
      </div>

      {/* Direct Share Grid Across All 14 Online Platforms */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#ABA397]">
            Direct One-Click Publishing ({DIRECT_SHARE_PLATFORMS.length} Platforms)
          </p>
          <p className="text-[11px] text-[#57534E] dark:text-[#ABA397]">
            Each link automatically carries its platform UTM tag for reach tracking
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2">
          {DIRECT_SHARE_PLATFORMS.map((platform) => {
            const platformUrl = buildCampaignUrl(baseOrigin, {
              utmSource: platform.id,
              utmMedium: 'social',
              utmCampaign: selectedTemple ? `temple_${selectedTemple.slug}` : 'kerala_launch',
            });
            const platformMsg = composeMarketingPost({
              template,
              language,
              targetName: targetDisplayName,
              shareUrl: platformUrl,
              customTags: activeTags,
            });
            const href = buildSocialShareUrl(platform.id, {
              title: template.headline[language].replace('{TARGET}', targetDisplayName),
              message: platformMsg,
              url: platformUrl,
            });
            return (
              <a
                key={platform.id}
                href={href}
                target={platform.id === 'email' || platform.id === 'sms' ? undefined : '_blank'}
                rel={platform.id === 'email' || platform.id === 'sms' ? undefined : 'noopener noreferrer'}
                className={`brass-lamp-card rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/90 dark:bg-[#12192B]/90 px-3 py-2.5 flex flex-col gap-1 text-[#1C1917] dark:text-[#F5EDE0] transition-colors ${platform.accentClass}`}
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                  {getPlatformIcon(platform.id)}
                  <span className="truncate">{platform.name}</span>
                </span>
                <span className="text-[10px] text-[#57534E] dark:text-[#ABA397] truncate">
                  {platform.tagline}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
