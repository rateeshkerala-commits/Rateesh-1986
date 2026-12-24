import { useMemo, useState } from 'react';
import { BookOpen, ExternalLink, FileText, Globe, Mail, MapPin, Phone, Search } from 'lucide-react';
import {
  CENTRAL_FOUNDATION_CONTACT,
  DIRECTORY_SOURCES,
  KAVU_DISTRICTS,
  MUCHILOT_KAVUS_DIRECTORY,
  REFERENCE_CATEGORIES,
  SCHOLARLY_WORKS_AND_REFERENCES,
  type KavuDistrict,
  type MuchilotKavuEntry,
  type ReferenceCategory,
} from '../data/muchilotKavusDirectory';
import { NorthMalabarKavusMap } from './NorthMalabarKavusMap';

function toTelHref(phone: string): string {
  return `tel:${phone.replace(/[^+\d]/g, '')}`;
}

function hasDirectContact(entry: MuchilotKavuEntry): boolean {
  return (
    entry.contactStatus === 'official' ||
    Boolean(entry.phones?.length) ||
    Boolean(entry.contactPersons?.length) ||
    Boolean(entry.email) ||
    Boolean(entry.website)
  );
}

interface MuchilotKavusDirectoryProps {
  compactHeading?: boolean;
  showRegionalMap?: boolean;
}

export function MuchilotKavusDirectory({
  compactHeading = false,
  showRegionalMap = false,
}: MuchilotKavusDirectoryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [districtFilter, setDistrictFilter] = useState<'All' | KavuDistrict>('All');
  const [contactsOnly, setContactsOnly] = useState(false);
  const [refCategory, setRefCategory] = useState<'All' | ReferenceCategory>('All');
  const [mapFocus, setMapFocus] = useState<{
    query: string;
    district: KavuDistrict;
    nonce: number;
  } | null>(null);

  const handleLocateKavuOnMap = (kavu: MuchilotKavuEntry) => {
    setMapFocus((prev) => ({
      query: `${kavu.name} ${kavu.locality} ${kavu.district} Kerala`,
      district: kavu.district,
      nonce: (prev?.nonce ?? 0) + 1,
    }));
    const el = document.getElementById('sec-north-malabar-map');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const districtCounts = useMemo(() => {
    const counts: Record<'All' | KavuDistrict, number> = {
      All: MUCHILOT_KAVUS_DIRECTORY.length,
      Kannur: 0,
      Kasaragod: 0,
      Kozhikode: 0,
    };
    for (const item of MUCHILOT_KAVUS_DIRECTORY) {
      counts[item.district] += 1;
    }
    return counts;
  }, []);

  const verifiedContactCount = useMemo(
    () => MUCHILOT_KAVUS_DIRECTORY.filter(hasDirectContact).length,
    [],
  );

  const filteredKavus = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MUCHILOT_KAVUS_DIRECTORY.filter((k) => {
      if (districtFilter !== 'All' && k.district !== districtFilter) return false;
      if (contactsOnly && !hasDirectContact(k)) return false;
      if (!q) return true;
      const peopleText = (k.contactPersons ?? [])
        .map((p) => `${p.name} ${p.phone}`)
        .join(' ')
        .toLowerCase();
      return (
        k.name.toLowerCase().includes(q) ||
        k.locality.toLowerCase().includes(q) ||
        k.district.toLowerCase().includes(q) ||
        (k.pinCode ?? '').includes(q) ||
        (k.role ?? '').toLowerCase().includes(q) ||
        (k.note ?? '').toLowerCase().includes(q) ||
        (k.phones ?? []).join(' ').toLowerCase().includes(q) ||
        (k.email ?? '').toLowerCase().includes(q) ||
        peopleText.includes(q)
      );
    });
  }, [searchQuery, districtFilter, contactsOnly]);

  const filteredReferences = useMemo(() => {
    if (refCategory === 'All') return SCHOLARLY_WORKS_AND_REFERENCES;
    return SCHOLARLY_WORKS_AND_REFERENCES.filter((w) => w.category === refCategory);
  }, [refCategory]);

  const hasFilters =
    searchQuery.trim().length > 0 || districtFilter !== 'All' || contactsOnly;

  return (
    <section className="space-y-6" aria-labelledby="muchilot-kavus-directory-heading">
      {/* Header */}
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.16em] text-[#9B1C1C] dark:text-[#F87171] font-semibold">
          North Malabar Sacred Grove Register · {MUCHILOT_KAVUS_DIRECTORY.length} Named Shrines
        </p>
        {compactHeading ? (
          <h2
            id="muchilot-kavus-directory-heading"
            className="font-serif text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]"
          >
            Muchilot Bhagavathi Kavus Directory &amp; Contacts
          </h2>
        ) : (
          <h3
            id="muchilot-kavus-directory-heading"
            className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]"
          >
            Muchilot Bhagavathi Kavus Directory &amp; Contacts
          </h3>
        )}
        <p className="text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed max-w-3xl">
          Tradition counts 108 to 114 Muchilot Kavus from Kasaragod across Kannur to Vadakara in
          Kozhikode, with full ancestral rolls preserved in palm-leaf <em>Pattola</em> records and
          local committees. Below are {MUCHILOT_KAVUS_DIRECTORY.length} documented shrines with
          verified locations and publicly published contact details; rural Kavus without a
          published telephone line are clearly noted for local committee confirmation.
        </p>
      </div>

      {/* Central Umbrella Portal Contact Banner */}
      <div className="rounded-xl border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-semibold text-[#92400E] dark:text-[#FCD34D] uppercase tracking-wider">
            Central Coordination Directory
          </p>
          <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
            {CENTRAL_FOUNDATION_CONTACT.name}
          </h4>
          <p className="text-xs sm:text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">
            {CENTRAL_FOUNDATION_CONTACT.note}
          </p>
          <p className="text-xs text-[#57534E] dark:text-[#ABA397] inline-flex items-center gap-1.5 pt-0.5">
            <MapPin className="w-3.5 h-3.5 text-[#9B1C1C] dark:text-[#F87171] shrink-0" />
            <span>{CENTRAL_FOUNDATION_CONTACT.location}</span>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col gap-2 shrink-0 text-xs sm:text-sm">
          <a
            href={toTelHref(CENTRAL_FOUNDATION_CONTACT.phone)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#FFFFFF] dark:bg-[#12192B] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 transition-colors font-medium tabular-nums whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 text-[#9B1C1C] dark:text-[#F87171] shrink-0" />
            {CENTRAL_FOUNDATION_CONTACT.phone}
          </a>
          <a
            href={`mailto:${CENTRAL_FOUNDATION_CONTACT.email}`}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#FFFFFF] dark:bg-[#12192B] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 transition-colors whitespace-nowrap"
          >
            <Mail className="w-3.5 h-3.5 text-[#9B1C1C] dark:text-[#F87171] shrink-0" />
            {CENTRAL_FOUNDATION_CONTACT.email}
          </a>
          <a
            href={CENTRAL_FOUNDATION_CONTACT.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#9B1C1C] text-[#FBF9F5] hover:bg-[#7F1D1D] transition-colors font-medium whitespace-nowrap"
          >
            <Globe className="w-3.5 h-3.5 shrink-0" />
            sreemuchilotbhagavathi.org
            <ExternalLink className="w-3 h-3 shrink-0" />
          </a>
        </div>
      </div>

      {/* Interactive North Malabar Regional Map (enabled inside Directory view) */}
      {showRegionalMap && (
        <NorthMalabarKavusMap
          externalFocusQuery={mapFocus?.query ?? null}
          externalFocusNonce={mapFocus?.nonce ?? 0}
          externalDistrict={mapFocus?.district}
        />
      )}

      {/* Search & District Filters */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-xl">
            <Search className="w-4 h-4 text-[#57534E] dark:text-[#ABA397] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Kavu name, town, district, PIN code, or phone..."
              aria-label="Search Muchilot Bhagavathi Kavus"
              className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm bg-[#FFFFFF] dark:bg-[#12192B] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-3 text-xs text-[#57534E] dark:text-[#ABA397] tabular-nums">
            <span>
              Showing {filteredKavus.length} of {MUCHILOT_KAVUS_DIRECTORY.length} Kavus
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setDistrictFilter('All');
                  setContactsOnly(false);
                }}
                className="text-[#9B1C1C] dark:text-[#F87171] font-medium hover:underline whitespace-nowrap shrink-0"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {KAVU_DISTRICTS.map((dist) => {
            const active = districtFilter === dist;
            return (
              <button
                key={dist}
                type="button"
                onClick={() => setDistrictFilter(dist)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                  active
                    ? 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] shadow-xs'
                    : 'bg-[#F4EFE6] dark:bg-[#131B2E] border border-[#D6CEBE] dark:border-[#344263] text-[#44403C] dark:text-[#D1C6B5] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70'
                }`}
              >
                {dist === 'All' ? `All Districts (${districtCounts.All})` : `${dist} (${districtCounts[dist]})`}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setContactsOnly((prev) => !prev)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums ${
              contactsOnly
                ? 'bg-[#9B1C1C] text-[#FBF9F5] shadow-xs'
                : 'bg-[#FFFFFF] dark:bg-[#12192B] border border-[#D6CEBE] dark:border-[#344263] text-[#9B1C1C] dark:text-[#F87171] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70'
            }`}
          >
            Published Contact Only ({verifiedContactCount})
          </button>
        </div>
      </div>

      {/* Directory Table */}
      {filteredKavus.length === 0 ? (
        <div className="p-8 rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/50 dark:bg-[#131B2E]/50 text-center space-y-3">
          <p className="font-serif text-xl text-[#1C1917] dark:text-[#F5EDE0]">No matching Muchilot Kavu found</p>
          <p className="text-sm text-[#57534E] dark:text-[#ABA397]">
            Try searching by a nearby town (Payyanur, Taliparamba, Nileshwaram, Vadakara) or reset
            your filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setDistrictFilter('All');
              setContactsOnly(false);
            }}
            className="px-4 py-2 rounded-lg border border-[#1C1917] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-[#E5DDD0] dark:border-[#26324E]">
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr className="bg-[#F4EFE6] dark:bg-[#131B2E] border-b border-[#E5DDD0] dark:border-[#26324E]">
                <th className="py-3 px-4 text-xs uppercase tracking-wider font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                  Kavu / Shrine
                </th>
                <th className="py-3 px-4 text-xs uppercase tracking-wider font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                  Location &amp; District
                </th>
                <th className="py-3 px-4 text-xs uppercase tracking-wider font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                  Verified Contact Information
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5DDD0] dark:divide-[#26324E] bg-[#FFFFFF]/85 dark:bg-[#12192B]/85 align-top">
              {filteredKavus.map((kavu) => (
                <tr key={kavu.id} className="hover:bg-[#F4EFE6]/45 dark:hover:bg-[#1A243C]/45 transition-colors">
                  <td className="py-3.5 px-4 max-w-sm">
                    <p className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-snug">
                      {kavu.name}
                    </p>
                    {kavu.role && (
                      <p className="text-xs font-medium text-[#9B1C1C] dark:text-[#F87171] mt-0.5">{kavu.role}</p>
                    )}
                    {kavu.note && (
                      <p className="text-xs text-[#57534E] dark:text-[#ABA397] leading-relaxed mt-1">{kavu.note}</p>
                    )}
                  </td>

                  <td className="py-3.5 px-4 text-xs sm:text-sm text-[#44403C] dark:text-[#D1C6B5] space-y-1.5">
                    <div>
                      <p className="font-medium text-[#1C1917] dark:text-[#F5EDE0]">{kavu.locality}</p>
                      <p className="text-xs text-[#57534E] dark:text-[#ABA397] mt-0.5 tabular-nums">
                        {kavu.district} District, Kerala
                        {kavu.pinCode ? ` · ${kavu.pinCode}` : ''}
                      </p>
                    </div>
                    {showRegionalMap && (
                      <button
                        type="button"
                        onClick={() => handleLocateKavuOnMap(kavu)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6] dark:bg-[#131B2E] text-[11px] font-medium text-[#9B1C1C] dark:text-[#F87171] hover:bg-[#EAE2D3] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 transition-colors"
                      >
                        <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>Locate on Map</span>
                      </button>
                    )}
                  </td>

                  <td className="py-3.5 px-4 text-xs space-y-1.5 min-w-[260px]">
                    {kavu.phones && kavu.phones.length > 0 && (
                      <div className="flex flex-wrap gap-x-3 gap-y-1">
                        {kavu.phones.map((phone) => (
                          <a
                            key={phone}
                            href={toTelHref(phone)}
                            className="inline-flex items-center gap-1 text-[#1C1917] dark:text-[#F5EDE0] font-medium hover:text-[#9B1C1C] dark:hover:text-[#FCA5A5] tabular-nums whitespace-nowrap"
                          >
                            <Phone className="w-3 h-3 text-[#9B1C1C] dark:text-[#F87171] shrink-0" />
                            {phone}
                          </a>
                        ))}
                      </div>
                    )}

                    {kavu.contactPersons && kavu.contactPersons.length > 0 && (
                      <ul className="space-y-1">
                        {kavu.contactPersons.map((person) => (
                          <li key={person.phone} className="text-[#44403C] dark:text-[#D1C6B5]">
                            <span className="font-medium text-[#1C1917] dark:text-[#F5EDE0]">{person.name}:</span>{' '}
                            <a
                              href={toTelHref(person.phone)}
                              className="hover:text-[#9B1C1C] dark:hover:text-[#FCA5A5] tabular-nums whitespace-nowrap"
                            >
                              {person.phone}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}

                    {kavu.email && (
                      <div>
                        <a
                          href={`mailto:${kavu.email}`}
                          className="inline-flex items-center gap-1 text-[#44403C] dark:text-[#D1C6B5] hover:text-[#9B1C1C] dark:hover:text-[#FCA5A5] break-all"
                        >
                          <Mail className="w-3 h-3 text-[#9B1C1C] dark:text-[#F87171] shrink-0" />
                          {kavu.email}
                        </a>
                      </div>
                    )}

                    {kavu.website && (
                      <div>
                        <a
                          href={kavu.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#9B1C1C] dark:text-[#F87171] font-medium hover:underline"
                        >
                          <Globe className="w-3 h-3 shrink-0" />
                          {kavu.website.replace(/^https?:\/\/(www\.)?/, '')}
                          <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                        </a>
                      </div>
                    )}

                    {kavu.contactNote && (
                      <p
                        className={`text-[11px] leading-snug ${
                          kavu.contactStatus === 'regional-guide'
                            ? 'text-[#92400E] dark:text-[#FCD34D]'
                            : 'text-[#57534E] dark:text-[#ABA397]'
                        }`}
                      >
                        {kavu.contactNote}
                      </p>
                    )}

                    {kavu.contactStatus === 'committee-unlisted' && (
                      <p className="text-xs text-[#57534E] dark:text-[#ABA397] leading-snug">
                        Local committee contact — check{' '}
                        <a
                          href={CENTRAL_FOUNDATION_CONTACT.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#9B1C1C] dark:text-[#F87171] hover:underline"
                        >
                          Sree Muchilottu Bhagavathi Foundation
                        </a>
                      </p>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Sources of Information */}
      <div className="pt-8 border-t border-[#E5DDD0] dark:border-[#26324E] space-y-5">
        <div className="space-y-1.5">
          <p className="text-xs uppercase tracking-[0.16em] text-[#9B1C1C] dark:text-[#F87171] font-semibold inline-flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5" />
            Provenance &amp; Verification
          </p>
          <h4 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
            Sources of This Directory
          </h4>
          <p className="text-sm text-[#57534E] dark:text-[#ABA397] max-w-3xl leading-relaxed">
            Shrine names, localities, and publicly published contact details above are compiled from
            official temple portals, Kerala Tourism listings, and established North Malabar Theyyam
            heritage registers. No telephone numbers or email addresses have been guessed; shrines
            without an online public office line remain marked for local committee confirmation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {DIRECTORY_SOURCES.map((src) => (
            <div
              key={src.id}
              className="p-4 rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/80 dark:bg-[#12192B]/80 flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <p className="text-[11px] uppercase tracking-wider font-semibold text-[#92400E] dark:text-[#FCD34D]">
                  {src.category}
                </p>
                <p className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-snug">
                  {src.title}
                </p>
                <p className="text-xs text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">{src.whatItProvides}</p>
              </div>
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9B1C1C] dark:text-[#F87171] hover:underline self-start"
              >
                {src.url.replace(/^https?:\/\/(www\.)?/, '')}
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Important Works, Books & Scholarly References */}
      <div className="pt-8 border-t border-[#E5DDD0] dark:border-[#26324E] space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <p className="text-xs uppercase tracking-[0.16em] text-[#9B1C1C] dark:text-[#F87171] font-semibold inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              Selected Bibliography
            </p>
            <h4 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
              Important Works, Books &amp; References
            </h4>
            <p className="text-sm text-[#57534E] dark:text-[#ABA397] leading-relaxed">
              Published monographs, Thottam Pattu collections, encyclopedias, and peer-reviewed
              studies on Muchilot Bhagavathi, Theyyam, and the sacred groves (Kavus) of North
              Malabar. Traditional palm-leaf <em>Pattola</em> manuscripts and commemorative{' '}
              <em>Perumkaliyattam</em> souvenir volumes are also preserved locally by major Kavus
              such as Karivellur, Thrikkarippur, and Ramanthali.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 shrink-0">
            {REFERENCE_CATEGORIES.map((cat) => {
              const active = refCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setRefCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] shadow-xs'
                      : 'bg-[#F4EFE6] dark:bg-[#131B2E] border border-[#D6CEBE] dark:border-[#344263] text-[#44403C] dark:text-[#D1C6B5] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="divide-y divide-[#E5DDD0] dark:divide-[#26324E] border-y border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/70 dark:bg-[#12192B]/70 rounded-xl overflow-hidden">
          {filteredReferences.map((work) => (
            <article key={work.id} className="p-4 sm:p-5 space-y-1.5 hover:bg-[#F4EFE6]/35 dark:hover:bg-[#1A243C]/35 transition-colors">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#57534E] dark:text-[#ABA397]">
                <span className="font-medium text-[#9B1C1C] dark:text-[#F87171]">{work.category}</span>
                <span aria-hidden="true">·</span>
                <span>{work.language}</span>
                {work.year && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{work.year}</span>
                  </>
                )}
                {work.isbn && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">ISBN {work.isbn}</span>
                  </>
                )}
              </div>

              <h5 className="font-serif text-lg sm:text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-snug">
                {work.title}
                {work.malayalamTitle && (
                  <span className="font-sans text-sm font-normal text-[#57534E] dark:text-[#ABA397] ml-2">
                    ({work.malayalamTitle})
                  </span>
                )}
              </h5>

              <p className="text-xs font-medium text-[#44403C] dark:text-[#D1C6B5]">
                {work.author} — <span className="font-normal text-[#57534E] dark:text-[#ABA397]">{work.publisherOrJournal}</span>
              </p>

              <p className="text-xs sm:text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed max-w-4xl">
                {work.summary}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
