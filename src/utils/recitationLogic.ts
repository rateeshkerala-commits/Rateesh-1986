export type RepeatMode = 'off' | 'track' | 'verse' | 'japa-108';
export type PlaybackStatus = 'idle' | 'playing' | 'paused';
export type PlaybackSpeed = 0.75 | 1 | 1.25;

export const JAPA_TARGET = 108;
export const PLAYBACK_SPEEDS: PlaybackSpeed[] = [0.75, 1, 1.25];

export interface RecitationState {
  trackId: string;
  verseIndex: number;
  verseCount: number;
  status: PlaybackStatus;
  repeatMode: RepeatMode;
  speed: PlaybackSpeed;
  cycleCount: number;
  japaCount: number;
}

export function getEffectiveVerseDurationMs(
  baseDurationMs: number,
  speed: PlaybackSpeed
): number {
  const safeBase = Math.max(2000, baseDurationMs);
  const safeSpeed = speed > 0 ? speed : 1;
  return Math.round(safeBase / safeSpeed);
}

export function advanceRecitationOnVerseEnd(state: RecitationState): RecitationState {
  const totalVerses = Math.max(1, state.verseCount);

  if (state.repeatMode === 'verse') {
    return {
      ...state,
      cycleCount: state.cycleCount + 1,
    };
  }

  const nextIndex = state.verseIndex + 1;

  if (nextIndex < totalVerses) {
    return {
      ...state,
      verseIndex: nextIndex,
    };
  }

  // Reached the end of the track
  if (state.repeatMode === 'track') {
    return {
      ...state,
      verseIndex: 0,
      cycleCount: state.cycleCount + 1,
    };
  }

  if (state.repeatMode === 'japa-108') {
    const nextJapa = state.japaCount + 1;
    if (nextJapa >= JAPA_TARGET) {
      return {
        ...state,
        verseIndex: 0,
        status: 'idle',
        japaCount: JAPA_TARGET,
        cycleCount: state.cycleCount + 1,
      };
    }
    return {
      ...state,
      verseIndex: 0,
      japaCount: nextJapa,
      cycleCount: state.cycleCount + 1,
    };
  }

  // repeatMode === 'off'
  return {
    ...state,
    verseIndex: 0,
    status: 'idle',
  };
}

export function stepVerseIndex(
  currentIndex: number,
  direction: -1 | 1,
  verseCount: number,
  repeatMode: RepeatMode
): number {
  const total = Math.max(1, verseCount);
  const candidate = currentIndex + direction;

  if (candidate >= 0 && candidate < total) {
    return candidate;
  }

  if (repeatMode === 'track' || repeatMode === 'japa-108') {
    return (candidate + total) % total;
  }

  return Math.max(0, Math.min(total - 1, candidate));
}

export function formatDurationMs(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

export function getRepeatModeLabel(mode: RepeatMode): string {
  switch (mode) {
    case 'off':
      return 'Repeat Off';
    case 'track':
      return 'Repeat Track';
    case 'verse':
      return 'Repeat Verse';
    case 'japa-108':
      return '108× Japa';
  }
}

export type QuotaScope = 'minute' | 'daily' | 'unknown';

export interface QuotaInfo {
  isQuotaExhausted: boolean;
  scope: QuotaScope;
  retryAfterSeconds: number;
}

export function parseQuotaInfo(rawMessage: string): QuotaInfo {
  const msg = String(rawMessage || '');
  const isQuotaExhausted =
    /429|RESOURCE_EXHAUSTED|quota|rate[- ]limit/i.test(msg);

  if (!isQuotaExhausted) {
    return {
      isQuotaExhausted: false,
      scope: 'unknown',
      retryAfterSeconds: 0,
    };
  }

  const isDaily = /PerDay|per day/i.test(msg);
  const isMinute = /PerMinute|per minute/i.test(msg);
  const scope: QuotaScope = isDaily ? 'daily' : isMinute ? 'minute' : 'unknown';

  // Prefer explicit integer retryDelay JSON field (e.g. "retryDelay":"54s" or "82577s")
  let retryAfterSeconds = 0;
  const delayJsonMatch = msg.match(/"retryDelay"\s*:\s*"(\d+)s"/i);
  if (delayJsonMatch) {
    retryAfterSeconds = Number(delayJsonMatch[1]);
  } else {
    const hmsMatch = msg.match(/retry in\s+(?:(\d+)h)?(?:(\d+)m)?(?:(\d+(?:\.\d+)?)s)?/i);
    if (hmsMatch && (hmsMatch[1] || hmsMatch[2] || hmsMatch[3])) {
      const hours = Number(hmsMatch[1] || 0);
      const mins = Number(hmsMatch[2] || 0);
      const secs = Number(hmsMatch[3] || 0);
      retryAfterSeconds = Math.ceil(hours * 3600 + mins * 60 + secs);
    }
  }

  if (!Number.isFinite(retryAfterSeconds) || retryAfterSeconds <= 0) {
    retryAfterSeconds = scope === 'daily' ? 3600 : 60;
  }

  return {
    isQuotaExhausted: true,
    scope,
    retryAfterSeconds,
  };
}

export function computeAiCooldownMs(info: QuotaInfo): number {
  if (!info.isQuotaExhausted) return 0;
  if (info.scope === 'daily') {
    // Pause automatic TTS retries for at least 30 minutes (or up to 6 hours) while daily free-tier quota is depleted
    return Math.min(6 * 3600 * 1000, Math.max(30 * 60 * 1000, info.retryAfterSeconds * 1000));
  }
  return Math.min(5 * 60 * 1000, Math.max(45 * 1000, info.retryAfterSeconds * 1000));
}

