export type KavuDistrict = 'Kannur' | 'Kasaragod' | 'Kozhikode';

export type KavuContactStatus = 'official' | 'regional-guide' | 'committee-unlisted';

export interface MuchilotKavuContactPerson {
  name: string;
  phone: string;
}

export interface MuchilotKavuEntry {
  id: string;
  name: string;
  locality: string;
  district: KavuDistrict;
  pinCode?: string;
  role?: string;
  note?: string;
  phones?: string[];
  contactPersons?: MuchilotKavuContactPerson[];
  email?: string;
  website?: string;
  contactNote?: string;
  contactStatus: KavuContactStatus;
}

export const KAVU_DISTRICTS: ReadonlyArray<'All' | KavuDistrict> = [
  'All',
  'Kannur',
  'Kasaragod',
  'Kozhikode',
];

export const CENTRAL_FOUNDATION_CONTACT = {
  name: 'Sree Muchilottu Bhagavathi Foundation',
  location: 'Kannur, Kerala (Central Directory Portal for 100+ Muchilot Kavus)',
  phone: '+91 9447 406 363',
  email: 'info@sreemuchilotbhagavathi.org',
  website: 'https://sreemuchilotbhagavathi.org',
  note: 'Central coordination portal documenting Muchilot Bhagavathi Kavus, Perumkaliyattam schedules, and shrine contacts across North Malabar.',
} as const;

export const MUCHILOT_KAVUS_DIRECTORY: ReadonlyArray<MuchilotKavuEntry> = [
  // ================= KANNUR DISTRICT =================
  {
    id: 'karivellur-adikavu',
    name: 'Karivellur Sree Muchilottu Bhagavathi Kshethram',
    locality: 'Onakkunnu, Karivellur (Payyanur)',
    district: 'Kannur',
    pinCode: '670521',
    role: 'Adikavu · Primary Aaroodha Sthanam',
    note: 'Revered foremost among all Muchilot Kavus where the deity’s Theyyam was first performed; chief Valiyachan holds traditional jurisdiction.',
    phones: ['+91 4985 270100', '+91 4985 262619'],
    website: 'https://sreemuchilotbhagavathi.org',
    contactNote: 'Published temple office numbers (Kerala Tourism & Foundation portal)',
    contactStatus: 'official',
  },
  {
    id: 'korom-muchilot',
    name: 'Korom Sree Muchilottu Bhagavathi Temple',
    locality: 'Korom, Payyanur',
    district: 'Kannur',
    role: 'Major Kavu · Perumkaliyattam Centre',
    note: 'Prominent Payyanur-belt shrine noted for grand Perumkaliyattam gatherings and community Annadanam.',
    phones: ['+91 4985 280660'],
    contactNote: 'Published temple contact (Sree Muchilottu Bhagavathi Foundation)',
    contactStatus: 'official',
  },
  {
    id: 'bavode-velutha-kunnathu',
    name: 'Bavode Sree Velutha Kunnathu Muchilottu Bhagavathy Temple',
    locality: 'Bavode P.O.',
    district: 'Kannur',
    pinCode: '670622',
    role: 'Regional Muchilot Kavu',
    note: 'Active village Kavu listed with Kerala Tourism festival directory.',
    contactPersons: [
      { name: 'K. V. Kunji Kanna', phone: '+91 9961239064' },
      { name: 'Ravi', phone: '+91 9446035222' },
      { name: 'Preman', phone: '+91 9446082854' },
    ],
    contactNote: 'Committee contacts listed via Kerala Tourism',
    contactStatus: 'official',
  },
  {
    id: 'naniyoor-nambram',
    name: 'Naniyoor Nambram Sree Muchilottu Bhagavathi Kshethram',
    locality: 'Naniyoor Nambram, Mayyil',
    district: 'Kannur',
    role: 'Historic Aaroodam',
    note: 'Located on the banks of the Valapattanam River; revered as a key site where the goddess directly manifested her presence.',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'madai-muchilot',
    name: 'Madai Sree Muchilot Bhagavathy Kavu',
    locality: 'Madai, north of Pazhayangadi River',
    district: 'Kannur',
    role: 'Ancient Kavu',
    note: 'Long-standing ancestral Muchilot Kavu hosting periodic Perumkaliyattam celebrations.',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'thayineri-muchilot',
    name: 'Thayineri Sree Muchilottu Bhagavathy Temple',
    locality: 'Thayineri, Payyanur',
    district: 'Kannur',
    role: 'Major Town Kavu',
    note: 'Well-known Payyanur shrine celebrated for grand Kaliyattam and Perumkaliyattam festivals with towering crimson Thirumudi.',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'poonthuruthi-payyanur',
    name: 'Poonthuruthi Sree Muchilottu Kshetram',
    locality: 'Payyanur',
    district: 'Kannur',
    role: 'Regional Muchilot Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'vellur-karamel',
    name: 'Vellur Karamel Muchilottu Bhagavathi Kshetram',
    locality: 'Vellur, Payyanur',
    district: 'Kannur',
    role: 'Regional Muchilot Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'ramanthali-muchilot',
    name: 'Ramanthali Muchilottu Bhagavathi Kshetram',
    locality: 'Ramanthali, Payyanur',
    district: 'Kannur',
    role: 'Regional Muchilot Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'kunhimangalam-puratheruvath',
    name: 'Kunhimangalam Puratheruvath Muchilottu Kavu',
    locality: 'Kunhimangalam',
    district: 'Kannur',
    role: 'Village Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'sreestha-athiyadam',
    name: 'Sreestha Athiyadam Muchilottu Kavu',
    locality: 'Sreestha, Athiyadam',
    district: 'Kannur',
    role: 'Village Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'mathamangalam-eramam',
    name: 'Mathamangalam (Eramam) Muchilottu Bhagavathy Kavu',
    locality: 'Mathamangalam, Eramam',
    district: 'Kannur',
    role: 'Perumkaliyattam Centre',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'vellora-muchilot',
    name: 'Vellora Muchilot Kavu',
    locality: 'Vellora',
    district: 'Kannur',
    role: 'Regional Muchilot Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'vengara-muchilot',
    name: 'Vengara Sree Muchilot Bhagavathy Kavu',
    locality: 'Vengara, Pazhayangadi',
    district: 'Kannur',
    role: 'Regional Muchilot Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'cheruthazham-kodakkadu',
    name: 'Cheruthazham Kodakkadu Muchilottu Kavu',
    locality: 'Pilathara, Cheruthazham',
    district: 'Kannur',
    role: 'Regional Muchilot Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'kavinisseri-cherukunnu',
    name: 'Kavinisseri Sree Muchilottu Bhagavathi Kshethram',
    locality: 'Cherukunnu',
    district: 'Kannur',
    role: 'Regional Muchilot Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'kadannappally-muchilot',
    name: 'Kadannappally Muchilottu Kavu',
    locality: 'Kadannappally',
    district: 'Kannur',
    role: 'Village Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'kooveri-muchilot',
    name: 'Kooveri Sree Muchilottu Bhagavathi Kavu',
    locality: 'Kooveri, Taliparamba',
    district: 'Kannur',
    role: 'Regional Muchilot Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'kurumathur-muchilot',
    name: 'Kurumathur Sree Muchilot Kavu',
    locality: 'Kurumathur, Taliparamba',
    district: 'Kannur',
    role: 'Regional Muchilot Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'keezhattur-muchilot',
    name: 'Keezhattur Sree Muchilottu Bhagavathi Kshethram',
    locality: 'Keezhattur, Taliparamba',
    district: 'Kannur',
    role: 'Regional Muchilot Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'muyyam-muchilot',
    name: 'Muyyam Sri Muchilottu Bhagavathy Temple',
    locality: 'Muyyam, Taliparamba',
    district: 'Kannur',
    role: 'Major Perumkaliyattam Centre',
    note: 'Heavily revered shrine drawing thousands of devotees during landmark Perumkaliyattam celebrations.',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'chuzhali-muchilot',
    name: 'Chuzhali Sree Muchilottu Bhagavathi Kshethram',
    locality: 'Chuzhali, Sreekandapuram',
    district: 'Kannur',
    role: 'Regional Muchilot Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'parippayi-muchilot',
    name: 'Parippayi Sree Muchilottu Bhagavathi Kshethram',
    locality: 'Parippayi, Sreekandapuram',
    district: 'Kannur',
    role: 'Regional Muchilot Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'muyipra-thavoori',
    name: 'Muyipra Thavoori Sree Muchilottu Bhagavathi Kshethram',
    locality: 'Eruvessy, Muyipra (near Alakode)',
    district: 'Kannur',
    role: 'High-Range Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'kalliasseri-anchampeedika',
    name: 'Kalliasseri Anchampeedika Vattakkeel Sree Muchilottu Bhagavathi Kshethram',
    locality: 'Anchampeedika, Kalliasseri',
    district: 'Kannur',
    role: 'Major Regional Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'kannapuram-areekkulangara',
    name: 'Kannapuram Areekkulangara Muchilottu Kavu',
    locality: 'Kannapuram',
    district: 'Kannur',
    role: 'Village Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'kannapuram-madathumpady',
    name: 'Kannapuram Madathumpady Sree Muchilot Bhagavathy Temple',
    locality: 'Kannapuram',
    district: 'Kannur',
    role: 'Village Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'valapattanam-muchilot',
    name: 'Valapattanam Sree Muchilottu Bhagavathi Kshethram',
    locality: 'Valapattanam / Azhikode border',
    district: 'Kannur',
    role: 'Regional Muchilot Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'pallikkunnu-kunnav',
    name: 'Kunnavu Sree Muchilot Bhagavathy Temple',
    locality: 'Kunnavu, Chirakkal / Pallikkunnu',
    district: 'Kannur',
    role: 'Major Urban-Belt Kavu',
    note: 'Situated in the Chirakkal–Pallikkunnu–Pappinisseri belt near Kannur town.',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'elayavoor-muchilot',
    name: 'Elayavoor Sri Muchilottu Bhagavathi Kshethram',
    locality: 'Elayavoor, Kannur',
    district: 'Kannur',
    role: 'Regional Muchilot Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'aattadappa-muchilot',
    name: 'Aattadappa Shree Muchilottu Kavu',
    locality: 'Aattadappa, Kannur',
    district: 'Kannur',
    role: 'Village Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'kolacherry-muchilot',
    name: 'Kolacherry Muchilot Bhagavathi Kavu',
    locality: 'Kolacherry',
    district: 'Kannur',
    role: 'Regional Muchilot Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'cherupazhasi-kandanarpoyil',
    name: 'Cherupazhasi Kandanarpoyil Sree Muchilottu Bhagavathi Kavu',
    locality: 'Cherupazhasi, Mayyil',
    district: 'Kannur',
    role: 'Village Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'kuttiattoor-kulangara',
    name: 'Kuttiyattur Kulangara Puthiyakavu Muchilottu Bhagavathi Kshethram',
    locality: 'Kuttiattoor',
    district: 'Kannur',
    role: 'Regional Muchilot Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'peralassery-puthiyakavu',
    name: 'Muchilottu Puthiyakavu (Peralassery)',
    locality: 'Peralassery',
    district: 'Kannur',
    role: 'Regional Muchilot Kavu',
    note: 'Listed in Kerala Tourism festival directory.',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'pathiriyad-pothiyodam',
    name: 'Pathiriyad Pothiyodam Sree Muchilottu Bhagavathi Kshethram',
    locality: 'Pathiriyad',
    district: 'Kannur',
    role: 'Village Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'anjarakkandy-kunnirikka',
    name: 'Kunnirikka Sree Muchilottu Bhagavathi Kshethram',
    locality: 'Paduvilayi, Anjarakkandy',
    district: 'Kannur',
    role: 'Village Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'chokli-nidumbram',
    name: 'Chokli Nidumbram Sree Muchilot Bhagavathy Kavu',
    locality: 'Chokli, Thalassery region',
    district: 'Kannur',
    role: 'Village Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'panoor-kootteri',
    name: 'Panoor Kootteri Muchilot Bhagavathy Kavu',
    locality: 'Kootteri, Panoor',
    district: 'Kannur',
    role: 'Village Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'shankaranellor-pazhedam',
    name: 'Shankaranellor Pazhedam Muchilot Bhagavathy Kavu',
    locality: 'Shankaranellor, Koothuparamba',
    district: 'Kannur',
    role: 'Regional Muchilot Kavu',
    note: 'Holds annual Theyyam festival traditionally in March.',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'uliyil-mathiluvalappu',
    name: 'Uliyil Mathiluvalappu Sree Muchilottu Bhagavathi Kshethram',
    locality: 'Uliyil (near Koothuparamba / Mattannur)',
    district: 'Kannur',
    role: 'Regional Muchilot Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'mattannur-kallur',
    name: 'Mattannur Kallur Muchilot Bhagavathy Temple',
    locality: 'Kallur, Mattannur',
    district: 'Kannur',
    role: 'Village Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'malur-vengakandi',
    name: 'Malur Vengakandi Muchilot Bhagavathy Temple',
    locality: 'Malur',
    district: 'Kannur',
    role: 'Village Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'chavasseri-nelliyad',
    name: 'Nelliyad Vattoli Kashimukk Sree Muchilottu Bhagavathi Kshethram',
    locality: 'Chavassery',
    district: 'Kannur',
    role: 'Regional Muchilot Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'chavasseri-mannora',
    name: 'Chavasseri Mannora Mahadalam Muchilottu Kavu',
    locality: 'Chavassery',
    district: 'Kannur',
    role: 'Village Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'padiyoor-muchilot',
    name: 'Padiyoor Muchilot Kavu',
    locality: 'Padiyoor, near Iritty',
    district: 'Kannur',
    role: 'Historic Kavu (~300 yrs)',
    note: 'Linked by local lore to Vayathoor Kaliyar Shiva Temple; notable for the Kilivathil window behind the main sanctum.',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'kodaparamba-ulikkal',
    name: 'Kodaparamb Sree Muchilottu Bhagavathi Kshethram',
    locality: 'Ulikkal, Iritty',
    district: 'Kannur',
    role: 'High-Range Kavu',
    note: 'Celebrates annual Kaliyattam in Vrischikam (December) with allied Bhagavathi and Vishnumurthy Theyyams.',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'kodolipram-muchilot',
    name: 'Kodolipram Muchilottu Bhagavathy Kavu',
    locality: 'Kodolipram',
    district: 'Kannur',
    role: 'Village Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'rayaramangalam-origin',
    name: 'Rayaramangalam Temple (Associated Origin Shrine)',
    locality: 'Pilathara, Kannur',
    district: 'Kannur',
    role: 'Associated Sacred Origin Site',
    note: 'Traditionally remembered in the Thottam narrative as the site connected to the scholarly debate prior to the goddess’s sanctification.',
    contactStatus: 'committee-unlisted',
  },

  // ================= KASARAGOD DISTRICT =================
  {
    id: 'karippodi-thirur-muchilot',
    name: 'Karippodi Sree Thirur Muchilot Bhagavathi Temple',
    locality: 'Thiruvakkoli, Pallikkara II, Karippodi, P.O. Bekal (Palakunnu / Udma belt)',
    district: 'Kasaragod',
    pinCode: '671318',
    role: 'Major Coastal Kavu · Perumkaliyattam Centre',
    note: 'Dedicated official temple office and web portal for festival updates and offerings.',
    phones: ['0467-2239803'],
    email: 'enquiries@karipodymuchilot.com',
    website: 'https://www.karipodymuchilot.com',
    contactNote: 'Official temple office contact (karipodymuchilot.com)',
    contactStatus: 'official',
  },
  {
    id: 'perne-muchilot',
    name: 'Shree Perne Muchilot Bhagavathi Kshetra',
    locality: 'Ednad, Seethamgolli, Kumbla–Badiadka Road',
    district: 'Kasaragod',
    pinCode: '671321',
    role: 'Major Northernmost Kavu',
    note: 'Prominent shrine featuring a grand Mahadwara serving North Kasaragod and coastal Karnataka devotees; noted for community mass marriages.',
    phones: ['+91 9591476454'],
    email: 'pernekshetra@gmail.com',
    website: 'https://pernekshetra.com',
    contactNote: 'Official temple phone/WhatsApp & email (pernekshetra.com)',
    contactStatus: 'official',
  },
  {
    id: 'trikarippur-muchilot',
    name: 'Thrikkarippur Sree Muchilot Bhagavathi Temple',
    locality: 'Thalichalam, Thrikkarippur',
    district: 'Kasaragod',
    role: 'Second Aaroodam (Randam Muchilottu)',
    note: 'Historically revered as the second temple in the Muchilot Bhagavathi lineage after Karivellur.',
    phones: ['+91 98470 90077', '+91 97444 63737'],
    contactNote: 'Regional heritage/festival coordination lines (Travel Kannur — not an official temple office phone)',
    contactStatus: 'regional-guide',
  },
  {
    id: 'klayikkod-muchilot',
    name: 'Klayikkod Muchilottu Bhagavathi Kshethram',
    locality: 'Klayikkod, Cheruvathur',
    district: 'Kasaragod',
    role: 'Perumkaliyattam Centre',
    note: 'Hosts grand Kaliyattam featuring Muchilottu Bhagavathi, Kannangattu Bhagavathi, Narambil Bhagavathi, and Vishnumurthi.',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'puthukai-nileshwar',
    name: 'Puthukai Shree Muchilottu Bhagavathi Kshethram',
    locality: 'Puthukai, Moolappally Road, Nileshwaram',
    district: 'Kasaragod',
    pinCode: '671314',
    role: 'Major Nileshwaram Kavu',
    note: 'Traditional sacred grove roughly 1.3 km from Nileshwaram town with vibrant annual Theyyam rituals.',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'kallyal-kanhangad',
    name: 'Sree Kallyal Muchilot Bhagavathi Temple',
    locality: 'Puthiyakandam Village, Kanhangad',
    district: 'Kasaragod',
    pinCode: '671531',
    role: 'Regional Muchilot Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'karingalam-muchilot',
    name: 'Karingalam Muchilot Kavu',
    locality: 'Karingalam (Kasaragod region)',
    district: 'Kasaragod',
    role: 'Regional Muchilot Kavu',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'panayal-muchilot',
    name: 'Panayal Muchilot Bhagavathi Kavu',
    locality: 'Panayal (near Bekal)',
    district: 'Kasaragod',
    role: 'Village Kavu',
    contactStatus: 'committee-unlisted',
  },

  // ================= KOZHIKODE DISTRICT =================
  {
    id: 'ramath-puthiyakavu-vadakara',
    name: 'Ramathu Puthiya Kavu Sree Muchilottu Bhagavathi Kshethram',
    locality: 'Vaikkilassery / Chorode, Onchiyam, Vadakara',
    district: 'Kozhikode',
    role: 'Traditional Southern Boundary Kavu',
    note: 'One of the southernmost major Muchilot Kavus; hosts annual Kaliyattam in Kumbham (February–March).',
    contactStatus: 'committee-unlisted',
  },
];

export interface DirectorySource {
  id: string;
  title: string;
  url: string;
  category: 'Official Portal' | 'Government Tourism' | 'Official Temple Site' | 'Regional Heritage Register';
  whatItProvides: string;
}

export const DIRECTORY_SOURCES: ReadonlyArray<DirectorySource> = [
  {
    id: 'src-foundation',
    title: 'Sree Muchilottu Bhagavathi Foundation',
    url: 'https://sreemuchilotbhagavathi.org',
    category: 'Official Portal',
    whatItProvides:
      'Central umbrella directory documenting 100+ Muchilot Kavus across North Kerala, Perumkaliyattam notices, Foundation contact details, and published office numbers for Karivellur and Korom.',
  },
  {
    id: 'src-kerala-tourism',
    title: 'Kerala Tourism (Dept. of Tourism, Govt. of Kerala)',
    url: 'https://www.keralatourism.org',
    category: 'Government Tourism',
    whatItProvides:
      'Official festival calendar listings, locality PIN codes, and published committee/temple office contacts for Karivellur, Bavode, Thayineri, and Peralassery.',
  },
  {
    id: 'src-karippodi',
    title: 'Karippodi Sree Thirur Muchilot Bhagavathi Temple',
    url: 'https://www.karipodymuchilot.com',
    category: 'Official Temple Site',
    whatItProvides:
      'Official temple office phone, email, Bekal/Pallikkara II postal address, and festival information for Karippodi Thirur Muchilot.',
  },
  {
    id: 'src-perne',
    title: 'Shree Perne Muchilot Bhagavathi Kshetra',
    url: 'https://pernekshetra.com',
    category: 'Official Temple Site',
    whatItProvides:
      'Official temple WhatsApp/phone, email, Seethamgolli/Kumbla location, and community programme details for Perne Muchilot.',
  },
  {
    id: 'src-travel-kannur',
    title: 'Travel Kannur — North Malabar Theyyam Calendar',
    url: 'https://www.travelkannur.com',
    category: 'Regional Heritage Register',
    whatItProvides:
      'Regional Kavu names, annual Kaliyattam windows across Kannur, Kasaragod, and Vadakara, and clearly labelled festival coordination numbers (not official temple offices).',
  },
  {
    id: 'src-theyyakkalam',
    title: 'Theyyakkalam & Varika Heritage Archives',
    url: 'https://www.theyyakkalam.in',
    category: 'Regional Heritage Register',
    whatItProvides:
      'Cross-verification of village Kavu localities, Aaroodam lineage notes, and traditional shrine counts across Kannur, Iritty, Taliparamba, and Sreekandapuram.',
  },
];

export type ReferenceCategory =
  | 'Muchilot & Thottam'
  | 'Theyyam & History'
  | 'Sacred Groves (Kavus)';

export interface ReferenceWork {
  id: string;
  title: string;
  malayalamTitle?: string;
  author: string;
  language: 'Malayalam' | 'English';
  publisherOrJournal: string;
  year?: string;
  isbn?: string;
  category: ReferenceCategory;
  summary: string;
}

export const REFERENCE_CATEGORIES: ReadonlyArray<'All' | ReferenceCategory> = [
  'All',
  'Muchilot & Thottam',
  'Theyyam & History',
  'Sacred Groves (Kavus)',
];

export const SCHOLARLY_WORKS_AND_REFERENCES: ReadonlyArray<ReferenceWork> = [
  // ---- Muchilot & Thottam ----
  {
    id: 'ref-vaniya-muchilot',
    title: 'Vaniya Samudayavum Muchilottu Bhagavathiyum',
    malayalamTitle: 'വാണിയ സമുദായവും മുച്ചിലോട്ടു ഭഗവതിയും',
    author: 'Dr. Jayachandran Keezhoth',
    language: 'Malayalam',
    publisherOrJournal: 'Kerala Bhasha Institute (State Institute of Languages)',
    isbn: '978-81-200-4320-6',
    category: 'Muchilot & Thottam',
    summary:
      'Dedicated monograph examining the community history, legends, rituals, and oral lore connecting the Vaniya community and Muchilot Bhagavathi across North Malabar.',
  },
  {
    id: 'ref-thottampattukal-cgn',
    title: 'Thottampattukal',
    malayalamTitle: 'തോറ്റം പാട്ടുകൾ',
    author: 'C. G. N.',
    language: 'Malayalam',
    publisherOrJournal: 'Kerala Book Store Publishers / Gayatri Publications',
    isbn: '978-81-300-1238-4',
    category: 'Muchilot & Thottam',
    summary:
      'Anthology of traditional ritual invocation songs (Thottam Pattu) chanted during North Kerala Theyyams, including verses recounting the Muchilot Bhagavathi narrative.',
  },
  {
    id: 'ref-thottangal-vishnu',
    title: 'Theyyam Thira Thottangal — Oru Patanam',
    malayalamTitle: 'തെയ്യം തിറ തോറ്റങ്ങൾ: ഒരു പഠനം',
    author: 'Dr. M. V. Vishnu Namboodiri',
    language: 'Malayalam',
    publisherOrJournal: 'Regional Malayalam Folklore Publications',
    category: 'Muchilot & Thottam',
    summary:
      'Literary and historical analysis of Theyyam and Thira Thottam ballads, illuminating the poetic structure, linguistic roots, and deity myths sung in Kavus.',
  },

  // ---- Theyyam & History ----
  {
    id: 'ref-theyyaprapancham',
    title: 'Theyyaprapancham (Encyclopedia of Theyyam)',
    malayalamTitle: 'തെയ്യപ്രപഞ്ചം',
    author: 'Dr. R. C. Karippath',
    language: 'Malayalam',
    publisherOrJournal: 'Malayalam Folklore Reference Volume',
    category: 'Theyyam & History',
    summary:
      'Landmark encyclopedic work spanning three decades of field research covering performer lineages, Kavu architecture, ritual instruments, costumes, and deity myths.',
  },
  {
    id: 'ref-theyyam-vishnu',
    title: 'Theyyam',
    malayalamTitle: 'തെയ്യം',
    author: 'Dr. M. V. Vishnu Namboodiri',
    language: 'Malayalam',
    publisherOrJournal: 'Kerala Bhasha Institute (State Institute of Languages)',
    category: 'Theyyam & History',
    summary:
      'Comprehensive reference textbook detailing ritual structure, artistic layout, regional variations, and oral traditions of Theyyam across Kolathunadu.',
  },
  {
    id: 'ref-theyyavum-thirayum',
    title: 'Theyyavum Thirayum',
    malayalamTitle: 'തെയ്യവും തിറയും',
    author: 'Dr. M. V. Vishnu Namboodiri',
    language: 'Malayalam',
    publisherOrJournal: 'Malayalam Folklore Study',
    category: 'Theyyam & History',
    summary:
      'Comparative study distinguishing Theyyam and Thira ritual forms, examining the hereditary communities who preserve the art.',
  },
  {
    id: 'ref-cult-of-teyyam',
    title: 'The Cult of Teyyam and Hero Worship in Kerala',
    author: 'Prof. K. K. N. Kurup',
    language: 'English',
    publisherOrJournal: 'Indian Publications (Calcutta)',
    year: '1973 / 1979',
    category: 'Theyyam & History',
    summary:
      'Foundational English-language historical and anthropological study of Theyyam, ancestor worship, mother goddess traditions, and village social structures in Kolathunadu.',
  },
  {
    id: 'ref-ramavilliam-kazhakam',
    title: 'Aryan and Dravidian Elements in Malabar Folklore: A Case Study of Ramavilliam Kazhakam',
    author: 'Prof. K. K. N. Kurup',
    language: 'English',
    publisherOrJournal: 'Kerala Historical Society',
    year: '1977',
    category: 'Theyyam & History',
    summary:
      'Examines how indigenous Dravidian folk worship and classical traditions merged within North Malabar kazhakams and sacred groves.',
  },
  {
    id: 'ref-kasaragod-history',
    title: 'Kasaragod Charithravum Samoohavum (Regional History Volumes)',
    author: 'Dr. C. Balan (Editor)',
    language: 'Malayalam',
    publisherOrJournal: 'North Kerala Regional Historiography',
    category: 'Theyyam & History',
    summary:
      'Historical essays contextualising the social history, trade networks, caste dynamics, and Kavu institutions of Kasaragod and northern Malabar.',
  },

  // ---- Sacred Groves (Kavus) ----
  {
    id: 'ref-sacred-groves-jayarajan',
    title: 'Sacred Groves of North Malabar',
    author: 'M. Jayarajan',
    language: 'English',
    publisherOrJournal: 'KRPLLD, Centre for Development Studies (CDS), Thiruvananthapuram (Discussion Paper No. 92)',
    year: '2004',
    isbn: '81-87621-95-8',
    category: 'Sacred Groves (Kavus)',
    summary:
      'Definitive field study of Kavus across Kannur, Kasaragod, Kozhikode, and Wayanad, documenting flora, biodiversity, Theyyam rituals, and community conservation.',
  },
  {
    id: 'ref-conserving-sacred',
    title: 'Conserving the Sacred for Biodiversity Management',
    author: 'P. S. Ramakrishnan, K. G. Saxena & U. M. Chandrashekara (Eds.)',
    language: 'English',
    publisherOrJournal: 'Oxford & IBH Publishing, New Delhi',
    year: '1998',
    category: 'Sacred Groves (Kavus)',
    summary:
      'Edited scholarly volume featuring ecological and cultural analyses of Kerala’s sacred groves alongside broader South Asian traditions.',
  },
  {
    id: 'ref-ecology-chandrashekara',
    title: 'Ecology and management of sacred groves in Kerala, India',
    author: 'U. M. Chandrashekara & S. Sankar',
    language: 'English',
    publisherOrJournal: 'Forest Ecology and Management, Vol. 112 (1–2), pp. 165–177',
    year: '1998',
    category: 'Sacred Groves (Kavus)',
    summary:
      'Peer-reviewed ecological study analysing floristic diversity, soil conservation, and traditional temple-committee management of Kerala Kavus.',
  },
  {
    id: 'ref-gods-groves-freeman',
    title: 'Gods, Groves and Culture of Nature in Kerala',
    author: 'J. R. Freeman (Rich Freeman)',
    language: 'English',
    publisherOrJournal: 'Modern Asian Studies, Vol. 33 (2), pp. 257–302',
    year: '1999',
    category: 'Sacred Groves (Kavus)',
    summary:
      'Classic anthropological essay examining how Malabar Kavus operate as living cultural, ritual, and ecological institutions intertwined with local history.',
  },
];

