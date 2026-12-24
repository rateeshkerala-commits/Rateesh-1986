import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  Check,
  Compass,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Flame,
  Globe,
  Hash,
  Mail,
  MapPin,
  Phone,
  Search,
  Share2,
} from 'lucide-react';
import type { DeityPageConfig, DeityPageSlug } from '../data/deityPagesData';
import { KERALA_DEVASWOM_BOARDS } from '../data/keralaDeitiesData';
import type { LocalDeityPageSlug } from '../data/localKeralaDeitiesData';
import type { KannurTemplePageSlug } from '../data/kannurTemplesData';
import {
  DIRECT_SHARE_PLATFORMS,
  OPEN_SOCIAL_DISCOVERY_FEEDS,
  type CampaignLanguage,
} from '../data/socialConnectData';
import type { ForumLanguage } from '../lib/firebase';
import {
  buildOpenDiscoveryUrl,
  buildSocialShareUrl,
  formatCampaignMessage,
  getSafeShareUrl,
} from '../utils/socialShareHelpers';
import { SacredImage } from './SacredImage';

export type AnyDeityRouteSlug =
  | 'muchilot'
  | 'ayyappa'
  | 'kerala'
  | DeityPageSlug
  | LocalDeityPageSlug
  | KannurTemplePageSlug;

type SectionTab = 'overview' | 'directory' | 'sources' | 'social';

function toTelHref(phone: string): string {
  return `tel:${phone.replace(/[^+\d]/g, '')}`;
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number,
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (ctx.measureText(next).width <= maxWidth) cur = next;
    else {
      if (cur) lines.push(cur);
      cur = w;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (cur && lines.length < maxLines) lines.push(cur);
  return lines;
}

function drawDeityShareCard(
  canvas: HTMLCanvasElement,
  opts: {
    config: DeityPageConfig;
    category: string;
    headline: string;
    hashtags: ReadonlyArray<string>;
    shareUrl: string;
  },
) {
  const width = 1080;
  const height = 1080;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const { theme } = opts.config;
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, theme.cardStart);
  bg.addColorStop(0.55, theme.cardMid);
  bg.addColorStop(1, theme.cardEnd);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  const glow = ctx.createRadialGradient(540, 260, 24, 540, 260, 560);
  glow.addColorStop(0, `rgba(${theme.glowRgb}, 0.25)`);
  glow.addColorStop(1, `rgba(${theme.glowRgb}, 0)`);
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = 'rgba(253, 230, 138, 0.55)';
  ctx.lineWidth = 3;
  ctx.strokeRect(48, 48, 984, 984);
  ctx.strokeStyle = 'rgba(253, 230, 138, 0.22)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(62, 62, 956, 956);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#FDE68A';
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(opts.config.cardBannerLine, 540, 165);

  ctx.fillStyle = '#F59E0B';
  ctx.beginPath();
  ctx.arc(540, 210, 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FCD34D';
  ctx.font = '600 21px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(opts.category, 540, 285);

  ctx.fillStyle = '#FBF9F5';
  ctx.font = '600 58px "Cormorant Garamond", Georgia, serif';
  const lines = wrapText(ctx, opts.headline, 860, 4);
  lines.forEach((line, i) => ctx.fillText(line, 540, 390 + i * 74));

  ctx.fillStyle = '#FEF3C7';
  ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(opts.config.cardFooterLine, 540, 770);

  if (opts.hashtags.length > 0) {
    ctx.fillStyle = 'rgba(253, 230, 138, 0.85)';
    ctx.font = '500 21px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(opts.hashtags.slice(0, 4).join('   '), 540, 900);
  }

  ctx.fillStyle = 'rgba(251, 249, 245, 0.8)';
  ctx.font = '500 21px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(opts.shareUrl.replace(/^https?:\/\//i, '').replace(/\/$/, ''), 540, 955);
}

interface DeityPortalViewProps {
  config: DeityPageConfig;
  preferredLanguage: ForumLanguage;
  onChangeLanguage: (lang: ForumLanguage) => void;
  onNavigateRoute: (route: AnyDeityRouteSlug) => void;
}

export function DeityPortalView({
  config,
  preferredLanguage,
  onChangeLanguage,
  onNavigateRoute,
}: DeityPortalViewProps) {
  const [sectionTab, setSectionTab] = useState<SectionTab>('overview');
  const [guideGroup, setGuideGroup] = useState<string>('All');
  const [selectedGuideNum, setSelectedGuideNum] = useState<number>(config.guideItems[0]?.number ?? 1);
  const [searchQuery, setSearchQuery] = useState('');

  // Social Connect state synced with global language
  const [templateId, setTemplateId] = useState<string>(config.templates[0].id);
  const [campaignLang, setCampaignLang] = useState<CampaignLanguage>(
    preferredLanguage === 'Malayalam' ? 'Malayalam' : 'English',
  );
  const [selectedTags, setSelectedTags] = useState<string[]>([...config.templates[0].defaultHashtags]);
  const [discoveryQuery, setDiscoveryQuery] = useState(config.defaultDiscoveryQuery);
  const [copiedKey, setCopiedKey] = useState<'post' | 'link' | null>(null);
  const [showMalayalamScript, setShowMalayalamScript] = useState<boolean>(() => {
    if (preferredLanguage === 'Malayalam') return true;
    try {
      const saved = window.localStorage.getItem('sacred_malayalam_script_v1');
      return saved === null ? true : JSON.parse(saved) === true;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (preferredLanguage === 'Malayalam') {
      setShowMalayalamScript(true);
    }
  }, [preferredLanguage]);

  const toggleMalayalamScript = () => {
    setShowMalayalamScript((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem('sacred_malayalam_script_v1', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Reset per-deity local state whenever the user switches to a different god's page
  useEffect(() => {
    setSectionTab('overview');
    setGuideGroup('All');
    setSelectedGuideNum(config.guideItems[0]?.number ?? 1);
    setSearchQuery('');
    setTemplateId(config.templates[0].id);
    setSelectedTags([...config.templates[0].defaultHashtags]);
    setDiscoveryQuery(config.defaultDiscoveryQuery);
    setCopiedKey(null);
  }, [config]);

  useEffect(() => {
    setCampaignLang(preferredLanguage === 'Malayalam' ? 'Malayalam' : 'English');
  }, [preferredLanguage]);

  const shareUrl = useMemo(() => {
    const base = getSafeShareUrl();
    const root = base.split('#')[0].replace(/\/$/, '');
    return `${root}/#/${config.slug}`;
  }, [config.slug]);

  const invocation = config.invocations[preferredLanguage] ?? config.invocations.English;

  const visibleGuideItems =
    guideGroup === 'All'
      ? config.guideItems
      : config.guideItems.filter((item) => item.group === guideGroup);

  const activeGuideItem =
    config.guideItems.find((item) => item.number === selectedGuideNum) ?? config.guideItems[0];

  const governingBoards = useMemo(
    () => KERALA_DEVASWOM_BOARDS.filter((b) => config.governingBoardIds.includes(b.id as 'tdb' | 'cdb' | 'mdb' | 'guruvayur')),
    [config.governingBoardIds],
  );

  const filteredTemples = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return config.temples;
    return config.temples.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.role.toLowerCase().includes(q) ||
        t.locality.toLowerCase().includes(q) ||
        t.district.toLowerCase().includes(q) ||
        t.board.toLowerCase().includes(q) ||
        t.phones.join(' ').toLowerCase().includes(q),
    );
  }, [config.temples, searchQuery]);

  const activeTemplate = useMemo(
    () => config.templates.find((t) => t.id === templateId) ?? config.templates[0],
    [config.templates, templateId],
  );

  const postText = useMemo(
    () =>
      formatCampaignMessage({
        headline: activeTemplate.headline[campaignLang],
        body: activeTemplate.body[campaignLang],
        kavuName: config.wordmark,
        location: config.headerSummary,
        dates: 'Verified Official Guide & Heritage',
        hashtags: selectedTags,
        shareUrl,
      }),
    [activeTemplate, campaignLang, config.wordmark, config.headerSummary, selectedTags, shareUrl],
  );

  useEffect(() => {
    if (sectionTab !== 'social' || !canvasRef.current) return;
    drawDeityShareCard(canvasRef.current, {
      config,
      category: activeTemplate.category,
      headline: activeTemplate.headline[campaignLang],
      hashtags: selectedTags,
      shareUrl,
    });
  }, [sectionTab, config, activeTemplate, campaignLang, selectedTags, shareUrl]);

  const copyToClipboard = async (key: 'post' | 'link', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((c) => (c === key ? null : c)), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const downloadCard = () => {
    if (!canvasRef.current) return;
    const a = document.createElement('a');
    a.download = `${config.slug}-${activeTemplate.id}.png`;
    a.href = canvasRef.current.toDataURL('image/png');
    a.click();
  };

  const accentBgStyle = { backgroundColor: config.theme.primary, color: '#FBF9F5' };
  const accentTextStyle = { color: config.theme.primary };

  const indexCards: {
    id: SectionTab;
    index: string;
    title: string;
    desc: string;
  }[] = [
    {
      id: 'overview',
      index: '01 · Guide',
      title: 'Sacred Guide',
      desc: `${config.guideItems.length} curated traditions, lineage & ritual heritage`,
    },
    {
      id: 'directory',
      index: '02 · Temples',
      title: 'Temples & Boards',
      desc: `${config.temples.length} verified official contact${config.temples.length === 1 ? '' : 's'} & board info`,
    },
    {
      id: 'sources',
      index: '03 · Sources',
      title: 'Sources & Books',
      desc: `${config.sources.length} official portal${config.sources.length === 1 ? '' : 's'} & ${config.books.length} reference work${config.books.length === 1 ? '' : 's'}`,
    },
    {
      id: 'social',
      index: '04 · Connect',
      title: 'Social Connect',
      desc: '1080×1080 share card, 14 platforms & open feeds',
    },
  ];

  return (
    <div className="space-y-16 lg:space-y-20">
      {/* Compact Breadcrumb Back to Gods of Kerala Directory */}
      <div className="pt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        <button
          type="button"
          onClick={() => onNavigateRoute('kerala')}
          className="inline-flex items-center gap-1.5 font-medium text-[#44403C] dark:text-[#D1C6B5] hover:text-[#1C1917] dark:hover:text-[#FFFBEB] transition-colors whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Gods of Kerala Directory
        </button>
        <span className="text-[#57534E] dark:text-[#ABA397]">{config.heroEyebrow}</span>
      </div>

      {/* Hero Exhibition Split — Aligned with Muchilot Bhagavathi Amma */}
      <section className="-mt-8 lg:-mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7 min-w-0 flex flex-col justify-between py-2">
            <div>
              <p
                className="text-xs uppercase tracking-[0.18em] font-semibold mb-4"
                style={accentTextStyle}
              >
                {invocation}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.08] tracking-tight text-[#1C1917] dark:text-[#F5EDE0] text-balance mb-6">
                {config.heroTitle}
              </h1>
              <p className="text-base sm:text-lg text-[#44403C] dark:text-[#D1C6B5] leading-relaxed max-w-2xl mb-6">
                {config.heroDescription}
              </p>
              <p className="text-sm text-[#57534E] dark:text-[#ABA397] leading-relaxed max-w-2xl mb-8">
                {config.headerSummary}. Always confirm festival dates, darshan schedules, and
                vazhipadu offerings directly with the official temple or Devaswom Board listed on
                this page.
              </p>
            </div>

            <div className="w-full flex flex-wrap items-center gap-3 pt-5 border-t border-[#E5DDD0] dark:border-[#26324E]">
              <button
                type="button"
                onClick={() => setSectionTab('overview')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] text-sm font-medium hover:bg-[#332E2A] dark:hover:bg-[#304067] shadow-sm transition-all duration-200 whitespace-nowrap"
              >
                Explore Sacred Guide
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => setSectionTab('social')}
                style={accentBgStyle}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-medium hover:opacity-90 shadow-sm transition-all duration-200 whitespace-nowrap"
              >
                <Flame className="w-4 h-4 shrink-0" />
                Social Connect &amp; Share
              </button>
              <button
                type="button"
                onClick={() => setSectionTab('directory')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6] dark:bg-[#131B2E] text-[#1C1917] dark:text-[#F5EDE0] text-sm font-medium hover:border-[#1C1917] dark:hover:border-[#FCD34D]/60 hover:bg-[#EDE4D5] dark:hover:bg-[#212E4D] transition-all duration-200 whitespace-nowrap"
              >
                Verified Contacts ({config.temples.length})
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 min-w-0 flex flex-col">
            <SacredImage
              src={config.heroImage}
              alt={config.heroImageAlt}
              caption={`Fig. 1 — ${config.heroImageCaption}`}
              aspectClass="aspect-[3/4]"
              className="w-full flex flex-col"
            />
          </div>
        </div>

        {/* 4-Column Navigation Index Strip — Aligned with Muchilot Bhagavathi Amma */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 rounded-xl overflow-hidden border border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 shadow-[0_6px_24px_-12px_rgba(28,25,23,0.1)] divide-y sm:divide-y-0 sm:divide-x divide-[#E5DDD0] dark:divide-[#26324E]">
          {indexCards.map((card) => {
            const active = sectionTab === card.id;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => setSectionTab(card.id)}
                style={active ? { boxShadow: `inset 0 3px 0 0 ${config.theme.primary}` } : undefined}
                className={`text-left p-5 sm:p-6 transition-colors group flex flex-col justify-between gap-2 ${
                  active ? 'bg-[#FFFFFF]/80 dark:bg-[#12192B]/80' : 'hover:bg-[#EBE3D5]/80 dark:hover:bg-[#1E2A45]/80'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <p className="text-xs font-semibold tabular-nums" style={accentTextStyle}>
                      {card.index}
                    </p>
                    <ArrowUpRight
                      className="w-4 h-4 opacity-55 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                      style={accentTextStyle}
                    />
                  </div>
                  <p className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] transition-colors">
                    {card.title}
                  </p>
                </div>
                <p className="text-xs text-[#57534E] dark:text-[#ABA397] leading-relaxed">{card.desc}</p>
              </button>
            );
          })}
        </div>

        {/* Quiet Official Guidance Banner — Matching Muchilot's Sanctuary Banner */}
        <div className="mt-6 rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider" style={accentTextStyle}>
              {config.cardBannerLine}
            </p>
            <h2 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
              {config.officialGuidanceTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#44403C] dark:text-[#D1C6B5] max-w-2xl">
              {config.officialGuidanceBody}
            </p>
          </div>
          <a
            href={config.primaryPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] text-xs sm:text-sm font-medium hover:bg-[#332E2A] dark:hover:bg-[#304067] transition-colors whitespace-nowrap shrink-0 self-start md:self-center"
          >
            {config.primaryPortalLabel}
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      {/* SECTION: SACRED OVERVIEW & INTERACTIVE GUIDE */}
      {sectionTab === 'overview' && (
        <div className="space-y-16 lg:space-y-20">
          {/* Charter / Heritage Split — Aligned with Muchilot's Unity Charter */}
          <section className="border-t border-[#E5DDD0] dark:border-[#26324E] pt-12 lg:pt-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="text-xs uppercase tracking-widest font-semibold mb-2" style={accentTextStyle}>
                  {config.guideKicker}
                </p>
                <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] mb-5 text-balance">
                  {config.guideTitle}
                </h2>
                <p className="text-sm sm:text-base text-[#44403C] dark:text-[#D1C6B5] leading-relaxed mb-8">
                  {config.guideDescription}
                </p>

                <blockquote className="py-6 border-y border-[#D6CEBE] dark:border-[#344263] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="text-[11px] uppercase tracking-[0.14em] font-semibold"
                      style={accentTextStyle}
                    >
                      Sacred Invocation &amp; Mantra
                    </span>
                    <button
                      type="button"
                      aria-pressed={showMalayalamScript}
                      onClick={toggleMalayalamScript}
                      style={
                        showMalayalamScript
                          ? { backgroundColor: config.theme.primary, borderColor: config.theme.primary }
                          : undefined
                      }
                      className={`px-2.5 py-1 rounded-md border text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                        showMalayalamScript
                          ? 'text-[#FBF9F5]'
                          : 'bg-[#FBF9F5] dark:bg-[#0C111E] border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#1C1917] dark:hover:border-[#FCD34D]/60'
                      }`}
                    >
                      {showMalayalamScript ? 'മലയാളം ലിപി ✓' : 'Read in മലയാളം'}
                    </button>
                  </div>
                  {showMalayalamScript ? (
                    <div className="space-y-1.5">
                      <p className="font-[var(--font-malayalam)] text-2xl text-[#1C1917] dark:text-[#F5EDE0] leading-relaxed">
                        “{config.invocations.Malayalam}”
                      </p>
                      <p className="font-serif italic text-base text-[#57534E] dark:text-[#ABA397]">
                        {config.invocations.English}
                      </p>
                    </div>
                  ) : (
                    <p className="font-serif italic text-2xl text-[#1C1917] dark:text-[#F5EDE0] leading-snug">
                      “{invocation}”
                    </p>
                  )}
                  <footer className="text-xs text-[#57534E] dark:text-[#ABA397]">
                    {config.cardFooterLine}
                  </footer>
                </blockquote>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {config.guideItems.map((item) => {
                  const active = item.number === selectedGuideNum;
                  return (
                    <button
                      key={item.number}
                      type="button"
                      onClick={() => setSelectedGuideNum(item.number)}
                      style={active ? { borderColor: config.theme.primary } : undefined}
                      className="text-left p-6 rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/75 dark:bg-[#12192B]/75 hover:bg-[#FFFFFF] dark:hover:bg-[#182138] hover:border-[#C7B89E] dark:hover:border-[#53648D] hover:shadow-[0_10px_28px_-14px_rgba(28,25,23,0.16)] transition-all duration-200 flex flex-col justify-between"
                    >
                      <div>
                        <span
                          className="text-xs font-semibold tabular-nums block mb-2"
                          style={accentTextStyle}
                        >
                          {String(item.number).padStart(2, '0')} · {item.group}
                        </span>
                        <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] mb-2">
                          {item.name}
                        </h3>
                        <p className="text-sm text-[#57534E] dark:text-[#ABA397] leading-relaxed">{item.meaning}</p>
                      </div>
                      {item.subtitle && (
                        <p className="text-xs font-medium mt-4 pt-3 border-t border-[#E5DDD0] dark:border-[#26324E] text-[#44403C] dark:text-[#D1C6B5]">
                          {item.subtitle}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Interactive Tabbed Showcase — Aligned with Muchilot's Three Pillars */}
          <section className="border-t border-[#E5DDD0] dark:border-[#26324E] pt-12 lg:pt-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
              <div>
                <p className="text-xs uppercase tracking-widest font-semibold mb-2" style={accentTextStyle}>
                  Living Tradition
                </p>
                <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                  Explore by Sacred Theme
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Guide Themes"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#EFE9DD] dark:bg-[#1A243C] border border-[#E5DDD0] dark:border-[#26324E] self-start"
              >
                {config.guideGroups.map((grp) => {
                  const active = guideGroup === grp;
                  return (
                    <button
                      key={grp}
                      role="tab"
                      aria-selected={active}
                      type="button"
                      onClick={() => setGuideGroup(grp)}
                      className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5]'
                          : 'text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB]'
                      }`}
                    >
                      {grp}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/70 dark:bg-[#12192B]/70 shadow-[0_8px_28px_-14px_rgba(28,25,23,0.1)] p-6 lg:p-10">
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <p className="text-xs uppercase tracking-widest font-semibold mb-2" style={accentTextStyle}>
                    {guideGroup === 'All' ? 'Complete Heritage Summary' : guideGroup}
                  </p>
                  <h3 className="font-serif text-2xl lg:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] mb-3">
                    {activeGuideItem?.name ?? config.wordmark}
                  </h3>
                  <p className="text-base text-[#44403C] dark:text-[#D1C6B5] leading-relaxed mb-6">
                    {activeGuideItem?.meaning ?? config.heroDescription}
                  </p>

                  <ul className="space-y-3 border-t border-[#E5DDD0] dark:border-[#26324E] pt-5">
                    {visibleGuideItems.map((pt, idx) => (
                      <li key={pt.number} className="flex items-start gap-3 text-sm text-[#292524] dark:text-[#EAE0D0]">
                        <span
                          className="mt-0.5 text-xs font-semibold tabular-nums shrink-0"
                          style={accentTextStyle}
                        >
                          0{idx + 1}.
                        </span>
                        <span className="leading-relaxed">
                          <strong className="font-semibold text-[#1C1917] dark:text-[#F5EDE0]">{pt.name}:</strong>{' '}
                          {pt.meaning}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-[#E5DDD0] dark:border-[#26324E] flex flex-wrap gap-5">
                  <button
                    type="button"
                    onClick={() => setSectionTab('directory')}
                    style={accentTextStyle}
                    className="inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4 hover:opacity-80"
                  >
                    View Verified Temples &amp; Contacts
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSectionTab('social')}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#1C1917] dark:text-[#F5EDE0] underline underline-offset-4 hover:opacity-75"
                  >
                    Open Social Share Studio
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <SacredImage
                  src={config.heroImage}
                  alt={config.heroImageAlt}
                  caption={`Fig. 2 — ${config.heroImageCaption}`}
                  aspectClass="aspect-[4/3] lg:h-full"
                  className="h-full"
                />
              </div>
            </div>
          </section>

          {/* Related Standalone Deity Pages — Mirroring Muchilot's Regional Directory Preview */}
          <section className="border-t border-[#E5DDD0] dark:border-[#26324E] pt-12 lg:pt-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs uppercase tracking-widest font-semibold mb-2" style={accentTextStyle}>
                  Continue Exploring
                </p>
                <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                  Related Separate Deity Pages
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigateRoute('kerala')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#1C1917] text-sm font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:bg-[#1C1917] hover:text-[#FBF9F5] transition-colors self-start whitespace-nowrap shrink-0"
              >
                All Gods Directory
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {config.relatedPages.map((rel) => (
                <div
                  key={rel.slug}
                  className="p-6 rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/80 dark:bg-[#12192B]/80 hover:bg-[#FFFFFF] dark:hover:bg-[#182138] hover:border-[#C7B89E] dark:hover:border-[#53648D] hover:shadow-[0_10px_28px_-14px_rgba(28,25,23,0.14)] transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs font-semibold mb-2" style={accentTextStyle}>
                      Standalone Page
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] mb-2">
                      {rel.label}
                    </h3>
                    <p className="text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed mb-4">{rel.note}</p>
                  </div>
                  <div className="pt-3 border-t border-[#E5DDD0] dark:border-[#26324E] flex items-center justify-between text-xs">
                    <span className="text-[#57534E] dark:text-[#ABA397]">Separate route</span>
                    <button
                      type="button"
                      onClick={() => onNavigateRoute(rel.slug)}
                      style={accentTextStyle}
                      className="font-medium hover:underline inline-flex items-center gap-1"
                    >
                      Open Page
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* SECTION: VERIFIED TEMPLES & GOVERNING DEVASWOM BOARD */}
      {sectionTab === 'directory' && (
        <div className="space-y-6">
          {governingBoards.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {governingBoards.map((board) => (
                <div
                  key={board.id}
                  className="rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 p-5 space-y-2.5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-xs font-semibold inline-flex items-center gap-1.5" style={accentTextStyle}>
                      <Building2 className="w-3.5 h-3.5" />
                      Governing Devaswom Board
                    </p>
                    <span className="text-xs font-semibold text-[#92400E] dark:text-[#FCD34D]">{board.shortName}</span>
                  </div>
                  <h2 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">{board.name}</h2>
                  <p className="text-xs text-[#57534E] dark:text-[#ABA397] inline-flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>{board.headquarters}</span>
                  </p>
                  <div className="flex flex-wrap gap-2 text-xs pt-1">
                    {board.phones.slice(0, 2).map((p) => (
                      <a
                        key={p}
                        href={toTelHref(p)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#FFFFFF] dark:bg-[#12192B] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] font-medium tabular-nums"
                      >
                        <Phone className="w-3 h-3" />
                        {p}
                      </a>
                    ))}
                    <a
                      href={board.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#FFFFFF] dark:bg-[#12192B] border border-[#D6CEBE] dark:border-[#344263] font-medium hover:underline"
                      style={accentTextStyle}
                    >
                      <Globe className="w-3 h-3" />
                      {board.website.replace(/^https?:\/\/(www\.)?/, '')}
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-xl">
              <Search className="w-4 h-4 text-[#57534E] dark:text-[#ABA397] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${config.wordmark} shrines, district, or phone...`}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm bg-[#FFFFFF] dark:bg-[#12192B] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#1C1917] focus:outline-none"
              />
            </div>
            <p className="text-xs text-[#57534E] dark:text-[#ABA397] tabular-nums">
              Showing {filteredTemples.length} of {config.temples.length} verified entries
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#E5DDD0] dark:border-[#26324E]">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-[#F4EFE6] dark:bg-[#131B2E] border-b border-[#E5DDD0] dark:border-[#26324E]">
                  <th className="py-3 px-4 text-xs uppercase tracking-wider font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Temple / Shrine
                  </th>
                  <th className="py-3 px-4 text-xs uppercase tracking-wider font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Location &amp; Board
                  </th>
                  <th className="py-3 px-4 text-xs uppercase tracking-wider font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Verified Contact Information
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5DDD0] dark:divide-[#26324E] bg-[#FFFFFF]/85 dark:bg-[#12192B]/85 align-top">
                {filteredTemples.map((t) => (
                  <tr key={t.id} className="hover:bg-[#F4EFE6]/45 dark:hover:bg-[#1A243C]/45 transition-colors">
                    <td className="py-3.5 px-4 max-w-sm">
                      <p className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F5EDE0]">{t.name}</p>
                      <p className="text-xs font-medium mt-0.5" style={accentTextStyle}>
                        {t.role}
                      </p>
                      {t.note && (
                        <p className="text-xs text-[#57534E] dark:text-[#ABA397] mt-1 leading-relaxed">{t.note}</p>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-xs sm:text-sm text-[#44403C] dark:text-[#D1C6B5]">
                      <p className="font-medium text-[#1C1917] dark:text-[#F5EDE0]">{t.locality}</p>
                      <p className="text-xs text-[#57534E] dark:text-[#ABA397] mt-0.5">
                        {t.district} · {t.board}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 text-xs space-y-1.5 min-w-[250px]">
                      <div className="flex flex-wrap gap-x-3 gap-y-1">
                        {t.phones.map((phone) => (
                          <a
                            key={phone}
                            href={toTelHref(phone)}
                            className="inline-flex items-center gap-1 text-[#1C1917] dark:text-[#F5EDE0] font-medium hover:underline tabular-nums whitespace-nowrap"
                          >
                            <Phone className="w-3 h-3" style={accentTextStyle} />
                            {phone}
                          </a>
                        ))}
                      </div>
                      {t.email && (
                        <a
                          href={`mailto:${t.email}`}
                          className="inline-flex items-center gap-1 text-[#44403C] dark:text-[#D1C6B5] hover:underline break-all"
                        >
                          <Mail className="w-3 h-3" style={accentTextStyle} />
                          {t.email}
                        </a>
                      )}
                      {t.website && (
                        <div>
                          <a
                            href={t.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium hover:underline"
                            style={accentTextStyle}
                          >
                            <Globe className="w-3 h-3" />
                            {t.website.replace(/^https?:\/\/(www\.)?/, '')}
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SECTION: SOURCES & BOOKS */}
      {sectionTab === 'sources' && (
        <div className="space-y-10">
          <div className="space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold inline-flex items-center gap-1.5" style={accentTextStyle}>
                <FileText className="w-3.5 h-3.5" />
                Verified Directory Sources
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                Official Portals &amp; Public References
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {config.sources.map((s) => (
                <div
                  key={s.id}
                  className="p-5 rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/85 dark:bg-[#12192B]/85 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-[#92400E] dark:text-[#FCD34D]">{s.category}</p>
                    <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">{s.title}</h3>
                    <p className="text-xs sm:text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">
                      {s.description}
                    </p>
                  </div>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium hover:underline self-start"
                    style={accentTextStyle}
                  >
                    {s.url.replace(/^https?:\/\/(www\.)?/, '')}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 pt-6 border-t border-[#E5DDD0] dark:border-[#26324E]">
            <div className="space-y-1">
              <p className="text-xs font-semibold inline-flex items-center gap-1.5" style={accentTextStyle}>
                <BookOpen className="w-3.5 h-3.5" />
                Selected Bibliography
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                Authoritative Books &amp; Classical Works
              </h2>
            </div>
            <div className="divide-y divide-[#E5DDD0] dark:divide-[#26324E] border-y border-[#E5DDD0] dark:border-[#26324E] rounded-xl overflow-hidden bg-[#FFFFFF]/80 dark:bg-[#12192B]/80">
              {config.books.map((w) => (
                <article key={w.id} className="p-5 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] dark:text-[#ABA397]">
                    <span className="font-medium" style={accentTextStyle}>
                      {w.language}
                    </span>
                    {w.year && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{w.year}</span>
                      </>
                    )}
                    {w.isbn && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">ISBN {w.isbn}</span>
                      </>
                    )}
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">{w.title}</h3>
                  <p className="text-xs font-medium text-[#44403C] dark:text-[#D1C6B5]">
                    {w.author} — <span className="font-normal text-[#57534E] dark:text-[#ABA397]">{w.publisher}</span>
                  </p>
                  <p className="text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">{w.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SECTION: SOCIAL CONNECT & SHARE */}
      {sectionTab === 'social' && (
        <div className="space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/85 dark:bg-[#12192B]/85 p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                  {config.wordmark} Social Outreach Composer
                </h2>
                <div className="inline-flex rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6] dark:bg-[#131B2E] p-0.5 text-xs font-medium">
                  {(['English', 'Malayalam'] as const).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => {
                        setCampaignLang(lang);
                        onChangeLanguage(lang);
                      }}
                      style={campaignLang === lang ? accentBgStyle : undefined}
                      className={`px-3 py-1.5 rounded-md whitespace-nowrap ${
                        campaignLang === lang ? '' : 'text-[#44403C] dark:text-[#D1C6B5]'
                      }`}
                    >
                      {lang === 'Malayalam' ? 'മലയാളം' : 'English'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {config.templates.map((tpl) => (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => {
                      setTemplateId(tpl.id);
                      setSelectedTags([...tpl.defaultHashtags]);
                    }}
                    style={tpl.id === templateId ? accentBgStyle : undefined}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${
                      tpl.id === templateId
                        ? ''
                        : 'bg-[#F4EFE6] dark:bg-[#131B2E] border border-[#D6CEBE] dark:border-[#344263] text-[#44403C] dark:text-[#D1C6B5]'
                    }`}
                  >
                    {tpl.label}
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#44403C] dark:text-[#D1C6B5]">
                  <Hash className="w-3.5 h-3.5" style={accentTextStyle} />
                  Hashtags
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {config.hashtags.map((tag) => {
                    const active = selectedTags.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() =>
                          setSelectedTags((prev) =>
                            prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
                          )
                        }
                        className={`px-2.5 py-1 rounded-md text-xs whitespace-nowrap ${
                          active
                            ? 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5]'
                            : 'bg-[#F4EFE6] dark:bg-[#131B2E] border border-[#D6CEBE] dark:border-[#344263] text-[#57534E] dark:text-[#ABA397]'
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>

              <textarea
                readOnly
                rows={7}
                value={postText}
                className="w-full px-3.5 py-3 rounded-xl text-xs sm:text-sm bg-[#F4EFE6]/70 dark:bg-[#131B2E]/70 border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] leading-relaxed"
              />

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => void copyToClipboard('post', postText)}
                  style={accentBgStyle}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium"
                >
                  {copiedKey === 'post' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedKey === 'post' ? 'Post Copied' : 'Copy Full Post'}
                </button>
                <button
                  type="button"
                  onClick={() => void copyToClipboard('link', shareUrl)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] text-[#1C1917] dark:text-[#F5EDE0] text-xs font-medium"
                >
                  {copiedKey === 'link' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedKey === 'link' ? 'Link Copied' : 'Copy Page Link'}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 p-5 space-y-4">
              <p className="text-xs font-semibold" style={accentTextStyle}>
                Downloadable Share Card (1080×1080 PNG)
              </p>
              <canvas
                ref={canvasRef}
                className="w-full h-auto rounded-xl border border-[#C7B89E] dark:border-[#49587B] block"
                aria-label={`Generated ${config.wordmark} share card`}
              />
              <button
                type="button"
                onClick={downloadCard}
                style={accentBgStyle}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium hover:opacity-90"
              >
                <Download className="w-4 h-4" />
                Download PNG Share Card
              </button>
            </div>
          </div>

          <div className="space-y-3 border-t border-[#E5DDD0] dark:border-[#26324E] pt-8">
            <h3 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
              Share Directly Across {DIRECT_SHARE_PLATFORMS.length} Open Media Platforms
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {DIRECT_SHARE_PLATFORMS.map((p) => {
                const href = buildSocialShareUrl(p.id, {
                  title: activeTemplate.headline[campaignLang],
                  message: postText,
                  url: shareUrl,
                });
                const isWeb = href.startsWith('https://');
                return (
                  <a
                    key={p.id}
                    href={href}
                    target={isWeb ? '_blank' : undefined}
                    rel={isWeb ? 'noopener noreferrer' : undefined}
                    className="p-4 rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/85 dark:bg-[#12192B]/85 hover:border-[#1C1917] dark:hover:border-[#FCD34D]/60 flex items-center justify-between gap-3 text-[#1C1917] dark:text-[#F5EDE0]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="p-2 rounded-lg bg-[#F4EFE6] dark:bg-[#131B2E]" style={accentTextStyle}>
                        <Share2 className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-serif text-lg font-semibold leading-tight truncate">
                          {p.name}
                        </p>
                        <p className="text-xs text-[#57534E] dark:text-[#ABA397] truncate">{p.tagline}</p>
                      </div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-[#57534E] dark:text-[#ABA397] shrink-0" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="space-y-4 border-t border-[#E5DDD0] dark:border-[#26324E] pt-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-xs font-semibold inline-flex items-center gap-1.5" style={accentTextStyle}>
                  <Compass className="w-3.5 h-3.5" />
                  Live Open Community Feeds
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                  Connect with Devotees Across Open Social Sites
                </h3>
              </div>
              <input
                type="search"
                value={discoveryQuery}
                onChange={(e) => setDiscoveryQuery(e.target.value)}
                aria-label={`Search open social feeds for ${config.wordmark}`}
                className="px-3.5 py-2 rounded-lg text-sm bg-[#FFFFFF] dark:bg-[#12192B] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] sm:w-72"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {OPEN_SOCIAL_DISCOVERY_FEEDS.map((feed) => (
                <a
                  key={feed.id}
                  href={buildOpenDiscoveryUrl(feed.id, discoveryQuery)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/85 dark:bg-[#12192B]/85 hover:border-[#1C1917] dark:hover:border-[#FCD34D]/60 flex flex-col justify-between gap-2"
                >
                  <div>
                    <p className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F5EDE0]">{feed.name}</p>
                    <p className="text-xs text-[#57534E] dark:text-[#ABA397]">{feed.description}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium" style={accentTextStyle}>
                    Open Live Feed <ExternalLink className="w-3 h-3" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
