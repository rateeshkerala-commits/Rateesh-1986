import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  increment,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { ArrowUp, Languages, Menu, Moon, Route, Search, Sun, X } from 'lucide-react';
import { AnimatePresence, motion, MotionConfig, useScroll, useSpring } from 'motion/react';
import { AyyappaPortalView } from './components/AyyappaPortalView';
import { CompleteGuideView } from './components/CompleteGuideView';
import { DailyPanchangamWidget } from './components/DailyPanchangamWidget';
import { DailyRashiPhalamWidget } from './components/DailyRashiPhalamWidget';
import { VazhipaduInquiryWidget } from './components/VazhipaduInquiryWidget';
import { KeralaTemplesRouteMap } from './components/KeralaTemplesRouteMap';
import { DeityPortalView, type AnyDeityRouteSlug } from './components/DeityPortalView';
import { KeralaDeitiesPortalView } from './components/KeralaDeitiesPortalView';
import { DEITY_PAGES, DEITY_PAGE_SLUGS, type DeityPageConfig, type DeityPageSlug } from './data/deityPagesData';
import { LOCAL_DEITY_PAGES, LOCAL_DEITY_PAGE_SLUGS, type LocalDeityPageSlug } from './data/localKeralaDeitiesData';
import { KANNUR_TEMPLE_PAGES, KANNUR_TEMPLE_PAGE_SLUGS, type KannurTemplePageSlug } from './data/kannurTemplesData';
import { DirectoryView, type MandalamRecord } from './components/DirectoryView';
import {
  ForumView,
  type ForumReplyRecord,
  type ForumThreadRecord,
} from './components/ForumView';
import { LaunchWebsiteView } from './components/LaunchWebsiteView';
import { LivePoojaView } from './components/LivePoojaView';
import {
  MovementLaunchView,
  type ActiveTab,
  type UnityPledgeRecord,
} from './components/MovementLaunchView';
import { GlobalAudioPlayerWidget } from './components/GlobalAudioPlayerWidget';
import { GlobalQuickSearchModal } from './components/GlobalQuickSearchModal';
import { PilgrimageItineraryModal } from './components/PilgrimageItineraryModal';
import { FestivalCountdownWidget } from './components/FestivalCountdownWidget';
import { TempleWeatherMuhurthamWidget } from './components/TempleWeatherMuhurthamWidget';
import { EmergencyHelplinesCard } from './components/EmergencyHelplinesCard';
import { OfflineIndicator } from './components/OfflineIndicator';
import { MobileBottomNav } from './components/MobileBottomNav';
import { requestPilgrimHubTab } from './components/PilgrimHubTabs';
import { PWAInstallButton } from './components/PWAInstallButton';
import { ShrinesStepsView } from './components/ShrinesStepsView';
import { VrathamJournalView, type VrathamState } from './components/VrathamJournalView';
import {
  STARTER_POOJA_SESSIONS,
  type PoojaOfferingRecord,
  type PoojaParticipantRecord,
  type PoojaSessionRecord,
} from './data/muchilotGuideData';
import { useRecitationPlayer } from './hooks/useRecitationPlayer';
import { usePlatformStats, type PresenceTabKey } from './hooks/usePlatformStats';
import { useTempleTheme } from './hooks/useTempleTheme';
import { TempleNightAmbience } from './components/TempleNightAmbience';
import { formatPlatformCount } from './utils/platformStatsLogic';
import {
  auth,
  BLUEPRINT_LIMITS,
  db,
  FORUM_LANGUAGES,
  googleProvider,
  handleFirestoreError,
  isFirestoreOfflineError,
  OperationType,
  type ForumLanguage,
  type ForumSection,
  type PledgeRole,
  type PoojaOfferingType,
  type PoojaRitualType,
  type PoojaStage,
  type PoojaStatus,
  type SangamRegion,
  type ThreadMediaType,
} from './lib/firebase';
import { getUiStrings, LANGUAGE_METADATA } from './data/translations';
import { getNextRitualStage } from './utils/poojaRitualLogic';

const LANG_STORAGE_KEY = 'muchilot_preferred_language';

function isValidForumLanguage(val: unknown): val is ForumLanguage {
  return typeof val === 'string' && (FORUM_LANGUAGES as readonly string[]).includes(val);
}

const DEFAULT_VRATHAM: VrathamState = {
  startDate: new Date().toISOString().slice(0, 10),
  completedDays: [],
  dailyChecklist: [],
  reflectionNote: '',
};

function formatTimestamp(ts: unknown): { label: string; millis: number } {
  if (ts instanceof Timestamp) {
    const d = ts.toDate();
    return {
      millis: d.getTime(),
      label: d.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
  }
  return { millis: Date.now(), label: 'Just now' };
}

const ALL_DEITY_PAGE_CONFIGS: Record<
  DeityPageSlug | LocalDeityPageSlug | KannurTemplePageSlug,
  DeityPageConfig
> = {
  ...DEITY_PAGES,
  ...LOCAL_DEITY_PAGES,
  ...KANNUR_TEMPLE_PAGES,
};

const TOTAL_STANDALONE_PAGES =
  2 +
  DEITY_PAGE_SLUGS.length +
  LOCAL_DEITY_PAGE_SLUGS.length +
  KANNUR_TEMPLE_PAGE_SLUGS.length;

function resolveTraditionFromHash(rawHash: string): AnyDeityRouteSlug {
  const h = rawHash.toLowerCase().replace(/^#\/?/, '').split('?')[0].replace(/\/$/, '');
  if (!h || h === 'muchilot') return 'muchilot';
  if (h === 'ayyappa') return 'ayyappa';
  if (h === 'kerala-deities' || h === 'kerala') return 'kerala';
  if ((DEITY_PAGE_SLUGS as ReadonlyArray<string>).includes(h)) return h as DeityPageSlug;
  if ((LOCAL_DEITY_PAGE_SLUGS as ReadonlyArray<string>).includes(h)) return h as LocalDeityPageSlug;
  if ((KANNUR_TEMPLE_PAGE_SLUGS as ReadonlyArray<string>).includes(h)) {
    return h as KannurTemplePageSlug;
  }
  return 'muchilot';
}

function isLaunchHash(rawHash: string): boolean {
  const h = rawHash.toLowerCase().replace(/^#\/?/, '').split('?')[0].replace(/\/$/, '');
  return !h || h === 'launch' || h === 'home' || h === 'welcome';
}

export default function App() {
  const { isNight, toggleTheme } = useTempleTheme();
  const [showLaunchSite, setShowLaunchSite] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return isLaunchHash(window.location.hash);
    }
    return true;
  });
  const [activeTradition, setActiveTradition] = useState<AnyDeityRouteSlug>(() => {
    if (typeof window !== 'undefined') {
      return resolveTraditionFromHash(window.location.hash);
    }
    return 'muchilot';
  });
  const [activeTab, setActiveTab] = useState<ActiveTab>('sangam');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickSearchOpen, setQuickSearchOpen] = useState(false);
  const [itineraryOpen, setItineraryOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [openSocialToken, setOpenSocialToken] = useState(0);

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  const presenceTab: PresenceTabKey = showLaunchSite
    ? 'sangam'
    : activeTradition === 'muchilot'
      ? activeTab
      : 'guide';
  const platformStats = usePlatformStats(presenceTab);

  // Sync page title & meta description dynamically as devotees explore individual portals
  useEffect(() => {
    const baseTitle = 'Gods world of Kerala – 52 Temples, Maps & Panchangam';
    const baseDesc =
      'Explore 52 Kerala temple and deity pages with Google Maps routes, daily Panchangam, Rashi horoscopes, Theyyam guides, live telecasts, and verified contacts.';

    let title = baseTitle;
    let desc = baseDesc;
    if (!showLaunchSite) {
      if (activeTradition === 'muchilot') {
        title = 'Muchilot Bhagavathi Amma · Muchilot Sangam | Gods world of Kerala';
        desc = 'Guide to Muchilot Bhagavathi Amma, 58+ North Malabar Kavus, Thottam Pattu audio, live pooja sanctum, and community forum.';
      } else if (activeTradition === 'ayyappa') {
        title = 'Swamy Ayyappa (Sabarimala) Guide | Gods world of Kerala';
        desc = 'Sabarimala pilgrimage guide with 18 Sacred Steps, 41-day Mandala Vratham, verified temple contacts, and live telecast channels.';
      } else if (activeTradition === 'kerala') {
        title = `All ${TOTAL_STANDALONE_PAGES} Kerala Temples & Deities | Gods world of Kerala`;
        desc = 'Browse all 52 standalone Kerala god, goddess, and historic temple pages with routes, timings, and official board contacts.';
      } else {
        const cfg = ALL_DEITY_PAGE_CONFIGS[activeTradition];
        if (cfg) {
          title = `${cfg.wordmark} | Gods world of Kerala`;
          desc = cfg.headerSummary;
        }
      }
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', desc);
  }, [showLaunchSite, activeTradition]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setQuickSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const [pledges, setPledges] = useState<UnityPledgeRecord[]>([]);
  const [customMandalams, setCustomMandalams] = useState<MandalamRecord[]>([]);
  const [joinedMandalamIds, setJoinedMandalamIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('muchilot_joined_chapters');
      return saved ? new Set<string>(JSON.parse(saved)) : new Set<string>();
    } catch {
      return new Set<string>();
    }
  });

  const [threads, setThreads] = useState<ForumThreadRecord[]>([]);
  const [repliesByThread, setRepliesByThread] = useState<Record<string, ForumReplyRecord[]>>({});
  const [loadingRepliesFor, setLoadingRepliesFor] = useState<string | null>(null);

  const [poojaSessions, setPoojaSessions] = useState<PoojaSessionRecord[]>([]);
  const [selectedFirestoreSessionId, setSelectedFirestoreSessionId] = useState<string | null>(null);
  const [offeringsBySession, setOfferingsBySession] = useState<
    Record<string, PoojaOfferingRecord[]>
  >({});
  const [participantsBySession, setParticipantsBySession] = useState<
    Record<string, PoojaParticipantRecord[]>
  >({});
  const [joinedPoojaIds, setJoinedPoojaIds] = useState<Set<string>>(new Set());

  const [preferredLanguage, setPreferredLanguage] = useState<ForumLanguage>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      return isValidForumLanguage(saved) ? saved : 'English';
    } catch {
      return 'English';
    }
  });

  const [vratham, setVratham] = useState<VrathamState>(DEFAULT_VRATHAM);
  const handleChangeLanguage = useCallback(
    async (nextLang: ForumLanguage) => {
      setPreferredLanguage(nextLang);
      try {
        localStorage.setItem(LANG_STORAGE_KEY, nextLang);
      } catch {
        // ignore storage quota
      }
      if (user) {
        const userRef = doc(db, 'users', user.uid);
        try {
          const snap = await getDoc(userRef);
          if (!snap.exists()) {
            const cleanName = (user.displayName || 'Devotee')
              .trim()
              .slice(0, BLUEPRINT_LIMITS.DISPLAY_NAME_MAX);
            await setDoc(userRef, {
              uid: user.uid,
              displayName: cleanName || 'Devotee',
              preferredLanguage: nextLang,
              role: 'devotee',
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          } else {
            await updateDoc(userRef, {
              preferredLanguage: nextLang,
              updatedAt: serverTimestamp(),
            });
          }
        } catch (error) {
          console.warn('Could not sync language preference to profile:', error);
        }
      }
    },
    [user]
  );

  // Keep <html lang="..."> synced with selected language
  useEffect(() => {
    document.documentElement.lang = LANGUAGE_METADATA[preferredLanguage]?.bcp47 ?? 'en';
  }, [preferredLanguage]);

  const activeIndividualDeity =
    activeTradition !== 'muchilot' && activeTradition !== 'ayyappa' && activeTradition !== 'kerala'
      ? ALL_DEITY_PAGE_CONFIGS[activeTradition]
      : null;

  // Sync launch site and all dedicated deity/temple pages with URL hash & document.title
  useEffect(() => {
    if (showLaunchSite) {
      document.title = `Gods world of Kerala — Muchilot Sangam, Saranam Ayyappa & ${TOTAL_STANDALONE_PAGES} Pages`;
      if (typeof window !== 'undefined' && window.location.hash !== '#/launch') {
        window.history.replaceState(null, '', '#/launch');
      }
      return;
    }
    document.title = activeIndividualDeity
      ? activeIndividualDeity.pageTitle
      : activeTradition === 'ayyappa'
        ? 'Saranam Ayyappa — Sacred Guide, Temple Directory & Social Hub'
        : activeTradition === 'kerala'
          ? `Gods of Kerala — All ${TOTAL_STANDALONE_PAGES} Dedicated Deity & Temple Pages`
          : 'Muchilot Bhagavathi Amma — Complete Devotee Guide & Community Forum';
    const targetHash =
      activeTradition === 'kerala' ? '#/kerala-deities' : `#/${activeTradition}`;
    if (typeof window !== 'undefined' && window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
  }, [showLaunchSite, activeTradition, activeIndividualDeity]);

  useEffect(() => {
    const onHashChange = () => {
      if (isLaunchHash(window.location.hash)) {
        setShowLaunchSite(true);
      } else {
        setShowLaunchSite(false);
        setActiveTradition(resolveTraditionFromHash(window.location.hash));
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const switchTradition = (next: AnyDeityRouteSlug) => {
    setShowLaunchSite(false);
    setActiveTradition(next);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLaunchSite = () => {
    setShowLaunchSite(true);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openMuchilotTab = (tab: ActiveTab) => {
    setShowLaunchSite(false);
    setActiveTradition('muchilot');
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Synchronize language changes across open browser tabs
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === LANG_STORAGE_KEY && isValidForumLanguage(e.newValue)) {
        setPreferredLanguage(e.newValue);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const recitation = useRecitationPlayer(preferredLanguage, handleChangeLanguage);
  const ui = getUiStrings(preferredLanguage);

  const navItems: { id: ActiveTab; label: string }[] = [
    { id: 'sangam', label: ui.navSangam },
    { id: 'guide', label: ui.navGuide },
    { id: 'shrines', label: ui.navShrines },
    { id: 'live', label: ui.navLive },
    { id: 'forum', label: ui.navForum },
  ];

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navigate = (tab: ActiveTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openSocialConnect = () => {
    setActiveTab('forum');
    setOpenSocialToken((prev) => prev + 1);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openRecitations = () => {
    setActiveTab('guide');
    setMobileMenuOpen(false);
    window.setTimeout(() => {
      const el = document.getElementById('sec-recitation');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 90);
  };

  // Ensure devotee profile doc exists (no PII stored)
  const ensureUserProfile = useCallback(
    async (u: User) => {
      const userPath = `users/${u.uid}`;
      const userRef = doc(db, 'users', u.uid);
      try {
        const snap = await getDoc(userRef);
        if (!snap.exists()) {
          const cleanName = (u.displayName || 'Devotee')
            .trim()
            .slice(0, BLUEPRINT_LIMITS.DISPLAY_NAME_MAX);
          await setDoc(userRef, {
            uid: u.uid,
            displayName: cleanName || 'Devotee',
            preferredLanguage,
            role: 'devotee',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } else {
          const storedLang = snap.data()?.preferredLanguage;
          const hasLocalOverride = (() => {
            try {
              return Boolean(localStorage.getItem(LANG_STORAGE_KEY));
            } catch {
              return false;
            }
          })();
          if (!hasLocalOverride && isValidForumLanguage(storedLang)) {
            setPreferredLanguage(storedLang);
            try {
              localStorage.setItem(LANG_STORAGE_KEY, storedLang);
            } catch {
              // ignore storage quota
            }
          }
        }
      } catch (error) {
        if (isFirestoreOfflineError(error)) {
          console.warn('Skipping profile sync while Firestore is offline.');
          return;
        }
        handleFirestoreError(error, OperationType.WRITE, userPath);
      }
    },
    [preferredLanguage]
  );

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  // Load public community data (pledges, mandalams, threads)
  const loadPublicCollections = useCallback(async () => {
    try {
      const pledgesSnap = await getDocs(
        query(collection(db, 'pledges'), where('visibility', '==', 'public'), limit(30))
      );
      const loadedPledges = pledgesSnap.docs
        .map((d) => {
          const data = d.data();
          const t = formatTimestamp(data.createdAt);
          return {
            id: d.id,
            authorId: String(data.authorId || ''),
            name: String(data.name || ''),
            city: String(data.city || ''),
            region: data.region as SangamRegion,
            role: data.role as PledgeRole,
            message: String(data.message || ''),
            createdAtLabel: t.label,
            _millis: t.millis,
          };
        })
        .sort((a, b) => b._millis - a._millis)
        .map(({ _millis: _m, ...rest }) => rest);
      setPledges(loadedPledges);
    } catch (error) {
      if (isFirestoreOfflineError(error)) {
        console.warn('Firestore offline: skipping pledges refresh.');
      } else {
        handleFirestoreError(error, OperationType.LIST, 'pledges');
      }
    }

    try {
      const mandalamSnap = await getDocs(
        query(collection(db, 'mandalams'), where('visibility', '==', 'public'), limit(50))
      );
      const loadedMandalams = mandalamSnap.docs
        .map((d) => {
          const data = d.data();
          const t = formatTimestamp(data.createdAt);
          return {
            id: d.id,
            authorId: String(data.authorId || ''),
            name: String(data.name || ''),
            city: String(data.city || ''),
            region: data.region as SangamRegion,
            guruswamiName: String(data.guruswamiName || ''),
            schedule: String(data.schedule || ''),
            sevaFocus: String(data.sevaFocus || ''),
            memberCount: Number(data.memberCount || 1),
            isReference: false,
            _millis: t.millis,
          };
        })
        .sort((a, b) => b._millis - a._millis)
        .map(({ _millis: _m, ...rest }) => rest);
      setCustomMandalams(loadedMandalams);
    } catch (error) {
      if (isFirestoreOfflineError(error)) {
        console.warn('Firestore offline: skipping mandalams refresh.');
      } else {
        handleFirestoreError(error, OperationType.LIST, 'mandalams');
      }
    }

    try {
      const threadSnap = await getDocs(
        query(collection(db, 'threads'), where('visibility', '==', 'public'), limit(50))
      );
      const loadedThreads = threadSnap.docs
        .map((d) => {
          const data = d.data();
          const t = formatTimestamp(data.createdAt);
          return {
            id: d.id,
            authorId: String(data.authorId || ''),
            authorName: String(data.authorName || ''),
            section: data.section as ForumSection,
            language: data.language as ForumLanguage,
            title: String(data.title || ''),
            body: String(data.body || ''),
            sourceCitation: String(data.sourceCitation || ''),
            mediaType: (data.mediaType as ThreadMediaType) || 'none',
            mediaUrl: String(data.mediaUrl || ''),
            stotramId: String(data.stotramId || ''),
            replyCount: Number(data.replyCount || 0),
            createdAtLabel: t.label,
            isReference: false,
            _millis: t.millis,
          };
        })
        .sort((a, b) => b._millis - a._millis)
        .map(({ _millis: _m, ...rest }) => rest);
      setThreads(loadedThreads);
    } catch (error) {
      if (isFirestoreOfflineError(error)) {
        console.warn('Firestore offline: skipping threads refresh.');
      } else {
        handleFirestoreError(error, OperationType.LIST, 'threads');
      }
    }
  }, []);

  useEffect(() => {
    if (!authReady || activeTradition !== 'muchilot') return;
    void loadPublicCollections();
  }, [authReady, activeTradition, loadPublicCollections]);

  // Real-time listener for public Live Bhajan & Pooja rooms (Muchilot portal only)
  useEffect(() => {
    if (!authReady || activeTradition !== 'muchilot') return;
    const q = query(
      collection(db, 'poojaSessions'),
      where('visibility', '==', 'public'),
      limit(20)
    );
    const unsub = onSnapshot(
      q,
      (snap) => {
        const items = snap.docs
          .map((d) => {
            const data = d.data();
            const t = formatTimestamp(data.createdAt);
            return {
              id: d.id,
              hostId: String(data.hostId || ''),
              hostName: String(data.hostName || ''),
              title: String(data.title || ''),
              mandalamName: String(data.mandalamName || ''),
              ritualType: data.ritualType as PoojaRitualType,
              stotramId: String(data.stotramId || 'muchilot-thottam'),
              language: data.language as ForumLanguage,
              status: (data.status as PoojaStatus) || 'live',
              currentStage: (data.currentStage as PoojaStage) || 'Dhyanam',
              participantCount: Number(data.participantCount || 1),
              diyaCount: Number(data.diyaCount || 0),
              flowerCount: Number(data.flowerCount || 0),
              saranamCount: Number(data.saranamCount || 0),
              createdAtLabel: t.label,
              isReference: false,
              _millis: t.millis,
            };
          })
          .sort((a, b) => b._millis - a._millis)
          .map(({ _millis: _m, ...rest }) => rest);
        setPoojaSessions(items);
      },
      (error) => {
        if (isFirestoreOfflineError(error)) {
          console.warn('Firestore offline: live pooja sessions unavailable temporarily.');
          return;
        }
        handleFirestoreError(error, OperationType.LIST, 'poojaSessions');
      }
    );
    return unsub;
  }, [authReady, activeTradition]);

  // Real-time listeners for offerings and participants inside active Firestore room (Muchilot portal only)
  useEffect(() => {
    if (!selectedFirestoreSessionId || activeTradition !== 'muchilot') return;
    const sessionId = selectedFirestoreSessionId;

    const offeringsQ = query(
      collection(db, 'poojaSessions', sessionId, 'offerings'),
      where('sessionId', '==', sessionId),
      limit(25)
    );
    const unsubOfferings = onSnapshot(
      offeringsQ,
      (snap) => {
        const items = snap.docs
          .map((d) => {
            const data = d.data();
            const t = formatTimestamp(data.createdAt);
            return {
              id: d.id,
              sessionId: String(data.sessionId || sessionId),
              authorId: String(data.authorId || ''),
              authorName: String(data.authorName || ''),
              offeringType: data.offeringType as PoojaOfferingType,
              prayerLine: String(data.prayerLine || ''),
              createdAtLabel: t.label,
              _millis: t.millis,
            };
          })
          .sort((a, b) => b._millis - a._millis)
          .map(({ _millis: _m, ...rest }) => rest);
        setOfferingsBySession((prev) => ({ ...prev, [sessionId]: items }));
      },
      (error) => {
        if (isFirestoreOfflineError(error)) {
          console.warn('Firestore offline: live offerings unavailable temporarily.');
          return;
        }
        handleFirestoreError(error, OperationType.LIST, `poojaSessions/${sessionId}/offerings`);
      }
    );

    const participantsQ = query(
      collection(db, 'poojaSessions', sessionId, 'participants'),
      where('sessionId', '==', sessionId),
      limit(30)
    );
    const unsubParticipants = onSnapshot(
      participantsQ,
      (snap) => {
        const items = snap.docs
          .map((d) => {
            const data = d.data();
            const t = formatTimestamp(data.joinedAt);
            return {
              id: d.id,
              sessionId: String(data.sessionId || sessionId),
              userId: String(data.userId || ''),
              devoteeName: String(data.devoteeName || ''),
              city: String(data.city || ''),
              joinedAtLabel: t.label,
              _millis: t.millis,
            };
          })
          .sort((a, b) => b._millis - a._millis)
          .map(({ _millis: _m, ...rest }) => rest);
        setParticipantsBySession((prev) => ({ ...prev, [sessionId]: items }));
        if (user) {
          const hasJoined = items.some((p) => p.userId === user.uid);
          if (hasJoined) {
            setJoinedPoojaIds((prev) => {
              const next = new Set(prev);
              next.add(sessionId);
              return next;
            });
          }
        }
      },
      (error) => {
        if (isFirestoreOfflineError(error)) {
          console.warn('Firestore offline: live participants unavailable temporarily.');
          return;
        }
        handleFirestoreError(
          error,
          OperationType.LIST,
          `poojaSessions/${sessionId}/participants`
        );
      }
    );

    return () => {
      unsubOfferings();
      unsubParticipants();
    };
  }, [selectedFirestoreSessionId, user, activeTradition]);

  // Load user's private Vratham log when signed in on Muchilot portal
  useEffect(() => {
    if (!authReady || !user) {
      setVratham(DEFAULT_VRATHAM);
      return;
    }
    if (activeTradition !== 'muchilot') return;

    const loadVratham = async () => {
      const path = `users/${user.uid}/vratham/current`;
      try {
        const snap = await getDoc(doc(db, 'users', user.uid, 'vratham', 'current'));
        if (snap.exists()) {
          const data = snap.data();
          setVratham({
            startDate: String(data.startDate || DEFAULT_VRATHAM.startDate),
            completedDays: Array.isArray(data.completedDays)
              ? data.completedDays.filter((n): n is number => typeof n === 'number')
              : [],
            dailyChecklist: Array.isArray(data.dailyChecklist)
              ? data.dailyChecklist.filter((s): s is string => typeof s === 'string')
              : [],
            reflectionNote: String(data.reflectionNote || ''),
          });
        }
      } catch (error) {
        if (isFirestoreOfflineError(error)) {
          console.warn('Firestore offline: using default local journal state.');
          return;
        }
        handleFirestoreError(error, OperationType.GET, path);
      }
    };

    void loadVratham();
  }, [authReady, user, activeTradition]);

  const handleSignIn = async () => {
    setAuthNotice(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      await ensureUserProfile(result.user);
    } catch (err) {
      setAuthNotice(err instanceof Error ? err.message : 'Sign in was cancelled.');
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
  };

  const handleSubmitPledge = async (payload: {
    name: string;
    city: string;
    region: SangamRegion;
    role: PledgeRole;
    message: string;
  }) => {
    if (!user) throw new Error('Please sign in first.');
    const path = 'pledges';
    try {
      await addDoc(collection(db, path), {
        authorId: user.uid,
        name: payload.name.slice(0, BLUEPRINT_LIMITS.DISPLAY_NAME_MAX),
        city: payload.city.slice(0, BLUEPRINT_LIMITS.CITY_MAX),
        region: payload.region,
        role: payload.role,
        message: payload.message.slice(0, BLUEPRINT_LIMITS.PLEDGE_MESSAGE_MAX),
        visibility: 'public',
        createdAt: serverTimestamp(),
      });
      await loadPublicCollections();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  const handleCreateMandalam = async (payload: {
    name: string;
    city: string;
    region: SangamRegion;
    guruswamiName: string;
    schedule: string;
    sevaFocus: string;
  }) => {
    if (!user) throw new Error('Please sign in first.');
    const path = 'mandalams';
    try {
      await addDoc(collection(db, path), {
        authorId: user.uid,
        name: payload.name.slice(0, BLUEPRINT_LIMITS.MANDALAM_NAME_MAX),
        city: payload.city.slice(0, BLUEPRINT_LIMITS.CITY_MAX),
        region: payload.region,
        guruswamiName: payload.guruswamiName.slice(0, BLUEPRINT_LIMITS.GURUSWAMI_MAX),
        schedule: payload.schedule.slice(0, BLUEPRINT_LIMITS.SCHEDULE_MAX),
        sevaFocus: payload.sevaFocus.slice(0, BLUEPRINT_LIMITS.SEVA_FOCUS_MAX),
        visibility: 'public',
        memberCount: 1,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      await loadPublicCollections();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  const handleJoinMandalam = async (chapter: MandalamRecord) => {
    if (!user) throw new Error('Please sign in first.');

    if (chapter.isReference) {
      const next = new Set(joinedMandalamIds);
      next.add(chapter.id);
      setJoinedMandalamIds(next);
      try {
        localStorage.setItem('muchilot_joined_chapters', JSON.stringify([...next]));
      } catch {
        // ignore storage quota
      }
      return;
    }

    const memberPath = `mandalams/${chapter.id}/members/${user.uid}`;
    const memberRef = doc(db, 'mandalams', chapter.id, 'members', user.uid);
    try {
      const existingMember = await getDoc(memberRef);
      if (existingMember.exists()) {
        const next = new Set(joinedMandalamIds);
        next.add(chapter.id);
        setJoinedMandalamIds(next);
        return;
      }

      const batch = writeBatch(db);
      const cleanName = (user.displayName || 'Devotee')
        .trim()
        .slice(0, BLUEPRINT_LIMITS.DISPLAY_NAME_MAX);
      batch.set(memberRef, {
        mandalamId: chapter.id,
        userId: user.uid,
        memberName: cleanName || 'Devotee',
        joinedAt: serverTimestamp(),
      });
      batch.update(doc(db, 'mandalams', chapter.id), {
        memberCount: increment(1),
        updatedAt: serverTimestamp(),
      });
      await batch.commit();

      const next = new Set(joinedMandalamIds);
      next.add(chapter.id);
      setJoinedMandalamIds(next);
      try {
        localStorage.setItem('muchilot_joined_chapters', JSON.stringify([...next]));
      } catch {
        // ignore
      }
      await loadPublicCollections();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, memberPath);
    }
  };

  const loadRepliesForThread = useCallback(async (threadId: string) => {
    const path = `threads/${threadId}/replies`;
    setLoadingRepliesFor(threadId);
    try {
      const snap = await getDocs(
        query(collection(db, 'threads', threadId, 'replies'), where('threadId', '==', threadId), limit(50))
      );
      const items = snap.docs
        .map((d) => {
          const data = d.data();
          const t = formatTimestamp(data.createdAt);
          return {
            id: d.id,
            threadId: String(data.threadId || threadId),
            authorId: String(data.authorId || ''),
            authorName: String(data.authorName || ''),
            body: String(data.body || ''),
            sourceCitation: String(data.sourceCitation || ''),
            createdAtLabel: t.label,
            _millis: t.millis,
          };
        })
        .sort((a, b) => a._millis - b._millis)
        .map(({ _millis: _m, ...rest }) => rest);
      setRepliesByThread((prev) => ({ ...prev, [threadId]: items }));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    } finally {
      setLoadingRepliesFor(null);
    }
  }, []);

  const handleSelectThread = (thread: ForumThreadRecord) => {
    if (!thread.isReference) {
      void loadRepliesForThread(thread.id);
    }
  };

  const handleCreateThread = async (payload: {
    section: ForumSection;
    language: ForumLanguage;
    title: string;
    body: string;
    sourceCitation: string;
    mediaType: ThreadMediaType;
    mediaUrl: string;
    stotramId: string;
  }) => {
    if (!user) throw new Error('Please sign in first.');
    const path = 'threads';
    const cleanName = (user.displayName || 'Devotee')
      .trim()
      .slice(0, BLUEPRINT_LIMITS.DISPLAY_NAME_MAX);
    try {
      await addDoc(collection(db, path), {
        authorId: user.uid,
        authorName: cleanName || 'Devotee',
        section: payload.section,
        language: payload.language,
        title: payload.title.slice(0, BLUEPRINT_LIMITS.THREAD_TITLE_MAX),
        body: payload.body.slice(0, BLUEPRINT_LIMITS.THREAD_BODY_MAX),
        sourceCitation: payload.sourceCitation.slice(0, BLUEPRINT_LIMITS.SOURCE_CITATION_MAX),
        mediaType: payload.mediaType,
        mediaUrl: payload.mediaUrl.slice(0, BLUEPRINT_LIMITS.THREAD_MEDIA_URL_MAX),
        stotramId: payload.stotramId.slice(0, 64),
        visibility: 'public',
        replyCount: 0,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      await loadPublicCollections();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  const handleDeleteThread = async (threadId: string) => {
    if (!user) return;
    const path = `threads/${threadId}`;
    try {
      await deleteDoc(doc(db, 'threads', threadId));
      await loadPublicCollections();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const handleCreateReply = async (payload: {
    threadId: string;
    body: string;
    sourceCitation: string;
  }) => {
    if (!user) throw new Error('Please sign in first.');
    const path = `threads/${payload.threadId}/replies`;
    const cleanName = (user.displayName || 'Devotee')
      .trim()
      .slice(0, BLUEPRINT_LIMITS.DISPLAY_NAME_MAX);

    try {
      const batch = writeBatch(db);
      const replyRef = doc(collection(db, 'threads', payload.threadId, 'replies'));
      batch.set(replyRef, {
        threadId: payload.threadId,
        authorId: user.uid,
        authorName: cleanName || 'Devotee',
        body: payload.body.slice(0, BLUEPRINT_LIMITS.REPLY_BODY_MAX),
        sourceCitation: payload.sourceCitation.slice(0, BLUEPRINT_LIMITS.SOURCE_CITATION_MAX),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      batch.update(doc(db, 'threads', payload.threadId), {
        replyCount: increment(1),
        updatedAt: serverTimestamp(),
      });
      await batch.commit();
      await Promise.all([loadRepliesForThread(payload.threadId), loadPublicCollections()]);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const handleDeleteReply = async (threadId: string, replyId: string) => {
    if (!user) return;
    const path = `threads/${threadId}/replies/${replyId}`;
    try {
      await deleteDoc(doc(db, 'threads', threadId, 'replies', replyId));
      await loadRepliesForThread(threadId);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const handleSaveVratham = async (next: VrathamState) => {
    if (!user) throw new Error('Please sign in first.');
    const path = `users/${user.uid}/vratham/current`;
    const ref = doc(db, 'users', user.uid, 'vratham', 'current');
    try {
      const existing = await getDoc(ref);
      const cleanDays = next.completedDays.slice(0, BLUEPRINT_LIMITS.VRATHAM_MAX_DAYS);
      const cleanChecklist = next.dailyChecklist.slice(0, BLUEPRINT_LIMITS.VRATHAM_MAX_CHECKLIST);
      const cleanNote = next.reflectionNote.slice(0, BLUEPRINT_LIMITS.REFLECTION_NOTE_MAX);

      if (existing.exists()) {
        await setDoc(
          ref,
          {
            ownerId: user.uid,
            startDate: next.startDate,
            completedDays: cleanDays,
            dailyChecklist: cleanChecklist,
            reflectionNote: cleanNote,
            createdAt: existing.data().createdAt,
            updatedAt: serverTimestamp(),
          },
          { merge: false }
        );
      } else {
        await setDoc(ref, {
          ownerId: user.uid,
          startDate: next.startDate,
          completedDays: cleanDays,
          dailyChecklist: cleanChecklist,
          reflectionNote: cleanNote,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      setVratham({
        startDate: next.startDate,
        completedDays: cleanDays,
        dailyChecklist: cleanChecklist,
        reflectionNote: cleanNote,
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const handleSelectPoojaSession = useCallback((session: PoojaSessionRecord) => {
    if (!session.isReference) {
      setSelectedFirestoreSessionId(session.id);
    } else {
      setSelectedFirestoreSessionId(null);
    }
  }, []);

  const handleCreatePoojaSession = async (payload: {
    title: string;
    mandalamName: string;
    ritualType: PoojaRitualType;
    stotramId: string;
    language: ForumLanguage;
  }): Promise<string> => {
    if (!user) throw new Error('Please sign in first.');
    const path = 'poojaSessions';
    const cleanHost = (user.displayName || 'Devotee')
      .trim()
      .slice(0, BLUEPRINT_LIMITS.DISPLAY_NAME_MAX);
    try {
      const created = await addDoc(collection(db, path), {
        hostId: user.uid,
        hostName: cleanHost || 'Devotee',
        title: payload.title.slice(0, BLUEPRINT_LIMITS.POOJA_TITLE_MAX),
        mandalamName: payload.mandalamName.slice(0, BLUEPRINT_LIMITS.POOJA_MANDALAM_MAX),
        ritualType: payload.ritualType,
        stotramId: payload.stotramId.slice(0, 64),
        language: payload.language,
        status: 'live',
        currentStage: 'Dhyanam',
        participantCount: 1,
        diyaCount: 0,
        flowerCount: 0,
        saranamCount: 0,
        visibility: 'public',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setSelectedFirestoreSessionId(created.id);
      return created.id;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  const handleJoinPoojaSession = async (session: PoojaSessionRecord, city: string) => {
    if (!user) throw new Error('Please sign in first.');
    const partPath = `poojaSessions/${session.id}/participants/${user.uid}`;
    const partRef = doc(db, 'poojaSessions', session.id, 'participants', user.uid);
    try {
      const existing = await getDoc(partRef);
      if (existing.exists()) {
        setJoinedPoojaIds((prev) => new Set(prev).add(session.id));
        return;
      }
      const cleanName = (user.displayName || 'Devotee')
        .trim()
        .slice(0, BLUEPRINT_LIMITS.DISPLAY_NAME_MAX);
      const batch = writeBatch(db);
      batch.set(partRef, {
        sessionId: session.id,
        userId: user.uid,
        devoteeName: cleanName || 'Devotee',
        city: city.slice(0, BLUEPRINT_LIMITS.CITY_MAX),
        joinedAt: serverTimestamp(),
      });
      batch.update(doc(db, 'poojaSessions', session.id), {
        participantCount: increment(1),
        updatedAt: serverTimestamp(),
      });
      await batch.commit();
      setJoinedPoojaIds((prev) => new Set(prev).add(session.id));
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, partPath);
    }
  };

  const handleSubmitPoojaOffering = async (
    session: PoojaSessionRecord,
    offeringType: PoojaOfferingType,
    prayerLine: string
  ) => {
    if (!user) throw new Error('Please sign in first.');
    const path = `poojaSessions/${session.id}/offerings`;
    const cleanName = (user.displayName || 'Devotee')
      .trim()
      .slice(0, BLUEPRINT_LIMITS.DISPLAY_NAME_MAX);
    try {
      const batch = writeBatch(db);
      const offeringRef = doc(collection(db, 'poojaSessions', session.id, 'offerings'));
      batch.set(offeringRef, {
        sessionId: session.id,
        authorId: user.uid,
        authorName: cleanName || 'Devotee',
        offeringType,
        prayerLine: prayerLine.slice(0, BLUEPRINT_LIMITS.POOJA_PRAYER_MAX),
        createdAt: serverTimestamp(),
      });

      const counterPatch =
        offeringType === 'diya'
          ? { diyaCount: increment(1) }
          : offeringType === 'flowers' || offeringType === 'camphor'
          ? { flowerCount: increment(1) }
          : { saranamCount: increment(1) };

      batch.update(doc(db, 'poojaSessions', session.id), {
        ...counterPatch,
        updatedAt: serverTimestamp(),
      });
      await batch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const handleAdvancePoojaStage = async (session: PoojaSessionRecord) => {
    if (!user || session.hostId !== user.uid) return;
    const path = `poojaSessions/${session.id}`;
    try {
      await updateDoc(doc(db, 'poojaSessions', session.id), {
        currentStage: getNextRitualStage(session.currentStage),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col relative text-[#1C1917] dark:text-[#F5EDE0] bg-[#FBF9F5] dark:bg-[#0C111E] transition-colors duration-300">
        <TempleNightAmbience />
        <div className="relative z-10 min-h-screen flex flex-col">
        {mapsQuotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}
        {/* Top Bar Contract: Zone 1 (Wordmark) — Zone 2 (5 Single-Line Nav Links) — Zone 3 (Language + 1 Primary Action) */}
        {showLaunchSite ? (
          <>
            <header className="sticky top-0 z-40 bg-[#FBF9F5]/90 dark:bg-[#0C111E]/90 backdrop-blur-md border-b border-[#E5DDD0] dark:border-[#26324E]">
              <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
                <button
                  type="button"
                  onClick={openLaunchSite}
                  className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F5EDE0] whitespace-nowrap shrink-0"
                >
                  Sacred Kerala
                </button>
                <nav
                  aria-label="Launch navigation"
                  className="hidden md:flex items-center gap-6 text-sm font-medium text-[#57534E] dark:text-[#ABA397]"
                >
                  <button
                    type="button"
                    onClick={() => switchTradition('muchilot')}
                    className="hover:text-[#1C1917] dark:hover:text-[#FFFBEB] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                  >
                    Muchilot
                  </button>
                  <button
                    type="button"
                    onClick={() => switchTradition('ayyappa')}
                    className="hover:text-[#1C1917] dark:hover:text-[#FFFBEB] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                  >
                    Ayyappa
                  </button>
                  <button
                    type="button"
                    onClick={() => switchTradition('kerala')}
                    className="hover:text-[#1C1917] dark:hover:text-[#FFFBEB] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                  >
                    All Deities
                  </button>
                  <button
                    type="button"
                    onClick={() => openMuchilotTab('live')}
                    className="hover:text-[#1C1917] dark:hover:text-[#FFFBEB] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                  >
                    Live Pooja
                  </button>
                </nav>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setQuickSearchOpen(true)}
                    aria-label="Quick search across temples, chants, and tools"
                    title="Quick Search (Ctrl/⌘ K)"
                    className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-medium border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6] dark:bg-[#162038] text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C] dark:hover:border-[#FCD34D]/60 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Search className="w-3.5 h-3.5 shrink-0" />
                    <span className="hidden sm:inline">Search</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setItineraryOpen(true)}
                    aria-label="Open pilgrimage itinerary builder"
                    title="Pilgrimage Trip Planner"
                    className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-medium border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6] dark:bg-[#162038] text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#1E3A5F] dark:hover:border-[#93C5FD]/60 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Route className="w-3.5 h-3.5 shrink-0" />
                    <span>Trip Plan</span>
                  </button>
                  <PWAInstallButton />
                  <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label={isNight ? 'Switch to Day Mode' : 'Switch to Temple Night Mode'}
                    aria-pressed={isNight}
                    title={isNight ? 'Switch to Day Mode' : 'Switch to Temple Night Mode'}
                    className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-lg text-xs font-medium border border-[#D6CEBE] dark:border-[#FCD34D]/35 bg-[#F4EFE6] dark:bg-[#162038] text-[#1C1917] dark:text-[#FDE68A] hover:border-[#9B1C1C] dark:hover:border-[#F59E0B] transition-colors whitespace-nowrap shrink-0"
                  >
                    {isNight ? <Sun className="w-3.5 h-3.5 shrink-0" /> : <Moon className="w-3.5 h-3.5 shrink-0" />}
                    <span className="hidden sm:inline">{isNight ? 'Day' : 'Night'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => switchTradition('muchilot')}
                    className="px-3 sm:px-4 py-2 rounded-lg text-xs font-medium bg-[#1C1917] dark:bg-[#253252] dark:border dark:border-[#FCD34D]/30 text-[#FBF9F5] hover:bg-[#332E2A] dark:hover:bg-[#304067] transition-colors whitespace-nowrap shrink-0"
                  >
                    Enter
                  </button>
                </div>
              </div>
            </header>

            <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pb-20">
              <LaunchWebsiteView
                onOpenDeity={switchTradition}
                onOpenMuchilotTab={openMuchilotTab}
                activeDevotees={platformStats.activeDevotees}
                totalVisits={platformStats.totalVisits}
                authReady={authReady}
                user={user}
                onSignIn={handleSignIn}
              />
            </main>

            <footer className="border-t border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/85 dark:bg-[#131B2E]/85 pt-10 pb-28 lg:py-10 px-4 sm:px-6">
              <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-6 text-xs text-[#57534E] dark:text-[#ABA397]">
                <div className="space-y-1.5 max-w-lg">
                  <p className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Sacred Kerala · Launch Site
                  </p>
                  <p className="leading-relaxed">
                    A calm digital home for Muchilot Sangam, Saranam Ayyappa, and{' '}
                    {TOTAL_STANDALONE_PAGES} separately maintained Kerala deity &amp; temple pages.
                    Confirm festival timings and bookings directly through the published temple
                    boards and ancestral Kavu committees.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-5 self-start md:self-end">
                  <button
                    type="button"
                    onClick={() => switchTradition('muchilot')}
                    className="hover:text-[#1C1917] dark:hover:text-[#FFFBEB] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
                  >
                    Muchilot Sangam
                  </button>
                  <button
                    type="button"
                    onClick={() => switchTradition('ayyappa')}
                    className="hover:text-[#1C1917] dark:hover:text-[#FFFBEB] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
                  >
                    Saranam Ayyappa
                  </button>
                  <button
                    type="button"
                    onClick={() => switchTradition('kerala')}
                    className="hover:text-[#1C1917] dark:hover:text-[#FFFBEB] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
                  >
                    All {TOTAL_STANDALONE_PAGES} Deity Pages
                  </button>
                  <button
                    type="button"
                    onClick={() => openMuchilotTab('live')}
                    className="hover:text-[#1C1917] dark:hover:text-[#FFFBEB] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
                  >
                    Live Pooja
                  </button>
                </div>
              </div>
              <div className="max-w-6xl mx-auto mt-5 pt-4 border-t border-[#E5DDD0]/80 dark:border-[#26324E]/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-[#57534E] dark:text-[#ABA397]">
                <span className="tabular-nums">
                  Active devotees now:{' '}
                  <strong className="text-[#14532D] dark:text-[#86EFAC]">
                    {formatPlatformCount(platformStats.activeDevotees)}
                  </strong>
                  {platformStats.totalVisits !== null && (
                    <>
                      {' '}· Total visits:{' '}
                      <strong className="text-[#1C1917] dark:text-[#F5EDE0]">
                        {formatPlatformCount(platformStats.totalVisits)}
                      </strong>
                    </>
                  )}
                </span>
                <span>Share freely with families &amp; temple committees worldwide</span>
              </div>
            </footer>
          </>
        ) : (
          <>
        <header className="sticky top-0 z-40 bg-[#FBF9F5]/85 dark:bg-[#0C111E]/85 backdrop-blur-md border-b border-[#E5DDD0] dark:border-[#26324E]">
          {/* Three-Page Sacred Directory Switcher */}
          <div className="border-b border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/95 dark:bg-[#131B2E]/95">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between gap-4 text-xs overflow-x-auto">
              <div className="flex items-center gap-1" role="tablist" aria-label="Sacred Pages">
                <button
                  type="button"
                  onClick={openLaunchSite}
                  className="px-2.5 py-1 rounded-md font-medium text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB] transition-colors whitespace-nowrap shrink-0"
                >
                  Launch Site
                </button>
                <span aria-hidden="true" className="text-[#C7B89E] px-0.5">|</span>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTradition === 'muchilot'}
                  onClick={() => switchTradition('muchilot')}
                  className={`px-3 py-1 rounded-md font-medium transition-colors whitespace-nowrap shrink-0 ${
                    activeTradition === 'muchilot'
                      ? 'bg-[#9B1C1C] text-[#FBF9F5]'
                      : 'text-[#44403C] dark:text-[#D1C6B5] hover:text-[#9B1C1C] dark:hover:text-[#FCA5A5]'
                  }`}
                >
                  Muchilot Bhagavathi
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTradition === 'ayyappa'}
                  onClick={() => switchTradition('ayyappa')}
                  className={`px-3 py-1 rounded-md font-medium transition-colors whitespace-nowrap shrink-0 ${
                    activeTradition === 'ayyappa'
                      ? 'bg-[#14532D] text-[#FBF9F5]'
                      : 'text-[#44403C] dark:text-[#D1C6B5] hover:text-[#14532D] dark:hover:text-[#A7F3D0]'
                  }`}
                >
                  Swamy Ayyappa
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTradition === 'kerala' || Boolean(activeIndividualDeity)}
                  onClick={() => switchTradition('kerala')}
                  className={`px-3 py-1 rounded-md font-medium transition-colors whitespace-nowrap shrink-0 ${
                    activeTradition === 'kerala' || activeIndividualDeity
                      ? 'bg-[#1E3A5F] text-[#FBF9F5]'
                      : 'text-[#44403C] dark:text-[#D1C6B5] hover:text-[#1E3A5F] dark:hover:text-[#BFDBFE]'
                  }`}
                >
                  Gods of Kerala ({TOTAL_STANDALONE_PAGES})
                </button>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setQuickSearchOpen(true)}
                  aria-label="Quick search across temples, chants, and tools"
                  title="Quick Search (Ctrl/⌘ K)"
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#19233D] text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C] dark:hover:border-[#FCD34D]/60 transition-colors whitespace-nowrap shrink-0"
                >
                  <Search className="w-3 h-3 shrink-0" />
                  <span className="hidden sm:inline">Search</span>
                </button>
                <button
                  type="button"
                  onClick={() => setItineraryOpen(true)}
                  aria-label="Open pilgrimage itinerary builder"
                  title="Pilgrimage Trip Planner"
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#19233D] text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#1E3A5F] dark:hover:border-[#93C5FD]/60 transition-colors whitespace-nowrap shrink-0"
                >
                  <Route className="w-3 h-3 shrink-0" />
                  <span className="hidden sm:inline">Trip Plan</span>
                </button>
                <span className="hidden lg:inline text-[11px] text-[#57534E] dark:text-[#ABA397] whitespace-nowrap">
                  {activeIndividualDeity
                    ? `${activeIndividualDeity.wordmark}`
                    : activeTradition === 'ayyappa'
                      ? 'Swamy Ayyappa'
                      : activeTradition === 'kerala'
                        ? `${TOTAL_STANDALONE_PAGES} Deity Pages`
                        : 'Muchilot Bhagavathi'}
                </span>
                <PWAInstallButton compact />
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={isNight ? 'Switch to Day Mode' : 'Switch to Temple Night Mode'}
                  aria-pressed={isNight}
                  title={isNight ? 'Switch to Day Mode' : 'Switch to Temple Night Mode'}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium border border-[#D6CEBE] dark:border-[#FCD34D]/35 bg-[#FBF9F5] dark:bg-[#19233D] text-[#1C1917] dark:text-[#FDE68A] hover:border-[#9B1C1C] dark:hover:border-[#F59E0B] transition-colors whitespace-nowrap shrink-0"
                >
                  {isNight ? <Sun className="w-3 h-3 shrink-0" /> : <Moon className="w-3 h-3 shrink-0" />}
                  <span>{isNight ? 'Day' : 'Night'}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-6">
            {/* Zone 1: Single text element wordmark */}
            <button
              type="button"
              onClick={() => {
                if (activeTradition !== 'muchilot') {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                  navigate('sangam');
                }
              }}
              style={activeIndividualDeity ? { color: activeIndividualDeity.theme.primary } : undefined}
              className={`font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F5EDE0] transition-colors whitespace-nowrap shrink-0 text-left ${
                activeTradition === 'ayyappa'
                  ? 'hover:text-[#14532D] dark:hover:text-[#A7F3D0]'
                  : activeTradition === 'kerala'
                    ? 'hover:text-[#1E3A5F] dark:hover:text-[#BFDBFE]'
                    : 'hover:text-[#9B1C1C] dark:hover:text-[#FCA5A5]'
              }`}
            >
              {activeIndividualDeity
                ? activeIndividualDeity.wordmark
                : activeTradition === 'ayyappa'
                  ? 'Saranam Ayyappa'
                  : activeTradition === 'kerala'
                    ? 'Gods of Kerala'
                    : 'Muchilot Sangam'}
            </button>

            {/* Zone 2: 5 concise single-line text links (hidden on dedicated deity pages) */}
            {activeTradition === 'muchilot' ? (
              <nav
                aria-label="Primary Navigation"
                className="hidden lg:flex items-center gap-5 text-sm font-medium"
              >
                {navItems.map((item) => {
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigate(item.id)}
                      className={`relative whitespace-nowrap shrink-0 py-1.5 transition-colors ${
                        active
                          ? 'text-[#9B1C1C] dark:text-[#F87171]'
                          : 'text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB]'
                      }`}
                    >
                      {item.label}
                      {active && (
                        <motion.span
                          layoutId="primary-nav-underline"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#9B1C1C] rounded-full"
                        />
                      )}
                    </button>
                  );
                })}
              </nav>
            ) : (
              <div className="hidden lg:flex items-center gap-4 text-xs font-medium text-[#57534E] dark:text-[#ABA397]">
                <span className="truncate max-w-lg">
                  {activeIndividualDeity
                    ? activeIndividualDeity.headerSummary
                    : activeTradition === 'kerala'
                      ? `${TOTAL_STANDALONE_PAGES} Separate Deity & Temple Pages · 4 Official Devaswom Boards`
                      : 'Sabarimala · Pathinettam Padi · Verified Temple Directory'}
                </span>
              </div>
            )}

            {/* Zone 3: Language Switcher + page-specific action */}
            <div className="flex items-center gap-2.5 shrink-0">
              <div className="hidden sm:flex items-center gap-1.5 px-2 py-1 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/70 dark:bg-[#131B2E]/70">
                <Languages
                  className="w-3.5 h-3.5 shrink-0"
                  style={{
                    color: activeIndividualDeity
                      ? activeIndividualDeity.theme.primary
                      : activeTradition === 'ayyappa'
                        ? '#14532D'
                        : activeTradition === 'kerala'
                          ? '#1E3A5F'
                          : '#9B1C1C',
                  }}
                  aria-hidden="true"
                />
                <select
                  aria-label="Preferred Language"
                  value={preferredLanguage}
                  onChange={(e) => void handleChangeLanguage(e.target.value as ForumLanguage)}
                  className="bg-transparent text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] focus:outline-none max-w-[128px] cursor-pointer"
                >
                  {FORUM_LANGUAGES.map((lang) => (
                    <option key={lang} value={lang}>
                      {lang === 'English'
                        ? 'English'
                        : `${LANGUAGE_METADATA[lang].nativeLabel} (${lang})`}
                    </option>
                  ))}
                </select>
              </div>

              {activeTradition === 'muchilot' ? (
                <>
                  {user ? (
                    <button
                      type="button"
                      onClick={() => navigate('vratham')}
                      className={`px-4 py-2 rounded-lg text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 shadow-xs ${
                        activeTab === 'vratham'
                          ? 'bg-[#9B1C1C] text-[#FBF9F5]'
                          : 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] hover:bg-[#332E2A] dark:hover:bg-[#304067]'
                      }`}
                    >
                      Kavu Journal
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSignIn}
                      className="px-4 py-2 rounded-lg text-xs font-medium bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] hover:bg-[#332E2A] dark:hover:bg-[#304067] transition-all duration-200 whitespace-nowrap shrink-0 shadow-xs"
                    >
                      Sign In
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen((prev) => !prev)}
                    aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={mobileMenuOpen}
                    className="lg:hidden p-2 rounded-lg text-[#1C1917] dark:text-[#F5EDE0] border border-[#E5DDD0] dark:border-[#26324E] bg-[#FBF9F5] dark:bg-[#0C111E] hover:bg-[#F4EFE6] dark:hover:bg-[#1A243C] transition-colors"
                  >
                    {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => switchTradition('kerala')}
                  className="px-3.5 py-2 rounded-lg text-xs font-medium border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#1E3A5F] dark:hover:border-[#93C5FD]/70 transition-colors whitespace-nowrap shrink-0"
                >
                  {activeTradition === 'kerala' ? `${TOTAL_STANDALONE_PAGES} Pages` : 'All Gods'}
                </button>
              )}
            </div>
          </div>

          {/* Reading Depth Indicator themed to the active deity */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleX: smoothProgress,
              background: activeIndividualDeity
                ? `linear-gradient(90deg, ${activeIndividualDeity.theme.primary}, ${activeIndividualDeity.theme.secondary})`
                : activeTradition === 'ayyappa'
                  ? 'linear-gradient(90deg, #14532D, #B45309)'
                  : activeTradition === 'kerala'
                    ? 'linear-gradient(90deg, #1E3A5F, #B45309)'
                    : 'linear-gradient(90deg, #9B1C1C, #B45309, #D97706)',
            }}
            className="h-[2px] origin-left"
          />

          {/* Collapsible Mobile Navigation Drawer (Muchilot portal only) */}
          <AnimatePresence>
            {mobileMenuOpen && activeTradition === 'muchilot' && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="lg:hidden border-t border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/95 dark:bg-[#131B2E]/95 backdrop-blur-md px-4 py-4 space-y-2 shadow-lg"
              >
                <div className="pb-2 mb-1 border-b border-[#D6CEBE] dark:border-[#344263] flex items-center justify-between gap-2">
                  <label
                    htmlFor="mobile-language-select"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E] dark:text-[#ABA397]"
                  >
                    <Languages className="w-3.5 h-3.5 text-[#9B1C1C] dark:text-[#F87171]" />
                    Language
                  </label>
                  <select
                    id="mobile-language-select"
                    aria-label="Preferred Language Mobile"
                    value={preferredLanguage}
                    onChange={(e) => void handleChangeLanguage(e.target.value as ForumLanguage)}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                  >
                    {FORUM_LANGUAGES.map((lang) => (
                      <option key={lang} value={lang}>
                        {lang === 'English'
                          ? 'English'
                          : `${LANGUAGE_METADATA[lang].nativeLabel} (${lang})`}
                      </option>
                    ))}
                  </select>
                </div>

                {navItems.map((item) => {
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigate(item.id)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        active
                          ? 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5]'
                          : 'text-[#292524] dark:text-[#EAE0D0] hover:bg-[#EBE3D5] dark:hover:bg-[#1E2A45]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
                <div className="pt-2 border-t border-[#D6CEBE] dark:border-[#344263] flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => navigate('directory')}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      activeTab === 'directory'
                        ? 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5]'
                        : 'text-[#292524] dark:text-[#EAE0D0] hover:bg-[#EBE3D5] dark:hover:bg-[#1E2A45]'
                    }`}
                  >
                    Regional Kavu Directory
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setItineraryOpen(true);
                    }}
                    className="w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium text-[#292524] dark:text-[#EAE0D0] hover:bg-[#EBE3D5] dark:hover:bg-[#1E2A45] transition-colors"
                  >
                    Pilgrimage Itinerary Builder
                  </button>
                  <button
                    type="button"
                    onClick={openSocialConnect}
                    className="w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium text-[#292524] dark:text-[#EAE0D0] hover:bg-[#EBE3D5] dark:hover:bg-[#1E2A45] transition-colors"
                  >
                    Social Connect &amp; Share
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('vratham')}
                    className="w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium bg-[#9B1C1C] text-[#FBF9F5]"
                  >
                    Kavu Offerings &amp; Prayer Journal
                  </button>
                  <PWAInstallButton fullWidth label="Install App for Offline Use" />
                  {!user && (
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        void handleSignIn();
                      }}
                      className="w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium border border-[#1C1917] text-[#1C1917] dark:text-[#F5EDE0]"
                    >
                      Sign In with Google
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        {/* Main Content Container */}
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pb-20">
          {authNotice && (
            <div className="mt-4 p-3.5 rounded-lg text-xs bg-[#FEF2F2] dark:bg-[#2F1419] border border-[#FECACA] dark:border-[#7F2A35] text-[#991B1B] dark:text-[#FCA5A5] flex items-center justify-between">
              <span>{authNotice}</span>
              <button
                type="button"
                onClick={() => setAuthNotice(null)}
                className="underline ml-4"
              >
                Dismiss
              </button>
            </div>
          )}

          {activeIndividualDeity ? (
            <DeityPortalView
              config={activeIndividualDeity}
              preferredLanguage={preferredLanguage}
              onChangeLanguage={handleChangeLanguage}
              onNavigateRoute={switchTradition}
            />
          ) : activeTradition === 'ayyappa' ? (
            <AyyappaPortalView
              preferredLanguage={preferredLanguage}
              onChangeLanguage={handleChangeLanguage}
              onSwitchToMuchilot={() => switchTradition('muchilot')}
            />
          ) : activeTradition === 'kerala' ? (
            <KeralaDeitiesPortalView
              preferredLanguage={preferredLanguage}
              onChangeLanguage={handleChangeLanguage}
              onSwitchTradition={switchTradition}
            />
          ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              {activeTab === 'sangam' && (
                <>
                  <MovementLaunchView
                    onNavigate={navigate}
                    onOpenRecitations={openRecitations}
                    recitation={recitation}
                    userUid={user?.uid ?? null}
                    userName={user?.displayName ?? null}
                    onSignIn={handleSignIn}
                    pledges={pledges}
                    onSubmitPledge={handleSubmitPledge}
                    liveRoomCount={poojaSessions.length + STARTER_POOJA_SESSIONS.length}
                    liveParticipantTotal={[...poojaSessions, ...STARTER_POOJA_SESSIONS].reduce(
                      (sum, s) => sum + s.participantCount,
                      0
                    )}
                    preferredLanguage={preferredLanguage}
                  />
                  <div className="mt-8 space-y-4">
                    <FestivalCountdownWidget
                      onOpenDeity={switchTradition}
                      defaultMalayalam={preferredLanguage === 'Malayalam'}
                      compact
                    />
                    <TempleWeatherMuhurthamWidget
                      defaultLocationId="kannur"
                      defaultDayOffset={1}
                      accentColor="#9B1C1C"
                      compact
                    />
                    <EmergencyHelplinesCard defaultRegion="north-malabar" compact />
                  </div>
                </>
              )}

              {activeTab === 'guide' && <CompleteGuideView recitation={recitation} />}

              {activeTab === 'shrines' && <ShrinesStepsView />}

              {activeTab === 'live' && (
                <LivePoojaView
                  userUid={user?.uid ?? null}
                  userName={user?.displayName ?? null}
                  onSignIn={handleSignIn}
                  customSessions={poojaSessions}
                  joinedSessionIds={joinedPoojaIds}
                  offeringsBySession={offeringsBySession}
                  participantsBySession={participantsBySession}
                  onSelectSession={handleSelectPoojaSession}
                  onCreateSession={handleCreatePoojaSession}
                  onJoinSession={handleJoinPoojaSession}
                  onSubmitOffering={handleSubmitPoojaOffering}
                  onAdvanceStage={handleAdvancePoojaStage}
                  recitation={recitation}
                  onOpenRecitations={openRecitations}
                  preferredLanguage={preferredLanguage}
                />
              )}

              {activeTab === 'directory' && (
                <DirectoryView
                  userUid={user?.uid ?? null}
                  onSignIn={handleSignIn}
                  customMandalams={customMandalams}
                  joinedMandalamIds={joinedMandalamIds}
                  onJoinMandalam={handleJoinMandalam}
                  onCreateMandalam={handleCreateMandalam}
                />
              )}

              {activeTab === 'forum' && (
                <ForumView
                  userUid={user?.uid ?? null}
                  userName={user?.displayName ?? null}
                  onSignIn={handleSignIn}
                  threads={threads}
                  repliesByThread={repliesByThread}
                  loadingRepliesFor={loadingRepliesFor}
                  onSelectThread={handleSelectThread}
                  onCreateThread={handleCreateThread}
                  onDeleteThread={handleDeleteThread}
                  onCreateReply={handleCreateReply}
                  onDeleteReply={handleDeleteReply}
                  preferredLanguage={preferredLanguage}
                  onChangeLanguage={handleChangeLanguage}
                  recitation={recitation}
                  openSocialToken={openSocialToken}
                />
              )}

              {activeTab === 'vratham' && (
                <VrathamJournalView
                  userUid={user?.uid ?? null}
                  userName={user?.displayName ?? null}
                  onSignIn={handleSignIn}
                  onSignOut={handleSignOut}
                  vratham={vratham}
                  onSaveVratham={handleSaveVratham}
                  recitation={recitation}
                  onOpenRecitations={openRecitations}
                />
              )}
            </motion.div>
          </AnimatePresence>
          )}
        </main>

        {/* Daily Kerala Panchangam Widget (Offline Lahiri Astronomical Calculations) */}
        <DailyPanchangamWidget
          accentColor={
            activeTradition === 'ayyappa'
              ? '#14532D'
              : activeTradition === 'kerala'
                ? '#1E3A5F'
                : activeIndividualDeity
                  ? activeIndividualDeity.theme.primary
                  : '#9B1C1C'
          }
          defaultLocationId={
            activeTradition === 'ayyappa'
              ? 'sabarimala'
              : activeTradition === 'muchilot'
                ? 'kannur'
                : 'thiruvananthapuram'
          }
        />

        {/* Daily Malayalam Astrology & Rashi Phalam Widget (Derived from Live Panchangam) */}
        <DailyRashiPhalamWidget
          accentColor={
            activeTradition === 'ayyappa'
              ? '#14532D'
              : activeTradition === 'kerala'
                ? '#1E3A5F'
                : activeIndividualDeity
                  ? activeIndividualDeity.theme.primary
                  : '#9B1C1C'
          }
          defaultLocationId={
            activeTradition === 'ayyappa'
              ? 'sabarimala'
              : activeTradition === 'muchilot'
                ? 'kannur'
                : 'thiruvananthapuram'
          }
        />

        {/* Structured Vazhipadu & Seva Booking Inquiry Form (Strictly Scoped Per Deity) */}
        <VazhipaduInquiryWidget
          traditionKey={activeTradition}
          deityLabel={
            activeIndividualDeity
              ? activeIndividualDeity.wordmark
              : activeTradition === 'ayyappa'
                ? 'Swamy Ayyappa'
                : activeTradition === 'kerala'
                  ? 'Gods of Kerala'
                  : 'Muchilot Bhagavathi'
          }
          accentColor={
            activeTradition === 'ayyappa'
              ? '#14532D'
              : activeTradition === 'kerala'
                ? '#1E3A5F'
                : activeIndividualDeity
                  ? activeIndividualDeity.theme.primary
                  : '#9B1C1C'
          }
          activeDeityConfig={activeIndividualDeity}
        />

        {/* Interactive Google Maps Marker & Route Guidance for Every Individual Temple/Deity Page (28 Pages) */}
        {activeTradition !== 'kerala' && (
          <KeralaTemplesRouteMap
            focusedSlug={activeTradition}
            onOpenPage={switchTradition}
            compact
            accentColor={
              activeTradition === 'ayyappa'
                ? '#14532D'
                : activeIndividualDeity
                  ? activeIndividualDeity.theme.primary
                  : '#9B1C1C'
            }
          />
        )}

        {/* Floating Back-to-Top Button */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.9, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 8 }}
              transition={{ duration: 0.18 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className={`fixed bottom-[8.25rem] lg:bottom-4 right-4 z-30 h-10 px-3.5 rounded-full bg-[#1C1917]/90 dark:bg-[#253252]/90 backdrop-blur-sm text-[#FBF9F5] text-xs font-medium shadow-lg transition-colors inline-flex items-center gap-1.5 ${
                activeTradition === 'ayyappa'
                  ? 'hover:bg-[#14532D]'
                  : activeTradition === 'kerala'
                    ? 'hover:bg-[#1E3A5F]'
                    : activeIndividualDeity
                      ? 'hover:bg-[#332E2A] dark:hover:bg-[#304067]'
                      : 'hover:bg-[#9B1C1C]'
              }`}
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Top</span>
            </motion.button>
          )}
        </AnimatePresence>

        {/* Persistent Continuous Background Audio Player Widget */}
        <GlobalAudioPlayerWidget
          player={recitation}
          accentColor={
            activeTradition === 'ayyappa'
              ? '#14532D'
              : activeTradition === 'kerala'
                ? '#1E3A5F'
                : activeIndividualDeity
                  ? activeIndividualDeity.theme.primary
                  : '#9B1C1C'
          }
          showFullScriptLink={activeTradition === 'muchilot'}
          onOpenFullScript={openRecitations}
        />

        {/* Dedicated Footer Scoped Strictly to the Active God Page */}
        <footer className="border-t border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/85 dark:bg-[#131B2E]/85 pt-12 pb-36 lg:pb-24 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto text-xs text-[#57534E] dark:text-[#ABA397]">
            {activeTradition === 'muchilot' && (
              <div className="flex flex-col md:flex-row justify-between gap-6">
                <div className="space-y-1.5 max-w-lg">
                  <p className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Amme Bhagavathi Saranam · Muchilot Sangam
                  </p>
                  <p className="leading-relaxed">
                    Dedicated to uniting devotees, Kavu committees, and families across North Malabar
                    and the world in truth, Theyyam heritage, and Annadanam. Always confirm official
                    Kaliyattam and Perumkaliyattam dates directly with the respective ancestral Kavu
                    committees.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-5 self-start md:self-end">
                  {navItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigate(item.id)}
                      className="hover:text-[#1C1917] dark:hover:text-[#FFFBEB] underline-offset-4 hover:underline transition-colors whitespace-nowrap"
                    >
                      {item.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => navigate('directory')}
                    className="hover:text-[#1C1917] dark:hover:text-[#FFFBEB] underline-offset-4 hover:underline transition-colors whitespace-nowrap"
                  >
                    Directory
                  </button>
                  <button
                    type="button"
                    onClick={openSocialConnect}
                    className="hover:text-[#1C1917] dark:hover:text-[#FFFBEB] underline-offset-4 hover:underline transition-colors whitespace-nowrap"
                  >
                    Social Connect
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('vratham')}
                    className="hover:text-[#1C1917] dark:hover:text-[#FFFBEB] underline-offset-4 hover:underline transition-colors whitespace-nowrap"
                  >
                    Kavu Journal
                  </button>
                </div>
              </div>
            )}

            {activeTradition === 'ayyappa' && (
              <div className="flex flex-col md:flex-row justify-between gap-6">
                <div className="space-y-1.5 max-w-lg">
                  <p className="font-serif text-base font-semibold text-[#14532D] dark:text-[#6EE7B7]">
                    Swamiye Saranam Ayyappa · Sabarimala Guide
                  </p>
                  <p className="leading-relaxed">
                    Standalone guide for Sree Dharma Sastha devotees. Always confirm Virtual-Q slots,
                    mandala-makaravilakku schedules, and official darshan rules directly with the
                    Travancore Devaswom Board.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-5 self-start md:self-end">
                  <a
                    href="#/kerala-deities"
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                        e.preventDefault();
                        switchTradition('kerala');
                      }
                    }}
                    className="text-[#1E3A5F] dark:text-[#93C5FD] font-medium hover:underline underline-offset-4 transition-colors"
                  >
                    Gods of Kerala Directory
                  </a>
                  <a
                    href="#/muchilot"
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                        e.preventDefault();
                        switchTradition('muchilot');
                      }
                    }}
                    className="text-[#9B1C1C] dark:text-[#F87171] font-medium hover:underline underline-offset-4 transition-colors"
                  >
                    Muchilot Bhagavathi
                  </a>
                </div>
              </div>
            )}

            {activeIndividualDeity && (
              <div className="flex flex-col md:flex-row justify-between gap-6">
                <div className="space-y-1.5 max-w-lg">
                  <p
                    className="font-serif text-base font-semibold"
                    style={{ color: activeIndividualDeity.theme.primary }}
                  >
                    {activeIndividualDeity.wordmark} · Standalone Sacred Page
                  </p>
                  <p className="leading-relaxed">
                    {activeIndividualDeity.headerSummary}. Always confirm festival dates, darshan
                    timings, and vazhipadu details directly with the official temple or Devaswom
                    Board desk listed on this page.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-5 self-start md:self-end">
                  <a
                    href="#/kerala-deities"
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                        e.preventDefault();
                        switchTradition('kerala');
                      }
                    }}
                    className="text-[#1E3A5F] dark:text-[#93C5FD] font-medium hover:underline underline-offset-4 transition-colors"
                  >
                    ← All Gods of Kerala
                  </a>
                  <button
                    type="button"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="hover:text-[#1C1917] dark:hover:text-[#FFFBEB] underline-offset-4 hover:underline transition-colors"
                  >
                    Back to Top
                  </button>
                </div>
              </div>
            )}

            {activeTradition === 'kerala' && (
              <div className="space-y-8">
                <div className="space-y-1.5 max-w-2xl">
                  <p className="font-serif text-base font-semibold text-[#1E3A5F] dark:text-[#93C5FD]">
                    Gods of Kerala · Standalone Deity Directory
                  </p>
                  <p className="leading-relaxed">
                    Each deity below lives on its own independent page with its own palette, guide,
                    verified contacts, books, and outreach tools—never mixed with Muchilot Sangam’s
                    community database.
                  </p>
                </div>

                <nav aria-label={`All ${TOTAL_STANDALONE_PAGES} Separate Deity & Temple Pages`} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 pt-4 border-t border-[#E5DDD0] dark:border-[#26324E]">
                  <div className="lg:col-span-2 space-y-2">
                    <p className="text-[11px] font-semibold text-[#1C1917] dark:text-[#F5EDE0] tabular-nums">
                      Featured (2)
                    </p>
                    <ul className="space-y-1.5">
                      {(
                        [
                          { slug: 'muchilot', label: 'Muchilot Bhagavathi', color: '#9B1C1C' },
                          { slug: 'ayyappa', label: 'Swamy Ayyappa', color: '#14532D' },
                        ] as const
                      ).map((item) => (
                        <li key={item.slug}>
                          <a
                            href={`#/${item.slug}`}
                            onClick={(e) => {
                              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                                e.preventDefault();
                                switchTradition(item.slug);
                              }
                            }}
                            className="inline-flex items-center gap-2 text-[#44403C] dark:text-[#D1C6B5] hover:text-[#1C1917] dark:hover:text-[#FFFBEB] hover:underline underline-offset-4 transition-colors"
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-full shrink-0"
                              style={{ backgroundColor: item.color }}
                              aria-hidden="true"
                            />
                            {item.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-4 space-y-2">
                    <p className="text-[11px] font-semibold text-[#1C1917] dark:text-[#F5EDE0] tabular-nums">
                      Kannur Sacred Temples ({KANNUR_TEMPLE_PAGE_SLUGS.length})
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                      {KANNUR_TEMPLE_PAGE_SLUGS.map((slug) => {
                        const cfg = KANNUR_TEMPLE_PAGES[slug];
                        return (
                          <li key={slug}>
                            <a
                              href={`#/${slug}`}
                              onClick={(e) => {
                                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                                  e.preventDefault();
                                  switchTradition(slug);
                                }
                              }}
                              className="inline-flex items-center gap-2 text-[#44403C] dark:text-[#D1C6B5] hover:text-[#1C1917] dark:hover:text-[#FFFBEB] hover:underline underline-offset-4 transition-colors"
                            >
                              <span
                                className="w-1.5 h-1.5 rounded-full shrink-0"
                                style={{ backgroundColor: cfg.theme.primary }}
                                aria-hidden="true"
                              />
                              {cfg.navLabel}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div className="lg:col-span-3 space-y-2">
                    <p className="text-[11px] font-semibold text-[#1C1917] dark:text-[#F5EDE0] tabular-nums">
                      Major Pan-Kerala Deities ({DEITY_PAGE_SLUGS.length})
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                      {DEITY_PAGE_SLUGS.map((slug) => {
                        const cfg = DEITY_PAGES[slug];
                        return (
                          <li key={slug}>
                            <a
                              href={`#/${slug}`}
                              onClick={(e) => {
                                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                                  e.preventDefault();
                                  switchTradition(slug);
                                }
                              }}
                              className="inline-flex items-center gap-2 text-[#44403C] dark:text-[#D1C6B5] hover:text-[#1C1917] dark:hover:text-[#FFFBEB] hover:underline underline-offset-4 transition-colors"
                            >
                              <span
                                className="w-1.5 h-1.5 rounded-full shrink-0"
                                style={{ backgroundColor: cfg.theme.primary }}
                                aria-hidden="true"
                              />
                              {cfg.navLabel}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div className="lg:col-span-3 space-y-2">
                    <p className="text-[11px] font-semibold text-[#1C1917] dark:text-[#F5EDE0] tabular-nums">
                      Local &amp; Theyyam Gods ({LOCAL_DEITY_PAGE_SLUGS.length})
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                      {LOCAL_DEITY_PAGE_SLUGS.map((slug) => {
                        const cfg = LOCAL_DEITY_PAGES[slug];
                        return (
                          <li key={slug}>
                            <a
                              href={`#/${slug}`}
                              onClick={(e) => {
                                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                                  e.preventDefault();
                                  switchTradition(slug);
                                }
                              }}
                              className="inline-flex items-center gap-2 text-[#44403C] dark:text-[#D1C6B5] hover:text-[#1C1917] dark:hover:text-[#FFFBEB] hover:underline underline-offset-4 transition-colors"
                            >
                              <span
                                className="w-1.5 h-1.5 rounded-full shrink-0"
                                style={{ backgroundColor: cfg.theme.primary }}
                                aria-hidden="true"
                              />
                              {cfg.navLabel}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </nav>
              </div>
            )}
            <div className="mt-6 pt-4 border-t border-[#E5DDD0]/80 dark:border-[#26324E]/80 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#57534E] dark:text-[#ABA397]">
              <span className="tabular-nums">
                Active devotees now:{' '}
                <strong className="text-[#14532D] dark:text-[#86EFAC]">
                  {formatPlatformCount(platformStats.activeDevotees)}
                </strong>
                {platformStats.totalVisits !== null && (
                  <>
                    {' '}· Total visits:{' '}
                    <strong className="text-[#1C1917] dark:text-[#F5EDE0]">
                      {formatPlatformCount(platformStats.totalVisits)}
                    </strong>
                  </>
                )}
              </span>
              <button
                type="button"
                onClick={openLaunchSite}
                className="hover:text-[#1C1917] dark:hover:text-[#FFFBEB] hover:underline underline-offset-4 transition-colors"
              >
                Open Reach &amp; Share Kit
              </button>
            </div>
          </div>
        </footer>
          </>
        )}
        <GlobalQuickSearchModal
          open={quickSearchOpen}
          onClose={() => setQuickSearchOpen(false)}
          accentColor={
            showLaunchSite
              ? '#9B1C1C'
              : activeTradition === 'ayyappa'
                ? '#14532D'
                : activeTradition === 'kerala'
                  ? '#1E3A5F'
                  : activeIndividualDeity
                    ? activeIndividualDeity.theme.primary
                    : '#9B1C1C'
          }
          onSelectDeity={switchTradition}
          onSelectMuchilotTab={openMuchilotTab}
          onPlayTrack={(trackId) => recitation.selectTrack(trackId, true)}
          onOpenItinerary={() => setItineraryOpen(true)}
        />
        <PilgrimageItineraryModal
          open={itineraryOpen}
          onClose={() => setItineraryOpen(false)}
          accentColor={
            showLaunchSite
              ? '#1E3A5F'
              : activeTradition === 'ayyappa'
                ? '#14532D'
                : activeTradition === 'kerala'
                  ? '#1E3A5F'
                  : activeIndividualDeity
                    ? activeIndividualDeity.theme.primary
                    : '#9B1C1C'
          }
          onOpenTemple={switchTradition}
        />
        <OfflineIndicator />
        <MobileBottomNav
          isLaunchSite={showLaunchSite}
          onGoHome={() => {
            if (!showLaunchSite) {
              openLaunchSite();
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onGoShrines={() => {
            if (showLaunchSite) {
              document.getElementById('deity-launch-directory')?.scrollIntoView({ behavior: 'smooth' });
            } else {
              switchTradition('kerala');
            }
          }}
          onOpenPlan={() => {
            if (showLaunchSite) {
              requestPilgrimHubTab('sanctuary');
              window.setTimeout(() => {
                document.getElementById('pilgrim-hub')?.scrollIntoView({ behavior: 'smooth' });
              }, 60);
            } else {
              setItineraryOpen(true);
            }
          }}
          onGoSafety={() => {
            if (showLaunchSite) {
              requestPilgrimHubTab('safety');
              window.setTimeout(() => {
                document.getElementById('pilgrim-hub')?.scrollIntoView({ behavior: 'smooth' });
              }, 60);
            } else {
              openLaunchSite();
              window.setTimeout(() => {
                requestPilgrimHubTab('safety');
                document.getElementById('pilgrim-hub')?.scrollIntoView({ behavior: 'smooth' });
              }, 140);
            }
          }}
          onOpenSearch={() => setQuickSearchOpen(true)}
        />
        </div>
      </div>
    </MotionConfig>
  );
}
