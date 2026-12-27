import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Flame,
  Globe,
  Mail,
  MapPin,
  Phone,
  Search,
  Share2,
  ShieldCheck,
} from 'lucide-react';
import ayyappaDarshanImg from '../assets/images/ayyappa_darshan_sanctum_1797055076772.jpg';
import pathinettamPadiImg from '../assets/images/pathinettam_padi_steps_1797055079003.jpg';
import irumudiImg from '../assets/images/irumudi_vratham_offerings_1797055082282.jpg';
import sabarimalaDawnImg from '../assets/images/sabarimala_forest_dawn_1797055078438.jpg';
import {
  AYYAPPA_BOOKS_AND_WORKS,
  AYYAPPA_INVOCATIONS,
  AYYAPPA_REGIONS,
  AYYAPPA_SOURCES,
  AYYAPPA_TEMPLES_DIRECTORY,
  PATHINETTAM_PADI_STEPS,
  TDB_CENTRAL_CONTACT,
  type AyyappaRegion,
  type AyyappaStep,
} from '../data/ayyappaDirectoryData';
import type { ForumLanguage } from '../lib/firebase';
import { SacredImage } from './SacredImage';
import { AyyappaPracticeSuite } from './AyyappaPracticeSuite';
import { AyyappaSocialConnectHub } from './AyyappaSocialConnectHub';
import { TempleWeatherMuhurthamWidget } from './TempleWeatherMuhurthamWidget';
import { EmergencyHelplinesCard } from './EmergencyHelplinesCard';

type AyyappaSectionTab = 'overview' | 'practice' | 'directory' | 'sources' | 'social';

function toTelHref(phone: string): string {
  return `tel:${phone.replace(/[^+\d]/g, '')}`;
}

interface AyyappaPortalViewProps {
  preferredLanguage: ForumLanguage;
  onChangeLanguage: (lang: ForumLanguage) => void;
  onSwitchToMuchilot: () => void;
}

export function AyyappaPortalView({
  preferredLanguage,
  onChangeLanguage,
  onSwitchToMuchilot,
}: AyyappaPortalViewProps) {
  const [sectionTab, setSectionTab] = useState<AyyappaSectionTab>('overview');
  const [stepGroup, setStepGroup] = useState<'All' | AyyappaStep['group']>('All');
  const [selectedStep, setSelectedStep] = useState<number>(1);

  // Directory filters
  const [searchQuery, setSearchQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState<'All' | AyyappaRegion>('All');
  const [contactsOnly, setContactsOnly] = useState(false);

  const invocation = AYYAPPA_INVOCATIONS[preferredLanguage] ?? AYYAPPA_INVOCATIONS.English;

  const visibleSteps =
    stepGroup === 'All'
      ? PATHINETTAM_PADI_STEPS
      : PATHINETTAM_PADI_STEPS.filter((s) => s.group === stepGroup);
  const activeStep =
    PATHINETTAM_PADI_STEPS.find((s) => s.number === selectedStep) ?? PATHINETTAM_PADI_STEPS[0];

  const filteredTemples = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return AYYAPPA_TEMPLES_DIRECTORY.filter((t) => {
      if (regionFilter !== 'All' && t.region !== regionFilter) return false;
      if (contactsOnly && t.contactStatus !== 'official') return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.locality.toLowerCase().includes(q) ||
        t.region.toLowerCase().includes(q) ||
        (t.pinCode ?? '').includes(q) ||
        t.role.toLowerCase().includes(q) ||
        (t.phones ?? []).join(' ').toLowerCase().includes(q)
      );
    });
  }, [searchQuery, regionFilter, contactsOnly]);

  const stepPrev = () => {
    setSelectedStep((cur) => (cur <= 1 ? 18 : cur - 1));
  };
  const stepNext = () => {
    setSelectedStep((cur) => (cur >= 18 ? 1 : cur + 1));
  };

  const indexCards: {
    id: AyyappaSectionTab;
    index: string;
    title: string;
    desc: string;
  }[] = [
    {
      id: 'overview',
      index: '01 · Steps',
      title: '18 Sacred Steps',
      desc: 'Pathinettam Padi, Tat Tvam Asi charter & Virtual-Q guide',
    },
    {
      id: 'practice',
      index: '02 · Vratham',
      title: 'Vratham & Japa',
      desc: '41-day Mandala tracker, 108-bead Mala & Irumudi list',
    },
    {
      id: 'directory',
      index: '03 · Temples',
      title: 'Temples & Contacts',
      desc: `${AYYAPPA_TEMPLES_DIRECTORY.length} verified Sabarimala & TDB shrine contacts`,
    },
    {
      id: 'social',
      index: '04 · Connect',
      title: 'Social Connect',
      desc: '1:1 & 16:9 share cards, 14 platforms, live feeds & Sabha tools',
    },
  ];

  return (
    <div className="space-y-12 sm:space-y-16 lg:space-y-20">
      {/* Hero Exhibition Split — Aligned across portals */}
      <section className="pt-4 lg:pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 min-w-0 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#14532D] dark:text-[#6EE7B7] font-semibold mb-4">
                {invocation} · Sabarimala Sree Dharma Sastha
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.08] tracking-tight text-[#1C1917] dark:text-[#F5EDE0] text-balance mb-6">
                Saranam Ayyappa: Sacred Guide, Temple Directory &amp; Community Hub
              </h1>
              <p className="text-base sm:text-lg text-[#44403C] dark:text-[#D1C6B5] leading-relaxed max-w-2xl mb-6">
                Explore the 18 sacred steps (<em>Pathinettam Padi</em>), verified Sabarimala &amp;
                Travancore Devaswom Board contacts, official Virtual-Q links, authoritative
                references, and multi-platform devotee outreach tools.
              </p>
              <p className="text-sm text-[#57534E] dark:text-[#ABA397] leading-relaxed max-w-2xl mb-8">
                A standalone sacred archive honoring the timeless message of <em>Tat Tvam Asi</em>.
                Always confirm seasonal Mandala–Makaravilakku darshan slots directly through
                Travancore Devaswom Board portals.
              </p>
            </div>

            <div className="w-full flex flex-wrap items-center gap-3 pt-5 border-t border-[#E5DDD0] dark:border-[#26324E]">
              <button
                type="button"
                onClick={() => setSectionTab('practice')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] text-sm font-medium hover:bg-[#332E2A] dark:hover:bg-[#304067] shadow-sm transition-all duration-200 whitespace-nowrap"
              >
                <Flame className="w-4 h-4 shrink-0 text-[#FDE68A]" />
                Vratham &amp; Japa Mala
              </button>
              <button
                type="button"
                onClick={() => setSectionTab('overview')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#14532D] text-[#FBF9F5] text-sm font-medium hover:bg-[#0F3F22] shadow-sm transition-all duration-200 whitespace-nowrap"
              >
                Explore 18 Sacred Steps
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => setSectionTab('directory')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6] dark:bg-[#131B2E] text-[#1C1917] dark:text-[#F5EDE0] text-sm font-medium hover:border-[#14532D] dark:hover:border-[#6EE7B7]/70 hover:bg-[#EDE4D5] dark:hover:bg-[#212E4D] transition-all duration-200 whitespace-nowrap"
              >
                Temples ({AYYAPPA_TEMPLES_DIRECTORY.length})
              </button>
              <button
                type="button"
                onClick={() => setSectionTab('social')}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF] dark:bg-[#12192B] text-[#14532D] dark:text-[#6EE7B7] text-sm font-medium hover:border-[#14532D] dark:hover:border-[#6EE7B7]/70 hover:bg-[#F4EFE6] dark:hover:bg-[#1A243C] transition-all duration-200 whitespace-nowrap"
              >
                <Share2 className="w-4 h-4 shrink-0" />
                Social Connect &amp; Share
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 min-w-0 flex flex-col">
            <SacredImage
              src={ayyappaDarshanImg}
              alt="Sacred sanctum image of Lord Ayyappa (Dharma Sastha) illuminated by traditional brass lamps"
              caption="Fig. 1 — Lord Ayyappa (Sree Dharma Sastha), presiding deity of Sabarimala, symbol of self-discipline, equality, and Tat Tvam Asi."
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
                style={active ? { boxShadow: 'inset 0 3px 0 0 #14532D' } : undefined}
                className={`h-full text-left p-5 sm:p-6 transition-colors group flex flex-col justify-between gap-2 ${
                  active
                    ? 'bg-[#FFFFFF] dark:bg-[#17213A]'
                    : 'bg-[#F4EFE6] dark:bg-[#131B2E] hover:bg-[#EBE3D5] dark:hover:bg-[#1E2A45]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <p className="text-xs text-[#14532D] dark:text-[#6EE7B7] font-semibold tabular-nums">
                      {card.index}
                    </p>
                    <ArrowUpRight className="w-4 h-4 text-[#14532D] dark:text-[#6EE7B7] opacity-55 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
                  </div>
                  <p className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] group-hover:text-[#14532D] transition-colors">
                    {card.title}
                  </p>
                </div>
                <p className="text-xs text-[#57534E] dark:text-[#ABA397] leading-relaxed">{card.desc}</p>
              </button>
            );
          })}
        </div>

        {/* Quick-Access Travancore Devaswom Board Virtual-Q Booking Card */}
        <article
          aria-label="Travancore Devaswom Board Virtual-Q Booking"
          className="mt-6 rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/95 dark:bg-[#131B2E]/95 p-5 sm:p-6 space-y-4 shadow-[0_10px_28px_-18px_rgba(20,83,45,0.22)]"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5 min-w-0">
              <p className="inline-flex items-center gap-1.5 text-[11px] text-[#14532D] dark:text-[#6EE7B7] font-semibold uppercase tracking-[0.14em]">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                Official Travancore Devaswom Board · Virtual-Q
              </p>
              <h2 className="font-serif text-2xl sm:text-[1.65rem] font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-snug">
                Book Sabarimala Virtual-Q Darshan &amp; e-Pooja
              </h2>
              <p className="text-xs sm:text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed max-w-2xl">
                {TDB_CENTRAL_CONTACT.note}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-start lg:self-center">
              <a
                href={TDB_CENTRAL_CONTACT.virtualQUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#14532D] text-[#FBF9F5] text-xs sm:text-sm font-semibold hover:bg-[#0F3F22] shadow-sm transition-colors whitespace-nowrap"
              >
                Book Virtual-Q Slot
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
              <button
                type="button"
                onClick={() => setSectionTab('directory')}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] text-xs sm:text-sm font-medium hover:bg-[#332E2A] dark:hover:bg-[#304067] transition-colors whitespace-nowrap"
              >
                Contacts
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setSectionTab('sources')}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF] dark:bg-[#12192B] text-[#1C1917] dark:text-[#F5EDE0] text-xs sm:text-sm font-medium hover:border-[#14532D] dark:hover:border-[#6EE7B7]/70 transition-colors whitespace-nowrap"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#14532D] dark:text-[#6EE7B7]" />
                Sources
              </button>
            </div>
          </div>

          <div className="pt-3.5 border-t border-[#E5DDD0] dark:border-[#26324E] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#57534E] dark:text-[#ABA397]">
            <a
              href={TDB_CENTRAL_CONTACT.virtualQUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[#14532D] dark:text-[#6EE7B7] hover:underline underline-offset-4"
            >
              <Globe className="w-3.5 h-3.5 shrink-0" />
              sabarimalaonline.org
            </a>
            <a
              href={TDB_CENTRAL_CONTACT.boardUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#1C1917] dark:hover:text-[#F5EDE0] hover:underline underline-offset-4"
            >
              <ExternalLink className="w-3 h-3 shrink-0" />
              TDB Board
            </a>
            <a
              href={TDB_CENTRAL_CONTACT.govtPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#1C1917] dark:hover:text-[#F5EDE0] hover:underline underline-offset-4"
            >
              <ExternalLink className="w-3 h-3 shrink-0" />
              Kerala Govt Portal
            </a>
            <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 tabular-nums sm:ml-auto">
              <span className="inline-flex items-center gap-1 text-[#44403C] dark:text-[#D1C6B5] font-medium">
                <Phone className="w-3 h-3 text-[#14532D] dark:text-[#6EE7B7] shrink-0" />
                Helpline:
              </span>
              <a
                href={toTelHref(TDB_CENTRAL_CONTACT.phones[2])}
                className="font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:underline underline-offset-4"
              >
                {TDB_CENTRAL_CONTACT.phones[2]}
              </a>
              <span aria-hidden="true" className="text-[#C7B89E] dark:text-[#4B5B7D]">·</span>
              <a
                href={toTelHref(TDB_CENTRAL_CONTACT.phones[0])}
                className="font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:underline underline-offset-4"
              >
                {TDB_CENTRAL_CONTACT.phones[0]}
              </a>
            </div>
          </div>
        </article>

        {/* Live Sabarimala & North Malabar Weather + Tomorrow's Muhurtham Planner */}
        <TempleWeatherMuhurthamWidget
          defaultLocationId="sabarimala"
          defaultDayOffset={1}
          accentColor="#14532D"
          compact
        />

        {/* Quick-Access Sabarimala & North Malabar Emergency Helplines & Medical Camps */}
        <EmergencyHelplinesCard defaultRegion="sabarimala" compact />
      </section>

      {/* SECTION: OVERVIEW & 18 SACRED STEPS */}
      {sectionTab === 'overview' && (
        <div className="space-y-16">
          {/* Sacred Charter / Heritage Split — Aligned with Muchilot Bhagavathi Amma */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-8 border-t border-[#E5DDD0] dark:border-[#26324E]">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs uppercase tracking-[0.18em] text-[#14532D] dark:text-[#6EE7B7] font-semibold">
                Sabarimala Charter · Core Teaching
              </p>
              <blockquote className="font-serif italic text-3xl sm:text-4xl leading-snug text-[#1C1917] dark:text-[#F5EDE0] border-y border-[#D6CEBE] dark:border-[#344263] py-5">
                “Tat Tvam Asi — That Thou Art. Every pilgrim who ascends the hill is Swamy.”
              </blockquote>
              <p className="text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">
                Rooted in the Western Ghats of Pathanamthitta, the Sabarimala tradition unites
                quiet inner discipline, mutual humility, reverence for nature, and harmony across
                communities — remembered annually from Erumely’s Petta Thullal to Makaravilakku.
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  index: 'I',
                  title: 'Naishtika Brahmachari',
                  body: 'Lord Ayyappa (Sree Dharma Sastha) embodies stillness, restraint, and compassionate protection of Dharma from his hill sanctum.',
                },
                {
                  index: 'II',
                  title: 'Saranam Equality',
                  body: 'During the 41-day Mandala vow, every devotee wears simple attire, bears the same name — Ayyappa — and walks on equal footing.',
                },
                {
                  index: 'III',
                  title: 'Pancha Sastha Lineage',
                  body: 'Revered across Kulathupuzha, Aryankavu, Achankovil, Sabarimala, and Kanthamala — spanning childhood through transcendent stillness.',
                },
                {
                  index: 'IV',
                  title: 'Eco-Sacred Periyar Hills',
                  body: 'Carry zero plastic, respect wildlife along Pamba and Neelimala, and protect the living forest shrine for future generations.',
                },
              ].map((pillar) => (
                <div
                  key={pillar.index}
                  className="rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/90 dark:bg-[#12192B]/90 p-5 sm:p-6 space-y-2 shadow-xs"
                >
                  <p className="font-serif text-sm font-semibold text-[#B45309]">{pillar.index}.</p>
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">{pillar.title}</h3>
                  <p className="text-xs sm:text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">{pillar.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Pathinettam Padi Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-12 border-t border-[#E5DDD0] dark:border-[#26324E]">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#14532D] dark:text-[#6EE7B7] font-semibold mb-1">
                  Pathinettam Padi
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                  The Eighteen Sacred Steps of Sabarimala
                </h2>
              </div>

              <div className="p-1.5 rounded-xl bg-[#EFE9DD] dark:bg-[#1A243C] flex flex-wrap gap-1">
                {(['All', 'Five Senses', 'Eight Passions', 'Three Gunas', 'Higher Knowledge'] as const).map(
                  (grp) => (
                    <button
                      key={grp}
                      type="button"
                      onClick={() => setStepGroup(grp)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                        stepGroup === grp
                          ? 'bg-[#FFFFFF] dark:bg-[#12192B] text-[#14532D] dark:text-[#6EE7B7] shadow-xs'
                          : 'text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB]'
                      }`}
                    >
                      {grp}
                    </button>
                  ),
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {visibleSteps.map((step) => {
                  const active = step.number === selectedStep;
                  return (
                    <button
                      key={step.number}
                      type="button"
                      onClick={() => setSelectedStep(step.number)}
                      className={`p-3 rounded-xl border text-left transition-colors ${
                        active
                          ? 'bg-[#14532D] border-[#14532D] text-[#FBF9F5]'
                          : 'bg-[#FFFFFF]/85 dark:bg-[#12192B]/85 border-[#E5DDD0] dark:border-[#26324E] text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#14532D] dark:hover:border-[#6EE7B7]/70'
                      }`}
                    >
                      <span
                        className={`text-[11px] font-semibold tabular-nums block ${
                          active ? 'text-[#FDE68A]' : 'text-[#14532D] dark:text-[#6EE7B7]'
                        }`}
                      >
                        Step {String(step.number).padStart(2, '0')}
                      </span>
                      <span className="font-serif text-base font-semibold block truncate">
                        {step.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="p-5 sm:p-6 rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#14532D] dark:text-[#6EE7B7] tabular-nums">
                    Step {activeStep.number} of 18 · {activeStep.group}
                  </p>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={stepPrev}
                      aria-label="Previous sacred step"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF] dark:bg-[#12192B] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#14532D] dark:hover:border-[#6EE7B7]/70"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      Prev
                    </button>
                    <button
                      type="button"
                      onClick={stepNext}
                      aria-label="Next sacred step"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF] dark:bg-[#12192B] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#14532D] dark:hover:border-[#6EE7B7]/70"
                    >
                      Next
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                  {activeStep.name}
                </h3>
                <p className="text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">{activeStep.meaning}</p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <SacredImage
                src={pathinettamPadiImg}
                alt="The eighteen sacred golden steps (Pathinettam Padi) at Sabarimala"
                caption="Fig. 2 — Pathinettam Padi, the eighteen brass-clad steps representing mastery over senses, passions, and gunas."
                aspectClass="aspect-[4/3]"
              />
              <SacredImage
                src={irumudiImg}
                alt="Traditional Irumudi Kattu pilgrimage bundle and ghee-filled coconut offering"
                caption="Fig. 3 — Irumudi Kattu and ghee-filled Neyy Thenga carried after 41 days of Mandala Vratham discipline."
                aspectClass="aspect-[16/9]"
              />
            </div>
          </div>

          {/* Virtual-Q, Forest Stewardship & Practice Links */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-12 border-t border-[#E5DDD0] dark:border-[#26324E] items-center">
            <SacredImage
              src={sabarimalaDawnImg}
              alt="Misty Western Ghats forest dawn along the Sabarimala pilgrimage trail"
              caption="Fig. 4 — Sacred Periyar Tiger Reserve hills along the traditional Pamba–Sannidhanam path."
              aspectClass="aspect-[16/9]"
            />
            <div className="rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/90 dark:bg-[#12192B]/90 p-6 sm:p-8 space-y-4 shadow-xs">
              <p className="text-xs uppercase tracking-widest text-[#14532D] dark:text-[#6EE7B7] font-semibold">
                Official Booking &amp; Pilgrimage Prep
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                Sabarimala Virtual-Q &amp; Pilgrim Essentials
              </h3>
              <p className="text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">
                Always reserve darshan slots, e-poojas, and prasadam exclusively through the
                Travancore Devaswom Board’s official Virtual-Q portal. Prepare your 41-day Mandala
                vow, 108-bead Japa Mala, and Irumudi checklist privately on this device.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={TDB_CENTRAL_CONTACT.virtualQUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#14532D] text-[#FBF9F5] text-xs font-medium hover:bg-[#0F3F22]"
                >
                  sabarimalaonline.org
                  <ExternalLink className="w-3 h-3" />
                </a>
                <button
                  type="button"
                  onClick={() => setSectionTab('practice')}
                  className="px-4 py-2 rounded-lg bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] text-xs font-medium hover:bg-[#332E2A] dark:hover:bg-[#304067]"
                >
                  Open Vratham &amp; Irumudi
                </button>
                <button
                  type="button"
                  onClick={() => setSectionTab('directory')}
                  className="px-4 py-2 rounded-lg border border-[#14532D] text-[#14532D] dark:text-[#6EE7B7] text-xs font-medium hover:bg-[#F4EFE6] dark:hover:bg-[#1A243C]"
                >
                  Verified Helplines
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION: 41-DAY MANDALA VRATHAM, 108-BEAD SARANAM MALA, HARIVARASANAM & IRUMUDI */}
      {sectionTab === 'practice' && (
        <AyyappaPracticeSuite preferredLanguage={preferredLanguage} />
      )}

      {/* SECTION: VERIFIED TEMPLE DIRECTORY & CONTACTS */}
      {sectionTab === 'directory' && (
        <div className="space-y-6">
          {/* TDB Central Contact Banner */}
          <div className="rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#14532D] dark:text-[#6EE7B7]">
                Official Temple Administration
              </p>
              <h2 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                {TDB_CENTRAL_CONTACT.name}
              </h2>
              <p className="text-xs sm:text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">
                {TDB_CENTRAL_CONTACT.note}
              </p>
              <p className="text-xs text-[#57534E] dark:text-[#ABA397] inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#14532D] dark:text-[#6EE7B7] shrink-0" />
                {TDB_CENTRAL_CONTACT.location}
              </p>
            </div>
            <div className="flex flex-col gap-2 shrink-0 text-xs">
              <div className="flex flex-wrap gap-2">
                {TDB_CENTRAL_CONTACT.phones.map((p) => (
                  <a
                    key={p}
                    href={toTelHref(p)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#FFFFFF] dark:bg-[#12192B] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] font-medium hover:border-[#14532D] dark:hover:border-[#6EE7B7]/70 tabular-nums"
                  >
                    <Phone className="w-3 h-3 text-[#14532D] dark:text-[#6EE7B7]" />
                    {p}
                  </a>
                ))}
              </div>
              <a
                href={`mailto:${TDB_CENTRAL_CONTACT.emails[0]}`}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#FFFFFF] dark:bg-[#12192B] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#14532D] dark:hover:border-[#6EE7B7]/70 self-start"
              >
                <Mail className="w-3 h-3 text-[#14532D] dark:text-[#6EE7B7]" />
                {TDB_CENTRAL_CONTACT.emails[0]}
              </a>
              <a
                href={TDB_CENTRAL_CONTACT.virtualQUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#14532D] text-[#FBF9F5] font-medium hover:bg-[#0F3F22] self-start"
              >
                <Globe className="w-3.5 h-3.5" />
                Virtual-Q: sabarimalaonline.org
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Search & Region Filter */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-xl">
                <Search className="w-4 h-4 text-[#57534E] dark:text-[#ABA397] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Sabarimala, Pandalam, Erumely, Chennai, Bengaluru, Delhi..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm bg-[#FFFFFF] dark:bg-[#12192B] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#14532D] focus:outline-none"
                />
              </div>
              <p className="text-xs text-[#57534E] dark:text-[#ABA397] tabular-nums">
                Showing {filteredTemples.length} of {AYYAPPA_TEMPLES_DIRECTORY.length} shrines
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {AYYAPPA_REGIONS.map((reg) => (
                <button
                  key={reg}
                  type="button"
                  onClick={() => setRegionFilter(reg)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 ${
                    regionFilter === reg
                      ? 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5]'
                      : 'bg-[#F4EFE6] dark:bg-[#131B2E] border border-[#D6CEBE] dark:border-[#344263] text-[#44403C] dark:text-[#D1C6B5] hover:border-[#14532D] dark:hover:border-[#6EE7B7]/70'
                  }`}
                >
                  {reg === 'All' ? 'All Regions' : reg}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setContactsOnly((v) => !v)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 ${
                  contactsOnly
                    ? 'bg-[#14532D] text-[#FBF9F5]'
                    : 'bg-[#FFFFFF] dark:bg-[#12192B] border border-[#D6CEBE] dark:border-[#344263] text-[#14532D] dark:text-[#6EE7B7] hover:border-[#14532D] dark:hover:border-[#6EE7B7]/70'
                }`}
              >
                Published Contact Only
              </button>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#E5DDD0] dark:border-[#26324E]">
            <table className="w-full text-left border-collapse min-w-[740px]">
              <thead>
                <tr className="bg-[#F4EFE6] dark:bg-[#131B2E] border-b border-[#E5DDD0] dark:border-[#26324E]">
                  <th className="py-3 px-4 text-xs uppercase tracking-wider font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Temple / Shrine
                  </th>
                  <th className="py-3 px-4 text-xs uppercase tracking-wider font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Location &amp; Region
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
                      <p className="text-xs font-medium text-[#14532D] dark:text-[#6EE7B7] mt-0.5">{t.role}</p>
                      {t.note && <p className="text-xs text-[#57534E] dark:text-[#ABA397] mt-1 leading-relaxed">{t.note}</p>}
                    </td>
                    <td className="py-3.5 px-4 text-xs sm:text-sm text-[#44403C] dark:text-[#D1C6B5]">
                      <p className="font-medium text-[#1C1917] dark:text-[#F5EDE0]">{t.locality}</p>
                      <p className="text-xs text-[#57534E] dark:text-[#ABA397] mt-0.5 tabular-nums">
                        {t.region}
                        {t.pinCode ? ` · ${t.pinCode}` : ''}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 text-xs space-y-1.5 min-w-[260px]">
                      {t.phones && t.phones.length > 0 && (
                        <div className="flex flex-wrap gap-x-3 gap-y-1">
                          {t.phones.map((phone) => (
                            <a
                              key={phone}
                              href={toTelHref(phone)}
                              className="inline-flex items-center gap-1 text-[#1C1917] dark:text-[#F5EDE0] font-medium hover:text-[#14532D] dark:hover:text-[#A7F3D0] tabular-nums whitespace-nowrap"
                            >
                              <Phone className="w-3 h-3 text-[#14532D] dark:text-[#6EE7B7]" />
                              {phone}
                            </a>
                          ))}
                        </div>
                      )}
                      {t.email && (
                        <a
                          href={`mailto:${t.email}`}
                          className="inline-flex items-center gap-1 text-[#44403C] dark:text-[#D1C6B5] hover:text-[#14532D] dark:hover:text-[#A7F3D0] break-all"
                        >
                          <Mail className="w-3 h-3 text-[#14532D] dark:text-[#6EE7B7]" />
                          {t.email}
                        </a>
                      )}
                      {t.website && (
                        <div>
                          <a
                            href={t.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#14532D] dark:text-[#6EE7B7] font-medium hover:underline"
                          >
                            <Globe className="w-3 h-3" />
                            {t.website.replace(/^https?:\/\/(www\.)?/, '')}
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        </div>
                      )}
                      {t.contactNote && <p className="text-[11px] text-[#57534E] dark:text-[#ABA397]">{t.contactNote}</p>}
                      {t.contactStatus === 'committee-unlisted' && (
                        <p className="text-xs text-[#57534E] dark:text-[#ABA397]">
                          Local TDB office — verify via{' '}
                          <a
                            href={TDB_CENTRAL_CONTACT.boardUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#14532D] dark:text-[#6EE7B7] hover:underline"
                          >
                            Travancore Devaswom Board
                          </a>
                        </p>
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
              <p className="text-xs uppercase tracking-[0.16em] text-[#14532D] dark:text-[#6EE7B7] font-semibold inline-flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" />
                Verified Directory Sources
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                Official Portals &amp; Government References
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {AYYAPPA_SOURCES.map((s) => (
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
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#14532D] dark:text-[#6EE7B7] hover:underline self-start"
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
              <p className="text-xs uppercase tracking-[0.16em] text-[#14532D] dark:text-[#6EE7B7] font-semibold inline-flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                Selected Bibliography
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                Important Books &amp; Classical Works on Lord Ayyappa
              </h2>
            </div>
            <div className="divide-y divide-[#E5DDD0] dark:divide-[#26324E] border-y border-[#E5DDD0] dark:border-[#26324E] rounded-xl overflow-hidden bg-[#FFFFFF]/80 dark:bg-[#12192B]/80">
              {AYYAPPA_BOOKS_AND_WORKS.map((w) => (
                <article key={w.id} className="p-5 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] dark:text-[#ABA397]">
                    <span className="font-medium text-[#14532D] dark:text-[#6EE7B7]">{w.language}</span>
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
        <AyyappaSocialConnectHub
          defaultLanguage={preferredLanguage === 'Malayalam' ? 'Malayalam' : 'English'}
          onGlobalLanguageChange={(lang) => onChangeLanguage(lang)}
        />
      )}
    </div>
  );
}
