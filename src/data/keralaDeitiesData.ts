import type { CampaignLanguage } from './socialConnectData';
import type { ForumLanguage } from '../lib/firebase';

export type KeralaDeityGroup =
  | 'Vishnu & Krishna'
  | 'Shiva'
  | 'Devi & Bhagavathi'
  | 'Subrahmanya & Ganapathy'
  | 'Rama & Nalambalam'
  | 'Naga & Dharma Sastha'
  | 'Malabar Theyyam & Folk';

export const KERALA_DEITY_GROUP_FILTERS: ReadonlyArray<'All' | KeralaDeityGroup> = [
  'All',
  'Vishnu & Krishna',
  'Shiva',
  'Devi & Bhagavathi',
  'Subrahmanya & Ganapathy',
  'Rama & Nalambalam',
  'Naga & Dharma Sastha',
  'Malabar Theyyam & Folk',
];

export type DevaswomBoardKey =
  | 'Travancore Devaswom Board'
  | 'Cochin Devaswom Board'
  | 'Malabar Devaswom Board'
  | 'Guruvayur Devaswom'
  | 'Independent / Trust';

export const KERALA_INVOCATIONS: Record<ForumLanguage, string> = {
  English: 'Sarva Devata Namaskaram · Loka Samastha Sukhino Bhavantu',
  Malayalam: 'സർവ്വ ദേവതാ നമസ്കാരം · ലോകാ സമസ്താ സുഖിനോ ഭവന്തു',
  Tamil: 'சர்வ தேவதா நமஸ்காரம் · லோகா சமஸ்தா சுகினோ பவந்து',
  Telugu: 'సర్వ దేవతా నమస్కారం · లోకా సమస్తా సుఖినో భవంతు',
  Kannada: 'ಸರ್ವ ದೇವತಾ ನಮಸ್ಕಾರಂ · ಲೋಕಾ ಸಮಸ್ತಾ ಸುಖಿನೋ ಭವಂತು',
  Hindi: 'सर्व देवता नमस्कारम् · लोकाः समस्ताः सुखिनो भवन्तु',
  Marathi: 'सर्व देवता नमस्कार · लोकाः समस्ताः सुखिनो भवन्तु',
  Bengali: 'সর্ব দেবতা নমস্কার · লোকাঃ সমস্তাঃ সুখিনো ভবন্তু',
  Gujarati: 'સર્વ દેવતા નમસ્કાર · લોકાઃ સમસ્તાઃ સુખિનો ભવંતુ',
  Odia: 'ସର୍ବ ଦେବତା ନମସ୍କାର · ଲୋକାଃ ସମସ୍ତାଃ ସୁଖିନୋ ଭବନ୍ତୁ',
  Punjabi: 'ਸਰਵ ਦੇਵਤਾ ਨਮਸਕਾਰ · ਲੋਕਾਃ ਸਮਸਤਾਃ ਸੁਖਿਨੋ ਭਵੰਤੁ',
  Assamese: 'সৰ্ব দেৱতা নমস্কাৰ · লোকাঃ সমস্তাঃ সুখিনো ভৱন্তু',
};

export interface KeralaDeityTraditionCard {
  id: string;
  group: KeralaDeityGroup;
  title: string;
  malayalamSubtitle: string;
  principalForms: string;
  majorFestivals: string;
  architectureNote: string;
  summary: string;
  dedicatedPage?: 'muchilot' | 'ayyappa';
  dedicatedPageLabel?: string;
}

export const KERALA_DEITY_TRADITIONS: ReadonlyArray<KeralaDeityTraditionCard> = [
  {
    id: 'vishnu-krishna',
    group: 'Vishnu & Krishna',
    title: 'Lord Vishnu & Sree Krishna',
    malayalamSubtitle: 'മഹാവിഷ്ണു & ശ്രീകൃഷ്ണൻ',
    principalForms: 'Ananthapadmanabha, Guruvayurappan, Parthasarathy, Vamana, Narasimha',
    majorFestivals: 'Ashtami Rohini, Guruvayur Ekadasi, Alpasi & Painkuni Arattu, Ambalappuzha Palpayasam',
    architectureNote: 'Traditional Nalambalam courtyards with copper-clad srikovils, muraled circumambulation walls, and deep brass lamp facades (vilakkumadam).',
    summary:
      'From the reclining Ananthapadmanabha at Thiruvananthapuram to Guruvayurappan in Thrissur and Parthasarathy at Ambalappuzha, Vaishnava worship shapes Kerala’s devotional music, Sopana Sangeetham, and temple arts.',
  },
  {
    id: 'shiva',
    group: 'Shiva',
    title: 'Lord Shiva (Mahadeva)',
    malayalamSubtitle: 'ശിവൻ & മഹാദേവൻ',
    principalForms: 'Vadakkunnathan, Vaikom Mahadeva, Ettumanoorappa, Rajarajeshwara, Kottiyoor Perumal',
    majorFestivals: 'Maha Shivaratri, Vaikathashtami, Thrissur Pooram, Kottiyoor Vysakha Mahotsavam',
    architectureNote: 'Expansive walled kshetrams anchored by ancient timber Koothambalams, circular or square sanctums, and massive brass kodimaram flagstaffs.',
    summary:
      'Shaiva shrines across Kerala span tranquil lakeside kshetrams like Vaikom and Ettumanoor, the historic Vadakkunnathan complex in Thrissur, and Malabar’s revered Rajarajeshwara and forest Kottiyoor sanctums.',
  },
  {
    id: 'devi-bhagavathi',
    group: 'Devi & Bhagavathi',
    title: 'Devi & Bhagavathi Amma',
    malayalamSubtitle: 'ദേവി & ഭഗവതി അമ്മ',
    principalForms: 'Rajarajeshwari, Bhadrakali, Kurumba Bhagavathi, Mookambika, Annapoorneswari, Muchilot Bhagavathi',
    majorFestivals: 'Attukal Pongala, Kodungallur Bharani, Navaratri, Chottanikkara Makam Thozhal, Kaliyattam',
    architectureNote: 'Includes both classical agamic Devi temples and living sacred groves (kavus) featuring lamp-lit muthappans, koothu pavilions, and ritual kalamezhuthu.',
    summary:
      'Shakta worship in Kerala embraces compassionate Rajarajeshwari at Chottanikkara, Kodungallur Sree Kurumba, Attukal’s global Pongala gathering, and North Malabar’s living Muchilot Bhagavathi tradition.',
    dedicatedPage: 'muchilot',
    dedicatedPageLabel: 'Open Dedicated Muchilot Bhagavathi Page',
  },
  {
    id: 'subrahmanya-ganapathy',
    group: 'Subrahmanya & Ganapathy',
    title: 'Subrahmanya & Maha Ganapathy',
    malayalamSubtitle: 'സുബ്രഹ്മണ്യൻ & മഹാഗണപതി',
    principalForms: 'Balasubrahmanya, Karthikeya, Maha Ganapathy, Unniyappam Ganapathy',
    majorFestivals: 'Thaipooyam, Skanda Sasthi, Vinayaka Chaturthi, Avani Tiruvonam',
    architectureNote: 'Prominent brass peacock-topped or mushika-topped flagstaffs, open lamps galleries, and dedicated offerings counters for Kavadi and Unniyappam.',
    summary:
      'Haripad—often hailed as the Dakshina Palani of Kerala—anchors Subrahmanya devotion, while Kottarakkara Maha Ganapathy is celebrated nationwide as the birthplace of Kathakali’s predecessor, Ramanattam.',
  },
  {
    id: 'rama-nalambalam',
    group: 'Rama & Nalambalam',
    title: 'Sree Rama & The Nalambalam Brothers',
    malayalamSubtitle: 'ശ്രീരാമൻ & നാലമ്പലം',
    principalForms: 'Sree Rama (Triprayar), Bharata (Koodalmanikyam), Lakshmana (Moozhikkulam), Shatrughna (Payammal)',
    majorFestivals: 'Karkidakam Nalambalam Darshan, Koodalmanikyam Utsavam, Ramayana Masam, Ekadasi',
    architectureNote: 'Distinctive riverbank and tank-side complexes where traditional Kerala carpentry, bell-metal lamps, and Vedic chanting continue unbroken.',
    summary:
      'During the sacred month of Karkidakam, devotees undertake the single-day Nalambalam pilgrimage across four famed shrines honoring Lord Rama and his brothers, anchored by Triprayar and Koodalmanikyam.',
  },
  {
    id: 'naga-sastha',
    group: 'Naga & Dharma Sastha',
    title: 'Nagaraja & Sree Dharma Sastha',
    malayalamSubtitle: 'നാഗരാജാവ് & ധർമ്മശാസ്താവ്',
    principalForms: 'Nagaraja & Nagayakshi (Mannarasala), Dharma Sastha / Lord Ayyappa (Sabarimala)',
    majorFestivals: 'Ayilyam Mahotsavam, Mandala–Makaravilakku, Vishu, Uruli Kamazhthal',
    architectureNote: 'Sacred forested groves (sarpakavus) preserving native flora and biodiversity, alongside Western Ghats hill shrines approached through forest paths.',
    summary:
      'Mannarasala preserves Kerala’s ancient ecological serpent-grove tradition led by its revered Valiya Amma, while Sabarimala Dharma Sastha draws millions in disciplined equality and Tat Tvam Asi.',
    dedicatedPage: 'ayyappa',
    dedicatedPageLabel: 'Open Dedicated Swamy Ayyappa Page',
  },
  {
    id: 'theyyam-folk',
    group: 'Malabar Theyyam & Folk',
    title: 'Malabar Theyyam & Folk Deities',
    malayalamSubtitle: 'തെയ്യം & തറവാട് ദൈവങ്ങൾ',
    principalForms: 'Sree Muthappan, Vishnumoorthi, Gulikan, Pottan, Kuttichathan, Wayanadan Kulavan',
    majorFestivals: 'Thulam–Edavam Kaliyattam Season, Parassini Puthari, Thiruvappana & Vellattam',
    architectureNote: 'Open red-laterite courtyards, thatched madappuras, and ancient ancestral groves where live rhythm, thottam ballads, and natural pigments bring deities to the community.',
    summary:
      'Across Kannur and Kasaragod, living Theyyam rituals embody justice, hospitality, and ancestral protection—exemplified daily at Parassinikkadavu Sree Muthappan Madappura by the Valapattanam river.',
  },
];

export interface DevaswomBoardInfo {
  id: string;
  name: DevaswomBoardKey;
  shortName: string;
  jurisdiction: string;
  headquarters: string;
  phones: ReadonlyArray<string>;
  email?: string;
  website: string;
}

export const KERALA_DEVASWOM_BOARDS: ReadonlyArray<DevaswomBoardInfo> = [
  {
    id: 'tdb',
    name: 'Travancore Devaswom Board',
    shortName: 'TDB',
    jurisdiction: 'South & Central Kerala (including Sabarimala, Vaikom, Ettumanoor, Ambalappuzha)',
    headquarters: 'Nanthancode, Kawdiar Post, Thiruvananthapuram, Kerala – 695003',
    phones: ['+91 471 2317983', '+91 471 2316963', '+91 471 2310921', '+91 471 2723240'],
    website: 'https://travancoredevaswomboard.org',
  },
  {
    id: 'cdb',
    name: 'Cochin Devaswom Board',
    shortName: 'CDB',
    jurisdiction: 'Thrissur, Ernakulam & Palakkad regions (including Vadakkunnathan, Chottanikkara, Kodungallur, Triprayar)',
    headquarters: 'Round North, Thrissur, Kerala – 680001',
    phones: ['+91 487 2331124'],
    email: 'admin@cochindevaswomboard.org',
    website: 'https://www.cochindevaswomboard.org',
  },
  {
    id: 'mdb',
    name: 'Malabar Devaswom Board',
    shortName: 'MDB',
    jurisdiction: 'North Kerala / Malabar districts (Kozhikode, Kannur, Kasaragod, Malappuram, Wayanad, Palakkad)',
    headquarters: '2nd Floor, Housefed Complex, Eranhipalam, Kozhikode, Kerala – 673006',
    phones: ['+91 495 2367735'],
    email: 'malabardevaswom@gmail.com',
    website: 'https://malabardevaswom.co.in',
  },
  {
    id: 'guruvayur',
    name: 'Guruvayur Devaswom',
    shortName: 'GD',
    jurisdiction: 'Autonomous statutory administration of Guruvayur Sri Krishna Temple & affiliated shrines',
    headquarters: 'South Nada, Guruvayur, Thrissur, Kerala – 680101',
    phones: ['+91 487 2556335', '+91 487 2556346', '+91 487 2556538'],
    email: 'devaswom.guruvayur@gmail.com',
    website: 'https://guruvayurdevaswom.in',
  },
];

export interface KeralaTempleEntry {
  id: string;
  name: string;
  deityGroup: KeralaDeityGroup;
  presidingDeity: string;
  district: string;
  board: DevaswomBoardKey;
  phones: ReadonlyArray<string>;
  email?: string;
  website?: string;
  note?: string;
  dedicatedPage?: 'muchilot' | 'ayyappa';
}

export const KERALA_TEMPLES_DIRECTORY: ReadonlyArray<KeralaTempleEntry> = [
  {
    id: 'padmanabhaswamy',
    name: 'Sree Padmanabhaswamy Temple',
    deityGroup: 'Vishnu & Krishna',
    presidingDeity: 'Lord Vishnu (Ananthapadmanabha)',
    district: 'Thiruvananthapuram',
    board: 'Independent / Trust',
    phones: ['0471-2450233', '0471-2479245'],
    email: 'catoeospst@gmail.com',
    website: 'https://spst.in',
    note: 'Trust office: 0471-2479245 · Mathilakam office: mathilakamofficespst@gmail.com.',
  },
  {
    id: 'guruvayur',
    name: 'Guruvayur Sri Krishna Temple',
    deityGroup: 'Vishnu & Krishna',
    presidingDeity: 'Lord Krishna (Guruvayurappan)',
    district: 'Thrissur',
    board: 'Guruvayur Devaswom',
    phones: ['0487-2556335', '0487-2556346', '0487-2556538'],
    email: 'devaswom.guruvayur@gmail.com',
    website: 'https://guruvayurdevaswom.in',
    note: 'Statutory Devaswom administration at South Nada, Guruvayur (680101).',
  },
  {
    id: 'ambalappuzha',
    name: 'Ambalappuzha Sree Krishna Temple',
    deityGroup: 'Vishnu & Krishna',
    presidingDeity: 'Lord Krishna (Parthasarathy)',
    district: 'Alappuzha',
    board: 'Travancore Devaswom Board',
    phones: ['+91 477 2272090', '+91 477 2272290'],
    website: 'https://travancoredevaswomboard.org',
    note: 'Famed for Ambalappuzha Palpayasam and Ottamthullal heritage.',
  },
  {
    id: 'vadakkunnathan',
    name: 'Sree Vadakkunnathan Temple',
    deityGroup: 'Shiva',
    presidingDeity: 'Lord Shiva (with Sankaranarayana & Sri Rama shrines)',
    district: 'Thrissur',
    board: 'Cochin Devaswom Board',
    phones: ['0487-2426040', '0487-2421312', '+91 9188958014'],
    email: 'info@sreewadakkunathantemple.org',
    website: 'https://sreewadakkunathantemple.org',
    note: 'UNESCO Asia-Pacific Heritage conservation award-winning temple complex.',
  },
  {
    id: 'vaikom',
    name: 'Vaikom Mahadeva Temple',
    deityGroup: 'Shiva',
    presidingDeity: 'Lord Shiva (Vaikathappan)',
    district: 'Kottayam',
    board: 'Travancore Devaswom Board',
    phones: ['+91 4829 215812'],
    website: 'https://www.vaikomtemple.org',
    note: 'One of the famed Shaiva triad with Ettumanoor and Kaduthuruthy.',
  },
  {
    id: 'ettumanoor',
    name: 'Ettumanoor Mahadeva Temple',
    deityGroup: 'Shiva',
    presidingDeity: 'Lord Shiva (Aghoramurthi)',
    district: 'Kottayam',
    board: 'Travancore Devaswom Board',
    phones: ['+91 83308 00315', '+91 80781 33375', '+91 86060 23097'],
    website: 'https://ettumanoormahadevatemple.com',
    note: 'Vazhipadu: +91 80781 33375 · Guest House: +91 86060 23097.',
  },
  {
    id: 'rajarajeshwara',
    name: 'Taliparamba Rajarajeshwara Temple',
    deityGroup: 'Shiva',
    presidingDeity: 'Lord Shiva (Rajarajeshwara)',
    district: 'Kannur',
    board: 'Malabar Devaswom Board',
    phones: ['+91 460 2203457', '+91 460 2300326'],
    website: 'https://rajarajeswaratemple.com',
    note: 'Enquiry desk: +91 460 2300326. Revered Shaiva seat of North Malabar.',
  },
  {
    id: 'kottiyoor',
    name: 'Kottiyoor Mahadeva Temple',
    deityGroup: 'Shiva',
    presidingDeity: 'Lord Shiva (Dakshinakashi / Swayambhoo)',
    district: 'Kannur',
    board: 'Malabar Devaswom Board',
    phones: ['+91 490 2430234', '+91 490 2430434', '+91 73064 07225'],
    website: 'https://www.kottiyoordevaswom.com',
    note: 'Annual Vysakha Mahotsavam pilgrim helpline: +91 73064 07225.',
  },
  {
    id: 'chottanikkara',
    name: 'Chottanikkara Bhagavathy Temple',
    deityGroup: 'Devi & Bhagavathi',
    presidingDeity: 'Devi Rajarajeshwari & Keezhkavu Bhadrakali',
    district: 'Ernakulam',
    board: 'Cochin Devaswom Board',
    phones: ['0484-2711032', '0484-2713300', '+91 9188958013'],
    email: 'info@chottanikkarabhagavathy.org',
    website: 'https://chottanikkarabhagavathy.org',
    note: 'Pooja booking helpline: +91 9188958013 · EO email: eo@chottanikkarabhagavathy.org.',
  },
  {
    id: 'attukal',
    name: 'Attukal Bhagavathy Temple',
    deityGroup: 'Devi & Bhagavathi',
    presidingDeity: 'Devi Bhadrakali (Kannaki tradition)',
    district: 'Thiruvananthapuram',
    board: 'Independent / Trust',
    phones: ['+91 471 2456456', '+91 471 2463130'],
    email: 'attukaltemple@gmail.com',
    website: 'https://www.attukal.org',
    note: 'Host of the annual Attukal Pongala festival.',
  },
  {
    id: 'kodungallur',
    name: 'Kodungallur Sree Kurumba Bhagavathy Temple',
    deityGroup: 'Devi & Bhagavathi',
    presidingDeity: 'Sree Kurumba Bhagavathy (Bhadrakali)',
    district: 'Thrissur',
    board: 'Cochin Devaswom Board',
    phones: ['0480-2803061', '+91 9188958032'],
    website: 'https://kodungallursreekurumbabhagavathytemple.org',
    note: 'Historic coastal seat of Bhadrakali worship and Bharani festival.',
  },
  {
    id: 'haripad',
    name: 'Haripad Sree Subrahmanya Swamy Temple',
    deityGroup: 'Subrahmanya & Ganapathy',
    presidingDeity: 'Lord Subrahmanya (Karthikeya)',
    district: 'Alappuzha',
    board: 'Travancore Devaswom Board',
    phones: ['+91 479 2410690'],
    email: 'admin@haripadsubrahmanyaswamytemple.com',
    note: 'Renowned ancient Subrahmanya shrine known as Dakshina Palani.',
  },
  {
    id: 'kottarakkara',
    name: 'Kottarakkara Sree Mahaganapathy Temple',
    deityGroup: 'Subrahmanya & Ganapathy',
    presidingDeity: 'Lord Maha Ganapathy & Lord Shiva',
    district: 'Kollam',
    board: 'Travancore Devaswom Board',
    phones: ['0474-2457200'],
    website: 'https://travancoredevaswomboard.org',
    note: 'Celebrated for hot Unniyappam offering and Ramanattam heritage.',
  },
  {
    id: 'triprayar',
    name: 'Triprayar Sree Rama Temple',
    deityGroup: 'Rama & Nalambalam',
    presidingDeity: 'Lord Sree Rama',
    district: 'Thrissur',
    board: 'Cochin Devaswom Board',
    phones: ['0487-2391375', '0487-2331124'],
    website: 'https://triprayarsreeramaswamytemple.org',
    note: 'Primary shrine of the sacred Karkidakam Nalambalam circuit.',
  },
  {
    id: 'koodalmanikyam',
    name: 'Koodalmanikyam Temple',
    deityGroup: 'Rama & Nalambalam',
    presidingDeity: 'Lord Bharata (Sangameswara)',
    district: 'Thrissur',
    board: 'Independent / Trust',
    phones: ['+91 480 2826631', '+91 99617 44111', '+91 99617 44222'],
    website: 'https://www.koodalmanikyam.com',
    note: 'Manager contact: +91 99617 44222. Nalambalam shrine dedicated to Bharata.',
  },
  {
    id: 'mannarasala',
    name: 'Mannarasala Sree Nagaraja Temple',
    deityGroup: 'Naga & Dharma Sastha',
    presidingDeity: 'Lord Nagaraja & Nagayakshi',
    district: 'Alappuzha',
    board: 'Independent / Trust',
    phones: ['+91 479 2413214', '+91 479 2410200', '+91 6238060751'],
    email: 'info@mannarasala.org',
    website: 'https://mannarasala.org',
    note: 'Guest house: +91 479 2417663 · WhatsApp (message only): +91 6238060751.',
  },
  {
    id: 'parassinikkadavu',
    name: 'Parassinikkadavu Sree Muthappan Temple',
    deityGroup: 'Malabar Theyyam & Folk',
    presidingDeity: 'Sree Muthappan (Thiruvappana & Vellattam)',
    district: 'Kannur',
    board: 'Independent / Trust',
    phones: ['+91 497 2780722', '+91 95629 80722'],
    website: 'https://parassinimadappurasreemuthappan.com',
    note: 'Daily Muthappan Theyyam performed at Parassini Madappura on the Valapattanam riverbank.',
  },
];

export interface KeralaSourceEntry {
  id: string;
  category: string;
  title: string;
  url: string;
  description: string;
}

export const KERALA_SOURCES: ReadonlyArray<KeralaSourceEntry> = [
  {
    id: 'tdb-portal',
    category: 'Statutory Devaswom Board',
    title: 'Travancore Devaswom Board (Official Portal)',
    url: 'https://travancoredevaswomboard.org',
    description:
      'Official administrative portal governing major temples across South and Central Kerala including Sabarimala, Vaikom, Ettumanoor, Ambalappuzha, and Haripad.',
  },
  {
    id: 'cdb-portal',
    category: 'Statutory Devaswom Board',
    title: 'Cochin Devaswom Board (Official Portal)',
    url: 'https://www.cochindevaswomboard.org',
    description:
      'Official portal for Thrissur, Ernakulam, and Palakkad temples including Vadakkunnathan, Chottanikkara, Kodungallur, and Triprayar.',
  },
  {
    id: 'mdb-portal',
    category: 'Statutory Devaswom Board',
    title: 'Malabar Devaswom Board (Official Portal)',
    url: 'https://malabardevaswom.co.in',
    description:
      'Official governance portal for North Kerala / Malabar temple administration across Kozhikode, Kannur, Kasaragod, Malappuram, Wayanad, and Palakkad.',
  },
  {
    id: 'guruvayur-portal',
    category: 'Autonomous Temple Board',
    title: 'Guruvayur Devaswom (Official Portal)',
    url: 'https://guruvayurdevaswom.in',
    description:
      'Direct official notices, darshan details, vazhipadu bookings, and contact desk for Guruvayur Sri Krishna Temple.',
  },
  {
    id: 'spst-portal',
    category: 'Temple Trust Portal',
    title: 'Sree Padmanabhaswamy Temple (Official Portal)',
    url: 'https://spst.in',
    description:
      'Official darshan timings, dress guidelines, vazhipadu information, and administrative contacts in Thiruvananthapuram.',
  },
  {
    id: 'kerala-tourism-temples',
    category: 'Government Reference',
    title: 'Kerala Tourism — Sacred Heritage & Temples',
    url: 'https://www.keralatourism.org',
    description:
      'Official state tourism directory verifying major festival dates, districts, temple office numbers, and cultural traditions across Kerala.',
  },
];

export interface KeralaBookReference {
  id: string;
  title: string;
  author: string;
  publisher: string;
  language: string;
  year?: string;
  isbn?: string;
  summary: string;
}

export const KERALA_BOOKS_AND_REFERENCES: ReadonlyArray<KeralaBookReference> = [
  {
    id: 'temples-of-kerala-jayashanker',
    title: 'Temples of Kerala (and District Temple Monographs)',
    author: 'S. Jayashanker',
    publisher: 'Directorate of Census Operations, Kerala / Controller of Publications, Govt. of India',
    language: 'English',
    year: '1997 / 1999+',
    isbn: '978-81-7276-563-7',
    summary:
      'The landmark Census of India Special Studies survey documenting Kerala’s temple architecture, iconography, deity classifications, ritual histories, and district-by-district temple inventories. ISBN shown reflects the aggregated 9-volume distributor set.',
  },
  {
    id: 'aithihyamala-hachette',
    title: 'Aithihyamala: The Garland of Legends (Vols. 1–3)',
    author: 'Kottarathil Sankunni (trans. Leela James)',
    publisher: 'Hachette India (originally serialized 1909–1934 in Bhashaposhini)',
    language: 'English / Malayalam',
    year: '2015',
    isbn: '978-93-5009-968-1',
    summary:
      'Kerala’s beloved anthology of temple legends, sacred histories, physicians, artists, and regional traditions spanning Padmanabhaswamy, Guruvayur, Vaikom, Ettumanoor, and Mannarasala (Vol. 2 ISBN 978-93-5009-970-4; Vol. 3 ISBN 978-93-5195-007-3).',
  },
  {
    id: 'aithihyamala-mathrubhumi',
    title: 'The Great Legends of Kerala (Aithihyamala, 2-Vol Set)',
    author: 'Kottarathil Sankunni (trans. Sreekumari Ramachandran)',
    publisher: 'Mathrubhumi Books',
    language: 'English',
    isbn: '978-93-5549-522-8',
    summary:
      'Complete two-volume English edition translating Kottarathil Sankunni’s classic Malayalam folklore and sacred narratives for modern readers worldwide.',
  },
  {
    id: 'kerala-deity-heritage-crossref',
    title: 'Cross-Referenced Living Traditions: Muchilot Bhagavathi & Sabarimala Ayyappa',
    author: 'Dedicated Sangam & Sabarimala Reference Pages in this Directory',
    publisher: 'Shared Directory Archives',
    language: 'English / Malayalam',
    summary:
      'For the full 58-kavu Muchilot Bhagavathi directory and 13 scholarly works on Theyyam/Kaliyattam, open the Muchilot Bhagavathi page. For Pathinettam Padi, Virtual-Q links, and 15 Ayyappa temples, open the Swamy Ayyappa page.',
  },
];

export interface KeralaCampaignTemplate {
  id: string;
  label: string;
  category: string;
  headline: Record<CampaignLanguage, string>;
  body: Record<CampaignLanguage, string>;
  defaultHashtags: ReadonlyArray<string>;
}

export const KERALA_HASHTAGS: ReadonlyArray<string> = [
  '#KeralaTemples',
  '#GodsOfKerala',
  '#SanatanaDharmaKerala',
  '#Padmanabhaswamy',
  '#Guruvayur',
  '#Vadakkunnathan',
  '#Chottanikkara',
  '#Sabarimala',
  '#Theyyam',
  '#Devaswom',
];

export const KERALA_CAMPAIGN_TEMPLATES: ReadonlyArray<KeralaCampaignTemplate> = [
  {
    id: 'sacred-kerala-guide',
    label: 'Sacred Heritage Guide',
    category: 'Kerala Temples Directory',
    headline: {
      English: 'Explore the Sacred Gods & Verified Temples of Kerala',
      Malayalam: 'കേരളത്തിലെ പുണ്യക്ഷേത്രങ്ങളും ദേവതാപാരമ്പര്യങ്ങളും ഒരുമിച്ച്',
    },
    body: {
      English:
        'Discover verified contacts for the four official Devaswom Boards (TDB, CDB, MDB, Guruvayur), 17 major temples across Vishnu, Shiva, Devi, Subrahmanya, Ganapathy, Rama, Naga & Theyyam traditions, plus direct links to Muchilot Bhagavathi and Swamy Ayyappa pages.',
      Malayalam:
        'തിരുവിതാംകൂർ, കൊച്ചി, മലബാർ, ഗുരുവായൂർ ദേവസ്വം ബോർഡുകളുടെ ഔദ്യോഗിക വിവരങ്ങളും, വിഷ്ണു, ശിവൻ, ദേവി, സുബ്രഹ്മണ്യൻ, ഗണപതി, ശ്രീരാമൻ, നാഗരാജാവ്, തെയ്യം ക്ഷേത്രങ്ങളുടെ വിലാസങ്ങളും ഫോൺ നമ്പറുകളും ഒരിടത്ത്.',
    },
    defaultHashtags: ['#KeralaTemples', '#GodsOfKerala', '#Guruvayur', '#Padmanabhaswamy'],
  },
  {
    id: 'nalambalam-pilgrimage',
    label: 'Nalambalam & Festivals',
    category: 'Pilgrimage & Festivals',
    headline: {
      English: 'From Thrissur Pooram to Attukal Pongala & Karkidakam Nalambalam',
      Malayalam: 'തൃശൂർ പൂരം മുതൽ ആറ്റുകാൽ പൊങ്കാലയും കർക്കടക നാലമ്പല ദർശനവും വരെ',
    },
    body: {
      English:
        'Share this verified community reference with family and fellow devotees planning temple pilgrimages across Kerala—complete with official temple office phone numbers and authentic books like S. Jayashanker’s Temples of Kerala and Aithihyamala.',
      Malayalam:
        'കേരളത്തിലെ ക്ഷേത്രതീർത്ഥാടനത്തിന് ഒരുങ്ങുന്ന ഭക്തജനങ്ങൾക്കായി ഔദ്യോഗിക ക്ഷേത്ര ഓഫീസ് നമ്പറുകളും, എസ്. ജയശങ്കറിന്റെ ടെമ്പിൾസ് ഓഫ് കേരള, ഐതിഹ്യമാല തുടങ്ങിയ പ്രാമാണിക ഗ്രന്ഥങ്ങളുടെ വിവരങ്ങളും പങ്കുവെയ്ക്കൂ.',
    },
    defaultHashtags: ['#KeralaTemples', '#Vadakkunnathan', '#Chottanikkara', '#Theyyam'],
  },
  {
    id: 'verified-contacts',
    label: 'Official Contacts Alert',
    category: 'Pilgrim Safety & Trust',
    headline: {
      English: 'Always Use Official Devaswom & Temple Office Contacts',
      Malayalam: 'വഴിപാടുകൾക്കും ദർശനത്തിനും ഔദ്യോഗിക ദേവസ്വം വിവരങ്ങൾ മാത്രം ആശ്രയിക്കുക',
    },
    body: {
      English:
        'Save direct verified numbers and portals for Travancore, Cochin, Malabar, and Guruvayur Devaswom Boards before your yatra—zero unverified intermediaries.',
      Malayalam:
        'യാത്രയ്ക്ക് മുൻപ് തിരുവിതാംകൂർ, കൊച്ചി, മലബാർ, ഗുരുവായൂർ ദേവസ്വം ബോർഡുകളുടെയും പ്രധാന ക്ഷേത്രങ്ങളുടെയും ഔദ്യോഗിക വെബ്സൈറ്റുകളും ഫോൺ നമ്പറുകളും സൂക്ഷിക്കുക.',
    },
    defaultHashtags: ['#KeralaTemples', '#Devaswom', '#Sabarimala', '#GodsOfKerala'],
  },
];
