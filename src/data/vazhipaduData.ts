import { AYYAPPA_TEMPLES_DIRECTORY, TDB_CENTRAL_CONTACT } from './ayyappaDirectoryData';
import type { DeityPageConfig } from './deityPagesData';
import { KERALA_DEVASWOM_BOARDS, KERALA_TEMPLES_DIRECTORY } from './keralaDeitiesData';
import { CENTRAL_FOUNDATION_CONTACT, MUCHILOT_KAVUS_DIRECTORY } from './muchilotKavusDirectory';

export interface VazhipaduOfferingOption {
  id: string;
  name: string;
  malayalam: string;
  category: 'Archana' | 'Abhishekam' | 'Homam / Seva' | 'Lamp / Vilakku' | 'Annadanam' | 'Festival';
  typicalWindow: string;
  description: string;
}

export interface TempleContactReference {
  id: string;
  name: string;
  locality: string;
  boardOrRole: string;
  phones: string[];
  email?: string;
  website?: string;
  note?: string;
}

export interface DailyPoojaScheduleItem {
  id: string;
  ritual: string;
  malayalam: string;
  typicalTime: string;
  note: string;
}

export const GENERAL_KERALA_DAILY_SCHEDULE: ReadonlyArray<DailyPoojaScheduleItem> = [
  {
    id: 'nada-open',
    ritual: 'Nirmalyam & Nada Opens',
    malayalam: 'നിർമ്മാല്യം & നടതുറക്കൽ',
    typicalTime: '4:30 AM – 5:30 AM',
    note: 'First dawn darshan of the previous day’s floral adornment.',
  },
  {
    id: 'usha-pooja',
    ritual: 'Usha Pooja',
    malayalam: 'ഉഷപൂജ',
    typicalTime: '6:00 AM – 7:00 AM',
    note: 'Morning offering with abhishekam and fresh nivedyam.',
  },
  {
    id: 'pantheeradi',
    ritual: 'Ethirthe & Pantheeradi Pooja',
    malayalam: 'എതിർത്ത് & പന്തീരടി പൂജ',
    typicalTime: '8:00 AM – 9:30 AM',
    note: 'Mid-morning worship ideal for archana and vazhipadu receipts.',
  },
  {
    id: 'ucha-pooja',
    ritual: 'Ucha Pooja (Noon Offering)',
    malayalam: 'ഉച്ചപൂജ',
    typicalTime: '11:00 AM – 12:30 PM',
    note: 'Principal midday offering before sanctum closes for afternoon.',
  },
  {
    id: 'deeparadhana',
    ritual: 'Evening Open & Deeparadhana',
    malayalam: 'ദീപാരാധന',
    typicalTime: '5:00 PM – 6:45 PM',
    note: 'Sunset lamp lighting with chenda/sopana music and camphor aarti.',
  },
  {
    id: 'athazha-pooja',
    ritual: 'Athazha Pooja & Nada Closes',
    malayalam: 'അത്താഴപൂജ',
    typicalTime: '7:30 PM – 8:30 PM',
    note: 'Final night offering and closing prayers (varies by festival day).',
  },
];

export const AYYAPPA_DAILY_SCHEDULE: ReadonlyArray<DailyPoojaScheduleItem> = [
  {
    id: 'ayyappa-open',
    ritual: 'Nada Opening & Nirmalyam',
    malayalam: 'നടതുറക്കൽ & നിർമ്മാല്യം',
    typicalTime: '3:00 AM – 3:30 AM',
    note: 'Open during Mandala–Makaravilakku & monthly pooja days only.',
  },
  {
    id: 'ayyappa-neyy',
    ritual: 'Neyyabhishekam',
    malayalam: 'നെയ്യഭിഷേകം',
    typicalTime: '3:30 AM – 11:00 AM',
    note: 'Sacred ghee abhishekam from devotees’ Irumudi coconut.',
  },
  {
    id: 'ayyappa-usha',
    ritual: 'Usha Pooja',
    malayalam: 'ഉഷപൂജ',
    typicalTime: '7:30 AM',
    note: 'Morning offering and sanctum worship.',
  },
  {
    id: 'ayyappa-ucha',
    ritual: 'Ucha Pooja & Afternoon Close',
    malayalam: 'ഉച്ചപൂജ',
    typicalTime: '12:30 PM – 1:00 PM',
    note: 'Sanctum closes briefly before reopening at 3:00 PM.',
  },
  {
    id: 'ayyappa-deepa',
    ritual: 'Deeparadhana & Padi Pooja',
    malayalam: 'ദീപാരാധന & പടിപൂജ',
    typicalTime: '6:30 PM – 7:45 PM',
    note: 'Evening lamp ritual; Padi Pooja held on pre-booked evenings.',
  },
  {
    id: 'ayyappa-hari',
    ritual: 'Athazha Pooja & Harivarasanam',
    malayalam: 'അത്താഴപൂജ & ഹരിവരാസനം',
    typicalTime: '9:30 PM – 11:00 PM',
    note: 'Closing lullaby chant as the golden sanctum doors rest.',
  },
];

export const MUCHILOT_SEASONAL_SCHEDULE: ReadonlyArray<DailyPoojaScheduleItem> = [
  {
    id: 'muchilot-morning',
    ritual: 'Morning Lamp & Kavu Darshan',
    malayalam: 'പ്രഭാത വിളക്ക് & ദർശനം',
    typicalTime: '5:30 AM – 9:30 AM',
    note: 'Regular daily lighting and pushpanjali at ancestral Kavus.',
  },
  {
    id: 'muchilot-thottam',
    ritual: 'Thottam / Vellattam (Season)',
    malayalam: 'തോറ്റം & വെള്ളാട്ടം',
    typicalTime: 'Evening / Late Night',
    note: 'Performed during Kaliyattam dates (Pathamudayam to Edavam).',
  },
  {
    id: 'muchilot-theyam',
    ritual: 'Muchilot Bhagavathi Thirumudi',
    malayalam: 'തിരുമുടി & തെയ്യം പുറപ്പാട്',
    typicalTime: 'Late Morning – Noon',
    note: 'Grand festival appearance during Kaliyattam & Perumkaliyattam.',
  },
  {
    id: 'muchilot-annadanam',
    ritual: 'Community Annadanam',
    malayalam: 'അന്നദാനം',
    typicalTime: '12:00 PM – 3:00 PM',
    note: 'Sacred feast served during festival days and sponsored vows.',
  },
  {
    id: 'muchilot-sandhya',
    ritual: 'Sandhya Deepam & Thottampattu',
    malayalam: 'സന്ധ്യാദീപം & തോറ്റംപാട്ട്',
    typicalTime: '6:00 PM – 7:30 PM',
    note: 'Evening lamp lighting and devotional recitation.',
  },
];

const MUCHILOT_OFFERINGS: ReadonlyArray<VazhipaduOfferingOption> = [
  {
    id: 'muchilot-annadanam',
    name: 'Annadanam Samarpanam',
    malayalam: 'അന്നദാനം സമർപ്പണം',
    category: 'Annadanam',
    typicalWindow: 'Noon (12:00 PM – 2:30 PM)',
    description: 'Sponsor community feast meals during Kaliyattam or auspicious days.',
  },
  {
    id: 'muchilot-chuttuvilakku',
    name: 'Niramala & Chuttuvilakku',
    malayalam: 'നിറമാല & ചുറ്റുവിളക്ക്',
    category: 'Lamp / Vilakku',
    typicalWindow: 'Evening Deeparadhana',
    description: 'Garland adornment and lighting of perimeter oil lamps at the Kavu.',
  },
  {
    id: 'muchilot-pushpanjali',
    name: 'Rakta Pushpanjali & Archana',
    malayalam: 'രക്തപുഷ്പാഞ്ജലി',
    category: 'Archana',
    typicalWindow: 'Morning or Evening',
    description: 'Red chethi floral offering in the devotee’s Janma Nakshatram.',
  },
  {
    id: 'muchilot-kalasham',
    name: 'Kalasham & Thottam Seva Inquiry',
    malayalam: 'കലശം & തോറ്റം വഴിപാട്',
    category: 'Festival',
    typicalWindow: 'Kaliyattam Season',
    description: 'Inquire regarding annual Kaliyattam or Perumkaliyattam sponsorship.',
  },
  {
    id: 'muchilot-pattu',
    name: 'Thottam Pattu & Bhagavathi Seva',
    malayalam: 'തോറ്റംപാട്ട് & ഭഗവതി സേവ',
    category: 'Homam / Seva',
    typicalWindow: 'Evening (6:00 PM – 8:00 PM)',
    description: 'Devotional recitation and traditional twilight Devi lamp worship.',
  },
];

const AYYAPPA_OFFERINGS: ReadonlyArray<VazhipaduOfferingOption> = [
  {
    id: 'ayyappa-neyyabhishekam',
    name: 'Neyyabhishekam (Ghee Offering)',
    malayalam: 'നെയ്യഭിഷേകം',
    category: 'Abhishekam',
    typicalWindow: '3:30 AM – 11:00 AM',
    description: 'Traditional cow-ghee anointing; confirm Virtual-Q / counter slot on sabarimalaonline.org.',
  },
  {
    id: 'ayyappa-padi-pooja',
    name: 'Padi Pooja Inquiry',
    malayalam: 'പടിപൂജ',
    category: 'Festival',
    typicalWindow: 'Evening (6:30 PM – 7:45 PM)',
    description: 'Sacred worship of the 18 golden steps (advanced TDB booking required).',
  },
  {
    id: 'ayyappa-udayasthamana',
    name: 'Udayasthamana Pooja',
    malayalam: 'ഉദയാസ്തമന പൂജ',
    category: 'Homam / Seva',
    typicalWindow: 'Full Day (Dawn to Dusk)',
    description: 'Continuous sequence of 18 special poojas from morning to evening.',
  },
  {
    id: 'ayyappa-prasadam',
    name: 'Aravana & Appam Prasadam',
    malayalam: 'അരവണ & അപ്പം പ്രസാദം',
    category: 'Archana',
    typicalWindow: 'During Open Darshan',
    description: 'Confirm official counter or postal prasadam availability with TDB.',
  },
  {
    id: 'ayyappa-ganapathy-homam',
    name: 'Ashtadravya Ganapathy Homam',
    malayalam: 'അഷ്ടദ്രവ്യ ഗണപതിഹോമം',
    category: 'Homam / Seva',
    typicalWindow: 'Early Morning',
    description: 'Auspicious opening offering prior to pilgrimage or seasonal vratham.',
  },
  {
    id: 'ayyappa-annadanam',
    name: 'Annadanam Contribution Inquiry',
    malayalam: 'അന്നദാനം സംഭാവന',
    category: 'Annadanam',
    typicalWindow: 'Midday & Evening',
    description: 'Support pilgrim meals via official TDB Annadanam counters.',
  },
];

const GENERAL_OFFERINGS: ReadonlyArray<VazhipaduOfferingOption> = [
  {
    id: 'gen-pushpanjali',
    name: 'Pushpanjali / Archana',
    malayalam: 'പുഷ്പാഞ്ജലി / അർച്ചന',
    category: 'Archana',
    typicalWindow: 'Morning or Evening',
    description: 'Floral chant offering performed in your Janma Nakshatram and name.',
  },
  {
    id: 'gen-palpayasam',
    name: 'Palpayasam / Nivedyam',
    malayalam: 'പാൽപ്പായസം / നിവേദ്യം',
    category: 'Abhishekam',
    typicalWindow: 'Ucha Pooja (Noon)',
    description: 'Traditional sweet milk pudding or sanctum nivedyam offering.',
  },
  {
    id: 'gen-vilakku',
    name: 'Ghee Lamp / Chuttuvilakku',
    malayalam: 'നെയ്‌വിളക്ക് / ചുറ്റുവിളക്ക്',
    category: 'Lamp / Vilakku',
    typicalWindow: 'Evening Deeparadhana',
    description: 'Lighting of brass sanctum lamps for well-being and clarity.',
  },
  {
    id: 'gen-abhishekam',
    name: 'Special Abhishekam',
    malayalam: 'വിശേഷാൽ അഭിഷേകം',
    category: 'Abhishekam',
    typicalWindow: 'Usha Pooja (Morning)',
    description: 'Traditional ceremonial bathing of the sanctum image.',
  },
  {
    id: 'gen-annadanam',
    name: 'Annadanam Seva',
    malayalam: 'അന്നദാന വഴിപാട്',
    category: 'Annadanam',
    typicalWindow: 'Noon (12:00 PM – 2:30 PM)',
    description: 'Contribute towards traditional temple midday meals.',
  },
];

const DEITY_SPECIFIC_OFFERINGS: Record<string, ReadonlyArray<VazhipaduOfferingOption>> = {
  vishnu: [
    {
      id: 'vishnu-palpayasam',
      name: 'Palpayasam (Sweet Milk Offering)',
      malayalam: 'പാൽപ്പായസം',
      category: 'Archana',
      typicalWindow: 'Ucha Pooja (Noon)',
      description: 'Classic Kerala Vaishnava offering cherished across Sri Krishna shrines.',
    },
    {
      id: 'vishnu-thulabharam',
      name: 'Thulabharam Inquiry',
      malayalam: 'തുലാഭാരം',
      category: 'Festival',
      typicalWindow: 'Morning Hours',
      description: 'Weighing offering in jaggery, bananas, lotus, or butter (confirm slot).',
    },
    {
      id: 'vishnu-sahasranama',
      name: 'Sahasranama Archana',
      malayalam: 'സഹസ്രനാമാർച്ചന',
      category: 'Archana',
      typicalWindow: 'Morning or Evening',
      description: 'Thousand-name recitation with sacred tulsi leaves.',
    },
    ...GENERAL_OFFERINGS.slice(2),
  ],
  shiva: [
    {
      id: 'shiva-dhara',
      name: 'Jala / Ksheera Dhara',
      malayalam: 'ജലധാര / ക്ഷീരധാര',
      category: 'Abhishekam',
      typicalWindow: 'Morning (Usha–Pantheeradi)',
      description: 'Continuous soothing pour of sacred water or milk over the Shiva Lingam.',
    },
    {
      id: 'shiva-mrityunjaya',
      name: 'Mrityunjaya Homam',
      malayalam: 'മൃത്യുഞ്ജയഹോമം',
      category: 'Homam / Seva',
      typicalWindow: 'Early Morning',
      description: 'Sacred Vedic fire ritual for health, strength, and longevity.',
    },
    {
      id: 'shiva-koovala',
      name: 'Koovala Mala (Bilva Garland)',
      malayalam: 'കൂവളമാല',
      category: 'Archana',
      typicalWindow: 'Morning or Deeparadhana',
      description: 'Garland of auspicious three-lobed bilva leaves offered to Mahadeva.',
    },
    ...GENERAL_OFFERINGS.slice(2),
  ],
  devi: [
    {
      id: 'devi-rakta-pushpanjali',
      name: 'Rakta Pushpanjali',
      malayalam: 'രക്തപുഷ്പാഞ്ജലി',
      category: 'Archana',
      typicalWindow: 'Morning or Evening',
      description: 'Red hibiscus and chethi floral offering invoking the Mother’s grace.',
    },
    {
      id: 'devi-guruthi',
      name: 'Bhagavathi Seva & Guruthi Inquiry',
      malayalam: 'ഭഗവതിസേവ & ഗുരുതി',
      category: 'Homam / Seva',
      typicalWindow: 'Evening (After Deeparadhana)',
      description: 'Traditional Devi lamp worship with lotus and turmeric-lime offering.',
    },
    {
      id: 'devi-pattu',
      name: 'Pattum Thaliyum / Swayamvara Archana',
      malayalam: 'പട്ടും താലിയും / സ്വയംവര അർച്ചന',
      category: 'Festival',
      typicalWindow: 'Morning Hours',
      description: 'Silk and sacred floral archana for family harmony and auspiciousness.',
    },
    ...GENERAL_OFFERINGS.slice(2),
  ],
  subrahmanya: [
    {
      id: 'sub-panchamritham',
      name: 'Panchamritham Abhishekam',
      malayalam: 'പഞ്ചാമൃത അഭിഷേകം',
      category: 'Abhishekam',
      typicalWindow: 'Morning Usha Pooja',
      description: 'Five-nectar sacred offering dear to Lord Balasubrahmanya.',
    },
    {
      id: 'sub-kavadi',
      name: 'Kavadi / Palabhishekam Inquiry',
      malayalam: 'കാവടി / പാലഭിഷേകം',
      category: 'Festival',
      typicalWindow: 'Thaipooyam & Morning Slots',
      description: 'Traditional milk abhishekam and festival kavadi coordination.',
    },
    ...GENERAL_OFFERINGS.slice(2),
  ],
  ganapathy: [
    {
      id: 'gan-homam',
      name: 'Maha Ganapathy Homam',
      malayalam: 'മഹാഗണപതിഹോമം',
      category: 'Homam / Seva',
      typicalWindow: '5:30 AM – 7:00 AM',
      description: 'Traditional dawn fire offering to remove obstacles before new beginnings.',
    },
    {
      id: 'gan-unniyappam',
      name: 'Udayasthamana / Unniyappam Nivedyam',
      malayalam: 'ഉണ്ണിയപ്പം നിവേദ്യം',
      category: 'Archana',
      typicalWindow: 'Morning & Deeparadhana',
      description: 'Sweet rice-jaggery cake offering beloved at Kerala Ganapathy shrines.',
    },
    ...GENERAL_OFFERINGS.slice(2),
  ],
  nagaraja: [
    {
      id: 'naga-noorum-palum',
      name: 'Noorum Palum',
      malayalam: 'നൂറും പാലും',
      category: 'Abhishekam',
      typicalWindow: 'Morning / Ayilyam Star',
      description: 'Sacred offering of rice flour, turmeric, milk, and tender coconut water.',
    },
    {
      id: 'naga-ayilyam',
      name: 'Ayilyam Pooja Inquiry',
      malayalam: 'ആയില്യം പൂജ',
      category: 'Festival',
      typicalWindow: 'Monthly Ayilyam Nakshatram',
      description: 'Special ancestral grove worship on monthly Ayilyam days.',
    },
    ...GENERAL_OFFERINGS.slice(2),
  ],
  muthappan: [
    {
      id: 'muth-vellattam',
      name: 'Vellattam / Payankutti Inquiry',
      malayalam: 'വെള്ളാട്ടം & പയങ്കുറ്റി',
      category: 'Festival',
      typicalWindow: 'Dawn & Evening Madappura',
      description: 'Traditional Parassinikadavu Madappura offering inquiry.',
    },
    {
      id: 'muth-annadanam',
      name: 'Madappura Annadanam',
      malayalam: 'മടപ്പുര അന്നദാനം',
      category: 'Annadanam',
      typicalWindow: 'Daily Midday & Evening',
      description: 'Support universal hospitality and tea/meal service for pilgrims.',
    },
    ...GENERAL_OFFERINGS.slice(0, 3),
  ],
};

export function getOfferingsForTradition(traditionKey: string): ReadonlyArray<VazhipaduOfferingOption> {
  if (traditionKey === 'muchilot') return MUCHILOT_OFFERINGS;
  if (traditionKey === 'ayyappa') return AYYAPPA_OFFERINGS;
  if (traditionKey in DEITY_SPECIFIC_OFFERINGS) {
    return DEITY_SPECIFIC_OFFERINGS[traditionKey];
  }
  if (traditionKey === 'parashinni-muthappan') {
    return DEITY_SPECIFIC_OFFERINGS.muthappan;
  }
  if (traditionKey === 'madayikavu-bhagavathi') {
    return [
      {
        id: 'mk-kalasham',
        name: 'Kalasham / Pooram Offering',
        malayalam: 'കലശം & പൂരം വഴിപാട്',
        category: 'Festival',
        typicalWindow: 'Meenam & Edavam',
        description: 'Confirm annual Pattutsavam, Pooram, and Kalasham vows with Madayikavu office.',
      },
      {
        id: 'mk-shiva-dhara',
        name: 'Lord Shiva Shrine Dhara',
        malayalam: 'ശിവസന്നിധി ധാര',
        category: 'Abhishekam',
        typicalWindow: 'Morning 5:30 AM – 1:00 PM',
        description: 'Traditional worship offered along the pradakshina sequence prior to Bhagavathi darshan.',
      },
      ...DEITY_SPECIFIC_OFFERINGS.devi.slice(0, 2),
      ...GENERAL_OFFERINGS.slice(0, 2),
    ];
  }
  if (traditionKey === 'cherukunnu-annapoorneshwari') {
    return [
      {
        id: 'ca-annadanam',
        name: 'Daily Annadanam Seva',
        malayalam: 'നിത്യ അന്നദാന സേവ',
        category: 'Annadanam',
        typicalWindow: '12:40 PM & 7:50 PM',
        description: 'Sacred meal sponsorship at Cherukunnu Sree Annapoorneshwari Temple.',
      },
      ...DEITY_SPECIFIC_OFFERINGS.devi.slice(0, 1),
      ...GENERAL_OFFERINGS.slice(0, 3),
    ];
  }
  if (traditionKey === 'ramanthali-thiruvillamkunnu-shiva') {
    return DEITY_SPECIFIC_OFFERINGS.shiva;
  }
  if (traditionKey === 'ramanthali-shankaranarayana') {
    return [
      {
        id: 'rsn-valiyavattalam',
        name: 'Valiyavattalam Payasam',
        malayalam: 'വലിയവട്ടളം പായസം',
        category: 'Homam / Seva',
        typicalWindow: 'Morning Pooja / Meenam Utsavam',
        description: 'Special traditional sweet offering dedicated to Lord Shankara Narayana for progeny blessings.',
      },
      {
        id: 'rsn-kadali',
        name: 'Kadali Pazham Nivedyam',
        malayalam: 'കദളിപ്പഴ നിവേദ്യം',
        category: 'Homam / Seva',
        typicalWindow: 'Daily Darshan',
        description: 'Classic plantain offering at the ancient Gajaprishta Tali sanctum.',
      },
      ...GENERAL_OFFERINGS.slice(0, 3),
    ];
  }
  if (traditionKey === 'payyanur-subrahmanya') {
    return [
      {
        id: 'ps-pavithra',
        name: 'Pavithra Mothiram Inquiry',
        malayalam: 'പവിത്രമോതിരം സമർപ്പണം',
        category: 'Festival',
        typicalWindow: 'Official Temple Desk Order',
        description: 'Inquire with Payyanur Devaswom office regarding sacred consecration of Pavithra Mothiram.',
      },
      ...DEITY_SPECIFIC_OFFERINGS.subrahmanya,
    ];
  }
  if (traditionKey === 'payyanur-hanumarambalam') {
    return [
      {
        id: 'hb-archana',
        name: 'Hanuman & Sri Rama Archana',
        malayalam: 'ഹനുമാൻ & ശ്രീരാമ അർച്ചന',
        category: 'Archana',
        typicalWindow: 'Morning 4:30 AM – 12:30 PM',
        description: 'Offerings at Vayu Mula Hanuman shrine and the rare Rama-Sita-Lakshmana sanctum.',
      },
      ...GENERAL_OFFERINGS.slice(0, 3),
    ];
  }
  if (traditionKey === 'taliparamba-krishna-shiva') {
    return [
      {
        id: 'ttk-neyyvilakku',
        name: 'Rajarajeshwara Neyyvilakku',
        malayalam: 'നെയ്യ്‌വിളക്ക് / നെയ്യമൃത്',
        category: 'Lamp / Vilakku',
        typicalWindow: 'Daily (Confirm Desk Hours)',
        description: 'Sacred ghee lamp / pot offering on the sopanam steps of Taliparamba Rajarajeshwara Temple.',
      },
      {
        id: 'ttk-ponnumkudam',
        name: 'Ponnumkudam / Vellikkudam Inquiry',
        malayalam: 'പൊന്നുംകുടം / വെള്ളിക്കുടം',
        category: 'Festival',
        typicalWindow: 'TTK Devaswom Office',
        description: 'Signature royal tribute vow administered by TTK Devaswom.',
      },
      {
        id: 'ttk-trichambaram',
        name: 'Trichambaram Krishna Palpayasam',
        malayalam: 'തൃച്ചംബരം പാൽപ്പായസം',
        category: 'Homam / Seva',
        typicalWindow: 'Daily / Kumbham–Meenam Utsavam',
        description: 'Sacred sweet offering at Trichambaram Sree Krishna Temple.',
      },
      ...GENERAL_OFFERINGS.slice(1, 3),
    ];
  }
  if (traditionKey === 'chakkulathukavu' || traditionKey === 'valayanad') {
    return DEITY_SPECIFIC_OFFERINGS.devi;
  }
  if (traditionKey === 'oachira-parabrahma') {
    return DEITY_SPECIFIC_OFFERINGS.shiva;
  }
  if (
    traditionKey === 'vishnumoorthi' ||
    traditionKey === 'pottan' ||
    traditionKey === 'gulikan' ||
    traditionKey === 'kathivanoor-veeran' ||
    traditionKey === 'wayanadan-kulavan' ||
    traditionKey === 'vettakkorumakan'
  ) {
    return [
      {
        id: 'theyyam-kalasham',
        name: 'Kalasham / Vellattam Inquiry',
        malayalam: 'കലശം / വെള്ളാട്ടം',
        category: 'Festival',
        typicalWindow: 'Kaliyattam Season',
        description: 'Confirm festival schedule and traditional vow booking with the Kavu/Tharavad.',
      },
      {
        id: 'theyyam-annadanam',
        name: 'Annadanam Samarpanam',
        malayalam: 'അന്നദാനം സമർപ്പണം',
        category: 'Annadanam',
        typicalWindow: 'Noon (Festival Days)',
        description: 'Community meal sponsorship honoring North Malabar hospitality.',
      },
      ...GENERAL_OFFERINGS.slice(0, 3),
    ];
  }
  return GENERAL_OFFERINGS;
}

export function getScheduleForTradition(traditionKey: string): {
  items: ReadonlyArray<DailyPoojaScheduleItem>;
  seasonNote: string;
} {
  if (traditionKey === 'ayyappa') {
    return {
      items: AYYAPPA_DAILY_SCHEDULE,
      seasonNote:
        'Sabarimala opens for Mandala–Makaravilakku (mid-Nov to Jan), Vishu, and the first five days of each Malayalam month. Always check Virtual-Q slot openings on sabarimalaonline.org.',
    };
  }
  if (traditionKey === 'muchilot') {
    return {
      items: MUCHILOT_SEASONAL_SCHEDULE,
      seasonNote:
        'Annual Kaliyattam festivals run from Pathamudayam (Thulam 10) until Edavam across North Malabar Kavus. Perumkaliyattam dates are announced individually by each Kavu committee.',
    };
  }
  return {
    items: GENERAL_KERALA_DAILY_SCHEDULE,
    seasonNote:
      'Times shown reflect classical Kerala kshetram pooja cycles and vary by shrine, district, and festival calendar. Always confirm exact nada-opening hours with the temple office below.',
  };
}

export function buildTempleContactsForTradition(
  traditionKey: string,
  activeDeityConfig?: DeityPageConfig | null
): TempleContactReference[] {
  if (traditionKey === 'muchilot') {
    const officialKavus = MUCHILOT_KAVUS_DIRECTORY.filter(
      (k) =>
        (k.phones && k.phones.length > 0) ||
        (k.contactPersons && k.contactPersons.length > 0) ||
        Boolean(k.email)
    )
      .slice(0, 8)
      .map<TempleContactReference>((k) => ({
        id: k.id,
        name: k.name,
        locality: `${k.locality}, ${k.district}${k.pinCode ? ` – ${k.pinCode}` : ''}`,
        boardOrRole: k.role || 'Ancestral Muchilot Kavu',
        phones: [
          ...(k.phones ?? []),
          ...(k.contactPersons ?? []).map((p) => `${p.phone} (${p.name})`),
        ],
        email: k.email,
        website: k.website,
        note: k.contactNote || k.note,
      }));

    return [
      {
        id: 'muchilot-foundation',
        name: CENTRAL_FOUNDATION_CONTACT.name,
        locality: CENTRAL_FOUNDATION_CONTACT.location,
        boardOrRole: 'Central Directory & Coordination Portal',
        phones: [CENTRAL_FOUNDATION_CONTACT.phone],
        email: CENTRAL_FOUNDATION_CONTACT.email,
        website: CENTRAL_FOUNDATION_CONTACT.website,
        note: CENTRAL_FOUNDATION_CONTACT.note,
      },
      ...officialKavus,
    ];
  }

  if (traditionKey === 'ayyappa') {
    const officialTemples = AYYAPPA_TEMPLES_DIRECTORY.filter(
      (t) => t.contactStatus === 'official' && ((t.phones && t.phones.length > 0) || Boolean(t.email))
    ).map<TempleContactReference>((t) => ({
      id: t.id,
      name: t.name,
      locality: `${t.locality}, ${t.region}${t.pinCode ? ` – ${t.pinCode}` : ''}`,
      boardOrRole: t.role,
      phones: [...(t.phones ?? [])],
      email: t.email,
      website: t.website,
      note: t.contactNote || t.note,
    }));

    return [
      {
        id: 'tdb-central',
        name: TDB_CENTRAL_CONTACT.name,
        locality: TDB_CENTRAL_CONTACT.location,
        boardOrRole: 'Official Travancore Devaswom Board HQ',
        phones: [...TDB_CENTRAL_CONTACT.phones],
        email: TDB_CENTRAL_CONTACT.emails[0],
        website: TDB_CENTRAL_CONTACT.virtualQUrl,
        note: TDB_CENTRAL_CONTACT.note,
      },
      ...officialTemples,
    ];
  }

  if (activeDeityConfig) {
    const temples = activeDeityConfig.temples.map<TempleContactReference>((t) => ({
      id: t.id,
      name: t.name,
      locality: `${t.locality}, ${t.district}`,
      boardOrRole: `${t.role} · ${t.board}`,
      phones: [...t.phones],
      email: t.email,
      website: t.website,
      note: t.note,
    }));

    const boards = KERALA_DEVASWOM_BOARDS.filter((b) =>
      activeDeityConfig.governingBoardIds.includes(b.id as 'tdb' | 'cdb' | 'mdb' | 'guruvayur')
    ).map<TempleContactReference>((b) => ({
      id: `board-${b.id}`,
      name: `${b.name} (${b.shortName})`,
      locality: b.headquarters,
      boardOrRole: 'Official Governing Devaswom Board',
      phones: [...b.phones],
      email: b.email,
      website: b.website,
      note: b.jurisdiction,
    }));

    return [...temples, ...boards];
  }

  // Gods of Kerala Hub
  const boardRefs = KERALA_DEVASWOM_BOARDS.map<TempleContactReference>((b) => ({
    id: `hub-board-${b.id}`,
    name: `${b.name} (${b.shortName})`,
    locality: b.headquarters,
    boardOrRole: 'Official Statutory Devaswom Board',
    phones: [...b.phones],
    email: b.email,
    website: b.website,
    note: b.jurisdiction,
  }));

  const majorTemples = KERALA_TEMPLES_DIRECTORY.slice(0, 10).map<TempleContactReference>((t) => ({
    id: `hub-temple-${t.id}`,
    name: t.name,
    locality: `${t.district} District · ${t.presidingDeity}`,
    boardOrRole: t.board,
    phones: [...t.phones],
    email: t.email,
    website: t.website,
    note: t.note,
  }));

  return [...boardRefs, ...majorTemples];
}
