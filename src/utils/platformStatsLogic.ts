export interface PresenceRecordInput {
  sessionId: string;
  lastSeenMs: number | null;
}

export const PRESENCE_WINDOW_MS = 2 * 60 * 1000; // 2 minutes active window
export const PRESENCE_HEARTBEAT_MS = 45 * 1000; // 45s heartbeat while visible
export const VISIT_SESSION_STORAGE_KEY = 'muchilot_visit_recorded_v1';
export const PRESENCE_SESSION_STORAGE_KEY = 'muchilot_presence_session_v1';

const VALID_ID_REGEX = /^[a-zA-Z0-9_-]{8,128}$/;

export function isValidPresenceSessionId(id: string): boolean {
  return VALID_ID_REGEX.test(id);
}

export function generatePresenceSessionId(randomHex?: string): string {
  const raw =
    randomHex && randomHex.trim().length >= 8
      ? randomHex.trim().replace(/[^a-zA-Z0-9_-]/g, '')
      : typeof globalThis.crypto?.randomUUID === 'function'
      ? globalThis.crypto.randomUUID()
      : `swami-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  const normalized = raw.slice(0, 96);
  return isValidPresenceSessionId(normalized)
    ? normalized
    : `swami-${Date.now().toString(36)}-session`;
}

export function isPresenceActive(
  lastSeenMs: number | null,
  nowMs: number,
  windowMs: number = PRESENCE_WINDOW_MS
): boolean {
  if (lastSeenMs === null || !Number.isFinite(lastSeenMs)) return false;
  return nowMs - lastSeenMs <= windowMs;
}

export function countOnlineDevotees(
  records: PresenceRecordInput[],
  nowMs: number,
  localSessionId?: string | null,
  windowMs: number = PRESENCE_WINDOW_MS
): number {
  const activeIds = new Set<string>();
  for (const rec of records) {
    if (!rec.sessionId) continue;
    if (isPresenceActive(rec.lastSeenMs, nowMs, windowMs)) {
      activeIds.add(rec.sessionId);
    }
  }
  if (localSessionId && isValidPresenceSessionId(localSessionId)) {
    activeIds.add(localSessionId);
  }
  return Math.max(1, activeIds.size);
}

export function shouldRecordSiteVisit(alreadyRecordedFlag: string | null): boolean {
  return alreadyRecordedFlag !== '1';
}

export function formatPlatformCount(value: number): string {
  if (!Number.isFinite(value) || value < 0) return '0';
  return Math.floor(value).toLocaleString('en-IN');
}
