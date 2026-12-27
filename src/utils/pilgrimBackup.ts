import {
  PILGRIM_CHECKLIST_KEY,
  PILGRIM_FAVORITES_KEY,
  PILGRIM_MALAYALAM_KEY,
  PILGRIM_PROFILE_EVENT,
  PILGRIM_RASHI_PREF_KEY,
  PILGRIM_REMINDER_KEY,
  type DarshanReminder,
  type PilgrimChecklistItem,
} from './pilgrimProfileHelpers';

export const PILGRIM_ITINERARY_KEY = 'kerala_pilgrimage_itinerary_v1';
export const PILGRIM_BACKUP_VERSION = 1;

export interface PilgrimBackupBirthStar {
  rashiIndex: number;
  birthNakshatramIndex: number | null;
}

export interface PilgrimBackupItinerary {
  title: string;
  originQuery: string;
  slugs: string[];
}

export interface PilgrimBackupData {
  birthStarPref?: PilgrimBackupBirthStar;
  favoriteSlugs?: string[];
  checklist?: PilgrimChecklistItem[];
  reminder?: DarshanReminder | null;
  showMalayalam?: boolean;
  itinerary?: PilgrimBackupItinerary | null;
}

export interface PilgrimBackupPayload {
  version: typeof PILGRIM_BACKUP_VERSION;
  app: string;
  exportedAt: string;
  data: PilgrimBackupData;
}

export interface PilgrimBackupValidationSuccess {
  ok: true;
  payload: PilgrimBackupPayload;
  summary: {
    favoritesCount: number;
    checklistCount: number;
    hasBirthStar: boolean;
    hasReminder: boolean;
    hasItinerary: boolean;
  };
}

export interface PilgrimBackupValidationFailure {
  ok: false;
  error: string;
}

export type PilgrimBackupValidationResult =
  | PilgrimBackupValidationSuccess
  | PilgrimBackupValidationFailure;

const VALID_CATEGORIES = new Set<PilgrimChecklistItem['category']>([
  'booking',
  'offerings',
  'travel',
  'custom',
]);

function safeJsonParse(raw: string | null): unknown {
  if (!raw) return undefined;
  try {
    return JSON.parse(raw);
  } catch {
    return undefined;
  }
}

export function buildPilgrimBackupPayload(storage?: Storage): PilgrimBackupPayload {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  const data: PilgrimBackupData = {};

  if (store) {
    const birthRaw = safeJsonParse(store.getItem(PILGRIM_RASHI_PREF_KEY));
    if (birthRaw && typeof birthRaw === 'object') {
      const b = birthRaw as Partial<PilgrimBackupBirthStar>;
      if (typeof b.rashiIndex === 'number') {
        data.birthStarPref = {
          rashiIndex: Math.min(11, Math.max(0, Math.floor(b.rashiIndex))),
          birthNakshatramIndex:
            typeof b.birthNakshatramIndex === 'number' &&
            b.birthNakshatramIndex >= 0 &&
            b.birthNakshatramIndex < 27
              ? Math.floor(b.birthNakshatramIndex)
              : null,
        };
      }
    }

    const favRaw = safeJsonParse(store.getItem(PILGRIM_FAVORITES_KEY));
    if (Array.isArray(favRaw)) {
      data.favoriteSlugs = favRaw
        .filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
        .slice(0, 12);
    }

    const checkRaw = safeJsonParse(store.getItem(PILGRIM_CHECKLIST_KEY));
    if (Array.isArray(checkRaw)) {
      data.checklist = checkRaw
        .filter(
          (item): item is PilgrimChecklistItem =>
            Boolean(item) &&
            typeof item === 'object' &&
            typeof (item as PilgrimChecklistItem).id === 'string' &&
            typeof (item as PilgrimChecklistItem).label === 'string' &&
            typeof (item as PilgrimChecklistItem).done === 'boolean'
        )
        .slice(0, 100)
        .map((item) => ({
          id: item.id.slice(0, 64),
          label: item.label.slice(0, 160),
          ...(typeof item.labelMalayalam === 'string'
            ? { labelMalayalam: item.labelMalayalam.slice(0, 200) }
            : {}),
          category: VALID_CATEGORIES.has(item.category) ? item.category : 'custom',
          done: item.done,
        }));
    }

    const reminderRaw = safeJsonParse(store.getItem(PILGRIM_REMINDER_KEY));
    if (reminderRaw && typeof reminderRaw === 'object') {
      const r = reminderRaw as Partial<DarshanReminder>;
      if (typeof r.templeSlug === 'string' && typeof r.visitDateIso === 'string') {
        data.reminder = {
          templeSlug: r.templeSlug.slice(0, 80),
          templeLabel:
            typeof r.templeLabel === 'string' ? r.templeLabel.slice(0, 120) : r.templeSlug.slice(0, 80),
          visitDateIso: r.visitDateIso,
          slotLabel:
            typeof r.slotLabel === 'string' ? r.slotLabel.slice(0, 80) : 'Morning Darshan',
          notes: typeof r.notes === 'string' ? r.notes.slice(0, 160) : '',
        };
      }
    }

    const mlRaw = store.getItem(PILGRIM_MALAYALAM_KEY);
    if (mlRaw === 'true' || mlRaw === 'false') {
      data.showMalayalam = mlRaw === 'true';
    }

    const itinRaw = safeJsonParse(store.getItem(PILGRIM_ITINERARY_KEY));
    if (itinRaw && typeof itinRaw === 'object') {
      const it = itinRaw as Partial<PilgrimBackupItinerary>;
      if (Array.isArray(it.slugs)) {
        data.itinerary = {
          title: typeof it.title === 'string' ? it.title.slice(0, 100) : 'My Kerala Pilgrimage',
          originQuery: typeof it.originQuery === 'string' ? it.originQuery.slice(0, 100) : '',
          slugs: it.slugs
            .filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
            .slice(0, 20),
        };
      }
    }
  }

  return {
    version: PILGRIM_BACKUP_VERSION,
    app: 'Gods world of Kerala',
    exportedAt: new Date().toISOString(),
    data,
  };
}

export function parseAndValidatePilgrimBackup(rawText: string): PilgrimBackupValidationResult {
  if (rawText.length > 250_000) {
    return { ok: false, error: 'Backup file is too large (maximum 250 KB).' };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return { ok: false, error: 'This file is not valid JSON. Choose an exported backup file.' };
  }

  if (!parsed || typeof parsed !== 'object') {
    return { ok: false, error: 'Backup format is invalid.' };
  }

  const root = parsed as Partial<PilgrimBackupPayload>;
  if (root.version !== PILGRIM_BACKUP_VERSION || !root.data || typeof root.data !== 'object') {
    return {
      ok: false,
      error: 'Unsupported backup file. Export a fresh backup from My Sanctuary and try again.',
    };
  }

  const input = root.data as Record<string, unknown>;
  const data: PilgrimBackupData = {};

  if (input.birthStarPref && typeof input.birthStarPref === 'object') {
    const b = input.birthStarPref as Partial<PilgrimBackupBirthStar>;
    if (
      typeof b.rashiIndex === 'number' &&
      Number.isFinite(b.rashiIndex) &&
      b.rashiIndex >= 0 &&
      b.rashiIndex <= 11
    ) {
      const nak =
        b.birthNakshatramIndex === null || b.birthNakshatramIndex === undefined
          ? null
          : typeof b.birthNakshatramIndex === 'number' &&
              Number.isFinite(b.birthNakshatramIndex) &&
              b.birthNakshatramIndex >= 0 &&
              b.birthNakshatramIndex <= 26
            ? Math.floor(b.birthNakshatramIndex)
            : null;
      data.birthStarPref = {
        rashiIndex: Math.floor(b.rashiIndex),
        birthNakshatramIndex: nak,
      };
    }
  }

  if (Array.isArray(input.favoriteSlugs)) {
    const seen = new Set<string>();
    const favs: string[] = [];
    for (const item of input.favoriteSlugs) {
      if (typeof item === 'string') {
        const clean = item.trim().slice(0, 80);
        if (clean && !seen.has(clean)) {
          seen.add(clean);
          favs.push(clean);
          if (favs.length >= 12) break;
        }
      }
    }
    data.favoriteSlugs = favs;
  }

  if (Array.isArray(input.checklist)) {
    const items: PilgrimChecklistItem[] = [];
    for (const rawItem of input.checklist) {
      if (
        rawItem &&
        typeof rawItem === 'object' &&
        typeof (rawItem as PilgrimChecklistItem).id === 'string' &&
        typeof (rawItem as PilgrimChecklistItem).label === 'string' &&
        typeof (rawItem as PilgrimChecklistItem).done === 'boolean'
      ) {
        const item = rawItem as PilgrimChecklistItem;
        const cleanLabel = item.label.trim().slice(0, 160);
        const cleanId = item.id.trim().slice(0, 64);
        if (!cleanLabel || !cleanId) continue;
        items.push({
          id: cleanId,
          label: cleanLabel,
          ...(typeof item.labelMalayalam === 'string' && item.labelMalayalam.trim()
            ? { labelMalayalam: item.labelMalayalam.trim().slice(0, 200) }
            : {}),
          category: VALID_CATEGORIES.has(item.category) ? item.category : 'custom',
          done: item.done,
        });
        if (items.length >= 100) break;
      }
    }
    data.checklist = items;
  }

  if (input.reminder === null) {
    data.reminder = null;
  } else if (input.reminder && typeof input.reminder === 'object') {
    const r = input.reminder as Partial<DarshanReminder>;
    if (
      typeof r.templeSlug === 'string' &&
      r.templeSlug.trim() &&
      typeof r.visitDateIso === 'string' &&
      /^\d{4}-\d{2}-\d{2}$/.test(r.visitDateIso)
    ) {
      data.reminder = {
        templeSlug: r.templeSlug.trim().slice(0, 80),
        templeLabel:
          typeof r.templeLabel === 'string' && r.templeLabel.trim()
            ? r.templeLabel.trim().slice(0, 120)
            : r.templeSlug.trim().slice(0, 80),
        visitDateIso: r.visitDateIso,
        slotLabel:
          typeof r.slotLabel === 'string' && r.slotLabel.trim()
            ? r.slotLabel.trim().slice(0, 80)
            : 'Morning Darshan',
        notes: typeof r.notes === 'string' ? r.notes.trim().slice(0, 160) : '',
      };
    }
  }

  if (typeof input.showMalayalam === 'boolean') {
    data.showMalayalam = input.showMalayalam;
  }

  if (input.itinerary && typeof input.itinerary === 'object') {
    const it = input.itinerary as Partial<PilgrimBackupItinerary>;
    if (Array.isArray(it.slugs)) {
      data.itinerary = {
        title:
          typeof it.title === 'string' && it.title.trim()
            ? it.title.trim().slice(0, 100)
            : 'My Kerala Pilgrimage',
        originQuery: typeof it.originQuery === 'string' ? it.originQuery.trim().slice(0, 100) : '',
        slugs: it.slugs
          .filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
          .map((s) => s.trim().slice(0, 80))
          .slice(0, 20),
      };
    }
  }

  const hasAnyField = Object.keys(data).length > 0;
  if (!hasAnyField) {
    return { ok: false, error: 'Backup file contained no restorable sanctuary settings.' };
  }

  return {
    ok: true,
    payload: {
      version: PILGRIM_BACKUP_VERSION,
      app: 'Gods world of Kerala',
      exportedAt: typeof root.exportedAt === 'string' ? root.exportedAt : new Date().toISOString(),
      data,
    },
    summary: {
      favoritesCount: data.favoriteSlugs?.length ?? 0,
      checklistCount: data.checklist?.length ?? 0,
      hasBirthStar: Boolean(data.birthStarPref && data.birthStarPref.birthNakshatramIndex !== null),
      hasReminder: Boolean(data.reminder),
      hasItinerary: Boolean(data.itinerary && data.itinerary.slugs.length > 0),
    },
  };
}

export function applyPilgrimBackup(payload: PilgrimBackupPayload, storage?: Storage): void {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!store) return;

  const { data } = payload;
  if (data.birthStarPref !== undefined) {
    store.setItem(PILGRIM_RASHI_PREF_KEY, JSON.stringify(data.birthStarPref));
  }
  if (data.favoriteSlugs !== undefined) {
    store.setItem(PILGRIM_FAVORITES_KEY, JSON.stringify(data.favoriteSlugs));
  }
  if (data.checklist !== undefined) {
    store.setItem(PILGRIM_CHECKLIST_KEY, JSON.stringify(data.checklist));
  }
  if (data.reminder !== undefined) {
    if (data.reminder === null) {
      store.removeItem(PILGRIM_REMINDER_KEY);
    } else {
      store.setItem(PILGRIM_REMINDER_KEY, JSON.stringify(data.reminder));
    }
  }
  if (data.showMalayalam !== undefined) {
    store.setItem(PILGRIM_MALAYALAM_KEY, String(data.showMalayalam));
  }
  if (data.itinerary !== undefined && data.itinerary !== null) {
    store.setItem(PILGRIM_ITINERARY_KEY, JSON.stringify(data.itinerary));
  }

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(PILGRIM_PROFILE_EVENT, { detail: { key: 'backup' } }));
  }
}

export function readBackupFileText(file: File): Promise<string> {
  if (typeof file.text === 'function') {
    return file.text().catch(() => readFileWithReader(file));
  }
  return readFileWithReader(file);
}

function readFileWithReader(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ''));
    reader.onerror = () => reject(reader.error ?? new Error('Unable to read file'));
    reader.readAsText(file);
  });
}

export function downloadPilgrimBackupFile(): string {
  const payload = buildPilgrimBackupPayload();
  const dateStamp = new Date().toISOString().slice(0, 10);
  const filename = `sacred-kerala-backup-${dateStamp}.json`;
  const jsonText = JSON.stringify(payload, null, 2);
  const blob = new Blob([jsonText], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = 'noopener';
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
  return filename;
}
