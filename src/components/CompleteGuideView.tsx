import { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  COMPANIONS,
  FAQ_ITEMS,
  IMAGES,
  LIFE_STAGES,
  PREACHINGS_ROWS,
  SYMBOLISM_ROWS,
} from '../data/muchilotGuideData';
import { SacredImage } from './SacredImage';
import { StotramPlayer } from './StotramPlayer';
import type { RecitationPlayerControls } from '../hooks/useRecitationPlayer';

const CHAPTERS = [
  { id: 'sec-recitation', num: '00', title: 'Thottam & Audio Player' },
  { id: 'sec-1', num: '01', title: 'Who is Muchilot Bhagavathi?' },
  { id: 'sec-2', num: '02', title: 'Sacred Origin & Purpose' },
  { id: 'sec-3', num: '03', title: 'Living Presence in Kavus' },
  { id: 'sec-4', num: '04', title: 'Her Story Stage by Stage' },
  { id: 'sec-5', num: '05', title: 'Symbolism Table' },
  { id: 'sec-6', num: '06', title: 'Annadanam & Serving Humanity' },
  { id: 'sec-7', num: '07', title: 'Her Teachings' },
  { id: 'sec-8', num: '08', title: 'Kolathunadu & Shakti Tradition' },
  { id: 'sec-9', num: '09', title: 'Theyyam & Sacred Ecology' },
  { id: 'sec-10', num: '10', title: 'Thottam Variations & Lore' },
  { id: 'sec-14', num: '14', title: 'Frequently Asked Questions' },
];

interface CompleteGuideViewProps {
  recitation: RecitationPlayerControls;
}

export function CompleteGuideView({ recitation }: CompleteGuideViewProps) {
  const [selectedStage, setSelectedStage] = useState<number>(1);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeChapterId, setActiveChapterId] = useState<string>('sec-recitation');

  useEffect(() => {
    const elements = CHAPTERS.map((ch) => document.getElementById(ch.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveChapterId(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const currentStage =
    LIFE_STAGES.find((s) => s.stage === selectedStage) ?? LIFE_STAGES[0];

  return (
    <div className="pt-4 lg:pt-8">
      {/* Header Banner */}
      <header className="pb-10 border-b border-[#E5DDD0] dark:border-[#26324E] mb-10">
        <p className="text-xs uppercase tracking-[0.18em] text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-3">
          Complete Devotional Reference · Sections 01–10 &amp; 14
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] text-balance mb-4">
          Muchilot Bhagavathi Amma: A Complete Devotee Guide
        </h1>
        <p className="text-base text-[#44403C] dark:text-[#D1C6B5] leading-relaxed max-w-3xl">
          Amme Bhagavathi Saranam. This guide answers the questions devotees ask most often about
          Muchilot Bhagavathi Amma—the presiding Mother Goddess of North Malabar Kavus: who she is,
          her sacred origin story in Thottam Pattu, where her living presence shines today, what her
          Theyyam adornments signify, and the teachings her grace keeps alive. Where regional
          tellings differ, we say “in many tellings” or “tradition holds” so living devotion and
          oral history walk together in clarity.
        </p>
      </header>

      {/* Main Split: Sticky Left TOC + Right Editorial Reading Column */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <aside className="lg:col-span-3 lg:sticky lg:top-24 rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/70 dark:bg-[#131B2E]/70 p-4">
          <p className="text-xs uppercase tracking-widest text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-3 px-2">
            Guide Chapters
          </p>
          <nav aria-label="Guide Chapters" className="space-y-0.5 text-sm">
            {CHAPTERS.map((ch) => {
              const active = activeChapterId === ch.id;
              return (
                <a
                  key={ch.id}
                  href={`#${ch.id}`}
                  onClick={() => setActiveChapterId(ch.id)}
                  className={`flex items-baseline gap-2.5 px-2.5 py-1.5 rounded-lg transition-colors ${
                    active
                      ? 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5]'
                      : 'text-[#44403C] dark:text-[#D1C6B5] hover:bg-[#EBE3D5] dark:hover:bg-[#1E2A45] hover:text-[#1C1917] dark:hover:text-[#FFFBEB]'
                  }`}
                >
                  <span
                    className={`text-xs tabular-nums font-medium shrink-0 ${
                      active ? 'text-[#FDE68A]' : 'text-[#9B1C1C] dark:text-[#F87171]'
                    }`}
                  >
                    {ch.num}
                  </span>
                  <span className="truncate">{ch.title}</span>
                </a>
              );
            })}
          </nav>
        </aside>

        <article className="lg:col-span-9 min-w-0 space-y-16 lg:space-y-20">
          {/* Section 00: Interactive Thottam & Devi Stotram Player */}
          <StotramPlayer player={recitation} />

          {/* Section 01: Who is Muchilot Bhagavathi Amma? */}
          <section id="sec-1" className="scroll-mt-24 space-y-6">
            <div className="border-b border-[#E5DDD0] dark:border-[#26324E] pb-3">
              <p className="text-xs uppercase tracking-widest text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-1">
                Section 01
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                Who is Muchilot Bhagavathi Amma?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-7 space-y-4 text-[15px] leading-relaxed text-[#292524] dark:text-[#EAE0D0]">
                <p>
                  Muchilot Bhagavathi Amma is one of the most deeply revered Mother Goddesses of
                  North Malabar (present-day Kannur and Kasaragod districts of Kerala and
                  neighbouring parts of Karnataka). Celebrated through sacred oral songs
                  (<em>Thottam Pattu</em>) and the radiant ritual art of <strong>Theyyam</strong>,
                  she embodies truth, fearless dignity, compassion, and protecting grace.
                </p>
                <p>
                  Unlike deities worshipped solely inside closed sanctums, Muchilot Bhagavathi is
                  traditionally experienced face to face in the swept red-earth courtyard
                  (<em>arangu</em>) of her sacred groves (<em>Kavus</em>)—crowned with the towering
                  crimson-and-gold circular <strong>Thirumudi</strong>, speaking tender counsel
                  (<em>vaithari</em>) to families, and presiding over grand feasts of{' '}
                  <strong>Annadanam</strong>.
                </p>
                <p>
                  In many tellings across Kolathunadu, she is honoured both as a divine form of
                  Adi Parashakti blessed by Lord Shiva (Parameswaran) and as a virtuous scholar
                  woman who endured unjust slander and rose radiant from sacred fire to protect the
                  humble and truthful.
                </p>
              </div>
              <div className="md:col-span-5">
                <SacredImage
                  src={IMAGES.darshan}
                  alt="Reverent portrayal of Muchilot Bhagavathi Amma in traditional crimson silk and radiant circular thirumudi"
                  caption="Fig. 1 — Muchilot Bhagavathi Amma adorned in crimson udayada, intricate mukhathezhuthu, and glowing brass lamps."
                  aspectClass="aspect-[3/4]"
                />
              </div>
            </div>
          </section>

          {/* Section 02: Sacred Origin & Purpose */}
          <section id="sec-2" className="scroll-mt-24 space-y-6 border-t border-[#E5DDD0] dark:border-[#26324E] pt-12">
            <div className="border-b border-[#E5DDD0] dark:border-[#26324E] pb-3">
              <p className="text-xs uppercase tracking-widest text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-1">
                Section 02
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                Sacred Origin &amp; Purpose
              </h2>
            </div>

            <div className="space-y-4 text-[15px] leading-relaxed text-[#292524] dark:text-[#EAE0D0]">
              <p>
                Why does the story of Muchilot Bhagavathi resonate so deeply across generations?
                Tradition holds that her life answered three timeless moral questions: how truth
                survives false accusation, how spiritual wisdom belongs equally to women and men,
                and how humble kindness outweighs proud learning.
              </p>
              <p>
                When learned rivals twisted her honest answer during a philosophical debate near
                Rayaramangalam, she turned neither to hatred nor despair. Seeking refuge in Lord
                Shiva, she stepped into the sacred fire kindled with sesame oil offered by a kind
                craftsman from the <strong>Vaniya</strong> (oil-presser) community. Her vessel of
                oil remained miraculously full—becoming the enduring symbol of grace that never
                runs dry when shared with a sincere heart.
              </p>
            </div>

            <div className="pt-2">
              <h3 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] mb-4">
                Key Figures &amp; Custodians in the Tradition
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {COMPANIONS.map((item) => (
                  <div
                    key={item.name}
                    className="p-5 rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/80 dark:bg-[#12192B]/80 space-y-1.5"
                  >
                    <p className="text-xs text-[#9B1C1C] dark:text-[#F87171] font-semibold">{item.role}</p>
                    <h4 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">{item.name}</h4>
                    <p className="text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section 03: Living Presence in Kavus */}
          <section id="sec-3" className="scroll-mt-24 space-y-6 border-t border-[#E5DDD0] dark:border-[#26324E] pt-12">
            <div className="border-b border-[#E5DDD0] dark:border-[#26324E] pb-3">
              <p className="text-xs uppercase tracking-widest text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-1">
                Section 03
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                Where Her Presence Lives Today
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-6 space-y-4 text-[15px] leading-relaxed text-[#292524] dark:text-[#EAE0D0]">
                <p>
                  Tradition holds that Muchilot Bhagavathi’s presence dwells primarily across the
                  ancestral <strong>108 Muchilot Kavus</strong> stretching from Karivellur in
                  Kannur through Kasaragod, Wayanad, and North Malabar diaspora homes around the
                  world.
                </p>
                <p>
                  At dawn before a Perumkaliyattam, smoke from coconut-leaf torches drifts through
                  ancient banyan and peepal trees while chenda drums echo across laterite walls.
                  At home, far from Malabar, devotees invoke that very same warmth each Tuesday and
                  Friday by lighting a simple brass <em>nilavilakku</em>, offering red chethi or
                  hibiscus flowers, and chanting <strong>“Amme Bhagavathi Saranam.”</strong>
                </p>
              </div>
              <div className="md:col-span-6">
                <SacredImage
                  src={IMAGES.kavuDawn}
                  alt="Morning mist drifting across a traditional North Malabar sacred grove Kavu with laterite walls and brass lamps"
                  caption="Fig. 2 — Early dawn at a North Malabar sacred grove (Kavu), where ancient trees shelter the courtyard lamps."
                  aspectClass="aspect-[16/9]"
                />
              </div>
            </div>
          </section>

          {/* Section 04: Interactive 8 Life Stages */}
          <section id="sec-4" className="scroll-mt-24 space-y-6 border-t border-[#E5DDD0] dark:border-[#26324E] pt-12">
            <div className="border-b border-[#E5DDD0] dark:border-[#26324E] pb-3">
              <p className="text-xs uppercase tracking-widest text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-1">
                Section 04
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                Her Story, Stage by Stage
              </h2>
              <p className="text-sm text-[#57534E] dark:text-[#ABA397] mt-1">
                Select any stage below to follow the traditional Kolathunadu Thottam Pattu arc.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {LIFE_STAGES.map((st) => {
                const active = st.stage === selectedStage;
                return (
                  <button
                    key={st.stage}
                    type="button"
                    onClick={() => setSelectedStage(st.stage)}
                    className={`p-3 rounded-xl text-left border transition-colors ${
                      active
                        ? 'bg-[#1C1917] dark:bg-[#253252] border-[#1C1917] text-[#FBF9F5]'
                        : 'bg-[#F4EFE6]/80 dark:bg-[#131B2E]/80 border-[#E5DDD0] dark:border-[#26324E] text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70'
                    }`}
                  >
                    <span
                      className={`text-xs font-semibold tabular-nums block mb-0.5 ${
                        active ? 'text-[#FDE68A]' : 'text-[#9B1C1C] dark:text-[#F87171]'
                      }`}
                    >
                      Stage 0{st.stage}
                    </span>
                    <span className="text-xs font-medium leading-snug line-clamp-2">
                      {st.title}
                    </span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentStage.stage}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 sm:p-8 rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF]/85 dark:bg-[#12192B]/85 shadow-xs space-y-3"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#9B1C1C] dark:text-[#F87171] font-semibold">
                  <span className="tabular-nums">Stage 0{currentStage.stage} of 08</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentStage.place}</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                  {currentStage.title}
                </h3>
                <p className="text-sm sm:text-base font-medium text-[#44403C] dark:text-[#D1C6B5]">
                  {currentStage.summary}
                </p>
                <p className="text-[15px] text-[#292524] dark:text-[#EAE0D0] leading-relaxed pt-2 border-t border-[#E5DDD0] dark:border-[#26324E]">
                  {currentStage.detail}
                </p>
              </motion.div>
            </AnimatePresence>
          </section>

          {/* Section 05: Symbolism Table */}
          <section id="sec-5" className="scroll-mt-24 space-y-6 border-t border-[#E5DDD0] dark:border-[#26324E] pt-12">
            <div className="border-b border-[#E5DDD0] dark:border-[#26324E] pb-3">
              <p className="text-xs uppercase tracking-widest text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-1">
                Section 05
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                Sacred Symbolism &amp; Adornments
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-5">
                <SacredImage
                  src={IMAGES.kavuOfferings}
                  alt="Traditional Kerala Kavu offerings including brass nilavilakku oil lamp, red chethi and hibiscus flowers, turmeric, and vermilion"
                  caption="Fig. 3 — Brass nilavilakku, sesame oil, manjal (turmeric), kumkumam, and fresh red chethi flowers."
                  aspectClass="aspect-[4/3]"
                />
              </div>
              <div className="md:col-span-7 overflow-x-auto rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/80 dark:bg-[#12192B]/80">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#F4EFE6] dark:bg-[#131B2E] border-b border-[#E5DDD0] dark:border-[#26324E] text-xs uppercase tracking-wider text-[#57534E] dark:text-[#ABA397]">
                      <th className="py-3.5 px-4 font-semibold">Sacred Symbol</th>
                      <th className="py-3.5 px-4 font-semibold">Traditional Meaning</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5DDD0] dark:divide-[#26324E]">
                    {SYMBOLISM_ROWS.map((row) => (
                      <tr key={row.character} className="hover:bg-[#FBF9F5]/80 transition-colors">
                        <td className="py-3.5 px-4 font-medium text-[#1C1917] dark:text-[#F5EDE0] align-top w-44">
                          {row.character}
                        </td>
                        <td className="py-3.5 px-4 text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">
                          {row.meaning}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Section 06: Annadanam & Serving Humanity */}
          <section id="sec-6" className="scroll-mt-24 space-y-6 border-t border-[#E5DDD0] dark:border-[#26324E] pt-12">
            <div className="border-b border-[#E5DDD0] dark:border-[#26324E] pb-3">
              <p className="text-xs uppercase tracking-widest text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-1">
                Section 06
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                Annadanam &amp; Serving Humanity
              </h2>
            </div>

            <SacredImage
              src={IMAGES.annadanam}
              alt="Devotees sharing traditional Kerala Annadanam sadya feast on fresh banana leaves during Perumkaliyattam"
              caption="Fig. 4 — Perumkaliyattam Annadanam: tens of thousands of visitors seated together to share a warm meal without barriers."
              aspectClass="aspect-[16/9]"
            />

            <div className="space-y-4 text-[15px] leading-relaxed text-[#292524] dark:text-[#EAE0D0]">
              <p>
                Among the greatest hallmarks of any Muchilot Kavu—especially during a grand{' '}
                <strong>Perumkaliyattam</strong> held once every twelve or more years—is its
                boundless hospitality. Volunteers cook day and night in spotless community kitchens
                to serve freshly prepared vegetarian <em>sadya</em> on green banana leaves to every
                traveller who walks through the gate.
              </p>
              <p>
                No one is asked their surname, wealth, or background. In the eyes of Amma, every
                hungry guest is a child arriving home—and every ladle served with warmth is an act
                of direct worship.
              </p>
            </div>
          </section>

          {/* Section 07: Her Teachings */}
          <section id="sec-7" className="scroll-mt-24 space-y-6 border-t border-[#E5DDD0] dark:border-[#26324E] pt-12">
            <div className="border-b border-[#E5DDD0] dark:border-[#26324E] pb-3">
              <p className="text-xs uppercase tracking-widest text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-1">
                Section 07
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                Her Living Teachings
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PREACHINGS_ROWS.map((row, idx) => (
                <div
                  key={row.teaching}
                  className="p-5 rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/80 dark:bg-[#12192B]/80 space-y-1.5"
                >
                  <span className="text-xs font-semibold text-[#9B1C1C] dark:text-[#F87171] tabular-nums">
                    Teaching 0{idx + 1}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    {row.teaching}
                  </h3>
                  <p className="text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">{row.meaning}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 08: Kolathunadu & Shakti Tradition */}
          <section id="sec-8" className="scroll-mt-24 space-y-5 border-t border-[#E5DDD0] dark:border-[#26324E] pt-12">
            <div className="border-b border-[#E5DDD0] dark:border-[#26324E] pb-3">
              <p className="text-xs uppercase tracking-widest text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-1">
                Section 08
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                Kolathunadu &amp; the Shakti Tradition
              </h2>
            </div>
            <p className="text-[15px] leading-relaxed text-[#292524] dark:text-[#EAE0D0]">
              Within broader Hindu philosophy, the Mother Goddess (<em>Shakti</em>) is understood
              as the living compassion and creative power of the universe. In North Malabar’s
              ancient Kolathunadu region, devotees honour Muchilot Bhagavathi alongside sister
              Bhagavathis such as Pulloor Kaali and Kannangat Bhagavathi—weaving Sanskrit{' '}
              <em>Devi Mahatmyam</em> reverence seamlessly into Malayalam folk poetry, music, and
              everyday village ethics.
            </p>
          </section>

          {/* Section 09: Theyyam & Sacred Ecology */}
          <section id="sec-9" className="scroll-mt-24 space-y-6 border-t border-[#E5DDD0] dark:border-[#26324E] pt-12">
            <div className="border-b border-[#E5DDD0] dark:border-[#26324E] pb-3">
              <p className="text-xs uppercase tracking-widest text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-1">
                Section 09
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                Theyyam &amp; Sacred Grove Ecology
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-6 space-y-4 text-[15px] leading-relaxed text-[#292524] dark:text-[#EAE0D0]">
                <p>
                  A <strong>Kavu</strong> is far more than a shrine building: it is a living
                  biodiversity sanctuary protecting ancient trees, medicinal herbs, village ponds,
                  and groundwater springs. Even the ritual materials of Theyyam—arecanut fronds,
                  coconut-leaf torches, turmeric, rice paste, and red chethi blossoms—return gently
                  to the soil.
                </p>
                <p>
                  Today, many Muchilot Kavu committees actively promote plastic-free festivals and
                  grove restoration, affirming that protecting the earth is inseparable from
                  honouring the Mother.
                </p>
              </div>
              <div className="md:col-span-6">
                <SacredImage
                  src={IMAGES.theyyamArangu}
                  alt="Nighttime North Malabar Theyyam courtyard illuminated by brass oil lamps and coconut-leaf torches"
                  caption="Fig. 5 — The sacred arangu courtyard illuminated by chootu torches and brass lamps during Kaliyattam."
                  aspectClass="aspect-[4/3]"
                />
              </div>
            </div>
          </section>

          {/* Section 10: Oral Thottam Variations */}
          <section id="sec-10" className="scroll-mt-24 space-y-5 border-t border-[#E5DDD0] dark:border-[#26324E] pt-12">
            <div className="border-b border-[#E5DDD0] dark:border-[#26324E] pb-3">
              <p className="text-xs uppercase tracking-widest text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-1">
                Section 10
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                Oral Thottam Variations &amp; Regional Lore
              </h2>
            </div>
            <p className="text-[15px] leading-relaxed text-[#292524] dark:text-[#EAE0D0]">
              Because <em>Thottam Pattu</em> has been carried lovingly by memory across Kannur,
              Kasaragod, Wayanad, and neighbouring districts, minor poetic details—such as ancestral
              house names, the exact sequence of miracles, or local verses welcoming village
              guardians—vary gracefully from Kavu to Kavu. Honoring these differences deepens our
              respect for every lineage that kept the lamp burning.
            </p>
          </section>

          {/* Section 14: FAQ Accordion */}
          <section id="sec-14" className="scroll-mt-24 space-y-6 border-t border-[#E5DDD0] dark:border-[#26324E] pt-12">
            <div className="border-b border-[#E5DDD0] dark:border-[#26324E] pb-3">
              <p className="text-xs uppercase tracking-widest text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-1">
                Section 14
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="divide-y divide-[#E5DDD0] dark:divide-[#26324E] border-y border-[#E5DDD0] dark:border-[#26324E]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.q} className="py-4">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left"
                    >
                      <span className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                        {item.q}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-[#9B1C1C] dark:text-[#F87171] shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#57534E] dark:text-[#ABA397] shrink-0" />
                      )}
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed pt-3"
                        >
                          {item.a}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
