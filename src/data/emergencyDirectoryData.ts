export type EmergencyRegion = 'sabarimala' | 'north-malabar';
export type EmergencyCategory = 'medical' | 'police' | 'support';

export interface EmergencyContactEntry {
  id: string;
  region: EmergencyRegion;
  category: EmergencyCategory;
  name: string;
  nameMalayalam: string;
  location: string;
  locationMalayalam: string;
  phones: ReadonlyArray<string>;
  note?: string;
  noteMalayalam?: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface UniversalEmergencyNumber {
  number: string;
  label: string;
  labelMalayalam: string;
  detail: string;
}

export const UNIVERSAL_EMERGENCY_NUMBERS: ReadonlyArray<UniversalEmergencyNumber> = [
  { number: '112', label: 'Emergency', labelMalayalam: 'അടിയന്തര സഹായം', detail: 'Police, Fire & Medical (ERSS)' },
  { number: '108', label: 'Ambulance', labelMalayalam: 'ആംബുലൻസ്', detail: '24×7 Emergency Medical' },
  { number: '101', label: 'Fire & Rescue', labelMalayalam: 'അഗ്നിരക്ഷാസേന', detail: 'Kerala Fire & Rescue' },
  { number: '1056', label: 'DISHA Health', labelMalayalam: 'ദിശ ആരോഗ്യം', detail: '24×7 Medical Advice' },
];

export const EMERGENCY_DIRECTORY_CONTACTS: ReadonlyArray<EmergencyContactEntry> = [
  // ——— SABARIMALA (Sannidhanam, Appachimedu, Neelimala, Pamba, Nilakkal) ———
  {
    id: 'sab-med-control',
    region: 'sabarimala',
    category: 'medical',
    name: 'Emergency Medical Control Room (Pamba / Trek)',
    nameMalayalam: 'അടിയന്തര മെഡിക്കൽ കൺട്രോൾ റൂം (പമ്പ)',
    location: 'Pamba & Trekking Path',
    locationMalayalam: 'പമ്പ & കാനനപാത',
    phones: ['04735-203232'],
    note: 'Coordinates trekking path emergency medical response and ambulance dispatch.',
    noteMalayalam: 'കാനനപാതയിലെ അടിയന്തര ചികിത്സയും ആംബുലൻസ് സഹായവും ഏകോപിപ്പിക്കുന്നു.',
    sourceLabel: 'Kerala Health / Sabarimala Desk',
    sourceUrl: 'https://sabarimala.kerala.gov.in',
  },
  {
    id: 'sab-govt-hosp-sannidhanam',
    region: 'sabarimala',
    category: 'medical',
    name: 'Government Hospital — Sannidhanam & Pamba',
    nameMalayalam: 'സർക്കാർ ആശുപത്രി (സന്നിധാനം & പമ്പ)',
    location: 'Sannidhanam / Pamba',
    locationMalayalam: 'സന്നിധാനം / പമ്പ',
    phones: ['04735-202101', '04735-203318'],
    note: 'First number: Sannidhanam Govt. Hospital. Second number: Pamba Govt. Hospital.',
    noteMalayalam: 'ആദ്യ നമ്പർ: സന്നിധാനം. രണ്ടാം നമ്പർ: പമ്പ സർക്കാർ ആശുപത്രി.',
    sourceLabel: 'Sabarimala Pilgrim Directory',
    sourceUrl: 'https://sabarimala.kerala.gov.in',
  },
  {
    id: 'sab-cardiology-centers',
    region: 'sabarimala',
    category: 'medical',
    name: 'Cardiology Emergency Centres (Appachimedu & Neelimala)',
    nameMalayalam: 'ഹൃദ്രോഗ അടിയന്തര കേന്ദ്രങ്ങൾ (അപ്പാച്ചിമേട് & നീലിമല)',
    location: 'Steep Trek Route',
    locationMalayalam: 'കയറ്റം കൂടിയ കാനനപാത',
    phones: ['04735-202050', '04735-203384'],
    note: 'Appachimedu: 04735-202050 · Neelimala: 04735-203384. Stop immediately on chest pain or dizziness.',
    noteMalayalam: 'അപ്പാച്ചിമേട്: 04735-202050 · നീലിമല: 04735-203384. അസ്വസ്ഥത തോന്നിയാൽ ഉടൻ വിശ്രമിക്കുക.',
    sourceLabel: 'Sabarimala Pilgrim Directory',
    sourceUrl: 'https://sabarimala.kerala.gov.in',
  },
  {
    id: 'sab-sahas-hospitals',
    region: 'sabarimala',
    category: 'medical',
    name: 'SAHAS Medical Camp (Sannidhanam & Pamba)',
    nameMalayalam: 'സാഹസ് മെഡിക്കൽ ക്യാമ്പ് (സന്നിധാനം & പമ്പ)',
    location: 'Sannidhanam / Pamba',
    locationMalayalam: 'സന്നിധാനം / പമ്പ',
    phones: ['04735-202080', '04735-203350'],
    note: 'First number: Sannidhanam. Second number: Pamba camp desk.',
    noteMalayalam: 'ആദ്യ നമ്പർ: സന്നിധാനം. രണ്ടാം നമ്പർ: പമ്പ ക്യാമ്പ്.',
    sourceLabel: 'Sabarimala Pilgrim Directory',
    sourceUrl: 'https://sabarimala.kerala.gov.in',
  },
  {
    id: 'sab-ayurveda-homoeo',
    region: 'sabarimala',
    category: 'medical',
    name: 'Govt. Ayurveda & Homoeo Hospitals',
    nameMalayalam: 'സർക്കാർ ആയുർവേദ & ഹോമിയോ ആശുപത്രികൾ',
    location: 'Sannidhanam',
    locationMalayalam: 'സന്നിധാനം',
    phones: ['04735-202102', '04735-202843'],
    note: 'Ayurveda: 04735-202102 · Homoeo: 04735-202843.',
    noteMalayalam: 'ആയുർവേദം: 04735-202102 · ഹോമിയോ: 04735-202843.',
    sourceLabel: 'Sabarimala Pilgrim Directory',
    sourceUrl: 'https://sabarimala.kerala.gov.in',
  },
  {
    id: 'sab-police-sannidhanam',
    region: 'sabarimala',
    category: 'police',
    name: 'Sannidhanam Police Control Room & Station',
    nameMalayalam: 'സന്നിധാനം പോലീസ് കൺട്രോൾ റൂം',
    location: 'Sannidhanam',
    locationMalayalam: 'സന്നിധാനം',
    phones: ['04735-202984', '04735-202016', '04735-202014'],
    note: 'Official Kerala Police hill-top crowd safety and missing-pilgrim desk.',
    noteMalayalam: 'സന്നിധാനത്തെ സുരക്ഷയ്ക്കും കാണാതായവരെ കണ്ടെത്താനും പോലീസ് സഹായം.',
    sourceLabel: 'Kerala Police',
    sourceUrl: 'https://keralapolice.gov.in',
  },
  {
    id: 'sab-police-pamba',
    region: 'sabarimala',
    category: 'police',
    name: 'Pamba Police Control Room & Station',
    nameMalayalam: 'പമ്പ പോലീസ് കൺട്രോൾ റൂം',
    location: 'Pamba Base Camp',
    locationMalayalam: 'പമ്പ ബേസ് ക്യാമ്പ്',
    phones: ['04735-203295', '04735-203386', '04735-203412'],
    note: '24×7 police dispatch at Pamba riverfront and trek gate.',
    noteMalayalam: 'പമ്പയിലും കാനനപാത പ്രവേശന കവാടത്തിലും 24×7 പോലീസ് സഹായം.',
    sourceLabel: 'Kerala Police',
    sourceUrl: 'https://keralapolice.gov.in',
  },
  {
    id: 'sab-police-nilakkal',
    region: 'sabarimala',
    category: 'police',
    name: 'Nilakkal Police Control Room & Fire Force',
    nameMalayalam: 'നിലയ്ക്കൽ പോലീസ് കൺട്രോൾ റൂം & ഫയർഫോഴ്സ്',
    location: 'Nilakkal Base Hub',
    locationMalayalam: 'നിലയ്ക്കൽ',
    phones: ['04735-205225', '04735-205205'],
    note: 'Police Control: 04735-205225 · Fire & Rescue: 04735-205205.',
    noteMalayalam: 'പോലീസ്: 04735-205225 · ഫയർഫോഴ്സ്: 04735-205205.',
    sourceLabel: 'Kerala Tourism / Police',
    sourceUrl: 'https://www.keralatourism.org',
  },
  {
    id: 'sab-fire-eoc',
    region: 'sabarimala',
    category: 'police',
    name: 'Sabarimala Emergency Ops & Fire Force',
    nameMalayalam: 'ശബരിമല അടിയന്തര ഓപ്പറേഷൻസ് & ഫയർഫോഴ്സ്',
    location: 'Pamba / Sannidhanam',
    locationMalayalam: 'പമ്പ / സന്നിധാനം',
    phones: ['04735-202166', '04735-202033'],
    note: 'Emergency Operations Centre: 04735-202166 · Fire Force: 04735-202033.',
    noteMalayalam: 'EOC: 04735-202166 · ഫയർഫോഴ്സ്: 04735-202033.',
    sourceLabel: 'Sabarimala Govt Portal',
    sourceUrl: 'https://sabarimala.kerala.gov.in',
  },
  {
    id: 'sab-tdb-support',
    region: 'sabarimala',
    category: 'support',
    name: 'TDB Pilgrim Helpline & Information Centre',
    nameMalayalam: 'ടി.ഡി.ബി തീർത്ഥാടക ഹെൽപ്പ്‌ലൈൻ',
    location: 'Sannidhanam / Thiruvananthapuram',
    locationMalayalam: 'സന്നിധാനം / തിരുവനന്തപുരം',
    phones: ['7025800100', '04735-202048', '0471-2317983'],
    note: 'Virtual-Q, darshan queue status, and general Devaswom Board enquiries.',
    noteMalayalam: 'വെർച്വൽ-ക്യൂ, ദർശന വിവരങ്ങൾ, ദേവസ്വം ബോർഡ് അന്വേഷണങ്ങൾ.',
    sourceLabel: 'Travancore Devaswom Board',
    sourceUrl: 'https://travancoredevaswomboard.org',
  },
  {
    id: 'sab-ksrtc-pamba',
    region: 'sabarimala',
    category: 'support',
    name: 'KSRTC Bus Station (Pamba) & Nilakkal Officer',
    nameMalayalam: 'കെ.എസ്.ആർ.ടി.സി പമ്പ & നിലയ്ക്കൽ ഓഫീസ്',
    location: 'Pamba / Nilakkal',
    locationMalayalam: 'പമ്പ / നിലയ്ക്കൽ',
    phones: ['04735-203445', '04735-205290'],
    note: 'KSRTC Pamba: 04735-203445 · Nilakkal Admin Officer: 04735-205290.',
    noteMalayalam: 'കെ.എസ്.ആർ.ടി.സി പമ്പ: 04735-203445 · നിലയ്ക്കൽ ഓഫീസ്: 04735-205290.',
    sourceLabel: 'Sabarimala Govt Portal',
    sourceUrl: 'https://sabarimala.kerala.gov.in',
  },

  // ——— NORTH MALABAR (Kannur, Taliparamba, Pariyaram, Parassinikadavu, Madayikavu, Kasaragod) ———
  {
    id: 'nm-gmc-pariyaram',
    region: 'north-malabar',
    category: 'medical',
    name: 'Govt. Medical College Casualty (Pariyaram)',
    nameMalayalam: 'ഗവ. മെഡിക്കൽ കോളേജ് അത്യാഹിത വിഭാഗം (പരിയാരം)',
    location: 'Pariyaram (near Taliparamba / Madayikavu)',
    locationMalayalam: 'പരിയാരം (തളിപ്പറമ്പ് / മാടായിക്കാവ് സമീപം)',
    phones: ['0497-2888111', '0497-2808111'],
    note: 'Emergency Medicine (Casualty): 0497-2888111 · Enquiries: 0497-2808111.',
    noteMalayalam: 'അത്യാഹിത വിഭാഗം: 0497-2888111 · അന്വേഷണങ്ങൾ: 0497-2808111.',
    sourceLabel: 'Govt. Medical College Kannur',
    sourceUrl: 'https://gmckannur.edu.in',
  },
  {
    id: 'nm-district-hospital-kannur',
    region: 'north-malabar',
    category: 'medical',
    name: 'District Hospital / General Hospital Kannur',
    nameMalayalam: 'ജില്ലാ ആശുപത്രി / ജനറൽ ആശുപത്രി കണ്ണൂർ',
    location: 'Kannur Town',
    locationMalayalam: 'കണ്ണൂർ ടൗൺ',
    phones: ['0497-2701092'],
    note: 'Main public hospital serving Kannur town, Chirakkal, and coastal Kavus.',
    noteMalayalam: 'കണ്ണൂർ ടൗൺ, ചിറക്കൽ, തീരദേശ കാവുകൾക്കുള്ള പ്രധാന സർക്കാർ ആശുപത്രി.',
    sourceLabel: 'Kannur District Portal (NIC)',
    sourceUrl: 'https://kannur.nic.in',
  },
  {
    id: 'nm-taliparamba-thq',
    region: 'north-malabar',
    category: 'medical',
    name: 'Taliparamba Taluk Headquarters Hospital',
    nameMalayalam: 'തളിപ്പറമ്പ് താലൂക്ക് ആശുപത്രി',
    location: 'Taliparamba (near Rajarajeshwara & Trichambaram)',
    locationMalayalam: 'തളിപ്പറമ്പ്',
    phones: ['0490-2473388', '9447394922'],
    note: 'Closest public hospital for Rajarajeshwara, Trichambaram, and Kanhirangad pilgrims.',
    noteMalayalam: 'രാജരാജേശ്വര, തൃച്ചംബരം, കാഞ്ഞിരങ്ങാട് ക്ഷേത്രങ്ങൾക്ക് ഏറ്റവും അടുത്ത ആശുപത്രി.',
    sourceLabel: 'Kannur District Portal (NIC)',
    sourceUrl: 'https://kannur.nic.in',
  },
  {
    id: 'nm-kannur-police',
    region: 'north-malabar',
    category: 'police',
    name: 'Kannur District Police Control Room',
    nameMalayalam: 'കണ്ണൂർ ജില്ലാ പോലീസ് കൺട്രോൾ റൂം',
    location: 'Kannur',
    locationMalayalam: 'കണ്ണൂർ',
    phones: ['0497-2763337'],
    note: '24×7 police dispatch covering Kannur, Parassinikadavu, Taliparamba, and Payyanur.',
    noteMalayalam: 'കണ്ണൂർ, പറശ്ശിനിക്കടവ്, തളിപ്പറമ്പ്, പയ്യന്നൂർ മേഖലകളിലെ 24×7 പോലീസ് സഹായം.',
    sourceLabel: 'Kerala Police',
    sourceUrl: 'https://keralapolice.gov.in',
  },
  {
    id: 'nm-kasaragod-police',
    region: 'north-malabar',
    category: 'police',
    name: 'Kasaragod District Police Control Room',
    nameMalayalam: 'കാസർകോട് ജില്ലാ പോലീസ് കൺട്രോൾ റൂം',
    location: 'Kasaragod / Nileshwar / Kanhangad',
    locationMalayalam: 'കാസർകോട് / നീലേശ്വരം',
    phones: ['04994-256010', '04994-222960'],
    note: 'Emergency support for North Kasaragod and Kolathunadu border Kavus.',
    noteMalayalam: 'കാസർകോട് ജില്ലയിലെ ക്ഷേത്ര യാത്രകൾക്കുള്ള പോലീസ് കൺട്രോൾ റൂം.',
    sourceLabel: 'Kasaragod District Portal (NIC)',
    sourceUrl: 'https://kasargod.nic.in',
  },
  {
    id: 'nm-kannur-deoc-fire',
    region: 'north-malabar',
    category: 'police',
    name: 'Kannur Disaster Control (DEOC) & Fire Station',
    nameMalayalam: 'കണ്ണൂർ ദുരന്തനിവാരണ കൺട്രോൾ റൂം & ഫയർഫോഴ്സ്',
    location: 'Kannur Collectorate / Town',
    locationMalayalam: 'കണ്ണൂർ',
    phones: ['0497-2700418', '0497-2706101', '1077'],
    note: 'DEOC: 0497-2700418 · Fire Station: 0497-2706101 · Toll-free Disaster Line: 1077.',
    noteMalayalam: 'DEOC: 0497-2700418 · ഫയർഫോഴ്സ്: 0497-2706101 · ടോൾ-ഫ്രീ: 1077.',
    sourceLabel: 'Kannur District Portal (NIC)',
    sourceUrl: 'https://kannur.nic.in',
  },
  {
    id: 'nm-women-child-safety',
    region: 'north-malabar',
    category: 'support',
    name: 'Pink Police, Women & Child Safety Helplines',
    nameMalayalam: 'പിങ്ക് പോലീസ്, വനിതാ & ചൈൽഡ് ഹെൽപ്പ്‌ലൈൻ',
    location: 'All Kerala Districts',
    locationMalayalam: 'കേരളം മുഴുവൻ',
    phones: ['1515', '181', '1098'],
    note: 'Pink Police Patrol: 1515 · Women Helpline: 181 · Childline: 1098.',
    noteMalayalam: 'പിങ്ക് പോലീസ്: 1515 · വനിതാ ഹെൽപ്പ്‌ലൈൻ: 181 · ചൈൽഡ്‌ലൈൻ: 1098.',
    sourceLabel: 'Kerala Police',
    sourceUrl: 'https://keralapolice.gov.in',
  },
];

export function toSafeTelHref(phone: string): string {
  const cleaned = phone.replace(/[^+\d]/g, '');
  return `tel:${cleaned}`;
}

export function filterEmergencyContacts(
  contacts: ReadonlyArray<EmergencyContactEntry>,
  region: EmergencyRegion,
  category: 'all' | EmergencyCategory,
  searchQuery: string
): EmergencyContactEntry[] {
  const q = searchQuery.trim().toLowerCase();
  return contacts.filter((entry) => {
    if (entry.region !== region) return false;
    if (category !== 'all' && entry.category !== category) return false;
    if (!q) return true;
    return (
      entry.name.toLowerCase().includes(q) ||
      entry.nameMalayalam.toLowerCase().includes(q) ||
      entry.location.toLowerCase().includes(q) ||
      (entry.note ?? '').toLowerCase().includes(q) ||
      entry.phones.some((p) => p.replace(/\D/g, '').includes(q.replace(/\D/g, '')) && q.replace(/\D/g, '').length >= 2)
    );
  });
}
