import theyyamTorchImg from '../assets/images/kerala_theyyam_torch_courtyard_1798035982569.jpg';
import gramaKavuImg from '../assets/images/kerala_grama_kavu_grove_1798035982994.jpg';
import deviImg from '../assets/images/kerala_devi_bhagavathi_1798035853776.jpg';
import shivaImg from '../assets/images/kerala_shiva_mahadeva_1798035853562.jpg';
import muthappanImg from '../assets/images/kerala_muthappan_madappura_1798035872234.jpg';
import type { DeityPageConfig } from './deityPagesData';
import {
  ADDITIONAL_REGIONAL_DEITY_PAGES,
  ADDITIONAL_REGIONAL_DEITY_SLUGS,
  type AdditionalRegionalDeitySlug,
} from './additionalRegionalDeitiesData';
import {
  ADDITIONAL_FOLK_DEITY_PAGES,
  ADDITIONAL_FOLK_DEITY_SLUGS,
  type AdditionalFolkDeitySlug,
} from './additionalFolkDeitiesData';

export type LocalDeityPageSlug =
  | 'vettakkorumakan'
  | 'vishnumaya'
  | 'oachira-parabrahma'
  | 'chakkulathukavu'
  | 'valayanad'
  | 'vishnumoorthi'
  | 'pottan'
  | 'gulikan'
  | 'kathivanoor-veeran'
  | 'wayanadan-kulavan'
  | AdditionalRegionalDeitySlug
  | AdditionalFolkDeitySlug;

export const LOCAL_DEITY_PAGE_SLUGS: ReadonlyArray<LocalDeityPageSlug> = [
  'vettakkorumakan',
  'vishnumaya',
  'oachira-parabrahma',
  'chakkulathukavu',
  'valayanad',
  'vishnumoorthi',
  'pottan',
  'gulikan',
  'kathivanoor-veeran',
  'wayanadan-kulavan',
  ...ADDITIONAL_REGIONAL_DEITY_SLUGS,
  ...ADDITIONAL_FOLK_DEITY_SLUGS,
];

export const LOCAL_DEITY_PAGES: Record<LocalDeityPageSlug, DeityPageConfig> = {
  vettakkorumakan: {
    slug: 'vettakkorumakan',
    navLabel: 'Vettakkorumakan',
    wordmark: 'Vettakkorumakan',
    pageTitle: 'Sree Vettakkorumakan — Balussery Kotta & Sacred Guide',
    headerSummary: 'Balussery Kotta (Kozhikode) · North & Central Kerala Guardian',
    theme: {
      primary: '#1E3A2F',
      primaryHover: '#152A22',
      secondary: '#9A3412',
      cardStart: '#0D1C16',
      cardMid: '#1E3A2F',
      cardEnd: '#091410',
      glowRgb: '180, 83, 9',
    },
    invocations: {
      English: 'Sree Vettakkorumakan Saranam · Balussery Kotta',
      Malayalam: 'ശ്രീ വേട്ടക്കൊരുമകൻ ശരണം · ബാലുശ്ശേരി കോട്ട',
      Tamil: 'ஸ்ரீ வேட்டைக்கொருமகன் சரணம்',
      Telugu: 'శ్రీ వేట్టక్కొరుమకన్ శరణం',
      Kannada: 'ಶ್ರೀ ವೇಟ್ಟಕ್ಕೊರುಮಕನ್ ಶರಣಂ',
      Hindi: 'श्री वेट्टक्कोरुमकन शरणम्',
      Marathi: 'श्री वेट्टक्कोरुमकन शरणम्',
      Bengali: 'শ্রী ভেট্টক্কোরুমকন শরণম্',
      Gujarati: 'શ્રી વેટ્ટક્કોરુમકન શરણમ્',
      Odia: 'ଶ୍ରୀ ବେଟ୍ଟକ୍କୋରୁମକନ ଶରଣମ୍',
      Punjabi: 'ਸ਼੍ਰੀ ਵੇੱਟੱਕੋਰੁਮਕਨ ਸ਼ਰਣਮ੍',
      Assamese: 'শ্ৰী ভেট্টক্কোৰুমকন শৰণম্',
    },
    heroEyebrow: 'North & Central Kerala Royal Guardian',
    heroTitle: 'Sree Vettakkorumakan: Balussery Kotta, Pattu & Sacred Tradition',
    heroDescription:
      'Revered as the fearless son of Lord Shiva and Goddess Parvati in Kirata hunter form, Sree Vettakkorumakan protects households, royal lineages, and Kalaripayattu traditions across Kozhikode, Kannur, Palakkad, and Travancore.',
    heroImage: gramaKavuImg,
    heroImageAlt: 'Ancient Kerala village kavu shrine sheltered under banyan trees in golden morning light',
    heroImageCaption: 'Sacred grove shrine echoing the ancient royal and village sanctuaries of Vettakkorumakan.',
    cardBannerLine: 'SREE VETTAKKORUMAKAN SARANAM  ·  BALUSSERY KOTTA',
    cardFooterLine: 'Balussery Kotta · Kalamezhuthu Pattu · Panthirayiram',
    primaryPortalUrl: 'http://balusserykotta.com/',
    primaryPortalLabel: 'balusserykotta.com',
    officialGuidanceTitle: 'Balussery Kotta Offerings & Official Desk',
    officialGuidanceBody:
      'Confirm Panthirayiram (breaking of 12,000 coconuts), Vettakkorumakan Pattu dates, and Kalamezhuthu schedules directly with the Balussery Kotta temple office in Kozhikode.',
    guideKicker: 'Tradition & Offerings',
    guideTitle: 'Sacred Rites of Sree Vettakkorumakan',
    guideDescription: 'Explore the mythic origin, martial grace, and community rituals honored across Kerala.',
    guideGroups: ['All', 'Mythic Heritage', 'Sacred Rituals'],
    guideItems: [
      {
        number: 1,
        name: 'Kirata Origin',
        group: 'Mythic Heritage',
        subtitle: 'Child of Shiva & Parvati',
        meaning:
          'Born when Mahadeva and Devi assumed hunter forms to test and bless Arjuna, embodying courage, vigilance, and protection of dharma.',
      },
      {
        number: 2,
        name: 'Balussery Kotta',
        group: 'Mythic Heritage',
        subtitle: 'Kozhikode (673612)',
        meaning:
          'Historic principal seat of Sree Vettakkorumakan, deeply linked to the Kurumbranad royal heritage and North Kerala temple arts.',
      },
      {
        number: 3,
        name: 'Thenga Eru (Panthirayiram)',
        group: 'Sacred Rituals',
        subtitle: 'Breaking of Coconuts',
        meaning:
          'Devotees break consecrated coconuts in rhythmic cadence—sometimes reaching 12,000 (Panthirayiram)—as an offering of humility and obstacle removal.',
      },
      {
        number: 4,
        name: 'Vettakkorumakan Pattu',
        group: 'Sacred Rituals',
        subtitle: 'Kalamezhuthu & Ballad',
        meaning:
          'Natural-powder floor art drawn in five sacred colors accompanied by rhythmic idakka, ilathalam, and devotional ballads honoring the deity.',
      },
    ],
    governingBoardIds: ['mdb'],
    temples: [
      {
        id: 'balussery-kotta',
        name: 'Balussery Kotta Sree Vettakkorumakan Temple',
        role: 'Principal Seat · Sree Vettakkorumakan',
        locality: 'Panangad Post, Balussery (673612)',
        district: 'Kozhikode',
        board: 'Malabar Devaswom Board',
        phones: ['+91 496 2642454', '+91 9495642454'],
        email: 'balusserykotta@gmail.com',
        website: 'http://balusserykotta.com/',
      },
    ],
    sources: [
      {
        id: 'balussery-src',
        category: 'Official Temple Portal',
        title: 'Balussery Kotta Sree Vettakkorumakan Temple',
        url: 'http://balusserykotta.com/',
        description: 'Official timings, festival dates, vazhipadu bookings, and office contacts.',
      },
    ],
    books: [
      {
        id: 'temples-kerala-vetta',
        title: 'Temples of Kerala (and Kozhikode District Monograph)',
        author: 'S. Jayashanker',
        publisher: 'Directorate of Census Operations, Kerala / Govt. of India',
        language: 'English',
        year: '1997 / 1999+',
        isbn: '978-81-7276-563-7',
        summary: 'Surveys historic Malabar shrines including Balussery Kotta and Vettakkorumakan worship.',
      },
      {
        id: 'aithihyamala-vetta',
        title: 'Aithihyamala: The Garland of Legends',
        author: 'Kottarathil Sankunni (trans. Leela James)',
        publisher: 'Hachette India',
        language: 'English / Malayalam',
        year: '2015',
        isbn: '978-93-5009-968-1',
        summary: 'Preserves classical Kerala narratives surrounding royal guardian deities and Kalamezhuthu.',
      },
    ],
    hashtags: ['#Vettakkorumakan', '#BalusseryKotta', '#Kozhikode', '#Kalamezhuthu', '#KeralaTemples'],
    templates: [
      {
        id: 'vetta-guide',
        label: 'Balussery Kotta Guide',
        category: 'Local Guardian Deity',
        headline: {
          English: 'Balussery Kotta Sree Vettakkorumakan — Verified Official Contacts',
          Malayalam: 'ബാലുശ്ശേരി കോട്ട ശ്രീ വേട്ടക്കൊരുമകൻ ക്ഷേത്രം — ഔദ്യോഗിക വിവരങ്ങൾ',
        },
        body: {
          English:
            'Share verified office phones, email, and website for Balussery Kotta Sree Vettakkorumakan Temple—preserving Kerala’s royal hunter guardian heritage globally.',
          Malayalam:
            'ബാലുശ്ശേരി കോട്ട ശ്രീ വേട്ടക്കൊരുമകൻ ക്ഷേത്രത്തിന്റെ ഔദ്യോഗിക ഫോൺ നമ്പറുകളും വെബ്സൈറ്റും ഭക്തജനങ്ങളിലേക്ക് പങ്കുവെയ്ക്കൂ.',
        },
        defaultHashtags: ['#Vettakkorumakan', '#BalusseryKotta', '#Kozhikode', '#KeralaTemples'],
      },
    ],
    defaultDiscoveryQuery: 'Balussery Kotta Vettakkorumakan',
    relatedPages: [
      { slug: 'shiva', label: 'Lord Shiva', note: 'Father deity in Kirata tradition' },
      { slug: 'muthappan', label: 'Sree Muthappan', note: 'North Malabar living Theyyam' },
    ],
  },

  vishnumaya: {
    slug: 'vishnumaya',
    navLabel: 'Vishnumaya',
    wordmark: 'Sree Vishnumaya',
    pageTitle: 'Sree Vishnumaya (Kuttichathan) — Peringottukara & Verified Contacts',
    headerSummary: 'Peringottukara Devasthanam (Thrissur) · Malabar & Central Kerala',
    theme: {
      primary: '#581C3E',
      primaryHover: '#40122C',
      secondary: '#A16207',
      cardStart: '#260B1A',
      cardMid: '#581C3E',
      cardEnd: '#1B0712',
      glowRgb: '217, 119, 6',
    },
    invocations: {
      English: 'Sree Vishnumaya Swamine Namah · Peringottukara Devasthanam',
      Malayalam: 'ശ്രീ വിഷ്ണുമായ സ്വാമിനേ നമഃ · പെരിങ്ങോട്ടുകര ദേവസ്ഥാനം',
      Tamil: 'ஸ்ரீ விஷ்ணுமாயா சுவாமி துணை',
      Telugu: 'శ్రీ విష్ణుమాయా స్వామినే నమః',
      Kannada: 'ಶ್ರೀ ವಿಷ್ಣುಮಾಯಾ ಸ್ವಾಮಿನೇ ನಮಃ',
      Hindi: 'श्री विष्णुमाया स्वामिने नमः',
      Marathi: 'श्री विष्णुमाया स्वामिने नमः',
      Bengali: 'শ্রী বিষ্ণুমায়া স্বামিনে নমঃ',
      Gujarati: 'શ્રી વિષ્ણુમાયા સ્વામિને નમઃ',
      Odia: 'ଶ୍ରୀ ବିଷ୍ଣୁମାୟା ସ୍ୱାମିନେ ନମଃ',
      Punjabi: 'ਸ਼੍ਰੀ ਵਿਸ਼ਣੁਮਾਯਾ ਸਵਾਮਿਨੇ ਨਮਃ',
      Assamese: 'শ্ৰী বিষ্ণুমায়া স্বামিনে নমঃ',
    },
    heroEyebrow: 'Central Kerala Folk & Guardian Deity',
    heroTitle: 'Sree Vishnumaya (Kuttichathan): Heritage, Devasthanam & Official Contacts',
    heroDescription:
      'Celebrated across Thrissur and Malabar for swift protection, resilience, and compassion toward humble devotees. Verify timings and offerings exclusively through the official Peringottukara Devasthanam portal.',
    heroImage: theyyamTorchImg,
    heroImageAlt: 'Traditional Kerala laterite shrine illuminated by brass lamps and hand-woven torches before dusk prayers',
    heroImageCaption: 'Glowing oil lamps and traditional natural pigment offerings at a Kerala guardian shrine.',
    cardBannerLine: 'SREE VISHNUMAYA SWAMINE NAMAH  ·  THRISSUR',
    cardFooterLine: 'Peringottukara Devasthanam · Roopakkalam · Official Desk',
    primaryPortalUrl: 'https://devasthanam.com/',
    primaryPortalLabel: 'devasthanam.com',
    officialGuidanceTitle: 'Verify Official Devasthanam Contacts Only',
    officialGuidanceBody:
      'Always use Peringottukara Devasthanam’s verified phone (+91 487 2329000), WhatsApp desk, and official website (devasthanam.com) to avoid unverified third-party intermediaries online.',
    guideKicker: 'Tradition & Worship',
    guideTitle: 'Core Practices of Sree Vishnumaya',
    guideDescription: 'Learn about the protective lore and visual artistry surrounding Vishnumaya Swami in Thrissur.',
    guideGroups: ['All', 'Core Lore', 'Ritual Arts'],
    guideItems: [
      {
        number: 1,
        name: 'Protective Guardian',
        group: 'Core Lore',
        subtitle: 'Child of Shiva & Coolivaka',
        meaning:
          'Honored in regional oral heritage as a compassionate, playful protector who lifts burdens from sincere devotees regardless of background.',
      },
      {
        number: 2,
        name: 'Roopakkalam Festival',
        group: 'Ritual Arts',
        subtitle: 'Natural Pigment Art',
        meaning:
          'Elaborate sacred floor art crafted from turmeric, rice flour, charcoal, and green leaf powders celebrating the annual Devasthanam festival.',
      },
      {
        number: 3,
        name: 'Kuttichathan Theyyam',
        group: 'Ritual Arts',
        subtitle: 'North Malabar Link',
        meaning:
          'Across Kannur and Kasaragod, Kuttichathan is also performed in vibrant Theyyam form blending humor, blessing, and household protection.',
      },
      {
        number: 4,
        name: 'Official Direct Booking',
        group: 'Core Lore',
        subtitle: 'Pilgrim Safety',
        meaning:
          'Devotees worldwide should communicate solely with verified temple desks and steer clear of unofficial online advertisements.',
      },
    ],
    governingBoardIds: ['cdb'],
    temples: [
      {
        id: 'peringottukara',
        name: 'Peringottukara Devasthanam Sree Vishnumaya Swami Temple',
        role: 'Sree Vishnumaya Swami (Kuttichathan)',
        locality: 'Kizhakkummuri P.O., Peringottukara (680571)',
        district: 'Thrissur',
        board: 'Independent / Trust',
        phones: ['+91 487 2329000', '+91 8157888444'],
        email: 'devasthanam44@gmail.com',
        website: 'https://devasthanam.com/',
        note: 'WhatsApp support: +91 8157888444.',
      },
    ],
    sources: [
      {
        id: 'peringottukara-src',
        category: 'Official Temple Portal',
        title: 'Peringottukara Devasthanam Official Website',
        url: 'https://devasthanam.com/',
        description: 'Official contact desk, festival schedule, and verified WhatsApp helpline.',
      },
    ],
    books: [
      {
        id: 'temples-kerala-vm',
        title: 'Temples of Kerala (and Thrissur District Monograph)',
        author: 'S. Jayashanker',
        publisher: 'Directorate of Census Operations, Kerala / Govt. of India',
        language: 'English',
        year: '1997 / 1999+',
        isbn: '978-81-7276-563-7',
        summary: 'Documents Thrissur’s diverse temple lineages, regional shrines, and living traditions.',
      },
    ],
    hashtags: ['#Vishnumaya', '#Kuttichathan', '#Peringottukara', '#Thrissur', '#KeralaTemples'],
    templates: [
      {
        id: 'vm-official',
        label: 'Verified Official Desk',
        category: 'Pilgrim Safety',
        headline: {
          English: 'Peringottukara Devasthanam Sree Vishnumaya — Verified Contacts',
          Malayalam: 'പെരിങ്ങോട്ടുകര ദേവസ്ഥാനം ശ്രീ വിഷ്ണുമായ — ഔദ്യോഗിക വിവരങ്ങൾ',
        },
        body: {
          English:
            'Always connect only with the official Peringottukara Devasthanam website (devasthanam.com) and phone desk (+91 487 2329000). Share with fellow devotees.',
          Malayalam:
            'പെരിങ്ങോട്ടുകര ദേവസ്ഥാനത്തിന്റെ ഔദ്യോഗിക വെബ്സൈറ്റും (devasthanam.com) ഫോൺ നമ്പറും (+91 487 2329000) മാത്രം ആശ്രയിക്കുക.',
        },
        defaultHashtags: ['#Vishnumaya', '#Peringottukara', '#Thrissur', '#KeralaTemples'],
      },
    ],
    defaultDiscoveryQuery: 'Peringottukara Vishnumaya Devasthanam',
    relatedPages: [
      { slug: 'gulikan', label: 'Gulikan (Karanavan)', note: 'North Malabar guardian Theyyam' },
      { slug: 'muthappan', label: 'Sree Muthappan', note: 'North Malabar living Theyyam' },
    ],
  },

  'oachira-parabrahma': {
    slug: 'oachira-parabrahma',
    navLabel: 'Oachira Parabrahma',
    wordmark: 'Oachira Parabrahma',
    pageTitle: 'Oachira Parabrahma Temple — Open-Air Universal Shrine & Guide',
    headerSummary: 'Oachira (Kollam / Alappuzha Border) · Non-Iconic Sacred Ground',
    theme: {
      primary: '#78350F',
      primaryHover: '#5A270B',
      secondary: '#44403C',
      cardStart: '#291205',
      cardMid: '#78350F',
      cardEnd: '#1A0B03',
      glowRgb: '245, 158, 11',
    },
    invocations: {
      English: 'Om Parabrahmane Namah · Oachira Padanilam',
      Malayalam: 'ഓം പരബ്രഹ്മണേ നമഃ · ഓച്ചിറ പടനിലം',
      Tamil: 'ஓம் பரப்பிரம்மனே நமஹ · ஓச்சிறை',
      Telugu: 'ఓం పరబ్రహ్మణే నమః',
      Kannada: 'ಓಂ ಪರಬ್ರಹ್ಮಣೇ ನಮಃ',
      Hindi: 'ॐ परब्रह्मणे नमः',
      Marathi: 'ॐ परब्रह्मणे नमः',
      Bengali: 'ওঁ পরব্রহ্মণে নমঃ',
      Gujarati: 'ૐ પરબ્રહ્મણે નમઃ',
      Odia: 'ଓଁ ପରବ୍ରହ୍ମଣେ ନମଃ',
      Punjabi: 'ਓਂ ਪਰਬ੍ਰਹਮਣੇ ਨਮਃ',
      Assamese: 'ওঁ পৰব্ৰহ্মণে নমঃ',
    },
    heroEyebrow: 'Unique Open-Air Temple of South Kerala',
    heroTitle: 'Oachira Parabrahma: Formless Divinity, Open Sky & Sacred Earth',
    heroDescription:
      'One of India’s rarest sanctuaries—no stone idol, no walled sanctum roof. Devotees bow beneath ancient banyan trees across the vast open Padanilam field, contemplating the boundless Parabrahma present in every living soul.',
    heroImage: gramaKavuImg,
    heroImageAlt: 'Open sunlit Kerala banyan grove shrine representing Oachira Parabrahma sacred earth worship',
    heroImageCaption: 'Beneath ancient banyan canopies, Oachira celebrates the formless cosmic presence without walls or idols.',
    cardBannerLine: 'OM PARABRAHMANE NAMAH  ·  OACHIRA KERALA',
    cardFooterLine: 'No Idol · No Roof · Oachirakali · Vrishchika Vilakku',
    primaryPortalUrl: 'https://www.keralatourism.org',
    primaryPortalLabel: 'keralatourism.org',
    officialGuidanceTitle: 'Visitor Enquiries & Open-Air Tradition',
    officialGuidanceBody:
      'Oachira welcomes people of every faith year-round. General tourist enquiries can be verified through the Kerala Tourism toll-free helpline (1800-425-4747) or the Oachira Grama Panchayat desk (0476-2690232).',
    guideKicker: 'Philosophy & Festivals',
    guideTitle: 'Why Oachira Stands Unique in Global Heritage',
    guideDescription: 'Explore South Kerala’s timeless celebration of Advaita unity, open hospitality, and martial tradition.',
    guideGroups: ['All', 'Sacred Philosophy', 'Annual Gatherings'],
    guideItems: [
      {
        number: 1,
        name: 'Nirguna Parabrahma',
        group: 'Sacred Philosophy',
        subtitle: 'Formless Ultimate Reality',
        meaning:
          'Unlike conventional temples with enclosed garbhagrihas, Oachira honors the indivisible divine essence pervading sky, earth, and humanity.',
      },
      {
        number: 2,
        name: 'Sacred Earth (Kalam)',
        group: 'Sacred Philosophy',
        subtitle: 'Banyan Canopy Worship',
        meaning:
          'Devotees sit simply beneath ancient banyan trees and receive sacred soil/ash (kalabham / padanilam sand) as prasadam.',
      },
      {
        number: 3,
        name: 'Oachirakali',
        group: 'Annual Gatherings',
        subtitle: 'Mithunam Month (June)',
        meaning:
          'Vibrant historic mock-battle performed in knee-deep monsoon water by martial artists honoring harmony and regional history.',
      },
      {
        number: 4,
        name: 'Panthrandu Vilakku',
        group: 'Annual Gatherings',
        subtitle: 'Vrischikam (Nov–Dec)',
        meaning:
          'Twelve-day winter pilgrimage when thousands of families camp simply in thatched huts (kudils) in humble equality and shared devotion.',
      },
    ],
    governingBoardIds: ['tdb'],
    temples: [
      {
        id: 'oachira',
        name: 'Oachira Parabrahma Temple',
        role: 'Formless Parabrahma (Open-Air Shrine)',
        locality: 'Oachira, Kollam–Alappuzha border',
        district: 'Kollam',
        board: 'Independent / Trust',
        phones: ['0476-2690232', '+91 471 2321132'],
        website: 'https://www.keralatourism.org',
        note: 'Oachira Grama Panchayat: 0476-2690232 · Kerala Tourism helpline: 1800-425-4747.',
      },
    ],
    sources: [
      {
        id: 'oachira-kt',
        category: 'Government Reference',
        title: 'Kerala Tourism — Oachira Heritage',
        url: 'https://www.keralatourism.org',
        description: 'State heritage directory confirming Oachirakali, Panthrandu Vilakku, and tourist helplines.',
      },
    ],
    books: [
      {
        id: 'temples-kerala-oa',
        title: 'Temples of Kerala (and Kollam District Monograph)',
        author: 'S. Jayashanker',
        publisher: 'Directorate of Census Operations, Kerala / Govt. of India',
        language: 'English',
        year: '1997 / 1999+',
        isbn: '978-81-7276-563-7',
        summary: 'Documents Oachira’s rare non-iconic Padanilam shrine layout and festivals.',
      },
    ],
    hashtags: ['#Oachira', '#Parabrahma', '#Oachirakali', '#Kollam', '#KeralaHeritage', '#Advaita'],
    templates: [
      {
        id: 'oachira-global',
        label: 'Global Introduction',
        category: 'Unique Heritage',
        headline: {
          English: 'Oachira Parabrahma — Kerala’s Rare Temple With No Roof or Idol',
          Malayalam: 'ഓച്ചിറ പരബ്രഹ്മ ക്ഷേത്രം — വിഗ്രഹവും ശ്രീകോവിലും ഇല്ലാത്ത മഹാപുണ്യസ്ഥലം',
        },
        body: {
          English:
            'Share Oachira’s message of universal oneness, open banyan-tree worship, Oachirakali, and Panthrandu Vilakku with seekers worldwide.',
          Malayalam:
            'ലോകത്തിന് ഏകത്വത്തിന്റെയും സമഭാവനയുടെയും സന്ദേശം നൽകുന്ന ഓച്ചിറ പരബ്രഹ്മ സങ്കേതത്തിന്റെ വിവരങ്ങൾ പങ്കുവെയ്ക്കൂ.',
        },
        defaultHashtags: ['#Oachira', '#Parabrahma', '#KeralaHeritage', '#Advaita'],
      },
    ],
    defaultDiscoveryQuery: 'Oachira Parabrahma Oachirakali',
    relatedPages: [
      { slug: 'pottan', label: 'Pottan Theyyam', note: 'Advaita equality dialogue in North Malabar' },
      { slug: 'ayyappa', label: 'Swamy Ayyappa', note: 'Tat Tvam Asi equality pilgrimage' },
    ],
  },

  chakkulathukavu: {
    slug: 'chakkulathukavu',
    navLabel: 'Chakkulathukavu',
    wordmark: 'Chakkulathukavu',
    pageTitle: 'Chakkulathukavu Sree Bhagavathy — Alappuzha Pongala & Sacred Guide',
    headerSummary: 'Neerettupuram (Alappuzha) · Pamba–Manimala Riverbank Shakti Seat',
    theme: {
      primary: '#9F1239',
      primaryHover: '#7A0D2B',
      secondary: '#A16207',
      cardStart: '#2C0713',
      cardMid: '#9F1239',
      cardEnd: '#1D040C',
      glowRgb: '245, 158, 11',
    },
    invocations: {
      English: 'Amme Chakkulathamma Saranam · Neerettupuram, Alappuzha',
      Malayalam: 'അമ്മേ ചക്കുളത്തമ്മ ശരണം · നീരേറ്റുപുറം, ആലപ്പുഴ',
      Tamil: 'அம்மே சக்குளத்தம்மா சரணம்',
      Telugu: 'అమ్మే చక్కుళత్తమ్మ శరణం',
      Kannada: 'ಅಮ್ಮೇ ಚಕ್ಕುಳತ್ತಮ್ಮ ಶರಣಂ',
      Hindi: 'अम्मे चक्कुलत्तम्मा शरणम्',
      Marathi: 'अम्मे चक्कुलत्तम्मा शरणम्',
      Bengali: 'আম্মে চক্কুলত্তম্মা শরণম্',
      Gujarati: 'અમ્મે ચક્કુલત્તમ્મા શરણમ્',
      Odia: 'ଅମ୍ମେ ଚକ୍କୁଲତ୍ତମ୍ମା ଶରଣମ୍',
      Punjabi: 'ਅੰਮੇ ਚੱਕੁਲੱਤੰਮਾ ਸ਼ਰਣਮ੍',
      Assamese: 'আম্মে চক্কুলত্তম্মা শৰণম্',
    },
    heroEyebrow: 'Central Travancore Riverbank Devi Shrine',
    heroTitle: 'Chakkulathukavu Sree Bhagavathy: Riverbank Pongala, Nari Pooja & Grace',
    heroDescription:
      'Nestled peacefully between the sacred Pamba and Manimala rivers in Neerettupuram, Alappuzha, Chakkulathukavu Bhagavathy is revered by millions across Kerala for her annual Vrischikam Pongala and the rare Nari Pooja honoring womanhood.',
    heroImage: deviImg,
    heroImageAlt: 'Traditional Kerala Devi temple sanctum lit with oil lamps, crimson drapes, and hibiscus garlands',
    heroImageCaption: 'Traditional brass lamps, hibiscus garlands, and kumkum offerings honoring Chakkulathamma along the Pamba riverbank.',
    cardBannerLine: 'AMME CHAKKULATHAMMA SARANAM  ·  ALAPPUZHA',
    cardFooterLine: 'Neerettupuram · Vrischikam Pongala · Nari Pooja',
    primaryPortalUrl: 'https://chakkulathukavutemple.org/',
    primaryPortalLabel: 'chakkulathukavutemple.org',
    officialGuidanceTitle: 'Chakkulathukavu Festival Dates & Offerings',
    officialGuidanceBody:
      'Confirm annual Vrischikam Thrikkarthika Pongala dates, Nari Pooja registration, and daily darshan timings directly with the Chakkulathukavu Sree Bhagavathy Temple Trust in Neerettupuram.',
    guideKicker: 'Central Travancore Shakti Heritage',
    guideTitle: 'Sacred Traditions of Chakkulathukavu',
    guideDescription: 'Explore the riverbank heritage, Pongala gathering, and living devotional rites of Chakkulathamma.',
    guideGroups: ['All', 'Sacred Festivals', 'Daily Worship'],
    guideItems: [
      {
        number: 1,
        name: 'Chakkulathukavu Pongala',
        group: 'Sacred Festivals',
        subtitle: 'Vrischikam Thrikkarthika',
        meaning:
          'Massive annual open-air Pongala festival spanning miles along the Pamba and Manimala riverbanks in central Travancore.',
      },
      {
        number: 2,
        name: 'Nari Pooja',
        group: 'Sacred Festivals',
        subtitle: 'Honoring Womanhood',
        meaning:
          'Unique annual Dhanu-month ceremony where women are seated on ceremonial pedestals and honored as living expressions of the Divine Mother.',
      },
      {
        number: 3,
        name: 'Pamba & Manimala Confluence',
        group: 'Daily Worship',
        subtitle: 'Neerettupuram Sanctuary',
        meaning:
          'Devotees arrive by boat and road to this tranquil water-surrounded shrine between two sacred Travancore rivers.',
      },
      {
        number: 4,
        name: 'Kalam & Kuruthi Offerings',
        group: 'Daily Worship',
        subtitle: 'Traditional Vazhipadu',
        meaning:
          'Devotees seek strength, family harmony, and liberation from obstacles through traditional lamp offerings and daily prayers.',
      },
    ],
    governingBoardIds: ['tdb'],
    temples: [
      {
        id: 'chakkulathukavu',
        name: 'Chakkulathukavu Sree Bhagavathy Temple',
        role: 'Devi Durga / Bhagavathy',
        locality: 'Neerettupuram',
        district: 'Alappuzha',
        board: 'Independent / Trust',
        phones: ['+91 91883 11000'],
        website: 'https://chakkulathukavutemple.org/',
      },
    ],
    sources: [
      {
        id: 'chakkulathukavu-src',
        category: 'Official Temple Portal',
        title: 'Chakkulathukavu Sree Bhagavathy Temple',
        url: 'https://chakkulathukavutemple.org/',
        description: 'Official Pongala updates, Nari Pooja dates, and darshan information.',
      },
    ],
    books: [
      {
        id: 'temples-kerala-chakk',
        title: 'Temples of Kerala (Alappuzha District Monograph)',
        author: 'S. Jayashanker',
        publisher: 'Directorate of Census Operations, Kerala / Govt. of India',
        language: 'English',
        year: '1997 / 1999+',
        isbn: '978-81-7276-563-7',
        summary: 'Documents historical Shakta shrines and riverbank traditions in Alappuzha district.',
      },
    ],
    hashtags: ['#Chakkulathukavu', '#Chakkulathamma', '#Alappuzha', '#Pongala', '#NariPooja', '#KeralaTemples'],
    templates: [
      {
        id: 'chakk-guide',
        label: 'Chakkulathukavu Guide',
        category: 'Riverbank Shakti Heritage',
        headline: {
          English: 'Chakkulathukavu Sree Bhagavathy — Pongala, Nari Pooja & Official Contacts',
          Malayalam: 'ചക്കുളത്തുകാവ് ശ്രീ ഭഗവതി ക്ഷേത്രം — പൊങ്കാലയും ഔദ്യോഗിക വിവരങ്ങളും',
        },
        body: {
          English:
            'Official phone number, Pongala festival details, and Nari Pooja heritage of Chakkulathukavu Sree Bhagavathy Temple, Neerettupuram, Alappuzha.',
          Malayalam:
            'നീരേറ്റുപുറം ചക്കുളത്തുകാവ് ഭഗവതി ക്ഷേത്രത്തിന്റെ പൊങ്കാല, നാരിപൂജ, ഔദ്യോഗിക ബന്ധപ്പെടൽ വിവരങ്ങൾ.',
        },
        defaultHashtags: ['#Chakkulathukavu', '#Alappuzha', '#Pongala', '#KeralaTemples'],
      },
    ],
    defaultDiscoveryQuery: 'Chakkulathukavu Pongala Bhagavathy',
    relatedPages: [
      { slug: 'valayanad', label: 'Sree Valayanad Devi', note: 'Kozhikode Zamorin patron shrine' },
      { slug: 'devi', label: 'Devi & Bhagavathi', note: 'Chottanikkara, Attukal & Kodungallur' },
      { slug: 'muchilot', label: 'Muchilot Bhagavathi', note: '58 North Malabar ancestral kavus' },
    ],
  },

  valayanad: {
    slug: 'valayanad',
    navLabel: 'Valayanad Devi',
    wordmark: 'Valayanad Devi',
    pageTitle: 'Sree Valayanad Devi Temple — Kozhikode Zamorin Heritage & Guide',
    headerSummary: 'Govindapuram (Kozhikode) · Zamorin Patron Shrine & Sree Chakram',
    theme: {
      primary: '#7F1D1D',
      primaryHover: '#5D1515',
      secondary: '#A16207',
      cardStart: '#260808',
      cardMid: '#7F1D1D',
      cardEnd: '#190505',
      glowRgb: '217, 119, 6',
    },
    invocations: {
      English: 'Amme Valayanadamma Saranam · Kozhikode',
      Malayalam: 'അമ്മേ വളയനാടമ്മ ശരണം · കോഴിക്കോട്',
      Tamil: 'அம்மே வளயநாடம்மா சரணம்',
      Telugu: 'అమ్మే వలయనాడమ్మ శరణం',
      Kannada: 'ಅಮ್ಮೇ ವಳಯನಾಡಮ್ಮ ಶರಣಂ',
      Hindi: 'अम्मे वलयनाडम्मा शरणम्',
      Marathi: 'अम्मे वलयनाडम्मा शरणम्',
      Bengali: 'আম্মে বলয়নাডম্মা শরণম্',
      Gujarati: 'અમ્મે વલયનાડમ્મા શરણમ્',
      Odia: 'ଅମ୍ମେ ବଳୟନାଡମ୍ମା ଶରଣମ୍',
      Punjabi: 'ਅੰਮੇ ਵਲਯਨਾਡੰਮਾ ਸ਼ਰਣਮ੍',
      Assamese: 'আম্মে বলয়নাডম্মা শৰণম্',
    },
    heroEyebrow: 'Historic Zamorin Patron Seat of Calicut',
    heroTitle: 'Sree Valayanad Devi: Kozhikode’s Ancient Shakti Seat & Sree Chakram',
    heroDescription:
      'Consecrated by the Zamorins of Calicut in the 14th century, Sree Valayanad Devi Temple at Govindapuram stands as one of Malabar’s most venerated Bhadrakali shrines, renowned for its Sree Chakram worship and Makaram Utsavam.',
    heroImage: deviImg,
    heroImageAlt: 'Traditional Kerala Devi temple sanctum lit with oil lamps, crimson drapes, and hibiscus garlands',
    heroImageCaption: 'Ghee lamps and crimson garlands honoring Goddess Bhadrakali at Kozhikode’s historic Valayanad seat.',
    cardBannerLine: 'AMME VALAYANADAMMA SARANAM  ·  KOZHIKODE',
    cardFooterLine: 'Govindapuram · Zamorin Patron Seat · Sree Chakram',
    primaryPortalUrl: 'https://valayanaddevi.in/',
    primaryPortalLabel: 'valayanaddevi.in',
    officialGuidanceTitle: 'Valayanad Devi Office & Utsavam Desk',
    officialGuidanceBody:
      'Confirm daily darshan hours, Guruthi and Sree Chakram vazhipadu bookings, and the seven-day Makaram Utsavam schedule directly with Sree Valayanad Devi Temple under the Malabar Devaswom Board.',
    guideKicker: 'Malabar Royal Shakti Heritage',
    guideTitle: 'Sacred Traditions of Sree Valayanad Devi',
    guideDescription: 'Discover the history, Sree Chakram consecration, and annual Kozhikode temple festival.',
    guideGroups: ['All', 'Royal Heritage', 'Sacred Rituals'],
    guideItems: [
      {
        number: 1,
        name: 'Valayanad Sree Chakram',
        group: 'Royal Heritage',
        subtitle: 'Kozhikode Consecration',
        meaning:
          'Unlike conventional idol installations, Goddess Bhadrakali is worshipped here through a sacred Sree Chakram installed by the legendary mystic Sivayogi.',
      },
      {
        number: 2,
        name: 'Zamorin Patronage',
        group: 'Royal Heritage',
        subtitle: 'Calicut Historic Seat',
        meaning:
          'Serving as the tutelary deity (Kula Daivam) of the Samoothiri (Zamorin) royal house of Kozhikode for over six centuries.',
      },
      {
        number: 3,
        name: 'Makaram Utsavam',
        group: 'Sacred Rituals',
        subtitle: 'Seven-Day Calicut Festival',
        meaning:
          'Annual seven-day temple festival featuring traditional percussion, ceremonial lamps, and processions across Kozhikode.',
      },
      {
        number: 4,
        name: 'Shakteya & Bhadrakali Worship',
        group: 'Sacred Rituals',
        subtitle: 'Daily Archana & Guruthi',
        meaning:
          'Traditional Malabar Shakta rituals performed with deep reverence by devotees seeking protection, wisdom, and grace.',
      },
    ],
    governingBoardIds: ['mdb'],
    temples: [
      {
        id: 'valayanad',
        name: 'Sree Valayanad Devi Temple',
        role: 'Devi Bhadrakali (Zamorin Patron Seat)',
        locality: 'Valayanad, Govindapuram',
        district: 'Kozhikode',
        board: 'Malabar Devaswom Board',
        phones: ['0495 2741083', '+91 82815 99983'],
        website: 'https://valayanaddevi.in/',
      },
    ],
    sources: [
      {
        id: 'valayanad-src',
        category: 'Official Temple Portal',
        title: 'Sree Valayanad Devi Temple',
        url: 'https://valayanaddevi.in/',
        description: 'Official timings, vazhipadu details, and festival notices in Kozhikode.',
      },
    ],
    books: [
      {
        id: 'temples-kerala-valayanad',
        title: 'Temples of Kerala (Kozhikode District Monograph)',
        author: 'S. Jayashanker',
        publisher: 'Directorate of Census Operations, Kerala / Govt. of India',
        language: 'English',
        year: '1997 / 1999+',
        isbn: '978-81-7276-563-7',
        summary: 'Documents historical Shakta shrines and royal patronage temples in Kozhikode district.',
      },
    ],
    hashtags: ['#ValayanadDevi', '#Kozhikode', '#Zamorin', '#SreeChakram', '#MalabarTemples', '#KeralaTemples'],
    templates: [
      {
        id: 'valayanad-guide',
        label: 'Valayanad Devi Guide',
        category: 'Malabar Royal Shakti Heritage',
        headline: {
          English: 'Sree Valayanad Devi Temple — Kozhikode Heritage & Official Contacts',
          Malayalam: 'ശ്രീ വളയനാട് ദേവീ ക്ഷേത്രം — കോഴിക്കോട് ഔദ്യോഗിക വിവരങ്ങൾ',
        },
        body: {
          English:
            'Official phone numbers, Sree Chakram heritage, and Makaram Utsavam details of Sree Valayanad Devi Temple, Govindapuram, Kozhikode.',
          Malayalam:
            'കോഴിക്കോട് ഗോവിന്ദപുരം ശ്രീ വളയനാട് ദേവീ ക്ഷേത്രത്തിന്റെ ചരിത്രവും ഔദ്യോഗിക ബന്ധപ്പെടൽ വിവരങ്ങളും.',
        },
        defaultHashtags: ['#ValayanadDevi', '#Kozhikode', '#KeralaTemples'],
      },
    ],
    defaultDiscoveryQuery: 'Valayanad Devi Temple Kozhikode',
    relatedPages: [
      { slug: 'chakkulathukavu', label: 'Chakkulathukavu', note: 'Alappuzha riverbank Pongala seat' },
      { slug: 'devi', label: 'Devi & Bhagavathi', note: 'Chottanikkara, Attukal & Kodungallur' },
      { slug: 'vettakkorumakan', label: 'Vettakkorumakan', note: 'Balussery Kotta in Kozhikode' },
    ],
  },

  vishnumoorthi: {
    slug: 'vishnumoorthi',
    navLabel: 'Vishnumoorthi',
    wordmark: 'Sree Vishnumoorthi',
    pageTitle: 'Sree Vishnumoorthi (Ottakolam) — North Malabar Theyyam Guide',
    headerSummary: 'Kasaragod & Kannur · Narasimha Incarnation & Fire-Walking Theyyam',
    theme: {
      primary: '#991B1B',
      primaryHover: '#741414',
      secondary: '#44403C',
      cardStart: '#2A0909',
      cardMid: '#991B1B',
      cardEnd: '#1C0606',
      glowRgb: '245, 158, 11',
    },
    invocations: {
      English: 'Sree Vishnumoorthi Saranam · Ottakolam Theyyam',
      Malayalam: 'ശ്രീ വിഷ്ണുമൂർത്തി ശരണം · ഒറ്റക്കോലം തെയ്യം',
      Tamil: 'ஸ்ரீ விஷ்ணுமூர்த்தி சரணம்',
      Telugu: 'శ్రీ విష్ణుమూర్తి శరణం',
      Kannada: 'ಶ್ರೀ ವಿಷ್ಣುಮೂರ್ತಿ ಶರಣಂ',
      Hindi: 'श्री विष्णुमूर्ति शरणम्',
      Marathi: 'श्री विष्णुमूर्ति शरणम्',
      Bengali: 'শ্রী বিষ্ণুমূর্তি শরণম্',
      Gujarati: 'શ્રી વિષ્ણુમૂર્તિ શરણમ્',
      Odia: 'ଶ୍ରୀ ବିଷ୍ଣୁମୂର୍ତ୍ତି ଶରଣମ୍',
      Punjabi: 'ਸ਼੍ਰੀ ਵਿਸ਼ਣੁਮੂਰਤੀ ਸ਼ਰਣਮ੍',
      Assamese: 'শ্ৰী বিষ্ণুমূৰ্তি শৰণম্',
    },
    heroEyebrow: 'Kasaragod & Kannur Sacred Fire Theyyam',
    heroTitle: 'Sree Vishnumoorthi (Ottakolam): Courage, Justice & Flame',
    heroDescription:
      'One of North Malabar’s most awe-inspiring Vaishnava Theyyams—honoring Palanthayi Kannan’s devotion and Lord Narasimha’s righteous intervention. Performed across village kavus and ancestral tharavadus in Kasaragod and Kannur.',
    heroImage: theyyamTorchImg,
    heroImageAlt: 'Sacred North Malabar Theyyam courtyard lined with glowing palm torches and red laterite walls at dusk',
    heroImageCaption: 'Hand-woven palm torches (chootu) and laterite courtyards prepare the sacred ground for Malabar Theyyam.',
    cardBannerLine: 'SREE VISHNUMOORTHI SARANAM  ·  OTTAKOLAM',
    cardFooterLine: 'Kasaragod & Kannur · Palanthayi Kannan · Fire-Walking',
    primaryPortalUrl: 'https://malabardevaswom.co.in',
    primaryPortalLabel: 'malabardevaswom.co.in',
    officialGuidanceTitle: 'Verify Kaliyattam & Ottakolam Schedules Locally',
    officialGuidanceBody:
      'Ottakolam festivals are hosted seasonally (Thulam–Edavam) by local tharavadus and village kavu committees across Kasaragod and Kannur. Always confirm dates directly with the host kavu committee or check Malabar Devaswom Board updates.',
    guideKicker: 'Thottam & Ritual Lore',
    guideTitle: 'Core Elements of Sree Vishnumoorthi Worship',
    guideDescription: 'Explore the moving story of devotion, justice, and fearless grace at the heart of Ottakolam.',
    guideGroups: ['All', 'Sacred Legend', 'Ritual Elements'],
    guideItems: [
      {
        number: 1,
        name: 'Palanthayi Kannan',
        group: 'Sacred Legend',
        subtitle: 'Story of Devotion & Justice',
        meaning:
          'When a humble devotee of Vishnu faced injustice and exile, Lord Narasimha answered his prayer—elevating Palanthayi Kannan into the revered guardian Vishnumoorthi.',
      },
      {
        number: 2,
        name: 'Ottakolam Fire (Theechamundi)',
        group: 'Ritual Elements',
        subtitle: 'Sacred Ember Mound',
        meaning:
          'Following dawn rituals beside a blazing mound of jackwood embers, the deity walks across the fire blessing families with fearlessness.',
      },
      {
        number: 3,
        name: 'Natural Pigments & Mudi',
        group: 'Ritual Elements',
        subtitle: 'Living Sacred Craft',
        meaning:
          'Hand-ground turmeric, rice paste, red ochre, and bamboo crowns crafted overnight by hereditary artist communities.',
      },
      {
        number: 4,
        name: 'Kavu Respect Etiquette',
        group: 'Ritual Elements',
        subtitle: 'Global Visitor Guide',
        meaning:
          'Maintain quiet reverence, dress modestly, keep distance from embers, and ask host committee permission before photography.',
      },
    ],
    governingBoardIds: ['mdb'],
    temples: [
      {
        id: 'mdb-vishnumoorthi',
        name: 'Malabar Devaswom Board (Regional Kavu Registry)',
        role: 'Regional Oversight · Kasaragod & Kannur Kavus',
        locality: 'Housefed Complex, Eranhipalam (673006)',
        district: 'Kozhikode',
        board: 'Malabar Devaswom Board',
        phones: ['+91 495 2367735'],
        email: 'malabardevaswom@gmail.com',
        website: 'https://malabardevaswom.co.in',
        note: 'Ottakolam & Vishnumoorthi are hosted across hundreds of village kavus in Kasaragod and Kannur—confirm local dates with host committees.',
      },
    ],
    sources: [
      {
        id: 'mdb-vm-src',
        category: 'Statutory Devaswom Board',
        title: 'Malabar Devaswom Board Official Portal',
        url: 'https://malabardevaswom.co.in',
        description: 'Regional administration portal for Malabar temples and seasonal festivals.',
      },
    ],
    books: [
      {
        id: 'theyyam-kurup',
        title: 'The Cult of Teyyam and Hero Worship in Kerala',
        author: 'Dr. K. K. N. Kurup',
        publisher: 'Indian Publications / Calicut University Studies',
        language: 'English',
        summary: 'Classic scholarly monograph documenting Vishnumoorthi, Ottakolam, and North Malabar hero-deity traditions.',
      },
      {
        id: 'temples-kerala-vmo',
        title: 'Temples of Kerala (Kasaragod & Kannur Monographs)',
        author: 'S. Jayashanker',
        publisher: 'Directorate of Census Operations, Kerala / Govt. of India',
        language: 'English',
        year: '1997 / 1999+',
        isbn: '978-81-7276-563-7',
        summary: 'Surveys ancestral kavus and regional temple heritage across northern Kerala.',
      },
    ],
    hashtags: ['#Vishnumoorthi', '#Ottakolam', '#Theyyam', '#Kasaragod', '#Kannur', '#MalabarHeritage'],
    templates: [
      {
        id: 'vmoorthi-global',
        label: 'Share Theyyam Heritage',
        category: 'Global Cultural Awareness',
        headline: {
          English: 'Sree Vishnumoorthi (Ottakolam) — Living Fire Theyyam of Kerala',
          Malayalam: 'ശ്രീ വിഷ്ണുമൂർത്തി (ഒറ്റക്കോലം) — വടക്കൻ മലബാറിന്റെ പുണ്യതെയ്യം',
        },
        body: {
          English:
            'Introduce the world to Sree Vishnumoorthi’s sacred story of Palanthayi Kannan, justice, and ancestral Theyyam artistry across Kasaragod and Kannur.',
          Malayalam:
            'പാലന്തായി കണ്ണന്റെ ഭക്തിയുടെയും നീതിയുടെയും പ്രതീകമായ ശ്രീ വിഷ്ണുമൂർത്തി തെയ്യത്തെ ലോകത്തിനു പരിചയപ്പെടുത്തൂ.',
        },
        defaultHashtags: ['#Vishnumoorthi', '#Ottakolam', '#Theyyam', '#Kasaragod'],
      },
    ],
    defaultDiscoveryQuery: 'Vishnumoorthi Ottakolam Theyyam',
    relatedPages: [
      { slug: 'pottan', label: 'Pottan Theyyam', note: 'Social justice dialogue Theyyam' },
      { slug: 'gulikan', label: 'Gulikan (Karanavan)', note: 'Village guardian Theyyam' },
      { slug: 'muchilot', label: 'Muchilot Bhagavathi', note: '58 documented North Malabar kavus' },
    ],
  },

  pottan: {
    slug: 'pottan',
    navLabel: 'Pottan Theyyam',
    wordmark: 'Pottan Theyyam',
    pageTitle: 'Pottan Theyyam — Social Equality & Advaita Folk Heritage of Kerala',
    headerSummary: 'North Malabar · Social Justice, Advaita & Ember Vigil',
    theme: {
      primary: '#B45309',
      primaryHover: '#8A3E06',
      secondary: '#7C2D12',
      cardStart: '#2E1603',
      cardMid: '#92400E',
      cardEnd: '#1E0D02',
      glowRgb: '251, 191, 36',
    },
    invocations: {
      English: 'Onnalle Njangal · Pottan Theyyam (Siva Swaroopam)',
      Malayalam: 'നിങ്ങൾ മുറിച്ചാൽ ചോരയല്ലേ, ഞങ്ങൾ മുറിച്ചാൽ ചോരയല്ലേ · പൊട്ടൻ തെയ്യം',
      Tamil: 'பொட்டன் தெய்வம் · சமத்துவம்',
      Telugu: 'పొట్టన్ తెయ్యం',
      Kannada: 'ಪೊಟ್ಟನ್ ತೆಯ್ಯಂ',
      Hindi: 'पोट्टन तेय्यम् — समता और अद्वैत',
      Marathi: 'पोट्टन तेय्यम्',
      Bengali: 'পোট্টন তেইয়ম',
      Gujarati: 'પોટ્ટન તેય્યમ',
      Odia: 'ପୋଟ୍ଟନ ତେୟମ',
      Punjabi: 'ਪੋੱਟਨ ਤੇੱਯਮ',
      Assamese: 'পোট্টন তেইয়ম',
    },
    heroEyebrow: 'Kerala’s Timeless Voice of Human Equality',
    heroTitle: 'Pottan Theyyam: Advaita Dialogue, Courage & Shared Humanity',
    heroDescription:
      'Born from the iconic dialogue questioning caste arrogance—“When you bleed, is it not red? When I bleed, is it not red?”—Pottan Theyyam embodies Lord Shiva reminding Kerala society of absolute human equality.',
    heroImage: theyyamTorchImg,
    heroImageAlt: 'Candlelit North Malabar laterite courtyard honoring Pottan Theyyam nocturnal vigil',
    heroImageCaption: 'All-night thottam singing and fire vigils carry Pottan Theyyam’s timeless call for equality.',
    cardBannerLine: 'POTTAN THEYYAM  ·  EQUALITY & ADVAITA',
    cardFooterLine: 'North Malabar · Shiva Swaroopam · Social Justice',
    primaryPortalUrl: 'https://www.keralatourism.org',
    primaryPortalLabel: 'keralatourism.org',
    officialGuidanceTitle: 'Respecting Community Heritage Worldwide',
    officialGuidanceBody:
      'Pottan Theyyam is performed during the Kaliyattam season (Thulam–Edavam) at ancestral kavus across Kannur and Kasaragod. Contact local kavu committees or Kerala Tourism district offices for verified festival calendars.',
    guideKicker: 'Philosophy & Dialogue',
    guideTitle: 'Why Pottan Theyyam Resonates Globally',
    guideDescription: 'Explore the bold poetic wisdom, humor, and sacred warmth celebrated across Malabar.',
    guideGroups: ['All', 'Core Philosophy', 'Ritual Tradition'],
    guideItems: [
      {
        number: 1,
        name: 'Advaita Equality Dialogue',
        group: 'Core Philosophy',
        subtitle: 'Shiva as Ordinary Villager',
        meaning:
          'Through witty verse, Pottan challenges hierarchy and affirms that one indivisible consciousness breathes inside every human being.',
      },
      {
        number: 2,
        name: 'Red Blood, Shared Kinship',
        group: 'Core Philosophy',
        subtitle: 'Timeless Thottam Verse',
        meaning:
          'The celebrated line “Ningal murichal chorayalle, njangal murichal chorayalle?” remains one of Kerala’s most quoted expressions of dignity and compassion.',
      },
      {
        number: 3,
        name: 'Kanakakkavu & Village Seats',
        group: 'Ritual Tradition',
        subtitle: 'Kannur & Kasaragod',
        meaning:
          'Performed annually in community tharavadus and village groves by hereditary Pulaya artist families, honoring every neighbor equally.',
      },
      {
        number: 4,
        name: 'Ember Sitting Ritual',
        group: 'Ritual Tradition',
        subtitle: 'Fearless Devotion',
        meaning:
          'Concludes beside glowing coconut-frond embers while speaking candid blessings, gentle humor, and protective counsel to gathered families.',
      },
    ],
    governingBoardIds: ['mdb'],
    temples: [
      {
        id: 'mdb-pottan',
        name: 'Malabar Devaswom Board & Kerala Tourism Info',
        role: 'Regional Cultural Directory · Kannur & Kasaragod',
        locality: 'Kozhikode (MDB) / State Tourism Desk',
        district: 'Kannur',
        board: 'Malabar Devaswom Board',
        phones: ['+91 495 2367735', '+91 471 2321132'],
        email: 'malabardevaswom@gmail.com',
        website: 'https://www.keralatourism.org',
        note: 'Seasonal Kaliyattam dates vary annually per host kavu committee.',
      },
    ],
    sources: [
      {
        id: 'pottan-kt',
        category: 'Government Reference',
        title: 'Kerala Tourism — Theyyam Calendar & Culture',
        url: 'https://www.keralatourism.org',
        description: 'Official North Malabar Theyyam season information and cultural visitor guidelines.',
      },
    ],
    books: [
      {
        id: 'theyyam-pottan-ref',
        title: 'The Cult of Teyyam and Hero Worship in Kerala',
        author: 'Dr. K. K. N. Kurup',
        publisher: 'Indian Publications / Calicut University Studies',
        language: 'English',
        summary: 'Examines the social equality discourse and poetic structure of Pottan Theyyam thottams.',
      },
    ],
    hashtags: ['#PottanTheyyam', '#Equality', '#Advaita', '#MalabarHeritage', '#Theyyam', '#KeralaCulture'],
    templates: [
      {
        id: 'pottan-equality',
        label: 'Equality Message',
        category: 'Global Heritage',
        headline: {
          English: 'Pottan Theyyam — Kerala’s Ancient Folk Voice of Human Equality',
          Malayalam: 'പൊട്ടൻ തെയ്യം — സമത്വത്തിന്റെയും അദ്വൈതത്തിന്റെയും മലയാള ശബ്ദം',
        },
        body: {
          English:
            'Share Pottan Theyyam’s timeless Advaita dialogue of shared humanity with friends around the world.',
          Malayalam:
            'മനുഷ്യസമത്വത്തിന്റെയും സ്നേഹത്തിന്റെയും പ്രതീകമായ പൊട്ടൻ തെയ്യത്തിന്റെ സന്ദേശം ലോകമെമ്പാടും പങ്കുവെയ്ക്കൂ.',
        },
        defaultHashtags: ['#PottanTheyyam', '#Equality', '#Theyyam', '#KeralaCulture'],
      },
    ],
    defaultDiscoveryQuery: 'Pottan Theyyam Thottam Malabar',
    relatedPages: [
      { slug: 'oachira-parabrahma', label: 'Oachira Parabrahma', note: 'Non-iconic universal equality shrine' },
      { slug: 'vishnumoorthi', label: 'Sree Vishnumoorthi', note: 'North Malabar Ottakolam Theyyam' },
    ],
  },

  gulikan: {
    slug: 'gulikan',
    navLabel: 'Gulikan',
    wordmark: 'Sree Gulikan',
    pageTitle: 'Gulikan Theyyam (Karanavan) — North Malabar Guardian Guide',
    headerSummary: 'North Malabar Village Guardian · Ancestral Protective Presence',
    theme: {
      primary: '#1F2937',
      primaryHover: '#111827',
      secondary: '#B91C1C',
      cardStart: '#0D1117',
      cardMid: '#1F2937',
      cardEnd: '#090D12',
      glowRgb: '185, 28, 28',
    },
    invocations: {
      English: 'Sree Gulika Deva Saranam · Village Guardian of Malabar',
      Malayalam: 'ശ്രീ ഗുളികൻ തെയ്യം ശരണം · കാവൽ ദൈവം',
      Tamil: 'ஸ்ரீ குளிகன் தெய்வம் சரணம்',
      Telugu: 'శ్రీ గుళికన్ దైవం',
      Kannada: 'ಶ್ರೀ ಗುಳಿಗ ದೈವ ಶರಣಂ',
      Hindi: 'श्री गुलिकन देव शरणम्',
      Marathi: 'श्री गुलिकन देव शरणम्',
      Bengali: 'শ্রী গুলিকন দেব শরণম্',
      Gujarati: 'શ્રી ગુલિકન દેવ શરણમ્',
      Odia: 'ଶ୍ରୀ ଗୁଲିକନ ଦେବ ଶରଣମ୍',
      Punjabi: 'ਸ਼੍ਰੀ ਗੁਲਿਕਨ ਦੇਵ ਸ਼ਰਣਮ੍',
      Assamese: 'শ্ৰী গুলিকন দেৱ শৰণম্',
    },
    heroEyebrow: 'Ancestral Guardian Deity of North Kerala',
    heroTitle: 'Gulikan (Karanavan): Sacred Boundaries, Vigilance & Village Peace',
    heroDescription:
      'Worshipped beside almost every ancestral tharavadu and sacred kavu across Kannur, Kasaragod, and Wayanad—and revered across Tulu Nadu as Guliga Daiva—Gulikan stands watch over justice, family harmony, and sacred time.',
    heroImage: muthappanImg,
    heroImageAlt: 'Traditional North Malabar laterite riverfront shrine glowing at dusk honoring village guardian deities',
    heroImageCaption: 'Every Malabar village kavu preserves a humble sacred stone pedestal honoring Gulikan, the watchful guardian.',
    cardBannerLine: 'SREE GULIKAN  ·  MALABAR GUARDIAN DEITY',
    cardFooterLine: 'Kannur · Kasaragod · Wayanad · Tulu Nadu (Guliga)',
    primaryPortalUrl: 'https://malabardevaswom.co.in',
    primaryPortalLabel: 'malabardevaswom.co.in',
    officialGuidanceTitle: 'Tharavadu & Kavu Guardian Traditions',
    officialGuidanceBody:
      'Gulikan is primarily consecrated in family tharavadus and village kavus across North Kerala. Confirm annual Kaliyattam dates directly with the local host family or kavu committee.',
    guideKicker: 'Guardian Lore',
    guideTitle: 'Key Aspects of Gulikan Worship',
    guideDescription: 'Discover how this dynamic folk deity bridges Kerala and Tulu Nadu heritage.',
    guideGroups: ['All', 'Sacred Role', 'Regional Connections'],
    guideItems: [
      {
        number: 1,
        name: 'Karanavan & Protector',
        group: 'Sacred Role',
        subtitle: 'Lord of Time & Boundaries',
        meaning:
          'Honored as the vigilant elder (karanavan) guarding households, crops, travelers, and ethical promises.',
      },
      {
        number: 2,
        name: 'Simple Stone Pedestal',
        group: 'Sacred Role',
        subtitle: 'Unpretentious Consecration',
        meaning:
          'Often worshipped beneath a sacred tree outside the main sanctum with a single oil lamp, red ixora flowers, and quiet gratitude.',
      },
      {
        number: 3,
        name: 'Tulu Nadu Connection (Guliga)',
        group: 'Regional Connections',
        subtitle: 'Kerala–Karnataka Bridge',
        meaning:
          'Closely connected to Guliga Daiva of Kasaragod and coastal Karnataka, reflecting centuries of shared cultural devotion.',
      },
      {
        number: 4,
        name: 'Tall Bamboo Mask & Dance',
        group: 'Regional Connections',
        subtitle: 'Vibrant Theyyam Form',
        meaning:
          'Recognized for dramatic stilt-like balance, carved wooden mask, and sweeping rhythmic leaps circling the kavu courtyard.',
      },
    ],
    governingBoardIds: ['mdb'],
    temples: [
      {
        id: 'mdb-gulikan',
        name: 'Malabar Devaswom Board (Regional Heritage Desk)',
        role: 'Regional Oversight · Kannur, Kasaragod & Wayanad',
        locality: 'Eranhipalam, Kozhikode (673006)',
        district: 'Kasaragod',
        board: 'Malabar Devaswom Board',
        phones: ['+91 495 2367735'],
        email: 'malabardevaswom@gmail.com',
        website: 'https://malabardevaswom.co.in',
      },
    ],
    sources: [
      {
        id: 'gulikan-mdb',
        category: 'Statutory Devaswom Board',
        title: 'Malabar Devaswom Board Portal',
        url: 'https://malabardevaswom.co.in',
        description: 'Official regional reference for North Kerala kavu administration.',
      },
    ],
    books: [
      {
        id: 'gulikan-kurup',
        title: 'The Cult of Teyyam and Hero Worship in Kerala',
        author: 'Dr. K. K. N. Kurup',
        publisher: 'Indian Publications / Calicut University Studies',
        language: 'English',
        summary: 'Documents village guardian deities and ritual lineages across northern Kerala.',
      },
    ],
    hashtags: ['#Gulikan', '#GuligaDaiva', '#Theyyam', '#Kasaragod', '#Kannur', '#MalabarHeritage'],
    templates: [
      {
        id: 'gulikan-share',
        label: 'Guardian Heritage',
        category: 'Local Deities',
        headline: {
          English: 'Gulikan Theyyam — Watchful Guardian of Malabar & Tulu Nadu',
          Malayalam: 'ഗുളികൻ തെയ്യം — മലബാറിന്റെയും തുളുനാടിന്റെയും കാവൽ ദൈവം',
        },
        body: {
          English:
            'Explore how Gulikan (Karanavan) unites village households, ancestral kavus, and Kerala–Karnataka coastal traditions.',
          Malayalam:
            'കണ്ണൂർ, കാസർഗോഡ്, വയനാട് തറവാടുകളുടെ കാവൽദൈവമായ ഗുളികൻ തെയ്യത്തിന്റെ പാരമ്പര്യം പങ്കുവെയ്ക്കൂ.',
        },
        defaultHashtags: ['#Gulikan', '#Theyyam', '#Kasaragod', '#Kannur'],
      },
    ],
    defaultDiscoveryQuery: 'Gulikan Theyyam Malabar',
    relatedPages: [
      { slug: 'vishnumoorthi', label: 'Sree Vishnumoorthi', note: 'Fire-walking Ottakolam Theyyam' },
      { slug: 'kathivanoor-veeran', label: 'Kathivanoor Veeran', note: 'Heroic Kannur Kalaripayattu Theyyam' },
    ],
  },

  'kathivanoor-veeran': {
    slug: 'kathivanoor-veeran',
    navLabel: 'Kathivanoor Veeran',
    wordmark: 'Kathivanoor Veeran',
    pageTitle: 'Kathivanoor Veeran — Kannur Kalaripayattu Heroic Theyyam Guide',
    headerSummary: 'Mangad & Kannur · Kalaripayattu Hero, Chemmarathi Kalam & Theyyam',
    theme: {
      primary: '#7F1D1D',
      primaryHover: '#5D1515',
      secondary: '#B45309',
      cardStart: '#290A0A',
      cardMid: '#7F1D1D',
      cardEnd: '#1B0606',
      glowRgb: '217, 119, 6',
    },
    invocations: {
      English: 'Kathivanoor Veeran · Heroic Kalaripayattu Theyyam of Kannur',
      Malayalam: 'കതിവനൂർ വീരൻ തെയ്യം · കണ്ണൂർ കളരിപ്പയറ്റ് വീരപാരമ്പര്യം',
      Tamil: 'கதிவனூர் வீரன் தெய்வம்',
      Telugu: 'కతివనూర్ వీరన్ తైయ్యం',
      Kannada: 'ಕತಿವನೂರ್ ವೀರನ್ ತೆಯ್ಯಂ',
      Hindi: 'कतिवनूर वीरन तेय्यम',
      Marathi: 'कतिवनूर वीरन',
      Bengali: 'কতিবনূর বীরন',
      Gujarati: 'કતિવનૂર વીરન',
      Odia: 'କତିବନୂର ବୀରନ',
      Punjabi: 'ਕਤਿਵਨੂਰ ਵੀਰਨ',
      Assamese: 'কতিবনূৰ বীৰন',
    },
    heroEyebrow: 'Kannur Kalaripayattu Heroic Theyyam',
    heroTitle: 'Kathivanoor Veeran: Martial Valor, Loyalty & the Chemmarathi Flame',
    heroDescription:
      'Immortalizing Mandappan Chekavar, the fearless Kalaripayattu warrior of Mangad in Kannur, Kathivanoor Veeran is among North Malabar’s most dramatic nocturnal Theyyams—honored for courage, dignity, and enduring devotion.',
    heroImage: theyyamTorchImg,
    heroImageAlt: 'Nocturnal North Malabar Theyyam courtyard illuminated by lines of burning palm leaf torches',
    heroImageCaption: 'Fire-lit night courtyards stage the athletic sword-and-shield choreography of Kathivanoor Veeran.',
    cardBannerLine: 'KATHIVANOOR VEERAN  ·  KANNUR HEROIC THEYYAM',
    cardFooterLine: 'Mangad · Chemmarathi Kalam · Kalaripayattu Heritage',
    primaryPortalUrl: 'https://www.keralatourism.org',
    primaryPortalLabel: 'keralatourism.org',
    officialGuidanceTitle: 'Annual Kaliyattam Festival Guidance',
    officialGuidanceBody:
      'Kathivanoor Veeran Theyyam is performed seasonally across ancestral kavus and tharavadus in Kannur and Kasaragod. Always confirm dates directly with the respective kavu organizing committee.',
    guideKicker: 'Martial & Ancestral Heritage',
    guideTitle: 'Sacred Ballad of Kathivanoor Veeran',
    guideDescription: 'Explore how Mandappan’s martial valor and sacrifice became one of Malabar’s living myths.',
    guideGroups: ['All', 'Heroic Legend', 'Ritual Art'],
    guideItems: [
      {
        number: 1,
        name: 'Mandappan’s Heroism',
        group: 'Heroic Legend',
        subtitle: 'Mangad, Kannur',
        meaning:
          'Honors Mandappan Chekavar, a brave Kalaripayattu warrior from Mangad, Kannur, remembered for fierce devotion to duty, dignity, and love.',
      },
      {
        number: 2,
        name: 'Chemmarathi Kalam',
        group: 'Ritual Art',
        subtitle: 'Flame-Backed Floor Art',
        meaning:
          'A striking multi-grid flame-lit design (Chemmarathi thara) constructed with palm fronds and oil wicks symbolizing the hero’s radiant spirit.',
      },
      {
        number: 3,
        name: 'Sword, Shield & Mirror',
        group: 'Ritual Art',
        subtitle: 'Iconic Martial Grace',
        meaning:
          'Performed with extraordinary sword-and-shield agility accompanied by chenda rhythm honoring unbroken bravery.',
      },
      {
        number: 4,
        name: 'Thottam Ballad',
        group: 'Heroic Legend',
        subtitle: 'Sung Oral History',
        meaning:
          'Long nocturnal ballads recount Mandappan’s journey to Kudagu, battles, and faithful reunion with his wife Chemmarathi.',
      },
    ],
    governingBoardIds: ['mdb'],
    temples: [
      {
        id: 'mdb-kathivanoor',
        name: 'Malabar Devaswom Board & Kerala Tourism Info',
        role: 'Regional Cultural Directory · Kannur & Kasaragod',
        locality: 'Kozhikode (MDB) / State Tourism Desk',
        district: 'Kannur',
        board: 'Malabar Devaswom Board',
        phones: ['+91 495 2367735', '+91 471 2321132'],
        email: 'malabardevaswom@gmail.com',
        website: 'https://www.keralatourism.org',
      },
    ],
    sources: [
      {
        id: 'kathivanoor-kt',
        category: 'Government Reference',
        title: 'Kerala Tourism — Malabar Theyyam Directory',
        url: 'https://www.keralatourism.org',
        description: 'Official seasonal overview for Kannur and Kasaragod Theyyam traditions.',
      },
    ],
    books: [
      {
        id: 'kathivanoor-kurup',
        title: 'The Cult of Teyyam and Hero Worship in Kerala',
        author: 'Dr. K. K. N. Kurup',
        publisher: 'Indian Publications / Calicut University Studies',
        language: 'English',
        summary: 'Essential historical study of heroic Theyyams including Kathivanoor Veeran.',
      },
    ],
    hashtags: ['#KathivanoorVeeran', '#Kalaripayattu', '#Theyyam', '#Kannur', '#Chemmarathi', '#MalabarHeritage'],
    templates: [
      {
        id: 'kathivanoor-global',
        label: 'Share Kathivanoor Veeran',
        category: 'Kalaripayattu & Theyyam',
        headline: {
          English: 'Kathivanoor Veeran — Heroic Kalaripayattu Theyyam of Kannur',
          Malayalam: 'കതിവനൂർ വീരൻ — കണ്ണൂരിന്റെ കളരിപ്പയറ്റ് വീരതെയ്യം',
        },
        body: {
          English:
            'Share the heroic legacy of Kannur’s Kathivanoor Veeran, the Chemmarathi flame-backed kalam, and Kalaripayattu Theyyam heritage worldwide.',
          Malayalam:
            'കണ്ണൂരിന്റെ ധീര പാരമ്പര്യം പേറുന്ന കതിവനൂർ വീരൻ തെയ്യത്തെയും ചെമ്മരത്തി കളത്തെയും ലോകത്തിനു പരിചയപ്പെടുത്തൂ.',
        },
        defaultHashtags: ['#KathivanoorVeeran', '#Theyyam', '#Kannur', '#Kalaripayattu'],
      },
    ],
    defaultDiscoveryQuery: 'Kathivanoor Veeran Theyyam Kannur',
    relatedPages: [
      { slug: 'wayanadan-kulavan', label: 'Wayanadan Kulavan', note: 'Wayanad–Kasaragod forest torchlight guardian' },
      { slug: 'vettakkorumakan', label: 'Vettakkorumakan', note: 'Balussery Kotta hunter guardian' },
      { slug: 'gulikan', label: 'Gulikan (Karanavan)', note: 'Ancestral guardian across village kavus' },
    ],
  },

  'wayanadan-kulavan': {
    slug: 'wayanadan-kulavan',
    navLabel: 'Wayanadan Kulavan',
    wordmark: 'Wayanadan Kulavan',
    pageTitle: 'Wayanadan Kulavan — Wayanad & Kasaragod Chootu Theyyam Guide',
    headerSummary: 'Wayanad · Kasaragod · Kannur · Western Ghats Forest Guardian',
    theme: {
      primary: '#1E3A2F',
      primaryHover: '#152A22',
      secondary: '#B45309',
      cardStart: '#0D1C16',
      cardMid: '#1E3A2F',
      cardEnd: '#091410',
      glowRgb: '217, 119, 6',
    },
    invocations: {
      English: 'Wayanadan Kulavan · Forest Guardian of Wayanad & Kasaragod',
      Malayalam: 'വയനാടൻ കുലവൻ തെയ്യം · വയനാട്, കാസർഗോഡ് കാവൽദൈവം',
      Tamil: 'வயநாடன் குலவன் தெய்வம்',
      Telugu: 'వయనాడన్ కులవన్ తైయ్యం',
      Kannada: 'ವಯನಾಡನ್ ಕುಲವನ್ ತೆಯ್ಯಂ',
      Hindi: 'वयनाडन कुलवन तेय्यम',
      Marathi: 'वयनाडन कुलवन',
      Bengali: 'বয়নাডন কুলবন',
      Gujarati: 'વયનાડન કુલવન',
      Odia: 'ବୟନାଡନ କୁଲବନ',
      Punjabi: 'ਵਯਨਾਡਨ ਕੁਲਵਨ',
      Assamese: 'বয়নাডন কুলবন',
    },
    heroEyebrow: 'Western Ghats Forest & Torchlight Guardian',
    heroTitle: 'Wayanadan Kulavan: Nocturnal Chootu Processions & Forest Solidarity',
    heroDescription:
      'Revered across the misty hills of Wayanad, Kasaragod, and northern Kannur, Wayanadan Kulavan (also honored as Thondachan) unites entire villages beneath starlit palm-leaf torches for night-long rituals and shared community feasts.',
    heroImage: gramaKavuImg,
    heroImageAlt: 'Ancient Kerala village kavu shrine sheltered under banyan trees in golden morning light',
    heroImageCaption: 'Sacred forest groves echoing the night-torch gatherings of Wayanadan Kulavan across Malabar.',
    cardBannerLine: 'WAYANADAN KULAVAN  ·  WESTERN GHATS GUARDIAN',
    cardFooterLine: 'Wayanad · Kasaragod · Chootu Night Feast',
    primaryPortalUrl: 'https://www.keralatourism.org',
    primaryPortalLabel: 'keralatourism.org',
    officialGuidanceTitle: 'Wayanadan Kulavan Festival Guidance',
    officialGuidanceBody:
      'Wayanadan Kulavan Theyyam-kettus are major multi-day village celebrations held seasonally across Wayanad, Kasaragod, and Kannur. Always confirm dates with the local organizing committee before planning travel.',
    guideKicker: 'Highland Community Heritage',
    guideTitle: 'Sacred Traditions of Wayanadan Kulavan',
    guideDescription: 'Discover the forest hunter-guardian lineage, torchlight vigils, and shared feasts.',
    guideGroups: ['All', 'Forest Legend', 'Community Rites'],
    guideItems: [
      {
        number: 1,
        name: 'Wayanadan Kulavan Origin',
        group: 'Forest Legend',
        subtitle: 'Western Ghats Guardian',
        meaning:
          'Beloved hunter-guardian deity of the Western Ghats who protects travelers, elders, and village settlements through misty Wayanad and Kasaragod trails.',
      },
      {
        number: 2,
        name: 'Chootu Night Procession',
        group: 'Community Rites',
        subtitle: 'Palm-Leaf Torchlight',
        meaning:
          'Hundreds gather under starlit palm torches (chootu) to guide the deity’s nocturnal appearance in radiant solidarity.',
      },
      {
        number: 3,
        name: 'Shared Community Feast',
        group: 'Community Rites',
        subtitle: 'Annadanam & Unity',
        meaning:
          'Entire villages prepare and share a communal feast honoring traditional forest folklore, gratitude, and hospitality.',
      },
      {
        number: 4,
        name: 'Thondachan & Ancestral Respect',
        group: 'Forest Legend',
        subtitle: 'Living Memory',
        meaning:
          'Invoked fondly as a wise elder guardian uniting diverse families across Kannur, Kasaragod, and Wayanad.',
      },
    ],
    governingBoardIds: ['mdb'],
    temples: [
      {
        id: 'mdb-kulavan',
        name: 'Malabar Devaswom Board & Kerala Tourism Info',
        role: 'Regional Cultural Directory · Wayanad, Kasaragod & Kannur',
        locality: 'Kozhikode (MDB) / State Tourism Desk',
        district: 'Wayanad',
        board: 'Malabar Devaswom Board',
        phones: ['+91 495 2367735', '+91 471 2321132'],
        email: 'malabardevaswom@gmail.com',
        website: 'https://www.keralatourism.org',
      },
    ],
    sources: [
      {
        id: 'kulavan-kt',
        category: 'Government Reference',
        title: 'Kerala Tourism — Malabar Theyyam Directory',
        url: 'https://www.keralatourism.org',
        description: 'Official seasonal overview for Wayanad, Kasaragod, and Kannur Theyyam traditions.',
      },
    ],
    books: [
      {
        id: 'kulavan-kurup',
        title: 'The Cult of Teyyam and Hero Worship in Kerala',
        author: 'Dr. K. K. N. Kurup',
        publisher: 'Indian Publications / Calicut University Studies',
        language: 'English',
        summary: 'Essential historical study of hero and forest guardian Theyyams across North Malabar.',
      },
    ],
    hashtags: ['#WayanadanKulavan', '#Wayanad', '#Kasaragod', '#Theyyam', '#Chootu', '#MalabarHeritage'],
    templates: [
      {
        id: 'kulavan-global',
        label: 'Share Wayanadan Kulavan',
        category: 'Highland Theyyam Heritage',
        headline: {
          English: 'Wayanadan Kulavan — Torchlight Forest Guardian of Malabar',
          Malayalam: 'വയനാടൻ കുലവൻ — മലബാറിന്റെ രാത്രി വിളക്ക് കാവൽദൈവം',
        },
        body: {
          English:
            'Share the luminous nocturnal Chootu tradition and forest solidarity of Wayanadan Kulavan honored across Wayanad, Kasaragod, and Kannur.',
          Malayalam:
            'വയനാട്, കാസർഗോഡ്, കണ്ണൂർ ഗ്രാമങ്ങളുടെ കാവൽദൈവമായ വയനാടൻ കുലവന്റെ തെയ്യപ്പാരമ്പര്യം ലോകത്തിനു പരിചയപ്പെടുത്തൂ.',
        },
        defaultHashtags: ['#WayanadanKulavan', '#Wayanad', '#Kasaragod', '#Theyyam'],
      },
    ],
    defaultDiscoveryQuery: 'Wayanadan Kulavan Theyyam',
    relatedPages: [
      { slug: 'kathivanoor-veeran', label: 'Kathivanoor Veeran', note: 'Heroic Kannur Kalaripayattu Theyyam' },
      { slug: 'vettakkorumakan', label: 'Vettakkorumakan', note: 'Balussery Kotta hunter guardian' },
      { slug: 'muthappan', label: 'Sree Muthappan', note: 'Daily Parassini Madappura Theyyam' },
    ],
  },
  ...ADDITIONAL_REGIONAL_DEITY_PAGES,
  ...ADDITIONAL_FOLK_DEITY_PAGES,
};
