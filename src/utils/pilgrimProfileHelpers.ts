export const PILGRIM_RASHI_PREF_KEY = 'sacred_rashi_phalam_pref_v1';
export const PILGRIM_FAVORITES_KEY = 'sacred_pilgrim_favorites_v1';
export const PILGRIM_CHECKLIST_KEY = 'sacred_pilgrim_checklist_v1';
export const PILGRIM_MALAYALAM_KEY = 'sacred_malayalam_script_v1';
export const PILGRIM_REMINDER_KEY = 'sacred_pilgrim_reminder_v1';
export const PILGRIM_PROFILE_EVENT = 'sacred-pilgrim-profile-changed';

export interface PilgrimChecklistItem {
  id: string;
  label: string;
  labelMalayalam?: string;
  category: 'booking' | 'offerings' | 'travel' | 'custom';
  done: boolean;
}

export interface DarshanReminder {
  templeSlug: string;
  templeLabel: string;
  visitDateIso: string; // YYYY-MM-DD
  slotLabel: string;
  notes: string;
}

export type ChecklistPresetId = 'general' | 'sabarimala' | 'north-malabar';

export const CHECKLIST_PRESETS: Record<ChecklistPresetId, ReadonlyArray<Omit<PilgrimChecklistItem, 'done'>>> = {
  general: [
    {
      id: 'gen-birth-star',
      label: 'Note family birth stars (Nakshatram) for Archana / Vazhipadu',
      labelMalayalam: 'അർച്ചനയ്ക്കായി കുടുംബാംഗങ്ങളുടെ ജന്മനക്ഷത്രങ്ങൾ കുറിക്കുക',
      category: 'offerings',
    },
    {
      id: 'gen-dress',
      label: 'Pack traditional temple attire (mundu / saree / set mundu)',
      labelMalayalam: 'പരമ്പരാഗത ക്ഷേത്ര വസ്ത്രങ്ങൾ (മുണ്ട് / സാരി) തയ്യാറാക്കുക',
      category: 'travel',
    },
    {
      id: 'gen-timings',
      label: 'Verify tomorrow’s sanctum opening & Deeparadhana timings',
      labelMalayalam: 'നാളത്തെ നട തുറക്കുന്ന സമയവും ദീപാരാധനയും ഉറപ്പാക്കുക',
      category: 'booking',
    },
    {
      id: 'gen-water',
      label: 'Carry reusable water flask, small umbrella & grippy footwear',
      labelMalayalam: 'കുടിവെള്ള കുപ്പിയും കുടയും വഴുക്കാത്ത ചെരുപ്പും കരുതുക',
      category: 'travel',
    },
  ],
  sabarimala: [
    {
      id: 'sab-virtual-q',
      label: 'Download Virtual-Q pass PDF & original photo ID',
      labelMalayalam: 'വെർച്വൽ-ക്യൂ പാസും ഒറിജിനൽ തിരിച്ചറിയൽ രേഖയും കരുതുക',
      category: 'booking',
    },
    {
      id: 'sab-irumudi',
      label: 'Check Irumudikettu ghee coconut, rice & offering items',
      labelMalayalam: 'ഇരുമുടിക്കെട്ടിലെ നെയ്‌ത്തേങ്ങയും വഴിപാട് സാമഗ്രികളും ഉറപ്പാക്കുക',
      category: 'offerings',
    },
    {
      id: 'sab-dawn',
      label: 'Set alarm for Brahma Muhurtham departure to Pamba',
      labelMalayalam: 'പുലർച്ചെ പമ്പയിലേക്ക് പുറപ്പെടാൻ അലാറം വയ്ക്കുക',
      category: 'travel',
    },
    {
      id: 'sab-rain',
      label: 'Pack waterproof Irumudi cover, poncho & light warm shawl',
      labelMalayalam: 'വാട്ടർപ്രൂഫ് കവർ, റെയിൻകോട്ട്, നേരിയ പുതപ്പ് എന്നിവ കരുതുക',
      category: 'travel',
    },
    {
      id: 'sab-health',
      label: 'Carry essential medicines, ORS sachets & blister bandages',
      labelMalayalam: 'അത്യാവശ്യ മരുന്നുകളും ORS പാക്കറ്റുകളും ബാൻഡേജും കരുതുക',
      category: 'travel',
    },
  ],
  'north-malabar': [
    {
      id: 'nm-theyyam',
      label: 'Confirm Kavu Kaliyattam / Vellattam start time with committee',
      labelMalayalam: 'കളിയാട്ട / വെള്ളാട്ട സമയം ക്ഷേത്ര സമിതിയുമായി ഉറപ്പാക്കുക',
      category: 'booking',
    },
    {
      id: 'nm-taliparamba',
      label: 'Note Rajarajeshwara evening-only men’s entry rule',
      labelMalayalam: 'രാജരാജേശ്വര ക്ഷേത്രത്തിലെ വൈകുന്നേര പ്രവേശന നിയമം ശ്രദ്ധിക്കുക',
      category: 'booking',
    },
    {
      id: 'nm-vazhipadu',
      label: 'Bring small cash for Kavu vazhipadu & Annadanam offerings',
      labelMalayalam: 'വഴിപാടിനും അന്നദാനത്തിനും ചില്ലറ തുക കരുതുക',
      category: 'offerings',
    },
    {
      id: 'nm-morning',
      label: 'Start early for riverside Parassinikadavu & Madayipara shrines',
      labelMalayalam: 'പറശ്ശിനിക്കടവ്, മാടായിക്കാവ് ദർശനത്തിന് രാവിലെ നേരത്തെ പുറപ്പെടുക',
      category: 'travel',
    },
  ],
};

export function createChecklistFromPreset(preset: ChecklistPresetId): PilgrimChecklistItem[] {
  return CHECKLIST_PRESETS[preset].map((item) => ({ ...item, done: false }));
}

export function toggleFavoriteSlug(
  current: ReadonlyArray<string>,
  slug: string,
  maxFavorites = 12
): string[] {
  if (current.includes(slug)) {
    return current.filter((item) => item !== slug);
  }
  return [slug, ...current].slice(0, maxFavorites);
}

export function computeChecklistProgress(items: ReadonlyArray<PilgrimChecklistItem>): {
  done: number;
  total: number;
  percent: number;
} {
  const total = items.length;
  if (total === 0) return { done: 0, total: 0, percent: 0 };
  const done = items.filter((item) => item.done).length;
  return { done, total, percent: Math.round((done / total) * 100) };
}

export function computeDaysUntilVisit(visitDateIso: string, now: Date = new Date()): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(visitDateIso)) return null;
  const [y, m, d] = visitDateIso.split('-').map(Number);
  // Compare dates in IST (UTC+5:30)
  const istNow = new Date(now.getTime() + 5.5 * 3600_000);
  const todayUtcMs = Date.UTC(istNow.getUTCFullYear(), istNow.getUTCMonth(), istNow.getUTCDate());
  const targetUtcMs = Date.UTC(y, m - 1, d);
  return Math.round((targetUtcMs - todayUtcMs) / 86_400_000);
}

export function formatReminderCountdownLabel(
  daysUntil: number | null,
  malayalam = false
): string {
  if (daysUntil === null) return '';
  if (daysUntil < 0) return malayalam ? 'കഴിഞ്ഞ യാത്ര' : 'Past date';
  if (daysUntil === 0) return malayalam ? 'ഇന്നാണ് ദർശനം!' : 'Darshan is today!';
  if (daysUntil === 1) return malayalam ? 'നാളെയാണ് യാത്ര' : 'Tomorrow';
  return malayalam ? `${daysUntil} ദിവസം കൂടി` : `In ${daysUntil} days`;
}
