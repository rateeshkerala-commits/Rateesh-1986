import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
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
import { AnimatePresence, motion } from 'motion/react';
import keralaTemplesImg from '../assets/images/kerala_temples_sanctum_1798035521805.jpg';
import muchilotDarshanImg from '../assets/images/muchilot_bhagavathi_darshan_1797997589725.jpg';
import ayyappaDarshanImg from '../assets/images/ayyappa_darshan_sanctum_1797055076772.jpg';
import { DEITY_PAGES, DEITY_PAGE_SLUGS } from '../data/deityPagesData';
import {
  KERALA_BOOKS_AND_REFERENCES,
  KERALA_CAMPAIGN_TEMPLATES,
  KERALA_DEITY_GROUP_FILTERS,
  KERALA_DEVASWOM_BOARDS,
  KERALA_HASHTAGS,
  KERALA_INVOCATIONS,
  KERALA_SOURCES,
  KERALA_TEMPLES_DIRECTORY,
  type DevaswomBoardKey,
  type KeralaDeityGroup,
} from '../data/keralaDeitiesData';
import { LOCAL_DEITY_PAGES, LOCAL_DEITY_PAGE_SLUGS } from '../data/localKeralaDeitiesData';
import { KANNUR_TEMPLE_PAGES, KANNUR_TEMPLE_PAGE_SLUGS } from '../data/kannurTemplesData';
import type { AnyDeityRouteSlug } from './DeityPortalView';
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
import { KeralaTemplesRouteMap } from './KeralaTemplesRouteMap';
import { SacredPhotoGalleryCarousel } from './SacredPhotoGalleryCarousel';
import type { TempleMapGroup } from '../data/keralaTempleMapData';

type KeralaSectionTab = 'deities' | 'directory' | 'sources' | 'social';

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

function drawKeralaShareCard(
  canvas: HTMLCanvasElement,
  opts: {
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

  // Deep Temple Indigo & Antique Brass palette distinct from Muchilot crimson & Ayyappa emerald
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#102136');
  bg.addColorStop(0.55, '#1E3A5F');
  bg.addColorStop(1, '#0C1826');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  const glow = ctx.createRadialGradient(540, 260, 24, 540, 260, 560);
  glow.addColorStop(0, 'rgba(217, 119, 6, 0.24)');
  glow.addColorStop(1, 'rgba(217, 119, 6, 0)');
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
  ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('LOKA SAMASTHA SUKHINO BHAVANTU  ·  GODS OF KERALA', 540, 165);

  ctx.fillStyle = '#F59E0B';
  ctx.beginPath();
  ctx.arc(540, 210, 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FCD34D';
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(opts.category.toUpperCase(), 540, 285);

  ctx.fillStyle = '#FBF9F5';
  ctx.font = '600 60px "Cormorant Garamond", Georgia, serif';
  const lines = wrapText(ctx, opts.headline, 860, 4);
  lines.forEach((line, i) => ctx.fillText(line, 540, 390 + i * 76));

  ctx.fillStyle = '#FEF3C7';
  ctx.font = '500 25px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('4 Official Devaswom Boards · 17 Verified Major Temples', 540, 770);

  if (opts.hashtags.length > 0) {
    ctx.fillStyle = 'rgba(253, 230, 138, 0.85)';
    ctx.font = '500 21px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(opts.hashtags.slice(0, 4).join('   '), 540, 900);
  }

  ctx.fillStyle = 'rgba(251, 249, 245, 0.8)';
  ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(opts.shareUrl.replace(/^https?:\/\//i, '').replace(/\/$/, ''), 540, 955);
}

interface KeralaDeitiesPortalViewProps {
  preferredLanguage: ForumLanguage;
  onChangeLanguage: (lang: ForumLanguage) => void;
  onSwitchTradition: (next: AnyDeityRouteSlug) => void;
}

export function KeralaDeitiesPortalView({
  preferredLanguage,
  onChangeLanguage,
  onSwitchTradition,
}: KeralaDeitiesPortalViewProps) {
  const [sectionTab, setSectionTab] = useState<KeralaSectionTab>('deities');
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);

  const slideDefs = useMemo(
    () => [
      {
        id: 'featured' as const,
        shortLabel: 'Featured (2)',
        indexLabel: 'Slide 01 of 04',
        count: 2,
      },
      {
        id: 'kannur' as const,
        shortLabel: `Kannur Shrines (${KANNUR_TEMPLE_PAGE_SLUGS.length})`,
        indexLabel: 'Slide 02 of 04',
        count: KANNUR_TEMPLE_PAGE_SLUGS.length,
      },
      {
        id: 'major' as const,
        shortLabel: `Pan-Kerala (${DEITY_PAGE_SLUGS.length})`,
        indexLabel: 'Slide 03 of 04',
        count: DEITY_PAGE_SLUGS.length,
      },
      {
        id: 'local' as const,
        shortLabel: `Local & Theyyam (${LOCAL_DEITY_PAGE_SLUGS.length})`,
        indexLabel: 'Slide 04 of 04',
        count: LOCAL_DEITY_PAGE_SLUGS.length,
      },
    ],
    [],
  );

  const goToSlide = (nextIdx: number) => {
    const total = slideDefs.length;
    const wrapped = ((nextIdx % total) + total) % total;
    if (wrapped === activeSlideIndex) return;
    setSlideDirection(nextIdx > activeSlideIndex || (activeSlideIndex === total - 1 && nextIdx === total) ? 1 : -1);
    setActiveSlideIndex(wrapped);
  };

  useEffect(() => {
    if (sectionTab !== 'deities') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToSlide(activeSlideIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToSlide(activeSlideIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sectionTab, activeSlideIndex]);

  // Directory filters
  const [searchQuery, setSearchQuery] = useState('');
  const [deityFilter, setDeityFilter] = useState<'All' | KeralaDeityGroup>('All');
  const [boardFilter, setBoardFilter] = useState<'All' | DevaswomBoardKey>('All');
  const [mapGroupFilter, setMapGroupFilter] = useState<'all' | TempleMapGroup>('kannur');

  const jumpToMapForGroup = (group: 'all' | TempleMapGroup) => {
    setMapGroupFilter(group);
    window.setTimeout(() => {
      document.getElementById('kerala-sacred-route-map')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  };

  // Social Connect state synced with global language
  const [templateId, setTemplateId] = useState<string>(KERALA_CAMPAIGN_TEMPLATES[0].id);
  const [campaignLang, setCampaignLang] = useState<CampaignLanguage>(
    preferredLanguage === 'Malayalam' ? 'Malayalam' : 'English',
  );
  const [selectedTags, setSelectedTags] = useState<string[]>([
    ...KERALA_CAMPAIGN_TEMPLATES[0].defaultHashtags,
  ]);
  const [discoveryQuery, setDiscoveryQuery] = useState('Kerala Temples');
  const [copiedKey, setCopiedKey] = useState<'post' | 'link' | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    setCampaignLang(preferredLanguage === 'Malayalam' ? 'Malayalam' : 'English');
  }, [preferredLanguage]);

  const shareUrl = useMemo(() => {
    const base = getSafeShareUrl();
    const root = base.split('#')[0].replace(/\/$/, '');
    return `${root}/#/kerala-deities`;
  }, []);

  const invocation = KERALA_INVOCATIONS[preferredLanguage] ?? KERALA_INVOCATIONS.English;

  const filteredTemples = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return KERALA_TEMPLES_DIRECTORY.filter((t) => {
      if (deityFilter !== 'All' && t.deityGroup !== deityFilter) return false;
      if (boardFilter !== 'All' && t.board !== boardFilter) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.presidingDeity.toLowerCase().includes(q) ||
        t.deityGroup.toLowerCase().includes(q) ||
        t.district.toLowerCase().includes(q) ||
        t.board.toLowerCase().includes(q) ||
        t.phones.join(' ').toLowerCase().includes(q)
      );
    });
  }, [searchQuery, deityFilter, boardFilter]);

  const activeTemplate = useMemo(
    () =>
      KERALA_CAMPAIGN_TEMPLATES.find((t) => t.id === templateId) ??
      KERALA_CAMPAIGN_TEMPLATES[0],
    [templateId],
  );

  const postText = useMemo(
    () =>
      formatCampaignMessage({
        headline: activeTemplate.headline[campaignLang],
        body: activeTemplate.body[campaignLang],
        kavuName: 'Gods of Kerala · Verified Temple & Devaswom Directory',
        location: 'Travancore · Cochin · Malabar · Guruvayur',
        dates: 'Year-Round Darshan & Annual Festivals',
        hashtags: selectedTags,
        shareUrl,
      }),
    [activeTemplate, campaignLang, selectedTags, shareUrl],
  );

  useEffect(() => {
    if (sectionTab !== 'social' || !canvasRef.current) return;
    drawKeralaShareCard(canvasRef.current, {
      category: activeTemplate.category,
      headline: activeTemplate.headline[campaignLang],
      hashtags: selectedTags,
      shareUrl,
    });
  }, [sectionTab, activeTemplate, campaignLang, selectedTags, shareUrl]);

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
    a.download = `gods-of-kerala-${activeTemplate.id}.png`;
    a.href = canvasRef.current.toDataURL('image/png');
    a.click();
  };

  const totalDedicatedPages =
    2 +
    DEITY_PAGE_SLUGS.length +
    LOCAL_DEITY_PAGE_SLUGS.length +
    KANNUR_TEMPLE_PAGE_SLUGS.length;

  const indexCards: {
    id: KeralaSectionTab;
    index: string;
    title: string;
    desc: string;
  }[] = [
    {
      id: 'deities',
      index: '01 · Pages',
      title: `All Deity Pages (${totalDedicatedPages})`,
      desc: `2 flagship, ${KANNUR_TEMPLE_PAGE_SLUGS.length} Kannur shrines, ${DEITY_PAGE_SLUGS.length} pan-Kerala & ${LOCAL_DEITY_PAGE_SLUGS.length} regional/folk pages`,
    },
    {
      id: 'directory',
      index: '02 · Directory',
      title: 'Temples & Boards',
      desc: `${KERALA_TEMPLES_DIRECTORY.length} verified major temples & 4 Devaswom Boards`,
    },
    {
      id: 'sources',
      index: '03 · Sources',
      title: 'Sources & Books',
      desc: 'Official portals, S. Jayashanker & Aithihyamala',
    },
    {
      id: 'social',
      index: '04 · Connect',
      title: 'Social Connect',
      desc: '1080×1080 share card, 14 platforms & open feeds',
    },
  ];

  return (
    <div className="space-y-12 sm:space-y-16 lg:space-y-20">
      {/* Hero Exhibition Split — Aligned across portals */}
      <section className="pt-4 lg:pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 min-w-0 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#1E3A5F] dark:text-[#93C5FD] font-semibold mb-4">
                {invocation}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.08] tracking-tight text-[#1C1917] dark:text-[#F5EDE0] text-balance mb-6">
                Gods of Kerala: Sacred Traditions, Temples &amp; Official Directory
              </h1>
              <p className="text-base sm:text-lg text-[#44403C] dark:text-[#D1C6B5] leading-relaxed max-w-2xl mb-6">
                A dedicated directory indexing {totalDedicatedPages} independent, one-god-per-page
                portals across Kerala—spanning Vishnu &amp; Krishna, Shiva, Devi &amp; Bhagavathi,
                Subrahmanya, Ganapathy, Sree Rama, Nagaraja, Dharma Sastha, and Malabar Theyyam.
              </p>
              <p className="text-sm text-[#57534E] dark:text-[#ABA397] leading-relaxed max-w-2xl mb-8">
                Every deity maintains its own separate page, visual palette, heritage guide,
                verified Devaswom Board contacts, and literature—without mixing community databases.
              </p>
            </div>

            <div className="w-full flex flex-wrap items-center gap-3 pt-5 border-t border-[#E5DDD0] dark:border-[#26324E]">
              <button
                type="button"
                onClick={() => setSectionTab('deities')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] text-sm font-medium hover:bg-[#332E2A] dark:hover:bg-[#304067] shadow-sm transition-all duration-200 whitespace-nowrap"
              >
                Browse All {totalDedicatedPages} Pages
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => setSectionTab('social')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#1E3A5F] text-[#FBF9F5] text-sm font-medium hover:bg-[#162C49] shadow-sm transition-all duration-200 whitespace-nowrap"
              >
                <Flame className="w-4 h-4 shrink-0" />
                Social Connect &amp; Share
              </button>
              <button
                type="button"
                onClick={() => setSectionTab('directory')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6] dark:bg-[#131B2E] text-[#1C1917] dark:text-[#F5EDE0] text-sm font-medium hover:border-[#1E3A5F] dark:hover:border-[#93C5FD]/70 hover:bg-[#EDE4D5] dark:hover:bg-[#212E4D] transition-all duration-200 whitespace-nowrap"
              >
                4 Devaswom Boards
              </button>
              <button
                type="button"
                onClick={() => jumpToMapForGroup('kannur')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#9B1C1C]/35 dark:border-[#F59E0B]/45 bg-[#FEF3C7]/60 dark:bg-[#261F12] text-[#7C2D12] dark:text-[#FDE68A] text-sm font-medium hover:bg-[#FEF3C7] dark:hover:bg-[#352A16] transition-all duration-200 whitespace-nowrap"
              >
                <MapPin className="w-4 h-4 shrink-0" />
                Map &amp; Routes ({totalDedicatedPages})
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 min-w-0 flex flex-col">
            <SacredImage
              src={keralaTemplesImg}
              alt="Twilight courtyard of a traditional Kerala copper-roofed temple sanctum illuminated by brass lamps"
              caption="Fig. 1 — Classic Kerala Kshetram architecture: copper-clad srikovil, brass dwajasthambam, and glowing vilakkumadam lamps."
              aspectClass="aspect-[3/4]"
              className="w-full flex flex-col"
            />
          </div>
        </div>

        {/* 4-Column Navigation Index Strip — Aligned 4×1 desktop / 2×2 tablet */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E5DDD0] dark:bg-[#26324E] rounded-xl overflow-hidden border border-[#E5DDD0] dark:border-[#26324E] shadow-[0_6px_24px_-12px_rgba(28,25,23,0.1)]">
          {indexCards.map((card) => {
            const active = sectionTab === card.id;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => setSectionTab(card.id)}
                style={active ? { boxShadow: 'inset 0 3px 0 0 #1E3A5F' } : undefined}
                className={`h-full text-left p-5 sm:p-6 transition-colors group flex flex-col justify-between gap-2 ${
                  active
                    ? 'bg-[#FFFFFF] dark:bg-[#17213A]'
                    : 'bg-[#F4EFE6] dark:bg-[#131B2E] hover:bg-[#EBE3D5] dark:hover:bg-[#1E2A45]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <p className="text-xs text-[#1E3A5F] dark:text-[#93C5FD] font-semibold tabular-nums">
                      {card.index}
                    </p>
                    <ArrowUpRight className="w-4 h-4 text-[#1E3A5F] dark:text-[#93C5FD] opacity-55 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
                  </div>
                  <p className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] group-hover:text-[#1E3A5F] transition-colors">
                    {card.title}
                  </p>
                </div>
                <p className="text-xs text-[#57534E] dark:text-[#ABA397] leading-relaxed">{card.desc}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* SECTION: SEPARATE SLIDES FOR ALL DEDICATED DEITY & TEMPLE PAGES */}
      {sectionTab === 'deities' && (
        <section
          aria-label="Gods of Kerala Slide Deck"
          className="rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/65 dark:bg-[#101729]/85 overflow-hidden shadow-[0_12px_36px_-18px_rgba(28,25,23,0.16)]"
        >
          {/* Slide Deck Top Bar */}
          <div className="px-4 sm:px-6 py-4 bg-[#FFFFFF]/85 dark:bg-[#12192B]/90 border-b border-[#E5DDD0] dark:border-[#26324E] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Deity slides">
              {slideDefs.map((slide, idx) => {
                const active = idx === activeSlideIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => goToSlide(idx)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#1E3A5F] text-[#FBF9F5] shadow-xs dark:bg-[#253D6E] dark:text-[#FEF3C7]'
                        : 'bg-[#F4EFE6] dark:bg-[#162038] text-[#44403C] dark:text-[#D1C6B5] border border-[#D6CEBE] dark:border-[#344263] hover:border-[#1E3A5F] dark:hover:border-[#93C5FD]/60'
                    }`}
                  >
                    <span className="tabular-nums opacity-75 mr-1.5">0{idx + 1}</span>
                    {slide.shortLabel}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3 shrink-0">
              <button
                type="button"
                onClick={() => jumpToMapForGroup(slideDefs[activeSlideIndex].id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#162038] text-xs font-medium text-[#7C2D12] dark:text-[#FDE68A] hover:border-[#9B1C1C] dark:hover:border-[#F59E0B]/70 transition-colors whitespace-nowrap"
              >
                <MapPin className="w-3.5 h-3.5" />
                View Slide on Map
              </button>
              <span className="text-xs font-medium text-[#57534E] dark:text-[#ABA397] tabular-nums">
                {slideDefs[activeSlideIndex].indexLabel}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => goToSlide(activeSlideIndex - 1)}
                  aria-label="Previous slide"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#162038] text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#1E3A5F] dark:hover:border-[#93C5FD]/70 hover:bg-[#EFE9DD] dark:hover:bg-[#1F2C4C] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => goToSlide(activeSlideIndex + 1)}
                  aria-label="Next slide"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#1E3A5F] dark:bg-[#253D6E] text-[#FBF9F5] hover:bg-[#162C49] dark:hover:bg-[#2F4C86] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Slide Progress Line */}
          <div className="h-1 w-full bg-[#E5DDD0]/70 dark:bg-[#1D2842] overflow-hidden">
            <motion.div
              className="h-full origin-left bg-[#1E3A5F] dark:bg-[#F59E0B]"
              initial={false}
              animate={{ scaleX: (activeSlideIndex + 1) / slideDefs.length }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            />
          </div>

          {/* Active Slide Stage */}
          <div className="p-5 sm:p-8 min-h-[460px]">
            <AnimatePresence mode="wait" custom={slideDirection}>
              <motion.div
                key={slideDefs[activeSlideIndex].id}
                custom={slideDirection}
                initial={{ opacity: 0, x: slideDirection * 32 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: slideDirection * -32 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6"
              >
                {/* SLIDE 01: Featured Flagship Portals */}
                {activeSlideIndex === 0 && (
                  <div className="space-y-6">
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-[#1E3A5F] dark:text-[#93C5FD]">
                        Slide 01 · Flagship Dedicated Portals · Full Guides, Directories &amp; Community Hubs
                      </p>
                      <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                        Featured Portals (2 Pages)
                      </h2>
                      <p className="text-sm text-[#44403C] dark:text-[#D1C6B5] max-w-3xl leading-relaxed">
                        Begin with the two flagship sanctuaries—each housing interactive ritual guides,
                        verified temple directories, live audio chants, and dedicated community hubs.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <article className="group brass-lamp-card rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/95 dark:bg-[#12192B]/95 overflow-hidden flex flex-col justify-between">
                        <div>
                          <div className="aspect-[16/9] overflow-hidden bg-[#F4EFE6] dark:bg-[#131B2E]">
                            <img
                              src={muchilotDarshanImg}
                              alt="Sacred image of Muchilot Bhagavathi Amma illuminated by traditional Malabar lamps"
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                            />
                          </div>
                          <div className="p-5 sm:p-6 space-y-2">
                            <p className="text-xs font-medium text-[#9B1C1C] dark:text-[#F87171]">
                              North Malabar Theyyam Heritage · Flagship Portal
                            </p>
                            <h3 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                              Muchilot Bhagavathi Amma
                            </h3>
                            <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#ABA397] leading-relaxed">
                              Complete directory of 58 documented Muchilot Kavus across Kannur, Kasaragod,
                              and Kozhikode, live bhajan rooms, 13 scholarly works, and devotee forum.
                            </p>
                          </div>
                        </div>
                        <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-1">
                          <button
                            type="button"
                            onClick={() => onSwitchTradition('muchilot')}
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-medium bg-[#9B1C1C] text-[#FBF9F5] hover:opacity-90 whitespace-nowrap"
                          >
                            Open Dedicated Page
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </article>

                      <article className="group brass-lamp-card rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/95 dark:bg-[#12192B]/95 overflow-hidden flex flex-col justify-between">
                        <div>
                          <div className="aspect-[16/9] overflow-hidden bg-[#F4EFE6] dark:bg-[#131B2E]">
                            <img
                              src={ayyappaDarshanImg}
                              alt="Sacred sanctum image of Lord Ayyappa (Dharma Sastha) illuminated by brass lamps"
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                            />
                          </div>
                          <div className="p-5 sm:p-6 space-y-2">
                            <p className="text-xs font-medium text-[#14532D] dark:text-[#6EE7B7]">
                              Sabarimala Dharma Sastha · Flagship Portal
                            </p>
                            <h3 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                              Swamy Ayyappa
                            </h3>
                            <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#ABA397] leading-relaxed">
                              Interactive guide to the 18 sacred steps (<em>Pathinettam Padi</em>),
                              Virtual-Q links, TDB helplines, and 15 verified Ayyappa temples across India.
                            </p>
                          </div>
                        </div>
                        <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-1">
                          <button
                            type="button"
                            onClick={() => onSwitchTradition('ayyappa')}
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-medium bg-[#14532D] text-[#FBF9F5] hover:opacity-90 whitespace-nowrap"
                          >
                            Open Dedicated Page
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </article>
                    </div>
                  </div>
                )}

                {/* SLIDE 02: Kannur & North Malabar Sacred Temples (8 Pages) */}
                {activeSlideIndex === 1 && (
                  <div className="space-y-6">
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-[#881337] dark:text-[#FDA4AF]">
                        Slide 02 · North Malabar Pilgrimage Circuit · Standalone Pages Matching Muchilot Bhagavathi
                      </p>
                      <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                        Kannur Sacred Temples &amp; Madappuras ({KANNUR_TEMPLE_PAGE_SLUGS.length} Pages)
                      </h2>
                      <p className="text-sm text-[#44403C] dark:text-[#D1C6B5] max-w-3xl leading-relaxed">
                        Separate pages for Parassinikadavu Sree Muthappan, Madayikavu Bhagavathi &amp; Shiva,
                        Cherukunnu Annapoorneshwari, Ramanthali Thiruvillamkunnu Shiva, Ramanthali Shankara
                        Narayana, Payyanur Subrahmanya Swamy, Payyanur Hanumarambalam, and Taliparamba
                        Rajarajeshwara &amp; Trichambaram.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {KANNUR_TEMPLE_PAGE_SLUGS.map((slug) => {
                        const page = KANNUR_TEMPLE_PAGES[slug];
                        return (
                          <article
                            key={slug}
                            className="group brass-lamp-card rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/95 dark:bg-[#12192B]/95 overflow-hidden flex flex-col justify-between"
                          >
                            <div>
                              <div className="aspect-[16/10] overflow-hidden bg-[#F4EFE6] dark:bg-[#131B2E]">
                                <img
                                  src={page.heroImage}
                                  alt={page.heroImageAlt}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                />
                              </div>
                              <div className="p-4 space-y-1.5">
                                <p className="text-[11px] font-medium" style={{ color: page.theme.primary }}>
                                  {page.heroEyebrow}
                                </p>
                                <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-snug">
                                  {page.wordmark}
                                </h3>
                                <p className="text-xs text-[#57534E] dark:text-[#ABA397] leading-relaxed">
                                  {page.headerSummary}
                                </p>
                              </div>
                            </div>
                            <div className="px-4 pb-4 pt-1">
                              <button
                                type="button"
                                onClick={() => onSwitchTradition(slug)}
                                style={{ backgroundColor: page.theme.primary, color: '#FBF9F5' }}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium hover:opacity-90 whitespace-nowrap"
                              >
                                Open Page
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* SLIDE 03: Major Pan-Kerala Deities (8 Pages) */}
                {activeSlideIndex === 2 && (
                  <div className="space-y-6">
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-[#1E3A5F] dark:text-[#93C5FD]">
                        Slide 03 · One God Per Page · Bookmarkable Editorial Design Matching Ayyappa &amp; Muchilot
                      </p>
                      <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                        Major Pan-Kerala Deities ({DEITY_PAGE_SLUGS.length} Pages)
                      </h2>
                      <p className="text-sm text-[#44403C] dark:text-[#D1C6B5] max-w-3xl leading-relaxed">
                        Open any deity below for its own dedicated page with signature color palette,
                        sacred guide, verified Devaswom &amp; temple contacts, authoritative books, and
                        multi-platform social outreach tools.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {DEITY_PAGE_SLUGS.map((slug) => {
                        const page = DEITY_PAGES[slug];
                        return (
                          <article
                            key={slug}
                            className="group brass-lamp-card rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/95 dark:bg-[#12192B]/95 overflow-hidden flex flex-col justify-between"
                          >
                            <div>
                              <div className="aspect-[16/10] overflow-hidden bg-[#F4EFE6] dark:bg-[#131B2E]">
                                <img
                                  src={page.heroImage}
                                  alt={page.heroImageAlt}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                />
                              </div>
                              <div className="p-4 space-y-1.5">
                                <p className="text-[11px] font-medium" style={{ color: page.theme.primary }}>
                                  {page.heroEyebrow}
                                </p>
                                <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-snug">
                                  {page.wordmark}
                                </h3>
                                <p className="text-xs text-[#57534E] dark:text-[#ABA397] leading-relaxed">
                                  {page.headerSummary}
                                </p>
                              </div>
                            </div>
                            <div className="px-4 pb-4 pt-1">
                              <button
                                type="button"
                                onClick={() => onSwitchTradition(slug)}
                                style={{ backgroundColor: page.theme.primary, color: '#FBF9F5' }}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium hover:opacity-90 whitespace-nowrap"
                              >
                                Open Page
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* SLIDE 04: Local, Regional & Theyyam Guardian Gods (10 Pages) */}
                {activeSlideIndex === 3 && (
                  <div className="space-y-6">
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-[#9A3412] dark:text-[#FDBA74]">
                        Slide 04 · Global Presence for Regional &amp; Folk Heritage
                      </p>
                      <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                        Local, Regional &amp; Theyyam Gods ({LOCAL_DEITY_PAGE_SLUGS.length} Pages)
                      </h2>
                      <p className="text-sm text-[#44403C] dark:text-[#D1C6B5] max-w-3xl leading-relaxed">
                        Separate pages for Balussery Kotta Vettakkorumakan, Peringottukara Vishnumaya,
                        Oachira Parabrahma, Chakkulathukavu Bhagavathy, Sree Valayanad Devi, Sree
                        Vishnumoorthi, Pottan Theyyam, Gulikan, Kathivanoor Veeran, and Wayanadan Kulavan.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {LOCAL_DEITY_PAGE_SLUGS.map((slug) => {
                        const page = LOCAL_DEITY_PAGES[slug];
                        return (
                          <article
                            key={slug}
                            className="group brass-lamp-card rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/95 dark:bg-[#12192B]/95 overflow-hidden flex flex-col justify-between"
                          >
                            <div>
                              <div className="aspect-[16/10] overflow-hidden bg-[#F4EFE6] dark:bg-[#131B2E]">
                                <img
                                  src={page.heroImage}
                                  alt={page.heroImageAlt}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                />
                              </div>
                              <div className="p-4 space-y-1.5">
                                <p className="text-[11px] font-medium" style={{ color: page.theme.primary }}>
                                  {page.heroEyebrow}
                                </p>
                                <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-snug">
                                  {page.wordmark}
                                </h3>
                                <p className="text-xs text-[#57534E] dark:text-[#ABA397] leading-relaxed">
                                  {page.headerSummary}
                                </p>
                              </div>
                            </div>
                            <div className="px-4 pb-4 pt-1">
                              <button
                                type="button"
                                onClick={() => onSwitchTradition(slug)}
                                style={{ backgroundColor: page.theme.primary, color: '#FBF9F5' }}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium hover:opacity-90 whitespace-nowrap"
                              >
                                Open Page
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slide Deck Bottom Controls */}
          <div className="px-4 sm:px-6 py-4 bg-[#FFFFFF]/80 dark:bg-[#12192B]/85 border-t border-[#E5DDD0] dark:border-[#26324E] flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => goToSlide(activeSlideIndex - 1)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#162038] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#1E3A5F] dark:hover:border-[#93C5FD]/70 transition-colors whitespace-nowrap"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous Slide
            </button>

            <div className="flex items-center gap-2" aria-label="Slide indicators">
              {slideDefs.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`Go to ${slide.shortLabel}`}
                  className={`h-2.5 rounded-full transition-all duration-200 ${
                    idx === activeSlideIndex
                      ? 'w-7 bg-[#1E3A5F] dark:bg-[#F59E0B]'
                      : 'w-2.5 bg-[#D6CEBE] dark:bg-[#344263] hover:bg-[#9B8F7E] dark:hover:bg-[#53648D]'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => goToSlide(activeSlideIndex + 1)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1E3A5F] dark:bg-[#253D6E] text-xs font-medium text-[#FBF9F5] hover:bg-[#162C49] dark:hover:bg-[#2F4C86] transition-colors whitespace-nowrap"
            >
              Next Slide
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      )}

      {/* SECTION: VERIFIED TEMPLES & 4 DEVASWOM BOARDS */}
      {sectionTab === 'directory' && (
        <div className="space-y-8">
          {/* 4 Official Devaswom Boards Grid */}
          <div className="space-y-3">
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-[0.16em] text-[#1E3A5F] dark:text-[#93C5FD] font-semibold inline-flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5" />
                Statutory Temple Administration
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                Four Official Devaswom Boards of Kerala
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {KERALA_DEVASWOM_BOARDS.map((b) => (
                <div
                  key={b.id}
                  className="p-5 rounded-xl border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">{b.name}</h3>
                      <span className="text-xs font-semibold text-[#92400E] dark:text-[#FCD34D] tabular-nums shrink-0">
                        {b.shortName}
                      </span>
                    </div>
                    <p className="text-xs text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">{b.jurisdiction}</p>
                    <p className="text-xs text-[#57534E] dark:text-[#ABA397] inline-flex items-start gap-1.5 pt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-[#1E3A5F] dark:text-[#93C5FD] shrink-0 mt-0.5" />
                      <span>{b.headquarters}</span>
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 text-xs pt-2 border-t border-[#D6CEBE] dark:border-[#344263]">
                    <div className="flex flex-wrap gap-2">
                      {b.phones.map((p) => (
                        <a
                          key={p}
                          href={toTelHref(p)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#FFFFFF] dark:bg-[#12192B] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] font-medium hover:border-[#1E3A5F] dark:hover:border-[#93C5FD]/70 tabular-nums"
                        >
                          <Phone className="w-3 h-3 text-[#1E3A5F] dark:text-[#93C5FD]" />
                          {p}
                        </a>
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                      {b.email && (
                        <a
                          href={`mailto:${b.email}`}
                          className="inline-flex items-center gap-1 text-[#44403C] dark:text-[#D1C6B5] hover:text-[#1E3A5F] dark:hover:text-[#BFDBFE] break-all"
                        >
                          <Mail className="w-3 h-3 text-[#1E3A5F] dark:text-[#93C5FD]" />
                          {b.email}
                        </a>
                      )}
                      <a
                        href={b.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#1E3A5F] dark:text-[#93C5FD] hover:underline"
                      >
                        <Globe className="w-3 h-3" />
                        {b.website.replace(/^https?:\/\/(www\.)?/, '')}
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Search & Deity / Board Filters */}
          <div className="space-y-3 pt-4 border-t border-[#E5DDD0] dark:border-[#26324E]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-xl">
                <Search className="w-4 h-4 text-[#57534E] dark:text-[#ABA397] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Padmanabhaswamy, Guruvayur, Vaikom, Chottanikkara, Kannur..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm bg-[#FFFFFF] dark:bg-[#12192B] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#1E3A5F] focus:outline-none"
                />
              </div>
              <p className="text-xs text-[#57534E] dark:text-[#ABA397] tabular-nums">
                Showing {filteredTemples.length} of {KERALA_TEMPLES_DIRECTORY.length} verified temples
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {KERALA_DEITY_GROUP_FILTERS.map((grp) => (
                <button
                  key={grp}
                  type="button"
                  onClick={() => setDeityFilter(grp)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 ${
                    deityFilter === grp
                      ? 'bg-[#1E3A5F] text-[#FBF9F5]'
                      : 'bg-[#F4EFE6] dark:bg-[#131B2E] border border-[#D6CEBE] dark:border-[#344263] text-[#44403C] dark:text-[#D1C6B5] hover:border-[#1E3A5F] dark:hover:border-[#93C5FD]/70'
                  }`}
                >
                  {grp === 'All' ? 'All Deities' : grp}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  'All',
                  'Travancore Devaswom Board',
                  'Cochin Devaswom Board',
                  'Malabar Devaswom Board',
                  'Guruvayur Devaswom',
                  'Independent / Trust',
                ] as const
              ).map((board) => (
                <button
                  key={board}
                  type="button"
                  onClick={() => setBoardFilter(board)}
                  className={`px-3 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap shrink-0 ${
                    boardFilter === board
                      ? 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5]'
                      : 'bg-[#FFFFFF] dark:bg-[#12192B] border border-[#D6CEBE] dark:border-[#344263] text-[#57534E] dark:text-[#ABA397] hover:border-[#1E3A5F] dark:hover:border-[#93C5FD]/70'
                  }`}
                >
                  {board === 'All' ? 'All Boards' : board.replace(' Devaswom Board', ' DB')}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#E5DDD0] dark:border-[#26324E]">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="bg-[#F4EFE6] dark:bg-[#131B2E] border-b border-[#E5DDD0] dark:border-[#26324E]">
                  <th className="py-3 px-4 text-xs uppercase tracking-wider font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Temple &amp; Deity
                  </th>
                  <th className="py-3 px-4 text-xs uppercase tracking-wider font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    District &amp; Board
                  </th>
                  <th className="py-3 px-4 text-xs uppercase tracking-wider font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Verified Official Contacts
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5DDD0] dark:divide-[#26324E] bg-[#FFFFFF]/85 dark:bg-[#12192B]/85 align-top">
                {filteredTemples.map((t) => (
                  <tr key={t.id} className="hover:bg-[#F4EFE6]/45 dark:hover:bg-[#1A243C]/45 transition-colors">
                    <td className="py-3.5 px-4 max-w-sm">
                      <p className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F5EDE0]">{t.name}</p>
                      <p className="text-xs font-medium text-[#1E3A5F] dark:text-[#93C5FD] mt-0.5">
                        {t.presidingDeity}
                      </p>
                      {t.note && (
                        <p className="text-xs text-[#57534E] dark:text-[#ABA397] mt-1 leading-relaxed">{t.note}</p>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-xs sm:text-sm text-[#44403C] dark:text-[#D1C6B5]">
                      <p className="font-medium text-[#1C1917] dark:text-[#F5EDE0]">{t.district}</p>
                      <p className="text-xs text-[#57534E] dark:text-[#ABA397] mt-0.5">{t.board}</p>
                      <p className="text-[11px] text-[#92400E] dark:text-[#FCD34D] mt-0.5">{t.deityGroup}</p>
                    </td>
                    <td className="py-3.5 px-4 text-xs space-y-1.5 min-w-[260px]">
                      <div className="flex flex-wrap gap-x-3 gap-y-1">
                        {t.phones.map((phone) => (
                          <a
                            key={phone}
                            href={toTelHref(phone)}
                            className="inline-flex items-center gap-1 text-[#1C1917] dark:text-[#F5EDE0] font-medium hover:text-[#1E3A5F] dark:hover:text-[#BFDBFE] tabular-nums whitespace-nowrap"
                          >
                            <Phone className="w-3 h-3 text-[#1E3A5F] dark:text-[#93C5FD]" />
                            {phone}
                          </a>
                        ))}
                      </div>
                      {t.email && (
                        <a
                          href={`mailto:${t.email}`}
                          className="inline-flex items-center gap-1 text-[#44403C] dark:text-[#D1C6B5] hover:text-[#1E3A5F] dark:hover:text-[#BFDBFE] break-all"
                        >
                          <Mail className="w-3 h-3 text-[#1E3A5F] dark:text-[#93C5FD]" />
                          {t.email}
                        </a>
                      )}
                      {t.website && (
                        <div>
                          <a
                            href={t.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#1E3A5F] dark:text-[#93C5FD] font-medium hover:underline"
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
          <p className="text-xs text-[#57534E] dark:text-[#ABA397]">
            Looking specifically for Sabarimala / Ayyappa shrines or North Malabar Muchilot Kavus?{' '}
            <button
              type="button"
              onClick={() => onSwitchTradition('ayyappa')}
              className="text-[#14532D] dark:text-[#6EE7B7] font-medium hover:underline"
            >
              Swamy Ayyappa Directory
            </button>{' '}
            ·{' '}
            <button
              type="button"
              onClick={() => onSwitchTradition('muchilot')}
              className="text-[#9B1C1C] dark:text-[#F87171] font-medium hover:underline"
            >
              Muchilot 58-Kavu Directory
            </button>
          </p>
        </div>
      )}

      {/* SECTION: SOURCES & BOOKS */}
      {sectionTab === 'sources' && (
        <div className="space-y-10">
          <div className="space-y-4">
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-[0.16em] text-[#1E3A5F] dark:text-[#93C5FD] font-semibold inline-flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" />
                Verified Directory Sources
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                Official Devaswom Portals &amp; State Archives
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {KERALA_SOURCES.map((s) => (
                <div
                  key={s.id}
                  className="p-5 rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/85 dark:bg-[#12192B]/85 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1">
                    <p className="text-[11px] uppercase tracking-wider font-semibold text-[#92400E] dark:text-[#FCD34D]">
                      {s.category}
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">{s.title}</h3>
                    <p className="text-xs sm:text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">
                      {s.description}
                    </p>
                  </div>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3A5F] dark:text-[#93C5FD] hover:underline self-start"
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
              <p className="text-xs uppercase tracking-[0.16em] text-[#1E3A5F] dark:text-[#93C5FD] font-semibold inline-flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                Selected Bibliography
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                Authoritative Books &amp; References on Kerala’s Temples
              </h2>
            </div>
            <div className="divide-y divide-[#E5DDD0] dark:divide-[#26324E] border-y border-[#E5DDD0] dark:border-[#26324E] rounded-xl overflow-hidden bg-[#FFFFFF]/80 dark:bg-[#12192B]/80">
              {KERALA_BOOKS_AND_REFERENCES.map((w) => (
                <article key={w.id} className="p-5 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] dark:text-[#ABA397]">
                    <span className="font-medium text-[#1E3A5F] dark:text-[#93C5FD]">{w.language}</span>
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
                  Gods of Kerala Social Outreach Composer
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
                      className={`px-3 py-1.5 rounded-md whitespace-nowrap ${
                        campaignLang === lang ? 'bg-[#1E3A5F] text-[#FBF9F5]' : 'text-[#44403C] dark:text-[#D1C6B5]'
                      }`}
                    >
                      {lang === 'Malayalam' ? 'മലയാളം' : 'English'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {KERALA_CAMPAIGN_TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => {
                      setTemplateId(tpl.id);
                      setSelectedTags([...tpl.defaultHashtags]);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${
                      tpl.id === templateId
                        ? 'bg-[#1E3A5F] text-[#FBF9F5]'
                        : 'bg-[#F4EFE6] dark:bg-[#131B2E] border border-[#D6CEBE] dark:border-[#344263] text-[#44403C] dark:text-[#D1C6B5]'
                    }`}
                  >
                    {tpl.label}
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#44403C] dark:text-[#D1C6B5]">
                  <Hash className="w-3.5 h-3.5 text-[#1E3A5F] dark:text-[#93C5FD]" />
                  Hashtags
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {KERALA_HASHTAGS.map((tag) => {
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
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1E3A5F] text-[#FBF9F5] text-xs font-medium"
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
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1E3A5F] dark:text-[#93C5FD]">
                Downloadable Share Card (1080×1080 PNG)
              </p>
              <canvas
                ref={canvasRef}
                className="w-full h-auto rounded-xl border border-[#C7B89E] dark:border-[#49587B] block"
                aria-label="Generated Gods of Kerala share card"
              />
              <button
                type="button"
                onClick={downloadCard}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#1E3A5F] text-[#FBF9F5] text-sm font-medium hover:bg-[#162C49]"
              >
                <Download className="w-4 h-4" />
                Download PNG Share Card
              </button>
            </div>
          </div>

          {/* 14 Direct Share Platforms */}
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
                    className="p-4 rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/85 dark:bg-[#12192B]/85 hover:border-[#1E3A5F] dark:hover:border-[#93C5FD]/70 flex items-center justify-between gap-3 text-[#1C1917] dark:text-[#F5EDE0]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="p-2 rounded-lg bg-[#F4EFE6] dark:bg-[#131B2E] text-[#1E3A5F] dark:text-[#93C5FD]">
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

          {/* 8 Live Open Community Feeds */}
          <div className="space-y-4 border-t border-[#E5DDD0] dark:border-[#26324E] pt-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#1E3A5F] dark:text-[#93C5FD] font-semibold inline-flex items-center gap-1.5">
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
                aria-label="Search topic across open social media sites for Kerala temples"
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
                  className="p-4 rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/85 dark:bg-[#12192B]/85 hover:border-[#1E3A5F] dark:hover:border-[#93C5FD]/70 flex flex-col justify-between gap-2"
                >
                  <div>
                    <p className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F5EDE0]">{feed.name}</p>
                    <p className="text-xs text-[#57534E] dark:text-[#ABA397]">{feed.description}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1E3A5F] dark:text-[#93C5FD]">
                    Open Live Feed <ExternalLink className="w-3 h-3" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Interactive Photo Gallery Carousel: Sacred Kavus, Temple Architecture & Theyyam Rituals */}
      <SacredPhotoGalleryCarousel
        sectionId="kerala-photo-gallery"
        onOpenPage={onSwitchTradition}
      />

      {/* Interactive Google Maps Markers & Route Guidance Across All 28 Kerala Temple Pages */}
      <KeralaTemplesRouteMap
        sectionId="kerala-sacred-route-map"
        activeGroupFilter={mapGroupFilter}
        onGroupFilterChange={setMapGroupFilter}
        onOpenPage={onSwitchTradition}
      />
    </div>
  );
}
