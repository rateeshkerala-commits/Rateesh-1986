import { useMemo, useState } from 'react';
import { Check, MapPin, Plus, Search, Users, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { STARTER_MANDALAMS } from '../data/muchilotGuideData';
import {
  BLUEPRINT_LIMITS,
  SANGAM_REGIONS,
  type SangamRegion,
} from '../lib/firebase';
import { MuchilotKavusDirectory } from './MuchilotKavusDirectory';

export interface MandalamRecord {
  id: string;
  authorId: string;
  name: string;
  city: string;
  region: SangamRegion;
  guruswamiName: string;
  schedule: string;
  sevaFocus: string;
  memberCount: number;
  isReference: boolean;
}

interface DirectoryViewProps {
  userUid: string | null;
  onSignIn: () => Promise<void>;
  customMandalams: MandalamRecord[];
  joinedMandalamIds: Set<string>;
  onJoinMandalam: (mandalam: MandalamRecord) => Promise<void>;
  onCreateMandalam: (payload: {
    name: string;
    city: string;
    region: SangamRegion;
    guruswamiName: string;
    schedule: string;
    sevaFocus: string;
  }) => Promise<void>;
}

export function DirectoryView({
  userUid,
  onSignIn,
  customMandalams,
  joinedMandalamIds,
  onJoinMandalam,
  onCreateMandalam,
}: DirectoryViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState<'All' | SangamRegion>('All');
  const [showSubmitForm, setShowSubmitForm] = useState(false);

  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [region, setRegion] = useState<SangamRegion>('Kerala');
  const [guruswamiName, setGuruswamiName] = useState('');
  const [schedule, setSchedule] = useState('');
  const [sevaFocus, setSevaFocus] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [joiningId, setJoiningId] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const allMandalams: MandalamRecord[] = useMemo(() => {
    const starter: MandalamRecord[] = STARTER_MANDALAMS.map((m) => ({
      ...m,
      authorId: 'reference',
    }));
    return [...customMandalams, ...starter];
  }, [customMandalams]);

  const filteredMandalams = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allMandalams.filter((m) => {
      if (regionFilter !== 'All' && m.region !== regionFilter) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.city.toLowerCase().includes(q) ||
        m.guruswamiName.toLowerCase().includes(q) ||
        m.sevaFocus.toLowerCase().includes(q)
      );
    });
  }, [allMandalams, regionFilter, searchQuery]);

  const handleJoin = async (chapter: MandalamRecord) => {
    setNotice(null);
    if (!userUid) {
      setNotice({
        type: 'err',
        text: 'Please sign in with Google to join a local mandalam chapter.',
      });
      return;
    }
    setJoiningId(chapter.id);
    try {
      await onJoinMandalam(chapter);
      setNotice({
        type: 'ok',
        text: `Amme Bhagavathi Saranam. You have joined ${chapter.name}.`,
      });
    } catch (err) {
      setNotice({
        type: 'err',
        text: err instanceof Error ? err.message : 'Unable to join chapter right now.',
      });
    } finally {
      setJoiningId(null);
    }
  };

  const handleSubmitMandalam = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    if (!userUid) {
      setNotice({
        type: 'err',
        text: 'Please sign in with Google before submitting a new mandalam.',
      });
      return;
    }

    const cleanName = name.trim();
    const cleanCity = city.trim();
    const cleanGuru = guruswamiName.trim();
    const cleanSched = schedule.trim();
    const cleanSeva = sevaFocus.trim();

    if (cleanName.length < 3 || cleanName.length > BLUEPRINT_LIMITS.MANDALAM_NAME_MAX) {
      setNotice({ type: 'err', text: 'Chapter name must be 3–120 characters.' });
      return;
    }
    if (cleanCity.length < 2 || cleanCity.length > BLUEPRINT_LIMITS.CITY_MAX) {
      setNotice({ type: 'err', text: 'City must be 2–80 characters.' });
      return;
    }
    if (cleanGuru.length < 2 || cleanGuru.length > BLUEPRINT_LIMITS.GURUSWAMI_MAX) {
      setNotice({ type: 'err', text: 'Kavu elder or coordinator name must be 2–80 characters.' });
      return;
    }
    if (cleanSched.length < 4 || cleanSched.length > BLUEPRINT_LIMITS.SCHEDULE_MAX) {
      setNotice({ type: 'err', text: 'Schedule must be 4–200 characters.' });
      return;
    }
    if (cleanSeva.length < 4 || cleanSeva.length > BLUEPRINT_LIMITS.SEVA_FOCUS_MAX) {
      setNotice({ type: 'err', text: 'Seva focus must be 4–240 characters.' });
      return;
    }

    setSubmitting(true);
    try {
      await onCreateMandalam({
        name: cleanName,
        city: cleanCity,
        region,
        guruswamiName: cleanGuru,
        schedule: cleanSched,
        sevaFocus: cleanSeva,
      });
      setName('');
      setCity('');
      setGuruswamiName('');
      setSchedule('');
      setSevaFocus('');
      setShowSubmitForm(false);
      setNotice({
        type: 'ok',
        text: 'Your Kavu fellowship has been added to the Regional Sangam Directory.',
      });
    } catch (err) {
      setNotice({
        type: 'err',
        text: err instanceof Error ? err.message : 'Unable to submit mandalam.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const hasFilters = searchQuery.trim().length > 0 || regionFilter !== 'All';

  return (
    <div className="pt-4 lg:pt-6 space-y-8 sm:space-y-10">
      {/* Header */}
      <header className="pb-8 border-b border-[#E5DDD0] dark:border-[#26324E] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-3">
            Regional Kavu &amp; Fellowship Directory
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] text-balance mb-3">
            Find Your Local Muchilot Kavu &amp; Fellowship
          </h1>
          <p className="text-base text-[#44403C] dark:text-[#D1C6B5] leading-relaxed max-w-2xl">
            Search by town, Kavu name, or elder/coordinator across Kannur, Kasaragod, metro
            cities, and the global diaspora—or submit your own local fellowship listing.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowSubmitForm((prev) => !prev)}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] text-sm font-medium hover:bg-[#332E2A] dark:hover:bg-[#304067] transition-colors self-start whitespace-nowrap shrink-0 shadow-xs"
        >
          {showSubmitForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {showSubmitForm ? 'Close Submission Form' : 'List a Kavu / Fellowship'}
        </button>
      </header>

      {/* Notice Banner */}
      {notice && (
        <div
          className={`p-4 rounded-xl text-sm border flex items-center justify-between gap-4 ${
            notice.type === 'ok'
              ? 'bg-[#ECFDF5] dark:bg-[#0B2A20] border-[#A7F3D0] dark:border-[#1E604A] text-[#065F46] dark:text-[#6EE7B7]'
              : 'bg-[#FEF2F2] dark:bg-[#2F1419] border-[#FECACA] dark:border-[#7F2A35] text-[#991B1B] dark:text-[#FCA5A5]'
          }`}
        >
          <span>{notice.text}</span>
          {!userUid && notice.type === 'err' && (
            <button
              type="button"
              onClick={onSignIn}
              className="px-4 py-1.5 rounded-lg bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] text-xs font-medium whitespace-nowrap shrink-0"
            >
              Sign In
            </button>
          )}
        </div>
      )}

      {/* Submit New Mandalam Form */}
      <AnimatePresence>
        {showSubmitForm && (
          <motion.section
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 p-6 sm:p-8 shadow-xs"
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                  Submit a Muchilot Kavu or Devotee Fellowship
                </h2>
                <p className="text-sm text-[#57534E] dark:text-[#ABA397] mt-1">
                  List your local Kavu committee or diaspora circle so families nearby can connect
                  for Deeparadhana, Thottam study, Kaliyattam travel, and Annadanam.
                </p>
              </div>
              {!userUid && (
                <button
                  type="button"
                  onClick={onSignIn}
                  className="px-4 py-2 rounded-lg bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] text-xs font-medium whitespace-nowrap shrink-0"
                >
                  Sign In First
                </button>
              )}
            </div>

            <form onSubmit={handleSubmitMandalam} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1.5">
                    Kavu / Fellowship Name
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={BLUEPRINT_LIMITS.MANDALAM_NAME_MAX}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Payyanur Muchilot Kavu Seva Sangam"
                    className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1.5">
                    City / Town
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={BLUEPRINT_LIMITS.CITY_MAX}
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Kannur / Bengaluru / Dubai"
                    className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1.5">
                    Region
                  </label>
                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value as SangamRegion)}
                    className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                  >
                    {SANGAM_REGIONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1.5">
                    Lead Elder / Karnavar / Coordinator
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={BLUEPRINT_LIMITS.GURUSWAMI_MAX}
                    value={guruswamiName}
                    onChange={(e) => setGuruswamiName(e.target.value)}
                    placeholder="e.g. Karnavar Govindan Nair"
                    className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1.5">
                    Deeparadhana &amp; Gathering Schedule
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={BLUEPRINT_LIMITS.SCHEDULE_MAX}
                    value={schedule}
                    onChange={(e) => setSchedule(e.target.value)}
                    placeholder="e.g. Fridays 6:30 PM · Kaliyattam Season"
                    className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-1.5">
                  Primary Seva &amp; Heritage Focus
                </label>
                <input
                  type="text"
                  required
                  maxLength={BLUEPRINT_LIMITS.SEVA_FOCUS_MAX}
                  value={sevaFocus}
                  onChange={(e) => setSevaFocus(e.target.value)}
                  placeholder="e.g. Annadanam kitchens, sacred grove care & supporting Theyyam artists"
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 rounded-lg bg-[#9B1C1C] text-[#FBF9F5] text-sm font-medium hover:bg-[#7F1D1D] disabled:opacity-60 transition-colors"
                >
                  {submitting ? 'Submitting Listing...' : 'Publish Kavu Listing'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowSubmitForm(false)}
                  className="px-4 py-2.5 text-sm text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB]"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Search and Region Filter Bar */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-xl">
            <Search className="w-4 h-4 text-[#57534E] dark:text-[#ABA397] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by town, Kavu name, elder, or seva focus..."
              aria-label="Search regional kavus and fellowships"
              className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm bg-[#FFFFFF] dark:bg-[#12192B] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-3 text-xs text-[#57534E] dark:text-[#ABA397] tabular-nums">
            <span>
              Showing {filteredMandalams.length} of {allMandalams.length} fellowships
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setRegionFilter('All');
                }}
                className="text-[#9B1C1C] dark:text-[#F87171] font-medium hover:underline"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['All', ...SANGAM_REGIONS] as const).map((r) => {
            const active = regionFilter === r;
            return (
              <button
                key={r}
                type="button"
                onClick={() => setRegionFilter(r)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] shadow-xs'
                    : 'bg-[#F4EFE6] dark:bg-[#131B2E] border border-[#D6CEBE] dark:border-[#344263] text-[#44403C] dark:text-[#D1C6B5] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70'
                }`}
              >
                {r === 'All' ? 'All Regions' : r}
              </button>
            );
          })}
        </div>
      </div>

      {/* Directory Grid */}
      {filteredMandalams.length === 0 ? (
        <div className="p-10 rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/50 dark:bg-[#131B2E]/50 text-center">
          <p className="font-serif text-2xl text-[#1C1917] dark:text-[#F5EDE0] mb-2">
            No matching Kavu fellowship found
          </p>
          <p className="text-sm text-[#57534E] dark:text-[#ABA397] mb-4">
            Try clearing your search filter or submit a new listing for your town.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setRegionFilter('All');
            }}
            className="px-4 py-2 rounded-lg border border-[#1C1917] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredMandalams.map((chapter) => {
            const isJoined =
              joinedMandalamIds.has(chapter.id) ||
              (userUid !== null && chapter.authorId === userUid);
            return (
              <article
                key={chapter.id}
                className="p-6 rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/80 dark:bg-[#12192B]/80 hover:bg-[#FFFFFF] dark:hover:bg-[#182138] hover:border-[#C7B89E] dark:hover:border-[#53648D] hover:shadow-[0_10px_28px_-14px_rgba(28,25,23,0.14)] transition-all duration-200 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] dark:text-[#ABA397] mb-2">
                    <span className="font-medium text-[#9B1C1C] dark:text-[#F87171]">{chapter.region}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {chapter.isReference ? 'Heritage Listing' : 'Community Listing'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Users className="w-3.5 h-3.5" />
                      {chapter.memberCount} Devotees
                    </span>
                  </div>

                  <h2 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] mb-1">
                    {chapter.name}
                  </h2>
                  <p className="text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mb-3">
                    {chapter.guruswamiName}
                  </p>

                  <dl className="space-y-2 text-sm text-[#44403C] dark:text-[#D1C6B5] border-t border-[#E5DDD0] dark:border-[#26324E] pt-3">
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[#57534E] dark:text-[#ABA397] font-semibold">
                        Schedule
                      </dt>
                      <dd>{chapter.schedule}</dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[#57534E] dark:text-[#ABA397] font-semibold">
                        Seva Focus
                      </dt>
                      <dd className="leading-relaxed">{chapter.sevaFocus}</dd>
                    </div>
                  </dl>
                </div>

                <div className="pt-4 border-t border-[#E5DDD0] dark:border-[#26324E] flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#57534E] dark:text-[#ABA397]">
                    <MapPin className="w-3.5 h-3.5 text-[#9B1C1C] dark:text-[#F87171] shrink-0" />
                    {chapter.city}
                  </span>

                  {isJoined ? (
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#ECFDF5] dark:bg-[#0B2A20] border border-[#A7F3D0] dark:border-[#1E604A] text-[#065F46] dark:text-[#6EE7B7] whitespace-nowrap shrink-0">
                      <Check className="w-3.5 h-3.5" />
                      Joined Chapter
                    </span>
                  ) : (
                    <button
                      type="button"
                      disabled={joiningId === chapter.id}
                      onClick={() => handleJoin(chapter)}
                      className="px-4 py-2 rounded-lg text-xs font-medium border border-[#1C1917] text-[#1C1917] dark:text-[#F5EDE0] hover:bg-[#1C1917] hover:text-[#FBF9F5] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
                    >
                      {joiningId === chapter.id ? 'Joining...' : 'Join Chapter'}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Verified North Malabar Muchilot Kavus Register, Interactive Map, Sources & Bibliography */}
      <div className="pt-10 border-t border-[#E5DDD0] dark:border-[#26324E]">
        <MuchilotKavusDirectory compactHeading showRegionalMap />
      </div>
    </div>
  );
}
