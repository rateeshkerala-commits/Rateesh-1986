import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Flame, MapPin, Users } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  IMAGES,
  MOVEMENT_PILLARS,
  PLEDGE_ROLE_LABELS,
  STARTER_MANDALAMS,
  UNITY_CHARTER_PRINCIPLES,
} from '../data/muchilotGuideData';
import {
  BLUEPRINT_LIMITS,
  PLEDGE_ROLES,
  SANGAM_REGIONS,
  type ForumLanguage,
  type PledgeRole,
  type SangamRegion,
} from '../lib/firebase';
import { getUiStrings, LANGUAGE_METADATA } from '../data/translations';
import { DailySankalpamWidget } from './DailySankalpamWidget';
import { SacredImage } from './SacredImage';
import { CompactRecitationBar } from './StotramPlayer';
import type { RecitationPlayerControls } from '../hooks/useRecitationPlayer';

export type ActiveTab =
  | 'sangam'
  | 'guide'
  | 'shrines'
  | 'live'
  | 'directory'
  | 'forum'
  | 'vratham';

export interface UnityPledgeRecord {
  id: string;
  authorId: string;
  name: string;
  city: string;
  region: SangamRegion;
  role: PledgeRole;
  message: string;
  createdAtLabel: string;
}

interface MovementLaunchViewProps {
  onNavigate: (tab: ActiveTab) => void;
  onOpenRecitations: () => void;
  recitation: RecitationPlayerControls;
  userUid: string | null;
  userName: string | null;
  onSignIn: () => Promise<void>;
  pledges: UnityPledgeRecord[];
  onSubmitPledge: (payload: {
    name: string;
    city: string;
    region: SangamRegion;
    role: PledgeRole;
    message: string;
  }) => Promise<void>;
  liveRoomCount?: number;
  liveParticipantTotal?: number;
  preferredLanguage?: ForumLanguage;
}

export function MovementLaunchView({
  onNavigate,
  onOpenRecitations,
  recitation,
  userUid,
  userName,
  onSignIn,
  pledges,
  onSubmitPledge,
  liveRoomCount = 2,
  liveParticipantTotal = 112,
  preferredLanguage = 'English',
}: MovementLaunchViewProps) {
  const ui = getUiStrings(preferredLanguage);
  const langMeta = LANGUAGE_METADATA[preferredLanguage];
  const [activePillarId, setActivePillarId] = useState<string>(MOVEMENT_PILLARS[0].id);
  const [pledgeName, setPledgeName] = useState(userName || '');
  const [pledgeCity, setPledgeCity] = useState('');
  const [pledgeRegion, setPledgeRegion] = useState<SangamRegion>('Kerala');
  const [pledgeRole, setPledgeRole] = useState<PledgeRole>('Devotee');
  const [pledgeMessage, setPledgeMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [pledgeNotice, setPledgeNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null
  );

  const activePillar =
    MOVEMENT_PILLARS.find((p) => p.id === activePillarId) ?? MOVEMENT_PILLARS[0];

  const handlePledgeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPledgeNotice(null);

    if (!userUid) {
      setPledgeNotice({
        type: 'err',
        text: 'Please sign in with Google to record your Unity Charter signature.',
      });
      return;
    }

    const cleanName = pledgeName.trim();
    const cleanCity = pledgeCity.trim();
    const cleanMsg = pledgeMessage.trim();

    if (cleanName.length < 2 || cleanName.length > BLUEPRINT_LIMITS.DISPLAY_NAME_MAX) {
      setPledgeNotice({ type: 'err', text: 'Please enter a valid name (2–80 characters).' });
      return;
    }
    if (cleanCity.length < 2 || cleanCity.length > BLUEPRINT_LIMITS.CITY_MAX) {
      setPledgeNotice({ type: 'err', text: 'Please enter your city or town (2–80 characters).' });
      return;
    }
    if (cleanMsg.length > BLUEPRINT_LIMITS.PLEDGE_MESSAGE_MAX) {
      setPledgeNotice({ type: 'err', text: 'Message must be 500 characters or fewer.' });
      return;
    }

    setSubmitting(true);
    try {
      await onSubmitPledge({
        name: cleanName,
        city: cleanCity,
        region: pledgeRegion,
        role: pledgeRole,
        message:
          cleanMsg ||
          'Amme Bhagavathi Saranam. Standing together in truth, Annadanam, and Kavu seva.',
      });
      setPledgeCity('');
      setPledgeMessage('');
      setPledgeNotice({
        type: 'ok',
        text: 'Amme Bhagavathi Saranam. Your signature has been added to the Unity Charter.',
      });
    } catch (err) {
      setPledgeNotice({
        type: 'err',
        text: err instanceof Error ? err.message : 'Could not save your pledge.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const quickNavCards: {
    tab: ActiveTab;
    index: string;
    title: string;
    desc: string;
  }[] = [
    {
      tab: 'guide',
      index: '01 · Guide',
      title: ui.cardGuideTitle,
      desc: '8 story stages, Thottam lore, symbolism & teachings',
    },
    {
      tab: 'shrines',
      index: '02 · Kavus',
      title: ui.cardShrinesTitle,
      desc: '18 sacred elements, ancestral Kavus & Perumkaliyattam',
    },
    {
      tab: 'directory',
      index: '03 · Sangam',
      title: ui.cardDirectoryTitle,
      desc: 'Connect with elders, committees & regional chapters',
    },
    {
      tab: 'forum',
      index: '04 · Community',
      title: ui.cardForumTitle,
      desc: '8 forum sections across 12 languages & Annadanam seva',
    },
  ];

  return (
    <div className="space-y-12 sm:space-y-16 lg:space-y-20">
      {/* Hero Exhibition Split */}
      <section className="pt-4 lg:pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 min-w-0 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-4">
                {langMeta.invocation} · North Malabar Kavu &amp; Devotee Umbrella
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-[#1C1917] dark:text-[#F5EDE0] text-balance mb-6">
                {ui.heroTitle}
              </h1>
              <p className="text-base sm:text-lg text-[#44403C] dark:text-[#D1C6B5] leading-relaxed max-w-2xl mb-6">
                {ui.heroSubtitle}
              </p>
              <p className="text-sm text-[#57534E] dark:text-[#ABA397] leading-relaxed max-w-2xl mb-8">
                Muchilot Bhagavathi’s story flows across many regional Thottam Pattu tellings.
                Where oral traditions vary, this archive notes “in many tellings” or “tradition
                holds” so living faith and historical respect always walk hand in hand.
              </p>
            </div>

            <div className="w-full flex flex-wrap items-center gap-3 pt-5 border-t border-[#E5DDD0] dark:border-[#26324E]">
              <button
                type="button"
                onClick={() => onNavigate('guide')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] text-sm font-medium hover:bg-[#332E2A] dark:hover:bg-[#304067] shadow-sm transition-all duration-200"
              >
                {ui.heroCtaGuide}
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('live')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#9B1C1C] text-[#FBF9F5] text-sm font-medium hover:bg-[#7F1D1D] shadow-sm transition-all duration-200"
              >
                <Flame className="w-4 h-4 shrink-0" />
                {ui.heroCtaLive}
              </button>
              <a
                href="#unity-pledge"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6] dark:bg-[#131B2E] text-[#1C1917] dark:text-[#F5EDE0] text-sm font-medium hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 hover:bg-[#EDE4D5] dark:hover:bg-[#212E4D] transition-all duration-200"
              >
                {ui.heroCtaCharter}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 min-w-0 flex flex-col">
            <SacredImage
              src={IMAGES.darshan}
              alt="Darshan image of Muchilot Bhagavathi Amma in crimson udayada silk and radiant circular thirumudi illuminated by brass lamps"
              caption="Fig. 1 — Muchilot Bhagavathi Amma, presiding Mother Goddess of Kolathunadu, adorned in crimson silk, circular thirumudi, and sacred brass nilavilakku lamps."
              aspectClass="aspect-[3/4]"
              className="w-full flex flex-col"
            />
          </div>
        </div>

        {/* 4-Column Navigation Index Strip — Aligned 4×1 desktop / 2×2 tablet */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E5DDD0] dark:bg-[#26324E] rounded-xl overflow-hidden border border-[#E5DDD0] dark:border-[#26324E] shadow-[0_6px_24px_-12px_rgba(28,25,23,0.1)]">
          {quickNavCards.map((card) => (
            <button
              key={card.tab}
              type="button"
              onClick={() => onNavigate(card.tab)}
              className="h-full text-left p-5 sm:p-6 bg-[#F4EFE6] dark:bg-[#131B2E] hover:bg-[#EBE3D5] dark:hover:bg-[#1E2A45] transition-colors group flex flex-col justify-between gap-2"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <p className="text-xs text-[#9B1C1C] dark:text-[#F87171] font-semibold tabular-nums">{card.index}</p>
                  <ArrowUpRight className="w-4 h-4 text-[#9B1C1C] dark:text-[#F87171] opacity-55 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
                </div>
                <p className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] group-hover:text-[#7F1D1D] transition-colors">
                  {card.title}
                </p>
              </div>
              <p className="text-xs text-[#57534E] dark:text-[#ABA397] leading-relaxed">{card.desc}</p>
            </button>
          ))}
        </div>

        {/* Daily Thottam & Devi Stotram Audio Recitation Bar */}
        <div className="mt-8">
          <CompactRecitationBar
            player={recitation}
            onOpenFullPlayer={onOpenRecitations}
            heading={ui.recitationHeading}
          />
        </div>

        {/* Live Online Thottam & Digital Pooja Sanctuary Banner */}
        <div className="mt-6 rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
          <div className="space-y-1">
            <p className="text-xs text-[#9B1C1C] dark:text-[#F87171] font-semibold uppercase tracking-wider tabular-nums">
              Live Online Kavu · {liveRoomCount} Active Gatherings · {liveParticipantTotal} Devotees Participating
            </p>
            <h2 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
              Light a Digital Nilavilakku, Offer Chethi Flowers &amp; Chant Together
            </h2>
            <p className="text-xs sm:text-sm text-[#44403C] dark:text-[#D1C6B5]">
              Join devotees worldwide in real-time Kavu Deeparadhana, 108-bead Devi Nama Japa, and
              synchronized Thottam recitation.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('live')}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] text-xs sm:text-sm font-medium hover:bg-[#332E2A] dark:hover:bg-[#304067] transition-colors whitespace-nowrap shrink-0 self-start md:self-center"
          >
            {ui.liveBannerCta}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Daily Sankalpam & Virtual Pushpanjali Widget */}
      <DailySankalpamWidget defaultName={userName} />

      {/* Unity Charter */}
      <section className="border-t border-[#E5DDD0] dark:border-[#26324E] pt-12 lg:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-widest text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-2">
              The Shared Covenant
            </p>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] mb-5 text-balance">
              The Muchilot Sangam Unity Charter
            </h2>
            <p className="text-sm sm:text-base text-[#44403C] dark:text-[#D1C6B5] leading-relaxed mb-8">
              Grace at a Muchilot Kavu has always embraced the humble, the truthful, and the
              welcoming. From Karivellur and Karingalam across Kannur, Kasaragod, Bengaluru,
              Mumbai, Chennai, the Gulf, and diaspora homes, devotees gather under one tender call:
              “Amme Bhagavathi Saranam.”
            </p>

            <blockquote className="py-6 border-y border-[#D6CEBE] dark:border-[#344263]">
              <p className="font-serif italic text-2xl text-[#1C1917] dark:text-[#F5EDE0] leading-snug mb-2">
                “Truth stands unshaken through fire; what is offered in humble kindness never runs
                dry.”
              </p>
              <footer className="text-xs text-[#57534E] dark:text-[#ABA397]">
                Enduring Wisdom of the Muchilot Thottam Tradition
              </footer>
            </blockquote>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {UNITY_CHARTER_PRINCIPLES.map((item) => (
              <div
                key={item.number}
                className="p-6 rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/75 dark:bg-[#12192B]/75 hover:bg-[#FFFFFF] dark:hover:bg-[#182138] hover:border-[#C7B89E] dark:hover:border-[#53648D] hover:shadow-[0_10px_28px_-14px_rgba(155,28,28,0.18)] transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-semibold text-[#9B1C1C] dark:text-[#F87171] tabular-nums block mb-2">
                    Principle {item.number}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#57534E] dark:text-[#ABA397] leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Movement Pillars */}
      <section className="border-t border-[#E5DDD0] dark:border-[#26324E] pt-12 lg:pt-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-2">
              Three Pillars of Devotion
            </p>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
              Satya, Annadanam, and Sacred Kavus
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Movement Pillars"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#EFE9DD] dark:bg-[#1A243C] border border-[#E5DDD0] dark:border-[#26324E] self-start"
          >
            {MOVEMENT_PILLARS.map((pillar) => {
              const active = pillar.id === activePillar.id;
              return (
                <button
                  key={pillar.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActivePillarId(pillar.id)}
                  className={`relative px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active ? 'text-[#FBF9F5]' : 'text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="pillar-tab-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                      className="absolute inset-0 rounded-lg bg-[#1C1917] dark:bg-[#253252]"
                    />
                  )}
                  <span className="relative z-10">{pillar.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activePillar.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/70 dark:bg-[#12192B]/70 shadow-[0_8px_28px_-14px_rgba(28,25,23,0.1)] p-6 lg:p-10"
          >
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-2">
                  {activePillar.label}
                </p>
                <h3 className="font-serif text-2xl lg:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] mb-3">
                  {activePillar.title}
                </h3>
                <p className="text-base text-[#44403C] dark:text-[#D1C6B5] leading-relaxed mb-6">
                  {activePillar.summary}
                </p>

                <ul className="space-y-3 border-t border-[#E5DDD0] dark:border-[#26324E] pt-5">
                  {activePillar.points.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-[#292524] dark:text-[#EAE0D0]">
                      <span className="mt-0.5 text-xs font-semibold text-[#9B1C1C] dark:text-[#F87171] tabular-nums shrink-0">
                        0{idx + 1}.
                      </span>
                      <span className="leading-relaxed">{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-[#E5DDD0] dark:border-[#26324E] flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(
                      activePillar.id === 'dharma'
                        ? 'vratham'
                        : activePillar.id === 'seva'
                        ? 'forum'
                        : 'shrines'
                    )
                  }
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#9B1C1C] dark:text-[#F87171] hover:text-[#7F1D1D] underline underline-offset-4"
                >
                  {activePillar.id === 'dharma'
                    ? 'Open Kavu Offerings & Prayer Journal'
                    : activePillar.id === 'seva'
                    ? 'Visit Annadanam & Seva Forum'
                    : 'Explore Kavus & Theyyam Calendar'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <SacredImage
                src={
                  activePillar.id === 'pilgrimage'
                    ? IMAGES.kavuDawn
                    : activePillar.id === 'seva'
                    ? IMAGES.theyyamArangu
                    : IMAGES.kavuOfferings
                }
                alt={activePillar.title}
                caption={
                  activePillar.id === 'pilgrimage'
                    ? 'Fig. 2 — Morning mist inside a North Malabar sacred grove (Kavu) surrounded by ancient trees.'
                    : activePillar.id === 'seva'
                    ? 'Fig. 3 — Glowing chootu torches and brass lamps illuminating the courtyard during Kaliyattam.'
                    : 'Fig. 4 — Traditional nilavilakku lamp, turmeric, vermilion, sesame oil, and red chethi blossoms.'
                }
                aspectClass="aspect-[4/3] lg:h-full"
                className="h-full"
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Regional Kavu Directory Preview */}
      <section className="border-t border-[#E5DDD0] dark:border-[#26324E] pt-12 lg:pt-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-2">
              Local Chapters &amp; Kavu Committees
            </p>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
              Regional Kavu &amp; Fellowship Directory
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('directory')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#1C1917] text-sm font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:bg-[#1C1917] hover:text-[#FBF9F5] transition-colors self-start whitespace-nowrap shrink-0"
          >
            Search All Chapters
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {STARTER_MANDALAMS.slice(0, 3).map((chapter) => (
            <div
              key={chapter.id}
              className="p-6 rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/80 dark:bg-[#12192B]/80 hover:bg-[#FFFFFF] dark:hover:bg-[#182138] hover:border-[#C7B89E] dark:hover:border-[#53648D] hover:shadow-[0_10px_28px_-14px_rgba(28,25,23,0.14)] transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-[#57534E] dark:text-[#ABA397] mb-2">
                  <span className="font-medium text-[#9B1C1C] dark:text-[#F87171]">{chapter.region}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{chapter.memberCount} Devotees</span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] mb-2">
                  {chapter.name}
                </h3>
                <p className="text-xs text-[#9B1C1C] dark:text-[#F87171] font-medium mb-3">
                  Guided by {chapter.guruswamiName}
                </p>
                <p className="text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed mb-4">
                  {chapter.sevaFocus}
                </p>
              </div>
              <div className="pt-3 border-t border-[#E5DDD0] dark:border-[#26324E] flex items-center justify-between text-xs text-[#57534E] dark:text-[#ABA397]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#9B1C1C] dark:text-[#F87171]" />
                  {chapter.city}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('directory')}
                  className="text-[#9B1C1C] dark:text-[#F87171] font-medium hover:underline"
                >
                  View Chapter
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Inline Unity Charter Pledge Form */}
      <section id="unity-pledge" className="border-t border-[#E5DDD0] dark:border-[#26324E] pt-12 lg:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 p-6 sm:p-8 shadow-xs">
            <p className="text-xs uppercase tracking-widest text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-2">
              Inline Unity Pledge
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] mb-3">
              Add Your Name to the Sangam
            </h2>
            <p className="text-sm text-[#57534E] dark:text-[#ABA397] leading-relaxed mb-6">
              Pledge to uphold truth, honour humble workers and hereditary artists, protect sacred
              groves, and welcome every visitor with Annadanam warmth.
            </p>

            {!userUid && (
              <div className="mb-6 p-4 rounded-xl border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-[#44403C] dark:text-[#D1C6B5]">
                  Sign in with Google to verify and publish your pledge to the Unity Charter.
                </p>
                <button
                  type="button"
                  onClick={onSignIn}
                  className="px-4 py-2 rounded-lg bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] text-xs font-medium hover:bg-[#332E2A] dark:hover:bg-[#304067] transition-colors whitespace-nowrap shrink-0"
                >
                  Sign In to Pledge
                </button>
              </div>
            )}

            <form onSubmit={handlePledgeSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1.5">
                    Devotee / Elder Name
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={BLUEPRINT_LIMITS.DISPLAY_NAME_MAX}
                    value={pledgeName}
                    onChange={(e) => setPledgeName(e.target.value)}
                    placeholder="e.g. Narayanan Nair"
                    className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1.5">
                    City or Town
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={BLUEPRINT_LIMITS.CITY_MAX}
                    value={pledgeCity}
                    onChange={(e) => setPledgeCity(e.target.value)}
                    placeholder="e.g. Kannur / Kasaragod / Bengaluru"
                    className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1.5">
                    Region
                  </label>
                  <select
                    value={pledgeRegion}
                    onChange={(e) => setPledgeRegion(e.target.value as SangamRegion)}
                    className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                  >
                    {SANGAM_REGIONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1.5">
                    Service Role
                  </label>
                  <select
                    value={pledgeRole}
                    onChange={(e) => setPledgeRole(e.target.value as PledgeRole)}
                    className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                  >
                    {PLEDGE_ROLES.map((role) => (
                      <option key={role} value={role}>
                        {PLEDGE_ROLE_LABELS[role]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1.5">
                  Personal Commitment (Optional)
                </label>
                <textarea
                  rows={3}
                  maxLength={BLUEPRINT_LIMITS.PLEDGE_MESSAGE_MAX}
                  value={pledgeMessage}
                  onChange={(e) => setPledgeMessage(e.target.value)}
                  placeholder="Share how your family or Kavu committee practices Annadanam and Seva..."
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                />
              </div>

              {pledgeNotice && (
                <div
                  className={`p-3.5 rounded-lg text-xs border ${
                    pledgeNotice.type === 'ok'
                      ? 'bg-[#ECFDF5] dark:bg-[#0B2A20] border-[#A7F3D0] dark:border-[#1E604A] text-[#065F46] dark:text-[#6EE7B7]'
                      : 'bg-[#FEF2F2] dark:bg-[#2F1419] border-[#FECACA] dark:border-[#7F2A35] text-[#991B1B] dark:text-[#FCA5A5]'
                  }`}
                >
                  {pledgeNotice.text}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto px-6 py-3 rounded-lg bg-[#9B1C1C] text-[#FBF9F5] text-sm font-medium hover:bg-[#7F1D1D] disabled:opacity-60 transition-colors inline-flex items-center justify-center gap-2 shadow-xs"
              >
                <Check className="w-4 h-4" />
                {submitting ? 'Recording Pledge...' : 'Sign the Unity Charter'}
              </button>
            </form>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-[#E5DDD0] dark:border-[#26324E] pb-4 mb-5">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Recent Charter Signatories
                  </h3>
                  <p className="text-xs text-[#57534E] dark:text-[#ABA397]">
                    Devotees and Kavu elders uniting under Amma’s grace
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9B1C1C] dark:text-[#F87171] tabular-nums">
                  <Users className="w-4 h-4" />
                  {pledges.length} Recorded
                </span>
              </div>

              {pledges.length === 0 ? (
                <div className="p-8 rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/50 dark:bg-[#131B2E]/50 text-center">
                  <p className="font-serif text-xl text-[#1C1917] dark:text-[#F5EDE0] mb-2">
                    Be the First Charter Signatory
                  </p>
                  <p className="text-sm text-[#57534E] dark:text-[#ABA397]">
                    Sign in with Google and submit the inline form to record the opening pledge for
                    your family, city, or Kavu committee.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-[#E5DDD0] dark:divide-[#26324E] border-b border-[#E5DDD0] dark:border-[#26324E]">
                  {pledges.slice(0, 6).map((p) => (
                    <div key={p.id} className="py-4">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] dark:text-[#ABA397] mb-1">
                        <span className="font-semibold text-[#1C1917] dark:text-[#F5EDE0]">{p.name}</span>
                        <span aria-hidden="true">·</span>
                        <span>{PLEDGE_ROLE_LABELS[p.role] ?? p.role}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {p.city}, {p.region}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{p.createdAtLabel}</span>
                      </div>
                      <p className="text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">{p.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
