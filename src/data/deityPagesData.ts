import vishnuImg from '../assets/images/kerala_vishnu_krishna_1798035853966.jpg';
import shivaImg from '../assets/images/kerala_shiva_mahadeva_1798035853562.jpg';
import deviImg from '../assets/images/kerala_devi_bhagavathi_1798035853776.jpg';
import subrahmanyaImg from '../assets/images/kerala_subrahmanya_swamy_1798035854520.jpg';
import ganapathyImg from '../assets/images/kerala_ganapathy_temple_1798035873411.jpg';
import keralaTemplesImg from '../assets/images/kerala_temples_sanctum_1798035521805.jpg';
import forestGroveImg from '../assets/images/sabarimala_forest_dawn_1797055078438.jpg';
import muthappanImg from '../assets/images/kerala_muthappan_madappura_1798035872234.jpg';
import type { ForumLanguage } from '../lib/firebase';
import type { CampaignLanguage } from './socialConnectData';
import type { DevaswomBoardKey } from './keralaDeitiesData';
import type { LocalDeityPageSlug } from './localKeralaDeitiesData';
import type { KannurTemplePageSlug } from './kannurTemplesData';
import {
  ADDITIONAL_MAJOR_DEITY_PAGES,
  ADDITIONAL_MAJOR_DEITY_SLUGS,
  type AdditionalMajorDeitySlug,
} from './additionalMajorDeitiesData';

export type DeityPageSlug =
  | 'vishnu'
  | 'shiva'
  | 'devi'
  | 'subrahmanya'
  | 'ganapathy'
  | 'rama'
  | 'nagaraja'
  | 'muthappan'
  | AdditionalMajorDeitySlug;

export const DEITY_PAGE_SLUGS: ReadonlyArray<DeityPageSlug> = [
  'vishnu',
  'shiva',
  'devi',
  'subrahmanya',
  'ganapathy',
  'rama',
  'nagaraja',
  'muthappan',
  ...ADDITIONAL_MAJOR_DEITY_SLUGS,
];

export interface DeityGuideItem {
  number: number;
  name: string;
  group: string;
  subtitle?: string;
  meaning: string;
}

export interface DeityTempleContact {
  id: string;
  name: string;
  role: string;
  locality: string;
  district: string;
  board: DevaswomBoardKey;
  phones: ReadonlyArray<string>;
  email?: string;
  website?: string;
  note?: string;
}

export interface DeitySourceItem {
  id: string;
  category: string;
  title: string;
  url: string;
  description: string;
}

export interface DeityBookItem {
  id: string;
  title: string;
  author: string;
  publisher: string;
  language: string;
  year?: string;
  isbn?: string;
  summary: string;
}

export interface DeityCampaignTemplate {
  id: string;
  label: string;
  category: string;
  headline: Record<CampaignLanguage, string>;
  body: Record<CampaignLanguage, string>;
  defaultHashtags: ReadonlyArray<string>;
}

export interface DeityTheme {
  primary: string;
  primaryHover: string;
  secondary: string;
  cardStart: string;
  cardMid: string;
  cardEnd: string;
  glowRgb: string;
}

export interface DeityPageConfig {
  slug: DeityPageSlug | LocalDeityPageSlug | KannurTemplePageSlug;
  navLabel: string;
  wordmark: string;
  pageTitle: string;
  headerSummary: string;
  theme: DeityTheme;
  invocations: Record<ForumLanguage, string>;
  heroEyebrow: string;
  heroTitle: string;
  heroDescription: string;
  heroImage: string;
  heroImageAlt: string;
  heroImageCaption: string;
  cardBannerLine: string;
  cardFooterLine: string;
  primaryPortalUrl: string;
  primaryPortalLabel: string;
  officialGuidanceTitle: string;
  officialGuidanceBody: string;
  guideKicker: string;
  guideTitle: string;
  guideDescription: string;
  guideGroups: ReadonlyArray<string>;
  guideItems: ReadonlyArray<DeityGuideItem>;
  governingBoardIds: ReadonlyArray<'tdb' | 'cdb' | 'mdb' | 'guruvayur'>;
  temples: ReadonlyArray<DeityTempleContact>;
  sources: ReadonlyArray<DeitySourceItem>;
  books: ReadonlyArray<DeityBookItem>;
  hashtags: ReadonlyArray<string>;
  templates: ReadonlyArray<DeityCampaignTemplate>;
  defaultDiscoveryQuery: string;
  relatedPages: ReadonlyArray<{
    slug: 'muchilot' | 'ayyappa' | DeityPageSlug | LocalDeityPageSlug | KannurTemplePageSlug;
    label: string;
    note: string;
  }>;
}

export const DEITY_PAGES: Record<DeityPageSlug, DeityPageConfig> = {
  vishnu: {
    slug: 'vishnu',
    navLabel: 'Vishnu & Krishna',
    wordmark: 'Vishnu & Krishna',
    pageTitle: 'Lord Vishnu & Sree Krishna — Kerala Temples & Sacred Guide',
    headerSummary: 'Padmanabhaswamy · Guruvayur · Ambalappuzha · Aranmula',
    theme: {
      primary: '#1D3557',
      primaryHover: '#142640',
      secondary: '#92400E',
      cardStart: '#0E1C30',
      cardMid: '#1D3557',
      cardEnd: '#091422',
      glowRgb: '217, 119, 6',
    },
    invocations: {
      English: 'Om Namo Bhagavate Vasudevaya · Narayana Saranam',
      Malayalam: 'ഓം നമോ ഭഗവതേ വാസുദേവായ · നാരായണ നമഃ',
      Tamil: 'ஓம் நமோ பகவதே வாசுதேவாய · நாராயண நமஹ',
      Telugu: 'ఓం నమో భగవతే వాసుదేవాయ · నారాయణ నమః',
      Kannada: 'ಓಂ ನಮೋ ಭಗವತೇ ವಾಸುದೇವಾಯ · ನಾರಾಯಣ ನಮಃ',
      Hindi: 'ॐ नमो भगवते वासुदेवाय · नारायण नमः',
      Marathi: 'ॐ नमो भगवते वासुदेवाय · नारायण नमः',
      Bengali: 'ওঁ নমো ভগবতে বাসুদেবায় · নারায়ণ নমঃ',
      Gujarati: 'ૐ નમો ભગવતે વાસુદેવાય · નારાયણ નમઃ',
      Odia: 'ଓଁ ନମୋ ଭଗବତେ ବାସୁଦେବାୟ · ନାରାୟଣ ନମଃ',
      Punjabi: 'ਓਂ ਨਮੋ ਭਗਵਤੇ ਵਾਸੁਦੇਵਾਯ · ਨਾਰਾਇਣ ਨਮਃ',
      Assamese: 'ওঁ নমো ভগৱতে বাসুদেৱায় · নাৰায়ণ নমঃ',
    },
    heroEyebrow: 'Vaishnava Heritage of Kerala',
    heroTitle: 'Lord Vishnu & Sree Krishna: Sanctums, Sopana Music & Verified Directory',
    heroDescription:
      'From the reclining Ananthapadmanabha of Thiruvananthapuram to Guruvayurappan, Ambalappuzha Parthasarathy, and Aranmula, explore Kerala’s living Vaishnava heritage, sacred traditions, official contacts, and classical works.',
    heroImage: vishnuImg,
    heroImageAlt: 'Traditional Kerala Vishnu and Krishna temple corridor illuminated by brass nilavilakku lamps with tulsi and jasmine garlands',
    heroImageCaption: 'Sacred sanctum corridor adorned with brass nilavilakku lamps, tulsi, and golden jasmine garlands.',
    cardBannerLine: 'OM NAMO BHAGAVATE VASUDEVAYA  ·  KERALA',
    cardFooterLine: 'Padmanabhaswamy · Guruvayur · Ambalappuzha · Aranmula',
    primaryPortalUrl: 'https://guruvayurdevaswom.in',
    primaryPortalLabel: 'guruvayurdevaswom.in',
    officialGuidanceTitle: 'Darshan Dress Code & Official Vazhipadu Booking',
    officialGuidanceBody:
      'Both Sree Padmanabhaswamy Temple and Guruvayur Devaswom follow strict traditional attire guidelines (mundu/veshti for men, saree/set-mundu/salwar for women) and operate their own direct official portals for darshan notices and vazhipadu bookings.',
    guideKicker: 'Sacred Observances & Forms',
    guideTitle: 'Key Kerala Vaishnava Traditions & Worship',
    guideDescription:
      'Select any observance below to explore how Vaishnava devotion shapes Kerala’s daily temple rhythm, music, literature, and offerings.',
    guideGroups: ['All', 'Presiding Forms', 'Daily Arts & Music', 'Festivals & Offerings'],
    guideItems: [
      {
        number: 1,
        name: 'Ananthapadmanabha',
        group: 'Presiding Forms',
        subtitle: 'Thiruvananthapuram',
        meaning:
          'Lord Vishnu in serene Anantasayana posture reclining upon Adi Sesha across the sacred 12,000-salagrama sanctum of Sree Padmanabhaswamy Temple.',
      },
      {
        number: 2,
        name: 'Guruvayurappan',
        group: 'Presiding Forms',
        subtitle: 'Guruvayur, Thrissur',
        meaning:
          'The four-armed radiant form of Maha Vishnu worshipped as Balakrishna, holding conch, discus, mace, and lotus—revered across South India as Bhooloka Vaikuntham.',
      },
      {
        number: 3,
        name: 'Parthasarathy',
        group: 'Presiding Forms',
        subtitle: 'Ambalappuzha & Aranmula',
        meaning:
          'Lord Krishna as Arjuna’s divine charioteer holding the whip and conch, reminding devotees of equanimity, righteous duty (dharma), and selfless action.',
      },
      {
        number: 4,
        name: 'Sopana Sangeetham',
        group: 'Daily Arts & Music',
        subtitle: 'Idakka & Ashtapadi',
        meaning:
          'Meditative vocal recitals sung beside the sanctum steps (sopanam) to the tonal pulse of the hourglass idakka drum, often rendering Jayadeva’s Gita Govinda.',
      },
      {
        number: 5,
        name: 'Narayaneeyam Parayanam',
        group: 'Daily Arts & Music',
        subtitle: '100 Dasakams',
        meaning:
          'Devotional recitation of Melpathur Narayana Bhattathiri’s poetic condensation of the Srimad Bhagavatam composed directly in the Guruvayur sanctum courtyard.',
      },
      {
        number: 6,
        name: 'Ambalappuzha Palpayasam',
        group: 'Festivals & Offerings',
        subtitle: 'Sweet Milk Rice Offering',
        meaning:
          'Slow-simmered red rice, milk, and sugar offering prepared daily at noon in Ambalappuzha—celebrated in Kerala legend for the Lord’s playful hospitality.',
      },
      {
        number: 7,
        name: 'Guruvayur Ekadasi',
        group: 'Festivals & Offerings',
        subtitle: 'Vrischikam Month',
        meaning:
          'Famed annual Ekadasi highlighted by the Chembai Sangeetholsavam classical music festival, thousands of brass lamps, and unbroken temple chanting.',
      },
      {
        number: 8,
        name: 'Aranmula Valla Sadhya',
        group: 'Festivals & Offerings',
        subtitle: 'River Pamba Tradition',
        meaning:
          'Traditional vegetarian community feast offered alongside ceremonial snake-boat (palliyodam) songs honoring Lord Parthasarathy on the banks of the Pamba.',
      },
    ],
    governingBoardIds: ['guruvayur', 'tdb'],
    temples: [
      {
        id: 'padmanabhaswamy',
        name: 'Sree Padmanabhaswamy Temple',
        role: 'Lord Vishnu (Ananthapadmanabha)',
        locality: 'East Fort',
        district: 'Thiruvananthapuram',
        board: 'Independent / Trust',
        phones: ['0471-2450233', '0471-2479245'],
        email: 'catoeospst@gmail.com',
        website: 'https://spst.in',
        note: 'Mathilakam office: mathilakamofficespst@gmail.com · Trust office: 0471-2479245.',
      },
      {
        id: 'guruvayur',
        name: 'Guruvayur Sri Krishna Temple',
        role: 'Lord Krishna (Guruvayurappan)',
        locality: 'South Nada, Guruvayur (680101)',
        district: 'Thrissur',
        board: 'Guruvayur Devaswom',
        phones: ['0487-2556335', '0487-2556346', '0487-2556538'],
        email: 'devaswom.guruvayur@gmail.com',
        website: 'https://guruvayurdevaswom.in',
        note: 'Autonomous statutory Devaswom administration.',
      },
      {
        id: 'ambalappuzha',
        name: 'Ambalappuzha Sree Krishna Temple',
        role: 'Lord Krishna (Parthasarathy)',
        locality: 'Ambalappuzha',
        district: 'Alappuzha',
        board: 'Travancore Devaswom Board',
        phones: ['+91 477 2272090', '+91 477 2272290'],
        website: 'https://travancoredevaswomboard.org',
        note: 'Celebrated for daily Palpayasam and Ottamthullal heritage.',
      },
      {
        id: 'aranmula',
        name: 'Aranmula Parthasarathy Temple',
        role: 'Lord Krishna (Parthasarathy · Divya Desam)',
        locality: 'Aranmula',
        district: 'Pathanamthitta',
        board: 'Travancore Devaswom Board',
        phones: ['+91 8078473010', '+91 468 2313010'],
        website: 'https://travancoredevaswomboard.org',
        note: 'Associated Palliyoda Seva Sangam & temple office enquiry desk.',
      },
    ],
    sources: [
      {
        id: 'spst-official',
        category: 'Temple Trust Portal',
        title: 'Sree Padmanabhaswamy Temple Official Portal',
        url: 'https://spst.in',
        description: 'Official timings, dress rules, darshan notices, and administrative contact desk.',
      },
      {
        id: 'gd-official',
        category: 'Autonomous Devaswom',
        title: 'Guruvayur Devaswom Official Portal',
        url: 'https://guruvayurdevaswom.in',
        description: 'Direct official portal for Guruvayur darshan updates, vazhipadu, and festival schedules.',
      },
      {
        id: 'tdb-vaishnava',
        category: 'Statutory Board',
        title: 'Travancore Devaswom Board',
        url: 'https://travancoredevaswomboard.org',
        description: 'Governing board for Ambalappuzha, Aranmula, and southern Kerala Divya Desam shrines.',
      },
    ],
    books: [
      {
        id: 'narayaneeyam',
        title: 'Narayaneeyam (100 Dasakams)',
        author: 'Melpathur Narayana Bhattathiri',
        publisher: 'Classical Sanskrit / Multiple Malayalam & English Editions',
        language: 'Sanskrit / Malayalam / English',
        year: '1586 CE',
        summary:
          'Foundational 1,036-verse devotional poem condensing the Srimad Bhagavatam, composed inside Guruvayur Temple and revered for daily recitation.',
      },
      {
        id: 'temples-of-kerala-v',
        title: 'Temples of Kerala (Census of India Special Studies)',
        author: 'S. Jayashanker',
        publisher: 'Directorate of Census Operations, Kerala / Govt. of India',
        language: 'English',
        year: '1997 / 1999+',
        isbn: '978-81-7276-563-7',
        summary: 'Comprehensive survey of Kerala’s Vaishnava temple architecture, iconography, and history.',
      },
      {
        id: 'aithihyamala-v',
        title: 'Aithihyamala: The Garland of Legends',
        author: 'Kottarathil Sankunni (trans. Leela James)',
        publisher: 'Hachette India',
        language: 'English / Malayalam',
        year: '2015',
        isbn: '978-93-5009-968-1',
        summary: 'Preserves beloved temple legends surrounding Guruvayur, Ambalappuzha, and Sree Padmanabhaswamy.',
      },
    ],
    hashtags: ['#Guruvayur', '#Padmanabhaswamy', '#KeralaTemples', '#Ambalappuzha', '#Aranmula', '#KrishnaBhakti', '#Narayaneeyam'],
    templates: [
      {
        id: 'vishnu-darshan-guide',
        label: 'Sacred Guide',
        category: 'Vaishnava Heritage',
        headline: {
          English: 'Lord Vishnu & Sree Krishna Temples of Kerala — Official Contacts',
          Malayalam: 'കേരളത്തിലെ മഹാവിഷ്ണു, ശ്രീകൃഷ്ണ ക്ഷേത്രങ്ങളുടെ ഔദ്യോഗിക വിവരങ്ങൾ',
        },
        body: {
          English:
            'Direct verified phones and official portals for Sree Padmanabhaswamy Temple, Guruvayur Devaswom, Ambalappuzha, and Aranmula—alongside Sopana Sangeetham, Narayaneeyam, and Ekadasi heritage.',
          Malayalam:
            'ശ്രീപദ്മനാഭസ്വാമി ക്ഷേത്രം, ഗുരുവായൂർ, അമ്പലപ്പുഴ, ആറന്മുള ക്ഷേത്രങ്ങളുടെ ഔദ്യോഗിക ഫോൺ നമ്പറുകളും വെബ്സൈറ്റുകളും, സോപാന സംഗീത, നാരായണീയ പാരമ്പര്യ വിവരങ്ങളും.',
        },
        defaultHashtags: ['#Guruvayur', '#Padmanabhaswamy', '#KeralaTemples', '#Narayaneeyam'],
      },
      {
        id: 'ekadasi-share',
        label: 'Ekadasi Outreach',
        category: 'Festival & Community',
        headline: {
          English: 'Om Namo Bhagavate Vasudevaya — Ekadasi & Palpayasam Heritage',
          Malayalam: 'ഓം നമോ ഭഗവതേ വാസുദേവായ — ഏകാദശി, പാൽപ്പായസ പാരമ്പര്യം',
        },
        body: {
          English:
            'Share this authentic Kerala Vaishnava guide with family preparing for Guruvayur, Padmanabhaswamy, Ambalappuzha, or Aranmula darshan.',
          Malayalam:
            'ഗുരുവായൂർ, പദ്മനാഭസ്വാമി, അമ്പലപ്പുഴ, ആറന്മുള ദർശനത്തിന് ഒരുങ്ങുന്ന ഭക്തജനങ്ങൾക്കായി ഈ ഔദ്യോഗിക വിവരങ്ങൾ പങ്കുവെയ്ക്കൂ.',
        },
        defaultHashtags: ['#KrishnaBhakti', '#Ambalappuzha', '#Aranmula', '#KeralaTemples'],
      },
    ],
    defaultDiscoveryQuery: 'Guruvayur Padmanabhaswamy',
    relatedPages: [
      { slug: 'rama', label: 'Sree Rama & Nalambalam', note: 'Four brothers pilgrimage circuit' },
      { slug: 'ayyappa', label: 'Swamy Ayyappa', note: 'Sabarimala Dharma Sastha guide' },
    ],
  },

  shiva: {
    slug: 'shiva',
    navLabel: 'Shiva (Mahadeva)',
    wordmark: 'Sree Mahadeva',
    pageTitle: 'Lord Shiva (Mahadeva) — Kerala Kshetrams & Sacred Guide',
    headerSummary: 'Vadakkunnathan · Vaikom · Ettumanoor · Rajarajeshwara · Kottiyoor',
    theme: {
      primary: '#334155',
      primaryHover: '#1E293B',
      secondary: '#9A3412',
      cardStart: '#111827',
      cardMid: '#334155',
      cardEnd: '#0F172A',
      glowRgb: '180, 83, 9',
    },
    invocations: {
      English: 'Om Namah Shivaya · Har Har Mahadeva',
      Malayalam: 'ഓം നമഃ ശിവായ · ഹര ഹര മഹാദേവ',
      Tamil: 'ஓம் நம சிவாய · ஹர ஹர மகாதேவா',
      Telugu: 'ఓం నమః శివాయ · హర హర మహాదేవ',
      Kannada: 'ಓಂ ನಮಃ ಶಿವಾಯ · ಹರ ಹರ ಮಹಾದೇವ',
      Hindi: 'ॐ नमः शिवाय · हर हर महादेव',
      Marathi: 'ॐ नमः शिवाय · हर हर महादेव',
      Bengali: 'ওঁ নমঃ শিবায় · হর হর মহাদেব',
      Gujarati: 'ૐ નમઃ શિવાય · હર હર મહાદેવ',
      Odia: 'ଓଁ ନମଃ ଶିବାୟ · ହର ହର ମହାଦେବ',
      Punjabi: 'ਓਂ ਨਮਃ ਸ਼ਿਵਾਯ · ਹਰ ਹਰ ਮਹਾਦੇਵ',
      Assamese: 'ওঁ নমঃ শিৱায় · হৰ হৰ মহাদেৱ',
    },
    heroEyebrow: 'Shaiva Kshetrams of Kerala',
    heroTitle: 'Lord Shiva (Mahadeva): Ancient Srikovils, Festivals & Verified Contacts',
    heroDescription:
      'From the circular sanctum of Vadakkunnathan in Thrissur to the Shaiva triad of Vaikom and Ettumanoor, and North Malabar’s revered Rajarajeshwara and forest Kottiyoor temples, discover verified contacts and sacred traditions.',
    heroImage: shivaImg,
    heroImageAlt: 'Misty dusk courtyard of a traditional Kerala Shiva Mahadeva circular copper-roofed temple illuminated by brass oil lamps with bilva leaves and vibhuti bowl',
    heroImageCaption: 'Circular copper-roofed Kerala srikovil at dusk with sacred bilva leaves and vibhuti offering.',
    cardBannerLine: 'OM NAMAH SHIVAYA  ·  KERALA MAHADEVA KSHETRAMS',
    cardFooterLine: 'Vadakkunnathan · Vaikom · Ettumanoor · Rajarajeshwara · Kottiyoor',
    primaryPortalUrl: 'https://sreewadakkunathantemple.org',
    primaryPortalLabel: 'sreewadakkunathantemple.org',
    officialGuidanceTitle: 'Vysakha Mahotsavam, Vaikathashtami & Official Desks',
    officialGuidanceBody:
      'Kerala’s major Shaiva temples span Cochin, Travancore, and Malabar Devaswom Boards. Always check official temple websites before Maha Shivaratri, Vaikathashtami, Thrissur Pooram, and Kottiyoor’s monsoon Vysakha festival.',
    guideKicker: 'Panchakshara & Sacred Sites',
    guideTitle: 'Core Pillars of Shaiva Devotion in Kerala',
    guideDescription:
      'Explore how Kerala’s ancient Shiva shrines balance forest austerity, architectural mastery, and grand community festivals.',
    guideGroups: ['All', 'Major Kshetrams', 'Sacred Offerings', 'Annual Festivals'],
    guideItems: [
      {
        number: 1,
        name: 'Vadakkunnathan',
        group: 'Major Kshetrams',
        subtitle: 'Thrissur',
        meaning:
          'One of Kerala’s oldest timber-and-stone temple complexes, housing Lord Shiva alongside Sankaranarayana and Sri Rama, honored by UNESCO for conservation.',
      },
      {
        number: 2,
        name: 'Vaikom Mahadeva',
        group: 'Major Kshetrams',
        subtitle: 'Kottayam (TDB)',
        meaning:
          'Celebrated as Dakshina Kashi and worshipped for three distinct moods across the day: Dakshinamurthy at dawn, Kiratamurthi at noon, and Sachidananda at dusk.',
      },
      {
        number: 3,
        name: 'Ettumanoor Appan',
        group: 'Major Kshetrams',
        subtitle: 'Kottayam (TDB)',
        meaning:
          'Famed for its rare 16th-century mural of Nataraja (Pradosha Nritham) and its gleaming golden elephant festival lamps (Ezharaponnana).',
      },
      {
        number: 4,
        name: 'Rajarajeshwara',
        group: 'Major Kshetrams',
        subtitle: 'Taliparamba, Kannur',
        meaning:
          'Historic sovereign Shaiva seat of North Malabar where devotees offer a humble golden pot (ponnukudam) and observe timeless temple protocol.',
      },
      {
        number: 5,
        name: 'Kottiyoor Perumal',
        group: 'Major Kshetrams',
        subtitle: 'Kannur Forest Shrine',
        meaning:
          'Unique monsoon-season Swayambhoo pilgrimage across the Bavali river celebrating Daksha Yagam in Akkare and Ikkare Kottiyoor.',
      },
      {
        number: 6,
        name: 'Bilva & Dhara',
        group: 'Sacred Offerings',
        subtitle: 'Abhishekam',
        meaning:
          'Three-lobed koovalam (bilva) leaves and continuous cool water or milk dhara offerings symbolizing calm clarity and surrender to Mahadeva.',
      },
      {
        number: 7,
        name: 'Pradosham & Shivaratri',
        group: 'Annual Festivals',
        subtitle: 'Night Vigil',
        meaning:
          'Twilight Pradosham hymns and all-night Maha Shivaratri chanting of the Panchakshara mantra across Kerala’s riverbanks and temple courtyards.',
      },
      {
        number: 8,
        name: 'Thrissur Pooram',
        group: 'Annual Festivals',
        subtitle: 'Thekkinkadu Maidan',
        meaning:
          'Grand annual convergence of percussion orchestras (Panchavadyam, Ilanjithara Melam) and ceremonial processions around the Vadakkunnathan grounds.',
      },
    ],
    governingBoardIds: ['cdb', 'tdb', 'mdb'],
    temples: [
      {
        id: 'vadakkunnathan',
        name: 'Sree Vadakkunnathan Temple',
        role: 'Lord Shiva (with Sankaranarayana & Sri Rama)',
        locality: 'Swaraj Round, Thekkinkadu Maidan',
        district: 'Thrissur',
        board: 'Cochin Devaswom Board',
        phones: ['0487-2426040', '0487-2421312', '+91 9188958014'],
        email: 'info@sreewadakkunathantemple.org',
        website: 'https://sreewadakkunathantemple.org',
        note: 'Also reachable via wadakkunathantemple2020@gmail.com.',
      },
      {
        id: 'vaikom',
        name: 'Vaikom Mahadeva Temple',
        role: 'Lord Shiva (Vaikathappan)',
        locality: 'Vaikom',
        district: 'Kottayam',
        board: 'Travancore Devaswom Board',
        phones: ['+91 4829 215812'],
        website: 'https://www.vaikomtemple.org',
      },
      {
        id: 'ettumanoor',
        name: 'Ettumanoor Mahadeva Temple',
        role: 'Lord Shiva (Aghoramurthi)',
        locality: 'Ettumanoor',
        district: 'Kottayam',
        board: 'Travancore Devaswom Board',
        phones: ['+91 83308 00315', '+91 80781 33375', '+91 86060 23097'],
        website: 'https://ettumanoormahadevatemple.com',
        note: 'Vazhipadu: +91 80781 33375 · Guest House: +91 86060 23097.',
      },
      {
        id: 'rajarajeshwara',
        name: 'Taliparamba Rajarajeshwara Temple',
        role: 'Lord Shiva (Rajarajeshwara)',
        locality: 'Taliparamba',
        district: 'Kannur',
        board: 'Malabar Devaswom Board',
        phones: ['+91 460 2203457', '+91 460 2300326'],
        website: 'https://rajarajeswaratemple.com',
        note: 'Enquiry desk: +91 460 2300326.',
      },
      {
        id: 'kottiyoor',
        name: 'Kottiyoor Mahadeva Temple',
        role: 'Lord Shiva (Dakshinakashi / Swayambhoo)',
        locality: 'Kottiyoor',
        district: 'Kannur',
        board: 'Malabar Devaswom Board',
        phones: ['+91 490 2430234', '+91 490 2430434', '+91 73064 07225'],
        website: 'https://www.kottiyoordevaswom.com',
        note: 'Vysakha Mahotsavam pilgrim helpline: +91 73064 07225.',
      },
    ],
    sources: [
      {
        id: 'vadakkunnathan-src',
        category: 'Official Temple Portal',
        title: 'Sree Vadakkunnathan Temple',
        url: 'https://sreewadakkunathantemple.org',
        description: 'Official timings, vazhipadu info, and contact desk under Cochin Devaswom Board.',
      },
      {
        id: 'kottiyoor-src',
        category: 'Official Devaswom Portal',
        title: 'Kottiyoor Devaswom Official Site',
        url: 'https://www.kottiyoordevaswom.com',
        description: 'Vysakha Mahotsavam dates, pilgrim advisories, and official helpline details.',
      },
      {
        id: 'rajarajeshwara-src',
        category: 'Official Temple Portal',
        title: 'Rajarajeshwara Temple Taliparamba',
        url: 'https://rajarajeswaratemple.com',
        description: 'Darshan schedule, traditional dress code, and official enquiry desk.',
      },
    ],
    books: [
      {
        id: 'temples-of-kerala-s',
        title: 'Temples of Kerala (and District Monographs)',
        author: 'S. Jayashanker',
        publisher: 'Directorate of Census Operations, Kerala / Govt. of India',
        language: 'English',
        year: '1997 / 1999+',
        isbn: '978-81-7276-563-7',
        summary: 'Detailed architectural and historical documentation of Kerala’s Shaiva kshetrams.',
      },
      {
        id: 'aithihyamala-s',
        title: 'Aithihyamala: The Garland of Legends',
        author: 'Kottarathil Sankunni (trans. Leela James)',
        publisher: 'Hachette India',
        language: 'English / Malayalam',
        year: '2015',
        isbn: '978-93-5009-968-1',
        summary: 'Chronicles sacred stories of Vaikom, Ettumanoor, and Thrissur’s timeless Mahadeva tradition.',
      },
    ],
    hashtags: ['#OmNamahShivaya', '#Vadakkunnathan', '#Vaikom', '#Ettumanoor', '#Kottiyoor', '#Rajarajeshwara', '#KeralaTemples'],
    templates: [
      {
        id: 'shiva-directory',
        label: 'Shaiva Directory',
        category: 'Mahadeva Kshetrams',
        headline: {
          English: 'Five Great Shiva Temples of Kerala — Verified Contacts',
          Malayalam: 'കേരളത്തിലെ പ്രമുഖ ശിവക്ഷേത്രങ്ങളും ഔദ്യോഗിക വിവരങ്ങളും',
        },
        body: {
          English:
            'Explore Vadakkunnathan, Vaikom, Ettumanoor, Rajarajeshwara, and Kottiyoor Mahadeva temples with direct official office phones, festival heritage, and Devaswom Board portals.',
          Malayalam:
            'വടക്കുംനാഥൻ, വൈക്കം, ഏറ്റുമാനൂർ, രാജരാജേശ്വര, കൊട്ടിയൂർ മഹാദേവ ക്ഷേത്രങ്ങളുടെ ഔദ്യോഗിക ഫോൺ നമ്പറുകളും ഉത്സവ ചരിത്രവും ഒരിടത്ത്.',
        },
        defaultHashtags: ['#OmNamahShivaya', '#Vadakkunnathan', '#Kottiyoor', '#KeralaTemples'],
      },
      {
        id: 'shivaratri-post',
        label: 'Maha Shivaratri',
        category: 'Sacred Observance',
        headline: {
          English: 'Har Har Mahadeva — Pradosham & Maha Shivaratri Guide',
          Malayalam: 'ഹര ഹര മഹാദേവ — പ്രദോഷവും മഹാശിവരാത്രിയും',
        },
        body: {
          English:
            'Share verified temple contacts across Travancore, Cochin, and Malabar Devaswom Boards for Maha Shivaratri, Vaikathashtami, and Vysakha Mahotsavam.',
          Malayalam:
            'മഹാശിവരാത്രി, വൈക്കത്തഷ്ടമി, വൈശാഖ മഹോത്സവം എന്നിവയ്ക്ക് ഒരുങ്ങുന്ന ഭക്തജനങ്ങൾക്കായി ഔദ്യോഗിക ക്ഷേത്ര വിവരങ്ങൾ പങ്കുവെയ്ക്കൂ.',
        },
        defaultHashtags: ['#Vaikom', '#Ettumanoor', '#Rajarajeshwara', '#KeralaTemples'],
      },
    ],
    defaultDiscoveryQuery: 'Vadakkunnathan Kottiyoor Shiva Kerala',
    relatedPages: [
      { slug: 'muthappan', label: 'Sree Muthappan', note: 'Shiva–Vishnu harmony in North Malabar' },
      { slug: 'ganapathy', label: 'Maha Ganapathy', note: 'Kottarakkara, Pazhavangadi & Malliyoor' },
    ],
  },

  devi: {
    slug: 'devi',
    navLabel: 'Devi & Bhagavathi',
    wordmark: 'Devi Bhagavathi',
    pageTitle: 'Devi & Bhagavathi Amma — Kerala Shakta Temples & Guide',
    headerSummary: 'Chottanikkara · Attukal · Kodungallur · Muchilot Kavus',
    theme: {
      primary: '#881337',
      primaryHover: '#6B0F2B',
      secondary: '#A16207',
      cardStart: '#2A0814',
      cardMid: '#881337',
      cardEnd: '#1C050D',
      glowRgb: '217, 119, 6',
    },
    invocations: {
      English: 'Amme Narayana · Devi Narayana · Lakshmi Narayana · Bhadre Narayana',
      Malayalam: 'അമ്മേ നാരായണ · ദേവീ നാരായണ · ലക്ഷ്മീ നാരായണ · ഭദ്രേ നാരായണ',
      Tamil: 'அம்மே நாராயண · தேவீ நாராயண · பத்ரே நாராயண',
      Telugu: 'అమ్మే నారాయణ · దేవీ నారాయణ · భద్రే నారాయణ',
      Kannada: 'ಅಮ್ಮೇ ನಾರಾಯಣ · ದೇವೀ ನಾರಾಯಣ · ಭದ್ರೇ ನಾರಾಯಣ',
      Hindi: 'अम्मे नारायण · देवी नारायण · भद्रे नारायण',
      Marathi: 'अम्मे नारायण · देवी नारायण · भद्रे नारायण',
      Bengali: 'আম্মে নারায়ণ · দেবী নারায়ণ · ভদ্রে নারায়ণ',
      Gujarati: 'અમ્મે નારાયણ · દેવી નારાયણ · ભદ્રે નારાયણ',
      Odia: 'ଅମ୍ମେ ନାରାୟଣ · ଦେବୀ ନାରାୟଣ · ଭଦ୍ରେ ନାରାୟଣ',
      Punjabi: 'ਅੰਮੇ ਨਾਰਾਇਣ · ਦੇਵੀ ਨਾਰਾਇਣ · ਭਦ੍ਰੇ ਨਾਰਾਇਣ',
      Assamese: 'আম্মে নাৰায়ণ · দেৱী নাৰায়ণ · ভদ্ৰে নাৰায়ণ',
    },
    heroEyebrow: 'Shakta Heritage of Kerala',
    heroTitle: 'Devi & Bhagavathi Amma: Sacred Shrines, Pongala & Verified Directory',
    heroDescription:
      'Honoring the living Divine Mother across Kerala—from compassionate Rajarajeshwari at Chottanikkara to Attukal’s global Pongala gathering and Kodungallur Sree Kurumba Bhagavathi. For North Malabar’s 58 ancestral kavus, jump directly to the dedicated Muchilot Bhagavathi page.',
    heroImage: deviImg,
    heroImageAlt: 'Kerala Devi Bhagavathi temple sanctum porch lit by hanging brass lamps with deep crimson silk drapes, red hibiscus garlands, and marigold uruli',
    heroImageCaption: 'Devi sanctum threshold adorned with red hibiscus, brass uruli, kumkum, and flickering oil lamps.',
    cardBannerLine: 'AMME NARAYANA  ·  DEVI BHAGAVATHI KERALA',
    cardFooterLine: 'Chottanikkara · Attukal · Kodungallur · Muchilot Kavus',
    primaryPortalUrl: 'https://chottanikkarabhagavathy.org',
    primaryPortalLabel: 'chottanikkarabhagavathy.org',
    officialGuidanceTitle: 'Pongala, Navaratri & Official Booking Safety',
    officialGuidanceBody:
      'Use direct official temple websites and Cochin/Travancore Devaswom portals for Guruthi, Pongala guidelines, and Makam Thozhal notices. For North Malabar Muchilot Bhagavathi Perumkaliyattam, visit the dedicated Muchilot Sangam page.',
    guideKicker: 'Forms & Living Rituals',
    guideTitle: 'Sacred Manifestations of the Mother in Kerala',
    guideDescription:
      'Discover how serene wisdom, fierce protection, and community hospitality unite in Kerala’s Bhagavathi shrines.',
    guideGroups: ['All', 'Sacred Forms', 'Community Rituals', 'Major Festivals'],
    guideItems: [
      {
        number: 1,
        name: 'Rajarajeshwari',
        group: 'Sacred Forms',
        subtitle: 'Chottanikkara Melkavu',
        meaning:
          'Worshipped as Saraswati in the morning, Lakshmi at noon, and Durga in the evening—bestowing grace, clarity, and inner peace.',
      },
      {
        number: 2,
        name: 'Keezhkavu Bhadrakali',
        group: 'Sacred Forms',
        subtitle: 'Chottanikkara',
        meaning:
          'The protective lower sanctum beside the ancient pala tree where evening Guruthi offerings symbolize courage and removal of adversity.',
      },
      {
        number: 3,
        name: 'Attukal Devi',
        group: 'Sacred Forms',
        subtitle: 'Thiruvananthapuram',
        meaning:
          'Revered in the Kannaki legend as the righteous Mother of Trivandrum, drawing millions of women yearly for Attukal Pongala.',
      },
      {
        number: 4,
        name: 'Sree Kurumba',
        group: 'Sacred Forms',
        subtitle: 'Kodungallur, Thrissur',
        meaning:
          'Historic coastal Shakta seat known as the cradle of Bhadrakali worship and the centuries-old Kodungallur Bharani traditions.',
      },
      {
        number: 5,
        name: 'Muchilot Bhagavathi',
        group: 'Sacred Forms',
        subtitle: '58 North Malabar Kavus',
        meaning:
          'Beloved goddess of wisdom, compassion, and Annadanam celebrated across Kannur, Kasaragod, and Kozhikode (see dedicated Muchilot page).',
      },
      {
        number: 6,
        name: 'Pongala Offering',
        group: 'Community Rituals',
        subtitle: 'Earthen Pot Sweet Rice',
        meaning:
          'Open-air hearth offering of rice, jaggery, and coconut cooked in fresh earthen pots symbolizing collective equality and gratitude.',
      },
      {
        number: 7,
        name: 'Kalamezhuthu Pattu',
        group: 'Community Rituals',
        subtitle: 'Natural Pigment Art',
        meaning:
          'Five-color natural-powder floor drawing of the Goddess accompanied by rhythmic percussion and ancient ballad singing.',
      },
      {
        number: 8,
        name: 'Makam Thozhal & Navaratri',
        group: 'Major Festivals',
        subtitle: 'Chottanikkara & Vidyarambham',
        meaning:
          'Auspicious Makam darshan and Vijayadashami initiation into learning (Ezhuthiniruthu) celebrated in Devi temples across Kerala.',
      },
    ],
    governingBoardIds: ['cdb', 'tdb'],
    temples: [
      {
        id: 'chottanikkara',
        name: 'Chottanikkara Bhagavathy Temple',
        role: 'Devi Rajarajeshwari & Keezhkavu Bhadrakali',
        locality: 'Chottanikkara',
        district: 'Ernakulam',
        board: 'Cochin Devaswom Board',
        phones: ['0484-2711032', '0484-2713300', '+91 9188958013'],
        email: 'info@chottanikkarabhagavathy.org',
        website: 'https://chottanikkarabhagavathy.org',
        note: 'Pooja booking: +91 9188958013 · EO: eo@chottanikkarabhagavathy.org.',
      },
      {
        id: 'attukal',
        name: 'Attukal Bhagavathy Temple',
        role: 'Devi Bhadrakali (Kannaki tradition)',
        locality: 'Attukal',
        district: 'Thiruvananthapuram',
        board: 'Independent / Trust',
        phones: ['+91 471 2456456', '+91 471 2463130'],
        email: 'attukaltemple@gmail.com',
        website: 'https://www.attukal.org',
        note: 'Official Trust desk for Pongala and daily offerings.',
      },
      {
        id: 'kodungallur',
        name: 'Kodungallur Sree Kurumba Bhagavathy Temple',
        role: 'Sree Kurumba Bhagavathy (Bhadrakali)',
        locality: 'Kodungallur',
        district: 'Thrissur',
        board: 'Cochin Devaswom Board',
        phones: ['0480-2803061', '+91 9188958032'],
        website: 'https://kodungallursreekurumbabhagavathytemple.org',
      },
    ],
    sources: [
      {
        id: 'chottanikkara-src',
        category: 'Official Temple Portal',
        title: 'Chottanikkara Bhagavathy Temple',
        url: 'https://chottanikkarabhagavathy.org',
        description: 'Official pooja bookings, Makam Thozhal schedule, and Executive Officer contacts.',
      },
      {
        id: 'attukal-src',
        category: 'Official Trust Portal',
        title: 'Attukal Bhagavathy Temple Trust',
        url: 'https://www.attukal.org',
        description: 'Official Pongala schedule, trust contacts, and daily darshan notices.',
      },
      {
        id: 'kodungallur-src',
        category: 'Official Temple Portal',
        title: 'Kodungallur Sree Kurumba Bhagavathy Temple',
        url: 'https://kodungallursreekurumbabhagavathytemple.org',
        description: 'Official timings and Bharani festival announcements under Cochin Devaswom Board.',
      },
    ],
    books: [
      {
        id: 'temples-of-kerala-d',
        title: 'Temples of Kerala (Census of India Special Studies)',
        author: 'S. Jayashanker',
        publisher: 'Directorate of Census Operations, Kerala / Govt. of India',
        language: 'English',
        year: '1997 / 1999+',
        isbn: '978-81-7276-563-7',
        summary: 'Documents major Bhagavathi temples, kavu architecture, and seasonal Shakta rites across districts.',
      },
      {
        id: 'aithihyamala-d',
        title: 'Aithihyamala: The Garland of Legends',
        author: 'Kottarathil Sankunni (trans. Leela James)',
        publisher: 'Hachette India',
        language: 'English / Malayalam',
        year: '2015',
        isbn: '978-93-5009-968-1',
        summary: 'Preserves revered stories of Chottanikkara, Kodungallur, and Kerala’s Devi sanctuaries.',
      },
    ],
    hashtags: ['#Chottanikkara', '#AttukalPongala', '#Kodungallur', '#Bhagavathi', '#AmmeNarayana', '#KeralaTemples'],
    templates: [
      {
        id: 'devi-guide',
        label: 'Devi Heritage',
        category: 'Shakta Temples',
        headline: {
          English: 'Devi & Bhagavathi Temples of Kerala — Official Directory',
          Malayalam: 'കേരളത്തിലെ ദേവീ ഭഗവതി ക്ഷേത്രങ്ങളും ഔദ്യോഗിക വിവരങ്ങളും',
        },
        body: {
          English:
            'Official phone numbers and portals for Chottanikkara, Attukal, and Kodungallur Bhagavathy temples—plus direct access to all 58 Muchilot Kavus in North Malabar.',
          Malayalam:
            'ചോറ്റാനിക്കര, ആറ്റുകാൽ, കൊടുങ്ങല്ലൂർ ഭഗവതി ക്ഷേത്രങ്ങളുടെ ഔദ്യോഗിക ഫോൺ നമ്പറുകളും വെബ്സൈറ്റുകളും, വടക്കൻ മലബാറിലെ 58 മുച്ചിലോട്ട് കാവുകളുടെ വിവരങ്ങളും.',
        },
        defaultHashtags: ['#Chottanikkara', '#AttukalPongala', '#Kodungallur', '#KeralaTemples'],
      },
    ],
    defaultDiscoveryQuery: 'Chottanikkara Attukal Bhagavathy',
    relatedPages: [
      { slug: 'muchilot', label: 'Muchilot Bhagavathi Amma', note: '58 documented kavus & live community forum' },
      { slug: 'muthappan', label: 'Sree Muthappan', note: 'North Malabar Theyyam heritage' },
    ],
  },

  subrahmanya: {
    slug: 'subrahmanya',
    navLabel: 'Subrahmanya',
    wordmark: 'Sree Subrahmanya',
    pageTitle: 'Lord Subrahmanya (Murugan) — Kerala Temples & Sacred Guide',
    headerSummary: 'Haripad (Dakshina Palani) · Peralassery · Thaipooyam & Kavadi',
    theme: {
      primary: '#0F5257',
      primaryHover: '#0A3B3F',
      secondary: '#B45309',
      cardStart: '#082629',
      cardMid: '#0F5257',
      cardEnd: '#061C1E',
      glowRgb: '217, 119, 6',
    },
    invocations: {
      English: 'Om Saravanabhavaya Namah · Vel Vel Muruga',
      Malayalam: 'ഓം ശരവണഭവായ നമഃ · വേൽ വേൽ മുരുകാ',
      Tamil: 'ஓம் சரவணபவாய நமஹ · வெற்றி வேல் முருகனுக்கு அரோகரா',
      Telugu: 'ఓం శరవణభవాయ నమః · వేల్ వేల్ మురుగా',
      Kannada: 'ಓಂ ಶರವಣಭವಾಯ ನಮಃ · ವೇಲ್ ವೇಲ್ ಮುರುಗಾ',
      Hindi: 'ॐ शरवणभवाय नमः · वेल वेल मुरुगा',
      Marathi: 'ॐ शरवणभवाय नमः · वेल वेल मुरुगा',
      Bengali: 'ওঁ শরবণভবায় নমঃ · ভেল ভেল মুরুগা',
      Gujarati: 'ૐ શરવણભવાય નમઃ · વેલ વેલ મુરુગા',
      Odia: 'ଓଁ ଶରବଣଭବାୟ ନମଃ · ବେଲ ବେଲ ମୁରୁଗା',
      Punjabi: 'ਓਂ ਸ਼ਰਵਣਭਵਾਯ ਨਮਃ · ਵੇਲ ਵੇਲ ਮੁਰੁਗਾ',
      Assamese: 'ওঁ শৰৱণভৱায় নমঃ · ভেল ভেল মুৰুগা',
    },
    heroEyebrow: 'Skanda & Murugan Heritage in Kerala',
    heroTitle: 'Lord Subrahmanya: Dakshina Palani, Kavadi & Verified Contacts',
    heroDescription:
      'Discover Kerala’s revered Lord Subrahmanya sanctuaries—anchored by Haripad, celebrated as Dakshina Palani, and Kannur’s sacred Peralassery temple pond—with official contacts, Thaipooyam heritage, and outreach tools.',
    heroImage: subrahmanyaImg,
    heroImageAlt: 'Morning sunlight at a Kerala Lord Subrahmanya temple courtyard featuring a gleaming brass peacock flagstaff, carved teak pillars, and teal-gold festival bunting',
    heroImageCaption: 'Morning rays on the brass peacock flagstaff and marigold offerings at a Kerala Subrahmanya shrine.',
    cardBannerLine: 'OM SARAVANABHAVAYA NAMAH  ·  VEL VEL MURUGA',
    cardFooterLine: 'Haripad · Peralassery · Thaipooyam · Skanda Sasthi',
    primaryPortalUrl: 'https://www.peralasserytemple.in',
    primaryPortalLabel: 'peralasserytemple.in',
    officialGuidanceTitle: 'Thaipooyam, Skanda Sasthi & Official Offerings',
    officialGuidanceBody:
      'Confirm Kavadi schedules, Panchamritham offerings, and Mutharukkal bookings directly through Haripad’s temple office (TDB) and Peralassery’s official website.',
    guideKicker: 'Vel, Grace & Wisdom',
    guideTitle: 'Core Symbols & Observances of Lord Subrahmanya',
    guideDescription:
      'Explore the luminous symbolism and pilgrimage traditions uniting devotees of Subrahmanya across Kerala and Tamil Nadu.',
    guideGroups: ['All', 'Sacred Symbols', 'Rituals & Festivals'],
    guideItems: [
      {
        number: 1,
        name: 'Shadakshara Mantra',
        group: 'Sacred Symbols',
        subtitle: 'Sa-Ra-Va-Na-Bha-Va',
        meaning:
          'Six-syllable sacred invocation celebrating clarity of intellect, fearlessness, and unwavering devotion.',
      },
      {
        number: 2,
        name: 'The Sacred Vel',
        group: 'Sacred Symbols',
        subtitle: 'Jnana Shakti',
        meaning:
          'The lance bestowed by Parvati Devi symbolizing piercing wisdom—sharp, deep, and broad—that dissolves ignorance.',
      },
      {
        number: 3,
        name: 'Mayura (Peacock)',
        group: 'Sacred Symbols',
        subtitle: 'Divine Vahana',
        meaning:
          'Graceful peacock standing beneath the temple flagstaff symbolizing transformed pride and joyful harmony.',
      },
      {
        number: 4,
        name: 'Haripad — Dakshina Palani',
        group: 'Rituals & Festivals',
        subtitle: 'Alappuzha District',
        meaning:
          'Among Kerala’s oldest Subrahmanya temples, revered for Avani Tiruvonam, Markazhi Tiruvathira, and Thaipooyam Kavadiyatam.',
      },
      {
        number: 5,
        name: 'Peralassery Stepwell',
        group: 'Rituals & Festivals',
        subtitle: 'Kannur District',
        meaning:
          'Famous for its architectural stepped pond and the beloved hen’s-egg offering tradition honoring the bond with Nagaraja.',
      },
      {
        number: 6,
        name: 'Thaipooyam & Skanda Sasthi',
        group: 'Rituals & Festivals',
        subtitle: 'Annual Observances',
        meaning:
          'Devotees carry sandalwood, milk, and peacock-feather kavadis while fasting on Sasthi to cultivate humility and inner discipline.',
      },
    ],
    governingBoardIds: ['tdb', 'mdb'],
    temples: [
      {
        id: 'haripad',
        name: 'Haripad Sree Subrahmanya Swamy Temple',
        role: 'Lord Subrahmanya (Dakshina Palani)',
        locality: 'Haripad',
        district: 'Alappuzha',
        board: 'Travancore Devaswom Board',
        phones: ['+91 479 2410690'],
        email: 'admin@haripadsubrahmanyaswamytemple.com',
        website: 'https://travancoredevaswomboard.org',
        note: 'Verify special festival timings directly with temple office.',
      },
      {
        id: 'peralassery',
        name: 'Peralassery Sree Subrahmanya Temple',
        role: 'Lord Subrahmanya (with Serpent shrine)',
        locality: 'Peralassery',
        district: 'Kannur',
        board: 'Malabar Devaswom Board',
        phones: ['+91 497 2827601'],
        website: 'https://www.peralasserytemple.in',
        note: 'Renowned for its historic architectural stepped pond.',
      },
    ],
    sources: [
      {
        id: 'peralassery-src',
        category: 'Official Temple Portal',
        title: 'Peralassery Sree Subrahmanya Temple',
        url: 'https://www.peralasserytemple.in',
        description: 'Official timings, offerings, and contact information.',
      },
      {
        id: 'kerala-tourism-haripad',
        category: 'Government Reference',
        title: 'Kerala Tourism — Haripad Temple',
        url: 'https://www.keralatourism.org',
        description: 'State heritage directory confirming Haripad office contacts and festival seasons.',
      },
    ],
    books: [
      {
        id: 'temples-of-kerala-sub',
        title: 'Temples of Kerala (Census of India Special Studies)',
        author: 'S. Jayashanker',
        publisher: 'Directorate of Census Operations, Kerala / Govt. of India',
        language: 'English',
        year: '1997 / 1999+',
        isbn: '978-81-7276-563-7',
        summary: 'Documents Subrahmanya shrines across Alappuzha, Kottayam, and North Malabar.',
      },
      {
        id: 'aithihyamala-sub',
        title: 'Aithihyamala: The Garland of Legends',
        author: 'Kottarathil Sankunni (trans. Leela James)',
        publisher: 'Hachette India',
        language: 'English / Malayalam',
        year: '2015',
        isbn: '978-93-5009-968-1',
        summary: 'Classic narratives preserving Kerala’s beloved temple legends and devotion.',
      },
    ],
    hashtags: ['#Saravanabhava', '#Haripad', '#Peralassery', '#Thaipooyam', '#Murugan', '#KeralaTemples'],
    templates: [
      {
        id: 'sub-guide',
        label: 'Thaipooyam & Temples',
        category: 'Subrahmanya Heritage',
        headline: {
          English: 'Haripad & Peralassery Subrahmanya Temples — Official Contacts',
          Malayalam: 'ഹരിപ്പാട്, പെരളശ്ശേരി സുബ്രഹ്മണ്യ ക്ഷേത്ര വിവരങ്ങൾ',
        },
        body: {
          English:
            'Om Saravanabhavaya Namah. Save verified official phone numbers, portals, and festival traditions for Haripad (Dakshina Palani) and Peralassery.',
          Malayalam:
            'ഓം ശരവണഭവായ നമഃ. ദക്ഷിണ പഴനി ഹരിപ്പാടും പെരളശ്ശേരി സുബ്രഹ്മണ്യ ക്ഷേത്രത്തിന്റെയും ഔദ്യോഗിക വിവരങ്ങൾ പങ്കുവെയ്ക്കൂ.',
        },
        defaultHashtags: ['#Saravanabhava', '#Haripad', '#Peralassery', '#Thaipooyam'],
      },
    ],
    defaultDiscoveryQuery: 'Haripad Peralassery Subrahmanya',
    relatedPages: [
      { slug: 'ganapathy', label: 'Maha Ganapathy', note: 'Brother deity & auspicious beginnings' },
      { slug: 'nagaraja', label: 'Lord Nagaraja', note: 'Mannarasala serpent grove nearby Haripad' },
    ],
  },

  ganapathy: {
    slug: 'ganapathy',
    navLabel: 'Maha Ganapathy',
    wordmark: 'Maha Ganapathy',
    pageTitle: 'Lord Maha Ganapathy — Kerala Temples & Sacred Guide',
    headerSummary: 'Kottarakkara · Pazhavangadi · Malliyoor · Unniyappam',
    theme: {
      primary: '#9A3412',
      primaryHover: '#7C2D12',
      secondary: '#A16207',
      cardStart: '#2D1006',
      cardMid: '#9A3412',
      cardEnd: '#1E0A04',
      glowRgb: '245, 158, 11',
    },
    invocations: {
      English: 'Om Gam Ganapataye Namah · Vakratunda Mahakaya',
      Malayalam: 'ഓം ഗം ഗണപതയേ നമഃ · വിഘ്നേശ്വരായ നമഃ',
      Tamil: 'ஓம் கம் கணபதயே நமஹ · விநாயகர் துணை',
      Telugu: 'ఓం గం గణపతయే నమః · విఘ్నేశ్వరాయ నమః',
      Kannada: 'ಓಂ ಗಂ ಗಣಪತಯೇ ನಮಃ · ವಿಘ್ನೇಶ್ವರಾಯ ನಮಃ',
      Hindi: 'ॐ गं गणपतये नमः · वक्रतुण्ड महाकाय',
      Marathi: 'ॐ गं गणपतये नमः · गणपती बाप्पा मोरया',
      Bengali: 'ওঁ গং গণপতয়ে নমঃ · বিঘ্নেশ্বরায় নমঃ',
      Gujarati: 'ૐ ગં ગણપતયે નમઃ · વિઘ્નેશ્વરాయ નમઃ',
      Odia: 'ଓଁ ଗଂ ଗଣପତୟେ ନମଃ · ବିଘ୍ନେଶ୍ୱରାୟ ନମଃ',
      Punjabi: 'ਓਂ ਗੰ ਗਣਪਤਯੇ ਨਮਃ · ਵਿਘਨੇਸ਼ਵਰਾਯ ਨਮਃ',
      Assamese: 'ওঁ গং গণপতয়ে নਮঃ · বিঘ্নেশ্বৰায় নমঃ',
    },
    heroEyebrow: 'Vighneswara Heritage of Kerala',
    heroTitle: 'Lord Maha Ganapathy: Unniyappam, Ramanattam & Verified Contacts',
    heroDescription:
      'Every auspicious journey in Kerala begins with a prayer to Ganapathy. Explore Kottarakkara Maha Ganapathy, Pazhavangadi in Thiruvananthapuram, Malliyoor’s Vaishnava Ganapathy tradition, and Kasaragod’s historic Madhur shrine.',
    heroImage: ganapathyImg,
    heroImageAlt: 'Traditional Kerala Maha Ganapathy temple altar with golden unniyappam sweets in a hammered brass vessel, red hibiscus, durva grass, and glowing oil lamp',
    heroImageCaption: 'Early morning offering of warm golden unniyappam, red hibiscus, and durva grass beside the sanctum lamp.',
    cardBannerLine: 'OM GAM GANAPATAYE NAMAH  ·  KERALA',
    cardFooterLine: 'Kottarakkara · Pazhavangadi · Malliyoor · Madhur',
    primaryPortalUrl: 'https://www.pazhavangaditemple.com',
    primaryPortalLabel: 'pazhavangaditemple.com',
    officialGuidanceTitle: 'Ganapathy Homam, Unniyappam & Official Desks',
    officialGuidanceBody:
      'Always book Ashtadravya Ganapathy Homam, Appam/Unniyappam, and breaking-of-coconut offerings directly through each temple’s official website or Travancore Devaswom Board office.',
    guideKicker: 'Offerings & Sacred Lore',
    guideTitle: 'Kerala’s Beloved Ganapathy Traditions',
    guideDescription:
      'Explore the culinary, artistic, and devotional hallmarks cherished across Kerala’s Maha Ganapathy shrines.',
    guideGroups: ['All', 'Major Traditions', 'Sacred Offerings'],
    guideItems: [
      {
        number: 1,
        name: 'Kottarakkara Unniyappam',
        group: 'Sacred Offerings',
        subtitle: 'Kollam District',
        meaning:
          'Prepared continuously in traditional bronze kettles using rice, jaggery, banana, and ghee—one of Kerala’s most celebrated temple prasadams.',
      },
      {
        number: 2,
        name: 'Ramanattam Heritage',
        group: 'Major Traditions',
        subtitle: 'Birthplace of Kathakali',
        meaning:
          'Kottarakkara is cherished across cultural history as the birthplace of Ramanattam, the royal dance-drama that evolved into classical Kathakali.',
      },
      {
        number: 3,
        name: 'Pazhavangadi Narikela',
        group: 'Sacred Offerings',
        subtitle: 'Thiruvananthapuram',
        meaning:
          'Devotees break consecrated coconuts (Thenga Udakkal) on the granite stone outside Pazhavangadi to dissolve inner and outer obstacles.',
      },
      {
        number: 4,
        name: 'Malliyoor Vaishnava Ganapathy',
        group: 'Major Traditions',
        subtitle: 'Kottayam District',
        meaning:
          'Distinctive seated posture holding baby Krishna on His lap, revered by devotees for education, music, and harmony in families.',
      },
      {
        number: 5,
        name: 'Madhur Three-Tier Srikovil',
        group: 'Major Traditions',
        subtitle: 'Kasaragod District',
        meaning:
          'Architectural gem with distinctive copper-clad curved tiers dedicated to Madanantheswara and Siddhivinayaka alongside the Madhuvahini river.',
      },
      {
        number: 6,
        name: 'Ashtadravya Homam',
        group: 'Sacred Offerings',
        subtitle: 'Eight Sacred Ingredients',
        meaning:
          'Traditional dawn fire ritual offering modakam, coconut, sugarcane, parched rice, banana, sesame, jaggery, and ghee before new beginnings.',
      },
    ],
    governingBoardIds: ['tdb', 'mdb'],
    temples: [
      {
        id: 'kottarakkara',
        name: 'Kottarakkara Sree Mahaganapathy Temple',
        role: 'Lord Maha Ganapathy & Lord Shiva',
        locality: 'Kottarakkara',
        district: 'Kollam',
        board: 'Travancore Devaswom Board',
        phones: ['0474-2457200'],
        website: 'https://travancoredevaswomboard.org',
        note: 'Celebrated for Unniyappam offering & Ramanattam heritage.',
      },
      {
        id: 'pazhavangadi',
        name: 'Pazhavangadi Sree Maha Ganapathy Temple',
        role: 'Lord Maha Ganapathy (Right-trunk form)',
        locality: 'East Fort',
        district: 'Thiruvananthapuram',
        board: 'Independent / Trust',
        phones: ['+91 471 2461929'],
        website: 'https://www.pazhavangaditemple.com',
        note: 'Adjacent to Sree Padmanabhaswamy Temple.',
      },
      {
        id: 'malliyoor',
        name: 'Malliyoor Sree Maha Ganapathy Temple',
        role: 'Vaishnava Ganapathy (with Balakrishna)',
        locality: 'Kuruppanthara',
        district: 'Kottayam',
        board: 'Independent / Trust',
        phones: ['+91 6282 671793'],
        website: 'https://malliyoortemple.com',
      },
      {
        id: 'madhur',
        name: 'Madhur Sree Madanantheswara Siddhivinayaka Temple',
        role: 'Lord Shiva & Siddhivinayaka',
        locality: 'Madhur',
        district: 'Kasaragod',
        board: 'Malabar Devaswom Board',
        phones: ['+91 471 2321132'],
        website: 'https://www.keralatourism.org',
        note: 'General tourism facilitation number; contact Malabar DB (+91 495 2367735) for board notices.',
      },
    ],
    sources: [
      {
        id: 'pazhavangadi-src',
        category: 'Official Temple Portal',
        title: 'Pazhavangadi Maha Ganapathy Temple',
        url: 'https://www.pazhavangaditemple.com',
        description: 'Official timings, offerings, and East Fort temple contact details.',
      },
      {
        id: 'malliyoor-src',
        category: 'Official Temple Portal',
        title: 'Malliyoor Sree Maha Ganapathy Temple',
        url: 'https://malliyoortemple.com',
        description: 'Official portal for darshan timings, festivals, and homam information.',
      },
    ],
    books: [
      {
        id: 'temples-of-kerala-g',
        title: 'Temples of Kerala (Census of India Special Studies)',
        author: 'S. Jayashanker',
        publisher: 'Directorate of Census Operations, Kerala / Govt. of India',
        language: 'English',
        year: '1997 / 1999+',
        isbn: '978-81-7276-563-7',
        summary: 'Documents iconic Ganapathy temples from Kasaragod’s Madhur to Kollam’s Kottarakkara.',
      },
      {
        id: 'aithihyamala-g',
        title: 'Aithihyamala: The Garland of Legends',
        author: 'Kottarathil Sankunni (trans. Leela James)',
        publisher: 'Hachette India',
        language: 'English / Malayalam',
        year: '2015',
        isbn: '978-93-5009-968-1',
        summary: 'Includes beloved stories connected to Kottarakkara and classical Kerala temple lore.',
      },
    ],
    hashtags: ['#MahaGanapathy', '#Kottarakkara', '#Pazhavangadi', '#Malliyoor', '#Madhur', '#KeralaTemples'],
    templates: [
      {
        id: 'ganapathy-guide',
        label: 'Auspicious Start',
        category: 'Ganapathy Heritage',
        headline: {
          English: 'Four Iconic Ganapathy Temples of Kerala — Official Contacts',
          Malayalam: 'കേരളത്തിലെ പ്രമുഖ ഗണപതി ക്ഷേത്രങ്ങളും ഔദ്യോഗിക വിവരങ്ങളും',
        },
        body: {
          English:
            'Om Gam Ganapataye Namah. Verified office contacts for Kottarakkara, Pazhavangadi, Malliyoor, and Madhur temples.',
          Malayalam:
            'ഓം ഗം ഗണപതയേ നമഃ. കൊട്ടാരക്കര, പഴവങ്ങാടി, മള്ളിയൂർ, മധൂർ മഹാഗണപതി ക്ഷേത്രങ്ങളുടെ ഔദ്യോഗിക വിവരങ്ങൾ.',
        },
        defaultHashtags: ['#MahaGanapathy', '#Kottarakkara', '#Pazhavangadi', '#KeralaTemples'],
      },
    ],
    defaultDiscoveryQuery: 'Kottarakkara Pazhavangadi Ganapathy',
    relatedPages: [
      { slug: 'shiva', label: 'Lord Shiva', note: 'Vadakkunnathan, Vaikom & Ettumanoor' },
      { slug: 'subrahmanya', label: 'Lord Subrahmanya', note: 'Haripad & Peralassery' },
    ],
  },

  rama: {
    slug: 'rama',
    navLabel: 'Rama & Nalambalam',
    wordmark: 'Sree Rama Nalambalam',
    pageTitle: 'Sree Rama & The Nalambalam — Kerala Pilgrimage Guide & Contacts',
    headerSummary: 'Triprayar · Koodalmanikyam · Moozhikkulam · Payammal',
    theme: {
      primary: '#312E81',
      primaryHover: '#232063',
      secondary: '#92400E',
      cardStart: '#141236',
      cardMid: '#312E81',
      cardEnd: '#0E0D26',
      glowRgb: '217, 119, 6',
    },
    invocations: {
      English: 'Sri Rama Jaya Rama Jaya Jaya Rama · Nalambala Darshanam',
      Malayalam: 'ശ്രീരാമ ജയരാമ ജയജയ രാമ · നാലമ്പല ദർശനം',
      Tamil: 'ஸ்ரீ ராம ஜெய ராம ஜெய ஜெய ராமா',
      Telugu: 'శ్రీ రామ జయ రామ జయ జయ రామ',
      Kannada: 'ಶ್ರೀ ರಾಮ ಜಯ ರಾಮ ಜಯ ಜಯ ರಾಮ',
      Hindi: 'श्री राम जय राम जय जय राम',
      Marathi: 'श्री राम जय राम जय जय राम',
      Bengali: 'শ্রী রাম জয় রাম জয় জয় রাম',
      Gujarati: 'શ્રી રામ જય રામ જય જય રામ',
      Odia: 'ଶ୍ରୀ ରାମ ଜୟ ରାମ ଜୟ ଜୟ ରାମ',
      Punjabi: 'ਸ਼੍ਰੀ ਰਾਮ ਜਯ ਰਾਮ ਜਯ ਜਯ ਰਾਮ',
      Assamese: 'শ্ৰী ৰਾਮ জয় ৰਾਮ জয় জয় ৰਾਮ',
    },
    heroEyebrow: 'Karkidakam Ramayana Pilgrimage',
    heroTitle: 'Sree Rama & The Four Nalambalam Brothers of Kerala',
    heroDescription:
      'Every monsoon month of Karkidakam, devotees across Kerala complete the sacred single-day Nalambalam pilgrimage across the four brother shrines: Triprayar (Rama), Koodalmanikyam (Bharata), Thirumoozhikkulam (Lakshmana), and Payammal (Shatrughna).',
    heroImage: keralaTemplesImg,
    heroImageAlt: 'Twilight courtyard of a classic Kerala river-valley temple representing the sacred Nalambalam pilgrimage circuit',
    heroImageCaption: 'Sacred copper-clad srikovil and brass lamp courtyard echoing Kerala’s timeless Ramayana Masam.',
    cardBannerLine: 'SRI RAMA JAYA RAMA JAYA JAYA RAMA  ·  NALAMBALAM',
    cardFooterLine: 'Triprayar · Koodalmanikyam · Moozhikkulam · Payammal',
    primaryPortalUrl: 'https://triprayarsreeramaswamytemple.org',
    primaryPortalLabel: 'triprayarsreeramaswamytemple.org',
    officialGuidanceTitle: 'Order of the Single-Day Nalambalam Circuit',
    officialGuidanceBody:
      'Tradition recommends visiting Triprayar first at dawn (before noon), followed by Koodalmanikyam (Bharata), Thirumoozhikkulam (Lakshmana), and concluding at Payammal (Shatrughna) before evening deeparadhana. Confirm queue timings directly with each temple during Karkidakam.',
    guideKicker: 'The Four Sacred Stops',
    guideTitle: 'Pilgrimage Sequence & Ramayana Masam',
    guideDescription:
      'Walk step-by-step through the four brother shrines and timeless Kerala Ramayana practices.',
    guideGroups: ['All', 'Four Shrines', 'Ramayana Observances'],
    guideItems: [
      {
        number: 1,
        name: 'Triprayar — Sree Rama',
        group: 'Four Shrines',
        subtitle: 'Stop 01 · Thrissur',
        meaning:
          'Riverbank kshetram on the Theevra river where devotees begin at dawn. Known for the Vedi Vazhipadu (symbolic firecracker offering) and feeding sacred river fish (Meenootu).',
      },
      {
        number: 2,
        name: 'Koodalmanikyam — Bharata',
        group: 'Four Shrines',
        subtitle: 'Stop 02 · Irinjalakuda',
        meaning:
          'Rare grand temple uniquely dedicated to Lord Bharata (Sangameswara), celebrated for its spotless lotus offerings and serene courtyard tank.',
      },
      {
        number: 3,
        name: 'Thirumoozhikkulam — Lakshmana',
        group: 'Four Shrines',
        subtitle: 'Stop 03 · Ernakulam',
        meaning:
          'Ancient Divya Desam shrine beside the Chalakudy river honoring Lakshmana’s steadfast brotherhood and humility.',
      },
      {
        number: 4,
        name: 'Payammal — Shatrughna',
        group: 'Four Shrines',
        subtitle: 'Stop 04 · Thrissur',
        meaning:
          'Tranquil village shrine concluding the four-brother circuit, known for Sudarshana Pushpanjali and peaceful evening deeparadhana.',
      },
      {
        number: 5,
        name: 'Adhyatma Ramayanam',
        group: 'Ramayana Observances',
        subtitle: 'Ezhuthachan’s Classic',
        meaning:
          'Read aloud every evening throughout the monsoon month of Karkidakam in homes and temples across Kerala, turning rain-swept evenings into sacred reflection.',
      },
      {
        number: 6,
        name: 'Karkidakam Harmony',
        group: 'Ramayana Observances',
        subtitle: 'Monsoon Renewal',
        meaning:
          'Combines Ramayana chanting, wholesome Ayurvedic karkidaka kanji, and pilgrimage gratitude for family unity and peace.',
      },
    ],
    governingBoardIds: ['cdb', 'tdb'],
    temples: [
      {
        id: 'triprayar',
        name: 'Triprayar Sree Rama Temple',
        role: 'Stop 01 · Lord Sree Rama',
        locality: 'Triprayar',
        district: 'Thrissur',
        board: 'Cochin Devaswom Board',
        phones: ['0487-2391375', '0487-2331124'],
        website: 'https://triprayarsreeramaswamytemple.org',
      },
      {
        id: 'koodalmanikyam',
        name: 'Koodalmanikyam Temple',
        role: 'Stop 02 · Lord Bharata (Sangameswara)',
        locality: 'Irinjalakuda',
        district: 'Thrissur',
        board: 'Independent / Trust',
        phones: ['+91 480 2826631', '+91 99617 44111', '+91 99617 44222'],
        website: 'https://www.koodalmanikyam.com',
        note: 'Manager contact: +91 99617 44222.',
      },
      {
        id: 'moozhikkulam',
        name: 'Thirumoozhikkulam Sree Lakshmana Perumal Temple',
        role: 'Stop 03 · Lord Lakshmana (Divya Desam)',
        locality: 'Moozhikkulam',
        district: 'Ernakulam',
        board: 'Travancore Devaswom Board',
        phones: ['+91 484 2470374', '+91 9188911686', '+91 8301882855'],
        website: 'https://travancoredevaswomboard.org',
      },
      {
        id: 'payammal',
        name: 'Payammal Sree Shatrughna Swamy Temple',
        role: 'Stop 04 · Lord Shatrughna',
        locality: 'Payammal',
        district: 'Thrissur',
        board: 'Cochin Devaswom Board',
        phones: ['+91 480 2864500', '+91 9446571668'],
        email: 'payammalsathrughnatemple@gmail.com',
      },
    ],
    sources: [
      {
        id: 'triprayar-src',
        category: 'Official Temple Portal',
        title: 'Triprayar Sree Rama Temple',
        url: 'https://triprayarsreeramaswamytemple.org',
        description: 'Official timings, offerings, and Cochin Devaswom Board contact numbers.',
      },
      {
        id: 'koodalmanikyam-src',
        category: 'Official Temple Portal',
        title: 'Koodalmanikyam Devaswom',
        url: 'https://www.koodalmanikyam.com',
        description: 'Direct portal for Irinjalakuda Bharata temple darshan, festivals, and manager desk.',
      },
    ],
    books: [
      {
        id: 'adhyatma-ramayanam',
        title: 'Adhyatma Ramayanam Kilippattu',
        author: 'Thunchathu Ramanujan Ezhuthachan',
        publisher: 'Classical Malayalam (Multiple Editions)',
        language: 'Malayalam',
        year: '16th Century CE',
        summary:
          'The foundational devotional epic read throughout Kerala during Karkidakam (Ramayana Masam), shaping modern Malayalam literature and bhakti.',
      },
      {
        id: 'temples-of-kerala-r',
        title: 'Temples of Kerala (Census of India Special Studies)',
        author: 'S. Jayashanker',
        publisher: 'Directorate of Census Operations, Kerala / Govt. of India',
        language: 'English',
        year: '1997 / 1999+',
        isbn: '978-81-7276-563-7',
        summary: 'Documents Thrissur and Ernakulam Nalambalam complexes in full architectural detail.',
      },
    ],
    hashtags: ['#Nalambalam', '#Triprayar', '#Koodalmanikyam', '#Moozhikkulam', '#Payammal', '#RamayanaMasam'],
    templates: [
      {
        id: 'nalambalam-plan',
        label: 'Nalambalam Guide',
        category: 'Pilgrimage Circuit',
        headline: {
          English: 'Complete Nalambalam Directory — All 4 Verified Temple Contacts',
          Malayalam: 'നാലമ്പല ദർശനം — 4 ക്ഷേത്രങ്ങളുടെയും ഔദ്യോഗിക ഫോൺ നമ്പറുകൾ',
        },
        body: {
          English:
            'Plan your sacred Karkidakam Nalambalam journey with direct verified contacts for Triprayar, Koodalmanikyam, Thirumoozhikkulam, and Payammal.',
          Malayalam:
            'കർക്കടക മാസ നാലമ്പല ദർശനത്തിനായി തൃപ്രയാർ, കൂടൽമാണിക്യം, തിരുമൂഴിക്കുളം, പായമ്മൽ ക്ഷേത്രങ്ങളുടെ ഔദ്യോഗിക വിവരങ്ങൾ.',
        },
        defaultHashtags: ['#Nalambalam', '#Triprayar', '#Koodalmanikyam', '#RamayanaMasam'],
      },
    ],
    defaultDiscoveryQuery: 'Nalambalam Triprayar Koodalmanikyam',
    relatedPages: [
      { slug: 'vishnu', label: 'Vishnu & Krishna', note: 'Guruvayur, Padmanabhaswamy & Ambalappuzha' },
      { slug: 'ayyappa', label: 'Swamy Ayyappa', note: 'Sabarimala pilgrimage guide' },
    ],
  },

  nagaraja: {
    slug: 'nagaraja',
    navLabel: 'Nagaraja',
    wordmark: 'Sree Nagaraja',
    pageTitle: 'Lord Nagaraja (Mannarasala) — Sacred Groves & Verified Contacts',
    headerSummary: 'Mannarasala · Sarpakavu Conservation · Ayilyam Mahotsavam',
    theme: {
      primary: '#1F4D36',
      primaryHover: '#163827',
      secondary: '#A16207',
      cardStart: '#0D2117',
      cardMid: '#1F4D36',
      cardEnd: '#091810',
      glowRgb: '217, 119, 6',
    },
    invocations: {
      English: 'Om Nagarajaya Namah · Ananta Vasuki Takshaka',
      Malayalam: 'ഓം നാഗരാജായ നമഃ · മണ്ണാറശാല ശ്രീ നാഗരാജാവ്',
      Tamil: 'ஓம் நாகராஜாய நமஹ',
      Telugu: 'ఓం నాగరాజాయ నమః',
      Kannada: 'ಓಂ ನಾಗರಾಜಾಯ ನಮಃ',
      Hindi: 'ॐ नागराजाय नमः',
      Marathi: 'ॐ नागराजाय नमः',
      Bengali: 'ওঁ নাগરાજায় নমঃ',
      Gujarati: 'ૐ નાગરાજાય નમઃ',
      Odia: 'ଓଁ ନାଗରାଜାୟ ନମଃ',
      Punjabi: 'ਓਂ ਨਾਗਰਾਜਾਯ ਨਮਃ',
      Assamese: 'ওঁ নাগৰাজায় নমঃ',
    },
    heroEyebrow: 'Living Ecological Heritage of Kerala',
    heroTitle: 'Lord Nagaraja: Mannarasala’s Sacred Groves & Ayilyam Tradition',
    heroDescription:
      'Preserving Kerala’s ancient reverence for forest biodiversity and harmony with nature. Explore Mannarasala Sree Nagaraja Temple near Haripad, its revered Valiya Amma tradition, Uruli Kamazhthal offering, and verified official contacts.',
    heroImage: forestGroveImg,
    heroImageAlt: 'Misty sacred forest grove in Kerala at dawn evoking ancient ecological sarpakavu sanctuaries',
    heroImageCaption: 'Sacred forest groves (sarpakavus) protect native medicinal flora, rainwater, and timeless biodiversity.',
    cardBannerLine: 'OM NAGARAJAYA NAMAH  ·  MANNARASALA KERALA',
    cardFooterLine: 'Sarpakavu Ecology · Ayilyam · Uruli Kamazhthal',
    primaryPortalUrl: 'https://mannarasala.org',
    primaryPortalLabel: 'mannarasala.org',
    officialGuidanceTitle: 'Official Mannarasala Contacts & Eco-Respect',
    officialGuidanceBody:
      'Use Mannarasala’s direct official website, temple office phones, or message-only WhatsApp desk for darshan times and Ayilyam arrangements. Keep sacred groves quiet, clean, and plastic-free.',
    guideKicker: 'Ecology & Tradition',
    guideTitle: 'Core Pillars of Kerala’s Serpent-Grove Heritage',
    guideDescription:
      'Discover how devotion to Nagaraja safeguards both ancestral harmony and native Western Ghats ecology.',
    guideGroups: ['All', 'Mannarasala Traditions', 'Ecological Stewardship'],
    guideItems: [
      {
        number: 1,
        name: 'Valiya Amma Priestess',
        group: 'Mannarasala Traditions',
        subtitle: 'Unique Matrilineal Lineage',
        meaning:
          'At Mannarasala, principal rites are presided over by the eldest married woman of the ancestral Illam, revered as Valiya Amma.',
      },
      {
        number: 2,
        name: 'Uruli Kamazhthal',
        group: 'Mannarasala Traditions',
        subtitle: 'Vow of Gratitude',
        meaning:
          'Devotees seeking blessings for children and family well-being offer an inverted bronze vessel (uruli) which is later turned upright in thanksgiving.',
      },
      {
        number: 3,
        name: 'Ayilyam Mahotsavam',
        group: 'Mannarasala Traditions',
        subtitle: 'Kanni, Thulam & Kumbham',
        meaning:
          'Auspicious Ayilyam star festivals draw lakhs of devotees to Mannarasala for sacred processions, turmeric (manjal) offerings, and blessings.',
      },
      {
        number: 4,
        name: 'Sarpakavu Biodiversity',
        group: 'Ecological Stewardship',
        subtitle: 'Living Micro-Forests',
        meaning:
          'Sacred groves act as natural gene banks preserving rare medicinal trees, cooling groundwater aquifers, and sheltering birds and reptiles untouched by construction.',
      },
      {
        number: 5,
        name: 'Noorum Palum',
        group: 'Ecological Stewardship',
        subtitle: 'Turmeric, Milk & Rice Flour',
        meaning:
          'Traditional natural offerings symbolizing pure sustenance and peaceful coexistence with the living earth.',
      },
    ],
    governingBoardIds: ['tdb'],
    temples: [
      {
        id: 'mannarasala',
        name: 'Mannarasala Sree Nagaraja Temple',
        role: 'Lord Nagaraja & Nagayakshi',
        locality: 'Haripad',
        district: 'Alappuzha',
        board: 'Independent / Trust',
        phones: ['+91 479 2413214', '+91 479 2410200', '+91 6238060751'],
        email: 'info@mannarasala.org',
        website: 'https://mannarasala.org',
        note: 'Guest House: +91 479 2417663 · WhatsApp (message only): +91 6238060751.',
      },
    ],
    sources: [
      {
        id: 'mannarasala-src',
        category: 'Official Temple Portal',
        title: 'Mannarasala Sree Nagaraja Temple',
        url: 'https://mannarasala.org',
        description: 'Official darshan timings, guest house contacts, Ayilyam dates, and priestess heritage.',
      },
    ],
    books: [
      {
        id: 'aithihyamala-n',
        title: 'Aithihyamala: The Garland of Legends',
        author: 'Kottarathil Sankunni (trans. Leela James)',
        publisher: 'Hachette India',
        language: 'English / Malayalam',
        year: '2015',
        isbn: '978-93-5009-968-1',
        summary: 'Features the iconic legend of Mannarasala Illam and the origins of Nagaraja worship.',
      },
      {
        id: 'temples-of-kerala-n',
        title: 'Temples of Kerala (Census of India Special Studies)',
        author: 'S. Jayashanker',
        publisher: 'Directorate of Census Operations, Kerala / Govt. of India',
        language: 'English',
        year: '1997 / 1999+',
        isbn: '978-81-7276-563-7',
        summary: 'Surveys Kerala’s distinctive sarpakavu heritage and district temple architecture.',
      },
    ],
    hashtags: ['#Mannarasala', '#Nagaraja', '#Sarpakavu', '#Ayilyam', '#KeralaTemples', '#SacredGroves'],
    templates: [
      {
        id: 'nagaraja-guide',
        label: 'Sacred Grove Guide',
        category: 'Ecology & Heritage',
        headline: {
          English: 'Mannarasala Sree Nagaraja Temple — Verified Official Contacts',
          Malayalam: 'മണ്ണാറശാല ശ്രീ നാഗരാജ ക്ഷേത്രം — ഔദ്യോഗിക വിവരങ്ങൾ',
        },
        body: {
          English:
            'Protect Kerala’s sacred forest groves (sarpakavus). Save direct official phone numbers, guest house contacts, and website for Mannarasala Sree Nagaraja Temple.',
          Malayalam:
            'കേരളത്തിലെ കാവുകളും പ്രകൃതിപാരമ്പര്യവും സംരക്ഷിക്കാം. മണ്ണാറശാല ശ്രീ നാഗരാജ ക്ഷേത്രത്തിന്റെ ഔദ്യോഗിക ഫോൺ നമ്പറുകളും വെബ്സൈറ്റും.',
        },
        defaultHashtags: ['#Mannarasala', '#Nagaraja', '#Sarpakavu', '#KeralaTemples'],
      },
    ],
    defaultDiscoveryQuery: 'Mannarasala Nagaraja Temple',
    relatedPages: [
      { slug: 'subrahmanya', label: 'Lord Subrahmanya', note: 'Nearby Haripad Dakshina Palani' },
      { slug: 'muchilot', label: 'Muchilot Bhagavathi', note: 'North Malabar sacred kavu tradition' },
    ],
  },

  muthappan: {
    slug: 'muthappan',
    navLabel: 'Sree Muthappan',
    wordmark: 'Sree Muthappan',
    pageTitle: 'Sree Muthappan (Parassini Madappura) — Theyyam Heritage & Contacts',
    headerSummary: 'Parassinikkadavu · Daily Thiruvappana & Vellattam · Annadanam',
    theme: {
      primary: '#7C2D12',
      primaryHover: '#5C210D',
      secondary: '#44403C',
      cardStart: '#240E06',
      cardMid: '#7C2D12',
      cardEnd: '#190A04',
      glowRgb: '217, 119, 6',
    },
    invocations: {
      English: 'Sree Muthappa Saranam · Parassini Madappura',
      Malayalam: 'ശ്രീ മുത്തപ്പാ ശരണം · പറശ്ശിനിക്കടവ് മടപ്പുര',
      Tamil: 'ஸ்ரீ முத்தப்பா சரணம் · பறசினிக்கடவு',
      Telugu: 'శ్రీ ముత్తప్పా శరణం',
      Kannada: 'ಶ್ರೀ ಮುತ್ತಪ್ಪಾ ಶರಣಂ · ಪರಸ್ಸಿನಿಕಡವು',
      Hindi: 'श्री मुत्तप्पा शरणम्',
      Marathi: 'श्री मुत्तप्पा शरणम्',
      Bengali: 'শ্রী মুত্তপ্পা শরণম্',
      Gujarati: 'શ્રી મુત્તપ્પા શરણમ્',
      Odia: 'ଶ୍ରୀ ମୁତ୍ତପ୍ପା ଶରଣମ୍',
      Punjabi: 'ਸ਼੍ਰੀ ਮੁੱਤੱਪਾ ਸ਼ਰਣਮ੍',
      Assamese: 'শ্ৰী মুত্তপ্পা শৰণম্',
    },
    heroEyebrow: 'North Malabar Living Theyyam Tradition',
    heroTitle: 'Sree Muthappan: Parassini Madappura, Justice & Radical Hospitality',
    heroDescription:
      'On the tranquil banks of the Valapattanam river in Kannur, Parassinikkadavu Sree Muthappan welcomes every visitor without distinction of caste or status—performing daily Thiruvappana and Vellattam alongside free Annadanam meals.',
    heroImage: muthappanImg,
    heroImageAlt: 'Parassinikkadavu riverfront Madappura shrine in North Malabar at warm dusk with glowing oil lamps reflected in the calm Valapattanam river',
    heroImageCaption: 'Red-laterite North Malabar riverfront Madappura lit by dusk lamps along the Valapattanam riverbank.',
    cardBannerLine: 'SREE MUTHAPPA SARANAM  ·  PARASSINI MADAPPURA',
    cardFooterLine: 'Daily Thiruvappana · Vellattam · Valapattanam River',
    primaryPortalUrl: 'https://parassinimadappurasreemuthappan.com',
    primaryPortalLabel: 'parassinimadappurasreemuthappan.com',
    officialGuidanceTitle: 'Daily Theyyam Timings & Open Hospitality',
    officialGuidanceBody:
      'Unlike seasonal kavus, Sree Muthappan Theyyam is performed year-round every morning and evening at Parassinikkadavu Madappura. Confirm special festival dates (such as Puthari) directly with the official Madappura desk.',
    guideKicker: 'Living Folk Dharma',
    guideTitle: 'Core Traditions of Sree Muthappan',
    guideDescription:
      'Explore the fearless compassion, egalitarian meals, and timeless rhythm defining North Malabar’s most beloved folk deity.',
    guideGroups: ['All', 'Theyyam Forms', 'Community Ethos'],
    guideItems: [
      {
        number: 1,
        name: 'Thiruvappana (Vishnu)',
        group: 'Theyyam Forms',
        subtitle: 'Morning Sacred Form',
        meaning:
          'Wears a towering crescent crown and rich natural pigments representing the protective, preserving grace of Maha Vishnu.',
      },
      {
        number: 2,
        name: 'Vellattam (Shiva)',
        group: 'Theyyam Forms',
        subtitle: 'Evening & Dawn Form',
        meaning:
          'Graceful rhythmic manifestation embodying Lord Shiva’s fierce compassion, direct counsel, and bond with ordinary working people.',
      },
      {
        number: 3,
        name: 'Universal Annadanam',
        group: 'Community Ethos',
        subtitle: 'No Distinction of Caste',
        meaning:
          'Every pilgrim arriving at Parassini Madappura receives warm boiled black-eyed peas, coconut, tea, and meals unconditionally.',
      },
      {
        number: 4,
        name: 'Sacred Dogs & Nature',
        group: 'Community Ethos',
        subtitle: 'Guardians of the Shrine',
        meaning:
          'Faithful dogs roam freely inside Parassini Madappura, symbolizing Muthappan’s care for humble, loyal companions and every living being.',
      },
      {
        number: 5,
        name: 'Puthari Festival',
        group: 'Community Ethos',
        subtitle: 'Annual Harvest Celebration',
        meaning:
          'Autumn harvest celebration marking the first new rice offering with vibrant drum ensembles and thousands of visiting devotees.',
      },
    ],
    governingBoardIds: ['mdb'],
    temples: [
      {
        id: 'parassinikkadavu',
        name: 'Parassinikkadavu Sree Muthappan Temple',
        role: 'Sree Muthappan (Thiruvappana & Vellattam)',
        locality: 'Parassinikkadavu, Valapattanam River',
        district: 'Kannur',
        board: 'Independent / Trust',
        phones: ['+91 497 2780722', '+91 95629 80722'],
        website: 'https://parassinimadappurasreemuthappan.com',
        note: 'Daily Theyyam performed year-round; free Annadanam for devotees.',
      },
    ],
    sources: [
      {
        id: 'parassini-src',
        category: 'Official Madappura Portal',
        title: 'Parassinikkadavu Sree Muthappan Official Site',
        url: 'https://parassinimadappurasreemuthappan.com',
        description: 'Official timings for daily Thiruvappana/Vellattam, festival calendar, and contact numbers.',
      },
    ],
    books: [
      {
        id: 'temples-of-kerala-m',
        title: 'Temples of Kerala (and Kannur District Monograph)',
        author: 'S. Jayashanker',
        publisher: 'Directorate of Census Operations, Kerala / Govt. of India',
        language: 'English',
        year: '1997 / 1999+',
        isbn: '978-81-7276-563-7',
        summary: 'Documents North Malabar’s madappuras, kavus, and ritual Theyyam sanctuaries.',
      },
      {
        id: 'muchilot-theyyam-ref',
        title: 'Malabar Theyyam & Kaliyattam Scholarship (13 Verified Works)',
        author: 'Curated in the Muchilot Bhagavathi Page',
        publisher: 'Shared Directory Archives',
        language: 'Malayalam / English',
        summary:
          'Browse Dr. M. V. Vishnu Namboodiri, K. K. N. Kurup, and 11 more verified works on Theyyam and North Malabar sacred traditions inside the Muchilot Bhagavathi page.',
      },
    ],
    hashtags: ['#SreeMuthappan', '#Parassinikkadavu', '#Theyyam', '#Kannur', '#MalabarHeritage', '#Annadanam'],
    templates: [
      {
        id: 'muthappan-guide',
        label: 'Parassini Guide',
        category: 'Theyyam & Hospitality',
        headline: {
          English: 'Parassinikkadavu Sree Muthappan — Official Contacts & Timings',
          Malayalam: 'പറശ്ശിനിക്കടവ് ശ്രീ മുത്തപ്പൻ മടപ്പുര — ഔദ്യോഗിക വിവരങ്ങൾ',
        },
        body: {
          English:
            'Sree Muthappa Saranam. Save official Parassinikkadavu Madappura phone numbers and website for daily Thiruvappana, Vellattam, and Annadanam heritage.',
          Malayalam:
            'ശ്രീ മുത്തപ്പാ ശരണം. ദിവസേനയുള്ള തിരുവപ്പന, വെള്ളാട്ടം, അന്നദാനം എന്നിവയ്ക്കായി പറശ്ശിനിക്കടവ് മടപ്പുരയുടെ ഔദ്യോഗിക വിവരങ്ങൾ പങ്കുവെയ്ക്കൂ.',
        },
        defaultHashtags: ['#SreeMuthappan', '#Parassinikkadavu', '#Theyyam', '#Kannur'],
      },
    ],
    defaultDiscoveryQuery: 'Parassinikkadavu Muthappan Theyyam',
    relatedPages: [
      { slug: 'muchilot', label: 'Muchilot Bhagavathi Amma', note: '58 ancestral kavus of North Malabar' },
      { slug: 'shiva', label: 'Lord Shiva (Mahadeva)', note: 'Rajarajeshwara & Kottiyoor in Kannur' },
    ],
  },
  ...ADDITIONAL_MAJOR_DEITY_PAGES,
};
