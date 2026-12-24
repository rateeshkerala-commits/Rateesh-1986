import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Languages,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  ScrollText,
  Trash2,
} from 'lucide-react';
import type { DeityPageConfig } from '../data/deityPagesData';
import {
  buildTempleContactsForTradition,
  getOfferingsForTradition,
  getScheduleForTradition,
} from '../data/vazhipaduData';
import { isSafeExternalHttpsUrl } from '../utils/mediaHelpers';
import { NAKSHATRAMS } from '../utils/panchangamLogic';
import {
  buildVazhipaduMailtoHref,
  formatVazhipaduInquiryText,
  generateInquiryRefId,
  getLocalTodayIso,
  getVazhipaduStorageKey,
  PRASADAM_PREFERENCE_LABELS,
  TIME_SLOT_LABELS,
  toTelHref,
  validateVazhipaduDraft,
  type PrasadamPreference,
  type PreferredTimeSlot,
  type VazhipaduInquiryDraft,
  type VazhipaduInquiryRecord,
  type VazhipaduValidationErrors,
} from '../utils/vazhipaduLogic';

const MALAYALAM_PREF_KEY = 'sacred_malayalam_script_v1';
const MAX_SAVED_INQUIRIES = 12;

interface VazhipaduInquiryWidgetProps {
  traditionKey: string;
  deityLabel: string;
  accentColor: string;
  activeDeityConfig?: DeityPageConfig | null;
}

function loadSavedInquiries(storageKey: string): VazhipaduInquiryRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is VazhipaduInquiryRecord =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof (item as VazhipaduInquiryRecord).refId === 'string' &&
        typeof (item as VazhipaduInquiryRecord).offeringName === 'string' &&
        typeof (item as VazhipaduInquiryRecord).templeName === 'string'
    );
  } catch {
    return [];
  }
}

export function VazhipaduInquiryWidget({
  traditionKey,
  deityLabel,
  accentColor,
  activeDeityConfig,
}: VazhipaduInquiryWidgetProps) {
  const storageKey = useMemo(() => getVazhipaduStorageKey(traditionKey), [traditionKey]);
  const contacts = useMemo(
    () => buildTempleContactsForTradition(traditionKey, activeDeityConfig),
    [traditionKey, activeDeityConfig]
  );
  const offerings = useMemo(() => getOfferingsForTradition(traditionKey), [traditionKey]);
  const schedule = useMemo(() => getScheduleForTradition(traditionKey), [traditionKey]);

  const [showMalayalam, setShowMalayalam] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    try {
      const saved = window.localStorage.getItem(MALAYALAM_PREF_KEY);
      if (saved === 'false' || saved === '0') return false;
      return true;
    } catch {
      return true;
    }
  });

  const [draft, setDraft] = useState<VazhipaduInquiryDraft>(() => ({
    templeId: contacts[0]?.id ?? '',
    offeringId: offerings[0]?.id ?? '',
    preferredDate: getLocalTodayIso(),
    timeSlot: 'morning_usha_ucha',
    devoteeName: '',
    nakshatram: '',
    gotram: '',
    personCount: 1,
    phone: '',
    email: '',
    prasadamPreference: 'temple_counter',
    notes: '',
  }));

  const [errors, setErrors] = useState<VazhipaduValidationErrors>({});
  const [activeReceipt, setActiveReceipt] = useState<VazhipaduInquiryRecord | null>(null);
  const [savedInquiries, setSavedInquiries] = useState<VazhipaduInquiryRecord[]>(() =>
    loadSavedInquiries(storageKey)
  );
  const [historyOpen, setHistoryOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Reset form selections & load isolated inquiry history when switching deity pages
  useEffect(() => {
    setDraft((prev) => ({
      ...prev,
      templeId: contacts[0]?.id ?? '',
      offeringId: offerings[0]?.id ?? '',
    }));
    setErrors({});
    setActiveReceipt(null);
    setSavedInquiries(loadSavedInquiries(storageKey));
    setHistoryOpen(false);
  }, [traditionKey, storageKey, contacts, offerings]);

  // Keep Malayalam script preference aligned with other deity guides
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === MALAYALAM_PREF_KEY) {
        setShowMalayalam(e.newValue !== 'false' && e.newValue !== '0');
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const toggleMalayalam = () => {
    setShowMalayalam((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(MALAYALAM_PREF_KEY, String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const selectedTemple = useMemo(
    () => contacts.find((c) => c.id === draft.templeId) ?? contacts[0],
    [contacts, draft.templeId]
  );
  const selectedOffering = useMemo(
    () => offerings.find((o) => o.id === draft.offeringId) ?? offerings[0],
    [offerings, draft.offeringId]
  );

  const persistInquiries = (next: VazhipaduInquiryRecord[]) => {
    setSavedInquiries(next);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  };

  const handleCopy = async (text: string, token: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(token);
      window.setTimeout(() => setCopiedId((cur) => (cur === token ? null : cur)), 2200);
    } catch {
      // clipboard blocked in sandboxed iframe — fall back silently
    }
  };

  const handleDownloadSlip = (record: VazhipaduInquiryRecord) => {
    const blob = new Blob([formatVazhipaduInquiryText(record)], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${record.refId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateVazhipaduDraft(draft);
    setErrors(validation);
    if (Object.keys(validation).length > 0 || !selectedTemple || !selectedOffering) return;

    const record: VazhipaduInquiryRecord = {
      ...draft,
      devoteeName: draft.devoteeName.trim(),
      gotram: draft.gotram.trim(),
      phone: draft.phone.trim(),
      email: draft.email.trim(),
      notes: draft.notes.trim(),
      refId: generateInquiryRefId(traditionKey),
      createdAtIso: new Date().toISOString(),
      traditionKey,
      deityLabel,
      templeName: selectedTemple.name,
      templeLocality: selectedTemple.locality,
      templePhones: [...selectedTemple.phones],
      templeEmail: selectedTemple.email,
      templeWebsite: selectedTemple.website,
      offeringName: selectedOffering.name,
      offeringMalayalam: selectedOffering.malayalam,
      offeringTiming: selectedOffering.typicalWindow,
    };

    setActiveReceipt(record);
    persistInquiries([record, ...savedInquiries].slice(0, MAX_SAVED_INQUIRIES));
  };

  const handleReset = () => {
    setDraft({
      templeId: contacts[0]?.id ?? '',
      offeringId: offerings[0]?.id ?? '',
      preferredDate: getLocalTodayIso(),
      timeSlot: 'morning_usha_ucha',
      devoteeName: '',
      nakshatram: '',
      gotram: '',
      personCount: 1,
      phone: '',
      email: '',
      prasadamPreference: 'temple_counter',
      notes: '',
    });
    setErrors({});
    setActiveReceipt(null);
  };

  const handleDeleteSaved = (refId: string) => {
    persistInquiries(savedInquiries.filter((item) => item.refId !== refId));
    if (activeReceipt?.refId === refId) {
      setActiveReceipt(null);
    }
  };

  const receiptMailto = activeReceipt ? buildVazhipaduMailtoHref(activeReceipt) : null;
  const receiptWebsiteSafe =
    activeReceipt?.templeWebsite && isSafeExternalHttpsUrl(activeReceipt.templeWebsite)
      ? activeReceipt.templeWebsite
      : null;
  const selectedTempleWebsiteSafe =
    selectedTemple?.website && isSafeExternalHttpsUrl(selectedTemple.website)
      ? selectedTemple.website
      : null;

  return (
    <section
      id="sec-vazhipadu"
      aria-labelledby="vazhipadu-heading"
      className="max-w-6xl w-full mx-auto px-4 sm:px-6 pb-16"
    >
      <div className="rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 overflow-hidden shadow-[0_10px_30px_-18px_rgba(28,25,23,0.16)]">
        {/* Header Bar */}
        <div className="px-5 sm:px-7 py-5 border-b border-[#E5DDD0] dark:border-[#26324E] bg-[#FBF9F5]/80 dark:bg-[#0C111E]/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ color: accentColor }}>
              <ScrollText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{deityLabel} · Official Contact &amp; Seva Desk</span>
            </div>
            <h2
              id="vazhipadu-heading"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-tight"
            >
              Vazhipadu &amp; Seva Booking Inquiry
            </h2>
            <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#ABA397] max-w-2xl">
              Prepare a structured offering inquiry slip with your Janma Nakshatram and send or confirm it directly with the temple office below. Saved slips stay private on your device for this deity page only.
            </p>
          </div>

          <button
            type="button"
            onClick={toggleMalayalam}
            className="self-start md:self-center inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:bg-[#EFE7DA] transition-colors shrink-0"
            aria-pressed={showMalayalam}
          >
            <Languages className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} aria-hidden="true" />
            <span>{showMalayalam ? 'Malayalam: On' : 'Malayalam: Off'}</span>
          </button>
        </div>

        <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-7">
          {/* LEFT: Structured Inquiry Form & Generated Receipt */}
          <div className="lg:col-span-7 space-y-6">
            {activeReceipt && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-xl border border-[#C9BEA8] bg-[#FBF9F5] dark:bg-[#0C111E] p-5 space-y-4 shadow-xs"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E5DDD0] dark:border-[#26324E] pb-3">
                  <div className="space-y-0.5">
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: accentColor }}>
                      <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Inquiry Reference Slip Ready</span>
                    </div>
                    <p className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] tabular-nums">
                      {activeReceipt.refId}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveReceipt(null)}
                    className="text-xs font-medium text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB] underline underline-offset-4"
                  >
                    Edit Form
                  </button>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5 text-xs">
                  <div>
                    <dt className="text-[#78716C] dark:text-[#8E877D] uppercase tracking-wider text-[10px] font-semibold">Temple / Desk</dt>
                    <dd className="text-[#1C1917] dark:text-[#F5EDE0] font-medium mt-0.5">{activeReceipt.templeName}</dd>
                  </div>
                  <div>
                    <dt className="text-[#78716C] dark:text-[#8E877D] uppercase tracking-wider text-[10px] font-semibold">Offering</dt>
                    <dd className="text-[#1C1917] dark:text-[#F5EDE0] font-medium mt-0.5">
                      {activeReceipt.offeringName}
                      {showMalayalam && activeReceipt.offeringMalayalam && (
                        <span className="block font-malayalam text-[11px] text-[#57534E] dark:text-[#ABA397] mt-0.5">
                          {activeReceipt.offeringMalayalam}
                        </span>
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#78716C] dark:text-[#8E877D] uppercase tracking-wider text-[10px] font-semibold">Preferred Date &amp; Slot</dt>
                    <dd className="text-[#1C1917] dark:text-[#F5EDE0] tabular-nums mt-0.5">
                      {activeReceipt.preferredDate} · {TIME_SLOT_LABELS[activeReceipt.timeSlot]}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#78716C] dark:text-[#8E877D] uppercase tracking-wider text-[10px] font-semibold">Devotee &amp; Nakshatram</dt>
                    <dd className="text-[#1C1917] dark:text-[#F5EDE0] mt-0.5">
                      {activeReceipt.devoteeName}
                      {activeReceipt.nakshatram ? ` · ${activeReceipt.nakshatram}` : ''}
                      {activeReceipt.personCount > 1 ? ` (${activeReceipt.personCount} persons)` : ''}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-[#78716C] dark:text-[#8E877D] uppercase tracking-wider text-[10px] font-semibold">Prasadam</dt>
                    <dd className="text-[#44403C] dark:text-[#D1C6B5] mt-0.5">{PRASADAM_PREFERENCE_LABELS[activeReceipt.prasadamPreference]}</dd>
                  </div>
                </dl>

                <div className="pt-2 flex flex-wrap gap-2">
                  {receiptMailto && (
                    <a
                      href={receiptMailto}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium text-[#FBF9F5] transition-opacity hover:opacity-90"
                      style={{ backgroundColor: accentColor }}
                    >
                      <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Email Temple Office</span>
                    </a>
                  )}
                  {activeReceipt.templePhones[0] && (
                    <a
                      href={toTelHref(activeReceipt.templePhones[0])}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6] dark:bg-[#131B2E] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:bg-[#EAE2D3] transition-colors tabular-nums"
                    >
                      <Phone className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} aria-hidden="true" />
                      <span>Call Desk</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => void handleCopy(formatVazhipaduInquiryText(activeReceipt), activeReceipt.refId)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:bg-[#EFE7DA] transition-colors"
                  >
                    {copiedId === activeReceipt.refId ? (
                      <Check className="w-3.5 h-3.5 text-[#14532D] dark:text-[#6EE7B7] shrink-0" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-[#57534E] dark:text-[#ABA397] shrink-0" aria-hidden="true" />
                    )}
                    <span>{copiedId === activeReceipt.refId ? 'Copied Slip' : 'Copy Text'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadSlip(activeReceipt)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:bg-[#EFE7DA] transition-colors"
                  >
                    <Download className="w-3.5 h-3.5 text-[#57534E] dark:text-[#ABA397] shrink-0" aria-hidden="true" />
                    <span>Download .txt</span>
                  </button>
                  {receiptWebsiteSafe && (
                    <a
                      href={receiptWebsiteSafe}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:bg-[#EFE7DA] transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-[#57534E] dark:text-[#ABA397] shrink-0" aria-hidden="true" />
                      <span>Official Portal</span>
                    </a>
                  )}
                </div>

                <p className="text-[11px] text-[#78716C] dark:text-[#8E877D] leading-relaxed">
                  No online payment is collected here. Please confirm offering availability, dakshina fee, and official receipt directly with the temple counter or Devaswom Board.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Row 1: Temple & Offering */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="vzp-temple" className="block text-xs font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Temple / Official Board Desk <span className="text-[#9B1C1C] dark:text-[#F87171]">*</span>
                  </label>
                  <select
                    id="vzp-temple"
                    value={draft.templeId}
                    onChange={(e) => setDraft((prev) => ({ ...prev, templeId: e.target.value }))}
                    className="w-full rounded-lg border border-[#CFC6B4] bg-[#FBF9F5] dark:bg-[#0C111E] px-3 py-2 text-sm text-[#1C1917] dark:text-[#F5EDE0] focus:outline-none focus:ring-2 focus:ring-[#1C1917]/20"
                  >
                    {contacts.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  {errors.templeId && (
                    <p className="text-[11px] text-[#9B1C1C] dark:text-[#F87171] flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                      {errors.templeId}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="vzp-offering" className="block text-xs font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Vazhipadu / Seva Offering <span className="text-[#9B1C1C] dark:text-[#F87171]">*</span>
                  </label>
                  <select
                    id="vzp-offering"
                    value={draft.offeringId}
                    onChange={(e) => setDraft((prev) => ({ ...prev, offeringId: e.target.value }))}
                    className="w-full rounded-lg border border-[#CFC6B4] bg-[#FBF9F5] dark:bg-[#0C111E] px-3 py-2 text-sm text-[#1C1917] dark:text-[#F5EDE0] focus:outline-none focus:ring-2 focus:ring-[#1C1917]/20"
                  >
                    {offerings.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.name} ({o.category})
                      </option>
                    ))}
                  </select>
                  {errors.offeringId && (
                    <p className="text-[11px] text-[#9B1C1C] dark:text-[#F87171] flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                      {errors.offeringId}
                    </p>
                  )}
                </div>
              </div>

              {/* Selected Offering Note */}
              {selectedOffering && (
                <div className="rounded-lg border border-[#E5DDD0] dark:border-[#26324E] bg-[#FBF9F5]/80 dark:bg-[#0C111E]/80 px-3.5 py-2.5 text-xs text-[#44403C] dark:text-[#D1C6B5] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="font-semibold text-[#1C1917] dark:text-[#F5EDE0]">{selectedOffering.name}</span>
                    {showMalayalam && (
                      <span className="ml-2 font-malayalam text-[#57534E] dark:text-[#ABA397]">
                        {selectedOffering.malayalam}
                      </span>
                    )}
                    <p className="text-[#57534E] dark:text-[#ABA397] mt-0.5">{selectedOffering.description}</p>
                  </div>
                  <span className="text-[11px] font-medium text-[#1C1917] dark:text-[#F5EDE0] whitespace-nowrap inline-flex items-center gap-1 shrink-0">
                    <Clock className="w-3 h-3 shrink-0" style={{ color: accentColor }} aria-hidden="true" />
                    {selectedOffering.typicalWindow}
                  </span>
                </div>
              )}

              {/* Row 2: Date, Slot, Persons */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-4 space-y-1.5">
                  <label htmlFor="vzp-date" className="block text-xs font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Preferred Date <span className="text-[#9B1C1C] dark:text-[#F87171]">*</span>
                  </label>
                  <input
                    id="vzp-date"
                    type="date"
                    value={draft.preferredDate}
                    min={getLocalTodayIso()}
                    onChange={(e) => setDraft((prev) => ({ ...prev, preferredDate: e.target.value }))}
                    className="w-full rounded-lg border border-[#CFC6B4] bg-[#FBF9F5] dark:bg-[#0C111E] px-3 py-2 text-sm text-[#1C1917] dark:text-[#F5EDE0] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1C1917]/20"
                  />
                  {errors.preferredDate && (
                    <p className="text-[11px] text-[#9B1C1C] dark:text-[#F87171]">{errors.preferredDate}</p>
                  )}
                </div>

                <div className="sm:col-span-5 space-y-1.5">
                  <label htmlFor="vzp-slot" className="block text-xs font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Preferred Pooja Window
                  </label>
                  <select
                    id="vzp-slot"
                    value={draft.timeSlot}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, timeSlot: e.target.value as PreferredTimeSlot }))
                    }
                    className="w-full rounded-lg border border-[#CFC6B4] bg-[#FBF9F5] dark:bg-[#0C111E] px-3 py-2 text-sm text-[#1C1917] dark:text-[#F5EDE0] focus:outline-none focus:ring-2 focus:ring-[#1C1917]/20"
                  >
                    {(Object.keys(TIME_SLOT_LABELS) as PreferredTimeSlot[]).map((slotKey) => (
                      <option key={slotKey} value={slotKey}>
                        {TIME_SLOT_LABELS[slotKey]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-3 space-y-1.5">
                  <label htmlFor="vzp-count" className="block text-xs font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Persons / Units
                  </label>
                  <input
                    id="vzp-count"
                    type="number"
                    min={1}
                    max={108}
                    value={draft.personCount}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        personCount: Math.max(1, Math.min(108, Number(e.target.value) || 1)),
                      }))
                    }
                    className="w-full rounded-lg border border-[#CFC6B4] bg-[#FBF9F5] dark:bg-[#0C111E] px-3 py-2 text-sm text-[#1C1917] dark:text-[#F5EDE0] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1C1917]/20"
                  />
                  {errors.personCount && (
                    <p className="text-[11px] text-[#9B1C1C] dark:text-[#F87171]">{errors.personCount}</p>
                  )}
                </div>
              </div>

              {/* Row 3: Devotee Name, Nakshatram, Gotram */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-5 space-y-1.5">
                  <label htmlFor="vzp-name" className="block text-xs font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Devotee Name (Sankalpam) <span className="text-[#9B1C1C] dark:text-[#F87171]">*</span>
                  </label>
                  <input
                    id="vzp-name"
                    type="text"
                    maxLength={80}
                    placeholder="Full name for archana"
                    value={draft.devoteeName}
                    onChange={(e) => setDraft((prev) => ({ ...prev, devoteeName: e.target.value }))}
                    className="w-full rounded-lg border border-[#CFC6B4] bg-[#FBF9F5] dark:bg-[#0C111E] px-3 py-2 text-sm text-[#1C1917] dark:text-[#F5EDE0] placeholder:text-[#A8A29E] focus:outline-none focus:ring-2 focus:ring-[#1C1917]/20"
                  />
                  {errors.devoteeName && (
                    <p className="text-[11px] text-[#9B1C1C] dark:text-[#F87171] flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                      {errors.devoteeName}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-4 space-y-1.5">
                  <label htmlFor="vzp-nakshatram" className="block text-xs font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Janma Nakshatram
                  </label>
                  <select
                    id="vzp-nakshatram"
                    value={draft.nakshatram}
                    onChange={(e) => setDraft((prev) => ({ ...prev, nakshatram: e.target.value }))}
                    className="w-full rounded-lg border border-[#CFC6B4] bg-[#FBF9F5] dark:bg-[#0C111E] px-3 py-2 text-sm text-[#1C1917] dark:text-[#F5EDE0] focus:outline-none focus:ring-2 focus:ring-[#1C1917]/20"
                  >
                    <option value="">Select birth star (optional)</option>
                    {NAKSHATRAMS.map((n) => (
                      <option key={n.sanskrit} value={`${n.sanskrit}${n.malayalam ? ` (${n.malayalam})` : ''}`}>
                        {n.sanskrit} {showMalayalam ? `· ${n.malayalam}` : ''}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-3 space-y-1.5">
                  <label htmlFor="vzp-gotram" className="block text-xs font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Gotram / House
                  </label>
                  <input
                    id="vzp-gotram"
                    type="text"
                    maxLength={60}
                    placeholder="Optional"
                    value={draft.gotram}
                    onChange={(e) => setDraft((prev) => ({ ...prev, gotram: e.target.value }))}
                    className="w-full rounded-lg border border-[#CFC6B4] bg-[#FBF9F5] dark:bg-[#0C111E] px-3 py-2 text-sm text-[#1C1917] dark:text-[#F5EDE0] placeholder:text-[#A8A29E] focus:outline-none focus:ring-2 focus:ring-[#1C1917]/20"
                  />
                </div>
              </div>

              {/* Row 4: Phone, Email, Prasadam */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-4 space-y-1.5">
                  <label htmlFor="vzp-phone" className="block text-xs font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Callback Phone <span className="text-[#9B1C1C] dark:text-[#F87171]">*</span>
                  </label>
                  <input
                    id="vzp-phone"
                    type="tel"
                    maxLength={24}
                    placeholder="+91 98470 00000"
                    value={draft.phone}
                    onChange={(e) => setDraft((prev) => ({ ...prev, phone: e.target.value }))}
                    className="w-full rounded-lg border border-[#CFC6B4] bg-[#FBF9F5] dark:bg-[#0C111E] px-3 py-2 text-sm text-[#1C1917] dark:text-[#F5EDE0] placeholder:text-[#A8A29E] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1C1917]/20"
                  />
                  {errors.phone && <p className="text-[11px] text-[#9B1C1C] dark:text-[#F87171]">{errors.phone}</p>}
                </div>

                <div className="sm:col-span-4 space-y-1.5">
                  <label htmlFor="vzp-email" className="block text-xs font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Reply Email
                  </label>
                  <input
                    id="vzp-email"
                    type="email"
                    maxLength={90}
                    placeholder="you@example.com"
                    value={draft.email}
                    onChange={(e) => setDraft((prev) => ({ ...prev, email: e.target.value }))}
                    className="w-full rounded-lg border border-[#CFC6B4] bg-[#FBF9F5] dark:bg-[#0C111E] px-3 py-2 text-sm text-[#1C1917] dark:text-[#F5EDE0] placeholder:text-[#A8A29E] focus:outline-none focus:ring-2 focus:ring-[#1C1917]/20"
                  />
                  {errors.email && <p className="text-[11px] text-[#9B1C1C] dark:text-[#F87171]">{errors.email}</p>}
                </div>

                <div className="sm:col-span-4 space-y-1.5">
                  <label htmlFor="vzp-prasadam" className="block text-xs font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    Prasadam Preference
                  </label>
                  <select
                    id="vzp-prasadam"
                    value={draft.prasadamPreference}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        prasadamPreference: e.target.value as PrasadamPreference,
                      }))
                    }
                    className="w-full rounded-lg border border-[#CFC6B4] bg-[#FBF9F5] dark:bg-[#0C111E] px-3 py-2 text-sm text-[#1C1917] dark:text-[#F5EDE0] focus:outline-none focus:ring-2 focus:ring-[#1C1917]/20"
                  >
                    {(Object.keys(PRASADAM_PREFERENCE_LABELS) as PrasadamPreference[]).map((pref) => (
                      <option key={pref} value={pref}>
                        {PRASADAM_PREFERENCE_LABELS[pref]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Row 5: Notes */}
              <div className="space-y-1.5">
                <label htmlFor="vzp-notes" className="block text-xs font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                  Special Intention / Family Member Stars
                </label>
                <textarea
                  id="vzp-notes"
                  rows={2}
                  maxLength={320}
                  placeholder="Optional prayer notes, additional family names & nakshatrams, or postal address inquiry..."
                  value={draft.notes}
                  onChange={(e) => setDraft((prev) => ({ ...prev, notes: e.target.value }))}
                  className="w-full rounded-lg border border-[#CFC6B4] bg-[#FBF9F5] dark:bg-[#0C111E] px-3 py-2 text-sm text-[#1C1917] dark:text-[#F5EDE0] placeholder:text-[#A8A29E] focus:outline-none focus:ring-2 focus:ring-[#1C1917]/20 resize-y"
                />
              </div>

              {/* Form Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-[#FBF9F5] shadow-xs transition-opacity hover:opacity-90"
                  style={{ backgroundColor: accentColor }}
                >
                  <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Generate Inquiry Slip</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] hover:bg-[#EFE7DA] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Reset</span>
                </button>
                <span className="text-[11px] text-[#78716C] dark:text-[#8E877D]">
                  Provide a phone number or email for the temple office to reply.
                </span>
              </div>
            </form>

            {/* Saved Local Inquiry Ledger (Strictly Isolated Per Deity) */}
            {savedInquiries.length > 0 && (
              <div className="rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FBF9F5]/75 dark:bg-[#0C111E]/75 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setHistoryOpen((prev) => !prev)}
                  className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-[#F4EFE6]/60 dark:hover:bg-[#1A243C]/60 transition-colors"
                  aria-expanded={historyOpen}
                >
                  <span className="text-xs font-semibold text-[#1C1917] dark:text-[#F5EDE0] tabular-nums">
                    Saved {deityLabel} Inquiry Slips on This Device ({savedInquiries.length})
                  </span>
                  {historyOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#57534E] dark:text-[#ABA397]" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#57534E] dark:text-[#ABA397]" aria-hidden="true" />
                  )}
                </button>
                {historyOpen && (
                  <ul className="divide-y divide-[#E5DDD0] dark:divide-[#26324E] border-t border-[#E5DDD0] dark:border-[#26324E]">
                    {savedInquiries.map((item) => {
                      const mailto = buildVazhipaduMailtoHref(item);
                      return (
                        <li
                          key={item.refId}
                          className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                        >
                          <div className="space-y-0.5 min-w-0">
                            <p className="font-semibold text-[#1C1917] dark:text-[#F5EDE0] tabular-nums truncate">
                              {item.refId} · {item.offeringName}
                            </p>
                            <p className="text-[#57534E] dark:text-[#ABA397] truncate">
                              {item.templeName} · {item.preferredDate} · {item.devoteeName}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => setActiveReceipt(item)}
                              className="px-2.5 py-1 rounded-md border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6] dark:bg-[#131B2E] text-[11px] font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:bg-[#EAE2D3]"
                            >
                              View
                            </button>
                            {mailto && (
                              <a
                                href={mailto}
                                className="px-2.5 py-1 rounded-md border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] text-[11px] font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:bg-[#EFE7DA]"
                              >
                                Email
                              </a>
                            )}
                            <button
                              type="button"
                              onClick={() => handleDeleteSaved(item.refId)}
                              aria-label={`Delete inquiry ${item.refId}`}
                              className="p-1.5 rounded-md text-[#78716C] dark:text-[#8E877D] hover:text-[#9B1C1C] dark:hover:text-[#FCA5A5] hover:bg-[#FEE2E2]/50 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* RIGHT: Direct Temple Contact Reference & Daily Pooja Schedule */}
          <aside className="lg:col-span-5 space-y-5">
            {/* Selected Temple Direct Contact Card */}
            {selectedTemple && (
              <div className="rounded-xl border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] p-5 space-y-3.5">
                <div className="space-y-1 border-b border-[#E5DDD0] dark:border-[#26324E] pb-3">
                  <p
                    className="text-[10px] font-semibold uppercase tracking-[0.14em]"
                    style={{ color: accentColor }}
                  >
                    Direct Temple Contact Reference
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-snug">
                    {selectedTemple.name}
                  </h3>
                  <p className="text-xs text-[#57534E] dark:text-[#ABA397] font-medium">{selectedTemple.boardOrRole}</p>
                </div>

                <div className="space-y-2.5 text-xs text-[#44403C] dark:text-[#D1C6B5]">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#78716C] dark:text-[#8E877D]" aria-hidden="true" />
                    <span className="leading-relaxed">{selectedTemple.locality}</span>
                  </div>

                  {selectedTemple.phones.length > 0 && (
                    <div className="space-y-1.5">
                      <p className="text-[10px] uppercase tracking-wider font-semibold text-[#78716C] dark:text-[#8E877D]">
                        Verified Phone Numbers
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedTemple.phones.map((phone) => (
                          <div key={phone} className="inline-flex items-center rounded-md border border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/80 dark:bg-[#131B2E]/80 overflow-hidden">
                            <a
                              href={toTelHref(phone)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:bg-[#EAE2D3] transition-colors tabular-nums"
                            >
                              <Phone className="w-3 h-3 shrink-0" style={{ color: accentColor }} aria-hidden="true" />
                              <span>{phone}</span>
                            </a>
                            <button
                              type="button"
                              onClick={() => void handleCopy(phone, `ph-${phone}`)}
                              aria-label={`Copy phone ${phone}`}
                              className="px-1.5 py-1 border-l border-[#E5DDD0] dark:border-[#26324E] text-[#78716C] dark:text-[#8E877D] hover:text-[#1C1917] dark:hover:text-[#FFFBEB] hover:bg-[#EAE2D3] transition-colors"
                            >
                              {copiedId === `ph-${phone}` ? (
                                <Check className="w-3 h-3 text-[#14532D] dark:text-[#6EE7B7]" aria-hidden="true" />
                              ) : (
                                <Copy className="w-3 h-3" aria-hidden="true" />
                              )}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedTemple.email && (
                    <div className="flex items-center gap-2 pt-0.5">
                      <Mail className="w-3.5 h-3.5 shrink-0 text-[#78716C] dark:text-[#8E877D]" aria-hidden="true" />
                      <a
                        href={`mailto:${selectedTemple.email}`}
                        className="font-medium underline underline-offset-4 hover:opacity-80 break-all"
                        style={{ color: accentColor }}
                      >
                        {selectedTemple.email}
                      </a>
                    </div>
                  )}

                  {selectedTempleWebsiteSafe && (
                    <div className="flex items-center gap-2">
                      <ExternalLink className="w-3.5 h-3.5 shrink-0 text-[#78716C] dark:text-[#8E877D]" aria-hidden="true" />
                      <a
                        href={selectedTempleWebsiteSafe}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium underline underline-offset-4 hover:opacity-80 break-all"
                        style={{ color: accentColor }}
                      >
                        {selectedTempleWebsiteSafe.replace(/^https?:\/\//, '')}
                      </a>
                    </div>
                  )}

                  {selectedTemple.note && (
                    <p className="text-[11px] text-[#57534E] dark:text-[#ABA397] leading-relaxed pt-2 border-t border-[#E5DDD0] dark:border-[#26324E]">
                      {selectedTemple.note}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Traditional Daily Pooja & Schedule Details */}
            <div className="rounded-xl border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] p-5 space-y-3">
              <div className="flex items-center gap-2 border-b border-[#E5DDD0] dark:border-[#26324E] pb-2.5">
                <CalendarDays className="w-4 h-4 shrink-0" style={{ color: accentColor }} aria-hidden="true" />
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-tight">
                    Daily Pooja &amp; Darshan Schedule
                  </h3>
                  <p className="text-[10px] uppercase tracking-wider text-[#78716C] dark:text-[#8E877D] font-medium">
                    Traditional Timings — Verify Locally
                  </p>
                </div>
              </div>

              <ul className="divide-y divide-[#EDE6D8]">
                {schedule.items.map((item) => (
                  <li key={item.id} className="py-2.5 first:pt-1 last:pb-1 space-y-0.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                        {item.ritual}
                      </span>
                      <span className="text-[11px] font-medium tabular-nums shrink-0" style={{ color: accentColor }}>
                        {item.typicalTime}
                      </span>
                    </div>
                    {showMalayalam && (
                      <p className="font-malayalam text-[11px] text-[#57534E] dark:text-[#ABA397] leading-snug">
                        {item.malayalam}
                      </p>
                    )}
                    <p className="text-[11px] text-[#78716C] dark:text-[#8E877D] leading-relaxed">
                      {item.note}
                    </p>
                  </li>
                ))}
              </ul>

              <p className="text-[11px] text-[#57534E] dark:text-[#ABA397] leading-relaxed pt-2 border-t border-[#E5DDD0] dark:border-[#26324E]">
                {schedule.seasonNote}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
