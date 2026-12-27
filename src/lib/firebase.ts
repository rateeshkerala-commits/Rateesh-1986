import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import {
  doc,
  enableNetwork,
  getDocFromServer,
  initializeFirestore,
  type FirestoreSettings,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const firestoreSettings: FirestoreSettings =
  typeof window !== 'undefined'
    ? {
        // Force HTTP long polling in browsers so sandboxed iframes and proxies do not stall 10s on WebChannel probes
        experimentalForceLongPolling: true,
        ignoreUndefinedProperties: true,
      }
    : {
        ignoreUndefinedProperties: true,
      };
export const db = initializeFirestore(app, firestoreSettings, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export function isFirestoreOfflineError(error: unknown): boolean {
  if (!error || typeof error !== 'object') {
    const text = String(error ?? '').toLowerCase();
    return text.includes('client is offline') || text.includes('could not reach cloud firestore');
  }
  const err = error as { code?: unknown; message?: unknown };
  const code = typeof err.code === 'string' ? err.code.toLowerCase() : '';
  const msg = typeof err.message === 'string' ? err.message.toLowerCase() : '';
  return (
    code === 'unavailable' ||
    msg.includes('client is offline') ||
    msg.includes('could not reach cloud firestore') ||
    msg.includes("backend didn't respond") ||
    msg.includes('operate in offline mode') ||
    msg.includes('network error') ||
    msg.includes('failed to fetch')
  );
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

let connectionCheckInFlight = false;

async function testConnection() {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return;
  }
  if (connectionCheckInFlight) return;
  connectionCheckInFlight = true;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (isFirestoreOfflineError(error)) {
      console.warn('Firestore backend is temporarily unreachable; running in offline-tolerant mode.');
    }
  } finally {
    connectionCheckInFlight = false;
  }
}

void testConnection();

if (typeof window !== 'undefined') {
  window.addEventListener('online', () => {
    void enableNetwork(db)
      .then(() => testConnection())
      .catch(() => {
        // remain in offline-tolerant mode until network stabilizes
      });
  });
}

export const BLUEPRINT_LIMITS = {
  DISPLAY_NAME_MAX: 80,
  CITY_MAX: 80,
  MANDALAM_NAME_MAX: 120,
  GURUSWAMI_MAX: 80,
  SCHEDULE_MAX: 200,
  SEVA_FOCUS_MAX: 240,
  PLEDGE_MESSAGE_MAX: 500,
  THREAD_TITLE_MIN: 4,
  THREAD_TITLE_MAX: 180,
  THREAD_BODY_MIN: 10,
  THREAD_BODY_MAX: 4000,
  REPLY_BODY_MIN: 2,
  REPLY_BODY_MAX: 2500,
  SOURCE_CITATION_MAX: 240,
  REFLECTION_NOTE_MAX: 1500,
  VRATHAM_MAX_DAYS: 41,
  VRATHAM_MAX_CHECKLIST: 8,
  POOJA_TITLE_MIN: 4,
  POOJA_TITLE_MAX: 120,
  POOJA_MANDALAM_MIN: 2,
  POOJA_MANDALAM_MAX: 120,
  POOJA_PRAYER_MAX: 180,
  THREAD_MEDIA_URL_MAX: 300,
} as const;

export const FORUM_SECTIONS = [
  'Start here',
  'Stories and symbolism',
  'Pilgrimage help',
  'Shrines and festivals',
  'Bhajans and music',
  'Seva corner',
  'Languages',
  'Ask a guru swami',
] as const;

export type ForumSection = (typeof FORUM_SECTIONS)[number];

export const FORUM_LANGUAGES = [
  'English',
  'Malayalam',
  'Tamil',
  'Telugu',
  'Kannada',
  'Hindi',
  'Marathi',
  'Bengali',
  'Odia',
  'Gujarati',
  'Punjabi',
  'Assamese',
] as const;

export type ForumLanguage = (typeof FORUM_LANGUAGES)[number];

export const SANGAM_REGIONS = [
  'Kerala',
  'Tamil Nadu',
  'Karnataka',
  'Andhra & Telangana',
  'North & West India',
  'East India',
  'International',
] as const;

export type SangamRegion = (typeof SANGAM_REGIONS)[number];

export const PLEDGE_ROLES = [
  'Devotee',
  'Guruswami',
  'Mandalam Coordinator',
  'Seva Volunteer',
] as const;

export type PledgeRole = (typeof PLEDGE_ROLES)[number];

export const POOJA_RITUAL_TYPES = [
  'Bhajan Sandhya',
  'Deeparadhana',
  'Neyyabhishekam Meditation',
  'Harivarasanam',
  '108 Saranaghosham',
] as const;

export type PoojaRitualType = (typeof POOJA_RITUAL_TYPES)[number];

export const POOJA_STAGES = [
  'Dhyanam',
  'Deeparadhana',
  'Pushpanjali',
  'Bhajan Chorus',
  'Harivarasanam',
] as const;

export type PoojaStage = (typeof POOJA_STAGES)[number];

export type PoojaStatus = 'live' | 'scheduled' | 'ended';

export type PoojaOfferingType = 'diya' | 'flowers' | 'camphor' | 'saranam';

export type ThreadMediaType = 'none' | 'song' | 'video';

