export type PrasadamPreference = 'temple_counter' | 'postal_dispatch' | 'sankalpam_only';

export type PreferredTimeSlot =
  | 'morning_usha_ucha'
  | 'evening_deeparadhana_athazha'
  | 'festival_special'
  | 'confirm_with_office';

export interface VazhipaduInquiryDraft {
  templeId: string;
  offeringId: string;
  preferredDate: string;
  timeSlot: PreferredTimeSlot;
  devoteeName: string;
  nakshatram: string;
  gotram: string;
  personCount: number;
  phone: string;
  email: string;
  prasadamPreference: PrasadamPreference;
  notes: string;
}

export interface VazhipaduInquiryRecord extends VazhipaduInquiryDraft {
  refId: string;
  createdAtIso: string;
  traditionKey: string;
  deityLabel: string;
  templeName: string;
  templeLocality: string;
  templePhones: string[];
  templeEmail?: string;
  templeWebsite?: string;
  offeringName: string;
  offeringMalayalam?: string;
  offeringTiming: string;
}

export interface VazhipaduValidationErrors {
  templeId?: string;
  offeringId?: string;
  preferredDate?: string;
  devoteeName?: string;
  phone?: string;
  email?: string;
  personCount?: string;
}

export const TIME_SLOT_LABELS: Record<PreferredTimeSlot, string> = {
  morning_usha_ucha: 'Morning (Usha Pooja – Ucha Pooja)',
  evening_deeparadhana_athazha: 'Evening (Deeparadhana – Athazha Pooja)',
  festival_special: 'Festival / Special Day Slot',
  confirm_with_office: 'Confirm Best Slot with Temple Office',
};

export const PRASADAM_PREFERENCE_LABELS: Record<PrasadamPreference, string> = {
  temple_counter: 'Collect at Temple Counter',
  postal_dispatch: 'Postal Dispatch (confirm postage with office)',
  sankalpam_only: 'Archana / Sankalpam Only (in absentia)',
};

export function generateInquiryRefId(
  traditionKey: string,
  now: Date = new Date(),
  randomSuffix?: number
): string {
  const code = traditionKey
    .replace(/[^a-zA-Z0-9]/g, '')
    .toUpperCase()
    .slice(0, 4)
    .padEnd(3, 'X');
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const suffix =
    typeof randomSuffix === 'number'
      ? String(Math.abs(Math.floor(randomSuffix)) % 10000).padStart(4, '0')
      : String(Math.floor(1000 + Math.random() * 9000));
  return `VZP-${code}-${y}${m}${d}-${suffix}`;
}

export function validateVazhipaduDraft(draft: VazhipaduInquiryDraft): VazhipaduValidationErrors {
  const errors: VazhipaduValidationErrors = {};

  if (!draft.templeId.trim()) {
    errors.templeId = 'Please select a temple or official board desk.';
  }
  if (!draft.offeringId.trim()) {
    errors.offeringId = 'Please choose a vazhipadu or seva offering.';
  }
  if (!draft.preferredDate || !/^\d{4}-\d{2}-\d{2}$/.test(draft.preferredDate)) {
    errors.preferredDate = 'Please enter a valid preferred date.';
  }
  if (draft.devoteeName.trim().length < 2) {
    errors.devoteeName = 'Please enter the devotee name for the sankalpam.';
  }
  const phoneDigits = draft.phone.replace(/\D/g, '');
  if (phoneDigits.length > 0 && phoneDigits.length < 7) {
    errors.phone = 'Please enter a valid phone number or leave it blank.';
  }
  const cleanEmail = draft.email.trim();
  if (cleanEmail.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    errors.email = 'Please enter a valid email address or leave it blank.';
  }
  if (!phoneDigits && !cleanEmail) {
    errors.phone = 'Provide a callback phone number or email address.';
  }
  if (!Number.isFinite(draft.personCount) || draft.personCount < 1 || draft.personCount > 108) {
    errors.personCount = 'Enter a count between 1 and 108.';
  }

  return errors;
}

export function formatVazhipaduInquiryText(record: VazhipaduInquiryRecord): string {
  const lines: string[] = [
    `VAZHIPADU & SEVA BOOKING INQUIRY`,
    `Reference ID: ${record.refId}`,
    `Tradition / Deity: ${record.deityLabel}`,
    `Temple / Office: ${record.templeName}`,
    `Location: ${record.templeLocality}`,
    ``,
    `OFFERING DETAILS`,
    `Vazhipadu / Seva: ${record.offeringName}${record.offeringMalayalam ? ` (${record.offeringMalayalam})` : ''}`,
    `Preferred Date: ${record.preferredDate}`,
    `Preferred Slot: ${TIME_SLOT_LABELS[record.timeSlot]}`,
    `Typical Pooja Window: ${record.offeringTiming}`,
    `Count / Persons: ${record.personCount}`,
    `Prasadam Preference: ${PRASADAM_PREFERENCE_LABELS[record.prasadamPreference]}`,
    ``,
    `DEVOTEE SANKALPAM DETAILS`,
    `Name: ${record.devoteeName.trim()}`,
    `Nakshatram: ${record.nakshatram || 'Not specified'}`,
  ];

  if (record.gotram.trim()) {
    lines.push(`Gotram / Family House: ${record.gotram.trim()}`);
  }
  if (record.phone.trim()) {
    lines.push(`Callback Phone: ${record.phone.trim()}`);
  }
  if (record.email.trim()) {
    lines.push(`Reply Email: ${record.email.trim()}`);
  }
  if (record.notes.trim()) {
    lines.push(`Special Intention / Notes: ${record.notes.trim()}`);
  }

  lines.push(
    ``,
    `Note: This is a pre-booking inquiry slip. Please confirm availability, exact pooja timings, dakshina amount, and official receipt directly with the temple office.`
  );

  return lines.join('\n');
}

export function buildVazhipaduMailtoHref(record: VazhipaduInquiryRecord): string | null {
  if (!record.templeEmail || !record.templeEmail.trim()) return null;
  const subject = `Vazhipadu / Seva Inquiry [${record.refId}] — ${record.offeringName} (${record.preferredDate})`;
  const body = formatVazhipaduInquiryText(record);
  return `mailto:${encodeURIComponent(record.templeEmail.trim())}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function toTelHref(phone: string): string {
  return `tel:${phone.replace(/[^+\d]/g, '')}`;
}

export function getVazhipaduStorageKey(traditionKey: string): string {
  const safe = traditionKey.toLowerCase().replace(/[^a-z0-9_-]/g, '');
  return `vazhipadu_inquiries_${safe || 'general'}_v1`;
}

export function getLocalTodayIso(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
