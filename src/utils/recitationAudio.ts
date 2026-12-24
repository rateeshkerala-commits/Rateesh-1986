// Indianized Carnatic Web Audio API Engine:
// - Four-string Tanpura Jivari drone (Pa - Sa' - Sa' - Sa)
// - Smooth Carnatic Gamaka glide raga phrasing
// - Kuzhithalam / Manjira brass cymbal tala accents & Kavu bronze bell
// - Gemini Indianized Temple Chanting WAV playback with quota cooldown & Indian BCP-47 SpeechSynthesis fallback

import { computeAiCooldownMs, parseQuotaInfo } from './recitationLogic';

export type ChantVoiceName = 'Charon' | 'Kore';
export type VoiceNoticeKind = 'quota' | 'error' | null;

const AI_COOLDOWN_STORAGE_KEY = 'muchilot_tts_cooldown_v1';

interface StoredCooldown {
  untilMs: number;
  message: string;
}

interface DroneNodes {
  oscs: OscillatorNode[];
  lfo: OscillatorNode;
  gain: GainNode;
  baseHz: number;
}

class RecitationAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private freqData: Uint8Array<ArrayBuffer> | null = null;
  private drone: DroneNodes | null = null;
  private lastSwaraFreq: number | null = null;
  private volume = 0.75;
  private muted = false;
  private droneEnabled = true;

  // HTMLAudio playback state for Indianized TTS WAV clips
  private activeAudioEl: HTMLAudioElement | null = null;
  private audioUrlCache = new Map<string, string>();
  private pendingFetchController: AbortController | null = null;
  private playbackGeneration = 0;
  private aiCooldownUntilMs = 0;
  private aiCooldownMessage: string | null = null;

  constructor() {
    this.loadStoredCooldown();
  }

  private loadStoredCooldown(): void {
    if (typeof window === 'undefined') return;
    try {
      const raw = window.sessionStorage.getItem(AI_COOLDOWN_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Partial<StoredCooldown>;
      if (typeof parsed.untilMs === 'number' && parsed.untilMs > Date.now()) {
        this.aiCooldownUntilMs = parsed.untilMs;
        this.aiCooldownMessage =
          typeof parsed.message === 'string' && parsed.message
            ? parsed.message
            : 'AI chant voice quota reached for now — continuing with Tanpura Shruti & Carnatic Gamaka accompaniment.';
      } else {
        window.sessionStorage.removeItem(AI_COOLDOWN_STORAGE_KEY);
      }
    } catch {
      // ignore storage access issues
    }
  }

  private setAiCooldown(untilMs: number, message: string): void {
    this.aiCooldownUntilMs = untilMs;
    this.aiCooldownMessage = message;
    if (typeof window === 'undefined') return;
    try {
      window.sessionStorage.setItem(
        AI_COOLDOWN_STORAGE_KEY,
        JSON.stringify({ untilMs, message })
      );
    } catch {
      // ignore storage errors
    }
  }

  public clearAiCooldown(): void {
    this.aiCooldownUntilMs = 0;
    this.aiCooldownMessage = null;
    if (typeof window === 'undefined') return;
    try {
      window.sessionStorage.removeItem(AI_COOLDOWN_STORAGE_KEY);
    } catch {
      // ignore
    }
  }

  public isAiCooldownActive(): boolean {
    return Date.now() < this.aiCooldownUntilMs;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : this.volume;
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.analyser.smoothingTimeConstant = 0.78;
      this.freqData = new Uint8Array(new ArrayBuffer(this.analyser.frequencyBinCount));
      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  /** Returns normalized (0..1) audio frequency levels across barCount bands for reactive visuals. */
  public getAudioLevels(barCount = 5): number[] {
    if (
      !this.analyser ||
      !this.freqData ||
      !this.ctx ||
      this.ctx.state !== 'running' ||
      this.muted ||
      this.volume <= 0.01
    ) {
      return new Array<number>(barCount).fill(0);
    }
    this.analyser.getByteFrequencyData(this.freqData);
    const len = this.freqData.length;
    const levels: number[] = [];
    // Focus on lower/mid musical bins where tanpura, swara, and bell harmonics live
    const usableLen = Math.max(barCount, Math.floor(len * 0.7));
    const step = usableLen / barCount;
    for (let i = 0; i < barCount; i++) {
      const start = Math.floor(i * step);
      const end = Math.max(start + 1, Math.floor((i + 1) * step));
      let sum = 0;
      for (let j = start; j < end && j < len; j++) {
        sum += this.freqData[j];
      }
      const avg = sum / (end - start);
      levels.push(Math.min(1, Math.max(0, avg / 210)));
    }
    return levels;
  }

  /** Returns a single normalized (0..1) energy level for glowing pulse effects. */
  public getAudioEnergy(): number {
    const levels = this.getAudioLevels(6);
    if (levels.length === 0) return 0;
    const sum = levels.reduce((acc, v) => acc + v, 0);
    return Math.min(1, sum / levels.length);
  }

  public setVolume(vol: number, muted: boolean): void {
    this.volume = Math.max(0, Math.min(1, vol));
    this.muted = muted;
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(
        this.muted ? 0 : this.volume,
        this.ctx.currentTime,
        0.04
      );
    }
    if (this.activeAudioEl) {
      this.activeAudioEl.volume = this.muted ? 0 : Math.min(1, this.volume * 1.15);
      this.activeAudioEl.muted = this.muted;
    }
  }

  public startDrone(baseHz: number, enabled: boolean): void {
    this.droneEnabled = enabled;
    if (!enabled) {
      this.stopDrone();
      return;
    }

    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    if (this.drone && Math.abs(this.drone.baseHz - baseHz) < 0.5) {
      return;
    }

    this.stopDrone();

    const droneGain = ctx.createGain();
    droneGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    droneGain.gain.linearRampToValueAtTime(0.085, ctx.currentTime + 0.5);

    // Warm tanpura jivari resonant lowpass shaping
    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 620;
    lowpass.Q.value = 1.6;

    droneGain.connect(lowpass);
    lowpass.connect(this.masterGain);

    // Breathing tanpura string pluck shimmer
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.28;
    lfoGain.gain.value = 0.018;
    lfo.connect(lfoGain);
    lfoGain.connect(droneGain.gain);
    lfo.start();

    // Traditional 4-string Tanpura tuning: Mandra Pa, Madhya Sa (detuned pair for jivari), Mandra Sa
    const strings = [
      { freq: baseHz * 1.498, type: 'triangle' as OscillatorType, level: 0.28 },
      { freq: baseHz * 2.0, type: 'sawtooth' as OscillatorType, level: 0.16 },
      { freq: baseHz * 2.003, type: 'triangle' as OscillatorType, level: 0.22 },
      { freq: baseHz, type: 'triangle' as OscillatorType, level: 0.42 },
    ];

    const oscs: OscillatorNode[] = strings.map((s) => {
      const osc = ctx.createOscillator();
      osc.type = s.type;
      osc.frequency.value = s.freq;
      const voiceGain = ctx.createGain();
      voiceGain.gain.value = s.level;
      osc.connect(voiceGain);
      voiceGain.connect(droneGain);
      osc.start();
      return osc;
    });

    this.drone = { oscs, lfo, gain: droneGain, baseHz };
  }

  public stopDrone(): void {
    if (!this.drone) return;
    const current = this.drone;
    this.drone = null;
    try {
      if (this.ctx) {
        current.gain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.08);
      }
      window.setTimeout(() => {
        current.oscs.forEach((o) => {
          try {
            o.stop();
            o.disconnect();
          } catch {
            // ignore
          }
        });
        try {
          current.lfo.stop();
          current.lfo.disconnect();
          current.gain.disconnect();
        } catch {
          // ignore
        }
      }, 170);
    } catch {
      // ignore cleanup errors
    }
  }

  public playTempleBell(intensity = 0.14): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const partials = [
      { freq: 880, gain: intensity, decay: 1.55 },
      { freq: 1320, gain: intensity * 0.52, decay: 1.1 },
      { freq: 1760, gain: intensity * 0.34, decay: 0.8 },
      { freq: 2480, gain: intensity * 0.22, decay: 0.55 },
    ];

    partials.forEach((p) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(p.freq, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(p.gain, now + 0.014);
      g.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);
      osc.connect(g);
      g.connect(this.masterGain!);
      osc.start(now);
      osc.stop(now + p.decay + 0.05);
    });
  }

  public playManjiraBeat(accent = false): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const baseGain = accent ? 0.045 : 0.024;
    const freqs = [4120, 6280, 8450];

    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(baseGain / (i + 1), now + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, now + (accent ? 0.22 : 0.12));
      osc.connect(g);
      g.connect(this.masterGain!);
      osc.start(now);
      osc.stop(now + 0.25);
    });
  }

  public playSwaraNote(baseHz: number, semitoneOffset: number, durationSec = 0.65): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const targetFreq = baseHz * 2 * Math.pow(2, semitoneOffset / 12);
    const startFreq =
      this.lastSwaraFreq && Math.abs(this.lastSwaraFreq - targetFreq) < targetFreq * 0.6
        ? this.lastSwaraFreq
        : targetFreq * 0.97;
    this.lastSwaraFreq = targetFreq;

    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const g = ctx.createGain();

    // Smooth Carnatic gamaka pitch glide into the target swara
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(targetFreq, now + 0.065);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(startFreq * 2, now);
    overtone.frequency.exponentialRampToValueAtTime(targetFreq * 2, now + 0.065);

    filter.type = 'lowpass';
    filter.frequency.value = 1400;
    filter.Q.value = 1.2;

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.value = 0.14;

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.075, now + 0.07);
    g.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(filter);
    overtone.connect(overtoneGain);
    overtoneGain.connect(filter);
    filter.connect(g);
    g.connect(this.masterGain);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + durationSec + 0.05);
    overtone.stop(now + durationSec + 0.05);
  }

  public pause(): void {
    if (this.ctx && this.ctx.state === 'running') {
      void this.ctx.suspend();
    }
    if (this.activeAudioEl && !this.activeAudioEl.paused) {
      this.activeAudioEl.pause();
    }
    this.pauseSpeech();
  }

  public resume(baseHz: number, droneEnabled: boolean): void {
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    if (droneEnabled) {
      this.startDrone(baseHz, true);
    }
    if (this.activeAudioEl && this.activeAudioEl.paused && this.activeAudioEl.currentTime > 0) {
      void this.activeAudioEl.play().catch(() => {});
    } else {
      this.resumeSpeech();
    }
  }

  public stopAll(): void {
    this.playbackGeneration += 1;
    this.lastSwaraFreq = null;
    if (this.pendingFetchController) {
      this.pendingFetchController.abort();
      this.pendingFetchController = null;
    }
    if (this.activeAudioEl) {
      try {
        this.activeAudioEl.pause();
        this.activeAudioEl.currentTime = 0;
      } catch {
        // ignore
      }
      this.activeAudioEl = null;
    }
    this.stopDrone();
    this.cancelSpeech();
  }

  public hasSpeechSupport(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  public hasAvailableVoices(): boolean {
    if (!this.hasSpeechSupport()) return false;
    try {
      return window.speechSynthesis.getVoices().length > 0;
    } catch {
      return false;
    }
  }

  public hasIndianBrowserVoice(): boolean {
    if (!this.hasSpeechSupport()) return false;
    try {
      return window.speechSynthesis
        .getVoices()
        .some((v) => /(-IN|_IN|^hi|^ml|^ta|^te|^kn|^mr|^bn|^gu|^pa|^or)/i.test(v.lang));
    } catch {
      return false;
    }
  }

  public async playIndianizedVocal(options: {
    nativeText: string;
    phoneticText: string;
    language: string;
    bcp47: string;
    raga: string;
    voiceName: ChantVoiceName;
    speed: number;
    volume: number;
    muted: boolean;
    enabled: boolean;
    bypassCooldown?: boolean;
    onStateChange?: (state: {
      mode: 'ai-indian' | 'browser-indian' | 'instrumental';
      loading: boolean;
      error: string | null;
      noticeKind?: VoiceNoticeKind;
    }) => void;
  }): Promise<void> {
    if (!options.enabled || options.muted) {
      options.onStateChange?.({
        mode: 'instrumental',
        loading: false,
        error: null,
        noticeKind: null,
      });
      return;
    }

    const gen = ++this.playbackGeneration;
    if (this.pendingFetchController) {
      this.pendingFetchController.abort();
      this.pendingFetchController = null;
    }
    if (this.activeAudioEl) {
      try {
        this.activeAudioEl.pause();
      } catch {
        // ignore
      }
      this.activeAudioEl = null;
    }
    this.cancelSpeech();

    const cacheKey = `${options.language}:${options.voiceName}:${options.nativeText}`;
    const playBlobUrl = async (url: string) => {
      if (gen !== this.playbackGeneration) return;
      const audio = new Audio(url);
      audio.volume = options.muted ? 0 : Math.min(1, options.volume * 1.15);
      audio.muted = options.muted;
      audio.playbackRate = Math.max(0.75, Math.min(1.4, options.speed * 0.92));
      this.activeAudioEl = audio;
      options.onStateChange?.({
        mode: 'ai-indian',
        loading: false,
        error: null,
        noticeKind: null,
      });
      await audio.play();
    };

    const cachedUrl = this.audioUrlCache.get(cacheKey);
    if (cachedUrl) {
      try {
        await playBlobUrl(cachedUrl);
        return;
      } catch {
        // Fall through to re-fetch or browser synthesis if playback blocked
      }
    }

    if (options.bypassCooldown) {
      this.clearAiCooldown();
    }

    const runLocalFallback = (message: string | null, noticeKind: VoiceNoticeKind) => {
      const spokeLocally = this.speakVerseFallback(
        options.nativeText,
        options.phoneticText,
        options.bcp47,
        options.speed,
        options.volume,
        options.muted
      );
      options.onStateChange?.({
        mode: spokeLocally ? 'browser-indian' : 'instrumental',
        loading: false,
        error: spokeLocally && noticeKind !== 'quota' ? null : message,
        noticeKind: spokeLocally && noticeKind !== 'quota' ? null : noticeKind,
      });
    };

    // Skip repeated network hits while quota cooldown is active
    if (this.isAiCooldownActive()) {
      runLocalFallback(
        this.aiCooldownMessage ??
          'AI chant voice quota reached for now — continuing with Tanpura Shruti & Carnatic Gamaka accompaniment.',
        'quota'
      );
      return;
    }

    options.onStateChange?.({
      mode: 'ai-indian',
      loading: true,
      error: null,
      noticeKind: null,
    });
    const controller = new AbortController();
    this.pendingFetchController = controller;

    try {
      const res = await fetch('/api/recite-tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          text: options.nativeText,
          language: options.language,
          voiceName: options.voiceName,
          raga: options.raga,
          bypassCooldown: Boolean(options.bypassCooldown),
        }),
      });

      if (gen !== this.playbackGeneration) return;

      if (!res.ok) {
        let errMessage = 'Indian AI chanting voice is temporarily unavailable.';
        let errCode = '';
        let retryAfterSeconds = 0;
        let quotaScope: 'minute' | 'daily' | 'unknown' = 'unknown';

        try {
          const payload = (await res.json()) as {
            error?: string;
            code?: string;
            retryAfterSeconds?: number;
            quotaScope?: 'minute' | 'daily' | 'unknown';
          };
          if (payload.error) errMessage = payload.error;
          if (payload.code) errCode = payload.code;
          if (typeof payload.retryAfterSeconds === 'number') {
            retryAfterSeconds = payload.retryAfterSeconds;
          }
          if (payload.quotaScope) quotaScope = payload.quotaScope;
        } catch {
          // ignore
        }

        if (res.status === 429 || errCode === 'QUOTA_EXHAUSTED') {
          const parsedQuota = parseQuotaInfo(errMessage);
          const cooldownMs = computeAiCooldownMs({
            isQuotaExhausted: true,
            scope: quotaScope !== 'unknown' ? quotaScope : parsedQuota.scope,
            retryAfterSeconds: retryAfterSeconds || parsedQuota.retryAfterSeconds,
          });
          this.setAiCooldown(Date.now() + cooldownMs, errMessage);
          runLocalFallback(errMessage, 'quota');
          return;
        }

        throw new Error(errMessage);
      }

      const data = (await res.json()) as { audioBase64?: string; mimeType?: string };
      if (!data.audioBase64) {
        throw new Error('Empty audio received from devotional chanting service.');
      }

      const byteChars = atob(data.audioBase64);
      const byteArr = new Uint8Array(byteChars.length);
      for (let i = 0; i < byteChars.length; i++) {
        byteArr[i] = byteChars.charCodeAt(i);
      }
      const blob = new Blob([byteArr], { type: data.mimeType || 'audio/wav' });
      const blobUrl = URL.createObjectURL(blob);
      if (this.audioUrlCache.size >= 40) {
        const firstKey = this.audioUrlCache.keys().next().value;
        if (firstKey) {
          const oldUrl = this.audioUrlCache.get(firstKey);
          if (oldUrl) URL.revokeObjectURL(oldUrl);
          this.audioUrlCache.delete(firstKey);
        }
      }
      this.audioUrlCache.set(cacheKey, blobUrl);

      if (gen !== this.playbackGeneration) return;
      await playBlobUrl(blobUrl);
    } catch (err) {
      if (controller.signal.aborted || gen !== this.playbackGeneration) return;

      const errMsg = err instanceof Error ? err.message : 'Unable to reach chanting voice service.';
      const quotaInfo = parseQuotaInfo(errMsg);
      if (quotaInfo.isQuotaExhausted) {
        this.setAiCooldown(Date.now() + computeAiCooldownMs(quotaInfo), errMsg);
        runLocalFallback(errMsg, 'quota');
        return;
      }
      runLocalFallback(errMsg, 'error');
    } finally {
      if (this.pendingFetchController === controller) {
        this.pendingFetchController = null;
      }
    }
  }

  public speakVerseFallback(
    nativeText: string,
    phoneticText: string,
    bcp47: string,
    speed: number,
    volume: number,
    muted: boolean
  ): boolean {
    if (muted || !this.hasSpeechSupport()) return false;
    try {
      window.speechSynthesis.cancel();
      const voices = window.speechSynthesis.getVoices();
      if (voices.length === 0) return false;

      const langPrefix = bcp47.split('-')[0].toLowerCase();
      const preferredIndian =
        voices.find((v) => v.lang.toLowerCase() === bcp47.toLowerCase()) ??
        voices.find((v) => v.lang.toLowerCase().startsWith(`${langPrefix}-in`)) ??
        voices.find((v) => v.lang.toLowerCase() === 'hi-in') ??
        voices.find((v) => /-IN$/i.test(v.lang)) ??
        null;

      const textToSpeak = preferredIndian ? nativeText : phoneticText;
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      if (preferredIndian) {
        utterance.voice = preferredIndian;
        utterance.lang = preferredIndian.lang;
      } else {
        const enFallback = voices.find((v) => v.lang.startsWith('en')) ?? voices[0];
        if (enFallback) utterance.voice = enFallback;
        utterance.lang = 'en-IN';
      }
      utterance.rate = Math.max(0.65, Math.min(1.3, speed * 0.84));
      utterance.pitch = 0.92;
      utterance.volume = Math.max(0, Math.min(1, volume));
      window.speechSynthesis.speak(utterance);
      return true;
    } catch {
      return false;
    }
  }

  public pauseSpeech(): void {
    if (!this.hasSpeechSupport()) return;
    try {
      if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
        window.speechSynthesis.pause();
      }
    } catch {
      // ignore
    }
  }

  public resumeSpeech(): void {
    if (!this.hasSpeechSupport()) return;
    try {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    } catch {
      // ignore
    }
  }

  public cancelSpeech(): void {
    if (!this.hasSpeechSupport()) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }

  public isDroneActive(): boolean {
    return this.droneEnabled && this.drone !== null;
  }
}

export const recitationAudio = new RecitationAudioEngine();
