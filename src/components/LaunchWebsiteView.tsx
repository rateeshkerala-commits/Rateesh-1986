import { useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Flame,
  Globe,
  Heart,
  MapPin,
  MessageCircle,
  Radio,
  Share2,
} from 'lucide-react';
import heroTempleLampsImg from '../assets/images/launch_kerala_temple_lamps_1798127476467.jpg';
import kavuDawnImg from '../assets/images/launch_theyyam_heritage_courtyard_1798127475425.jpg';
import sabarimalaHillsImg from '../assets/images/launch_sabarimala_hills_pilgrimage_1798127474583.jpg';
import { DEITY_PAGES, DEITY_PAGE_SLUGS } from '../data/deityPagesData';
import { LOCAL_DEITY_PAGES, LOCAL_DEITY_PAGE_SLUGS } from '../data/localKeralaDeitiesData';
import { KANNUR_TEMPLE_PAGES, KANNUR_TEMPLE_PAGE_SLUGS } from '../data/kannurTemplesData';
import { AYYAPPA_TEMPLES_DIRECTORY } from '../data/ayyappaDirectoryData';
import { MUCHILOT_KAVUS_DIRECTORY } from '../data/muchilotKavusDirectory';
import { DIRECT_SHARE_PLATFORMS } from '../data/socialConnectData';
import { FORUM_LANGUAGES } from '../lib/firebase';
import { buildSocialShareUrl, getSafeShareUrl } from '../utils/socialShareHelpers';
import type { AnyDeityRouteSlug } from './DeityPortalView';
import type { ActiveTab } from './MovementLaunchView';
import { SacredPhotoGalleryCarousel } from './SacredPhotoGalleryCarousel';
import { PilgrimHubTabs, requestPilgrimHubTab, type PilgrimHubTabId } from './PilgrimHubTabs';
import { PlatformMarketingKit } from './PlatformMarketingKit';
import { KeralaTraditionsGuide } from './KeralaTraditionsGuide';
import { formatPlatformCount } from '../utils/platformStatsLogic';
import { usePilgrimProfile } from '../hooks/usePilgrimProfile';

type ShowcaseFilter = 'all' | 'kannur' | 'major' | 'local';

interface LaunchRsvpRecord {
  refId: string;
  name: string;
  contact: string;
  role: string;
  templeOrCity: string;
  createdAt: string;
}

const LAUNCH_RSVP_STORAGE_KEY = 'sacred_kerala_launch_rsvp_v1';

function loadSavedRsvps(): LaunchRsvpRecord[] {
  try {
    const raw = window.localStorage.getItem(LAUNCH_RSVP_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function isValidContact(val: string): boolean {
  const trimmed = val.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  const digits = trimmed.replace(/\D/g, '');
  const isPhone = digits.length >= 7 && digits.length <= 15;
  return isEmail || isPhone;
}

interface LaunchWebsiteViewProps {
  onOpenDeity: (slug: AnyDeityRouteSlug) => void;
  onOpenMuchilotTab: (tab: ActiveTab) => void;
  activeDevotees?: number;
  totalVisits?: number | null;
  authReady?: boolean;
  user?: User | null;
  onSignIn?: () => void;
}

export function LaunchWebsiteView({
  onOpenDeity,
  onOpenMuchilotTab,
  activeDevotees = 1,
  totalVisits = null,
  authReady = true,
  user = null,
  onSignIn = () => {},
}: LaunchWebsiteViewProps) {
  const [filter, setFilter] = useState<ShowcaseFilter>('all');
  const [copiedLaunchLink, setCopiedLaunchLink] = useState(false);
  const { favoriteSlugs, toggleFavorite } = usePilgrimProfile();

  // Validated launch invitation / temple committee RSVP form (stored locally on device)
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpContact, setRsvpContact] = useState('');
  const [rsvpRole, setRsvpRole] = useState('Devotee');
  const [rsvpLocation, setRsvpLocation] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [latestRsvp, setLatestRsvp] = useState<LaunchRsvpRecord | null>(() => {
    const existing = loadSavedRsvps();
    return existing[0] ?? null;
  });

  const shareUrl = useMemo(() => getSafeShareUrl(), []);
  const totalDeityPages =
    2 +
    DEITY_PAGE_SLUGS.length +
    LOCAL_DEITY_PAGE_SLUGS.length +
    KANNUR_TEMPLE_PAGE_SLUGS.length;
  const kavuCount = MUCHILOT_KAVUS_DIRECTORY.length;
  const ayyappaShrineCount = AYYAPPA_TEMPLES_DIRECTORY.length;

  const launchMessage = useMemo(
    () =>
      `Introducing Muchilot Sangam, Saranam Ayyappa & Gods of Kerala — ${totalDeityPages} dedicated sacred heritage portals with verified temple contacts, live digital pooja sanctum, daily Panchangam & Porutham, and audio recitations across ${FORUM_LANGUAGES.length} languages. Explore: ${shareUrl}`,
    [shareUrl, totalDeityPages],
  );

  const deityEntries = useMemo(() => {
    const major = [
      {
        slug: 'muchilot' as AnyDeityRouteSlug,
        name: 'Muchilot Bhagavathi Amma',
        region: 'Kolathunadu · North Malabar',
        summary: `${kavuCount}+ documented Kavus, Live Pooja Sanctum, Thottam Pattu & community forum.`,
        accent: '#9B1C1C',
        group: 'major' as const,
      },
      {
        slug: 'ayyappa' as AnyDeityRouteSlug,
        name: 'Swamy Ayyappa (Sabarimala)',
        region: 'Pathanamthitta · Pan-India',
        summary: `18 Sacred Steps, 41-day Mandala Vratham, ${ayyappaShrineCount} verified temple contacts & social share hub.`,
        accent: '#14532D',
        group: 'major' as const,
      },
      ...DEITY_PAGE_SLUGS.map((slug) => {
        const cfg = DEITY_PAGES[slug];
        return {
          slug: slug as AnyDeityRouteSlug,
          name: cfg.wordmark,
          region: 'Major Kerala Tradition',
          summary: cfg.headerSummary,
          accent: cfg.theme.primary,
          group: 'major' as const,
        };
      }),
    ];

    const kannur = KANNUR_TEMPLE_PAGE_SLUGS.map((slug) => {
      const cfg = KANNUR_TEMPLE_PAGES[slug];
      return {
        slug: slug as AnyDeityRouteSlug,
        name: cfg.wordmark,
        region: 'Kannur · North Malabar',
        summary: cfg.headerSummary,
        accent: cfg.theme.primary,
        group: 'kannur' as const,
      };
    });

    const local = LOCAL_DEITY_PAGE_SLUGS.map((slug) => {
      const cfg = LOCAL_DEITY_PAGES[slug];
      return {
        slug: slug as AnyDeityRouteSlug,
        name: cfg.wordmark,
        region: 'Regional & Kavu Tradition',
        summary: cfg.headerSummary,
        accent: cfg.theme.primary,
        group: 'local' as const,
      };
    });

    if (filter === 'kannur') return kannur;
    if (filter === 'major') return major;
    if (filter === 'local') return local;
    return [...major.slice(0, 2), ...kannur, ...major.slice(2), ...local];
  }, [filter, kavuCount, ayyappaShrineCount]);

  const allTempleEntries = useMemo(() => {
    const major = [
      {
        slug: 'muchilot' as AnyDeityRouteSlug,
        name: 'Muchilot Bhagavathi Amma',
        region: 'Kolathunadu · North Malabar',
        accent: '#9B1C1C',
      },
      {
        slug: 'ayyappa' as AnyDeityRouteSlug,
        name: 'Swamy Ayyappa (Sabarimala)',
        region: 'Pathanamthitta · Pan-India',
        accent: '#14532D',
      },
      ...DEITY_PAGE_SLUGS.map((slug) => {
        const cfg = DEITY_PAGES[slug];
        return {
          slug: slug as AnyDeityRouteSlug,
          name: cfg.wordmark,
          region: 'Major Kerala Tradition',
          accent: cfg.theme.primary,
        };
      }),
    ];
    const kannur = KANNUR_TEMPLE_PAGE_SLUGS.map((slug) => {
      const cfg = KANNUR_TEMPLE_PAGES[slug];
      return {
        slug: slug as AnyDeityRouteSlug,
        name: cfg.wordmark,
        region: 'Kannur Sacred Temple',
        accent: cfg.theme.primary,
      };
    });
    const local = LOCAL_DEITY_PAGE_SLUGS.map((slug) => {
      const cfg = LOCAL_DEITY_PAGES[slug];
      return {
        slug: slug as AnyDeityRouteSlug,
        name: cfg.wordmark,
        region: 'Local & Theyyam Tradition',
        accent: cfg.theme.primary,
      };
    });
    return [...major.slice(0, 2), ...kannur, ...major.slice(2), ...local];
  }, []);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLaunchLink(true);
      window.setTimeout(() => setCopiedLaunchLink(false), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const name = rsvpName.trim();
    const contact = rsvpContact.trim();
    const templeOrCity = rsvpLocation.trim();

    if (name.length < 2) {
      setFormError('Please enter your name (at least 2 characters).');
      return;
    }
    if (!isValidContact(contact)) {
      setFormError('Please enter a valid email address or mobile number (7–15 digits).');
      return;
    }

    const record: LaunchRsvpRecord = {
      refId: `KL-${String(Date.now()).slice(-5)}`,
      name,
      contact,
      role: rsvpRole,
      templeOrCity,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    const existing = loadSavedRsvps();
    const next = [record, ...existing].slice(0, 10);
    try {
      window.localStorage.setItem(LAUNCH_RSVP_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }

    setLatestRsvp(record);
    setRsvpName('');
    setRsvpContact('');
    setRsvpLocation('');
  };

  return (
    <div className="space-y-12 sm:space-y-16 lg:space-y-20 pt-4 lg:pt-6">
      {/* HERO: Single Dominant Cinematic Focal Frame */}
      <section className="space-y-0">
        <div className="relative rounded-2xl overflow-hidden border border-[#D6CEBE] dark:border-[#344263] bg-[#140F0C] min-h-[410px] sm:min-h-[460px] lg:min-h-[560px] flex items-end">
          <img
            src={heroTempleLampsImg}
            alt="Traditional Kerala temple courtyard illuminated at dusk by glowing rows of brass nilavilakku oil lamps"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#120D0A]/92 via-[#120D0A]/52 to-[#120D0A]/18"
          />

          <div className="relative z-10 w-full p-5 sm:p-10 lg:p-14 max-w-4xl space-y-4 sm:space-y-5">
            <p className="text-xs sm:text-sm text-[#FDE68A] tracking-wide font-medium">
              Now Open · Muchilot Sangam · Saranam Ayyappa · Gods of Kerala
            </p>
            <div className="space-y-1.5">
              <h1
                className="font-serif font-semibold text-[#FBF9F5] leading-[1.06] tracking-tight text-balance"
                style={{ fontSize: 'clamp(2.1rem, 4.4vw, 3.85rem)' }}
              >
                A Living Digital Sanctuary for Kerala’s Sacred Traditions
              </h1>
              <p className="text-sm sm:text-base text-[#FDE68A]/90 font-[var(--font-malayalam)] leading-snug">
                കേരളത്തിന്റെ പുണ്യ പാരമ്പര്യങ്ങൾക്കായുള്ള ഒരു ഡിജിറ്റൽ സങ്കേതം
              </p>
            </div>
            <p className="text-sm sm:text-base lg:text-lg text-[#E7DFD3] leading-relaxed max-w-2xl">
              Explore {totalDeityPages} separately curated deity pages, verified temple contacts
              across Kerala and India, interactive live pooja sanctum rituals, daily Panchangam and
              Porutham guidance, and multi-language audio recitations—built for devotees and
              ancestral temple committees worldwide.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenDeity('muchilot')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#9B1C1C] text-[#FBF9F5] text-sm font-medium hover:bg-[#7F1D1D] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 shadow-sm"
              >
                Enter Muchilot Sangam
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => onOpenDeity('kerala')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#FDE68A] hover:text-[#FFFBEB] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Browse all {totalDeityPages} deity pages
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width Scope Index Strip (aligned 4×1 desktop / 2×2 tablet) */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E5DDD0] dark:bg-[#26324E] rounded-xl overflow-hidden border border-[#E5DDD0] dark:border-[#26324E] shadow-[0_6px_24px_-12px_rgba(28,25,23,0.08)]">
          <div className="bg-[#FBF9F5]/95 dark:bg-[#131B2E]/95 p-5 sm:p-6 flex flex-col justify-between gap-1.5 h-full">
            <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] tabular-nums leading-none">
              {totalDeityPages}
            </p>
            <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#ABA397] leading-snug">
              Separate deity pages with isolated guides &amp; records
            </p>
          </div>
          <div className="bg-[#FBF9F5]/95 dark:bg-[#131B2E]/95 p-5 sm:p-6 flex flex-col justify-between gap-1.5 h-full">
            <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] tabular-nums leading-none">
              {kavuCount}+
            </p>
            <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#ABA397] leading-snug">
              Documented North Malabar Kavus with regional map view
            </p>
          </div>
          <div className="bg-[#FBF9F5]/95 dark:bg-[#131B2E]/95 p-5 sm:p-6 flex flex-col justify-between gap-1.5 h-full">
            <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] tabular-nums leading-none">
              {FORUM_LANGUAGES.length}
            </p>
            <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#ABA397] leading-snug">
              Indian scripts &amp; languages including Malayalam hymns
            </p>
          </div>
          <div className="bg-[#FBF9F5]/95 dark:bg-[#131B2E]/95 p-5 sm:p-6 flex flex-col justify-between gap-1.5 h-full">
            <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#14532D] dark:text-[#86EFAC] tabular-nums leading-none">
              {formatPlatformCount(activeDevotees)}
            </p>
            <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#ABA397] leading-snug">
              Devotees active on this site right now
              {totalVisits !== null && (
                <span className="block text-[11px] font-medium text-[#1C1917] dark:text-[#F5EDE0] tabular-nums mt-0.5">
                  {formatPlatformCount(totalVisits)} total visits recorded
                </span>
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Calm Quick Section Jump Strip */}
      <nav
        aria-label="Jump to home section"
        className="flex items-center gap-2 overflow-x-auto pb-1"
      >
        {(
          [
            { tab: 'sanctuary' as PilgrimHubTabId, label: 'My Sanctuary' },
            { tab: 'telecasts' as PilgrimHubTabId, label: 'Live Telecasts' },
            { tab: 'promote' as PilgrimHubTabId, label: 'Reach & Share' },
            { tab: 'growth' as PilgrimHubTabId, label: 'Growth & Revenue' },
            { tab: 'weather' as PilgrimHubTabId, label: 'Weather & Muhurtham' },
            { tab: 'countdowns' as PilgrimHubTabId, label: 'Countdowns' },
            { tab: 'safety' as PilgrimHubTabId, label: 'Emergency & Camps' },
            { tab: 'dress' as PilgrimHubTabId, label: 'Dress Code' },
          ] as const
        ).map((item) => (
          <button
            key={item.tab}
            type="button"
            onClick={() => {
              requestPilgrimHubTab(item.tab);
              document.getElementById('pilgrim-hub')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="h-9 inline-flex items-center justify-center px-3.5 rounded-lg text-xs font-medium border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/85 dark:bg-[#12192B]/85 text-[#44403C] dark:text-[#D1C6B5] hover:text-[#9B1C1C] dark:hover:text-[#FDE68A] hover:border-[#9B1C1C]/40 dark:hover:border-[#FCD34D]/40 transition-colors whitespace-nowrap shrink-0"
          >
            {item.label}
          </button>
        ))}
        <a
          href="#traditions-comparison-guide"
          className="h-9 inline-flex items-center justify-center px-3.5 rounded-lg text-xs font-medium border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/85 dark:bg-[#12192B]/85 text-[#44403C] dark:text-[#D1C6B5] hover:text-[#9B1C1C] dark:hover:text-[#FDE68A] hover:border-[#9B1C1C]/40 dark:hover:border-[#FCD34D]/40 transition-colors whitespace-nowrap shrink-0"
        >
          Tradition Guide
        </a>
        <a
          href="#deity-launch-directory"
          className="h-9 inline-flex items-center justify-center px-3.5 rounded-lg text-xs font-medium border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/85 dark:bg-[#12192B]/85 text-[#44403C] dark:text-[#D1C6B5] hover:text-[#9B1C1C] dark:hover:text-[#FDE68A] hover:border-[#9B1C1C]/40 dark:hover:border-[#FCD34D]/40 transition-colors whitespace-nowrap shrink-0"
        >
          All {totalDeityPages} Shrines
        </a>
      </nav>

      {/* Collapsible Tabbed Pilgrim Hub */}
      <PilgrimHubTabs
        allTemples={allTempleEntries}
        onOpenDeity={onOpenDeity}
        activeDevotees={activeDevotees}
        totalVisits={totalVisits}
        authReady={authReady}
        user={user}
        onSignIn={onSignIn}
      />

      {/* SECTION 01: Asymmetric Capabilities Bento */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E5DDD0] dark:border-[#26324E] pb-5">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-semibold text-[#9B1C1C] dark:text-[#F87171]">01. Platform Overview</p>
            <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] text-balance">
              Everything Devotees &amp; Temple Committees Need in One Calm Place
            </h2>
            <p className="text-xs sm:text-sm text-[#9B1C1C]/90 dark:text-[#FDE68A]/85 font-[var(--font-malayalam)]">
              ഭക്തർക്കും ക്ഷേത്ര സമിതികൾക്കും വേണ്ട എല്ലാ സൗകര്യങ്ങളും ഒരിടത്ത്
            </p>
          </div>
          <a
            href="#deity-launch-directory"
            className="text-sm font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:text-[#9B1C1C] dark:hover:text-[#FCA5A5] underline underline-offset-4 whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            Jump to Deity Index
          </a>
        </div>

        {/* Row 1: 7-col Image Feature + 5-col Typographic Capability */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <article className="lg:col-span-7 rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/85 dark:bg-[#12192B]/85 overflow-hidden flex flex-col">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#1A1410]">
              <img
                src={kavuDawnImg}
                alt="Ancient North Malabar sacred grove shrine at dawn with lit brass lamp and crimson chethi blossoms"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <p className="text-xs text-[#57534E] dark:text-[#ABA397]">
                  Muchilot Bhagavathi Amma · Live Online Kavu
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                  Interactive Live Pooja Sanctum &amp; Regional Kavu Map
                </h3>
                <p className="text-sm sm:text-base text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">
                  Light virtual Nilavilakku lamps, offer crimson chethi and jasmine blossoms with
                  smooth glowing ripples, recite Thottam Pattu in sync, and explore ancestral
                  North Malabar Kavus across Kannur, Kasaragod, and Kozhikode.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-[#E5DDD0] dark:border-[#26324E]">
                <button
                  type="button"
                  onClick={() => onOpenMuchilotTab('live')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#9B1C1C] dark:text-[#F87171] hover:underline whitespace-nowrap shrink-0"
                >
                  <Flame className="w-4 h-4 shrink-0" />
                  Open Live Pooja Sanctum
                </button>
                <button
                  type="button"
                  onClick={() => onOpenMuchilotTab('directory')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#44403C] dark:text-[#D1C6B5] hover:text-[#1C1917] dark:hover:text-[#FFFBEB] whitespace-nowrap shrink-0"
                >
                  <MapPin className="w-4 h-4 shrink-0" />
                  View Kavu Directory
                </button>
              </div>
            </div>
          </article>

          <article className="lg:col-span-5 rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/85 dark:bg-[#131B2E]/85 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="text-xs text-[#57534E] dark:text-[#ABA397]">Daily Astrological &amp; Worship Tools</p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-snug">
                Panchangam, Rashi Phalam &amp; Kerala Porutham
              </h3>
              <div className="divide-y divide-[#D6CEBE] dark:divide-[#344263] pt-2">
                <div className="py-3.5">
                  <p className="text-sm font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Lahiri Sidereal Daily Panchangam
                  </p>
                  <p className="text-xs text-[#57534E] dark:text-[#ABA397] mt-0.5 leading-relaxed">
                    Location-aware sunrise, Rahu Kalam, Gulika, Yamaganda, and Abhijit Muhurtam.
                  </p>
                </div>
                <div className="py-3.5">
                  <p className="text-sm font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Daily Rashi Phalam &amp; Compatibility
                  </p>
                  <p className="text-xs text-[#57534E] dark:text-[#ABA397] mt-0.5 leading-relaxed">
                    Guidance for all 12 zodiac signs plus an 8-check Nakshatra &amp; Rashi Porutham
                    calculator for joint temple vazhipadus.
                  </p>
                </div>
                <div className="py-3.5">
                  <p className="text-sm font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Structured Vazhipadu &amp; Seva Inquiries
                  </p>
                  <p className="text-xs text-[#57534E] dark:text-[#ABA397] mt-0.5 leading-relaxed">
                    Prepare formatted offering slips with published temple phone, schedule, and
                    direct contact references.
                  </p>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenDeity('muchilot')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#9B1C1C] dark:text-[#F87171] hover:underline self-start whitespace-nowrap shrink-0"
            >
              Explore Daily Widgets
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </article>
        </div>

        {/* Row 2: 5-col Typographic Audio/Outreach + 7-col Sabarimala Image Feature */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <article className="lg:col-span-5 rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/85 dark:bg-[#12192B]/85 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="text-xs text-[#57534E] dark:text-[#ABA397]">Audio Recitations &amp; Multi-Platform Outreach</p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-snug">
                Continuous Sacred Audio &amp; Ready Share Hubs
              </h3>
              <div className="divide-y divide-[#E5DDD0] dark:divide-[#26324E] pt-2">
                <div className="py-3.5">
                  <p className="text-sm font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Background Chant Player with Repeat &amp; Speed
                  </p>
                  <p className="text-xs text-[#57534E] dark:text-[#ABA397] mt-0.5 leading-relaxed">
                    Thottam Pattu and sacred stotras keep playing while you browse, with 108× loop,
                    tempo controls, and subtle audio-reactive visuals.
                  </p>
                </div>
                <div className="py-3.5">
                  <p className="text-sm font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Toggleable Traditional Malayalam Script
                  </p>
                  <p className="text-xs text-[#57534E] dark:text-[#ABA397] mt-0.5 leading-relaxed">
                    Read hymns, mantras, and daily Rashi summaries seamlessly in crisp Malayalam
                    serif alongside English transliteration.
                  </p>
                </div>
                <div className="py-3.5">
                  <p className="text-sm font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Bilingual Social Marketing Composers
                  </p>
                  <p className="text-xs text-[#57534E] dark:text-[#ABA397] mt-0.5 leading-relaxed">
                    Generate 1:1 and 16:9 PNG invitations and share across {DIRECT_SHARE_PLATFORMS.length} media channels
                    for both Muchilot Sangam and Saranam Ayyappa.
                  </p>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenMuchilotTab('guide')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:text-[#9B1C1C] dark:hover:text-[#FCA5A5] underline underline-offset-4 self-start whitespace-nowrap shrink-0"
            >
              <Radio className="w-4 h-4 shrink-0 text-[#9B1C1C] dark:text-[#F87171]" />
              Open Guide &amp; Recitations
            </button>
          </article>

          <article className="lg:col-span-7 rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/85 dark:bg-[#12192B]/85 overflow-hidden flex flex-col">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0F2E1E]">
              <img
                src={sabarimalaHillsImg}
                alt="Misty Western Ghats mountain trail in Kerala at sunrise leading toward distant forested hills"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <p className="text-xs text-[#57534E] dark:text-[#ABA397]">
                  Saranam Ayyappa · Standalone Sabarimala Portal
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                  Pathinettam Padi, 41-Day Vratham &amp; Verified TDB Contacts
                </h3>
                <p className="text-sm sm:text-base text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">
                  Walk through the 18 sacred steps, track the 41-day Mandala vow privately on your
                  device, count a 108-bead Saranam mala, verify official Sabarimala Virtual-Q links,
                  and broadcast Mandala–Makaravilakku updates via the dedicated Ayyappa social hub.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-[#E5DDD0] dark:border-[#26324E]">
                <button
                  type="button"
                  onClick={() => onOpenDeity('ayyappa')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14532D] dark:text-[#6EE7B7] hover:underline whitespace-nowrap shrink-0"
                >
                  Enter Saranam Ayyappa
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
                <span className="text-xs text-[#57534E] dark:text-[#ABA397]">
                  {ayyappaShrineCount} verified regional shrine entries · Official Virtual-Q links
                </span>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Deep-Dive Kerala Sacred Traditions Comparison Guide */}
      <KeralaTraditionsGuide
        totalDeityPages={totalDeityPages}
        majorCount={DEITY_PAGE_SLUGS.length + 2}
        kannurCount={KANNUR_TEMPLE_PAGE_SLUGS.length}
        regionalCount={LOCAL_DEITY_PAGE_SLUGS.length}
        onOpenDeity={onOpenDeity}
      />

      {/* Interactive Photo Gallery Carousel: Sacred Kavus, Temple Architecture & Theyyam Rituals */}
      <SacredPhotoGalleryCarousel
        sectionId="launch-photo-gallery"
        onOpenPage={onOpenDeity}
      />

      {/* SECTION 02: Launch Directory of All Separate Deity & Temple Pages */}
      <section id="deity-launch-directory" className="space-y-6 pt-8 border-t border-[#E5DDD0] dark:border-[#26324E]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-semibold text-[#9B1C1C] dark:text-[#F87171]">02. Complete Sanctuary Index</p>
            <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
              Explore All {totalDeityPages} Dedicated Deity Pages
            </h2>
            <p className="text-xs sm:text-sm text-[#9B1C1C]/90 dark:text-[#FDE68A]/85 font-[var(--font-malayalam)]">
              {totalDeityPages} പുണ്യ ക്ഷേത്രങ്ങളെയും ദേവതകളെയും കുറിച്ചുള്ള പ്രത്യേക പേജുകൾ
            </p>
            <p className="text-sm text-[#57534E] dark:text-[#ABA397]">
              Each deity lives on its own isolated page with dedicated colors, heritage notes,
              contacts, Panchangam, and local preferences—never mixed together.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter deity pages"
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#EFE9DD] dark:bg-[#1A243C] self-start max-w-full overflow-x-auto"
          >
            {[
              { id: 'all' as const, label: `All (${totalDeityPages})` },
              { id: 'kannur' as const, label: `Kannur Shrines (${KANNUR_TEMPLE_PAGE_SLUGS.length})` },
              { id: 'major' as const, label: `Major Shrines (${DEITY_PAGE_SLUGS.length + 2})` },
              { id: 'local' as const, label: `Regional & Theyyam (${LOCAL_DEITY_PAGE_SLUGS.length})` },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#FFFFFF] dark:bg-[#12192B] text-[#1C1917] dark:text-[#F5EDE0] shadow-xs'
                      : 'text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 items-stretch">
          {deityEntries.map((deity) => {
            const isFav = favoriteSlugs.includes(deity.slug);
            return (
              <div
                key={deity.slug}
                className="group brass-lamp-card relative h-full p-5 rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/80 dark:bg-[#12192B]/80 hover:bg-[#FFFFFF] dark:hover:bg-[#182138] flex flex-col gap-3"
              >
                <button
                  type="button"
                  onClick={() => toggleFavorite(deity.slug)}
                  aria-label={isFav ? `Remove ${deity.name} from favorites` : `Save ${deity.name} to favorites`}
                  aria-pressed={isFav}
                  title={isFav ? 'Saved to My Sanctuary' : 'Save to Favorites'}
                  className={`absolute top-3.5 right-3.5 p-1.5 rounded-lg transition-colors ${
                    isFav
                      ? 'text-[#9B1C1C] dark:text-[#FCA5A5] bg-[#FEF2F2]/90 dark:bg-[#2F1419]/80'
                      : 'text-[#78716C] dark:text-[#ABA397] hover:text-[#9B1C1C] dark:hover:text-[#FCA5A5] hover:bg-[#F4EFE6] dark:hover:bg-[#1E2A45]'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenDeity(deity.slug)}
                  className="text-left flex flex-col h-full gap-3 flex-1 pr-6"
                >
                  <div className="space-y-1.5 flex-1">
                    <p
                      className="text-xs font-medium"
                      style={{ color: deity.accent }}
                    >
                      {deity.region}
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] group-hover:underline underline-offset-4 leading-snug">
                      {deity.name}
                    </h3>
                    <p className="text-xs text-[#57534E] dark:text-[#ABA397] leading-relaxed line-clamp-2">
                      {deity.summary}
                    </p>
                  </div>
                  <span className="mt-auto pt-2 inline-flex items-center gap-1 text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0]">
                    Open page
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 03: Online Platform Marketing Kit & Community RSVP */}
      <section className="space-y-10 pt-10 border-t border-[#E5DDD0] dark:border-[#26324E]">
        <PlatformMarketingKit
          allTemples={allTempleEntries}
          activeDevotees={activeDevotees}
          totalVisits={totalVisits}
          onOpenDeity={onOpenDeity}
          compact
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-6 border-t border-[#E5DDD0] dark:border-[#26324E]">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#9B1C1C] dark:text-[#F87171]">03. Spread the Word</p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] text-balance">
                Help Families &amp; Temple Committees Connect
              </h2>
              <p className="text-xs sm:text-sm text-[#9B1C1C]/90 dark:text-[#FDE68A]/85 font-[var(--font-malayalam)]">
                കുടുംബങ്ങളിലേക്കും ക്ഷേത്ര സമിതികളിലേക്കും ഈ വിവരം പങ്കിടൂ
              </p>
              <p className="text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">
                Share this portal across WhatsApp family groups, Bhaktha Sabhas, and Kavu
                committees so devotees everywhere have reliable contacts, festival dates, and live
                broadcast links in one calm place.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={buildSocialShareUrl('whatsapp', {
                  title: 'Muchilot Sangam, Saranam Ayyappa & Gods of Kerala',
                  message: launchMessage,
                  url: shareUrl,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#14532D] text-[#FBF9F5] text-xs font-medium hover:bg-[#0F3F22] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                WhatsApp
              </a>
              <a
                href={buildSocialShareUrl('facebook', {
                  title: 'Muchilot Sangam, Saranam Ayyappa & Gods of Kerala',
                  message: launchMessage,
                  url: shareUrl,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF] dark:bg-[#12192B] text-[#1C1917] dark:text-[#F5EDE0] text-xs font-medium hover:border-[#1C1917] transition-colors whitespace-nowrap shrink-0"
              >
                <Share2 className="w-4 h-4 shrink-0" />
                Facebook
              </a>
              <button
                type="button"
                onClick={() => void handleCopyLink()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6] dark:bg-[#131B2E] text-[#1C1917] dark:text-[#F5EDE0] text-xs font-medium hover:border-[#9B1C1C] transition-colors whitespace-nowrap shrink-0"
              >
                {copiedLaunchLink ? (
                  <Check className="w-4 h-4 shrink-0 text-[#14532D] dark:text-[#6EE7B7]" />
                ) : (
                  <Copy className="w-4 h-4 shrink-0" />
                )}
                {copiedLaunchLink ? 'Link Copied' : 'Copy Link'}
              </button>
            </div>

            <div className="pt-3 border-t border-[#E5DDD0] dark:border-[#26324E] text-xs text-[#57534E] dark:text-[#ABA397] leading-relaxed flex items-start gap-2">
              <Globe className="w-4 h-4 text-[#9B1C1C] dark:text-[#F87171] shrink-0 mt-0.5" />
              <span>
                Published temple helplines and booking links always point directly to official boards
                (including Travancore Devaswom Board, Guruvayur, Malabar &amp; Cochin Devaswom
                portals). Each deity archive maintains separate local data.
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/85 dark:bg-[#131B2E]/85 p-6 sm:p-8 space-y-5">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#92400E] dark:text-[#FCD34D]">Launch Updates &amp; Temple Listings</p>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
              Request Festival Notices or List Your Shrine
            </h3>
            <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#ABA397]">
              Record your contact slip locally on this device to share with a temple coordinator or
              keep track of your committee’s launch submission.
            </p>
          </div>

          <form onSubmit={handleRsvpSubmit} noValidate className="space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="launch-rsvp-name"
                  className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1"
                >
                  Full Name *
                </label>
                <input
                  id="launch-rsvp-name"
                  type="text"
                  value={rsvpName}
                  onChange={(e) => setRsvpName(e.target.value)}
                  placeholder="e.g. Meera Krishnan"
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="launch-rsvp-contact"
                  className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1"
                >
                  Email or Mobile *
                </label>
                <input
                  id="launch-rsvp-contact"
                  type="text"
                  value={rsvpContact}
                  onChange={(e) => setRsvpContact(e.target.value)}
                  placeholder="name@example.com or +91 ..."
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="launch-rsvp-role"
                  className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1"
                >
                  Role
                </label>
                <select
                  id="launch-rsvp-role"
                  value={rsvpRole}
                  onChange={(e) => setRsvpRole(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                >
                  <option value="Devotee">Devotee / Family</option>
                  <option value="Temple Committee">Kavu / Temple Committee</option>
                  <option value="Bhaktha Sabha">Ayyappa Bhaktha Sabha</option>
                  <option value="Researcher">Cultural Researcher</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="launch-rsvp-location"
                  className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1"
                >
                  City or Shrine (Optional)
                </label>
                <input
                  id="launch-rsvp-location"
                  type="text"
                  value={rsvpLocation}
                  onChange={(e) => setRsvpLocation(e.target.value)}
                  placeholder="e.g. Kannur / Guruvayur"
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                />
              </div>
            </div>

            {formError && (
              <p role="alert" className="text-xs text-[#991B1B] dark:text-[#FCA5A5] font-medium">
                {formError}
              </p>
            )}

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] text-sm font-medium hover:bg-[#332E2A] dark:hover:bg-[#304067] active:scale-[0.98] transition-all whitespace-nowrap"
            >
              <Check className="w-4 h-4 shrink-0" />
              Save Launch Request
            </button>
          </form>

          {latestRsvp && (
            <div className="pt-4 border-t border-[#D6CEBE] dark:border-[#344263] text-xs text-[#44403C] dark:text-[#D1C6B5] flex flex-wrap items-center justify-between gap-2">
              <span>
                Saved · Ref <strong className="tabular-nums text-[#1C1917] dark:text-[#F5EDE0]">{latestRsvp.refId}</strong> ·{' '}
                {latestRsvp.name} ({latestRsvp.role})
              </span>
              <span className="text-[#57534E] dark:text-[#ABA397] tabular-nums">{latestRsvp.createdAt}</span>
            </div>
          )}
          </div>
        </div>
      </section>
    </div>
  );
}
