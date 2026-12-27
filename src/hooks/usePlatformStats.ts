import { useCallback, useEffect, useRef, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, isFirestoreOfflineError } from '../lib/firebase';
import {
  countOnlineDevotees,
  generatePresenceSessionId,
  isValidPresenceSessionId,
  PRESENCE_HEARTBEAT_MS,
  PRESENCE_SESSION_STORAGE_KEY,
  PRESENCE_WINDOW_MS,
  shouldRecordSiteVisit,
  VISIT_SESSION_STORAGE_KEY,
} from '../utils/platformStatsLogic';
import {
  normalizeReferralChannel,
  REFERRAL_SESSION_STORAGE_KEY,
  shouldRecordReferral,
} from '../utils/growthTrackerLogic';

export type PresenceTabKey =
  | 'sangam'
  | 'guide'
  | 'shrines'
  | 'live'
  | 'directory'
  | 'forum'
  | 'vratham';

export interface PlatformStatsState {
  activeDevotees: number;
  totalVisits: number | null;
  synced: boolean;
}

const PRESENCE_QUERY_WINDOW_MS = 5 * 60 * 1000; // safely within the 15-minute Firestore rule window
const PRESENCE_REFRESH_MS = 60 * 1000; // calm 60s refresh to conserve Firestore read quota
const MAX_PRESENCE_DOCS = 200;

function getOrCreateSessionId(): string {
  if (typeof window === 'undefined') {
    return generatePresenceSessionId('ssr-session-local');
  }
  try {
    const existing = window.sessionStorage.getItem(PRESENCE_SESSION_STORAGE_KEY);
    if (existing && isValidPresenceSessionId(existing)) {
      return existing;
    }
    const created = generatePresenceSessionId();
    window.sessionStorage.setItem(PRESENCE_SESSION_STORAGE_KEY, created);
    return created;
  } catch {
    return generatePresenceSessionId();
  }
}

function getLastSeenMs(raw: unknown): number | null {
  if (raw instanceof Timestamp) return raw.toMillis();
  if (raw && typeof raw === 'object' && 'toMillis' in raw) {
    const fn = (raw as { toMillis?: unknown }).toMillis;
    if (typeof fn === 'function') {
      const value = fn.call(raw);
      return typeof value === 'number' && Number.isFinite(value) ? value : null;
    }
  }
  return null;
}

export function usePlatformStats(activeTab: PresenceTabKey): PlatformStatsState {
  const [state, setState] = useState<PlatformStatsState>({
    activeDevotees: 1,
    totalVisits: null,
    synced: false,
  });

  const sessionIdRef = useRef<string>('');
  const activeTabRef = useRef<PresenceTabKey>(activeTab);
  const presenceCreatedRef = useRef(false);
  const visitAttemptedRef = useRef(false);
  const referralAttemptedRef = useRef(false);
  const inFlightRefreshRef = useRef(false);

  if (!sessionIdRef.current) {
    sessionIdRef.current = getOrCreateSessionId();
  }

  useEffect(() => {
    activeTabRef.current = activeTab;
  }, [activeTab]);

  const upsertPresence = useCallback(async (tab: PresenceTabKey) => {
    if (typeof window === 'undefined') return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
    if (document.visibilityState === 'hidden') return;

    const sessionId = sessionIdRef.current;
    if (!isValidPresenceSessionId(sessionId)) return;

    const presenceRef = doc(db, 'presence', sessionId);
    try {
      if (presenceCreatedRef.current) {
        await updateDoc(presenceRef, {
          activeTab: tab,
          lastSeenAt: serverTimestamp(),
        });
      } else {
        await setDoc(presenceRef, {
          sessionId,
          activeTab: tab,
          lastSeenAt: serverTimestamp(),
        });
        presenceCreatedRef.current = true;
      }
    } catch (err) {
      if (presenceCreatedRef.current && !isFirestoreOfflineError(err)) {
        // Fallback if the doc was cleaned up or removed
        try {
          await setDoc(presenceRef, {
            sessionId,
            activeTab: tab,
            lastSeenAt: serverTimestamp(),
          });
          presenceCreatedRef.current = true;
        } catch {
          // stay quiet and retry on next heartbeat
        }
      }
    }
  }, []);

  const refreshCounts = useCallback(async () => {
    if (typeof window === 'undefined') return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
    if (inFlightRefreshRef.current) return;
    inFlightRefreshRef.current = true;

    const nowMs = Date.now();
    const cutoff = Timestamp.fromMillis(nowMs - PRESENCE_QUERY_WINDOW_MS);

    try {
      const [statsSnap, presenceSnap] = await Promise.all([
        getDoc(doc(db, 'platformStats', 'global')),
        getDocs(
          query(
            collection(db, 'presence'),
            where('lastSeenAt', '>=', cutoff),
            limit(MAX_PRESENCE_DOCS),
          ),
        ),
      ]);

      const rawVisits = statsSnap.exists() ? statsSnap.data()?.totalVisits : null;
      const totalVisits =
        typeof rawVisits === 'number' && Number.isFinite(rawVisits) && rawVisits >= 0
          ? Math.floor(rawVisits)
          : null;

      const records = presenceSnap.docs.map((snap) => {
        const data = snap.data();
        return {
          sessionId: typeof data?.sessionId === 'string' ? data.sessionId : snap.id,
          lastSeenMs: getLastSeenMs(data?.lastSeenAt),
        };
      });

      const activeDevotees = countOnlineDevotees(
        records,
        nowMs,
        sessionIdRef.current,
        PRESENCE_WINDOW_MS,
      );

      setState((prev) => ({
        activeDevotees,
        totalVisits: totalVisits ?? prev.totalVisits,
        synced: true,
      }));
    } catch (err) {
      if (!isFirestoreOfflineError(err)) {
        // Keep local fallback gracefully without disrupting UI
        console.warn('Unable to refresh community counts:', err);
      }
    } finally {
      inFlightRefreshRef.current = false;
    }
  }, []);

  const recordVisitOncePerSession = useCallback(async () => {
    if (visitAttemptedRef.current) return;
    if (typeof window === 'undefined') return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;

    let alreadyRecorded: string | null = null;
    try {
      alreadyRecorded = window.sessionStorage.getItem(VISIT_SESSION_STORAGE_KEY);
    } catch {
      alreadyRecorded = null;
    }
    if (!shouldRecordSiteVisit(alreadyRecorded)) {
      return;
    }

    visitAttemptedRef.current = true;
    const statsRef = doc(db, 'platformStats', 'global');
    try {
      const nextTotal = await runTransaction(db, async (tx) => {
        const snap = await tx.get(statsRef);
        if (!snap.exists()) {
          tx.set(statsRef, {
            totalVisits: 1,
            updatedAt: serverTimestamp(),
          });
          return 1;
        }
        const current = snap.data()?.totalVisits;
        const safeCurrent =
          typeof current === 'number' && Number.isFinite(current) && current >= 1
            ? Math.floor(current)
            : 1;
        const incremented = safeCurrent + 1;
        tx.update(statsRef, {
          totalVisits: incremented,
          updatedAt: serverTimestamp(),
        });
        return incremented;
      });

      try {
        window.sessionStorage.setItem(VISIT_SESSION_STORAGE_KEY, '1');
      } catch {
        // ignore sessionStorage restrictions
      }

      setState((prev) => ({
        ...prev,
        totalVisits: nextTotal,
        synced: true,
      }));
    } catch (err) {
      if (!isFirestoreOfflineError(err)) {
        visitAttemptedRef.current = false;
      }
    }
  }, []);

  const recordReferralOncePerSession = useCallback(async () => {
    if (referralAttemptedRef.current) return;
    if (typeof window === 'undefined') return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;

    let alreadyRecorded: string | null = null;
    try {
      alreadyRecorded = window.sessionStorage.getItem(REFERRAL_SESSION_STORAGE_KEY);
    } catch {
      alreadyRecorded = null;
    }
    if (!shouldRecordReferral(alreadyRecorded)) {
      return;
    }

    referralAttemptedRef.current = true;
    let utmSource: string | null = null;
    try {
      utmSource = new URLSearchParams(window.location.search).get('utm_source');
    } catch {
      utmSource = null;
    }
    const channel = normalizeReferralChannel(
      utmSource,
      typeof document !== 'undefined' ? document.referrer : null,
    );
    const refDoc = doc(db, 'referralStats', channel);

    try {
      await runTransaction(db, async (tx) => {
        const snap = await tx.get(refDoc);
        if (!snap.exists()) {
          tx.set(refDoc, {
            channel,
            visits: 1,
            updatedAt: serverTimestamp(),
          });
          return;
        }
        const current = snap.data()?.visits;
        const safeCurrent =
          typeof current === 'number' && Number.isFinite(current) && current >= 1
            ? Math.floor(current)
            : 1;
        tx.update(refDoc, {
          visits: safeCurrent + 1,
          updatedAt: serverTimestamp(),
        });
      });

      try {
        window.sessionStorage.setItem(REFERRAL_SESSION_STORAGE_KEY, '1');
      } catch {
        // ignore sessionStorage restrictions
      }
    } catch (err) {
      if (!isFirestoreOfflineError(err)) {
        referralAttemptedRef.current = false;
      }
    }
  }, []);

  // Initial presence, once-per-session visit & referral counters, heartbeats & cleanup
  useEffect(() => {
    void upsertPresence(activeTabRef.current)
      .then(() => recordVisitOncePerSession())
      .then(() => recordReferralOncePerSession())
      .then(() => refreshCounts());

    const heartbeatTimer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void upsertPresence(activeTabRef.current);
      }
    }, PRESENCE_HEARTBEAT_MS);

    const refreshTimer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void refreshCounts();
      }
    }, PRESENCE_REFRESH_MS);

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        void upsertPresence(activeTabRef.current).then(() => refreshCounts());
      }
    };

    const onOnline = () => {
      void upsertPresence(activeTabRef.current)
        .then(() => recordVisitOncePerSession())
        .then(() => recordReferralOncePerSession())
        .then(() => refreshCounts());
    };

    const cleanupPresence = () => {
      const sessionId = sessionIdRef.current;
      if (!presenceCreatedRef.current || !isValidPresenceSessionId(sessionId)) return;
      presenceCreatedRef.current = false;
      void deleteDoc(doc(db, 'presence', sessionId)).catch(() => {
        // ignore unload cancellations
      });
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('online', onOnline);
    window.addEventListener('pagehide', cleanupPresence);

    return () => {
      window.clearInterval(heartbeatTimer);
      window.clearInterval(refreshTimer);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('online', onOnline);
      window.removeEventListener('pagehide', cleanupPresence);
      cleanupPresence();
    };
  }, [upsertPresence, recordVisitOncePerSession, recordReferralOncePerSession, refreshCounts]);

  // Update active section smoothly when user switches tabs/views
  useEffect(() => {
    if (!presenceCreatedRef.current) return;
    void upsertPresence(activeTab);
  }, [activeTab, upsertPresence]);

  return state;
}
