import { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  CalendarClock,
  ChevronDown,
  ChevronUp,
  CloudSun,
  Megaphone,
  Radio,
  Shirt,
  ShieldAlert,
  Star,
  TrendingUp,
} from 'lucide-react';
import type { AnyDeityRouteSlug } from './DeityPortalView';
import { EmergencyHelplinesCard } from './EmergencyHelplinesCard';
import { FestivalCountdownWidget } from './FestivalCountdownWidget';
import { GrowthTrackerDashboard } from './GrowthTrackerDashboard';
import { MyPilgrimSanctuaryWidget, type SanctuaryTempleEntry } from './MyPilgrimSanctuaryWidget';
import { PlatformMarketingKit } from './PlatformMarketingKit';
import { TempleDressCodeGuide } from './TempleDressCodeGuide';
import { TempleLiveTelecastsCard } from './TempleLiveTelecastsCard';
import { TempleWeatherMuhurthamWidget } from './TempleWeatherMuhurthamWidget';
import { usePilgrimProfile } from '../hooks/usePilgrimProfile';

export type PilgrimHubTabId =
  | 'sanctuary'
  | 'telecasts'
  | 'promote'
  | 'growth'
  | 'weather'
  | 'countdowns'
  | 'safety'
  | 'dress';

export const PILGRIM_HUB_TAB_EVENT = 'sacred-open-pilgrim-hub-tab';

export function requestPilgrimHubTab(tab: PilgrimHubTabId): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(PILGRIM_HUB_TAB_EVENT, { detail: { tab } }));
}

interface PilgrimHubTabsProps {
  allTemples: ReadonlyArray<SanctuaryTempleEntry>;
  onOpenDeity: (slug: AnyDeityRouteSlug) => void;
  activeDevotees?: number;
  totalVisits?: number | null;
  authReady?: boolean;
  user?: User | null;
  onSignIn?: () => void;
}

const HASH_TO_TAB: Record<string, PilgrimHubTabId> = {
  '#my-sanctuary': 'sanctuary',
  '#live-telecasts': 'telecasts',
  '#promote': 'promote',
  '#share-kit': 'promote',
  '#growth-tracker': 'growth',
  '#revenue-tracker': 'growth',
  '#travel-weather': 'weather',
  '#festival-countdown': 'countdowns',
  '#emergency-safety': 'safety',
  '#dress-etiquette': 'dress',
};

export function PilgrimHubTabs({
  allTemples,
  onOpenDeity,
  activeDevotees = 1,
  totalVisits = null,
  authReady = true,
  user = null,
  onSignIn = () => {},
}: PilgrimHubTabsProps) {
  const { showMalayalam, favoriteSlugs } = usePilgrimProfile();
  const [activeTab, setActiveTab] = useState<PilgrimHubTabId>(() => {
    if (typeof window !== 'undefined') {
      return HASH_TO_TAB[window.location.hash.toLowerCase()] ?? 'sanctuary';
    }
    return 'sanctuary';
  });
  const [expanded, setExpanded] = useState(true);

  useEffect(() => {
    const onOpenTab = (event: Event) => {
      const custom = event as CustomEvent<{ tab?: PilgrimHubTabId }>;
      const requested = custom.detail?.tab;
      if (!requested) return;
      setActiveTab(requested);
      setExpanded(true);
    };

    const onHashChange = () => {
      const mapped = HASH_TO_TAB[window.location.hash.toLowerCase()];
      if (mapped) {
        setActiveTab(mapped);
        setExpanded(true);
      }
    };

    window.addEventListener(PILGRIM_HUB_TAB_EVENT, onOpenTab);
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener(PILGRIM_HUB_TAB_EVENT, onOpenTab);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  const tabs: ReadonlyArray<{
    id: PilgrimHubTabId;
    label: string;
    labelMl: string;
    icon: typeof Star;
    accent?: string;
    badge?: number;
  }> = [
    {
      id: 'sanctuary',
      label: 'My Sanctuary',
      labelMl: 'എന്റെ സങ്കേതം',
      icon: Star,
      badge: favoriteSlugs.length > 0 ? favoriteSlugs.length : undefined,
    },
    {
      id: 'telecasts',
      label: 'Live Telecasts',
      labelMl: 'തത്സമയ സംപ്രേഷണം',
      icon: Radio,
    },
    {
      id: 'promote',
      label: 'Reach & Share',
      labelMl: 'പ്രചാരണവും പങ്കിടലും',
      icon: Megaphone,
    },
    {
      id: 'growth',
      label: 'Growth & Revenue',
      labelMl: 'വളർച്ചയും വരുമാനവും',
      icon: TrendingUp,
    },
    {
      id: 'weather',
      label: 'Weather & Muhurtham',
      labelMl: 'കാലാവസ്ഥ & മുഹൂർത്തം',
      icon: CloudSun,
    },
    {
      id: 'countdowns',
      label: 'Countdowns',
      labelMl: 'ഉത്സവ കൗണ്ട്ഡൗൺ',
      icon: CalendarClock,
    },
    {
      id: 'safety',
      label: 'Emergency & Camps',
      labelMl: 'അടിയന്തര സഹായം',
      icon: ShieldAlert,
      accent: 'text-[#9B1C1C] dark:text-[#FCA5A5]',
    },
    {
      id: 'dress',
      label: 'Dress & Etiquette',
      labelMl: 'വസ്ത്രനിയമങ്ങൾ',
      icon: Shirt,
    },
  ];

  return (
    <section
      id="pilgrim-hub"
      aria-label="Pilgrim Planning Hub"
      className="scroll-mt-20 rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/70 dark:bg-[#0F172A]/75 p-4 sm:p-6 space-y-4"
    >
      {/* Compact Hub Header & Collapse Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9B1C1C] dark:text-[#FDE68A]">
            {showMalayalam ? 'തീർത്ഥാടന സഹായി' : 'Pilgrim Planning Hub'}
          </p>
          <p className="text-xs text-[#57534E] dark:text-[#ABA397] mt-0.5">
            {showMalayalam
              ? 'യാത്രയ്ക്കാവശ്യമായ പ്രധാന വിവരങ്ങൾ ടാബുകളായി തിരഞ്ഞെടുക്കൂ.'
              : 'Switch tabs for your birth star, live telecast channels, weather, festival countdowns, safety numbers, and dress codes.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="h-9 inline-flex items-center justify-center gap-1.5 px-3.5 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF]/90 dark:bg-[#162038] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C] dark:hover:border-[#FCD34D] transition-colors whitespace-nowrap shrink-0"
        >
          {expanded ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" />
              <span>{showMalayalam ? 'ചുരുക്കുക' : 'Collapse'}</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" />
              <span>{showMalayalam ? 'തുറക്കുക' : 'Expand'}</span>
            </>
          )}
        </button>
      </div>

      {/* Tab Selector Strip */}
      <div
        role="tablist"
        aria-label="Pilgrim hub sections"
        className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = expanded && activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setActiveTab(tab.id);
                setExpanded(true);
              }}
              className={`h-9 inline-flex items-center justify-center gap-1.5 px-3.5 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-[#FFFFFF] dark:bg-[#17213A] border-[#B45309]/60 dark:border-[#F59E0B]/60 text-[#1C1917] dark:text-[#F5EDE0] shadow-xs'
                  : 'bg-[#FFFFFF]/55 dark:bg-[#12192B]/60 border-[#E5DDD0] dark:border-[#26324E] text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#F5EDE0] hover:border-[#C7B89E] dark:hover:border-[#475579]'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 shrink-0 ${tab.accent ?? ''}`} />
              <span>{showMalayalam ? tab.labelMl : tab.label}</span>
              {typeof tab.badge === 'number' && (
                <span className="ml-0.5 px-1.5 py-0.5 rounded-md bg-[#EFE9DD] dark:bg-[#253252] text-[10px] font-semibold leading-none tabular-nums text-[#1C1917] dark:text-[#FDE68A]">
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Active Tab Panel */}
      {expanded && (
        <div
          role="tabpanel"
          className="rounded-2xl bg-[#FBF9F5]/95 dark:bg-[#0C111E]/75 border border-[#E5DDD0] dark:border-[#26324E] p-4 sm:p-6"
        >
          {activeTab === 'sanctuary' && (
            <MyPilgrimSanctuaryWidget allTemples={allTemples} onOpenDeity={onOpenDeity} />
          )}
          {activeTab === 'telecasts' && (
            <TempleLiveTelecastsCard onOpenDeity={onOpenDeity} />
          )}
          {activeTab === 'promote' && (
            <PlatformMarketingKit
              allTemples={allTemples}
              activeDevotees={activeDevotees}
              totalVisits={totalVisits}
              onOpenDeity={onOpenDeity}
            />
          )}
          {activeTab === 'growth' && (
            <GrowthTrackerDashboard
              allTemples={allTemples}
              activeDevotees={activeDevotees}
              totalVisits={totalVisits}
              authReady={authReady}
              user={user}
              onSignIn={onSignIn}
            />
          )}
          {activeTab === 'weather' && (
            <TempleWeatherMuhurthamWidget defaultLocationId="sabarimala" defaultDayOffset={1} />
          )}
          {activeTab === 'countdowns' && (
            <FestivalCountdownWidget onOpenDeity={onOpenDeity} />
          )}
          {activeTab === 'safety' && (
            <EmergencyHelplinesCard defaultRegion="sabarimala" compact />
          )}
          {activeTab === 'dress' && (
            <div id="dress-etiquette" className="pt-4">
              <TempleDressCodeGuide />
            </div>
          )}
        </div>
      )}
    </section>
  );
}
