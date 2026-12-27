import { useMemo, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Bell,
  Check,
  CheckSquare,
  Download,
  Heart,
  Plus,
  Sparkles,
  Square,
  Star,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  applyPilgrimBackup,
  downloadPilgrimBackupFile,
  parseAndValidatePilgrimBackup,
  readBackupFileText,
} from '../utils/pilgrimBackup';
import type { AnyDeityRouteSlug } from './DeityPortalView';
import { usePilgrimProfile } from '../hooks/usePilgrimProfile';
import { calculateDailyPanchangam, NAKSHATRAMS, PANCHANGAM_LOCATIONS } from '../utils/panchangamLogic';
import { calculateTarabala, KERALA_RASHIS } from '../utils/rashiPhalamLogic';
import {
  computeChecklistProgress,
  computeDaysUntilVisit,
  formatReminderCountdownLabel,
  type ChecklistPresetId,
} from '../utils/pilgrimProfileHelpers';

export interface SanctuaryTempleEntry {
  slug: AnyDeityRouteSlug;
  name: string;
  region: string;
  accent: string;
}

interface MyPilgrimSanctuaryWidgetProps {
  allTemples: ReadonlyArray<SanctuaryTempleEntry>;
  onOpenDeity: (slug: AnyDeityRouteSlug) => void;
}

function getTomorrowIsoIst(): string {
  const ist = new Date(Date.now() + 5.5 * 3600_000 + 86_400_000);
  return `${ist.getUTCFullYear()}-${String(ist.getUTCMonth() + 1).padStart(2, '0')}-${String(
    ist.getUTCDate()
  ).padStart(2, '0')}`;
}

export function MyPilgrimSanctuaryWidget({
  allTemples,
  onOpenDeity,
}: MyPilgrimSanctuaryWidgetProps) {
  const {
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
  } = usePilgrimProfile();

  const [newTaskText, setNewTaskText] = useState('');
  const [editingReminder, setEditingReminder] = useState(false);
  const [draftSlug, setDraftSlug] = useState<string>(reminder?.templeSlug ?? 'ayyappa');
  const [draftDate, setDraftDate] = useState<string>(reminder?.visitDateIso ?? getTomorrowIsoIst());
  const [draftSlot, setDraftSlot] = useState<string>(reminder?.slotLabel ?? 'Morning Darshan');
  const [draftNotes, setDraftNotes] = useState<string>(reminder?.notes ?? '');
  const [backupNotice, setBackupNotice] = useState<{ kind: 'ok' | 'error'; text: string } | null>(
    null
  );
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const showBackupNotice = (kind: 'ok' | 'error', text: string) => {
    setBackupNotice({ kind, text });
    window.setTimeout(() => {
      setBackupNotice((current) => (current?.text === text ? null : current));
    }, 4500);
  };

  const handleExportBackup = () => {
    try {
      const filename = downloadPilgrimBackupFile();
      showBackupNotice(
        'ok',
        showMalayalam
          ? `ബാക്കപ്പ് ഡൗൺലോഡ് ചെയ്തു (${filename}).`
          : `Saved local backup (${filename}). Keep it to restore on any device.`
      );
    } catch {
      showBackupNotice(
        'error',
        showMalayalam ? 'ബാക്കപ്പ് തയ്യാറാക്കാനായില്ല.' : 'Could not create backup file on this device.'
      );
    }
  };

  const handleImportBackup = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const rawText = await readBackupFileText(file);
      const result = parseAndValidatePilgrimBackup(rawText);
      if (!result.ok) {
        showBackupNotice('error', result.error);
        return;
      }
      applyPilgrimBackup(result.payload);
      showBackupNotice(
        'ok',
        showMalayalam
          ? `പുനഃസ്ഥാപിച്ചു: ${result.summary.favoritesCount} ക്ഷേത്രങ്ങൾ, ${result.summary.checklistCount} കുറിപ്പുകൾ.`
          : `Restored ${result.summary.favoritesCount} favorites and ${result.summary.checklistCount} checklist items.`
      );
    } catch {
      showBackupNotice(
        'error',
        showMalayalam ? 'ഫയൽ വായിക്കാനായില്ല.' : 'Unable to read the selected backup file.'
      );
    }
  };

  const favoriteTemples = useMemo(() => {
    const bySlug = new Map(allTemples.map((t) => [t.slug, t]));
    return favoriteSlugs
      .map((slug) => bySlug.get(slug as AnyDeityRouteSlug))
      .filter((t): t is SanctuaryTempleEntry => Boolean(t));
  }, [allTemples, favoriteSlugs]);

  const progress = useMemo(() => computeChecklistProgress(checklist), [checklist]);

  const todayPanchangam = useMemo(
    () => calculateDailyPanchangam(new Date(), PANCHANGAM_LOCATIONS[1] ?? PANCHANGAM_LOCATIONS[0]),
    []
  );

  const tarabala = useMemo(() => {
    if (birthStarPref.birthNakshatramIndex === null) return null;
    return calculateTarabala(birthStarPref.birthNakshatramIndex, todayPanchangam.nakshatram.index);
  }, [birthStarPref.birthNakshatramIndex, todayPanchangam.nakshatram.index]);

  const activeRashi = KERALA_RASHIS[birthStarPref.rashiIndex] ?? KERALA_RASHIS[0];
  const daysUntil = reminder ? computeDaysUntilVisit(reminder.visitDateIso) : null;

  const handleAddChecklist = (e: FormEvent) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    addChecklistItem(newTaskText);
    setNewTaskText('');
  };

  const handleSaveReminder = (e: FormEvent) => {
    e.preventDefault();
    const matched = allTemples.find((t) => t.slug === draftSlug);
    saveReminder({
      templeSlug: draftSlug,
      templeLabel: matched?.name ?? 'Sacred Temple',
      visitDateIso: draftDate,
      slotLabel: draftSlot,
      notes: draftNotes.trim().slice(0, 120),
    });
    setEditingReminder(false);
  };

  const openReminderEditor = () => {
    setDraftSlug(reminder?.templeSlug ?? favoriteTemples[0]?.slug ?? 'ayyappa');
    setDraftDate(reminder?.visitDateIso ?? getTomorrowIsoIst());
    setDraftSlot(reminder?.slotLabel ?? 'Morning Darshan');
    setDraftNotes(reminder?.notes ?? '');
    setEditingReminder(true);
  };

  return (
    <section
      id="my-sanctuary"
      aria-label="My Sanctuary, Favorite Temples and Darshan Checklist"
      className="scroll-mt-20 pt-8 sm:pt-10 space-y-5"
    >
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5DDD0] dark:border-[#26324E] pb-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] font-semibold text-[#9B1C1C] dark:text-[#FDE68A]">
            <Star className="w-3.5 h-3.5 shrink-0" />
            <span>
              {showMalayalam
                ? 'എന്റെ തീർത്ഥാടനം · ഈ ഉപകരണത്തിൽ സേവ് ചെയ്തത്'
                : 'My Sanctuary · Saved Locally on This Device'}
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F5EDE0]">
            {showMalayalam
              ? 'എന്റെ ജന്മനക്ഷത്രം, പ്രിയ ക്ഷേത്രങ്ങൾ & തയ്യാറെടുപ്പുകൾ'
              : 'My Birth Star, Favorite Shrines & Checklist'}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={(e) => void handleImportBackup(e)}
            className="sr-only"
            aria-label="Import sanctuary backup JSON file"
          />
          <button
            type="button"
            onClick={handleExportBackup}
            title="Download favorites, birth star, checklist, reminder & itinerary as JSON"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF] dark:bg-[#131B2E] text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#14532D] dark:hover:border-[#6EE7B7] transition-colors"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            <span>{showMalayalam ? 'ബാക്കപ്പ്' : 'Export'}</span>
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            title="Restore from a previously exported JSON backup"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF] dark:bg-[#131B2E] text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C] dark:hover:border-[#FCD34D] transition-colors"
          >
            <Upload className="w-3.5 h-3.5 shrink-0" />
            <span>{showMalayalam ? 'പുനഃസ്ഥാപിക്കുക' : 'Import'}</span>
          </button>
          <button
            type="button"
            aria-pressed={showMalayalam}
            onClick={toggleMalayalam}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              showMalayalam
                ? 'bg-[#9B1C1C] border-[#9B1C1C] text-[#FBF9F5]'
                : 'bg-[#F4EFE6] dark:bg-[#131B2E] border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C]'
            }`}
          >
            {showMalayalam ? 'മലയാളം ✓' : 'മലയാളം'}
          </button>
        </div>
      </div>

      {backupNotice && (
        <div
          role={backupNotice.kind === 'error' ? 'alert' : 'status'}
          className={`rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
            backupNotice.kind === 'ok'
              ? 'border-[#14532D]/30 bg-[#F0FDF4] dark:bg-[#0F261D]/75 text-[#14532D] dark:text-[#A7F3D0]'
              : 'border-[#991B1B]/30 bg-[#FEF2F2] dark:bg-[#2B151A]/80 text-[#991B1B] dark:text-[#FCA5A5]'
          }`}
        >
          {backupNotice.text}
        </div>
      )}

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Birth Star + Favorite Temples + Darshan Reminder */}
        <div className="lg:col-span-6 space-y-5 flex flex-col">
          {/* Birth Star Personalization Card */}
          <article className="rounded-2xl border border-[#D6CEBE] dark:border-[#344263] border-t-4 border-t-[#B45309] dark:border-t-[#F59E0B] bg-[#FFFFFF]/95 dark:bg-[#11192C]/95 p-5 space-y-3.5 shadow-[0_12px_32px_-20px_rgba(28,25,23,0.18)]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B45309] dark:text-[#FCD34D]">
                  <Sparkles className="w-3.5 h-3.5" />
                  {showMalayalam ? 'ജന്മനക്ഷത്രം & രാശി' : 'Saved Birth Star (Synced)'}
                </p>
                <p className="text-xs text-[#57534E] dark:text-[#ABA397] mt-0.5">
                  {showMalayalam
                    ? 'രാശിഫലത്തിലും പഞ്ചാംഗത്തിലും സ്വയമേവ ഉപയോഗിക്കുന്നു.'
                    : 'Auto-synced with Daily Rashi Phalam & Panchangam.'}
                </p>
              </div>
              <select
                aria-label="Select your saved birth star"
                value={birthStarPref.birthNakshatramIndex ?? ''}
                onChange={(e) => {
                  const val = e.target.value;
                  setBirthNakshatram(val === '' ? null : Number(val));
                }}
                className="px-3 py-2 rounded-lg text-xs font-medium bg-[#F4EFE6] dark:bg-[#19233D] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none cursor-pointer"
              >
                <option value="">
                  {showMalayalam ? 'നക്ഷത്രം തിരഞ്ഞെടുക്കുക' : 'Choose Nakshatram…'}
                </option>
                {NAKSHATRAMS.map((n, idx) => (
                  <option key={n.sanskrit} value={idx}>
                    {showMalayalam ? `${n.malayalam} (${n.sanskrit})` : `${n.malayalam} / ${n.sanskrit}`}
                  </option>
                ))}
              </select>
            </div>

            {birthStarPref.birthNakshatramIndex !== null && tarabala ? (
              <div className="rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FBF9F5] dark:bg-[#0C111E]/70 p-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="text-xs font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    {NAKSHATRAMS[birthStarPref.birthNakshatramIndex].malayalam} ·{' '}
                    <span className="font-normal text-[#57534E] dark:text-[#ABA397]">
                      {showMalayalam
                        ? `${activeRashi.malayalamScript} (${activeRashi.malayalamName})`
                        : `${activeRashi.englishName} (${activeRashi.malayalamName})`}
                    </span>
                  </p>
                  <p className="text-[11px] text-[#44403C] dark:text-[#D1C6B5]">
                    {showMalayalam ? 'ഇന്നത്തെ താരാബലം:' : 'Today’s Tarabala:'}{' '}
                    <strong className="text-[#14532D] dark:text-[#6EE7B7]">
                      {showMalayalam ? tarabala.malayalam : tarabala.name}
                    </strong>{' '}
                    — {tarabala.meaning}
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-xs text-[#57534E] dark:text-[#ABA397] rounded-xl bg-[#F4EFE6]/60 dark:bg-[#151F35] px-3.5 py-2.5">
                {showMalayalam
                  ? 'ഇന്നത്തെ താരാബലവും രാശിഫലവും സ്വയമേവ കാണാൻ നിങ്ങളുടെ ജന്മനക്ഷത്രം തിരഞ്ഞെടുക്കൂ.'
                  : 'Select your birth star once to see your daily Tarabala and auto-personalize Rashi Phalam everywhere.'}
              </p>
            )}
          </article>

          {/* Favorite Temples Card */}
          <article className="rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF]/95 dark:bg-[#11192C]/95 p-5 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9B1C1C] dark:text-[#FCA5A5]">
                <Heart className="w-3.5 h-3.5 fill-current" />
                {showMalayalam
                  ? `പ്രിയപ്പെട്ട ക്ഷേത്രങ്ങൾ (${favoriteTemples.length})`
                  : `Favorite Shrines (${favoriteTemples.length})`}
              </p>
              <a
                href="#deity-launch-directory"
                className="text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:text-[#9B1C1C] dark:hover:text-[#FDE68A] underline underline-offset-4"
              >
                {showMalayalam ? 'കൂടുതൽ ചേർക്കുക' : 'Manage below'}
              </a>
            </div>

            {favoriteTemples.length === 0 ? (
              <p className="text-xs text-[#57534E] dark:text-[#ABA397] rounded-xl bg-[#F4EFE6]/60 dark:bg-[#151F35] px-3.5 py-3">
                {showMalayalam
                  ? 'താഴെയുള്ള ക്ഷേത്ര പട്ടികയിലെ ♥ ബട്ടണിൽ അമർത്തി നിങ്ങളുടെ പ്രിയപ്പെട്ട ക്ഷേത്രങ്ങൾ ഇവിടെ സൂക്ഷിക്കാം.'
                  : 'Tap the heart icon on any temple card in the directory below to pin it here for one-tap access.'}
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {favoriteTemples.map((temple) => (
                  <div
                    key={temple.slug}
                    className="group rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FBF9F5] dark:bg-[#0C111E]/75 p-3 flex items-center justify-between gap-2 hover:border-[#C7B89E] dark:hover:border-[#53648D] transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenDeity(temple.slug)}
                      className="text-left min-w-0 flex-1"
                    >
                      <p
                        className="text-[10px] font-semibold truncate"
                        style={{ color: temple.accent }}
                      >
                        {temple.region}
                      </p>
                      <p className="text-sm font-serif font-semibold text-[#1C1917] dark:text-[#F5EDE0] truncate group-hover:underline underline-offset-2">
                        {temple.name}
                      </p>
                    </button>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => onOpenDeity(temple.slug)}
                        aria-label={`Open ${temple.name}`}
                        className="p-1.5 rounded-lg text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#F5EDE0] hover:bg-[#EFE9DD] dark:hover:bg-[#1E2A45]"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleFavorite(temple.slug)}
                        aria-label={`Remove ${temple.name} from favorites`}
                        className="p-1.5 rounded-lg text-[#9B1C1C] dark:text-[#FCA5A5] hover:bg-[#FEF2F2] dark:hover:bg-[#2F1419]"
                      >
                        <Heart className="w-3.5 h-3.5 fill-current" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </article>

          {/* Darshan Reminder Card */}
          <article className="rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF]/95 dark:bg-[#11192C]/95 p-5 space-y-3 flex-1 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#14532D] dark:text-[#6EE7B7]">
                <Bell className="w-3.5 h-3.5" />
                {showMalayalam ? 'ദർശന ഓർമ്മക്കുറിപ്പ്' : 'Next Darshan Reminder'}
              </p>
              {!editingReminder && (
                <button
                  type="button"
                  onClick={openReminderEditor}
                  className="text-xs font-medium text-[#14532D] dark:text-[#6EE7B7] hover:underline underline-offset-4"
                >
                  {reminder
                    ? showMalayalam ? 'മാറ്റുക' : 'Edit'
                    : showMalayalam ? '+ സജ്ജീകരിക്കുക' : '+ Set reminder'}
                </button>
              )}
            </div>

            {editingReminder ? (
              <form onSubmit={handleSaveReminder} className="space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <select
                    aria-label="Reminder temple"
                    value={draftSlug}
                    onChange={(e) => setDraftSlug(e.target.value)}
                    className="px-3 py-2 rounded-lg text-xs bg-[#F4EFE6] dark:bg-[#19233D] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0]"
                  >
                    {allTemples.map((t) => (
                      <option key={t.slug} value={t.slug}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="date"
                    aria-label="Reminder visit date"
                    value={draftDate}
                    onChange={(e) => setDraftDate(e.target.value)}
                    required
                    className="px-3 py-2 rounded-lg text-xs bg-[#F4EFE6] dark:bg-[#19233D] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <select
                    aria-label="Darshan time slot"
                    value={draftSlot}
                    onChange={(e) => setDraftSlot(e.target.value)}
                    className="px-3 py-2 rounded-lg text-xs bg-[#F4EFE6] dark:bg-[#19233D] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0]"
                  >
                    <option value="Brahma Muhurtham (Dawn)">Brahma Muhurtham (Dawn)</option>
                    <option value="Morning Darshan">Morning Darshan</option>
                    <option value="Midday / Uchappooja">Midday / Uchappooja</option>
                    <option value="Evening Deeparadhana">Evening Deeparadhana</option>
                  </select>
                  <input
                    type="text"
                    aria-label="Optional reminder note"
                    value={draftNotes}
                    onChange={(e) => setDraftNotes(e.target.value)}
                    placeholder={showMalayalam ? 'കുറിപ്പ് (ഉദാ: Virtual-Q)' : 'Note (e.g. Virtual-Q ref)'}
                    className="px-3 py-2 rounded-lg text-xs bg-[#F4EFE6] dark:bg-[#19233D] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0]"
                  />
                </div>
                <div className="flex items-center justify-end gap-2">
                  {reminder && (
                    <button
                      type="button"
                      onClick={() => {
                        saveReminder(null);
                        setEditingReminder(false);
                      }}
                      className="px-3 py-1.5 rounded-lg text-xs text-[#991B1B] dark:text-[#FCA5A5] hover:bg-[#FEF2F2] dark:hover:bg-[#2F1419]"
                    >
                      Clear
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setEditingReminder(false)}
                    className="px-3 py-1.5 rounded-lg text-xs border border-[#D6CEBE] dark:border-[#344263] text-[#57534E] dark:text-[#ABA397]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-[#14532D] text-[#FBF9F5] hover:bg-[#0F3F22]"
                  >
                    Save
                  </button>
                </div>
              </form>
            ) : reminder ? (
              <div className="rounded-xl border border-[#14532D]/25 dark:border-[#34D399]/30 bg-[#F0FDF4]/80 dark:bg-[#0F261D]/70 p-3.5 flex items-start justify-between gap-3">
                <div className="space-y-0.5 min-w-0">
                  <p className="font-serif text-lg font-semibold text-[#14532D] dark:text-[#A7F3D0] leading-tight">
                    {reminder.templeLabel}
                  </p>
                  <p className="text-xs text-[#44403C] dark:text-[#D1C6B5]">
                    {reminder.visitDateIso} · {reminder.slotLabel}
                  </p>
                  {reminder.notes && (
                    <p className="text-[11px] text-[#57534E] dark:text-[#ABA397]">{reminder.notes}</p>
                  )}
                </div>
                <span className="px-2.5 py-1 rounded-md bg-[#14532D] text-[#FBF9F5] text-[11px] font-semibold whitespace-nowrap shrink-0">
                  {formatReminderCountdownLabel(daysUntil, showMalayalam)}
                </span>
              </div>
            ) : (
              <p className="text-xs text-[#57534E] dark:text-[#ABA397] rounded-xl bg-[#F4EFE6]/60 dark:bg-[#151F35] px-3.5 py-2.5">
                {showMalayalam
                  ? 'നിങ്ങളുടെ അടുത്ത ക്ഷേത്ര ദർശന തീയതിയും സമയവും ഇവിടെ ഓർമ്മക്കുറിപ്പായി സൂക്ഷിക്കൂ.'
                  : 'Save your next temple visit date and darshan slot to see a quick countdown right on the home screen.'}
              </p>
            )}
          </article>
        </div>

        {/* Right: Pilgrim Pre-Travel Checklist */}
        <article className="lg:col-span-6 rounded-2xl border border-[#D6CEBE] dark:border-[#344263] border-t-4 border-t-[#14532D] dark:border-t-[#34D399] bg-[#FFFFFF]/95 dark:bg-[#11192C]/95 p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-[0_12px_32px_-20px_rgba(28,25,23,0.18)]">
          <div className="space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#14532D] dark:text-[#6EE7B7]">
                  <CheckSquare className="w-3.5 h-3.5" />
                  {showMalayalam ? 'യാത്രാ ചെക്ക്‌ലിസ്റ്റ്' : 'Pre-Travel Checklist'}
                </p>
                <p className="text-xs text-[#57534E] dark:text-[#ABA397] mt-0.5 tabular-nums">
                  {progress.done} of {progress.total} completed ({progress.percent}%)
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { id: 'sabarimala', label: showMalayalam ? 'ശബരിമല' : 'Sabarimala' },
                    { id: 'north-malabar', label: showMalayalam ? 'ഉത്തര മലബാർ' : 'Malabar' },
                    { id: 'general', label: showMalayalam ? 'പൊതുവായത്' : 'General' },
                  ] as ReadonlyArray<{ id: ChecklistPresetId; label: string }>
                ).map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applyChecklistPreset(preset.id)}
                    className="px-2.5 py-1 rounded-md text-[11px] font-medium border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6] dark:bg-[#19233D] text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#14532D] dark:hover:border-[#6EE7B7] transition-colors"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Progress bar */}
            <div className="h-2 rounded-full bg-[#EFE9DD] dark:bg-[#1A243C] overflow-hidden">
              <div
                className="h-full bg-[#14532D] dark:bg-[#34D399] transition-all duration-300"
                style={{ width: `${progress.percent}%` }}
              />
            </div>

            {/* Checklist items */}
            <ul className="space-y-2 max-h-[320px] overflow-y-auto pr-1">
              {checklist.map((item) => (
                <li
                  key={item.id}
                  className={`flex items-start justify-between gap-2.5 rounded-xl border p-3 transition-colors ${
                    item.done
                      ? 'border-[#14532D]/25 bg-[#F0FDF4]/60 dark:bg-[#0F261D]/45'
                      : 'border-[#E5DDD0] dark:border-[#26324E] bg-[#FBF9F5] dark:bg-[#0C111E]/70'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleChecklistItem(item.id)}
                    className="flex items-start gap-2.5 text-left flex-1 min-w-0"
                  >
                    {item.done ? (
                      <span className="mt-0.5 w-4 h-4 rounded bg-[#14532D] text-[#FBF9F5] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3" />
                      </span>
                    ) : (
                      <Square className="mt-0.5 w-4 h-4 text-[#78716C] dark:text-[#ABA397] shrink-0" />
                    )}
                    <span
                      className={`text-xs sm:text-sm leading-snug ${
                        item.done
                          ? 'line-through text-[#57534E] dark:text-[#ABA397]'
                          : 'text-[#1C1917] dark:text-[#F5EDE0]'
                      }`}
                    >
                      {showMalayalam && item.labelMalayalam ? item.labelMalayalam : item.label}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => removeChecklistItem(item.id)}
                    aria-label={`Remove ${item.label}`}
                    className="p-1 rounded text-[#78716C] hover:text-[#991B1B] dark:hover:text-[#FCA5A5] shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Add Custom Task */}
          <form onSubmit={handleAddChecklist} className="flex items-center gap-2 pt-2 border-t border-[#E5DDD0] dark:border-[#26324E]">
            <input
              type="text"
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              placeholder={
                showMalayalam
                  ? 'പുതിയ ഓർമ്മക്കുറിപ്പ് ചേർക്കൂ...'
                  : 'Add custom packing item or reminder…'
              }
              className="flex-1 min-w-0 px-3 py-2 rounded-lg text-xs bg-[#F4EFE6] dark:bg-[#19233D] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#14532D] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#14532D] text-[#FBF9F5] hover:bg-[#0F3F22] transition-colors shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              {showMalayalam ? 'ചേർക്കുക' : 'Add'}
            </button>
          </form>
        </article>
      </div>
    </section>
  );
}
