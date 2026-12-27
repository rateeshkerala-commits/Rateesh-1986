import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CALENDAR_EVENTS,
  EIGHTEEN_STEPS,
  FIVE_SASTHA_TEMPLES,
  IMAGES,
  PILGRIMAGE_ROUTE_STOPS,
  THEYYAM_GLOSSARY,
  type SacredStep,
} from '../data/muchilotGuideData';
import { stepSacredStepNumber, TOTAL_SACRED_STEPS } from '../utils/uiHelpers';
import { MuchilotKavusDirectory } from './MuchilotKavusDirectory';
import { SacredImage } from './SacredImage';

const STEP_GROUPS: Array<'All' | SacredStep['group']> = [
  'All',
  'Ritual Stages',
  'Sacred Adornments',
  'Kavu Ethics',
  'Community Seva',
];

export function ShrinesStepsView() {
  const [groupFilter, setGroupFilter] = useState<'All' | SacredStep['group']>('All');
  const [selectedStepNum, setSelectedStepNum] = useState<number>(1);

  const visibleSteps =
    groupFilter === 'All'
      ? EIGHTEEN_STEPS
      : EIGHTEEN_STEPS.filter((s) => s.group === groupFilter);

  const activeStep =
    EIGHTEEN_STEPS.find((s) => s.number === selectedStepNum) ?? EIGHTEEN_STEPS[0];

  const ascentPercent = Math.round((activeStep.number / TOTAL_SACRED_STEPS) * 100);

  return (
    <div className="pt-4 lg:pt-6 space-y-12 sm:space-y-16 lg:space-y-20">
      {/* Header */}
      <header className="pb-8 border-b border-[#E5DDD0] dark:border-[#26324E]">
        <p className="text-xs uppercase tracking-[0.18em] text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-3">
          Sections 11–13 · Kolathunadu Sacred Heritage &amp; Calendar
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] text-balance mb-4">
          18 Elements of Theyyam, Sacred Kavus &amp; Perumkaliyattam Calendar
        </h1>
        <p className="text-base text-[#44403C] dark:text-[#D1C6B5] leading-relaxed max-w-3xl">
          Explore the living elements of Muchilot Bhagavathi worship—from Thottam Pattu and the
          towering circular Thirumudi to the revered Kavus of Kannur and Kasaragod, sacred grove
          ethics, and the annual Kaliyattam &amp; Perumkaliyattam season.
        </p>
      </header>

      {/* Section 11: Interactive 18 Sacred Elements */}
      <section className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-1">
                Section 11 · Living Theyyam &amp; Kavu Tradition
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] mb-3">
                Eighteen Sacred Elements of Muchilot Worship
              </h2>
              <p className="text-sm sm:text-base text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">
                Every Kaliyattam night weaves ritual art, natural pigments, music, moral courage,
                and communal hospitality into one living prayer—invoking{' '}
                <strong className="text-[#1C1917] dark:text-[#F5EDE0]">Amme Bhagavathi Saranam</strong> across the
                swept courtyard.
              </p>
            </div>

            {/* Filter by group */}
            <div className="flex flex-wrap gap-1.5">
              {STEP_GROUPS.map((grp) => {
                const active = grp === groupFilter;
                return (
                  <button
                    key={grp}
                    type="button"
                    onClick={() => setGroupFilter(grp)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] shadow-xs'
                        : 'bg-[#F4EFE6] dark:bg-[#131B2E] border border-[#D6CEBE] dark:border-[#344263] text-[#44403C] dark:text-[#D1C6B5] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70'
                    }`}
                  >
                    {grp}
                  </button>
                );
              })}
            </div>

            {/* Interactive Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {visibleSteps.map((step) => {
                const selected = step.number === selectedStepNum;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setSelectedStepNum(step.number)}
                    className={`p-3 rounded-xl text-left border transition-all duration-150 ${
                      selected
                        ? 'bg-[#9B1C1C] border-[#9B1C1C] text-[#FBF9F5] shadow-sm'
                        : 'bg-[#FFFFFF]/80 dark:bg-[#12192B]/80 border-[#E5DDD0] dark:border-[#26324E] text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 hover:bg-[#FFFFFF] dark:hover:bg-[#182138]'
                    }`}
                  >
                    <span
                      className={`text-xs font-semibold tabular-nums block ${
                        selected ? 'text-[#FDE68A]' : 'text-[#9B1C1C] dark:text-[#F87171]'
                      }`}
                    >
                      Element {step.number.toString().padStart(2, '0')}
                    </span>
                    <span className="font-serif text-lg font-semibold block truncate">
                      {step.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Element Detail Card */}
            <div className="rounded-2xl p-6 border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#9B1C1C] dark:text-[#F87171] font-medium">
                  <span className="tabular-nums">
                    Element {activeStep.number.toString().padStart(2, '0')} of 18
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeStep.group}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeStep.sanskritOrTerm}</span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setSelectedStepNum((prev) => stepSacredStepNumber(prev, -1))}
                    aria-label="Previous element"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 transition-colors"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedStepNum((prev) => stepSacredStepNumber(prev, 1))}
                    aria-label="Next element"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 transition-colors"
                  >
                    Next
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="w-full h-1.5 rounded-full bg-[#E5DDD0] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#9B1C1C] to-[#D97706] transition-all duration-200"
                  style={{ width: `${ascentPercent}%` }}
                />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep.number}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h3 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] mb-2">
                    {activeStep.name}
                  </h3>
                  <p className="text-sm text-[#292524] dark:text-[#EAE0D0] leading-relaxed">{activeStep.meaning}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="lg:col-span-5">
            <SacredImage
              src={IMAGES.theyyamArangu}
              alt="North Malabar Theyyam ritual courtyard illuminated by brass nilavilakku lamps and chootu torches"
              caption="Fig. 3 — Sacred arangu courtyard illuminated by chootu torches, nilavilakku lamps, crimson flower garlands, and traditional chenda drums."
              aspectClass="aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      {/* Section 12: Major Kavus & Sacred Route */}
      <section className="border-t border-[#E5DDD0] dark:border-[#26324E] pt-12 space-y-10">
        <div>
          <p className="text-xs uppercase tracking-widest text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-1">
            Section 12
          </p>
          <h2 className="font-serif text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] mb-3">
            Major Muchilot Kavus &amp; the Kolathunadu Trail
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6">
            <SacredImage
              src={IMAGES.kavuDawn}
              alt="Traditional North Malabar sacred grove temple (kavu) in Kannur surrounded by ancient banyan trees at dawn"
              caption="Fig. 2 — Morning light over a traditional laterite-walled Kavu in North Malabar, guarded by mossy sacred trees and brass oil lamps."
              aspectClass="aspect-[16/9]"
            />
          </div>
          <div className="lg:col-span-6 divide-y divide-[#E5DDD0] dark:divide-[#26324E] border-y border-[#E5DDD0] dark:border-[#26324E]">
            {PILGRIMAGE_ROUTE_STOPS.map((stop, idx) => (
              <div key={stop.name} className="py-3.5 flex gap-4">
                <span className="text-xs font-semibold text-[#9B1C1C] dark:text-[#F87171] tabular-nums pt-0.5">
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    {stop.name}
                  </h3>
                  <p className="text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">{stop.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notable Kavus Table */}
        <div className="space-y-4">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
              Prominent Muchilot Kavus &amp; Heritage Centres
            </h3>
            <p className="text-sm text-[#57534E] dark:text-[#ABA397] mt-1">
              More than a hundred Muchilot Kavus flourish across North Malabar and beyond. Each
              local shrine maintains its own ancestral calendar and committee; confirm festival
              dates directly with the respective Kavu before planning travel.
            </p>
          </div>
          <div className="overflow-x-auto rounded-xl border border-[#E5DDD0] dark:border-[#26324E]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F4EFE6] dark:bg-[#131B2E] border-b border-[#E5DDD0] dark:border-[#26324E]">
                  <th className="py-3 px-4 text-xs uppercase tracking-wider font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Kavu / Shrine
                  </th>
                  <th className="py-3 px-4 text-xs uppercase tracking-wider font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Location
                  </th>
                  <th className="py-3 px-4 text-xs uppercase tracking-wider font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Tradition Role
                  </th>
                  <th className="py-3 px-4 text-xs uppercase tracking-wider font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Heritage Note
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5DDD0] dark:divide-[#26324E] bg-[#FFFFFF]/80 dark:bg-[#12192B]/80">
                {FIVE_SASTHA_TEMPLES.map((item) => (
                  <tr key={item.temple} className="hover:bg-[#F4EFE6]/40 dark:hover:bg-[#1A243C]/40 transition-colors">
                    <td className="py-3.5 px-4 font-serif text-base font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                      {item.temple}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#57534E] dark:text-[#ABA397]">{item.place}</td>
                    <td className="py-3.5 px-4 text-xs font-medium text-[#9B1C1C] dark:text-[#F87171]">
                      {item.stage}
                    </td>
                    <td className="py-3.5 px-4 text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">
                      {item.note}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Complete Searchable Kavus Directory, Sources & References */}
        <div className="pt-8 border-t border-[#E5DDD0] dark:border-[#26324E]">
          <MuchilotKavusDirectory />
        </div>
      </section>

      {/* Section 13: Kaliyattam & Perumkaliyattam Calendar */}
      <section className="border-t border-[#E5DDD0] dark:border-[#26324E] pt-12 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-2">
            <p className="text-xs uppercase tracking-widest text-[#9B1C1C] dark:text-[#F87171] font-semibold">
              Section 13 · Sacred Calendar &amp; Hospitality
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
              Kaliyattam, Perumkaliyattam &amp; Annadanam Seasons
            </h2>
            <p className="text-sm sm:text-base text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">
              The annual Theyyam calendar opens at Pathamudayam (Thulam 10) and concludes before
              the monsoon rains return in Edavam. Perumkaliyattam grand festivals are scheduled
              individually by each Kavu committee, often once in twelve or more years.
            </p>
          </div>
          <div className="lg:col-span-5">
            <SacredImage
              src={IMAGES.annadanam}
              alt="Traditional Kerala Perumkaliyattam community Annadanam hall with brass lamps and banana leaves"
              caption="Fig. 5 — Community Annadanam preparation beneath brass lamps and palm-frond festoons."
              aspectClass="aspect-[16/9]"
            />
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#E5DDD0] dark:border-[#26324E]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F4EFE6] dark:bg-[#131B2E] border-b border-[#E5DDD0] dark:border-[#26324E]">
                <th className="py-3 px-4 text-xs uppercase tracking-wider font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                  Festival / Season
                </th>
                <th className="py-3 px-4 text-xs uppercase tracking-wider font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                  Typical Window
                </th>
                <th className="py-3 px-4 text-xs uppercase tracking-wider font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                  Significance
                </th>
                <th className="py-3 px-4 text-xs uppercase tracking-wider font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                  Seva &amp; Visitor Guidance
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5DDD0] dark:divide-[#26324E] bg-[#FFFFFF]/80 dark:bg-[#12192B]/80">
              {CALENDAR_EVENTS.map((ev) => (
                <tr key={ev.season} className="hover:bg-[#F4EFE6]/40 dark:hover:bg-[#1A243C]/40 transition-colors">
                  <td className="py-4 px-4 font-serif text-base font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    {ev.season}
                  </td>
                  <td className="py-4 px-4 text-xs font-medium text-[#9B1C1C] dark:text-[#F87171] whitespace-nowrap">
                    {ev.window}
                  </td>
                  <td className="py-4 px-4 text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">
                    {ev.significance}
                  </td>
                  <td className="py-4 px-4 text-xs text-[#57534E] dark:text-[#ABA397] leading-relaxed space-y-1">
                    <p>
                      <strong className="text-[#1C1917] dark:text-[#F5EDE0]">Seva:</strong> {ev.sevaSchedule}
                    </p>
                    <p>
                      <strong className="text-[#1C1917] dark:text-[#F5EDE0]">Note:</strong> {ev.templeGuidance}
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Glossary of North Malabar Theyyam & Kavu Terms */}
      <section className="border-t border-[#E5DDD0] dark:border-[#26324E] pt-12 space-y-6">
        <div>
          <p className="text-xs uppercase tracking-widest text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-1">
            Sacred Vocabulary
          </p>
          <h2 className="font-serif text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] mb-2">
            Glossary of Theyyam &amp; Kavu Terms
          </h2>
          <p className="text-sm text-[#57534E] dark:text-[#ABA397] max-w-2xl">
            Key Malayalam and Kolathunadu terms heard during Thottam Pattu, annual Kaliyattam, and
            Perumkaliyattam gatherings.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {THEYYAM_GLOSSARY.map((entry) => (
            <div
              key={entry.term}
              className="p-4 rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/80 dark:bg-[#12192B]/80 space-y-1"
            >
              <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">{entry.term}</h3>
              <p className="text-xs sm:text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">{entry.meaning}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
