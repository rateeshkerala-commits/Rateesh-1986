import { useMemo, useState } from 'react';
import {
  Ambulance,
  Check,
  Copy,
  ExternalLink,
  PhoneCall,
  Search,
  ShieldAlert,
  Siren,
} from 'lucide-react';
import {
  EMERGENCY_DIRECTORY_CONTACTS,
  filterEmergencyContacts,
  toSafeTelHref,
  UNIVERSAL_EMERGENCY_NUMBERS,
  type EmergencyCategory,
  type EmergencyRegion,
} from '../data/emergencyDirectoryData';
import { usePilgrimProfile } from '../hooks/usePilgrimProfile';

interface EmergencyHelplinesCardProps {
  defaultRegion?: EmergencyRegion;
  compact?: boolean;
}

export function EmergencyHelplinesCard({
  defaultRegion = 'sabarimala',
  compact = false,
}: EmergencyHelplinesCardProps) {
  const { showMalayalam, toggleMalayalam } = usePilgrimProfile();
  const [region, setRegion] = useState<EmergencyRegion>(defaultRegion);
  const [category, setCategory] = useState<'all' | EmergencyCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  const visibleContacts = useMemo(
    () => filterEmergencyContacts(EMERGENCY_DIRECTORY_CONTACTS, region, category, searchQuery),
    [region, category, searchQuery]
  );

  const handleCopy = async (phone: string) => {
    try {
      await navigator.clipboard.writeText(phone);
      setCopiedPhone(phone);
      window.setTimeout(() => setCopiedPhone((cur) => (cur === phone ? null : cur)), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <section
      id="emergency-safety"
      aria-label="Emergency Helplines and Medical Camp Directory"
      className={`scroll-mt-20 ${compact ? 'pt-6' : 'pt-10 sm:pt-12'} space-y-5`}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5DDD0] dark:border-[#26324E] pb-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] font-semibold text-[#9B1C1C] dark:text-[#FCA5A5]">
            <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
            <span>
              {showMalayalam
                ? 'ഓഫ്‌ലൈൻ ലഭ്യമാണ് · 24×7 അടിയന്തര സഹായം'
                : 'Offline Ready · 24×7 Pilgrim Safety Directory'}
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F5EDE0]">
            {showMalayalam
              ? 'അടിയന്തര ഹെൽപ്പ്‌ലൈനുകളും മെഡിക്കൽ ക്യാമ്പുകളും'
              : 'Emergency Helplines & Medical Camps'}
          </h2>
        </div>

        <button
          type="button"
          aria-pressed={showMalayalam}
          onClick={toggleMalayalam}
          className={`self-start sm:self-auto px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
            showMalayalam
              ? 'bg-[#9B1C1C] border-[#9B1C1C] text-[#FBF9F5]'
              : 'bg-[#F4EFE6] dark:bg-[#131B2E] border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C]'
          }`}
        >
          {showMalayalam ? 'മലയാളം ✓' : 'മലയാളം'}
        </button>
      </div>

      {/* Main Card Container */}
      <article className="rounded-2xl border border-[#D6CEBE] dark:border-[#344263] border-t-4 border-t-[#9B1C1C] dark:border-t-[#F87171] bg-[#FFFFFF]/95 dark:bg-[#11192C]/95 p-4 sm:p-6 space-y-5 shadow-[0_12px_32px_-20px_rgba(155,28,28,0.24)]">
        {/* Universal Quick-Dial Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          {UNIVERSAL_EMERGENCY_NUMBERS.map((item) => (
            <a
              key={item.number}
              href={toSafeTelHref(item.number)}
              className="group rounded-xl border border-[#FECACA] dark:border-[#7F2A35] bg-[#FEF2F2] dark:bg-[#2B151A]/80 p-3 flex items-center justify-between gap-2 hover:bg-[#FEE2E2] dark:hover:bg-[#3B1B22] transition-colors"
            >
              <div className="min-w-0">
                <p className="font-serif text-2xl font-bold leading-none text-[#9B1C1C] dark:text-[#FCA5A5] tabular-nums">
                  {item.number}
                </p>
                <p className="text-xs font-semibold text-[#1C1917] dark:text-[#F5EDE0] mt-1 truncate">
                  {showMalayalam ? item.labelMalayalam : item.label}
                </p>
                <p className="text-[10px] text-[#57534E] dark:text-[#ABA397] truncate">
                  {item.detail}
                </p>
              </div>
              <PhoneCall className="w-4 h-4 text-[#9B1C1C] dark:text-[#FCA5A5] shrink-0 transition-transform group-hover:scale-110" />
            </a>
          ))}
        </div>

        {/* Region Tabs + Category Filters + Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <div
              role="tablist"
              aria-label="Select pilgrimage region"
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#EFE9DD] dark:bg-[#131B2E] border border-[#E5DDD0] dark:border-[#26324E]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={region === 'sabarimala'}
                onClick={() => setRegion('sabarimala')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  region === 'sabarimala'
                    ? 'bg-[#14532D] text-[#FBF9F5] shadow-xs'
                    : 'text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB]'
                }`}
              >
                {showMalayalam ? 'ശബരിമല പാത' : 'Sabarimala Route'}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={region === 'north-malabar'}
                onClick={() => setRegion('north-malabar')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  region === 'north-malabar'
                    ? 'bg-[#9B1C1C] text-[#FBF9F5] shadow-xs'
                    : 'text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB]'
                }`}
              >
                {showMalayalam ? 'ഉത്തര മലബാർ' : 'North Malabar'}
              </button>
            </div>

            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F4EFE6] dark:bg-[#131B2E] border border-[#E5DDD0] dark:border-[#26324E] overflow-x-auto max-w-full">
              {(
                [
                  { id: 'all', label: showMalayalam ? 'എല്ലാം' : 'All' },
                  { id: 'medical', label: showMalayalam ? 'മെഡിക്കൽ' : 'Medical' },
                  { id: 'police', label: showMalayalam ? 'പോലീസ്' : 'Police & Fire' },
                  { id: 'support', label: showMalayalam ? 'സഹായം' : 'Transit & TDB' },
                ] as const
              ).map((tab) => {
                const active = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCategory(tab.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#FFFFFF] dark:bg-[#253252] text-[#1C1917] dark:text-[#F5EDE0] shadow-xs'
                        : 'text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative w-full lg:w-64">
            <Search className="w-3.5 h-3.5 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                showMalayalam ? 'ക്യാമ്പ്, ആശുപത്രി, സ്ഥലം...' : 'Search camp, hospital, place…'
              }
              aria-label="Filter emergency helplines"
              className="w-full pl-8 pr-3 py-2 rounded-lg text-xs bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
            />
          </div>
        </div>

        {/* Contact Grid */}
        {visibleContacts.length === 0 ? (
          <p className="text-xs text-[#57534E] dark:text-[#ABA397] text-center py-6 rounded-xl bg-[#F4EFE6]/60 dark:bg-[#151F35]">
            {showMalayalam
              ? 'ഈ തിരയലിൽ നമ്പറുകളൊന്നും ലഭിച്ചില്ല.'
              : 'No matching emergency contacts found. Clear the filter or dial 112 / 108.'}
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {visibleContacts.map((entry) => {
              const isMedical = entry.category === 'medical';
              const isPolice = entry.category === 'police';
              return (
                <div
                  key={entry.id}
                  className="rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FBF9F5] dark:bg-[#0C111E]/75 p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${
                          isMedical
                            ? 'text-[#14532D] dark:text-[#6EE7B7]'
                            : isPolice
                              ? 'text-[#9B1C1C] dark:text-[#FCA5A5]'
                              : 'text-[#1E3A5F] dark:text-[#93C5FD]'
                        }`}
                      >
                        {isMedical ? (
                          <Ambulance className="w-3 h-3 shrink-0" />
                        ) : isPolice ? (
                          <Siren className="w-3 h-3 shrink-0" />
                        ) : (
                          <PhoneCall className="w-3 h-3 shrink-0" />
                        )}
                        {isMedical
                          ? showMalayalam ? 'മെഡിക്കൽ ക്യാമ്പ് / ആശുപത്രി' : 'Medical / Camp'
                          : isPolice
                            ? showMalayalam ? 'പോലീസ് & രക്ഷാപ്രവർത്തനം' : 'Police / Rescue'
                            : showMalayalam ? 'ഹെൽപ്പ്‌ലൈൻ & യാത്ര' : 'Transit & Support'}
                      </span>
                      <a
                        href={entry.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[10px] text-[#57534E] dark:text-[#ABA397] hover:underline underline-offset-2 shrink-0"
                      >
                        {entry.sourceLabel}
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>

                    <h3 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-snug">
                      {showMalayalam ? entry.nameMalayalam : entry.name}
                    </h3>
                    <p className="text-[11px] font-medium text-[#57534E] dark:text-[#ABA397]">
                      {showMalayalam ? entry.locationMalayalam : entry.location}
                    </p>
                    {(entry.note || entry.noteMalayalam) && (
                      <p className="text-xs text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">
                        {showMalayalam && entry.noteMalayalam ? entry.noteMalayalam : entry.note}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E5DDD0] dark:border-[#26324E]">
                    {entry.phones.map((phone) => {
                      const isCopied = copiedPhone === phone;
                      return (
                        <div
                          key={phone}
                          className="inline-flex items-center rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF] dark:bg-[#162038] overflow-hidden"
                        >
                          <a
                            href={toSafeTelHref(phone)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold tabular-nums text-[#1C1917] dark:text-[#F5EDE0] hover:bg-[#F4EFE6] dark:hover:bg-[#1E2A45] transition-colors"
                          >
                            <PhoneCall className="w-3 h-3 text-[#14532D] dark:text-[#6EE7B7] shrink-0" />
                            {phone}
                          </a>
                          <button
                            type="button"
                            onClick={() => void handleCopy(phone)}
                            aria-label={`Copy phone number ${phone}`}
                            title="Copy number"
                            className="px-2 py-1.5 border-l border-[#E5DDD0] dark:border-[#26324E] text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#F5EDE0] hover:bg-[#F4EFE6] dark:hover:bg-[#1E2A45] transition-colors"
                          >
                            {isCopied ? (
                              <Check className="w-3 h-3 text-[#14532D] dark:text-[#6EE7B7]" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Footnote Disclaimer */}
        <p className="text-[11px] text-[#57534E] dark:text-[#ABA397] pt-2 border-t border-[#E5DDD0] dark:border-[#26324E] leading-relaxed">
          {showMalayalam
            ? 'ജീവൻ അപകടത്തിലാകുന്ന അടിയന്തര സാഹചര്യങ്ങളിൽ ഉടൻ 112 അല്ലെങ്കിൽ 108 ഡയൽ ചെയ്യുക. സീസണൽ ക്യാമ്പ് നമ്പറുകൾ യാത്രയ്ക്ക് മുമ്പ് ഔദ്യോഗിക സൈറ്റുകളിൽ ഉറപ്പാക്കുക.'
            : 'In life-threatening emergencies, dial 112 or 108 immediately. Seasonal Sabarimala camp lines operate primarily during Mandala–Makaravilakku and festival windows — confirm active status with Kerala Police or Devaswom authorities.'}
        </p>
      </article>
    </section>
  );
}
