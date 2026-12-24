import { useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Headphones,
  ListMusic,
  Loader2,
  Pause,
  Play,
  Repeat,
  Repeat1,
  SkipBack,
  SkipForward,
  Square,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { StotramTrack } from '../data/stotramData';
import type { RecitationPlayerControls } from '../hooks/useRecitationPlayer';
import { transliterateIast } from '../utils/indicTransliterator';
import { AudioReactiveWave } from './AudioReactiveWave';
import {
  formatDurationMs,
  getRepeatModeLabel,
  JAPA_TARGET,
  PLAYBACK_SPEEDS,
} from '../utils/recitationLogic';

type PlaylistCategory = 'All' | 'Thottam' | 'Stotrams' | 'Aarathi';

function matchesCategory(track: StotramTrack, cat: PlaylistCategory): boolean {
  if (cat === 'All') return true;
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
  } = player;

  const isPlaying = status === 'playing';
  const filteredTracks = useMemo(
    () => tracks.filter((t) => matchesCategory(t, queueFilter)),
    [tracks, queueFilter]
  );

  const trackNumber = tracks.findIndex((t) => t.id === activeTrack.id) + 1;
  const percentWidth = `${Math.round(verseProgress * 100)}%`;

  return (
    <aside
      aria-label="Continuous Sacred Audio Player"
      className="fixed bottom-4 left-4 z-40 max-w-[calc(100vw-5.5rem)] sm:max-w-none"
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
                  {isPlaying ? 'Playing' : status === 'paused' ? 'Paused' : 'Sacred Audio'} ·{' '}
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

              {/* Progress Bar */}
              <div className="relative h-1.5 w-full rounded-full bg-[#E5DDD0] overflow-hidden">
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
                    className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors whitespace-nowrap ${
                      voiceEnabled
                        ? 'bg-[#FFFFFF] dark:bg-[#12192B] border-[#1C1917] text-[#1C1917] dark:text-[#F5EDE0]'
                        : 'bg-[#F4EFE6] dark:bg-[#131B2E] border-[#D6CEBE] dark:border-[#344263] text-[#78716C] dark:text-[#8E877D]'
                    }`}
                  >
                    Vocal
                  </button>
                </div>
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
                    <div className="flex items-center gap-1 p-1 rounded-lg bg-[#E9E2D4]">
                      {(['All', 'Thottam', 'Stotrams', 'Aarathi'] as PlaylistCategory[]).map(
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
                            {cat}
                          </button>
                        )
                      )}
                    </div>

                    <div className="max-h-52 overflow-y-auto pr-1 space-y-1">
                      {filteredTracks.map((track) => {
                        const isActive = track.id === activeTrack.id;
                        return (
                          <button
                            key={track.id}
                            type="button"
                            onClick={() => selectTrack(track.id, true)}
                            style={isActive ? { borderColor: accentColor } : undefined}
                            className={`w-full text-left px-3 py-2 rounded-lg border transition-colors flex items-center justify-between gap-2 ${
                              isActive
                                ? 'bg-[#FFFFFF] dark:bg-[#12192B] shadow-xs'
                                : 'bg-transparent border-transparent hover:bg-[#FFFFFF]/70 dark:hover:bg-[#182138]/70'
                            }`}
                          >
                            <div className="min-w-0">
                              <p
                                className="font-serif text-[15px] font-semibold leading-tight truncate"
                                style={{ color: isActive ? accentColor : '#1C1917' }}
                              >
                                {track.title}
                              </p>
                              <p className="text-[10px] text-[#57534E] dark:text-[#ABA397] truncate tabular-nums">
                                {track.category} · {track.verses.length} verses · {track.raga}
                              </p>
                            </div>
                            {isActive && isPlaying ? (
                              <AudioReactiveWave
                                playing
                                accentColor={accentColor}
                                barCount={4}
                                heightClass="h-3.5"
                                barWidthClass="w-[2px]"
                              />
                            ) : (
                              <Play className="w-3 h-3 text-[#78716C] dark:text-[#8E877D] shrink-0" />
                            )}
                          </button>
                        );
                      })}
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
