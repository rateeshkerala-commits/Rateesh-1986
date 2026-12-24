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
  const [voiceEnabled, setVoiceEnabledState] = useState(true);
  const [voicePersona, setVoicePersona] = useState<ChantVoiceName>('Charon');
  const [voiceMode, setVoiceMode] = useState<RecitationVoiceMode>('ai-indian');
  const [voiceLoading, setVoiceLoading] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [voiceNoticeKind, setVoiceNoticeKind] = useState<VoiceNoticeKind>(null);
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

  const activeTrack = useMemo(
    () => STOTRAM_TRACKS.find((t) => t.id === state.trackId) ?? STOTRAM_TRACKS[0],
    [state.trackId]
  );

  const activeVerse = activeTrack.verses[state.verseIndex] ?? activeTrack.verses[0];
  const activeScript = languageToScript(scriptLanguage);

  const activeVerseNativeLines = useMemo(() => {
    if (activeScript === 'iast') {
      return activeVerse.lines;
    }
    return activeVerse.lines.map((line) => transliterateIast(line, activeScript));
  }, [activeVerse, activeScript]);

  const verseDurationMs = getEffectiveVerseDurationMs(activeVerse.baseDurationMs, state.speed);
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

  useEffect(() => {
    recitationAudio.setVolume(volume, muted);
  }, [volume, muted]);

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

  // Deterministic playback ticker for verse progress, gamaka swara cadence, manjira tala & repeat cycling
  useEffect(() => {
    if (state.status !== 'playing') return;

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
  }, [state.status]);

  useEffect(() => {
    return () => {
      recitationAudio.stopAll();
    };
  }, []);

  const play = useCallback(() => {
    const cur = stateRef.current;
    const track = STOTRAM_TRACKS.find((t) => t.id === cur.trackId) ?? STOTRAM_TRACKS[0];
    const verse = track.verses[cur.verseIndex] ?? track.verses[0];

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
  }, [droneEnabled, triggerVerseCue]);

  const pause = useCallback(() => {
    if (stateRef.current.status !== 'playing') return;
    recitationAudio.pause();
    setState((prev) => ({ ...prev, status: 'paused' }));
  }, []);

  const togglePlayPause = useCallback(() => {
    if (stateRef.current.status === 'playing') {
      pause();
    } else {
      play();
    }
  }, [pause, play]);

  const stop = useCallback(() => {
    recitationAudio.stopAll();
    setVoiceLoading(false);
    lastPlayedNoteStepRef.current = -1;
    setVerseElapsedMs(0);
    setState((prev) => ({
      ...prev,
      status: 'idle',
      verseIndex: 0,
      cycleCount: 0,
      japaCount: 0,
    }));
  }, []);

  const selectTrack = useCallback(
    (trackId: string, autoPlay = false) => {
      const target = STOTRAM_TRACKS.find((t) => t.id === trackId) ?? STOTRAM_TRACKS[0];
      recitationAudio.stopAll();
      setVoiceLoading(false);
      setVoiceError(null);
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
        triggerVerseCue(target, target.verses[0]);
      }
    },
    [triggerVerseCue]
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
