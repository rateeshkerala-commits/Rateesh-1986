import { useMemo, useState } from 'react';
import {
  ExternalLink,
  Film,
  Languages,
  MessageSquarePlus,
  Music,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  buildYouTubeSearchUrl,
  DEVOTIONAL_MEDIA_CATEGORIES,
  DEVOTIONAL_VIDEO_LIBRARY,
  type DevotionalMediaCategory,
  type DevotionalVideoItem,
} from '../data/devotionalMediaData';
import { FORUM_SECTION_LABELS } from '../data/muchilotGuideData';
import { LANGUAGE_METADATA } from '../data/translations';
import type { RecitationPlayerControls } from '../hooks/useRecitationPlayer';
import { FORUM_LANGUAGES, type ForumLanguage } from '../lib/firebase';
import { languageToScript } from '../utils/indicTransliterator';
import { formatDurationMs, getEffectiveVerseDurationMs } from '../utils/recitationLogic';
import { buildYouTubeEmbedUrl, extractYouTubeVideoId } from '../utils/mediaHelpers';
import type { ForumThreadRecord } from './ForumView';

interface ForumMediaHubProps {
  recitation: RecitationPlayerControls;
  preferredLanguage: ForumLanguage;
  communityMediaThreads: ForumThreadRecord[];
  onStartSongThread: (payload: {
    stotramId: string;
    title: string;
    body: string;
    language: ForumLanguage;
  }) => void;
  onOpenCommunityThread: (thread: ForumThreadRecord) => void;
  onShareYouTubeVideo: () => void;
}

export function ForumMediaHub({
  recitation,
  preferredLanguage,
  communityMediaThreads,
  onStartSongThread,
  onOpenCommunityThread,
  onShareYouTubeVideo,
}: ForumMediaHubProps) {
  const [categoryFilter, setCategoryFilter] = useState<'All' | DevotionalMediaCategory>('All');
  const [selectedVideoId, setSelectedVideoId] = useState<string>(DEVOTIONAL_VIDEO_LIBRARY[0].id);
  const [imageErrorMap, setImageErrorMap] = useState<Record<string, boolean>>({});
  const [activeCommunityEmbedId, setActiveCommunityEmbedId] = useState<string | null>(null);

  const filteredVideos = useMemo(() => {
    if (categoryFilter === 'All') return DEVOTIONAL_VIDEO_LIBRARY;
    return DEVOTIONAL_VIDEO_LIBRARY.filter((v) => v.category === categoryFilter);
  }, [categoryFilter]);

  const activeVideo: DevotionalVideoItem = useMemo(() => {
    return (
      filteredVideos.find((v) => v.id === selectedVideoId) ??
      filteredVideos[0] ??
      DEVOTIONAL_VIDEO_LIBRARY[0]
    );
  }, [filteredVideos, selectedVideoId]);

  const isLinkedTrackActive = recitation.activeTrack.id === activeVideo.linkedStotramId;
  const isStagePlaying = isLinkedTrackActive && recitation.status === 'playing';
  const activeScript = languageToScript(recitation.scriptLanguage);

  const handlePlayVideoStage = (video: DevotionalVideoItem) => {
    setSelectedVideoId(video.id);
    if (recitation.activeTrack.id === video.linkedStotramId) {
      recitation.togglePlayPause();
    } else {
      recitation.selectTrack(video.linkedStotramId, true);
    }
  };

  const handleSelectVideoItem = (video: DevotionalVideoItem) => {
    setSelectedVideoId(video.id);
    if (recitation.activeTrack.id !== video.linkedStotramId) {
      recitation.selectTrack(video.linkedStotramId, false);
    }
  };

  const stageTrack = useMemo(() => {
    return (
      recitation.tracks.find((t) => t.id === activeVideo.linkedStotramId) ?? recitation.activeTrack
    );
  }, [recitation.tracks, recitation.activeTrack, activeVideo.linkedStotramId]);

  return (
    <div className="space-y-10">
      {/* Category Filter & Community Video CTA */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#E5DDD0] dark:border-[#26324E] pb-5">
        <div className="flex flex-wrap gap-1.5">
          {(['All', ...DEVOTIONAL_MEDIA_CATEGORIES] as const).map((cat) => {
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] shadow-xs'
                    : 'bg-[#F4EFE6] dark:bg-[#131B2E] border border-[#D6CEBE] dark:border-[#344263] text-[#44403C] dark:text-[#D1C6B5] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70'
                }`}
              >
                {cat === 'All' ? 'All Songs & Videos' : cat}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onShareYouTubeVideo}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#9B1C1C] text-[#FBF9F5] text-xs font-medium hover:bg-[#7F1D1D] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
        >
          <Film className="w-3.5 h-3.5" />
          Share Thottam Song or Video
        </button>
      </div>

      {/* Featured Visual Darshan & Lyrical Video Player */}
      <section
        aria-label="Sacred Visual Darshan and Devotional Video Stage"
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
      >
        {/* Left: Visual Darshan Stage + Transport Controls */}
        <div className="lg:col-span-7 rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] overflow-hidden shadow-xs flex flex-col">
          <div className="relative aspect-video bg-[#1C1917] dark:bg-[#253252] overflow-hidden">
            {!imageErrorMap[activeVideo.id] ? (
              <img
                src={activeVideo.visualImage}
                alt={activeVideo.visualCaption}
                referrerPolicy="no-referrer"
                onError={() =>
                  setImageErrorMap((prev) => ({ ...prev, [activeVideo.id]: true }))
                }
                className={`w-full h-full object-cover transition-transform duration-[9000ms] ease-out ${
                  isStagePlaying ? 'scale-110' : 'scale-100'
                }`}
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#292524] via-[#1C1917] to-[#451A03]" />
            )}

            {/* Measured Scrim for 4.5:1+ Lyric & Caption Contrast */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/30"
            />

            {/* Top Caption Strip */}
            <div className="absolute top-3 left-4 right-4 flex items-center justify-between gap-3 text-xs text-[#FDE68A]">
              <span className="font-medium truncate">{activeVideo.visualCaption}</span>
              <span className="text-[#FBF9F5]/80 tabular-nums shrink-0">
                {activeVideo.durationLabel}
              </span>
            </div>

            {/* Synchronized Lyric Overlay */}
            <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-5 space-y-2">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#FDE68A] font-semibold">
                {stageTrack.raga} · {LANGUAGE_METADATA[recitation.scriptLanguage].nativeLabel}
                {isLinkedTrackActive
                  ? ` · Stanza ${recitation.activeVerse.number} of ${stageTrack.verses.length}`
                  : ''}
              </p>

              <div className="space-y-0.5">
                {(isLinkedTrackActive
                  ? recitation.activeVerseNativeLines
                  : stageTrack.verses[0].lines
                ).map((line, i) => (
                  <p
                    key={i}
                    className="font-serif text-lg sm:text-2xl font-semibold text-[#FBF9F5] leading-snug drop-shadow-xs"
                  >
                    {line}
                  </p>
                ))}
              </div>

              {activeScript !== 'iast' && isLinkedTrackActive && (
                <p className="font-serif italic text-xs sm:text-sm text-[#FDE68A]/90 truncate">
                  {recitation.activeVerse.lines[0]}
                </p>
              )}

              <p className="text-xs sm:text-sm text-[#E7E5E4] leading-relaxed line-clamp-2">
                {isLinkedTrackActive
                  ? recitation.activeVerse.meaning
                  : stageTrack.verses[0].meaning}
              </p>

              {/* Progress Bar */}
              <div className="w-full h-1.5 rounded-full bg-white/20 dark:bg-[#12192B]/20 overflow-hidden pt-0">
                <div
                  className="h-full rounded-full bg-[#F59E0B] transition-all duration-150"
                  style={{
                    width: `${
                      isLinkedTrackActive ? Math.round(recitation.verseProgress * 100) : 0
                    }%`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Stage Details & Audio Controls */}
          <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between bg-[#FBF9F5] dark:bg-[#0C111E]">
            <div className="space-y-1.5">
              <p className="text-xs text-[#9B1C1C] dark:text-[#F87171] font-semibold">
                {activeVideo.category} · {activeVideo.language} · {activeVideo.traditionCredit}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                {activeVideo.title}
              </h2>
              <p className="text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">{activeVideo.description}</p>
            </div>

            {/* Playback & Language Bar */}
            <div className="pt-3 border-t border-[#E5DDD0] dark:border-[#26324E] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (!isLinkedTrackActive) {
                        recitation.selectTrack(activeVideo.linkedStotramId, true);
                      } else {
                        recitation.prevVerse();
                      }
                    }}
                    aria-label="Previous stanza"
                    className="p-2 rounded-lg border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 transition-colors"
                  >
                    <SkipBack className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handlePlayVideoStage(activeVideo)}
                    data-testid="forum-media-play"
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isStagePlaying
                        ? 'bg-[#9B1C1C] text-[#FBF9F5] hover:bg-[#7F1D1D]'
                        : 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] hover:bg-[#332E2A] dark:hover:bg-[#304067]'
                    }`}
                  >
                    {isStagePlaying ? (
                      <Pause className="w-3.5 h-3.5" />
                    ) : (
                      <Play className="w-3.5 h-3.5" />
                    )}
                    {isStagePlaying ? 'Pause Recitation' : 'Play With Lyrics & Tanpura'}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (!isLinkedTrackActive) {
                        recitation.selectTrack(activeVideo.linkedStotramId, true);
                      } else {
                        recitation.nextVerse();
                      }
                    }}
                    aria-label="Next stanza"
                    className="p-2 rounded-lg border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 transition-colors"
                  >
                    <SkipForward className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={recitation.toggleMute}
                    aria-label={recitation.muted ? 'Unmute audio' : 'Mute audio'}
                    className="p-2 rounded-lg border border-[#D6CEBE] dark:border-[#344263] text-[#44403C] dark:text-[#D1C6B5] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 transition-colors"
                  >
                    {recitation.muted || recitation.volume === 0 ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <Languages className="w-3.5 h-3.5 text-[#9B1C1C] dark:text-[#F87171]" aria-hidden="true" />
                  <select
                    aria-label="Lyrics display script"
                    value={recitation.scriptLanguage}
                    onChange={(e) =>
                      recitation.setScriptLanguage(e.target.value as ForumLanguage)
                    }
                    className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#F4EFE6] dark:bg-[#131B2E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
                  >
                    {FORUM_LANGUAGES.map((lang) => (
                      <option key={lang} value={lang}>
                        {lang} — {LANGUAGE_METADATA[lang].nativeLabel}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onStartSongThread({
                      stotramId: activeVideo.linkedStotramId,
                      title: activeVideo.discussionPromptTitle,
                      body: activeVideo.discussionPromptBody,
                      language: preferredLanguage,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#1C1917] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:bg-[#1C1917] hover:text-[#FBF9F5] transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageSquarePlus className="w-3.5 h-3.5" />
                  Discuss This Song in Forum
                </button>

                <a
                  href={buildYouTubeSearchUrl(activeVideo.youtubeSearchQuery)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6] dark:bg-[#131B2E] text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 hover:text-[#1C1917] dark:hover:text-[#FFFBEB] transition-colors whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#9B1C1C] dark:text-[#F87171]" />
                  Watch Classic Videos on YouTube
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Video & Darshan Program Selector */}
        <div className="lg:col-span-5 rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/85 dark:bg-[#12192B]/85 divide-y divide-[#E5DDD0] dark:divide-[#26324E] overflow-hidden shadow-xs flex flex-col">
          <div className="px-5 py-4 bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 border-b border-[#E5DDD0] dark:border-[#26324E]">
            <p className="text-xs uppercase tracking-wider text-[#9B1C1C] dark:text-[#F87171] font-semibold">
              Sacred Video &amp; Darshan Playlist
            </p>
            <p className="text-xs text-[#57534E] dark:text-[#ABA397] mt-0.5 tabular-nums">
              {filteredVideos.length} devotional features · Synchronized lyrics &amp; audio
            </p>
          </div>
          <div className="divide-y divide-[#E5DDD0] dark:divide-[#26324E] overflow-y-auto max-h-[540px]">
            {filteredVideos.map((vid, idx) => {
              const selected = vid.id === activeVideo.id;
              const playingThis =
                recitation.activeTrack.id === vid.linkedStotramId &&
                recitation.status === 'playing';
              return (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() => handleSelectVideoItem(vid)}
                  className={`w-full text-left p-4 transition-colors flex items-start gap-3.5 ${
                    selected ? 'bg-[#F4EFE6] dark:bg-[#131B2E]' : 'hover:bg-[#F4EFE6]/50 dark:hover:bg-[#1A243C]/50'
                  }`}
                >
                  <span
                    className={`text-xs font-semibold tabular-nums mt-1 shrink-0 ${
                      selected ? 'text-[#9B1C1C] dark:text-[#F87171]' : 'text-[#57534E] dark:text-[#ABA397]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="text-xs text-[#57534E] dark:text-[#ABA397]">
                      <span className="font-medium text-[#9B1C1C] dark:text-[#F87171]">{vid.category}</span> ·{' '}
                      {vid.language} · {vid.durationLabel}
                    </p>
                    <h3 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-snug">
                      {vid.title}
                    </h3>
                    <p className="text-xs text-[#57534E] dark:text-[#ABA397] line-clamp-1">{vid.subtitle}</p>
                  </div>
                  {playingThis && (
                    <span className="text-[11px] font-semibold text-[#9B1C1C] dark:text-[#F87171] shrink-0 mt-1">
                      Playing
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Complete Muchilot Bhagavathi & Devi Devotional Library */}
      <section aria-labelledby="devi-songs-heading" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#E5DDD0] dark:border-[#26324E] pb-4">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-1">
              Complete Thottam &amp; Devi Repertoire
            </p>
            <h2
              id="devi-songs-heading"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]"
            >
              All Muchilot Bhagavathi &amp; Devi Songs ({recitation.tracks.length})
            </h2>
          </div>
          <p className="text-xs text-[#57534E] dark:text-[#ABA397]">
            Play any chant directly or start a forum conversation around its meaning and regional
            melody.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recitation.tracks.map((track, idx) => {
            const isCurrent = recitation.activeTrack.id === track.id;
            const isPlaying = isCurrent && recitation.status === 'playing';
            const totalMs = track.verses.reduce(
              (sum, v) => sum + getEffectiveVerseDurationMs(v.baseDurationMs, recitation.speed),
              0
            );
            return (
              <article
                key={track.id}
                className={`rounded-2xl border p-5 transition-colors flex flex-col justify-between gap-4 ${
                  isCurrent
                    ? 'border-[#9B1C1C]/60 bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 shadow-xs'
                    : 'border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/85 dark:bg-[#12192B]/85'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#57534E] dark:text-[#ABA397]">
                    <span className="font-semibold text-[#9B1C1C] dark:text-[#F87171]">
                      {String(idx + 1).padStart(2, '0')} · {track.category}
                    </span>
                    <span className="tabular-nums">
                      {track.raga} · {track.verses.length}{' '}
                      {track.verses.length === 1 ? 'verse' : 'stanzas'} ·{' '}
                      {formatDurationMs(totalMs)}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    {track.title}
                  </h3>
                  <p className="text-xs text-[#9B1C1C] dark:text-[#F87171] font-serif">{track.sanskritTitle}</p>
                  <p className="text-xs sm:text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">
                    {track.traditionNote}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E5DDD0] dark:border-[#26324E]">
                  <button
                    type="button"
                    onClick={() => {
                      if (isCurrent) {
                        recitation.togglePlayPause();
                      } else {
                        recitation.selectTrack(track.id, true);
                      }
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isPlaying
                        ? 'bg-[#9B1C1C] text-[#FBF9F5]'
                        : 'bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] hover:bg-[#332E2A] dark:hover:bg-[#304067]'
                    }`}
                  >
                    {isPlaying ? (
                      <Pause className="w-3.5 h-3.5" />
                    ) : (
                      <Music className="w-3.5 h-3.5" />
                    )}
                    {isPlaying ? 'Pause' : isCurrent ? 'Resume' : 'Play Chant'}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onStartSongThread({
                        stotramId: track.id,
                        title: `Sharing ${track.title} — lyrics, raga & Kavu memories`,
                        body: `Amme Bhagavathi Saranam. Let us reflect on "${track.title}" (${track.raga}): ${track.traditionNote}`,
                        language: preferredLanguage,
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageSquarePlus className="w-3.5 h-3.5 text-[#9B1C1C] dark:text-[#F87171]" />
                    Discuss in Forum
                  </button>

                  <a
                    href={buildYouTubeSearchUrl(`${track.title} Muchilot Bhagavathi Devi devotional`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-[#57534E] dark:text-[#ABA397] hover:text-[#9B1C1C] dark:hover:text-[#FCA5A5] transition-colors whitespace-nowrap shrink-0"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    YouTube
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Community-Shared Songs & Videos from Forum Threads */}
      <section aria-labelledby="community-shared-media-heading" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#E5DDD0] dark:border-[#26324E] pb-4">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-1">
              Community Devotional Wall
            </p>
            <h2
              id="community-shared-media-heading"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]"
            >
              Devotional Songs &amp; Videos Shared by Devotees
            </h2>
          </div>
          <button
            type="button"
            onClick={onShareYouTubeVideo}
            className="text-xs font-medium text-[#9B1C1C] dark:text-[#F87171] hover:underline self-start sm:self-auto"
          >
            + Post a YouTube video or song to the forum
          </button>
        </div>

        {communityMediaThreads.length === 0 ? (
          <div className="rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/70 dark:bg-[#131B2E]/70 p-8 text-center space-y-3">
            <p className="font-serif text-xl text-[#1C1917] dark:text-[#F5EDE0]">
              Share the next Thottam Pattu or Kaliyattam video
            </p>
            <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#ABA397] max-w-xl mx-auto">
              Devotees can attach any Devi stotram or YouTube link when starting a forum thread so
              fellow community members across all 12 languages can listen, watch, and reflect
              together.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {communityMediaThreads.map((thread) => {
              const ytId = thread.mediaUrl ? extractYouTubeVideoId(thread.mediaUrl) : null;
              const linkedTrack = thread.stotramId
                ? recitation.tracks.find((t) => t.id === thread.stotramId)
                : null;
              const showingVideo = activeCommunityEmbedId === thread.id;

              return (
                <article
                  key={thread.id}
                  className="rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/85 dark:bg-[#12192B]/85 p-5 space-y-3 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E] dark:text-[#ABA397]">
                    <span>
                      <strong className="text-[#9B1C1C] dark:text-[#F87171]">
                        {FORUM_SECTION_LABELS[thread.section] ?? thread.section}
                      </strong>{' '}
                      · {thread.language} · {thread.authorName}
                    </span>
                    <span className="tabular-nums">{thread.replyCount} replies</span>
                  </div>

                  <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    {thread.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#44403C] dark:text-[#D1C6B5] line-clamp-2">{thread.body}</p>

                  {ytId && showingVideo && (
                    <div className="aspect-video rounded-xl overflow-hidden border border-[#D6CEBE] dark:border-[#344263] bg-[#1C1917] dark:bg-[#253252]">
                      <iframe
                        title={thread.title}
                        src={buildYouTubeEmbedUrl(ytId)}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full border-0"
                      />
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E5DDD0] dark:border-[#26324E]">
                    {ytId && (
                      <button
                        type="button"
                        onClick={() =>
                          setActiveCommunityEmbedId(showingVideo ? null : thread.id)
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] text-xs font-medium hover:bg-[#332E2A] dark:hover:bg-[#304067] transition-colors"
                      >
                        <Film className="w-3.5 h-3.5" />
                        {showingVideo ? 'Hide Video' : 'Watch Video'}
                      </button>
                    )}

                    {linkedTrack && (
                      <button
                        type="button"
                        onClick={() => recitation.selectTrack(linkedTrack.id, true)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#9B1C1C] text-[#FBF9F5] text-xs font-medium hover:bg-[#7F1D1D] transition-colors"
                      >
                        <Music className="w-3.5 h-3.5" />
                        Play {linkedTrack.title.split('(')[0].trim()}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onOpenCommunityThread(thread)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6] dark:bg-[#131B2E] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 transition-colors"
                    >
                      Open Discussion
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
