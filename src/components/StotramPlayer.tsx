import {
  ArrowUpRight,
  Languages,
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
import { getUiStrings, LANGUAGE_METADATA } from '../data/translations';
import type { RecitationPlayerControls } from '../hooks/useRecitationPlayer';
import { FORUM_LANGUAGES, type ForumLanguage } from '../lib/firebase';
import { languageToScript, transliterateIast } from '../utils/indicTransliterator';
import type { ChantVoiceName } from '../utils/recitationAudio';
import { AudioReactiveWave } from './AudioReactiveWave';
import {
  formatDurationMs,
  getEffectiveVerseDurationMs,
  getRepeatModeLabel,
  JAPA_TARGET,
  PLAYBACK_SPEEDS,
  type RepeatMode,
} from '../utils/recitationLogic';

const REPEAT_OPTIONS: { id: RepeatMode; label: string }[] = [
  { id: 'off', label: 'Repeat Off' },
  { id: 'track', label: 'Repeat Track' },
  { id: 'verse', label: 'Repeat Verse' },
  { id: 'japa-108', label: '108× Japa' },
];

function HarmonicBars({ playing }: { playing: boolean }) {
  return (
    <AudioReactiveWave
      playing={playing}
      accentColor="#9B1C1C"
      barCount={5}
      heightClass="h-4"
      barWidthClass="w-[2.5px]"
    />
  );
}

interface StotramPlayerProps {
  player: RecitationPlayerControls;
}

export function StotramPlayer({ player }: StotramPlayerProps) {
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
    verseProgress,
    verseElapsedMs,
    verseDurationMs,
    droneEnabled,
    talaEnabled,
    voiceEnabled,
    voicePersona,
    voiceMode,
    voiceLoading,
    voiceError,
    voiceNoticeKind,
    hasSpeechVoices,
    scriptLanguage,
    showTransliteration,
    volume,
    muted,
    selectTrack,
    selectVerse,
    togglePlayPause,
    stop,
    nextVerse,
    prevVerse,
    retryAiVoice,
    setRepeatMode,
    setSpeed,
    setDroneEnabled,
    setTalaEnabled,
    setVoiceEnabled,
    setVoicePersona,
    setScriptLanguage,
    setShowTransliteration,
    setVolume,
    toggleMute,
  } = player;

  const activeScript = languageToScript(scriptLanguage);
  const scriptMeta = LANGUAGE_METADATA[scriptLanguage];

  const totalTrackDurationMs = activeTrack.verses.reduce(
    (sum, v) => sum + getEffectiveVerseDurationMs(v.baseDurationMs, speed),
    0
  );

  const playButtonLabel =
    status === 'playing' ? 'Pause' : status === 'paused' ? 'Resume' : 'Play Recitation';

  const voiceBadgeText = !voiceEnabled
    ? 'Instrumental Shruti & Gamaka'
    : voiceLoading
    ? 'Preparing Indian Chant...'
    : voiceMode === 'ai-indian'
    ? 'Indian AI Voice + Tanpura'
    : voiceMode === 'browser-indian'
    ? 'Indian Voice Synthesis'
    : hasSpeechVoices
    ? 'Carnatic Shruti & Gamaka'
    : 'Tanpura & Raga Accompaniment';

  return (
    <section
      id="sec-recitation"
      aria-labelledby="recitation-heading"
      className="scroll-mt-24 rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/80 dark:bg-[#131B2E]/80 shadow-[0_12px_36px_-18px_rgba(28,25,23,0.14)] p-5 sm:p-8 space-y-8"
    >
      {/* Header */}
      <div className="border-b border-[#D6CEBE] dark:border-[#344263] pb-6 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs uppercase tracking-[0.16em] text-[#9B1C1C] dark:text-[#F87171] font-semibold">
            Section 00 · Sacred Thottam &amp; Devi Stotrams
          </p>
          <p className="text-xs text-[#57534E] dark:text-[#ABA397] tabular-nums">
            {tracks.length} Traditional Chants
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            {activeTrack.raga}
          </p>
        </div>
        <h2
          id="recitation-heading"
          className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] text-balance"
        >
          Muchilot Thottam &amp; Devi Recitation Player
        </h2>
        <p className="text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed max-w-2xl">
          Recite Muchilot Bhagavathi invocations and Devi stotrams verse by verse in authentic
          Indian pronunciation with 4-string Tanpura shruti drone, Carnatic gamaka raga phrasing,
          Manjira tala cymbals, and 12 Indian script displays.
        </p>

        {/* Script Selector & IAST Toggle */}
        <div className="pt-2 flex flex-wrap items-center gap-2.5">
          <label
            htmlFor="player-script-select"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#44403C] dark:text-[#D1C6B5]"
          >
            <Languages className="w-3.5 h-3.5 text-[#9B1C1C] dark:text-[#F87171]" />
            Display Script:
          </label>
          <select
            id="player-script-select"
            aria-label="Stotram script language"
            value={scriptLanguage}
            onChange={(e) => setScriptLanguage(e.target.value as ForumLanguage)}
            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
          >
            {FORUM_LANGUAGES.map((lang) => (
              <option key={lang} value={lang}>
                {lang} — {LANGUAGE_METADATA[lang].nativeLabel}
              </option>
            ))}
          </select>

          <button
            type="button"
            aria-pressed={scriptLanguage === 'Malayalam'}
            onClick={() => setScriptLanguage(scriptLanguage === 'Malayalam' ? 'English' : 'Malayalam')}
            className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              scriptLanguage === 'Malayalam'
                ? 'bg-[#9B1C1C] border-[#9B1C1C] text-[#FBF9F5]'
                : 'bg-[#FBF9F5] dark:bg-[#0C111E] border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70'
            }`}
          >
            {scriptLanguage === 'Malayalam' ? 'മലയാളം ലിപി ✓' : 'Read in മലയാളം'}
          </button>

          {activeScript !== 'iast' && (
            <button
              type="button"
              aria-pressed={showTransliteration}
              onClick={() => setShowTransliteration(!showTransliteration)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                showTransliteration
                  ? 'bg-[#1C1917] dark:bg-[#253252] border-[#1C1917] text-[#FBF9F5]'
                  : 'bg-[#FBF9F5] dark:bg-[#0C111E] border-[#D6CEBE] dark:border-[#344263] text-[#57534E] dark:text-[#ABA397] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70'
              }`}
            >
              IAST Subtitles: {showTransliteration ? 'On' : 'Off'}
            </button>
          )}
        </div>
      </div>

      {/* Track Selector List */}
      <div className="space-y-2.5">
        <p className="text-xs uppercase tracking-wider font-semibold text-[#57534E] dark:text-[#ABA397]">
          Select Stotram or Mantra
        </p>
        <div
          role="tablist"
          aria-label="Muchilot Bhagavathi Thottams and Devi Stotrams"
          className="rounded-xl overflow-hidden divide-y divide-[#E5DDD0] dark:divide-[#26324E] border border-[#E5DDD0] dark:border-[#26324E] bg-[#FBF9F5] dark:bg-[#0C111E]"
        >
          {tracks.map((track, idx) => {
            const selected = track.id === activeTrack.id;
            const trackTotalMs = track.verses.reduce(
              (sum, v) => sum + getEffectiveVerseDurationMs(v.baseDurationMs, speed),
              0
            );
            return (
              <button
                key={track.id}
                role="tab"
                aria-selected={selected}
                type="button"
                onClick={() => selectTrack(track.id, false)}
                className={`w-full px-4 py-3.5 text-left transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 ${
                  selected
                    ? 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5]'
                    : 'bg-[#FBF9F5] dark:bg-[#0C111E] text-[#1C1917] dark:text-[#F5EDE0] hover:bg-[#F4EFE6] dark:hover:bg-[#1A243C]'
                }`}
              >
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 min-w-0">
                  <span
                    className={`text-xs font-medium tabular-nums shrink-0 ${
                      selected ? 'text-[#FDE68A]' : 'text-[#9B1C1C] dark:text-[#F87171]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')} · {track.category}
                  </span>
                  <span className="font-serif text-lg font-semibold leading-snug">
                    {track.title}
                  </span>
                </div>
                <span
                  className={`text-xs tabular-nums shrink-0 ${
                    selected ? 'text-[#D6CEBE]' : 'text-[#57534E] dark:text-[#ABA397]'
                  }`}
                >
                  {track.verses.length} {track.verses.length === 1 ? 'verse' : 'stanzas'} ·{' '}
                  {formatDurationMs(trackTotalMs)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Track Console */}
      <div
        className={`rounded-xl border bg-[#FBF9F5] dark:bg-[#0C111E] p-5 sm:p-6 space-y-6 transition-all duration-300 ${
          status === 'playing'
            ? 'border-[#9B1C1C]/55 shadow-[0_12px_30px_-14px_rgba(155,28,28,0.24)]'
            : 'border-[#D6CEBE] dark:border-[#344263] shadow-xs'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 border-b border-[#E5DDD0] dark:border-[#26324E] pb-5">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#9B1C1C] dark:text-[#F87171] font-medium">
              <span>{activeTrack.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activeTrack.raga}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                Stanza {(verseIndex + 1).toString().padStart(2, '0')} of{' '}
                {activeTrack.verses.length.toString().padStart(2, '0')}
              </span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
              {activeTrack.title}
            </h3>
            <p className="text-sm text-[#57534E] dark:text-[#ABA397] leading-relaxed max-w-3xl">
              {activeTrack.traditionNote}
            </p>
          </div>

          <div className="text-left lg:text-right shrink-0 space-y-1">
            <p className="text-sm font-serif text-[#9B1C1C] dark:text-[#F87171]">{activeTrack.sanskritTitle}</p>
            <p className="text-xs text-[#57534E] dark:text-[#ABA397] tabular-nums">
              {scriptMeta.scriptLabel}
              <span aria-hidden="true" className="mx-1.5">
                ·
              </span>
              Cycle {formatDurationMs(totalTrackDurationMs)}
              {repeatMode === 'japa-108' && (
                <>
                  {' '}
                  · Japa {japaCount} / {JAPA_TARGET}
                </>
              )}
              {repeatMode !== 'japa-108' && cycleCount > 0 && (
                <> · Repeated {cycleCount}×</>
              )}
            </p>
          </div>
        </div>

        {/* Live Current Verse Spotlight & Progress Bar */}
        <div className="rounded-xl p-4 sm:p-5 bg-gradient-to-br from-[#F4EFE6]/90 to-[#EFE7D8]/60 border border-[#E5DDD0] dark:border-[#26324E] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E] dark:text-[#ABA397] tabular-nums">
            <span className="inline-flex items-center gap-2 font-semibold text-[#9B1C1C] dark:text-[#F87171]">
              <HarmonicBars playing={status === 'playing'} />
              {status === 'playing'
                ? 'Reciting Now'
                : status === 'paused'
                ? 'Paused'
                : 'Ready to Recite'}{' '}
              · Stanza {activeVerse.number.toString().padStart(2, '0')}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[11px] font-medium text-[#44403C] dark:text-[#D1C6B5]">
                {voiceLoading && <Loader2 className="w-3 h-3 animate-spin text-[#9B1C1C] dark:text-[#F87171]" />}
                {voiceBadgeText}
              </span>
              <span>
                {formatDurationMs(verseElapsedMs)} / {formatDurationMs(verseDurationMs)}
              </span>
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeTrack.id}-${activeVerse.number}-${scriptLanguage}`}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-2.5"
            >
              <div className="space-y-1">
                {activeVerseNativeLines.map((line, i) => (
                  <p
                    key={i}
                    className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-snug"
                  >
                    {line}
                  </p>
                ))}
              </div>
              {activeScript !== 'iast' && showTransliteration && (
                <div className="space-y-0.5 pt-0.5">
                  {activeVerse.lines.map((line, i) => (
                    <p
                      key={i}
                      className="font-serif italic text-sm text-[#9B1C1C] dark:text-[#F87171] leading-snug"
                    >
                      {line}
                    </p>
                  ))}
                </div>
              )}
              <p className="text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">{activeVerse.meaning}</p>
            </motion.div>
          </AnimatePresence>

          {voiceError && (
            <div
              role="status"
              data-testid="player-voice-notice"
              className={`flex flex-wrap items-center justify-between gap-2 text-xs rounded-lg px-3 py-2 border ${
                voiceNoticeKind === 'quota'
                  ? 'text-[#78350F] bg-[#FEF3C7]/70 border-[#D97706]/35'
                  : 'text-[#9A3412] bg-[#FEF2F2] dark:bg-[#2F1419] border-[#FECACA] dark:border-[#7F2A35]'
              }`}
            >
              <span className="leading-relaxed">{voiceError}</span>
              <button
                type="button"
                onClick={retryAiVoice}
                className="px-2.5 py-1 rounded-md border border-current/30 font-medium hover:bg-black/5 transition-colors whitespace-nowrap shrink-0"
              >
                Retry AI Voice
              </button>
            </div>
          )}

          <div
            role="progressbar"
            aria-label="Current stanza playback progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(verseProgress * 100)}
            className="w-full h-2 rounded-full bg-[#E5DDD0] overflow-hidden"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#9B1C1C] to-[#D97706] transition-all duration-150"
              style={{ width: `${Math.round(verseProgress * 100)}%` }}
            />
          </div>
        </div>

        {/* Cleanly Organized Controls */}
        <div className="space-y-3.5 pt-1">
          {/* Row 1: Primary Transport & Volume */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={prevVerse}
                aria-label="Previous stanza"
                className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 transition-colors whitespace-nowrap shrink-0"
              >
                <SkipBack className="w-4 h-4" />
                Prev
              </button>

              <button
                type="button"
                onClick={togglePlayPause}
                data-testid="player-play-pause"
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-medium shadow-xs transition-colors whitespace-nowrap shrink-0 ${
                  status === 'playing'
                    ? 'bg-[#9B1C1C] text-[#FBF9F5] hover:bg-[#7F1D1D]'
                    : 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] hover:bg-[#332E2A] dark:hover:bg-[#304067]'
                }`}
              >
                {status === 'playing' ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
                {playButtonLabel}
              </button>

              <button
                type="button"
                onClick={nextVerse}
                aria-label="Next stanza"
                className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 transition-colors whitespace-nowrap shrink-0"
              >
                Next
                <SkipForward className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={stop}
                disabled={status === 'idle' && verseIndex === 0 && verseElapsedMs === 0}
                aria-label="Stop and reset recitation"
                className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] hover:border-[#1C1917] dark:hover:border-[#FCD34D]/60 disabled:opacity-45 transition-colors whitespace-nowrap shrink-0"
              >
                <Square className="w-3.5 h-3.5" />
                Stop
              </button>
            </div>

            {/* Volume Control */}
            <div className="flex items-center gap-2.5 text-xs shrink-0">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? 'Unmute audio' : 'Mute audio'}
                className="p-2 rounded-lg border border-[#D6CEBE] dark:border-[#344263] text-[#44403C] dark:text-[#D1C6B5] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 transition-colors"
              >
                {muted || volume === 0 ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>
              <label htmlFor="recitation-volume" className="text-[#57534E] dark:text-[#ABA397] font-medium sr-only">
                Volume
              </label>
              <input
                id="recitation-volume"
                type="range"
                min={0}
                max={100}
                value={muted ? 0 : Math.round(volume * 100)}
                onChange={(e) => setVolume(Number(e.target.value) / 100)}
                className="w-24 accent-[#9B1C1C]"
              />
              <span className="tabular-nums text-[#57534E] dark:text-[#ABA397] w-9 text-right">
                {muted ? '0%' : `${Math.round(volume * 100)}%`}
              </span>
            </div>
          </div>

          {/* Row 2: Repeat Mode Segmented Bar */}
          <div className="pt-3 border-t border-[#E5DDD0] dark:border-[#26324E] flex flex-col gap-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                role="group"
                aria-label="Repeat controls"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#EFE9DD] dark:bg-[#1A243C] border border-[#E5DDD0] dark:border-[#26324E]"
              >
                {REPEAT_OPTIONS.map((opt) => {
                  const active = repeatMode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setRepeatMode(opt.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] shadow-xs'
                          : 'text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB]'
                      }`}
                    >
                      {opt.id === 'verse' ? (
                        <Repeat1 className="w-3.5 h-3.5" />
                      ) : (
                        <Repeat className="w-3.5 h-3.5" />
                      )}
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1">
                <span className="text-[#57534E] dark:text-[#ABA397] font-medium mr-1">Tempo:</span>
                {PLAYBACK_SPEEDS.map((spd) => {
                  const active = speed === spd;
                  return (
                    <button
                      key={spd}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSpeed(spd)}
                      className={`px-2.5 py-1.5 rounded-lg border tabular-nums font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#9B1C1C] border-[#9B1C1C] text-[#FBF9F5]'
                          : 'bg-[#FBF9F5] dark:bg-[#0C111E] border-[#D6CEBE] dark:border-[#344263] text-[#44403C] dark:text-[#D1C6B5] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70'
                      }`}
                    >
                      {spd}×
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Row 3: Indianized Accompaniment & Chant Voice Controls */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                aria-pressed={droneEnabled}
                onClick={() => setDroneEnabled(!droneEnabled)}
                className={`px-3 py-1.5 rounded-lg border font-medium transition-colors whitespace-nowrap shrink-0 ${
                  droneEnabled
                    ? 'bg-[#1C1917] dark:bg-[#253252] border-[#1C1917] text-[#FBF9F5]'
                    : 'bg-[#FBF9F5] dark:bg-[#0C111E] border-[#D6CEBE] dark:border-[#344263] text-[#57534E] dark:text-[#ABA397] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70'
                }`}
              >
                Tanpura Shruti: {droneEnabled ? 'On' : 'Off'}
              </button>

              <button
                type="button"
                aria-pressed={talaEnabled}
                onClick={() => setTalaEnabled(!talaEnabled)}
                className={`px-3 py-1.5 rounded-lg border font-medium transition-colors whitespace-nowrap shrink-0 ${
                  talaEnabled
                    ? 'bg-[#1C1917] dark:bg-[#253252] border-[#1C1917] text-[#FBF9F5]'
                    : 'bg-[#FBF9F5] dark:bg-[#0C111E] border-[#D6CEBE] dark:border-[#344263] text-[#57534E] dark:text-[#ABA397] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70'
                }`}
              >
                Tala Cymbals: {talaEnabled ? 'On' : 'Off'}
              </button>

              <button
                type="button"
                aria-pressed={voiceEnabled}
                onClick={() => setVoiceEnabled(!voiceEnabled)}
                className={`px-3 py-1.5 rounded-lg border font-medium transition-colors whitespace-nowrap shrink-0 ${
                  voiceEnabled
                    ? 'bg-[#1C1917] dark:bg-[#253252] border-[#1C1917] text-[#FBF9F5]'
                    : 'bg-[#FBF9F5] dark:bg-[#0C111E] border-[#D6CEBE] dark:border-[#344263] text-[#57534E] dark:text-[#ABA397] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70'
                }`}
              >
                Indian Chant Voice: {voiceEnabled ? 'On' : 'Off'}
              </button>

              {voiceEnabled && (
                <div className="inline-flex items-center gap-1.5">
                  <label htmlFor="chant-voice-select" className="text-[#57534E] dark:text-[#ABA397] font-medium">
                    Persona:
                  </label>
                  <select
                    id="chant-voice-select"
                    aria-label="Chant voice persona"
                    value={voicePersona}
                    onChange={(e) => setVoicePersona(e.target.value as ChantVoiceName)}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                  >
                    <option value="Charon">Priest (Deep Resonance)</option>
                    <option value="Kore">Serene (Gentle Lullaby)</option>
                  </select>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Synchronized Stanza Index */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
            Stanzas &amp; Meanings
          </h3>
          <span className="text-xs text-[#57534E] dark:text-[#ABA397]">
            Click any stanza to recite from that verse · Active mode: {getRepeatModeLabel(repeatMode)}
          </span>
        </div>

        <div className="rounded-xl overflow-hidden divide-y divide-[#E5DDD0] dark:divide-[#26324E] border border-[#E5DDD0] dark:border-[#26324E] bg-[#FBF9F5] dark:bg-[#0C111E]">
          {activeTrack.verses.map((verse, idx) => {
            const isCurrent = idx === verseIndex;
            const renderedLines =
              activeScript === 'iast'
                ? verse.lines
                : verse.lines.map((line) => transliterateIast(line, activeScript));
            return (
              <button
                key={verse.number}
                type="button"
                onClick={() => selectVerse(idx, true)}
                aria-current={isCurrent ? 'step' : undefined}
                className={`w-full text-left p-4 sm:p-5 transition-colors flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-5 ${
                  isCurrent
                    ? 'bg-[#F4EFE6] dark:bg-[#131B2E]'
                    : 'bg-[#FBF9F5] dark:bg-[#0C111E] hover:bg-[#F4EFE6]/50 dark:hover:bg-[#1A243C]/50'
                }`}
              >
                <div className="flex items-center justify-between sm:flex-col sm:items-start gap-1 shrink-0 sm:w-24">
                  <span
                    className={`text-xs font-semibold tabular-nums ${
                      isCurrent ? 'text-[#9B1C1C] dark:text-[#F87171]' : 'text-[#57534E] dark:text-[#ABA397]'
                    }`}
                  >
                    Stanza {verse.number.toString().padStart(2, '0')}
                  </span>
                  {isCurrent && (
                    <span className="text-[11px] font-medium text-[#9B1C1C] dark:text-[#F87171]">
                      {status === 'playing'
                        ? 'Reciting'
                        : status === 'paused'
                        ? 'Paused'
                        : 'Selected'}
                    </span>
                  )}
                </div>

                <div className="space-y-2 flex-1">
                  <div className="space-y-0.5">
                    {renderedLines.map((line, lIdx) => (
                      <p
                        key={lIdx}
                        className={`font-serif text-lg sm:text-xl leading-snug ${
                          isCurrent
                            ? 'font-semibold text-[#1C1917] dark:text-[#F5EDE0]'
                            : 'font-medium text-[#292524] dark:text-[#EAE0D0]'
                        }`}
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                  {activeScript !== 'iast' && showTransliteration && (
                    <div className="space-y-0.5">
                      {verse.lines.map((line, lIdx) => (
                        <p key={lIdx} className="font-serif italic text-xs text-[#9B1C1C] dark:text-[#F87171]">
                          {line}
                        </p>
                      ))}
                    </div>
                  )}
                  <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#ABA397] leading-relaxed">
                    {verse.meaning}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <p className="text-xs text-[#57534E] dark:text-[#ABA397] leading-relaxed pt-1">
          Out of respect for traditional Thottam Pattu artists, hereditary Kolakkarans, and local
          Kavus, this player pairs Indianized Sanskrit/Malayalam vocal synthesis with Tanpura
          shruti drone, Carnatic gamaka phrasing, and Manjira tala accompaniment for quiet study
          and daily prayer.
        </p>
      </div>
    </section>
  );
}

interface CompactRecitationBarProps {
  player: RecitationPlayerControls;
  onOpenFullPlayer: () => void;
  heading?: string;
}

export function CompactRecitationBar({
  player,
  onOpenFullPlayer,
  heading,
}: CompactRecitationBarProps) {
  const {
    tracks,
    activeTrack,
    activeVerseNativeLines,
    verseIndex,
    status,
    repeatMode,
    japaCount,
    verseProgress,
    voiceLoading,
    scriptLanguage,
    selectTrack,
    togglePlayPause,
    prevVerse,
    nextVerse,
    setRepeatMode,
  } = player;

  const ui = getUiStrings(scriptLanguage);
  const resolvedHeading = heading ?? ui.recitationHeading;

  const playLabel =
    status === 'playing' ? 'Pause' : status === 'paused' ? 'Resume' : 'Play';

  return (
    <section
      aria-label={resolvedHeading}
      className={`rounded-2xl border bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 p-5 sm:p-6 space-y-4 transition-all duration-300 ${
        status === 'playing'
          ? 'border-[#9B1C1C]/55 shadow-[0_12px_30px_-14px_rgba(155,28,28,0.22)]'
          : 'border-[#D6CEBE] dark:border-[#344263] shadow-xs'
      }`}
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#D6CEBE] dark:border-[#344263] pb-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#9B1C1C] dark:text-[#F87171] font-semibold uppercase tracking-wider">
            <HarmonicBars playing={status === 'playing'} />
            <span>{resolvedHeading}</span>
            <span aria-hidden="true">·</span>
            <span>{activeTrack.raga}</span>
            <span aria-hidden="true">·</span>
            <span>{LANGUAGE_METADATA[scriptLanguage].nativeLabel}</span>
            {repeatMode === 'japa-108' && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  Japa {japaCount}/{JAPA_TARGET}
                </span>
              </>
            )}
          </div>
          <p className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
            {activeTrack.title}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="compact-stotram-select" className="sr-only">
            Choose stotram or mantra
          </label>
          <select
            id="compact-stotram-select"
            value={activeTrack.id}
            onChange={(e) => selectTrack(e.target.value, status === 'playing')}
            className="px-3 py-2 rounded-lg text-xs font-medium bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
          >
            {tracks.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={onOpenFullPlayer}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#1C1917] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:bg-[#1C1917] hover:text-[#FBF9F5] transition-colors whitespace-nowrap shrink-0"
          >
            {ui.openFullPlayer}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-6 space-y-1.5">
          <div className="flex items-center gap-2 text-xs text-[#57534E] dark:text-[#ABA397] tabular-nums">
            <HarmonicBars playing={status === 'playing'} />
            <span>
              Stanza {(verseIndex + 1).toString().padStart(2, '0')} of{' '}
              {activeTrack.verses.length.toString().padStart(2, '0')}{' '}
              <span aria-hidden="true" className="mx-1">
                ·
              </span>{' '}
              {voiceLoading
                ? 'Preparing Indian Chant...'
                : status === 'playing'
                ? 'Reciting'
                : status === 'paused'
                ? 'Paused'
                : 'Ready'}
            </span>
          </div>
          <p className="font-serif text-lg sm:text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] truncate">
            {activeVerseNativeLines[0]}
          </p>
          <div className="w-full h-1.5 rounded-full bg-[#E5DDD0] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#9B1C1C] to-[#D97706] transition-all duration-150"
              style={{
                width: `${Math.round(verseProgress * 100)}%`,
                boxShadow:
                  status === 'playing' ? '0 0 10px rgba(155, 28, 28, 0.55)' : undefined,
              }}
            />
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-wrap items-center lg:justify-end gap-2">
          <button
            type="button"
            onClick={prevVerse}
            aria-label="Previous stanza"
            className="p-2.5 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 transition-colors"
          >
            <SkipBack className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={togglePlayPause}
            data-testid="compact-play-pause"
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium shadow-xs transition-colors whitespace-nowrap shrink-0 ${
              status === 'playing'
                ? 'bg-[#9B1C1C] text-[#FBF9F5] hover:bg-[#7F1D1D]'
                : 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] hover:bg-[#332E2A] dark:hover:bg-[#304067]'
            }`}
          >
            {status === 'playing' ? (
              <Pause className="w-3.5 h-3.5" />
            ) : (
              <Play className="w-3.5 h-3.5" />
            )}
            {playLabel}
          </button>

          <button
            type="button"
            onClick={nextVerse}
            aria-label="Next stanza"
            className="p-2.5 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 transition-colors"
          >
            <SkipForward className="w-4 h-4" />
          </button>

          <div
            role="group"
            aria-label="Quick repeat mode"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#EFE9DD] dark:bg-[#1A243C] border border-[#D6CEBE] dark:border-[#344263]"
          >
            {REPEAT_OPTIONS.map((opt) => {
              const active = repeatMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setRepeatMode(opt.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5]'
                      : 'text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB]'
                  }`}
                >
                  {opt.id === 'off'
                    ? 'Off'
                    : opt.id === 'track'
                    ? 'Track'
                    : opt.id === 'verse'
                    ? 'Verse'
                    : '108×'}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

