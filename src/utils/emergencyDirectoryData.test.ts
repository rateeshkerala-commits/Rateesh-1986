import assert from 'node:assert/strict';
import test from 'node:test';
import {
  EMERGENCY_DIRECTORY_CONTACTS,
  filterEmergencyContacts,
  toSafeTelHref,
  UNIVERSAL_EMERGENCY_NUMBERS,
} from '../data/emergencyDirectoryData.ts';

test('toSafeTelHref strips dashes and spaces while preserving valid digits and plus prefix', () => {
  assert.equal(toSafeTelHref('04735-202101'), 'tel:04735202101');
  assert.equal(toSafeTelHref('+91 497 2888111'), 'tel:+914972888111');
  assert.equal(toSafeTelHref('108'), 'tel:108');
});

test('emergency directory includes universal numbers plus medical & police contacts for both regions', () => {
  assert.ok(UNIVERSAL_EMERGENCY_NUMBERS.some((u) => u.number === '112'));
  assert.ok(UNIVERSAL_EMERGENCY_NUMBERS.some((u) => u.number === '108'));

  const sabMedical = filterEmergencyContacts(EMERGENCY_DIRECTORY_CONTACTS, 'sabarimala', 'medical', '');
  const sabPolice = filterEmergencyContacts(EMERGENCY_DIRECTORY_CONTACTS, 'sabarimala', 'police', '');
  const nmMedical = filterEmergencyContacts(EMERGENCY_DIRECTORY_CONTACTS, 'north-malabar', 'medical', '');
  const nmPolice = filterEmergencyContacts(EMERGENCY_DIRECTORY_CONTACTS, 'north-malabar', 'police', '');

  assert.ok(sabMedical.length >= 3);
  assert.ok(sabPolice.length >= 3);
  assert.ok(nmMedical.length >= 2);
  assert.ok(nmPolice.length >= 2);
});

test('filterEmergencyContacts matches location names and digit queries cleanly', () => {
  const cardiology = filterEmergencyContacts(
    EMERGENCY_DIRECTORY_CONTACTS,
    'sabarimala',
    'all',
    'appachimedu'
  );
  assert.equal(cardiology.length, 1);
  assert.equal(cardiology[0].id, 'sab-cardiology-centers');

  const pariyaramByPhone = filterEmergencyContacts(
    EMERGENCY_DIRECTORY_CONTACTS,
    'north-malabar',
    'all',
    '2888111'
  );
  assert.equal(pariyaramByPhone.length, 1);
  assert.equal(pariyaramByPhone[0].id, 'nm-gmc-pariyaram');
});
