import { useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  ExternalLink,
  Headphones,
  Heart,
  Link2,
  ListMusic,
  Loader2,
  Music,
  Pause,
  Play,
  Repeat,
  Repeat1,
  RotateCcw,
  Search,
  SkipBack,
  SkipForward,
  Square,
  Trash2,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { StotramTrack } from '../data/stotramData';
import type {
  OpenAudioSearchResult,
  RecitationPlayerControls,
  SleepTimerMinutes,
} from '../hooks/useRecitationPlayer';
import { transliterateIast } from '../utils/indicTransliterator';
import { AudioReactiveWave } from './AudioReactiveWave';
import {
  formatDurationMs,
  getRepeatModeLabel,
  JAPA_TARGET,
  PLAYBACK_SPEEDS,
} from '../utils/recitationLogic';

type PlaylistCategory = 'All' | 'Saved' | 'Sopana' | 'Thottam' | 'Stotrams' | 'Aarathi';

function matchesCategory(
  track: StotramTrack,
  cat: PlaylistCategory,
  favoriteSet: Set<string>
): boolean {
  if (cat === 'All') return true;
  if (cat === 'Saved') return favoriteSet.has(track.id);
  if (cat === 'Sopana') return track.category === 'Sopana Sangeetham';
  if (cat === 'Thottam') return track.category === 'Thottam Invocation';
  if (cat === 'Aarathi') {
    return (
      track.category === 'Evening Aarathi' ||
      track.category === 'Morning Hymn' ||
      track.category === 'Bhajan & Kirtan'
    );
  }
  return (
    track.category === 'Devi Stotram' ||
    track.category === 'Vedic Mantra' ||
    track.category === 'Dhyana Sloka' ||
    track.category === 'Japa Mantra' ||
    track.category === 'Kavu Hymn'
  );
}

interface GlobalAudioPlayerWidgetProps {
  player: RecitationPlayerControls;
  accentColor: string;
  showFullScriptLink?: boolean;
  onOpenFullScript?: () => void;
}

export function GlobalAudioPlayerWidget({
  player,
  accentColor,
  showFullScriptLink = false,
  onOpenFullScript,
}: GlobalAudioPlayerWidgetProps) {
  const [expanded, setExpanded] = useState(false);
  const [showQueue, setShowQueue] = useState(false);
  const [queueFilter, setQueueFilter] = useState<PlaylistCategory>('All');
  const [audioEnergy, setAudioEnergy] = useState(0);
  const [showMp3Drawer, setShowMp3Drawer] = useState(false);
  const [mp3UrlDraft, setMp3UrlDraft] = useState('');
  const [openSearchQuery, setOpenSearchQuery] = useState('');
  const [openSearchTrackId, setOpenSearchTrackId] = useState<string | null>(null);
  const [openSearchResults, setOpenSearchResults] = useState<OpenAudioSearchResult[]>([]);
  const [openSearchLoading, setOpenSearchLoading] = useState(false);
  const [openSearchError, setOpenSearchError] = useState<string | null>(null);
  const [openSearchRan, setOpenSearchRan] = useState(false);

  const {
    tracks,
    activeTrack,
    activeVerse,
    activeVerseNativeLines,
    verseIndex,
    status,
    repeatMode,
    speed,
    cycleCount,
    japaCount,
    continuousMode,
    verseProgress,
    verseElapsedMs,
    verseDurationMs,
    droneEnabled,
    talaEnabled,
    voiceEnabled,
    voiceLoading,
    volume,
    muted,
    scriptLanguage,
    selectTrack,
    togglePlayPause,
    stop,
    nextVerse,
    prevVerse,
    nextTrack,
    prevTrack,
    setRepeatMode,
    setSpeed,
    setContinuousMode,
    setDroneEnabled,
    setTalaEnabled,
    setVoiceEnabled,
    setScriptLanguage,
    setVolume,
    toggleMute,
    customAudioSources,
    disabledBuiltInIds,
    activeAudioSource,
    audioError,
    setTrackAudioUrl,
    setTrackAudioFile,
    clearTrackAudio,
    restoreBuiltInAudio,
    favoriteTrackIds,
    toggleFavoriteTrack,
    sleepTimerMinutes,
    sleepTimerRemainingSec,
    setSleepTimerMinutes,
    seekProgress,
  } = player;

  const favoriteSet = useMemo(() => new Set(favoriteTrackIds), [favoriteTrackIds]);
  const isActiveFav = favoriteSet.has(activeTrack.id);
  const sleepLabel =
    sleepTimerRemainingSec > 0
      ? `${Math.floor(sleepTimerRemainingSec / 60)}:${String(sleepTimerRemainingSec % 60).padStart(2, '0')}`
      : 'Off';

  const effectiveSearchQuery =
    openSearchTrackId === activeTrack.id
      ? openSearchQuery
      : activeTrack.openAudioSearchQuery ?? activeTrack.title;

  const runOpenAudioSearch = async (overrideQuery?: string) => {
    const q = (overrideQuery ?? effectiveSearchQuery).trim();
    if (q.length < 2) {
      setOpenSearchError('Type at least 2 characters (e.g., Ashtapadi, Shiva, Gayatri).');
      return;
    }
    setOpenSearchTrackId(activeTrack.id);
    setOpenSearchQuery(q);
    setOpenSearchLoading(true);
    setOpenSearchError(null);
    setOpenSearchRan(true);
    try {
      const resp = await fetch(`/api/open-audio/search?q=${encodeURIComponent(q)}`);
      const data = (await resp.json()) as {
        results?: OpenAudioSearchResult[];
        error?: string;
      };
      if (!resp.ok) {
        setOpenSearchResults([]);
        setOpenSearchError(data.error ?? 'Could not search open-source audio right now.');
        return;
      }
      setOpenSearchResults(data.results ?? []);
    } catch {
      setOpenSearchResults([]);
      setOpenSearchError('Could not reach open-source archive search.');
    } finally {
      setOpenSearchLoading(false);
    }
  };

  const isPlaying = status === 'playing';
  const filteredTracks = useMemo(
    () => tracks.filter((t) => matchesCategory(t, queueFilter, favoriteSet)),
    [tracks, queueFilter, favoriteSet]
  );

  const trackNumber = tracks.findIndex((t) => t.id === activeTrack.id) + 1;
  const percentWidth = `${Math.round(verseProgress * 100)}%`;

  return (
    <aside
      aria-label="Continuous Sacred Audio Player"
      className="fixed bottom-[4.75rem] lg:bottom-4 left-4 z-40 max-w-[calc(100vw-6.5rem)] sm:max-w-none"
    >
      <AnimatePresence mode="wait" initial={false}>
        {!expanded ? (
          <motion.div
            key="compact-dock"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            style={
              isPlaying
                ? {
                    boxShadow: `0 12px 34px -12px rgba(28,25,23,0.28), 0 0 ${Math.round(
                      12 + audioEnergy * 18
                    )}px -2px ${accentColor}45`,
                    borderColor: `${accentColor}66`,
                  }
                : undefined
            }
            className="flex items-center gap-2 rounded-full border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5]/95 dark:bg-[#0C111E]/95 backdrop-blur-md pl-1.5 pr-2 py-1.5 shadow-[0_12px_36px_-14px_rgba(28,25,23,0.28)] transition-[box-shadow,border-color] duration-200"
          >
            <div className="relative shrink-0">
              {isPlaying && (
                <span
                  aria-hidden="true"
                  style={{
                    backgroundColor: accentColor,
                    opacity: 0.18 + audioEnergy * 0.25,
                    transform: `scale(${(1.12 + audioEnergy * 0.35).toFixed(2)})`,
                  }}
                  className="pointer-events-none absolute inset-0 rounded-full blur-[5px] transition-[transform,opacity] duration-150"
                />
              )}
              <button
                type="button"
                onClick={togglePlayPause}
                aria-label={isPlaying ? 'Pause background chant' : 'Play sacred chant'}
                style={{ backgroundColor: accentColor }}
                className="relative w-8 h-8 rounded-full text-[#FBF9F5] flex items-center justify-center shrink-0 shadow-xs hover:opacity-90 active:scale-95 transition-all cursor-pointer"
              >
                {voiceLoading && isPlaying ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : isPlaying ? (
                  <Pause className="w-3.5 h-3.5 fill-current" />
                ) : (
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setExpanded(true)}
              aria-label="Expand sacred audio player"
              className="flex items-center gap-2.5 text-left min-w-0 pr-1 group cursor-pointer"
            >
              <AudioReactiveWave
                playing={isPlaying}
                accentColor={accentColor}
                barCount={4}
                heightClass="h-3.5"
                barWidthClass="w-[2px]"
                onEnergyChange={setAudioEnergy}
              />
              <div className="min-w-0 max-w-[140px] sm:max-w-[205px]">
                <p className="font-serif text-[15px] font-semibold leading-tight text-[#1C1917] dark:text-[#F5EDE0] truncate group-hover:underline underline-offset-2">
                  {activeTrack.title}
                </p>
                <p className="text-[10px] text-[#57534E] dark:text-[#ABA397] leading-tight truncate tabular-nums">
                  {isPlaying ? 'Playing' : status === 'paused' ? 'Paused' : activeAudioSource ? 'Open MP3' : 'Instrumental'} ·{' '}
                  {activeTrack.raga}
                  {speed !== 1 ? ` · ${speed}×` : ''}
                  {repeatMode === 'japa-108'
                    ? ` · ${japaCount}/${JAPA_TARGET}`
                    : repeatMode === 'track'
                      ? ' · Track'
                      : repeatMode === 'verse'
                        ? ' · Verse'
                        : ''}
                </p>
              </div>
              <ChevronUp className="w-3.5 h-3.5 text-[#57534E] dark:text-[#ABA397] group-hover:text-[#1C1917] shrink-0" />
            </button>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? 'Unmute audio' : 'Mute audio'}
              className="hidden sm:inline-flex w-7 h-7 rounded-full items-center justify-center text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB] hover:bg-[#EFE9DD] transition-colors shrink-0"
            >
              {muted || volume === 0 ? (
                <VolumeX className="w-3.5 h-3.5" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )}
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="expanded-player"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            style={
              isPlaying
                ? {
                    boxShadow: `0 20px 52px -14px rgba(28,25,23,0.32), 0 0 ${Math.round(
                      20 + audioEnergy * 26
                    )}px -6px ${accentColor}48`,
                    borderColor: `${accentColor}66`,
                  }
                : undefined
            }
            className="relative w-[calc(100vw-2rem)] sm:w-[390px] rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5]/98 dark:bg-[#0C111E]/98 backdrop-blur-md shadow-[0_18px_48px_-16px_rgba(28,25,23,0.3)] overflow-hidden transition-[box-shadow,border-color] duration-200"
          >
            {/* Header Bar */}
            <div className="px-4 py-3 border-b border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Headphones className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} />
                <span
                  className="text-[11px] uppercase tracking-[0.16em] font-semibold truncate"
                  style={{ color: accentColor }}
                >
                  Sacred Background Audio
                </span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleFavoriteTrack(activeTrack.id)}
                  aria-pressed={isActiveFav}
                  aria-label={isActiveFav ? 'Remove from favorites' : 'Save to favorites'}
                  title={isActiveFav ? 'Saved to favorites' : 'Save to favorites'}
                  className={`p-1.5 rounded-md transition-colors ${
                    isActiveFav
                      ? 'text-[#9B1C1C] dark:text-[#FCA5A5] bg-[#FEE2E2]/80 dark:bg-[#2F1419]'
                      : 'text-[#57534E] dark:text-[#ABA397] hover:bg-[#E5DDD0]/70'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${isActiveFav ? 'fill-current' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() => setShowQueue((q) => !q)}
                  aria-expanded={showQueue}
                  aria-label="Toggle sacred chants playlist"
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium transition-colors ${
                    showQueue
                      ? 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5]'
                      : 'text-[#44403C] dark:text-[#D1C6B5] hover:bg-[#E5DDD0]/70'
                  }`}
                >
                  <ListMusic className="w-3.5 h-3.5" />
                  <span className="tabular-nums">{tracks.length}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  aria-label="Minimize audio player"
                  className="p-1.5 rounded-md text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB] hover:bg-[#E5DDD0]/70 transition-colors"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Active Track & Live Verse */}
            <div className="relative p-4 space-y-3.5">
              {/* Subtle Audio-Reactive Ambient Halo */}
              {isPlaying && (
                <div
                  aria-hidden="true"
                  style={{
                    background: `radial-gradient(circle at 85% 12%, ${accentColor}26, transparent 58%)`,
                    opacity: 0.45 + audioEnergy * 0.55,
                  }}
                  className="pointer-events-none absolute inset-0 transition-opacity duration-150"
                />
              )}

              <div className="relative flex items-start justify-between gap-3">
                <div className="min-w-0 space-y-0.5">
                  <p className="text-[11px] text-[#57534E] dark:text-[#ABA397] tabular-nums">
                    {activeTrack.category} · {activeTrack.raga} · {trackNumber}/{tracks.length}
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-snug">
                    {activeTrack.title}
                  </h3>
                  <p className="text-xs text-[#78716C] dark:text-[#8E877D] truncate">{activeTrack.sanskritTitle}</p>
                </div>
                <div className="pt-1.5">
                  <AudioReactiveWave
                    playing={isPlaying}
                    accentColor={accentColor}
                    barCount={6}
                    heightClass="h-5"
                    barWidthClass="w-[2.5px]"
                    onEnergyChange={setAudioEnergy}
                  />
                </div>
              </div>

              {/* Active Chant Line Preview */}
              <div className="rounded-xl bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 border border-[#E5DDD0] dark:border-[#26324E] px-3.5 py-2.5 space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-[10px] text-[#57534E] dark:text-[#ABA397] tabular-nums">
                  <span>
                    Verse {activeVerse.number} of {activeTrack.verses.length} ·{' '}
                    {formatDurationMs(verseElapsedMs)} / {formatDurationMs(verseDurationMs)}
                  </span>
                  <button
                    type="button"
                    aria-pressed={scriptLanguage === 'Malayalam'}
                    onClick={() =>
                      setScriptLanguage(scriptLanguage === 'Malayalam' ? 'English' : 'Malayalam')
                    }
                    style={
                      scriptLanguage === 'Malayalam'
                        ? { backgroundColor: accentColor, borderColor: accentColor }
                        : undefined
                    }
                    className={`px-2 py-0.5 rounded border text-[10px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                      scriptLanguage === 'Malayalam'
                        ? 'text-[#FBF9F5]'
                        : 'bg-[#FFFFFF] dark:bg-[#12192B] border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#1C1917] dark:hover:border-[#FCD34D]/60'
                    }`}
                  >
                    {scriptLanguage === 'Malayalam' ? 'മലയാളം ✓' : 'മലയാളം'}
                  </button>
                </div>
                <p
                  className={`text-base font-medium text-[#1C1917] dark:text-[#F5EDE0] leading-snug ${
                    scriptLanguage === 'Malayalam' ? 'font-[var(--font-malayalam)]' : 'font-serif'
                  }`}
                >
                  {scriptLanguage === 'Malayalam'
                    ? transliterateIast(activeVerse.lines[0], 'malayalam')
                    : activeVerseNativeLines[0] ?? activeVerse.lines[0]}
                </p>
                <p className="text-[11px] text-[#57534E] dark:text-[#ABA397] leading-snug line-clamp-2">
                  {activeVerse.meaning}
                </p>
              </div>

              {/* Progress Bar (click to seek in MP3 mode) */}
              <div
                role={activeAudioSource ? 'slider' : undefined}
                aria-label={activeAudioSource ? 'Seek audio position' : undefined}
                aria-valuemin={activeAudioSource ? 0 : undefined}
                aria-valuemax={activeAudioSource ? 100 : undefined}
                aria-valuenow={activeAudioSource ? Math.round(verseProgress * 100) : undefined}
                tabIndex={activeAudioSource ? 0 : undefined}
                onClick={(e) => {
                  if (!activeAudioSource) return;
                  const rect = e.currentTarget.getBoundingClientRect();
                  if (rect.width > 0) {
                    seekProgress((e.clientX - rect.left) / rect.width);
                  }
                }}
                onKeyDown={(e) => {
                  if (!activeAudioSource) return;
                  if (e.key === 'ArrowRight') seekProgress(Math.min(1, verseProgress + 0.05));
                  if (e.key === 'ArrowLeft') seekProgress(Math.max(0, verseProgress - 0.05));
                }}
                className={`relative h-2 w-full rounded-full bg-[#E5DDD0] dark:bg-[#222D47] overflow-hidden ${
                  activeAudioSource ? 'cursor-pointer' : ''
                }`}
              >
                <div
                  className="h-full rounded-full transition-[width] duration-150 ease-linear"
                  style={{
                    width: percentWidth,
                    backgroundColor: accentColor,
                    boxShadow: isPlaying ? `0 0 10px ${accentColor}99` : undefined,
                  }}
                />
              </div>

              {/* Main Transport Controls */}
              <div className="relative flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => prevTrack()}
                  aria-label="Previous chant"
                  className="p-2 rounded-lg text-[#44403C] dark:text-[#D1C6B5] hover:text-[#1C1917] dark:hover:text-[#FFFBEB] hover:bg-[#EFE9DD] transition-colors"
                >
                  <SkipBack className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={prevVerse}
                  aria-label="Previous verse"
                  className="p-2 rounded-lg text-[#44403C] dark:text-[#D1C6B5] hover:text-[#1C1917] dark:hover:text-[#FFFBEB] hover:bg-[#EFE9DD] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <div className="relative flex items-center justify-center">
                  {isPlaying && (
                    <span
                      aria-hidden="true"
                      style={{
                        borderColor: accentColor,
                        opacity: 0.25 + audioEnergy * 0.45,
                        transform: `scale(${(1.08 + audioEnergy * 0.28).toFixed(2)})`,
                      }}
                      className="pointer-events-none absolute w-11 h-11 rounded-full border-2 transition-[transform,opacity] duration-150"
                    />
                  )}
                  <button
                    type="button"
                    onClick={togglePlayPause}
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                    style={{
                      backgroundColor: accentColor,
                      boxShadow: isPlaying
                        ? `0 6px 20px -4px ${accentColor}88`
                        : undefined,
                    }}
                    className="relative w-11 h-11 rounded-full text-[#FBF9F5] flex items-center justify-center shadow-sm hover:opacity-90 active:scale-95 transition-all cursor-pointer"
                  >
                    {voiceLoading && isPlaying ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : isPlaying ? (
                      <Pause className="w-5 h-5 fill-current" />
                    ) : (
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    )}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={nextVerse}
                  aria-label="Next verse"
                  className="p-2 rounded-lg text-[#44403C] dark:text-[#D1C6B5] hover:text-[#1C1917] dark:hover:text-[#FFFBEB] hover:bg-[#EFE9DD] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => nextTrack()}
                  aria-label="Next chant"
                  className="p-2 rounded-lg text-[#44403C] dark:text-[#D1C6B5] hover:text-[#1C1917] dark:hover:text-[#FFFBEB] hover:bg-[#EFE9DD] transition-colors"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={stop}
                  aria-label="Stop playback"
                  className="p-2 rounded-lg text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB] hover:bg-[#EFE9DD] transition-colors"
                >
                  <Square className="w-3.5 h-3.5 fill-current" />
                </button>
              </div>

              {/* Repeat Mode & Playback Speed Controls */}
              <div className="space-y-2.5 pt-2.5 border-t border-[#E5DDD0] dark:border-[#26324E]">
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[10px] text-[#57534E] dark:text-[#ABA397]">
                    <span className="uppercase tracking-[0.12em] font-semibold">Repeat Mode</span>
                    <span className="tabular-nums">
                      {repeatMode === 'japa-108'
                        ? `Japa ${japaCount} / ${JAPA_TARGET}`
                        : repeatMode !== 'off' && cycleCount > 0
                          ? `Cycle ${cycleCount}×`
                          : getRepeatModeLabel(repeatMode)}
                    </span>
                  </div>
                  <div
                    role="group"
                    aria-label="Repeat mode"
                    className="grid grid-cols-4 gap-1 p-1 rounded-lg bg-[#EFE9DD] dark:bg-[#1A243C]"
                  >
                    {(
                      [
                        { id: 'off', label: 'Off' },
                        { id: 'track', label: 'Track' },
                        { id: 'verse', label: 'Verse' },
                        { id: 'japa-108', label: '108×' },
                      ] as const
                    ).map((opt) => {
                      const active = repeatMode === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setRepeatMode(opt.id)}
                          style={active ? { backgroundColor: accentColor } : undefined}
                          className={`inline-flex items-center justify-center gap-1 px-1.5 py-1 rounded-md text-[11px] font-medium transition-colors whitespace-nowrap ${
                            active
                              ? 'text-[#FBF9F5] shadow-xs'
                              : 'text-[#44403C] dark:text-[#D1C6B5] hover:text-[#1C1917] dark:hover:text-[#FFFBEB] hover:bg-[#FFFFFF]/60 dark:hover:bg-[#182138]/60'
                          }`}
                        >
                          {opt.id === 'verse' ? (
                            <Repeat1 className="w-3 h-3 shrink-0" />
                          ) : opt.id === 'track' ? (
                            <Repeat className="w-3 h-3 shrink-0" />
                          ) : null}
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="space-y-1 flex-1">
                    <span className="block text-[10px] uppercase tracking-[0.12em] font-semibold text-[#57534E] dark:text-[#ABA397]">
                      Playback Speed
                    </span>
                    <div
                      role="group"
                      aria-label="Playback speed"
                      className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#EFE9DD] dark:bg-[#1A243C]"
                    >
                      {PLAYBACK_SPEEDS.map((spd) => {
                        const active = speed === spd;
                        return (
                          <button
                            key={spd}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setSpeed(spd)}
                            className={`px-2.5 py-1 rounded-md text-[11px] font-medium tabular-nums transition-colors whitespace-nowrap ${
                              active
                                ? 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] shadow-xs'
                                : 'text-[#44403C] dark:text-[#D1C6B5] hover:text-[#1C1917] dark:hover:text-[#FFFBEB] hover:bg-[#FFFFFF]/60 dark:hover:bg-[#182138]/60'
                            }`}
                          >
                            {spd}×
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setContinuousMode(!continuousMode)}
                    aria-pressed={continuousMode}
                    title="Auto-advance through all sacred chants when Repeat is Off"
                    style={continuousMode ? { backgroundColor: accentColor, borderColor: accentColor } : undefined}
                    className={`self-end inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition-colors whitespace-nowrap ${
                      continuousMode
                        ? 'text-[#FBF9F5]'
                        : 'bg-[#F4EFE6] dark:bg-[#131B2E] border-[#D6CEBE] dark:border-[#344263] text-[#44403C] dark:text-[#D1C6B5] hover:border-[#1C1917] dark:hover:border-[#FCD34D]/60'
                    }`}
                  >
                    <Repeat className="w-3 h-3" />
                    Auto-Next
                  </button>
                </div>

                {/* Sleep Timer */}
                <div className="flex items-center justify-between gap-2 text-[10px]">
                  <span className="inline-flex items-center gap-1 uppercase tracking-[0.12em] font-semibold text-[#57534E] dark:text-[#ABA397]">
                    <Clock className="w-3 h-3" style={{ color: sleepTimerMinutes > 0 ? accentColor : undefined }} />
                    Sleep Timer
                    {sleepTimerRemainingSec > 0 && (
                      <span className="ml-1 tabular-nums normal-case" style={{ color: accentColor }}>
                        ({sleepLabel})
                      </span>
                    )}
                  </span>
                  <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-[#EFE9DD] dark:bg-[#1A243C]">
                    {([0, 15, 30, 60] as SleepTimerMinutes[]).map((mins) => {
                      const active = sleepTimerMinutes === mins;
                      return (
                        <button
                          key={mins}
                          type="button"
                          onClick={() => setSleepTimerMinutes(mins)}
                          style={active && mins > 0 ? { backgroundColor: accentColor } : undefined}
                          className={`px-2 py-0.5 rounded text-[10px] font-medium tabular-nums transition-colors ${
                            active
                              ? mins > 0
                                ? 'text-[#FBF9F5]'
                                : 'bg-[#FFFFFF] dark:bg-[#12192B] text-[#1C1917] dark:text-[#F5EDE0] shadow-xs'
                              : 'text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB]'
                          }`}
                        >
                          {mins === 0 ? 'Off' : `${mins}m`}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Audio Layer Toggles */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setDroneEnabled(!droneEnabled)}
                    aria-pressed={droneEnabled}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors whitespace-nowrap ${
                      droneEnabled
                        ? 'bg-[#FFFFFF] dark:bg-[#12192B] border-[#1C1917] text-[#1C1917] dark:text-[#F5EDE0]'
                        : 'bg-[#F4EFE6] dark:bg-[#131B2E] border-[#D6CEBE] dark:border-[#344263] text-[#78716C] dark:text-[#8E877D]'
                    }`}
                  >
                    Drone
                  </button>
                  <button
                    type="button"
                    onClick={() => setTalaEnabled(!talaEnabled)}
                    aria-pressed={talaEnabled}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors whitespace-nowrap ${
                      talaEnabled
                        ? 'bg-[#FFFFFF] dark:bg-[#12192B] border-[#1C1917] text-[#1C1917] dark:text-[#F5EDE0]'
                        : 'bg-[#F4EFE6] dark:bg-[#131B2E] border-[#D6CEBE] dark:border-[#344263] text-[#78716C] dark:text-[#8E877D]'
                    }`}
                  >
                    Tala
                  </button>
                  <button
                    type="button"
                    onClick={() => setVoiceEnabled(!voiceEnabled)}
                    aria-pressed={voiceEnabled}
                    disabled={Boolean(activeAudioSource)}
                    title={activeAudioSource ? 'Disabled while an MP3 track is connected' : 'Toggle optional spoken voice reading'}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors whitespace-nowrap disabled:opacity-45 ${
                      voiceEnabled && !activeAudioSource
                        ? 'bg-[#FFFFFF] dark:bg-[#12192B] border-[#1C1917] text-[#1C1917] dark:text-[#F5EDE0]'
                        : 'bg-[#F4EFE6] dark:bg-[#131B2E] border-[#D6CEBE] dark:border-[#344263] text-[#78716C] dark:text-[#8E877D]'
                    }`}
                  >
                    Voice Read
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowMp3Drawer((s) => !s)}
                    aria-pressed={showMp3Drawer}
                    style={
                      activeAudioSource
                        ? { borderColor: accentColor, color: accentColor }
                        : undefined
                    }
                    className="ml-auto inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#131B2E] text-[#44403C] dark:text-[#D1C6B5] hover:border-[#1C1917] dark:hover:border-[#FCD34D]/60 transition-colors whitespace-nowrap"
                  >
                    <Music className="w-3 h-3" />
                    {activeAudioSource ? 'Open MP3 ✓' : 'Pull Open MP3'}
                  </button>
                </div>

                {/* Connect / Auto-Pull Open-Source MP3 Drawer */}
                {(showMp3Drawer || audioError) && (
                  <div className="p-2.5 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/95 space-y-2.5">
                    {activeAudioSource ? (
                      <div className="space-y-1">
                        <div className="flex items-start justify-between gap-2 text-[11px]">
                          <div className="min-w-0 space-y-0.5">
                            <div className="inline-flex items-center gap-1.5 text-[#1C1917] dark:text-[#F5EDE0] font-medium max-w-full">
                              <Music className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} />
                              <span className="truncate">{activeAudioSource.label}</span>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-[#57534E] dark:text-[#ABA397]">
                              <span className="px-1.5 py-0.5 rounded bg-[#E9E2D4] dark:bg-[#1E2A45] text-[9px] uppercase font-semibold shrink-0">
                                {activeAudioSource.license ?? (activeAudioSource.kind === 'file' ? 'Local File' : 'URL')}
                              </span>
                              {activeAudioSource.sourcePageUrl && (
                                <a
                                  href={activeAudioSource.sourcePageUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-0.5 underline underline-offset-2 hover:text-[#1C1917] dark:hover:text-[#F5EDE0]"
                                >
                                  Source
                                  <ExternalLink className="w-2.5 h-2.5" />
                                </a>
                              )}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => clearTrackAudio(activeTrack.id)}
                            aria-label="Remove MP3 and use built-in instrumental"
                            className="inline-flex items-center gap-1 text-[#9B1C1C] dark:text-[#FCA5A5] hover:underline shrink-0 text-[10px] pt-0.5"
                          >
                            <Trash2 className="w-3 h-3" />
                            Use Synth
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start justify-between gap-2 text-[10px] text-[#57534E] dark:text-[#ABA397] leading-snug">
                        <span>
                          Playing built-in instrumental music. Pull an open-source MP3 from Internet Archive or attach your own file.
                        </span>
                        {activeTrack.audioUrl && disabledBuiltInIds[activeTrack.id] && (
                          <button
                            type="button"
                            onClick={() => restoreBuiltInAudio(activeTrack.id)}
                            className="inline-flex items-center gap-1 font-semibold underline underline-offset-2 shrink-0"
                            style={{ color: accentColor }}
                          >
                            <RotateCcw className="w-3 h-3" />
                            Restore
                          </button>
                        )}
                      </div>
                    )}

                    {/* Auto-Pull Open Source (Internet Archive) */}
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        void runOpenAudioSearch();
                      }}
                      className="flex items-center gap-1"
                    >
                      <input
                        type="text"
                        value={effectiveSearchQuery}
                        onChange={(e) => {
                          setOpenSearchTrackId(activeTrack.id);
                          setOpenSearchQuery(e.target.value);
                        }}
                        placeholder="Search Internet Archive (CC / Public Domain)..."
                        className="flex-1 h-7 px-2 rounded-md border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF] dark:bg-[#0C111E] text-[11px] text-[#1C1917] dark:text-[#F5EDE0] placeholder:text-[#A8A29E] focus:outline-none focus:ring-1 focus:ring-[#B45309]"
                      />
                      <button
                        type="submit"
                        disabled={openSearchLoading}
                        style={{ backgroundColor: accentColor }}
                        className="h-7 px-2.5 rounded-md text-[#FBF9F5] text-[10px] font-semibold inline-flex items-center gap-1 disabled:opacity-50 whitespace-nowrap"
                      >
                        {openSearchLoading ? (
                          <Loader2 className="w-3 h-3 animate-spin" />
                        ) : (
                          <Search className="w-3 h-3" />
                        )}
                        Auto-Pull
                      </button>
                    </form>

                    {openSearchError && (
                      <p className="text-[10px] text-[#9B1C1C] dark:text-[#FCA5A5] leading-snug">
                        {openSearchError}
                      </p>
                    )}

                    {openSearchTrackId === activeTrack.id && openSearchRan && !openSearchLoading && (
                      openSearchResults.length > 0 ? (
                        <div className="max-h-36 overflow-y-auto pr-0.5 space-y-1">
                          {openSearchResults.map((item) => {
                            const selected = activeAudioSource?.src === item.audioUrl;
                            return (
                              <div
                                key={item.id}
                                className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-md border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/90 dark:bg-[#0C111E]/90"
                              >
                                <div className="min-w-0">
                                  <p className="text-[11px] font-medium text-[#1C1917] dark:text-[#F5EDE0] truncate">
                                    {item.title}
                                  </p>
                                  <p className="text-[9px] text-[#57534E] dark:text-[#ABA397] truncate">
                                    {item.license}
                                    {item.duration ? ` · ${item.duration}` : ''}
                                    {item.creator ? ` · ${item.creator}` : ''}
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setTrackAudioUrl(activeTrack.id, item.audioUrl, item.title, {
                                      license: item.license,
                                      sourcePageUrl: item.sourcePageUrl,
                                      autoPlay: true,
                                    })
                                  }
                                  style={selected ? { backgroundColor: accentColor } : undefined}
                                  className={`px-2 py-1 rounded text-[10px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                                    selected
                                      ? 'text-[#FBF9F5]'
                                      : 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] hover:opacity-90'
                                  }`}
                                >
                                  {selected ? 'Active' : 'Use & Play'}
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      ) : !openSearchError ? (
                        <p className="text-[10px] text-[#78716C] dark:text-[#8E877D]">
                          No open-license MP3s found for that phrase. Try simpler words like &ldquo;Shiva Stotram&rdquo;, &ldquo;Ashtapadi&rdquo;, or &ldquo;Gayatri&rdquo;.
                        </p>
                      ) : null
                    )}

                    {/* Manual Upload or Direct URL */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-[#E5DDD0] dark:border-[#26324E]">
                      <label className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF] dark:bg-[#0C111E] text-[10px] font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:bg-[#EFE7DA] dark:hover:bg-[#1E2A45] cursor-pointer whitespace-nowrap">
                        <Upload className="w-3 h-3" style={{ color: accentColor }} />
                        Upload MP3
                        <input
                          type="file"
                          accept="audio/*"
                          className="sr-only"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) setTrackAudioFile(activeTrack.id, file);
                            e.target.value = '';
                          }}
                        />
                      </label>

                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (setTrackAudioUrl(activeTrack.id, mp3UrlDraft, undefined, { autoPlay: true })) {
                            setMp3UrlDraft('');
                          }
                        }}
                        className="flex-1 min-w-[150px] flex items-center gap-1"
                      >
                        <input
                          type="url"
                          value={mp3UrlDraft}
                          onChange={(e) => setMp3UrlDraft(e.target.value)}
                          placeholder="https://.../sopana.mp3"
                          className="flex-1 h-7 px-2 rounded-md border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF] dark:bg-[#0C111E] text-[10px] text-[#1C1917] dark:text-[#F5EDE0] placeholder:text-[#A8A29E] focus:outline-none focus:ring-1 focus:ring-[#B45309]"
                        />
                        <button
                          type="submit"
                          disabled={!mp3UrlDraft.trim()}
                          className="h-7 px-2 rounded-md bg-[#1C1917] dark:bg-[#F59E0B] text-[#FBF9F5] dark:text-[#0C111E] text-[10px] font-semibold inline-flex items-center gap-1 disabled:opacity-45 whitespace-nowrap"
                        >
                          <Link2 className="w-3 h-3" />
                          Link
                        </button>
                      </form>
                    </div>

                    {audioError && (
                      <p className="text-[10px] text-[#9B1C1C] dark:text-[#FCA5A5] leading-snug">
                        {audioError}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Volume & Optional Full Script Jump */}
              <div className="flex items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={muted ? 'Unmute audio' : 'Mute audio'}
                    className="text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB] shrink-0"
                  >
                    {muted || volume === 0 ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={muted ? 0 : volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    aria-label="Sacred audio volume"
                    className="w-full h-1.5 rounded-full bg-[#E5DDD0] appearance-none cursor-pointer"
                    style={{ accentColor }}
                  />
                  <span className="text-[10px] text-[#57534E] dark:text-[#ABA397] tabular-nums w-7 text-right shrink-0">
                    {Math.round((muted ? 0 : volume) * 100)}%
                  </span>
                </div>

                {showFullScriptLink && onOpenFullScript && (
                  <button
                    type="button"
                    onClick={() => {
                      onOpenFullScript();
                      setExpanded(false);
                    }}
                    className="text-[11px] font-medium underline underline-offset-4 whitespace-nowrap shrink-0 hover:opacity-80"
                    style={{ color: accentColor }}
                  >
                    Full Script
                  </button>
                )}
              </div>
            </div>

            {/* Expandable Sacred Chants Queue */}
            <AnimatePresence initial={false}>
              {showQueue && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="border-t border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 overflow-hidden"
                >
                  <div className="p-3 space-y-2.5">
                    <div className="flex items-center gap-1 p-1 rounded-lg bg-[#E9E2D4] dark:bg-[#1A243C] overflow-x-auto">
                      {(['All', 'Saved', 'Sopana', 'Thottam', 'Stotrams', 'Aarathi'] as PlaylistCategory[]).map(
                        (cat) => (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setQueueFilter(cat)}
                            className={`flex-1 px-2 py-1 rounded-md text-[10px] font-medium transition-colors whitespace-nowrap ${
                              queueFilter === cat
                                ? 'bg-[#FFFFFF] dark:bg-[#12192B] text-[#1C1917] dark:text-[#F5EDE0] shadow-xs'
                                : 'text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB]'
                            }`}
                          >
                            {cat === 'Saved' && favoriteTrackIds.length > 0
                              ? `Saved (${favoriteTrackIds.length})`
                              : cat}
                          </button>
                        )
                      )}
                    </div>

                    <div className="max-h-52 overflow-y-auto pr-1 space-y-1">
                      {filteredTracks.length === 0 ? (
                        <p className="py-5 text-center text-[11px] text-[#78716C] dark:text-[#8E877D]">
                          Tap the heart icon on any track to save your favorites here.
                        </p>
                      ) : (
                        filteredTracks.map((track) => {
                          const isActive = track.id === activeTrack.id;
                          const isFav = favoriteSet.has(track.id);
                          const hasMp3 = Boolean(
                            customAudioSources[track.id] ||
                              (track.audioUrl && !disabledBuiltInIds[track.id])
                          );
                          return (
                            <div
                              key={track.id}
                              style={isActive ? { borderColor: accentColor } : undefined}
                              className={`w-full px-2.5 py-2 rounded-lg border transition-colors flex items-center justify-between gap-2 ${
                                isActive
                                  ? 'bg-[#FFFFFF] dark:bg-[#12192B] shadow-xs'
                                  : 'bg-transparent border-transparent hover:bg-[#FFFFFF]/70 dark:hover:bg-[#182138]/70'
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() => selectTrack(track.id, true)}
                                className="min-w-0 flex-1 text-left"
                              >
                                <div className="flex items-center gap-1.5">
                                  <p
                                    className="font-serif text-[15px] font-semibold leading-tight truncate text-[#1C1917] dark:text-[#F5EDE0]"
                                    style={isActive ? { color: accentColor } : undefined}
                                  >
                                    {track.title}
                                  </p>
                                  {hasMp3 && (
                                    <span className="px-1 py-0.2 rounded bg-[#FEF3C7] dark:bg-[#3A2A12] text-[#92400E] dark:text-[#FDE68A] text-[9px] font-semibold shrink-0">
                                      MP3
                                    </span>
                                  )}
                                </div>
                                <p className="text-[10px] text-[#57534E] dark:text-[#ABA397] truncate tabular-nums">
                                  {track.category} · {track.verses.length} verses · {track.raga}
                                </p>
                              </button>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => toggleFavoriteTrack(track.id)}
                                  aria-label={isFav ? `Remove ${track.title} from favorites` : `Save ${track.title} to favorites`}
                                  className={`p-1 rounded transition-colors ${
                                    isFav
                                      ? 'text-[#9B1C1C] dark:text-[#FCA5A5]'
                                      : 'text-[#A8A29E] hover:text-[#9B1C1C] dark:hover:text-[#FCA5A5]'
                                  }`}
                                >
                                  <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                                </button>
                                {isActive && isPlaying ? (
                                  <AudioReactiveWave
                                    playing
                                    accentColor={accentColor}
                                    barCount={4}
                                    heightClass="h-3.5"
                                    barWidthClass="w-[2px]"
                                  />
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => selectTrack(track.id, true)}
                                    aria-label={`Play ${track.title}`}
                                    className="p-0.5 text-[#78716C] dark:text-[#8E877D] hover:text-[#1C1917] dark:hover:text-[#F5EDE0]"
                                  >
                                    <Play className="w-3 h-3 shrink-0" />
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  );
}
