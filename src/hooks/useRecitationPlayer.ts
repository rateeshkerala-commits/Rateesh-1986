import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { STOTRAM_TRACKS, type StotramTrack, type StotramVerse } from '../data/stotramData';
import { LANGUAGE_METADATA } from '../data/translations';
import type { ForumLanguage } from '../lib/firebase';
import { languageToScript, transliterateIast } from '../utils/indicTransliterator';
import {
  recitationAudio,
  type ChantVoiceName,
  type VoiceNoticeKind,
} from '../utils/recitationAudio';
import {
  advanceRecitationOnVerseEnd,
  getEffectiveVerseDurationMs,
  stepVerseIndex,
  type PlaybackSpeed,
  type PlaybackStatus,
  type RecitationState,
  type RepeatMode,
} from '../utils/recitationLogic';

export type RecitationVoiceMode = 'ai-indian' | 'browser-indian' | 'instrumental';

export interface CustomAudioSource {
  src: string;
  label: string;
  kind: 'file' | 'url';
  license?: string;
  sourcePageUrl?: string;
  isBuiltIn?: boolean;
}

export interface OpenAudioSearchResult {
  id: string;
  title: string;
  creator: string;
  license: string;
  licenseUrl: string;
  duration: string;
  sizeMb: number | null;
  audioUrl: string;
  sourcePageUrl: string;
}

export type SleepTimerMinutes = 0 | 15 | 30 | 60;

const CUSTOM_AUDIO_URLS_KEY = 'sacred_audio_custom_urls_v1';
const DISABLED_BUILTIN_KEY = 'sacred_audio_disabled_builtin_v1';
const FAVORITES_KEY = 'sacred_audio_favorites_v1';

function loadFavoriteTrackIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

function isValidHttpsAudioUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw.trim());
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function loadSavedAudioUrls(): Record<string, CustomAudioSource> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(CUSTOM_AUDIO_URLS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, CustomAudioSource>;
    const clean: Record<string, CustomAudioSource> = {};
    for (const [trackId, entry] of Object.entries(parsed)) {
      if (entry && entry.kind === 'url' && typeof entry.src === 'string' && isValidHttpsAudioUrl(entry.src)) {
        clean[trackId] = {
          src: entry.src.trim(),
          label: typeof entry.label === 'string' && entry.label.trim() ? entry.label.trim() : 'Linked MP3',
          kind: 'url',
          license: typeof entry.license === 'string' ? entry.license : undefined,
          sourcePageUrl:
            typeof entry.sourcePageUrl === 'string' && isValidHttpsAudioUrl(entry.sourcePageUrl)
              ? entry.sourcePageUrl
              : undefined,
        };
      }
    }
    return clean;
  } catch {
    return {};
  }
}

function loadDisabledBuiltIns(): Record<string, boolean> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(DISABLED_BUILTIN_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, boolean>;
    const clean: Record<string, boolean> = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (v === true) clean[k] = true;
    }
    return clean;
  } catch {
    return {};
  }
}

export interface RecitationPlayerControls {
  tracks: StotramTrack[];
  activeTrack: StotramTrack;
  activeVerse: StotramVerse;
  activeVerseNativeLines: string[];
  verseIndex: number;
  status: PlaybackStatus;
  repeatMode: RepeatMode;
  speed: PlaybackSpeed;
  cycleCount: number;
  japaCount: number;
  verseProgress: number;
  verseElapsedMs: number;
  verseDurationMs: number;
  droneEnabled: boolean;
  talaEnabled: boolean;
  voiceEnabled: boolean;
  voicePersona: ChantVoiceName;
  voiceMode: RecitationVoiceMode;
  voiceLoading: boolean;
  voiceError: string | null;
  voiceNoticeKind: VoiceNoticeKind;
  hasSpeechVoices: boolean;
  scriptLanguage: ForumLanguage;
  showTransliteration: boolean;
  volume: number;
  muted: boolean;
  continuousMode: boolean;
  customAudioSources: Record<string, CustomAudioSource>;
  disabledBuiltInIds: Record<string, boolean>;
  activeAudioSource: CustomAudioSource | null;
  audioError: string | null;
  setTrackAudioUrl: (
    trackId: string,
    url: string,
    label?: string,
    meta?: { license?: string; sourcePageUrl?: string; autoPlay?: boolean }
  ) => boolean;
  setTrackAudioFile: (trackId: string, file: File) => void;
  clearTrackAudio: (trackId: string) => void;
  restoreBuiltInAudio: (trackId: string) => void;
  favoriteTrackIds: string[];
  toggleFavoriteTrack: (trackId: string) => void;
  sleepTimerMinutes: SleepTimerMinutes;
  sleepTimerRemainingSec: number;
  setSleepTimerMinutes: (minutes: SleepTimerMinutes) => void;
  seekProgress: (ratio: number) => void;
  selectTrack: (trackId: string, autoPlay?: boolean) => void;
  selectVerse: (index: number, autoPlay?: boolean) => void;
  play: () => void;
  pause: () => void;
  togglePlayPause: () => void;
  stop: () => void;
  nextVerse: () => void;
  prevVerse: () => void;
  nextTrack: (autoPlay?: boolean) => void;
  prevTrack: (autoPlay?: boolean) => void;
  retryAiVoice: () => void;
  setRepeatMode: (mode: RepeatMode) => void;
  setContinuousMode: (enabled: boolean) => void;
  setSpeed: (speed: PlaybackSpeed) => void;
  setDroneEnabled: (enabled: boolean) => void;
  setTalaEnabled: (enabled: boolean) => void;
  setVoiceEnabled: (enabled: boolean) => void;
  setVoicePersona: (voice: ChantVoiceName) => void;
  setScriptLanguage: (lang: ForumLanguage) => void;
  setShowTransliteration: (show: boolean) => void;
  setVolume: (vol: number) => void;
  toggleMute: () => void;
}

export function useRecitationPlayer(
  preferredLanguage: ForumLanguage = 'Malayalam',
  onLanguageChange?: (lang: ForumLanguage) => void
): RecitationPlayerControls {
  const [state, setState] = useState<RecitationState>(() => ({
    trackId: STOTRAM_TRACKS[0].id,
    verseIndex: 0,
    verseCount: STOTRAM_TRACKS[0].verses.length,
    status: 'idle',
    repeatMode: 'off',
    speed: 1,
    cycleCount: 0,
    japaCount: 0,
  }));

  const [verseElapsedMs, setVerseElapsedMs] = useState(0);
  const [droneEnabled, setDroneEnabledState] = useState(true);
  const [talaEnabled, setTalaEnabled] = useState(true);
  // Default to Instrumental / Music-Only (tanpura drone + raga melody + tala) instead of TTS human reading
  const [voiceEnabled, setVoiceEnabledState] = useState(false);
  const [voicePersona, setVoicePersona] = useState<ChantVoiceName>('Charon');
  const [voiceMode, setVoiceMode] = useState<RecitationVoiceMode>('instrumental');
  const [voiceLoading, setVoiceLoading] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [voiceNoticeKind, setVoiceNoticeKind] = useState<VoiceNoticeKind>(null);
  const [customAudioSources, setCustomAudioSources] = useState<Record<string, CustomAudioSource>>(
    () => loadSavedAudioUrls()
  );
  const [disabledBuiltInIds, setDisabledBuiltInIds] = useState<Record<string, boolean>>(
    () => loadDisabledBuiltIns()
  );
  const [favoriteTrackIds, setFavoriteTrackIds] = useState<string[]>(() => loadFavoriteTrackIds());
  const [sleepTimerMinutes, setSleepTimerMinutesState] = useState<SleepTimerMinutes>(0);
  const [sleepTimerRemainingSec, setSleepTimerRemainingSec] = useState(0);
  const [audioDurationMs, setAudioDurationMs] = useState(0);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [scriptLanguage, setScriptLanguageState] = useState<ForumLanguage>(preferredLanguage);
  const [showTransliteration, setShowTransliteration] = useState(true);
  const [volume, setVolumeState] = useState(0.75);
  const [muted, setMuted] = useState(false);
  const [continuousMode, setContinuousModeState] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    try {
      const saved = window.localStorage.getItem('sacred_audio_continuous_v1');
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });
  const [hasSpeechVoices, setHasSpeechVoices] = useState(() =>
    recitationAudio.hasAvailableVoices()
  );

  const setContinuousMode = useCallback((enabled: boolean) => {
    setContinuousModeState(enabled);
    try {
      window.localStorage.setItem('sacred_audio_continuous_v1', String(enabled));
    } catch {
      // ignore storage quota errors
    }
  }, []);

  // Sync script language whenever global preferred language changes
  useEffect(() => {
    setScriptLanguageState(preferredLanguage);
  }, [preferredLanguage]);

  const setScriptLanguage = useCallback(
    (lang: ForumLanguage) => {
      setScriptLanguageState(lang);
      onLanguageChange?.(lang);
    },
    [onLanguageChange]
  );

  const stateRef = useRef(state);
  stateRef.current = state;

  const elapsedRef = useRef(verseElapsedMs);
  elapsedRef.current = verseElapsedMs;

  const talaEnabledRef = useRef(talaEnabled);
  talaEnabledRef.current = talaEnabled;

  const continuousModeRef = useRef(continuousMode);
  continuousModeRef.current = continuousMode;

  const lastPlayedNoteStepRef = useRef<number>(-1);
  const triggerVerseCueRef = useRef<(track: StotramTrack, verse: StotramVerse) => void>(() => {});
  const htmlAudioRef = useRef<HTMLAudioElement | null>(null);
  const blobUrlsRef = useRef<Set<string>>(new Set());
  const customAudioSourcesRef = useRef(customAudioSources);
  customAudioSourcesRef.current = customAudioSources;
  const disabledBuiltInIdsRef = useRef(disabledBuiltInIds);
  disabledBuiltInIdsRef.current = disabledBuiltInIds;

  const activeTrack = useMemo(
    () => STOTRAM_TRACKS.find((t) => t.id === state.trackId) ?? STOTRAM_TRACKS[0],
    [state.trackId]
  );

  const activeAudioSource = useMemo<CustomAudioSource | null>(() => {
    const custom = customAudioSources[activeTrack.id];
    if (custom) return custom;
    if (
      !disabledBuiltInIds[activeTrack.id] &&
      activeTrack.audioUrl &&
      isValidHttpsAudioUrl(activeTrack.audioUrl)
    ) {
      return {
        src: activeTrack.audioUrl,
        label: activeTrack.audioSourceLabel ?? `${activeTrack.title} (Open MP3)`,
        kind: 'url',
        license: activeTrack.audioLicense,
        sourcePageUrl: activeTrack.audioSourceUrl,
        isBuiltIn: true,
      };
    }
    return null;
  }, [activeTrack, customAudioSources, disabledBuiltInIds]);

  const activeAudioSourceRef = useRef<CustomAudioSource | null>(activeAudioSource);
  activeAudioSourceRef.current = activeAudioSource;

  const activeVerse = activeTrack.verses[state.verseIndex] ?? activeTrack.verses[0];
  const activeScript = languageToScript(scriptLanguage);

  const activeVerseNativeLines = useMemo(() => {
    if (activeScript === 'iast') {
      return activeVerse.lines;
    }
    return activeVerse.lines.map((line) => transliterateIast(line, activeScript));
  }, [activeVerse, activeScript]);

  const synthDurationMs = getEffectiveVerseDurationMs(activeVerse.baseDurationMs, state.speed);
  const verseDurationMs =
    activeAudioSource && audioDurationMs > 0 ? audioDurationMs : synthDurationMs;
  const verseProgress =
    verseDurationMs > 0 ? Math.min(1, Math.max(0, verseElapsedMs / verseDurationMs)) : 0;

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const syncVoices = () => {
      setHasSpeechVoices(recitationAudio.hasAvailableVoices());
    };
    syncVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', syncVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', syncVoices);
    };
  }, []);

  // Manage persistent HTML5 <audio> instance for real MP3/file music playback
  const stopHtmlAudio = useCallback((resetTime = false) => {
    const el = htmlAudioRef.current;
    if (!el) return;
    el.pause();
    if (resetTime) {
      try {
        el.currentTime = 0;
      } catch {
        // ignore if not seekable
      }
    }
  }, []);

  const persistUrlSources = useCallback((nextMap: Record<string, CustomAudioSource>) => {
    try {
      const onlyUrls: Record<string, CustomAudioSource> = {};
      for (const [id, entry] of Object.entries(nextMap)) {
        if (entry.kind === 'url') onlyUrls[id] = entry;
      }
      window.localStorage.setItem(CUSTOM_AUDIO_URLS_KEY, JSON.stringify(onlyUrls));
    } catch {
      // ignore storage restrictions
    }
  }, []);

  const persistDisabledBuiltIns = useCallback((nextMap: Record<string, boolean>) => {
    try {
      window.localStorage.setItem(DISABLED_BUILTIN_KEY, JSON.stringify(nextMap));
    } catch {
      // ignore storage restrictions
    }
  }, []);

  const playSourceWithHtmlAudio = useCallback(
    (source: CustomAudioSource, resetTime = false) => {
      if (typeof window === 'undefined') return;
      recitationAudio.stopAll();
      setVoiceLoading(false);
      setVoiceError(null);
      setVoiceNoticeKind(null);
      setVoiceMode('instrumental');
      setAudioError(null);

      let el = htmlAudioRef.current;
      if (!el) {
        el = new Audio();
        el.preload = 'metadata';
        el.addEventListener('timeupdate', () => {
          if (!htmlAudioRef.current) return;
          setVerseElapsedMs(htmlAudioRef.current.currentTime * 1000);
        });
        el.addEventListener('loadedmetadata', () => {
          if (!htmlAudioRef.current) return;
          const dur = htmlAudioRef.current.duration;
          setAudioDurationMs(Number.isFinite(dur) && dur > 0 ? dur * 1000 : 0);
        });
        el.addEventListener('error', () => {
          setAudioError('Could not play this MP3 link or file. Check that it is a direct playable audio URL.');
        });
        el.addEventListener('ended', () => {
          const cur = stateRef.current;
          if (cur.repeatMode === 'track' || cur.repeatMode === 'verse' || cur.repeatMode === 'japa-108') {
            if (htmlAudioRef.current) {
              htmlAudioRef.current.currentTime = 0;
              void htmlAudioRef.current.play().catch(() => {});
            }
            return;
          }
          if (continuousModeRef.current && STOTRAM_TRACKS.length > 1) {
            const curIdx = STOTRAM_TRACKS.findIndex((t) => t.id === cur.trackId);
            const nextObj = STOTRAM_TRACKS[(curIdx + 1) % STOTRAM_TRACKS.length];
            setVerseElapsedMs(0);
            setState({
              ...cur,
              trackId: nextObj.id,
              verseIndex: 0,
              verseCount: nextObj.verses.length,
              status: 'playing',
              cycleCount: cur.cycleCount + 1,
              japaCount: 0,
            });
            const nextCustom = customAudioSourcesRef.current[nextObj.id];
            const nextSrc =
              nextCustom ??
              (!disabledBuiltInIdsRef.current[nextObj.id] &&
              nextObj.audioUrl &&
              isValidHttpsAudioUrl(nextObj.audioUrl)
                ? {
                    src: nextObj.audioUrl,
                    label: nextObj.audioSourceLabel ?? `${nextObj.title} (Open MP3)`,
                    kind: 'url' as const,
                    license: nextObj.audioLicense,
                    sourcePageUrl: nextObj.audioSourceUrl,
                    isBuiltIn: true,
                  }
                : null);
            if (nextSrc && htmlAudioRef.current) {
              htmlAudioRef.current.src = nextSrc.src;
              htmlAudioRef.current.currentTime = 0;
              void htmlAudioRef.current.play().catch(() => {});
            } else {
              triggerVerseCueRef.current(nextObj, nextObj.verses[0]);
            }
          } else {
            setVerseElapsedMs(0);
            setState((prev) => ({ ...prev, status: 'idle' }));
          }
        });
        htmlAudioRef.current = el;
      }

      if (el.src !== source.src) {
        el.src = source.src;
        setAudioDurationMs(0);
      }
      if (resetTime) {
        try {
          el.currentTime = 0;
        } catch {
          // ignore
        }
      }
      el.volume = muted ? 0 : volume;
      el.playbackRate = stateRef.current.speed;
      void el.play().catch(() => {
        setAudioError('Playback was blocked or the audio source failed to load.');
      });
    },
    [muted, volume],
  );

  useEffect(() => {
    recitationAudio.setVolume(volume, muted);
    if (htmlAudioRef.current) {
      htmlAudioRef.current.volume = muted ? 0 : volume;
    }
  }, [volume, muted]);

  useEffect(() => {
    if (htmlAudioRef.current) {
      htmlAudioRef.current.playbackRate = state.speed;
    }
  }, [state.speed]);

  useEffect(() => {
    return () => {
      stopHtmlAudio(true);
      blobUrlsRef.current.forEach((u) => URL.revokeObjectURL(u));
      blobUrlsRef.current.clear();
    };
  }, [stopHtmlAudio]);

  const triggerVerseCue = useCallback(
    (track: StotramTrack, verse: StotramVerse, bypassCooldown = false) => {
      lastPlayedNoteStepRef.current = -1;
      setVoiceError(null);
      setVoiceNoticeKind(null);
      recitationAudio.startDrone(track.droneBaseHz, droneEnabled);
      recitationAudio.playTempleBell(verse.number === 1 ? 0.16 : 0.08);

      const scriptForSpeech =
        scriptLanguage === 'English' ? 'devanagari' : languageToScript(scriptLanguage);
      const nativeSpeechText = verse.lines
        .map((line) => transliterateIast(line, scriptForSpeech))
        .join('। ');
      const bcp47 =
        scriptLanguage === 'English'
          ? 'hi-IN'
          : LANGUAGE_METADATA[scriptLanguage]?.bcp47 ?? 'ml-IN';

      void recitationAudio.playIndianizedVocal({
        nativeText: nativeSpeechText,
        phoneticText: verse.phoneticText,
        language: scriptLanguage === 'English' ? 'Hindi' : scriptLanguage,
        bcp47,
        raga: track.raga,
        voiceName: voicePersona,
        speed: stateRef.current.speed,
        volume,
        muted,
        enabled: voiceEnabled,
        bypassCooldown,
        onStateChange: ({ mode, loading, error, noticeKind }) => {
          setVoiceMode(mode);
          setVoiceLoading(loading);
          setVoiceError(error);
          setVoiceNoticeKind(noticeKind ?? (error ? 'error' : null));
        },
      });
    },
    [droneEnabled, voiceEnabled, voicePersona, scriptLanguage, volume, muted]
  );

  triggerVerseCueRef.current = triggerVerseCue;

  // Deterministic playback ticker for built-in instrumental/synth mode (skips when real MP3 is playing)
  useEffect(() => {
    if (state.status !== 'playing' || activeAudioSource) return;

    let lastTick = performance.now();
    const interval = window.setInterval(() => {
      const now = performance.now();
      const delta = Math.min(250, now - lastTick);
      lastTick = now;

      const curState = stateRef.current;
      const track = STOTRAM_TRACKS.find((t) => t.id === curState.trackId) ?? STOTRAM_TRACKS[0];
      const verse = track.verses[curState.verseIndex] ?? track.verses[0];
      const totalMs = getEffectiveVerseDurationMs(verse.baseDurationMs, curState.speed);
      const nextElapsed = elapsedRef.current + delta;

      const pattern = verse.melodyPattern;
      if (pattern.length > 0) {
        const stepIdx = Math.min(
          pattern.length - 1,
          Math.floor((nextElapsed / totalMs) * pattern.length)
        );
        if (stepIdx !== lastPlayedNoteStepRef.current) {
          lastPlayedNoteStepRef.current = stepIdx;
          const noteDurationSec = Math.max(0.38, (totalMs / pattern.length / 1000) * 0.92);
          recitationAudio.playSwaraNote(track.droneBaseHz, pattern[stepIdx], noteDurationSec);
          if (talaEnabledRef.current && stepIdx % 2 === 0) {
            recitationAudio.playManjiraBeat(stepIdx % 4 === 0);
          }
        }
      }

      if (nextElapsed >= totalMs) {
        const nextState = advanceRecitationOnVerseEnd(curState);
        setVerseElapsedMs(0);

        if (nextState.status === 'playing') {
          setState(nextState);
          const nextVerseObj = track.verses[nextState.verseIndex] ?? track.verses[0];
          triggerVerseCueRef.current(track, nextVerseObj);
        } else if (curState.repeatMode === 'off' && continuousModeRef.current && STOTRAM_TRACKS.length > 1) {
          // Seamlessly advance to the next sacred chant for continuous background listening
          const curIdx = STOTRAM_TRACKS.findIndex((t) => t.id === curState.trackId);
          const nextTrackObj = STOTRAM_TRACKS[(curIdx + 1) % STOTRAM_TRACKS.length];
          lastPlayedNoteStepRef.current = -1;
          setState({
            ...curState,
            trackId: nextTrackObj.id,
            verseIndex: 0,
            verseCount: nextTrackObj.verses.length,
            status: 'playing',
            cycleCount: curState.cycleCount + 1,
            japaCount: 0,
          });
          triggerVerseCueRef.current(nextTrackObj, nextTrackObj.verses[0]);
        } else {
          setState(nextState);
          recitationAudio.playTempleBell(0.18);
          recitationAudio.stopAll();
        }
      } else {
        setVerseElapsedMs(nextElapsed);
      }
    }, 80);

    return () => window.clearInterval(interval);
  }, [state.status, activeAudioSource]);

  useEffect(() => {
    return () => {
      recitationAudio.stopAll();
    };
  }, []);

  const play = useCallback(() => {
    const cur = stateRef.current;
    const track = STOTRAM_TRACKS.find((t) => t.id === cur.trackId) ?? STOTRAM_TRACKS[0];
    const verse = track.verses[cur.verseIndex] ?? track.verses[0];
    const mp3 = activeAudioSourceRef.current;

    if (mp3) {
      setState((prev) => ({ ...prev, status: 'playing' }));
      playSourceWithHtmlAudio(mp3, cur.status !== 'paused');
      return;
    }

    if (cur.status === 'paused') {
      recitationAudio.resume(track.droneBaseHz, droneEnabled);
      setState((prev) => ({ ...prev, status: 'playing' }));
      return;
    }

    setVerseElapsedMs(0);
    setState((prev) => ({
      ...prev,
      status: 'playing',
      japaCount: prev.repeatMode === 'japa-108' && prev.japaCount >= 108 ? 0 : prev.japaCount,
    }));
    triggerVerseCue(track, verse);
  }, [droneEnabled, triggerVerseCue, playSourceWithHtmlAudio]);

  const pause = useCallback(() => {
    if (stateRef.current.status !== 'playing') return;
    stopHtmlAudio(false);
    recitationAudio.pause();
    setState((prev) => ({ ...prev, status: 'paused' }));
  }, [stopHtmlAudio]);

  const togglePlayPause = useCallback(() => {
    if (stateRef.current.status === 'playing') {
      pause();
    } else {
      play();
    }
  }, [pause, play]);

  const stop = useCallback(() => {
    stopHtmlAudio(true);
    recitationAudio.stopAll();
    setVoiceLoading(false);
    setAudioError(null);
    lastPlayedNoteStepRef.current = -1;
    setVerseElapsedMs(0);
    setState((prev) => ({
      ...prev,
      status: 'idle',
      verseIndex: 0,
      cycleCount: 0,
      japaCount: 0,
    }));
  }, [stopHtmlAudio]);

  const setTrackAudioUrl = useCallback(
    (
      trackId: string,
      url: string,
      label?: string,
      meta?: { license?: string; sourcePageUrl?: string; autoPlay?: boolean }
    ): boolean => {
      const trimmed = url.trim();
      if (!isValidHttpsAudioUrl(trimmed)) {
        setAudioError('Please paste a valid direct HTTPS audio URL (e.g. https://.../song.mp3).');
        return false;
      }
      setAudioError(null);
      const nextEntry: CustomAudioSource = {
        src: trimmed,
        label: label?.trim() || trimmed.split('/').pop()?.split('?')[0] || 'Linked MP3',
        kind: 'url',
        license: meta?.license,
        sourcePageUrl:
          meta?.sourcePageUrl && isValidHttpsAudioUrl(meta.sourcePageUrl)
            ? meta.sourcePageUrl
            : undefined,
      };
      setDisabledBuiltInIds((prev) => {
        if (!prev[trackId]) return prev;
        const next = { ...prev };
        delete next[trackId];
        persistDisabledBuiltIns(next);
        return next;
      });
      setCustomAudioSources((prev) => {
        const next = { ...prev, [trackId]: nextEntry };
        persistUrlSources(next);
        return next;
      });
      if (stateRef.current.trackId === trackId) {
        setAudioDurationMs(0);
        setVerseElapsedMs(0);
        if (meta?.autoPlay || stateRef.current.status === 'playing') {
          setState((prev) => ({ ...prev, status: 'playing' }));
          playSourceWithHtmlAudio(nextEntry, true);
        }
      }
      return true;
    },
    [persistDisabledBuiltIns, persistUrlSources, playSourceWithHtmlAudio],
  );

  const setTrackAudioFile = useCallback(
    (trackId: string, file: File) => {
      setAudioError(null);
      const blobUrl = URL.createObjectURL(file);
      blobUrlsRef.current.add(blobUrl);
      const nextEntry: CustomAudioSource = {
        src: blobUrl,
        label: file.name,
        kind: 'file',
      };
      setDisabledBuiltInIds((prev) => {
        if (!prev[trackId]) return prev;
        const next = { ...prev };
        delete next[trackId];
        persistDisabledBuiltIns(next);
        return next;
      });
      setCustomAudioSources((prev) => {
        const old = prev[trackId];
        if (old?.kind === 'file' && blobUrlsRef.current.has(old.src)) {
          URL.revokeObjectURL(old.src);
          blobUrlsRef.current.delete(old.src);
        }
        return { ...prev, [trackId]: nextEntry };
      });
      if (stateRef.current.trackId === trackId) {
        setAudioDurationMs(0);
        setVerseElapsedMs(0);
        setState((prev) => ({ ...prev, status: 'playing' }));
        playSourceWithHtmlAudio(nextEntry, true);
      }
    },
    [persistDisabledBuiltIns, playSourceWithHtmlAudio],
  );

  const clearTrackAudio = useCallback(
    (trackId: string) => {
      setAudioError(null);
      const track = STOTRAM_TRACKS.find((t) => t.id === trackId);
      setCustomAudioSources((prev) => {
        const old = prev[trackId];
        if (!old) return prev;
        if (old.kind === 'file' && blobUrlsRef.current.has(old.src)) {
          URL.revokeObjectURL(old.src);
          blobUrlsRef.current.delete(old.src);
        }
        const next = { ...prev };
        delete next[trackId];
        persistUrlSources(next);
        return next;
      });
      if (track?.audioUrl) {
        setDisabledBuiltInIds((prev) => {
          const next = { ...prev, [trackId]: true };
          persistDisabledBuiltIns(next);
          return next;
        });
      }
      if (stateRef.current.trackId === trackId) {
        stopHtmlAudio(true);
        setAudioDurationMs(0);
        setVerseElapsedMs(0);
        if (stateRef.current.status === 'playing' && track) {
          triggerVerseCue(track, track.verses[0]);
        }
      }
    },
    [persistDisabledBuiltIns, persistUrlSources, stopHtmlAudio, triggerVerseCue],
  );

  const restoreBuiltInAudio = useCallback(
    (trackId: string) => {
      const track = STOTRAM_TRACKS.find((t) => t.id === trackId);
      if (!track?.audioUrl || !isValidHttpsAudioUrl(track.audioUrl)) return;
      setAudioError(null);
      setDisabledBuiltInIds((prev) => {
        if (!prev[trackId]) return prev;
        const next = { ...prev };
        delete next[trackId];
        persistDisabledBuiltIns(next);
        return next;
      });
      if (stateRef.current.trackId === trackId) {
        setAudioDurationMs(0);
        setVerseElapsedMs(0);
        setState((prev) => ({ ...prev, status: 'playing' }));
        playSourceWithHtmlAudio(
          {
            src: track.audioUrl,
            label: track.audioSourceLabel ?? `${track.title} (Open MP3)`,
            kind: 'url',
            license: track.audioLicense,
            sourcePageUrl: track.audioSourceUrl,
            isBuiltIn: true,
          },
          true
        );
      }
    },
    [persistDisabledBuiltIns, playSourceWithHtmlAudio]
  );

  const seekProgress = useCallback((ratio: number) => {
    const clamped = Math.max(0, Math.min(1, ratio));
    const el = htmlAudioRef.current;
    if (activeAudioSourceRef.current && el && Number.isFinite(el.duration) && el.duration > 0) {
      el.currentTime = el.duration * clamped;
      setVerseElapsedMs(el.currentTime * 1000);
    }
  }, []);

  const selectTrack = useCallback(
    (trackId: string, autoPlay = false) => {
      const target = STOTRAM_TRACKS.find((t) => t.id === trackId) ?? STOTRAM_TRACKS[0];
      stopHtmlAudio(true);
      recitationAudio.stopAll();
      setVoiceLoading(false);
      setVoiceError(null);
      setAudioError(null);
      setAudioDurationMs(0);
      lastPlayedNoteStepRef.current = -1;
      setVerseElapsedMs(0);
      setState((prev) => ({
        ...prev,
        trackId: target.id,
        verseIndex: 0,
        verseCount: target.verses.length,
        status: autoPlay ? 'playing' : 'idle',
        cycleCount: 0,
        japaCount: 0,
      }));
      if (autoPlay) {
        const nextCustom = customAudioSourcesRef.current[target.id];
        const nextSrc =
          nextCustom ??
          (!disabledBuiltInIdsRef.current[target.id] &&
          target.audioUrl &&
          isValidHttpsAudioUrl(target.audioUrl)
            ? {
                src: target.audioUrl,
                label: target.audioSourceLabel ?? `${target.title} (Open MP3)`,
                kind: 'url' as const,
                license: target.audioLicense,
                sourcePageUrl: target.audioSourceUrl,
                isBuiltIn: true,
              }
            : null);
        if (nextSrc) {
          playSourceWithHtmlAudio(nextSrc, true);
        } else {
          triggerVerseCue(target, target.verses[0]);
        }
      }
    },
    [stopHtmlAudio, playSourceWithHtmlAudio, triggerVerseCue]
  );

  const selectVerse = useCallback(
    (index: number, autoPlay = true) => {
      const track =
        STOTRAM_TRACKS.find((t) => t.id === stateRef.current.trackId) ?? STOTRAM_TRACKS[0];
      const clamped = Math.max(0, Math.min(track.verses.length - 1, index));
      const shouldPlay = autoPlay || stateRef.current.status === 'playing';

      lastPlayedNoteStepRef.current = -1;
      setVerseElapsedMs(0);
      setState((prev) => ({
        ...prev,
        verseIndex: clamped,
        status: shouldPlay ? 'playing' : prev.status,
      }));

      if (shouldPlay) {
        triggerVerseCue(track, track.verses[clamped]);
      } else {
        recitationAudio.stopAll();
      }
    },
    [triggerVerseCue]
  );

  const nextVerse = useCallback(() => {
    const cur = stateRef.current;
    const nextIdx = stepVerseIndex(cur.verseIndex, 1, cur.verseCount, cur.repeatMode);
    selectVerse(nextIdx, cur.status === 'playing');
  }, [selectVerse]);

  const prevVerse = useCallback(() => {
    const cur = stateRef.current;
    const prevIdx = stepVerseIndex(cur.verseIndex, -1, cur.verseCount, cur.repeatMode);
    selectVerse(prevIdx, cur.status === 'playing');
  }, [selectVerse]);

  const nextTrack = useCallback(
    (autoPlay?: boolean) => {
      const cur = stateRef.current;
      const curIdx = STOTRAM_TRACKS.findIndex((t) => t.id === cur.trackId);
      const nextObj = STOTRAM_TRACKS[(curIdx + 1) % STOTRAM_TRACKS.length];
      selectTrack(nextObj.id, autoPlay ?? cur.status === 'playing');
    },
    [selectTrack]
  );

  const prevTrack = useCallback(
    (autoPlay?: boolean) => {
      const cur = stateRef.current;
      const curIdx = STOTRAM_TRACKS.findIndex((t) => t.id === cur.trackId);
      const prevObj = STOTRAM_TRACKS[(curIdx - 1 + STOTRAM_TRACKS.length) % STOTRAM_TRACKS.length];
      selectTrack(prevObj.id, autoPlay ?? cur.status === 'playing');
    },
    [selectTrack]
  );

  const setRepeatMode = useCallback((mode: RepeatMode) => {
    setState((prev) => ({
      ...prev,
      repeatMode: mode,
      japaCount: mode === 'japa-108' ? prev.japaCount : 0,
    }));
  }, []);

  const setSpeed = useCallback((speed: PlaybackSpeed) => {
    setState((prev) => ({ ...prev, speed }));
  }, []);

  const setDroneEnabled = useCallback((enabled: boolean) => {
    setDroneEnabledState(enabled);
    const track =
      STOTRAM_TRACKS.find((t) => t.id === stateRef.current.trackId) ?? STOTRAM_TRACKS[0];
    if (stateRef.current.status === 'playing') {
      recitationAudio.startDrone(track.droneBaseHz, enabled);
    } else if (!enabled) {
      recitationAudio.stopDrone();
    }
  }, []);

  const setVoiceEnabled = useCallback((enabled: boolean) => {
    setVoiceEnabledState(enabled);
    if (!enabled) {
      recitationAudio.cancelSpeech();
      setVoiceMode('instrumental');
      setVoiceLoading(false);
      setVoiceError(null);
      setVoiceNoticeKind(null);
    } else {
      setVoiceMode('ai-indian');
    }
  }, []);

  const retryAiVoice = useCallback(() => {
    recitationAudio.clearAiCooldown();
    setVoiceEnabledState(true);
    setVoiceError(null);
    setVoiceNoticeKind(null);
    const cur = stateRef.current;
    const track = STOTRAM_TRACKS.find((t) => t.id === cur.trackId) ?? STOTRAM_TRACKS[0];
    const verse = track.verses[cur.verseIndex] ?? track.verses[0];
    setVerseElapsedMs(0);
    setState((prev) => ({ ...prev, status: 'playing' }));
    triggerVerseCue(track, verse, true);
  }, [triggerVerseCue]);

  const setVolume = useCallback(
    (vol: number) => {
      const clamped = Math.max(0, Math.min(1, vol));
      setVolumeState(clamped);
      if (clamped > 0 && muted) {
        setMuted(false);
      }
    },
    [muted]
  );

  const toggleMute = useCallback(() => {
    setMuted((prev) => !prev);
  }, []);

  const toggleFavoriteTrack = useCallback((trackId: string) => {
    setFavoriteTrackIds((prev) => {
      const next = prev.includes(trackId) ? prev.filter((id) => id !== trackId) : [...prev, trackId];
      try {
        window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const setSleepTimerMinutes = useCallback((minutes: SleepTimerMinutes) => {
    setSleepTimerMinutesState(minutes);
    setSleepTimerRemainingSec(minutes > 0 ? minutes * 60 : 0);
  }, []);

  // Sleep timer ticks down whenever playing and pauses cleanly at 0
  useEffect(() => {
    if (sleepTimerMinutes === 0 || state.status !== 'playing') return;
    const id = window.setInterval(() => {
      setSleepTimerRemainingSec((prev) => {
        if (prev <= 1) {
          stopHtmlAudio(false);
          recitationAudio.pause();
          setState((s) => (s.status === 'playing' ? { ...s, status: 'paused' } : s));
          setSleepTimerMinutesState(0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [sleepTimerMinutes, state.status, stopHtmlAudio]);

  // Register Media Session API metadata and controls for OS/lock-screen background audio control
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: activeTrack.title,
        artist: `${activeTrack.category} · ${activeTrack.raga}`,
        album: 'Sacred Thottam Pattu & Devotional Hymns',
      });
      navigator.mediaSession.playbackState =
        state.status === 'playing' ? 'playing' : state.status === 'paused' ? 'paused' : 'none';
      navigator.mediaSession.setActionHandler('play', () => play());
      navigator.mediaSession.setActionHandler('pause', () => pause());
      navigator.mediaSession.setActionHandler('stop', () => stop());
      navigator.mediaSession.setActionHandler('previoustrack', () => prevTrack(true));
      navigator.mediaSession.setActionHandler('nexttrack', () => nextTrack(true));
    } catch {
      // ignore unsupported Media Session environments
    }
  }, [activeTrack, state.status, play, pause, stop, prevTrack, nextTrack]);

  return {
    tracks: STOTRAM_TRACKS,
    activeTrack,
    activeVerse,
    activeVerseNativeLines,
    verseIndex: state.verseIndex,
    status: state.status,
    repeatMode: state.repeatMode,
    speed: state.speed,
    cycleCount: state.cycleCount,
    japaCount: state.japaCount,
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
    continuousMode,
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
    selectTrack,
    selectVerse,
    play,
    pause,
    togglePlayPause,
    stop,
    nextVerse,
    prevVerse,
    nextTrack,
    prevTrack,
    retryAiVoice,
    setRepeatMode,
    setContinuousMode,
    setSpeed,
    setDroneEnabled,
    setTalaEnabled,
    setVoiceEnabled,
    setVoicePersona,
    setScriptLanguage,
    setShowTransliteration,
    setVolume,
    toggleMute,
  };
}
