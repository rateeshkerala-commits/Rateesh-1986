export type DetectedErrorKind =
  | 'chunk-load'
  | 'storage-quota'
  | 'service-worker'
  | 'offline-network'
  | 'transient-render'
  | 'unknown';

const RELOAD_GUARD_KEY = 'sacred_kerala_auto_reload_at_v1';
const RELOAD_COOLDOWN_MS = 15_000;

// Non-essential caches safe to purge when device storage fills up (never touches user favorites, birth star, itinerary, or checklist)
const DISPOSABLE_STORAGE_KEYS: ReadonlyArray<string> = [
  'sacred_kerala_weather_v1',
  'sacred_kerala_weather_cache_v1',
  'sacred_open_audio_cache_v1',
];

export function classifyClientError(raw: unknown): DetectedErrorKind {
  const msg = raw instanceof Error ? `${raw.name}: ${raw.message}` : String(raw ?? '');
  if (
    /Loading chunk|ChunkLoadError|Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module/i.test(
      msg
    )
  ) {
    return 'chunk-load';
  }
  if (/QuotaExceededError|NS_ERROR_DOM_QUOTA_REACHED|storage quota|exceeded the quota/i.test(msg)) {
    return 'storage-quota';
  }
  if (/ServiceWorker|workbox|dev-sw\.js|importScripts/i.test(msg)) {
    return 'service-worker';
  }
  if (
    /Failed to fetch|NetworkError|client is offline|Could not reach Cloud Firestore|Backend didn't respond|operate in offline mode|unavailable|ERR_INTERNET_DISCONNECTED|Load failed/i.test(
      msg
    )
  ) {
    return 'offline-network';
  }
  if (/ResizeObserver loop|NotFoundError.*removeChild|insertBefore/i.test(msg)) {
    return 'transient-render';
  }
  return 'unknown';
}

export function clearDisposableCaches(storage?: Pick<Storage, 'removeItem'>): number {
  const target =
    storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!target) return 0;
  let cleared = 0;
  for (const key of DISPOSABLE_STORAGE_KEYS) {
    try {
      target.removeItem(key);
      cleared += 1;
    } catch {
      // ignore storage errors
    }
  }
  return cleared;
}

export function shouldTriggerAutoReload(nowMs: number, lastReloadAt: number | null): boolean {
  if (lastReloadAt === null || !Number.isFinite(lastReloadAt)) return true;
  return nowMs - lastReloadAt >= RELOAD_COOLDOWN_MS;
}

function tryGuardedReload(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const raw = window.sessionStorage.getItem(RELOAD_GUARD_KEY);
    const last = raw ? Number(raw) : null;
    const now = Date.now();
    if (!shouldTriggerAutoReload(now, last)) return false;
    window.sessionStorage.setItem(RELOAD_GUARD_KEY, String(now));
    window.location.reload();
    return true;
  } catch {
    return false;
  }
}

async function clearServiceWorkersSafely(): Promise<void> {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
  try {
    const regs = await navigator.serviceWorker.getRegistrations();
    await Promise.all(regs.map((r) => r.unregister().catch(() => false)));
  } catch {
    // ignore restricted iframe errors
  }
}

export function attemptAutoHeal(rawError: unknown): {
  kind: DetectedErrorKind;
  handled: boolean;
} {
  const kind = classifyClientError(rawError);

  if (kind === 'storage-quota') {
    clearDisposableCaches();
    return { kind, handled: true };
  }

  if (kind === 'transient-render') {
    return { kind, handled: true };
  }

  if (kind === 'offline-network') {
    return { kind, handled: true };
  }

  if (kind === 'service-worker') {
    void clearServiceWorkersSafely();
    return { kind, handled: true };
  }

  if (kind === 'chunk-load') {
    void clearServiceWorkersSafely().finally(() => {
      tryGuardedReload();
    });
    return { kind, handled: true };
  }

  return { kind, handled: false };
}

export function installClientAutoHealListeners(): () => void {
  if (typeof window === 'undefined') return () => {};

  const onError = (event: ErrorEvent) => {
    const result = attemptAutoHeal(event.error ?? event.message);
    if (result.kind === 'transient-render' || result.kind === 'storage-quota') {
      event.preventDefault();
    }
  };

  const onUnhandledRejection = (event: PromiseRejectionEvent) => {
    const result = attemptAutoHeal(event.reason);
    if (result.kind === 'offline-network' || result.kind === 'service-worker' || result.kind === 'storage-quota') {
      event.preventDefault();
    }
  };

  window.addEventListener('error', onError);
  window.addEventListener('unhandledrejection', onUnhandledRejection);

  return () => {
    window.removeEventListener('error', onError);
    window.removeEventListener('unhandledrejection', onUnhandledRejection);
  };
}
