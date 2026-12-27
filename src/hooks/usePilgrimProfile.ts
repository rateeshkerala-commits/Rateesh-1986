import { useCallback, useEffect, useState } from 'react';
import { getPrimaryRashiForNakshatram } from '../utils/rashiPhalamLogic';
import {
  createChecklistFromPreset,
  PILGRIM_CHECKLIST_KEY,
  PILGRIM_FAVORITES_KEY,
  PILGRIM_MALAYALAM_KEY,
  PILGRIM_PROFILE_EVENT,
  PILGRIM_RASHI_PREF_KEY,
  PILGRIM_REMINDER_KEY,
  toggleFavoriteSlug,
  type ChecklistPresetId,
  type DarshanReminder,
  type PilgrimChecklistItem,
} from '../utils/pilgrimProfileHelpers';

export interface SavedBirthStarPref {
  rashiIndex: number;
  birthNakshatramIndex: number | null;
}

const DEFAULT_FAVORITES: string[] = ['ayyappa', 'muchilot'];

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent(PILGRIM_PROFILE_EVENT, { detail: { key } }));
  } catch {
    // ignore storage quota errors
  }
}

function loadBirthStarPref(): SavedBirthStarPref {
  const parsed = readJson<Partial<SavedBirthStarPref>>(PILGRIM_RASHI_PREF_KEY, {});
  const rashiIndex =
    typeof parsed.rashiIndex === 'number' && parsed.rashiIndex >= 0 && parsed.rashiIndex < 12
      ? Math.floor(parsed.rashiIndex)
      : 0;
  const birthNakshatramIndex =
    typeof parsed.birthNakshatramIndex === 'number' &&
    parsed.birthNakshatramIndex >= 0 &&
    parsed.birthNakshatramIndex < 27
      ? Math.floor(parsed.birthNakshatramIndex)
      : null;
  return { rashiIndex, birthNakshatramIndex };
}

function loadFavorites(): string[] {
  const raw = readJson<unknown>(PILGRIM_FAVORITES_KEY, DEFAULT_FAVORITES);
  if (!Array.isArray(raw)) return DEFAULT_FAVORITES;
  return raw.filter((item): item is string => typeof item === 'string' && item.length > 0);
}

function loadChecklist(): PilgrimChecklistItem[] {
  const raw = readJson<unknown>(PILGRIM_CHECKLIST_KEY, null);
  if (!Array.isArray(raw)) return createChecklistFromPreset('sabarimala');
  return raw.filter(
    (item): item is PilgrimChecklistItem =>
      Boolean(item) &&
      typeof item === 'object' &&
      typeof (item as PilgrimChecklistItem).id === 'string' &&
      typeof (item as PilgrimChecklistItem).label === 'string' &&
      typeof (item as PilgrimChecklistItem).done === 'boolean'
  );
}

function loadReminder(): DarshanReminder | null {
  const raw = readJson<unknown>(PILGRIM_REMINDER_KEY, null);
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Partial<DarshanReminder>;
  if (typeof r.templeSlug !== 'string' || typeof r.visitDateIso !== 'string') return null;
  return {
    templeSlug: r.templeSlug,
    templeLabel: typeof r.templeLabel === 'string' ? r.templeLabel : r.templeSlug,
    visitDateIso: r.visitDateIso,
    slotLabel: typeof r.slotLabel === 'string' ? r.slotLabel : 'Morning Darshan',
    notes: typeof r.notes === 'string' ? r.notes : '',
  };
}

function loadMalayalamPref(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(PILGRIM_MALAYALAM_KEY) === 'true';
  } catch {
    return false;
  }
}

export function usePilgrimProfile() {
  const [birthStarPref, setBirthStarPref] = useState<SavedBirthStarPref>(loadBirthStarPref);
  const [favoriteSlugs, setFavoriteSlugs] = useState<string[]>(loadFavorites);
  const [checklist, setChecklist] = useState<PilgrimChecklistItem[]>(loadChecklist);
  const [reminder, setReminderState] = useState<DarshanReminder | null>(loadReminder);
  const [showMalayalam, setShowMalayalamState] = useState<boolean>(loadMalayalamPref);

  useEffect(() => {
    const syncAll = () => {
      setBirthStarPref(loadBirthStarPref());
      setFavoriteSlugs(loadFavorites());
      setChecklist(loadChecklist());
      setReminderState(loadReminder());
      setShowMalayalamState(loadMalayalamPref());
    };
    window.addEventListener(PILGRIM_PROFILE_EVENT, syncAll);
    window.addEventListener('storage', syncAll);
    return () => {
      window.removeEventListener(PILGRIM_PROFILE_EVENT, syncAll);
      window.removeEventListener('storage', syncAll);
    };
  }, []);

  const setBirthNakshatram = useCallback((idx: number | null) => {
    if (idx === null) {
      const next: SavedBirthStarPref = { ...loadBirthStarPref(), birthNakshatramIndex: null };
      setBirthStarPref(next);
      writeJson(PILGRIM_RASHI_PREF_KEY, next);
      return;
    }
    if (!Number.isInteger(idx) || idx < 0 || idx > 26) return;
    const next: SavedBirthStarPref = {
      rashiIndex: getPrimaryRashiForNakshatram(idx),
      birthNakshatramIndex: idx,
    };
    setBirthStarPref(next);
    writeJson(PILGRIM_RASHI_PREF_KEY, next);
  }, []);

  const toggleFavorite = useCallback((slug: string) => {
    const next = toggleFavoriteSlug(loadFavorites(), slug);
    setFavoriteSlugs(next);
    writeJson(PILGRIM_FAVORITES_KEY, next);
  }, []);

  const toggleChecklistItem = useCallback((id: string) => {
    const next = loadChecklist().map((item) =>
      item.id === id ? { ...item, done: !item.done } : item
    );
    setChecklist(next);
    writeJson(PILGRIM_CHECKLIST_KEY, next);
  }, []);

  const addChecklistItem = useCallback((label: string) => {
    const clean = label.trim().slice(0, 120);
    if (!clean) return;
    const newItem: PilgrimChecklistItem = {
      id: `custom-${Date.now()}`,
      label: clean,
      category: 'custom',
      done: false,
    };
    const next = [newItem, ...loadChecklist()];
    setChecklist(next);
    writeJson(PILGRIM_CHECKLIST_KEY, next);
  }, []);

  const removeChecklistItem = useCallback((id: string) => {
    const next = loadChecklist().filter((item) => item.id !== id);
    setChecklist(next);
    writeJson(PILGRIM_CHECKLIST_KEY, next);
  }, []);

  const applyChecklistPreset = useCallback((preset: ChecklistPresetId) => {
    const next = createChecklistFromPreset(preset);
    setChecklist(next);
    writeJson(PILGRIM_CHECKLIST_KEY, next);
  }, []);

  const saveReminder = useCallback((next: DarshanReminder | null) => {
    setReminderState(next);
    if (next === null) {
      try {
        window.localStorage.removeItem(PILGRIM_REMINDER_KEY);
        window.dispatchEvent(new CustomEvent(PILGRIM_PROFILE_EVENT, { detail: { key: PILGRIM_REMINDER_KEY } }));
      } catch {
        // ignore
      }
      return;
    }
    writeJson(PILGRIM_REMINDER_KEY, next);
  }, []);

  const toggleMalayalam = useCallback(() => {
    setShowMalayalamState((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(PILGRIM_MALAYALAM_KEY, String(next));
        window.dispatchEvent(new CustomEvent(PILGRIM_PROFILE_EVENT, { detail: { key: PILGRIM_MALAYALAM_KEY } }));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  return {
    birthStarPref,
    favoriteSlugs,
    checklist,
    reminder,
    showMalayalam,
    setBirthNakshatram,
    toggleFavorite,
    toggleChecklistItem,
    addChecklistItem,
    removeChecklistItem,
    applyChecklistPreset,
    saveReminder,
    toggleMalayalam,
  };
}
