import { useMemo, useState } from 'react';
import { Clock, Info, Shirt } from 'lucide-react';
import { usePilgrimProfile } from '../hooks/usePilgrimProfile';

interface DressCodeEntry {
  id: string;
  temple: string;
  templeMalayalam: string;
  region: 'sabarimala' | 'north-malabar' | 'major';
  men: string;
  menMalayalam: string;
  women: string;
  womenMalayalam: string;
  etiquette: string;
  etiquetteMalayalam: string;
  timingsNote: string;
}

const DRESS_CODE_ENTRIES: ReadonlyArray<DressCodeEntry> = [
  {
    id: 'sabarimala',
    temple: 'Sabarimala (Swamy Ayyappa)',
    templeMalayalam: 'ശബരിമല (സ്വാമി അയ്യപ്പൻ)',
    region: 'sabarimala',
    men: 'Traditional black, blue, or saffron dhoti/mundu with shawl during Vratham; shirt optional on climb.',
    menMalayalam: 'വ്രതകാലത്ത് കറുപ്പ്, നീല അല്ലെങ്കിൽ കാവി മുണ്ട്/വേഷം.',
    women: 'Modest traditional attire within pilgrimage age guidelines established by temple tradition.',
    womenMalayalam: 'ക്ഷേത്ര ആചാരപ്രകാരമുള്ള മാന്യമായ പരമ്പരാഗത വസ്ത്രധാരണം.',
    etiquette: 'Carry Irumudikettu with respect; avoid single-use plastic inside the forest sanctuary.',
    etiquetteMalayalam: 'ഇരുമുടിക്കെട്ട് ഭക്തിയോടെ വഹിക്കുക; വനമേഖലയിൽ പ്ലാസ്റ്റിക് പൂർണ്ണമായി ഒഴിവാക്കുക.',
    timingsNote: 'Harivarasanam ~10:50 PM; verify Virtual-Q slot.',
  },
  {
    id: 'rajarajeshwara',
    temple: 'Taliparamba Rajarajeshwara',
    templeMalayalam: 'തളിപ്പറമ്പ് രാജരാജേശ്വര ക്ഷേത്രം',
    region: 'north-malabar',
    men: 'Traditional mundu/dhoti only (remove shirts & vests before entering inner sanctum).',
    menMalayalam: 'മുണ്ട് മാത്രം; അകത്ത് പ്രവേശിക്കുമ്പോൾ ഷർട്ട് ഒഴിവാക്കണം.',
    women: 'Saree, set-mundu, or modest traditional wear. Women enter only in the evening after Athazha Pooja (~7:45 PM).',
    womenMalayalam: 'സാരി/സെറ്റ് മുണ്ട്. സ്ത്രീകൾക്ക് രാത്രി അത്താഴപൂജയ്ക്ക് ശേഷം (~7:45 PM) മാത്രമാണ് പ്രവേശനം.',
    etiquette: 'Men & women do not prostrate inside the inner sanctum by unique temple tradition.',
    etiquetteMalayalam: 'അകമണ്ഡപത്തിൽ സാഷ്ടാംഗ പ്രണാമം ചെയ്യാത്ത പ്രത്യേക ആചാരമുണ്ട്.',
    timingsNote: 'Men: morning & evening · Women: post-Athazha Pooja.',
  },
  {
    id: 'muchilot-kavu',
    temple: 'Muchilot Kavus & North Malabar Theyyam Shrines',
    templeMalayalam: 'മുച്ചിലോട്ട് കാവുകൾ & ഉത്തര മലബാർ തെയ്യം കാവുകൾ',
    region: 'north-malabar',
    men: 'Clean mundu/dhoti or modest kurta-mundu; upper cloth often removed during formal sanctum offerings.',
    menMalayalam: 'വൃത്തിയുള്ള മുണ്ട് അല്ലെങ്കിൽ പരമ്പരാഗത വസ്ത്രം.',
    women: 'Saree, set-mundu, or salwar/half-saree; modest shoulder coverage appreciated.',
    womenMalayalam: 'സാരി, സെറ്റ് മുണ്ട് അല്ലെങ്കിൽ മാന്യമായ പരമ്പരാഗത വസ്ത്രം.',
    etiquette: 'Step back respectfully during Theyyam processions; ask committee permission before flash photography.',
    etiquetteMalayalam: 'തെയ്യം വരവിനിടയിൽ ബഹുമാനപൂർവ്വം വഴി മാറുക; ഫ്ലാഷ് ഫോട്ടോഗ്രാഫിക്ക് അനുവാദം തേടുക.',
    timingsNote: 'Kaliyattam runs late night through dawn.',
  },
  {
    id: 'parassini',
    temple: 'Parassinikadavu Muthappan',
    templeMalayalam: 'പറശ്ശിനിക്കടവ് മുത്തപ്പൻ',
    region: 'north-malabar',
    men: 'No strict rigid dress barrier, though clean traditional mundu/shirt or modest casuals are preferred.',
    menMalayalam: 'കർശന വസ്ത്രനിയമമില്ല; മാന്യമായ വസ്ത്രധാരണം ഉത്തമം.',
    women: 'Saree, salwar, or modest traditional/casual attire.',
    womenMalayalam: 'സാരി, ചുരിദാർ അല്ലെങ്കിൽ മാന്യമായ വസ്ത്രങ്ങൾ.',
    etiquette: 'Open to devotees of all backgrounds; complimentary tea & boiled beans prasadam served calmly.',
    etiquetteMalayalam: 'എല്ലാ ഭക്തർക്കും പ്രവേശനം; പ്രസാദം ബഹുമാനപൂർവ്വം സ്വീകരിക്കുക.',
    timingsNote: 'Vellattam evening; Thiruvappana early morning.',
  },
  {
    id: 'guruvayur',
    temple: 'Guruvayur & Sree Padmanabhaswamy',
    templeMalayalam: 'ഗുരുവായൂർ & ശ്രീ പത്മനാഭസ്വാമി ക്ഷേത്രം',
    region: 'major',
    men: 'Strict Kerala mundu/veshti only (no trousers, jeans, or shirts inside the main shrine).',
    menMalayalam: 'മുണ്ട് മാത്രം; പാന്റും ഷർട്ടും അകത്ത് അനുവദനീയമല്ല.',
    women: 'Saree, set-mundu, or half-saree (at Padmanabhaswamy, a mundu may be draped over salwar).',
    womenMalayalam: 'സാരി, സെറ്റ് മുണ്ട് അല്ലെങ്കിൽ പാവാടയും ബ്ലൗസും (മുണ്ട് മേൽവസ്ത്രമാക്കാം).',
    etiquette: 'Mobile phones, smartwatches, and cameras must be deposited at official counters outside.',
    etiquetteMalayalam: 'മൊബൈൽ ഫോൺ, സ്മാർട്ട് വാച്ച്, ക്യാമറ എന്നിവ പുറത്ത് സൂക്ഷിക്കണം.',
    timingsNote: 'Strict counter deposit for electronics.',
  },
];

export function TempleDressCodeGuide() {
  const { showMalayalam, toggleMalayalam } = usePilgrimProfile();
  const [filter, setFilter] = useState<'all' | 'sabarimala' | 'north-malabar' | 'major'>('all');

  const visibleEntries = useMemo(() => {
    if (filter === 'all') return DRESS_CODE_ENTRIES;
    return DRESS_CODE_ENTRIES.filter((item) => item.region === filter);
  }, [filter]);

  return (
    <section
      aria-label="Temple Dress Code and Etiquette Quick Guide"
      className="pt-8 space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#E5DDD0] dark:border-[#26324E] pb-3.5">
        <div className="space-y-1">
          <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] font-semibold text-[#1E3A5F] dark:text-[#93C5FD]">
            <Shirt className="w-3.5 h-3.5 shrink-0" />
            {showMalayalam ? 'വസ്ത്രധാരണവും ആചാരങ്ങളും' : 'Before You Enter · Dress Code & Etiquette'}
          </p>
          <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
            {showMalayalam
              ? 'പ്രധാന ക്ഷേത്രങ്ങളിലെ വസ്ത്രനിയമങ്ങൾ'
              : 'Temple Dress Codes & Quick Etiquette'}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#EFE9DD] dark:bg-[#131B2E] border border-[#E5DDD0] dark:border-[#26324E] overflow-x-auto max-w-full">
            {(
              [
                { id: 'all', label: showMalayalam ? 'എല്ലാം' : 'All' },
                { id: 'sabarimala', label: showMalayalam ? 'ശബരിമല' : 'Sabarimala' },
                { id: 'north-malabar', label: showMalayalam ? 'മലബാർ' : 'North Malabar' },
                { id: 'major', label: showMalayalam ? 'പ്രധാന ക്ഷേത്രങ്ങൾ' : 'Major' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap transition-colors ${
                  filter === tab.id
                    ? 'bg-[#FFFFFF] dark:bg-[#253252] text-[#1C1917] dark:text-[#F5EDE0] shadow-xs'
                    : 'text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            aria-pressed={showMalayalam}
            onClick={toggleMalayalam}
            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition-colors ${
              showMalayalam
                ? 'bg-[#9B1C1C] border-[#9B1C1C] text-[#FBF9F5]'
                : 'bg-[#F4EFE6] dark:bg-[#131B2E] border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0]'
            }`}
          >
            {showMalayalam ? 'മലയാളം ✓' : 'മലയാളം'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {visibleEntries.map((entry) => (
          <article
            key={entry.id}
            className="rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/90 dark:bg-[#11192C]/90 p-4 space-y-2.5 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <h4 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-snug">
                {showMalayalam ? entry.templeMalayalam : entry.temple}
              </h4>
              <div className="space-y-1.5 text-xs text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">
                <p>
                  <strong className="text-[#1C1917] dark:text-[#F5EDE0]">
                    {showMalayalam ? 'പുരുഷന്മാർ: ' : 'Men: '}
                  </strong>
                  {showMalayalam ? entry.menMalayalam : entry.men}
                </p>
                <p>
                  <strong className="text-[#1C1917] dark:text-[#F5EDE0]">
                    {showMalayalam ? 'സ്ത്രീകൾ: ' : 'Women: '}
                  </strong>
                  {showMalayalam ? entry.womenMalayalam : entry.women}
                </p>
                <p className="inline-flex items-start gap-1.5 text-[11px] text-[#57534E] dark:text-[#ABA397] pt-1">
                  <Info className="w-3.5 h-3.5 mt-0.5 text-[#B45309] dark:text-[#FCD34D] shrink-0" />
                  <span>{showMalayalam ? entry.etiquetteMalayalam : entry.etiquette}</span>
                </p>
              </div>
            </div>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#1E3A5F] dark:text-[#93C5FD] pt-2 border-t border-[#E5DDD0] dark:border-[#26324E]">
              <Clock className="w-3 h-3 shrink-0" />
              {entry.timingsNote}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
