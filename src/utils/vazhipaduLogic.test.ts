import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildVazhipaduMailtoHref,
  formatVazhipaduInquiryText,
  generateInquiryRefId,
  getVazhipaduStorageKey,
  toTelHref,
  validateVazhipaduDraft,
  type VazhipaduInquiryDraft,
  type VazhipaduInquiryRecord,
} from './vazhipaduLogic';

const BASE_DRAFT: VazhipaduInquiryDraft = {
  templeId: 'sabarimala-sannidhanam',
  offeringId: 'ayyappa-neyyabhishekam',
  preferredDate: '2026-12-27',
  timeSlot: 'morning_usha_ucha',
  devoteeName: 'Arjun Nair',
  nakshatram: 'Rohini (രോഹിണി)',
  gotram: 'Bharadwaja',
  personCount: 2,
  phone: '+91 98470 12345',
  email: 'arjun@example.com',
  prasadamPreference: 'temple_counter',
  notes: 'Mandala season inquiry',
};

test('generateInquiryRefId creates deterministic formatted IDs', () => {
  const ref = generateInquiryRefId('ayyappa', new Date(2026, 11, 23), 4821);
  assert.equal(ref, 'VZP-AYYA-20261223-4821');
});

test('validateVazhipaduDraft accepts valid input and rejects missing contact or name', () => {
  assert.deepEqual(validateVazhipaduDraft(BASE_DRAFT), {});

  const invalid = validateVazhipaduDraft({
    ...BASE_DRAFT,
    devoteeName: 'A',
    phone: '',
    email: '',
    personCount: 0,
  });
  assert.ok(invalid.devoteeName);
  assert.ok(invalid.phone);
  assert.ok(invalid.personCount);
});

test('formatVazhipaduInquiryText and buildVazhipaduMailtoHref compose complete inquiry slips', () => {
  const record: VazhipaduInquiryRecord = {
    ...BASE_DRAFT,
    refId: 'VZP-AYYA-20261223-4821',
    createdAtIso: '2026-12-23T12:00:00.000Z',
    traditionKey: 'ayyappa',
    deityLabel: 'Swamy Ayyappa',
    templeName: 'Sabarimala Sree Dharma Sastha Temple',
    templeLocality: 'Sannidhanam, Pathanamthitta District, Kerala',
    templePhones: ['04735-202026'],
    templeEmail: 'eosabarimala@gmail.com',
    templeWebsite: 'https://sabarimala.kerala.gov.in',
    offeringName: 'Neyyabhishekam (Ghee Offering)',
    offeringMalayalam: 'നെയ്യഭിഷേകം',
    offeringTiming: '3:30 AM – 11:00 AM',
  };

  const text = formatVazhipaduInquiryText(record);
  assert.match(text, /VZP-AYYA-20261223-4821/);
  assert.match(text, /Arjun Nair/);
  assert.match(text, /Neyyabhishekam/);

  const mailto = buildVazhipaduMailtoHref(record);
  assert.ok(mailto);
  assert.ok(mailto.startsWith('mailto:eosabarimala%40gmail.com?'));
  assert.equal(buildVazhipaduMailtoHref({ ...record, templeEmail: undefined }), null);
});

test('getVazhipaduStorageKey isolates keys per deity and toTelHref strips label text', () => {
  assert.equal(getVazhipaduStorageKey('muchilot'), 'vazhipadu_inquiries_muchilot_v1');
  assert.equal(getVazhipaduStorageKey('oachira-parabrahma'), 'vazhipadu_inquiries_oachira-parabrahma_v1');
  assert.equal(toTelHref('+91 99612 39064 (K. V. Kunji Kanna)'), 'tel:+919961239064');
});
