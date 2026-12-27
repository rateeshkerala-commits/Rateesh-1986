import { useState } from 'react';
import { ArrowUpRight, BookOpen, LayoutGrid, Table2 } from 'lucide-react';
import { KERALA_TRADITION_GUIDES } from '../data/keralaTraditionsGuideData';
import type { AnyDeityRouteSlug } from './DeityPortalView';
import { usePilgrimProfile } from '../hooks/usePilgrimProfile';

interface KeralaTraditionsGuideProps {
  totalDeityPages: number;
  majorCount: number;
  kannurCount: number;
  regionalCount: number;
  onOpenDeity: (slug: AnyDeityRouteSlug) => void;
}

export function KeralaTraditionsGuide({
  totalDeityPages,
  majorCount,
  kannurCount,
  regionalCount,
  onOpenDeity,
}: KeralaTraditionsGuideProps) {
  const { showMalayalam } = usePilgrimProfile();
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');

  const getCountForId = (id: (typeof KERALA_TRADITION_GUIDES)[number]['id']): string => {
    if (id === 'kshetrams') return `${majorCount} pages`;
    if (id === 'kannur') return `${kannurCount} pages`;
    if (id === 'kavus') return `${regionalCount} regional pages`;
    return 'Part of regional index';
  };

  return (
    <section
      id="traditions-comparison-guide"
      aria-label="Kerala Sacred Traditions Comparison Guide"
      className="space-y-6 pt-8 border-t border-[#E5DDD0] dark:border-[#26324E]"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9B1C1C] dark:text-[#F87171]">
            <BookOpen className="w-3.5 h-3.5 shrink-0" />
            <span>
              {showMalayalam
                ? 'പഠന സഹായി · കേരളത്തിലെ ക്ഷേത്ര പാരമ്പര്യങ്ങൾ'
                : 'Deep-Dive Comparison Guide'}
            </span>
          </p>
          <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] text-balance">
            {showMalayalam
              ? `കേരളത്തിലെ ${totalDeityPages} പുണ്യ സങ്കേതങ്ങളുടെ പാരമ്പര്യ താരതമ്യം`
              : `How Kerala’s ${totalDeityPages} Sacred Portals Compare`}
          </h2>
          <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#ABA397] leading-relaxed">
            {showMalayalam
              ? 'മഹാക്ഷേത്രങ്ങൾ, കണ്ണൂർ ക്ഷേത്രങ്ങൾ, കാവുകളും തെയ്യവും, സൗഹാർദ്ദ സങ്കേതങ്ങൾ എന്നിവയുടെ വാസ്തുശിൽപം, പൂജാവിധികൾ, ഉത്സവകാലം, വസ്ത്രനിയമം എന്നിവ ഒറ്റനോട്ടത്തിൽ.'
              : 'Understand the differences in architecture, ritual style, festival calendars, dress etiquette, and pilgrimage circuits before planning your journey.'}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Switch comparison guide view"
          className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#EFE9DD] dark:bg-[#1A243C] self-start shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'cards'}
            onClick={() => setViewMode('cards')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
              viewMode === 'cards'
                ? 'bg-[#FFFFFF] dark:bg-[#12192B] text-[#1C1917] dark:text-[#F5EDE0] shadow-xs'
                : 'text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB]'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5 shrink-0" />
            Cards
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'table'}
            onClick={() => setViewMode('table')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
              viewMode === 'table'
                ? 'bg-[#FFFFFF] dark:bg-[#12192B] text-[#1C1917] dark:text-[#F5EDE0] shadow-xs'
                : 'text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB]'
            }`}
          >
            <Table2 className="w-3.5 h-3.5 shrink-0" />
            Side-by-Side Table
          </button>
        </div>
      </div>

      {viewMode === 'cards' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
          {KERALA_TRADITION_GUIDES.map((guide) => (
            <article
              key={guide.id}
              className="brass-lamp-card h-full rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/90 dark:bg-[#12192B]/90 p-5 sm:p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3 border-b border-[#E5DDD0] dark:border-[#26324E] pb-3">
                  <div className="space-y-0.5">
                    <p
                      className="text-[11px] font-semibold uppercase tracking-[0.12em]"
                      style={{ color: guide.accent }}
                    >
                      {getCountForId(guide.id)}
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-snug">
                      {showMalayalam ? guide.titleMalayalam : guide.title}
                    </h3>
                    <p className="text-xs text-[#57534E] dark:text-[#ABA397]">{guide.subtitle}</p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
                  <div>
                    <dt className="font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                      Architecture &amp; Setting
                    </dt>
                    <dd className="text-[#57534E] dark:text-[#ABA397] leading-relaxed mt-0.5">
                      {guide.architecture}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                      Worship &amp; Rituals
                    </dt>
                    <dd className="text-[#57534E] dark:text-[#ABA397] leading-relaxed mt-0.5">
                      {guide.worshipStyle}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                      Prime Festival Season
                    </dt>
                    <dd className="text-[#57534E] dark:text-[#ABA397] leading-relaxed mt-0.5">
                      {guide.festivalWindow}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                      Attire &amp; Etiquette
                    </dt>
                    <dd className="text-[#57534E] dark:text-[#ABA397] leading-relaxed mt-0.5">
                      {guide.attireEtiquette}
                    </dd>
                  </div>
                </dl>

                <p className="text-xs text-[#44403C] dark:text-[#D1C6B5] rounded-xl bg-[#F4EFE6]/75 dark:bg-[#162038]/80 px-3.5 py-2.5 leading-relaxed">
                  <strong className="text-[#1C1917] dark:text-[#F5EDE0]">Circuit:</strong>{' '}
                  {guide.idealCircuit}
                </p>
              </div>

              <div className="pt-2 border-t border-[#E5DDD0] dark:border-[#26324E] flex flex-wrap items-center gap-2">
                {guide.representativeSlugs.map((item) => (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => onOpenDeity(item.slug)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] text-[11px] font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C] dark:hover:border-[#FCD34D] transition-colors"
                  >
                    {item.label}
                    <ArrowUpRight className="w-3 h-3 shrink-0 opacity-75" />
                  </button>
                ))}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF]/95 dark:bg-[#12192B]/95">
          <table className="w-full min-w-[780px] text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6] dark:bg-[#162038]">
                <th className="p-3.5 font-serif text-sm font-semibold text-[#1C1917] dark:text-[#F5EDE0] w-48">
                  Dimension
                </th>
                {KERALA_TRADITION_GUIDES.map((g) => (
                  <th
                    key={g.id}
                    className="p-3.5 font-serif text-sm font-semibold leading-snug"
                    style={{ color: g.accent }}
                  >
                    {showMalayalam ? g.titleMalayalam : g.title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5DDD0] dark:divide-[#26324E] text-[#44403C] dark:text-[#D1C6B5]">
              <tr>
                <td className="p-3.5 font-semibold text-[#1C1917] dark:text-[#F5EDE0]">Setting</td>
                {KERALA_TRADITION_GUIDES.map((g) => (
                  <td key={g.id} className="p-3.5 align-top leading-relaxed">
                    {g.architecture}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                  Ritual Style
                </td>
                {KERALA_TRADITION_GUIDES.map((g) => (
                  <td key={g.id} className="p-3.5 align-top leading-relaxed">
                    {g.worshipStyle}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                  Peak Season
                </td>
                {KERALA_TRADITION_GUIDES.map((g) => (
                  <td key={g.id} className="p-3.5 align-top leading-relaxed">
                    {g.festivalWindow}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                  Dress Code
                </td>
                {KERALA_TRADITION_GUIDES.map((g) => (
                  <td key={g.id} className="p-3.5 align-top leading-relaxed">
                    {g.attireEtiquette}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                  Key Offerings
                </td>
                {KERALA_TRADITION_GUIDES.map((g) => (
                  <td key={g.id} className="p-3.5 align-top leading-relaxed">
                    {g.signatureOfferings}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                  Open Portal
                </td>
                {KERALA_TRADITION_GUIDES.map((g) => (
                  <td key={g.id} className="p-3.5 align-top">
                    <button
                      type="button"
                      onClick={() => onOpenDeity(g.representativeSlugs[0].slug)}
                      className="inline-flex items-center gap-1 font-medium text-[#9B1C1C] dark:text-[#FDE68A] hover:underline whitespace-nowrap"
                    >
                      {g.representativeSlugs[0].label}
                      <ArrowUpRight className="w-3 h-3 shrink-0" />
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
