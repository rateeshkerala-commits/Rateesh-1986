import { useState } from 'react';
import { Check, LogOut, Save } from 'lucide-react';
import {
  KAVU_HOME_PRACTICES,
  KAVU_VAZHIPADU_ITEMS,
  KAVU_VISIT_ETIQUETTE,
} from '../data/muchilotGuideData';
import { BLUEPRINT_LIMITS } from '../lib/firebase';
import { CompactRecitationBar } from './StotramPlayer';
import type { RecitationPlayerControls } from '../hooks/useRecitationPlayer';

export interface VrathamState {
  startDate: string;
  completedDays: number[];
  dailyChecklist: string[];
  reflectionNote: string;
}

interface VrathamJournalViewProps {
  userUid: string | null;
  userName: string | null;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  vratham: VrathamState;
  onSaveVratham: (next: VrathamState) => Promise<void>;
  recitation: RecitationPlayerControls;
  onOpenRecitations: () => void;
}

export function VrathamJournalView({
  userUid,
  userName,
  onSignIn,
  onSignOut,
  vratham,
  onSaveVratham,
  recitation,
  onOpenRecitations,
}: VrathamJournalViewProps) {
  const [draft, setDraft] = useState<VrathamState>({
    ...vratham,
    completedDays: [],
  });
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Sync draft when loaded journal updates externally
  const [lastSyncedKey, setLastSyncedKey] = useState(JSON.stringify(vratham));
  const incomingKey = JSON.stringify(vratham);
  if (incomingKey !== lastSyncedKey) {
    setLastSyncedKey(incomingKey);
    setDraft({
      ...vratham,
      completedDays: [],
    });
  }

  const togglePractice = (practice: string) => {
    setNotice(null);
    setDraft((prev) => {
      const exists = prev.dailyChecklist.includes(practice);
      const nextList = exists
        ? prev.dailyChecklist.filter((p) => p !== practice)
        : [...prev.dailyChecklist, practice].slice(0, BLUEPRINT_LIMITS.VRATHAM_MAX_CHECKLIST);
      return { ...prev, dailyChecklist: nextList };
    });
  };

  const handleSave = async () => {
    setNotice(null);
    if (!userUid) {
      setNotice({
        type: 'err',
        text: 'Please sign in with Google to save your Kavu offerings plan and prayer notes across devices.',
      });
      return;
    }
    setSaving(true);
    try {
      await onSaveVratham({
        startDate: draft.startDate,
        completedDays: [],
        dailyChecklist: draft.dailyChecklist.slice(0, BLUEPRINT_LIMITS.VRATHAM_MAX_CHECKLIST),
        reflectionNote: draft.reflectionNote.slice(0, BLUEPRINT_LIMITS.REFLECTION_NOTE_MAX),
      });
      setNotice({
        type: 'ok',
        text: 'Amme Bhagavathi Saranam. Your Kavu offerings plan and prayer notes have been saved.',
      });
    } catch (err) {
      setNotice({
        type: 'err',
        text: err instanceof Error ? err.message : 'Unable to save journal.',
      });
    } finally {
      setSaving(false);
    }
  };

  const selectedCount = draft.dailyChecklist.length;

  return (
    <div className="pt-4 lg:pt-6 space-y-8 sm:space-y-10">
      <header className="pb-8 border-b border-[#E5DDD0] dark:border-[#26324E] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-3">
            Offerings, Home Devotion &amp; Personal Notes
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] text-balance mb-3">
            Kavu Offerings &amp; Prayer Journal
          </h1>
          <p className="text-base text-[#44403C] dark:text-[#D1C6B5] leading-relaxed max-w-2xl">
            Unlike rigid multi-day pilgrimage trackers, devotion to Muchilot Bhagavathi Amma
            flourishes through sincere Tuesday &amp; Friday lamp lighting, truthful speech,
            traditional Kavu <em>vazhipadukal</em>, and warm <em>Annadanam</em>. Save your
            personal prayer notes and Kavu visit intentions privately below.
          </p>
        </div>

        {userUid ? (
          <div className="flex items-center gap-4 self-start">
            <span className="text-xs text-[#57534E] dark:text-[#ABA397]">
              Signed in as <strong className="text-[#1C1917] dark:text-[#F5EDE0]">{userName || 'Devotee'}</strong>
            </span>
            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#D6CEBE] dark:border-[#344263] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#1C1917] dark:hover:border-[#FCD34D]/60 whitespace-nowrap shrink-0"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={onSignIn}
            className="px-5 py-2.5 rounded-lg bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] text-sm font-medium hover:bg-[#332E2A] dark:hover:bg-[#304067] self-start whitespace-nowrap shrink-0 shadow-xs"
          >
            Sign In to Sync Notes
          </button>
        )}
      </header>

      {notice && (
        <div
          className={`p-4 rounded-xl text-sm border ${
            notice.type === 'ok'
              ? 'bg-[#ECFDF5] dark:bg-[#0B2A20] border-[#A7F3D0] dark:border-[#1E604A] text-[#065F46] dark:text-[#6EE7B7]'
              : 'bg-[#FEF2F2] dark:bg-[#2F1419] border-[#FECACA] dark:border-[#7F2A35] text-[#991B1B] dark:text-[#FCA5A5]'
          }`}
        >
          {notice.text}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 7 Cols: Traditional Kavu Vazhipadukal Reference */}
        <section className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/85 dark:bg-[#12192B]/85 p-6 sm:p-8 space-y-5 shadow-xs">
            <div className="border-b border-[#E5DDD0] dark:border-[#26324E] pb-4">
              <p className="text-xs uppercase tracking-widest text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-1">
                Traditional Offerings
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                Kavu Vazhipadukal &amp; Sevas
              </h2>
              <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#ABA397] mt-1">
                Common offerings observed across North Malabar Muchilot Kavus. Specific customs
                and timings vary by shrine committee.
              </p>
            </div>

            <div className="divide-y divide-[#E5DDD0] dark:divide-[#26324E]">
              {KAVU_VAZHIPADU_ITEMS.map((item) => (
                <div key={item.name} className="py-4 space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                      {item.name}
                    </h3>
                    <span className="text-xs text-[#9B1C1C] dark:text-[#F87171] font-medium">
                      {item.malayalamTerm}
                    </span>
                  </div>
                  <p className="text-xs text-[#57534E] dark:text-[#ABA397] font-medium">{item.occasion}</p>
                  <p className="text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">{item.meaning}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Kavu Visit Etiquette */}
          <div className="rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/75 dark:bg-[#131B2E]/75 p-6 sm:p-8 space-y-5 shadow-xs">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#9B1C1C] dark:text-[#F87171] font-semibold mb-1">
                Courtyard Decorum
              </p>
              <h2 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                Etiquette for Visiting Kaliyattam &amp; Perumkaliyattam
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {KAVU_VISIT_ETIQUETTE.map((tip, idx) => (
                <div
                  key={tip.title}
                  className="p-4 rounded-xl bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#E5DDD0] dark:border-[#26324E] space-y-1.5"
                >
                  <span className="text-xs font-semibold text-[#9B1C1C] dark:text-[#F87171] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    {tip.title}
                  </h3>
                  <p className="text-xs text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">{tip.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Right 5 Cols: Personal Home Devotion Checklist + Private Prayer Note */}
        <section className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 p-6 space-y-4 shadow-xs">
            <div className="border-b border-[#D6CEBE] dark:border-[#344263] pb-3 flex items-baseline justify-between gap-2">
              <h2 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                Home Devotion &amp; Seva Commitments
              </h2>
              <span className="text-xs text-[#9B1C1C] dark:text-[#F87171] font-medium tabular-nums shrink-0">
                {selectedCount} / {KAVU_HOME_PRACTICES.length} chosen
              </span>
            </div>
            <p className="text-xs text-[#57534E] dark:text-[#ABA397] leading-relaxed">
              Select the simple practices you wish to keep at home—whether on Tuesdays, Fridays,
              Navaratri, or ahead of your next Kavu visit.
            </p>
            <div className="space-y-2.5">
              {KAVU_HOME_PRACTICES.map((practice) => {
                const checked = draft.dailyChecklist.includes(practice);
                return (
                  <button
                    key={practice}
                    type="button"
                    onClick={() => togglePractice(practice)}
                    aria-pressed={checked}
                    className="w-full flex items-start gap-3 text-left p-3 rounded-xl bg-[#FBF9F5] dark:bg-[#0C111E] border border-[#E5DDD0] dark:border-[#26324E] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 transition-colors"
                  >
                    <span
                      className={`mt-0.5 w-4 h-4 rounded-sm border flex items-center justify-center shrink-0 transition-colors ${
                        checked
                          ? 'bg-[#9B1C1C] border-[#9B1C1C] text-[#FBF9F5]'
                          : 'border-[#A8A29E]'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3" />}
                    </span>
                    <span className="text-xs sm:text-sm text-[#292524] dark:text-[#EAE0D0] leading-snug">
                      {practice}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/85 dark:bg-[#12192B]/85 p-6 space-y-4 shadow-xs">
            <div className="flex items-center justify-between gap-3">
              <label
                htmlFor="kavu-visit-date"
                className="text-xs font-medium text-[#57534E] dark:text-[#ABA397]"
              >
                Next Kavu Visit / Sankalpam Date:
              </label>
              <input
                id="kavu-visit-date"
                type="date"
                value={draft.startDate}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, startDate: e.target.value || prev.startDate }))
                }
                className="px-3 py-1.5 rounded-lg text-xs bg-[#F4EFE6] dark:bg-[#131B2E] border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] tabular-nums"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="kavu-reflection"
                className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] block"
              >
                Personal Prayer &amp; Kavu Notes
              </label>
              <textarea
                id="kavu-reflection"
                rows={5}
                maxLength={BLUEPRINT_LIMITS.REFLECTION_NOTE_MAX}
                value={draft.reflectionNote}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, reflectionNote: e.target.value }))
                }
                placeholder="Write your family’s prayer intentions, offerings to book at your ancestral Kavu, or reflections from Kaliyattam..."
                className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#F4EFE6]/40 dark:bg-[#131B2E]/40 border border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] focus:border-[#9B1C1C] focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#9B1C1C] text-[#FBF9F5] text-sm font-medium hover:bg-[#7F1D1D] disabled:opacity-60 transition-colors shadow-xs"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving Notes...' : 'Save Kavu Journal'}
            </button>
            <p className="text-[11px] text-[#78716C] dark:text-[#8E877D] text-center">
              Notes stay strictly private to your signed-in account.
            </p>
          </div>
        </section>
      </div>

      <CompactRecitationBar
        player={recitation}
        onOpenFullPlayer={onOpenRecitations}
        heading="Evening Nilavilakku & Devi Prayer Recitation"
      />
    </div>
  );
}
