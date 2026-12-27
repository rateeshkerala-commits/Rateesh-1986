import { useEffect, useState } from 'react';
import {
  Flame,
  Flower2,
  HeartHandshake,
  Plus,
  Radio,
  Send,
  Sparkles,
  Users,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  POOJA_RITUAL_LABELS,
  STARTER_POOJA_SESSIONS,
  type PoojaOfferingRecord,
  type PoojaParticipantRecord,
  type PoojaSessionRecord,
} from '../data/muchilotGuideData';
import { LANGUAGE_METADATA } from '../data/translations';
import { STOTRAM_TRACKS } from '../data/stotramData';
import type { RecitationPlayerControls } from '../hooks/useRecitationPlayer';
import {
  BLUEPRINT_LIMITS,
  FORUM_LANGUAGES,
  POOJA_RITUAL_TYPES,
  type ForumLanguage,
  type PoojaOfferingType,
  type PoojaRitualType,
} from '../lib/firebase';
import { applyOfferingCountUpdate, getNextRitualStage } from '../utils/poojaRitualLogic';
import { DigitalJapaMala } from './DigitalJapaMala';
import { DigitalPoojaAltar } from './DigitalPoojaAltar';
import { CompactRecitationBar } from './StotramPlayer';

interface LivePoojaViewProps {
  userUid: string | null;
  userName: string | null;
  onSignIn: () => Promise<void>;
  customSessions: PoojaSessionRecord[];
  joinedSessionIds: Set<string>;
  offeringsBySession: Record<string, PoojaOfferingRecord[]>;
  participantsBySession: Record<string, PoojaParticipantRecord[]>;
  onSelectSession: (session: PoojaSessionRecord) => void;
  onCreateSession: (payload: {
    title: string;
    mandalamName: string;
    ritualType: PoojaRitualType;
    stotramId: string;
    language: ForumLanguage;
  }) => Promise<string | void>;
  onJoinSession: (session: PoojaSessionRecord, city: string) => Promise<void>;
  onSubmitOffering: (
    session: PoojaSessionRecord,
    offeringType: PoojaOfferingType,
    prayerLine: string
  ) => Promise<void>;
  onAdvanceStage: (session: PoojaSessionRecord) => Promise<void>;
  recitation: RecitationPlayerControls;
  onOpenRecitations: () => void;
  preferredLanguage?: ForumLanguage;
}

const RITUAL_FILTERS: Array<'All' | PoojaRitualType> = ['All', ...POOJA_RITUAL_TYPES];

function OfferingTypeIcon({ type }: { type: PoojaOfferingType }) {
  if (type === 'diya') return <Flame className="w-3.5 h-3.5 text-[#9B1C1C] dark:text-[#F87171] shrink-0" />;
  if (type === 'flowers') return <Flower2 className="w-3.5 h-3.5 text-[#9B1C1C] dark:text-[#F87171] shrink-0" />;
  if (type === 'camphor') return <Sparkles className="w-3.5 h-3.5 text-[#9B1C1C] dark:text-[#F87171] shrink-0" />;
  return <HeartHandshake className="w-3.5 h-3.5 text-[#9B1C1C] dark:text-[#F87171] shrink-0" />;
}

export function LivePoojaView({
  userUid,
  userName,
  onSignIn,
  customSessions,
  joinedSessionIds,
  offeringsBySession,
  participantsBySession,
  onSelectSession,
  onCreateSession,
  onJoinSession,
  onSubmitOffering,
  onAdvanceStage,
  recitation,
  onOpenRecitations,
  preferredLanguage = 'English',
}: LivePoojaViewProps) {
  const [ritualFilter, setRitualFilter] = useState<'All' | PoojaRitualType>('All');
  const [selectedSessionId, setSelectedSessionId] = useState<string>(
    STARTER_POOJA_SESSIONS[0].id
  );
  const [showHostForm, setShowHostForm] = useState(false);

  // Local instant interactive state for curated reference sanctuaries
  const [localRefSessions, setLocalRefSessions] =
    useState<PoojaSessionRecord[]>(STARTER_POOJA_SESSIONS);
  const [localJoinedRefIds, setLocalJoinedRefIds] = useState<Set<string>>(new Set());
  const [localRefOfferings, setLocalRefOfferings] = useState<
    Record<string, PoojaOfferingRecord[]>
  >(() => {
    const map: Record<string, PoojaOfferingRecord[]> = {};
    STARTER_POOJA_SESSIONS.forEach((s) => {
      map[s.id] = s.sampleOfferings || [];
    });
    return map;
  });
  const [localRefParticipants, setLocalRefParticipants] = useState<
    Record<string, PoojaParticipantRecord[]>
  >(() => {
    const map: Record<string, PoojaParticipantRecord[]> = {};
    STARTER_POOJA_SESSIONS.forEach((s) => {
      map[s.id] = s.sampleParticipants || [];
    });
    return map;
  });

  // Host form state
  const [hostTitle, setHostTitle] = useState('');
  const [hostMandalam, setHostMandalam] = useState('');
  const [hostRitualType, setHostRitualType] = useState<PoojaRitualType>('Bhajan Sandhya');
  const [hostStotramId, setHostStotramId] = useState<string>(STOTRAM_TRACKS[0].id);
  const [hostLanguage, setHostLanguage] = useState<ForumLanguage>(preferredLanguage);
  const [creating, setCreating] = useState(false);
  const [hostNotice, setHostNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    setHostLanguage(preferredLanguage);
  }, [preferredLanguage]);

  // Participation & prayer line state
  const [joinCity, setJoinCity] = useState('');
  const [joining, setJoining] = useState(false);
  const [submittingOffering, setSubmittingOffering] = useState<PoojaOfferingType | null>(null);
  const [prayerInput, setPrayerInput] = useState('');
  const [sanctuaryNotice, setSanctuaryNotice] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);

  const allSessions = [...customSessions, ...localRefSessions];
  const visibleSessions =
    ritualFilter === 'All'
      ? allSessions
      : allSessions.filter((s) => s.ritualType === ritualFilter);

  const activeSession =
    allSessions.find((s) => s.id === selectedSessionId) ?? visibleSessions[0] ?? allSessions[0];

  useEffect(() => {
    if (activeSession) {
      onSelectSession(activeSession);
    }
  }, [activeSession?.id, onSelectSession]);

  const isJoined = activeSession
    ? activeSession.isReference
      ? localJoinedRefIds.has(activeSession.id)
      : joinedSessionIds.has(activeSession.id)
    : false;

  const activeOfferings: PoojaOfferingRecord[] = activeSession
    ? activeSession.isReference
      ? localRefOfferings[activeSession.id] || []
      : offeringsBySession[activeSession.id] || []
    : [];

  const activeParticipants: PoojaParticipantRecord[] = activeSession
    ? activeSession.isReference
      ? localRefParticipants[activeSession.id] || []
      : participantsBySession[activeSession.id] || []
    : [];

  const handleSelectRoom = (session: PoojaSessionRecord) => {
    setSelectedSessionId(session.id);
    setSanctuaryNotice(null);
    // Sync recitation track to room's chant when idle
    if (recitation.status === 'idle' && session.stotramId) {
      recitation.selectTrack(session.stotramId, false);
    }
  };

  const handleJoin = async () => {
    if (!activeSession) return;
    setSanctuaryNotice(null);
    const cleanCity = joinCity.trim().slice(0, BLUEPRINT_LIMITS.CITY_MAX);

    if (activeSession.isReference) {
      if (localJoinedRefIds.has(activeSession.id)) return;
      const devoteeName = userName || 'Devotee';
      setLocalJoinedRefIds((prev) => new Set(prev).add(activeSession.id));
      setLocalRefSessions((prev) =>
        prev.map((s) =>
          s.id === activeSession.id
            ? { ...s, participantCount: s.participantCount + 1 }
            : s
        )
      );
      setLocalRefParticipants((prev) => ({
        ...prev,
        [activeSession.id]: [
          {
            id: `local-p-${Date.now()}`,
            sessionId: activeSession.id,
            userId: userUid || 'local-devotee',
            devoteeName,
            city: cleanCity || 'Online Kavu',
            joinedAtLabel: 'Just now',
          },
          ...(prev[activeSession.id] || []),
        ],
      }));
      setLocalRefOfferings((prev) => ({
        ...prev,
        [activeSession.id]: [
          {
            id: `local-join-${Date.now()}`,
            sessionId: activeSession.id,
            authorId: userUid || 'local-devotee',
            authorName: cleanCity ? `${devoteeName} (${cleanCity})` : devoteeName,
            offeringType: 'saranam',
            prayerLine: 'Joined the live Thottam & Kavu Pooja sanctuary. Amme Bhagavathi Saranam.',
            createdAtLabel: 'Just now',
          },
          ...(prev[activeSession.id] || []),
        ],
      }));
      setSanctuaryNotice({
        type: 'ok',
        text: `Amme Bhagavathi Saranam. You have joined ${activeSession.title}.`,
      });
      return;
    }

    if (!userUid) {
      setSanctuaryNotice({
        type: 'err',
        text: 'Please sign in with Google to join and participate in community-hosted live rooms.',
      });
      return;
    }

    setJoining(true);
    try {
      await onJoinSession(activeSession, cleanCity);
      setSanctuaryNotice({
        type: 'ok',
        text: `Amme Bhagavathi Saranam. You have joined ${activeSession.title}.`,
      });
    } catch (err) {
      setSanctuaryNotice({
        type: 'err',
        text: err instanceof Error ? err.message : 'Unable to join live gathering.',
      });
    } finally {
      setJoining(false);
    }
  };

  const handleDigitalOffer = async (type: PoojaOfferingType, defaultPrayer: string) => {
    if (!activeSession) return;
    setSanctuaryNotice(null);

    const prayerText = defaultPrayer.slice(0, BLUEPRINT_LIMITS.POOJA_PRAYER_MAX);
    const authorLabel = userName || 'Devotee';

    if (activeSession.isReference) {
      setLocalRefSessions((prev) =>
        prev.map((s) => {
          if (s.id !== activeSession.id) return s;
          const updatedCounts = applyOfferingCountUpdate(
            {
              diyaCount: s.diyaCount,
              flowerCount: s.flowerCount,
              saranamCount: s.saranamCount,
            },
            type
          );
          return { ...s, ...updatedCounts };
        })
      );
      setLocalRefOfferings((prev) => ({
        ...prev,
        [activeSession.id]: [
          {
            id: `local-off-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            sessionId: activeSession.id,
            authorId: userUid || 'local-devotee',
            authorName: joinCity.trim() ? `${authorLabel} (${joinCity.trim()})` : authorLabel,
            offeringType: type,
            prayerLine: prayerText,
            createdAtLabel: 'Just now',
          },
          ...(prev[activeSession.id] || []),
        ].slice(0, 25),
      }));
      return;
    }

    if (!userUid) {
      setSanctuaryNotice({
        type: 'err',
        text: 'Please sign in with Google to send live offerings to this community-hosted session.',
      });
      return;
    }

    setSubmittingOffering(type);
    try {
      await onSubmitOffering(activeSession, type, prayerText);
    } catch (err) {
      setSanctuaryNotice({
        type: 'err',
        text: err instanceof Error ? err.message : 'Unable to record offering.',
      });
    } finally {
      setSubmittingOffering(null);
    }
  };

  const handleAdvanceSessionStage = async () => {
    if (!activeSession) return;
    if (activeSession.isReference) {
      setLocalRefSessions((prev) =>
        prev.map((s) =>
          s.id === activeSession.id
            ? { ...s, currentStage: getNextRitualStage(s.currentStage) }
            : s
        )
      );
      return;
    }
    await onAdvanceStage(activeSession);
  };

  const handleSendPrayer = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPrayer = prayerInput.trim();
    if (!cleanPrayer) return;
    await handleDigitalOffer('saranam', cleanPrayer);
    setPrayerInput('');
  };

  const handleHostSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setHostNotice(null);

    if (!userUid) {
      setHostNotice({
        type: 'err',
        text: 'Please sign in with Google to host a live Thottam & Pooja room for devotees.',
      });
      return;
    }

    const cleanTitle = hostTitle.trim();
    const cleanMandalam = hostMandalam.trim();

    if (
      cleanTitle.length < BLUEPRINT_LIMITS.POOJA_TITLE_MIN ||
      cleanTitle.length > BLUEPRINT_LIMITS.POOJA_TITLE_MAX
    ) {
      setHostNotice({
        type: 'err',
        text: 'Session title must be 4–120 characters.',
      });
      return;
    }

    if (
      cleanMandalam.length < BLUEPRINT_LIMITS.POOJA_MANDALAM_MIN ||
      cleanMandalam.length > BLUEPRINT_LIMITS.POOJA_MANDALAM_MAX
    ) {
      setHostNotice({
        type: 'err',
        text: 'Kavu committee or group name must be 2–120 characters.',
      });
      return;
    }

    setCreating(true);
    try {
      const createdId = await onCreateSession({
        title: cleanTitle,
        mandalamName: cleanMandalam,
        ritualType: hostRitualType,
        stotramId: hostStotramId,
        language: hostLanguage,
      });
      setHostTitle('');
      setHostMandalam('');
      setShowHostForm(false);
      if (typeof createdId === 'string' && createdId) {
        setSelectedSessionId(createdId);
      }
      setSanctuaryNotice({
        type: 'ok',
        text: 'Amme Bhagavathi Saranam. Your live Thottam & Pooja room is now active.',
      });
    } catch (err) {
      setHostNotice({
        type: 'err',
        text: err instanceof Error ? err.message : 'Could not create live session.',
      });
    } finally {
      setCreating(false);
    }
  };

  const canAdvanceStage =
    Boolean(activeSession) &&
    (activeSession.isReference || (Boolean(userUid) && activeSession.hostId === userUid));

  return (
    <div className="pt-4 lg:pt-6 space-y-8 sm:space-y-10">
      {/* Header */}
      <header className="pb-8 border-b border-[#E5DDD0] dark:border-[#26324E] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-3">
            {LANGUAGE_METADATA[preferredLanguage].invocation} · Live Online Kavu
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] text-balance mb-3">
            Join Live Thottam &amp; Digital Pooja
          </h1>
          <p className="text-sm sm:text-base text-[#44403C] dark:text-[#D1C6B5] leading-relaxed max-w-2xl">
            Unite with fellow devotees and Kavu committees online to light the sacred brass
            Nilavilakku, offer red chethi flowers, wave camphor aarathi, recite Thottam Pattu, and
            turn the 108-bead Devi Nama Japa mala together.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowHostForm((prev) => !prev)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] text-sm font-medium hover:bg-[#332E2A] dark:hover:bg-[#304067] transition-colors whitespace-nowrap shrink-0 shadow-xs"
        >
          <Plus className="w-4 h-4" />
          {showHostForm ? 'Close Host Form' : 'Host Live Session'}
        </button>
      </header>

      {/* Host Live Bhajan / Pooja Composer Drawer */}
      <AnimatePresence>
        {showHostForm && (
          <motion.form
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onSubmit={handleHostSubmit}
            className="rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 p-6 sm:p-8 space-y-5 shadow-xs"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                Host a Live Thottam or Digital Pooja Gathering
              </h2>
              {!userUid && (
                <button
                  type="button"
                  onClick={onSignIn}
                  className="px-4 py-1.5 rounded-lg bg-[#9B1C1C] text-[#FBF9F5] text-xs font-medium self-start whitespace-nowrap shrink-0"
                >
                  Sign In to Host Live Room
                </button>
              )}
            </div>

            {hostNotice && (
              <div
                className={`p-3 rounded-lg text-xs border ${
                  hostNotice.type === 'ok'
                    ? 'bg-[#ECFDF5] dark:bg-[#0B2A20] border-[#A7F3D0] dark:border-[#1E604A] text-[#065F46] dark:text-[#6EE7B7]'
                    : 'bg-[#FEF2F2] dark:bg-[#2F1419] border-[#FECACA] dark:border-[#7F2A35] text-[#991B1B] dark:text-[#FCA5A5]'
                }`}
              >
                {hostNotice.text}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="host-session-title"
                  className="block text-xs font-medium text-[#57534E] dark:text-[#ABA397] mb-1.5"
                >
                  Gathering Title *
                </label>
                <input
                  id="host-session-title"
                  type="text"
                  required
                  maxLength={BLUEPRINT_LIMITS.POOJA_TITLE_MAX}
                  value={hostTitle}
                  onChange={(e) => setHostTitle(e.target.value)}
                  placeholder="e.g. Friday Evening Thottam & Kavu Deeparadhana"
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="host-session-mandalam"
                  className="block text-xs font-medium text-[#57534E] dark:text-[#ABA397] mb-1.5"
                >
                  Kavu Committee or Devotee Group *
                </label>
                <input
                  id="host-session-mandalam"
                  type="text"
                  required
                  maxLength={BLUEPRINT_LIMITS.POOJA_MANDALAM_MAX}
                  value={hostMandalam}
                  onChange={(e) => setHostMandalam(e.target.value)}
                  placeholder="e.g. Karivellur Muchilot Devotee Sangam"
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="host-ritual-type"
                  className="block text-xs font-medium text-[#57534E] dark:text-[#ABA397] mb-1.5"
                >
                  Ritual Focus
                </label>
                <select
                  id="host-ritual-type"
                  value={hostRitualType}
                  onChange={(e) => setHostRitualType(e.target.value as PoojaRitualType)}
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                >
                  {POOJA_RITUAL_TYPES.map((rt) => (
                    <option key={rt} value={rt}>
                      {POOJA_RITUAL_LABELS[rt]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="host-stotram-id"
                  className="block text-xs font-medium text-[#57534E] dark:text-[#ABA397] mb-1.5"
                >
                  Lead Thottam / Stotram
                </label>
                <select
                  id="host-stotram-id"
                  value={hostStotramId}
                  onChange={(e) => setHostStotramId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                >
                  {STOTRAM_TRACKS.map((track) => (
                    <option key={track.id} value={track.id}>
                      {track.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="host-language"
                  className="block text-xs font-medium text-[#57534E] dark:text-[#ABA397] mb-1.5"
                >
                  Primary Language
                </label>
                <select
                  id="host-language"
                  value={hostLanguage}
                  onChange={(e) => setHostLanguage(e.target.value as ForumLanguage)}
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                >
                  {FORUM_LANGUAGES.map((lang) => (
                    <option key={lang} value={lang}>
                      {lang}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={creating}
              className="px-6 py-2.5 rounded-lg bg-[#9B1C1C] text-[#FBF9F5] text-sm font-medium hover:bg-[#7F1D1D] disabled:opacity-60 transition-colors shadow-xs"
            >
              {creating ? 'Starting Live Session...' : 'Open Live Thottam & Pooja Room'}
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Active Gathering Switcher */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {RITUAL_FILTERS.map((rf) => {
              const active = rf === ritualFilter;
              return (
                <button
                  key={rf}
                  type="button"
                  onClick={() => setRitualFilter(rf)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] shadow-xs'
                      : 'bg-[#F4EFE6] dark:bg-[#131B2E] border border-[#D6CEBE] dark:border-[#344263] text-[#44403C] dark:text-[#D1C6B5] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70'
                  }`}
                >
                  {rf === 'All' ? 'All' : POOJA_RITUAL_LABELS[rf]}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-[#57534E] dark:text-[#ABA397] tabular-nums">
            {visibleSessions.length} active {visibleSessions.length === 1 ? 'room' : 'rooms'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleSessions.map((session) => {
            const selected = activeSession?.id === session.id;
            const joinedThis = session.isReference
              ? localJoinedRefIds.has(session.id)
              : joinedSessionIds.has(session.id);

            return (
              <button
                key={session.id}
                type="button"
                onClick={() => handleSelectRoom(session)}
                className={`p-4 rounded-xl text-left border transition-all duration-150 flex flex-col justify-between gap-3 ${
                  selected
                    ? 'bg-[#1C1917] dark:bg-[#253252] border-[#1C1917] text-[#FBF9F5] shadow-sm'
                    : 'bg-[#FFFFFF]/80 dark:bg-[#12192B]/80 border-[#E5DDD0] dark:border-[#26324E] text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70'
                }`}
              >
                <div className="space-y-1.5">
                  <div
                    className={`flex items-center gap-2 text-xs tabular-nums ${
                      selected ? 'text-[#FDE68A]' : 'text-[#9B1C1C] dark:text-[#F87171]'
                    }`}
                  >
                    <Radio className="w-3.5 h-3.5 shrink-0" />
                    <span>{POOJA_RITUAL_LABELS[session.ritualType] ?? session.ritualType}</span>
                    <span aria-hidden="true">·</span>
                    <span>{session.language}</span>
                  </div>
                  <h2 className="font-serif text-xl font-semibold leading-snug">
                    {session.title}
                  </h2>
                  <p
                    className={`text-xs truncate ${
                      selected ? 'text-[#D6CEBE]' : 'text-[#57534E] dark:text-[#ABA397]'
                    }`}
                  >
                    {session.mandalamName}
                  </p>
                </div>

                <div
                  className={`pt-2 border-t flex items-center justify-between text-xs tabular-nums ${
                    selected
                      ? 'border-[#FBF9F5]/15 text-[#E7DFD3]'
                      : 'border-[#E5DDD0] dark:border-[#26324E] text-[#57534E] dark:text-[#ABA397]'
                  }`}
                >
                  <span className="inline-flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    {session.participantCount} Devotees
                  </span>
                  <span className="font-medium">
                    {joinedThis ? 'Joined' : selected ? 'Active View' : 'Enter Room'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Live Sanctuary Workspace */}
      {activeSession && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Cols: Active Room Header + Digital Pooja Altar + Synchronized Bhajan */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/85 dark:bg-[#12192B]/85 p-5 sm:p-6 space-y-4 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#9B1C1C] dark:text-[#F87171] font-medium">
                    <span>
                      {POOJA_RITUAL_LABELS[activeSession.ritualType] ?? activeSession.ritualType}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeSession.language}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {activeSession.participantCount} Devotees Joined
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    {activeSession.title}
                  </h2>
                  <p className="text-xs text-[#57534E] dark:text-[#ABA397]">
                    Hosted by {activeSession.hostName} · {activeSession.mandalamName}
                  </p>
                </div>

                <div className="flex flex-col sm:items-end gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => void handleJoin()}
                    disabled={joining || isJoined}
                    className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isJoined
                        ? 'bg-[#ECFDF5] dark:bg-[#0B2A20] border border-[#A7F3D0] dark:border-[#1E604A] text-[#065F46] dark:text-[#6EE7B7]'
                        : 'bg-[#9B1C1C] text-[#FBF9F5] hover:bg-[#7F1D1D]'
                    }`}
                  >
                    {isJoined
                      ? 'Joined Live Gathering'
                      : joining
                      ? 'Joining...'
                      : 'Join Gathering'}
                  </button>
                </div>
              </div>

              {!isJoined && (
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 pt-2 border-t border-[#E5DDD0] dark:border-[#26324E]">
                  <label htmlFor="pooja-join-city" className="text-xs text-[#57534E] dark:text-[#ABA397] shrink-0">
                    Your City (Optional):
                  </label>
                  <input
                    id="pooja-join-city"
                    type="text"
                    maxLength={BLUEPRINT_LIMITS.CITY_MAX}
                    value={joinCity}
                    onChange={(e) => setJoinCity(e.target.value)}
                    placeholder="e.g. Kannur / Kasaragod / Dubai"
                    className="flex-1 px-3 py-1.5 rounded-lg text-xs bg-[#F4EFE6]/60 dark:bg-[#131B2E]/60 border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                  />
                </div>
              )}

              {sanctuaryNotice && (
                <div
                  className={`p-3 rounded-lg text-xs border ${
                    sanctuaryNotice.type === 'ok'
                      ? 'bg-[#ECFDF5] dark:bg-[#0B2A20] border-[#A7F3D0] dark:border-[#1E604A] text-[#065F46] dark:text-[#6EE7B7]'
                      : 'bg-[#FEF2F2] dark:bg-[#2F1419] border-[#FECACA] dark:border-[#7F2A35] text-[#991B1B] dark:text-[#FCA5A5]'
                  }`}
                >
                  {sanctuaryNotice.text}
                </div>
              )}
            </div>

            {/* Animated Digital Sanctum Altar */}
            <DigitalPoojaAltar
              sessionTitle={activeSession.title}
              currentStage={activeSession.currentStage}
              diyaCount={activeSession.diyaCount}
              flowerCount={activeSession.flowerCount}
              saranamCount={activeSession.saranamCount}
              canAdvanceStage={canAdvanceStage}
              submittingOffering={submittingOffering}
              onOffer={handleDigitalOffer}
              onAdvanceStage={handleAdvanceSessionStage}
            />

            {/* Synchronized Thottam & Stotram Player */}
            <CompactRecitationBar
              player={recitation}
              onOpenFullPlayer={onOpenRecitations}
              heading="Live Thottam & Stotram Chorus"
            />
          </div>

          {/* Right 5 Cols: Digital 108-Bead Mala + Live Devotee Offerings Stream */}
          <div className="lg:col-span-5 space-y-6">
            <DigitalJapaMala
              preferredLanguage={preferredLanguage}
              onSaranamChanted={() =>
                handleDigitalOffer(
                  'saranam',
                  'Chanting Amme Bhagavathi Saranam on the digital 108-bead mala.'
                )
              }
            />

            {/* Live Offering & Prayer Feed */}
            <div className="rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/85 dark:bg-[#12192B]/85 p-5 sm:p-6 space-y-4 shadow-xs">
              <div className="flex items-center justify-between gap-2 border-b border-[#E5DDD0] dark:border-[#26324E] pb-3">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Live Devotee Offerings
                  </h3>
                  <p className="text-xs text-[#57534E] dark:text-[#ABA397]">
                    Real-time prayers, lamps, and red chethi offerings from devotees
                  </p>
                </div>
                <span className="text-xs text-[#9B1C1C] dark:text-[#F87171] font-medium tabular-nums shrink-0">
                  {activeOfferings.length} recent
                </span>
              </div>

              <form onSubmit={handleSendPrayer} className="flex gap-2">
                <label htmlFor="live-prayer-input" className="sr-only">
                  Offer a live prayer line
                </label>
                <input
                  id="live-prayer-input"
                  type="text"
                  maxLength={BLUEPRINT_LIMITS.POOJA_PRAYER_MAX}
                  value={prayerInput}
                  onChange={(e) => setPrayerInput(e.target.value)}
                  placeholder="Share an Amme Saranam prayer line..."
                  className="flex-1 min-w-0 px-3 py-2 rounded-lg text-xs bg-[#F4EFE6]/60 dark:bg-[#131B2E]/60 border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!prayerInput.trim() || submittingOffering !== null}
                  aria-label="Send prayer offering"
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] text-xs font-medium hover:bg-[#332E2A] dark:hover:bg-[#304067] disabled:opacity-45 transition-colors shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                  Offer
                </button>
              </form>

              <div className="divide-y divide-[#E5DDD0] dark:divide-[#26324E] max-h-[280px] overflow-y-auto pr-1">
                <AnimatePresence initial={false}>
                  {activeOfferings.map((off) => (
                    <motion.div
                      key={off.id}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="py-3 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="inline-flex items-center gap-1.5 font-medium text-[#1C1917] dark:text-[#F5EDE0] truncate">
                          <OfferingTypeIcon type={off.offeringType} />
                          <span className="truncate">{off.authorName}</span>
                        </span>
                        <span className="text-[11px] text-[#78716C] dark:text-[#8E877D] shrink-0">
                          {off.createdAtLabel}
                        </span>
                      </div>
                      <p className="text-xs text-[#44403C] dark:text-[#D1C6B5] leading-relaxed pl-5">
                        {off.prayerLine}
                      </p>
                    </motion.div>
                  ))}
                </AnimatePresence>
                {activeOfferings.length === 0 && (
                  <p className="py-6 text-center text-xs text-[#57534E] dark:text-[#ABA397]">
                    Light a Diya or offer Pushpanjali to open the live offering stream.
                  </p>
                )}
              </div>

              {/* Joined Swamis Roster */}
              {activeParticipants.length > 0 && (
                <div className="pt-3 border-t border-[#E5DDD0] dark:border-[#26324E] space-y-2">
                  <p className="text-xs font-semibold text-[#57534E] dark:text-[#ABA397] uppercase tracking-wider">
                    Devotees in Gathering ({activeSession.participantCount})
                  </p>
                  <div className="space-y-1.5 max-h-32 overflow-y-auto">
                    {activeParticipants.map((part) => (
                      <div
                        key={part.id}
                        className="flex items-center justify-between text-xs text-[#44403C] dark:text-[#D1C6B5]"
                      >
                        <span className="font-medium text-[#1C1917] dark:text-[#F5EDE0] truncate">
                          {part.devoteeName}
                          {part.city ? ` · ${part.city}` : ''}
                        </span>
                        <span className="text-[11px] text-[#78716C] dark:text-[#8E877D] shrink-0">
                          {part.joinedAtLabel}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
