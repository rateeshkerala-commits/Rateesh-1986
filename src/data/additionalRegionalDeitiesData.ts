import lampsImg from '../assets/images/launch_kerala_temple_lamps_1798127476467.jpg';
import ramanthaliImg from '../assets/images/ramanthali_shankaranarayana_temple_1798128218454.jpg';
import madayikavuImg from '../assets/images/madayikavu_bhagavathi_shrine_1798128215914.jpg';
import deepaAranguImg from '../assets/images/theyyam_deepa_arangu_1797997588898.jpg';
import torchCourtyardImg from '../assets/images/kerala_theyyam_torch_courtyard_1798035982569.jpg';
import theyyamHeritageImg from '../assets/images/launch_theyyam_heritage_courtyard_1798127475425.jpg';
import cherukunnuImg from '../assets/images/cherukunnu_annapoorneshwari_temple_1798128218105.jpg';
import sabarimalaHillsImg from '../assets/images/launch_sabarimala_hills_pilgrimage_1798127474583.jpg';
import type { DeityPageConfig } from './deityPagesData';

export type AdditionalRegionalDeitySlug =
  | 'surya'
  | 'varaha'
  | 'thirumandhamkunnu'
  | 'theechamundi'
  | 'kshethrapalan'
  | 'panjurli-koragajja'
  | 'mariamman'
  | 'vavar-swamy';

export const ADDITIONAL_REGIONAL_DEITY_SLUGS: ReadonlyArray<AdditionalRegionalDeitySlug> = [
  'surya',
  'varaha',
  'thirumandhamkunnu',
  'theechamundi',
  'kshethrapalan',
  'panjurli-koragajja',
  'mariamman',
  'vavar-swamy',
];

export const ADDITIONAL_REGIONAL_DEITY_PAGES: Record<AdditionalRegionalDeitySlug, DeityPageConfig> = {
  surya: {
    slug: 'surya',
    navLabel: 'Surya Deva',
    wordmark: 'Surya Deva',
    pageTitle: 'Adityapuram Surya Deva Temple — Kerala’s Ancient Sun Sanctuary',
    headerSummary: 'Eravimangalam, Kottayam · Ratha Saptami & Navagraha Heritage',
    theme: {
      primary: '#C2410C',
      primaryHover: '#9A3412',
      secondary: '#CA8A04',
      cardStart: '#2D1004',
      cardMid: '#9A3412',
      cardEnd: '#1C0902',
      glowRgb: '251, 146, 60',
    },
    invocations: {
      English: 'Om Adityaya Namah · Om Suryaya Namah',
      Malayalam: 'ഓം ആദിത്യായ നമഃ · ആദിത്യപുരം സൂര്യദേവ ക്ഷേത്രം',
      Tamil: 'ஓம் ஆதித்யாய நமஹ · ஓம் சூர்யாய நமஹ',
      Telugu: 'ఓం ఆదిత్యాయ నమః',
      Kannada: 'ಓಂ ಆದಿತ್ಯಾಯ ನಮಃ',
      Hindi: 'ॐ आदित्याय नमः · ॐ सूर्याय नमः',
      Marathi: 'ॐ आदित्याय नमः',
      Bengali: 'ওঁ আদিত্যায় নমঃ',
      Gujarati: 'ૐ આદિત્યાય નમઃ',
      Odia: 'ଓଁ ଆଦିତ୍ୟାୟ ନମଃ',
      Punjabi: 'ਓਂ ਆਦਿਤ੍ਯਾਯ ਨਮਃ',
      Assamese: 'ওঁ আদিত্যায় নমঃ',
    },
    heroEyebrow: 'Unique Kerala Solar Sanctuary',
    heroTitle: 'Surya Deva: Adityapuram Sun Temple & Kerala’s Navagraha Traditions',
    heroDescription:
      'Nestled near Kaduthuruthy in Kottayam, Adityapuram is celebrated as Kerala’s only major ancient temple dedicated primarily to Lord Surya (Sun God)—drawing pilgrims for vitality, eye health, Ratha Saptami, and Sunday Raktha Chandanam offerings.',
    heroImage: lampsImg,
    heroImageAlt: 'Warm radiant brass lamps glowing in golden morning light inside a Kerala temple',
    heroImageCaption: 'Sacred solar radiance honored at Adityapuram with red sandalwood (Raktha Chandanam) and oil lamps.',
    cardBannerLine: 'OM ADITYAYA NAMAH  ·  ADITYAPURAM',
    cardFooterLine: 'Eravimangalam, Kottayam · Ratha Saptami · Sundays',
    primaryPortalUrl: 'https://adithyapuramtemple.org/',
    primaryPortalLabel: 'adithyapuramtemple.org',
    officialGuidanceTitle: 'Adityapuram Official Office & Timings',
    officialGuidanceBody:
      'Sunday worship and Raktha Chandanam (red sandalwood) offerings draw peak crowds. Confirm special Ratha Saptami, Meda-Vrischikam Sankramam, and Abhishekam hours directly with the temple office.',
    guideKicker: 'Solar Worship & Jyotisha',
    guideTitle: 'Sacred Customs of Adityapuram Surya Temple',
    guideDescription:
      'Understand the rare iconography, wellness vows, and astronomical link of Kerala’s ancient Sun shrine.',
    guideGroups: ['All', 'Sacred Heritage', 'Offerings & Days'],
    guideItems: [
      {
        number: 1,
        name: 'Circular Srikovil',
        group: 'Sacred Heritage',
        subtitle: 'West-Facing Solar Sanctum',
        meaning:
          'Rare circular sanctum oriented west, housing a granite image of Surya Deva believed to be consecrated in ancient times by sage Kapila.',
      },
      {
        number: 2,
        name: 'Raktha Chandanam Offering',
        group: 'Offerings & Days',
        subtitle: 'Signature Prasadam',
        meaning:
          'Red sandalwood paste applied to the deity is distributed to devotees praying for relief from eye ailments, vitality, and calm resilience.',
      },
      {
        number: 3,
        name: 'Sundays & First Sundays',
        group: 'Offerings & Days',
        subtitle: 'Auspicious Vratham',
        meaning:
          'Vrischikam and Medam last Sundays are major pilgrimage days highlighted by Aditya Hridaya chanting and lamps.',
      },
      {
        number: 4,
        name: 'Link to Kerala Panchangam',
        group: 'Sacred Heritage',
        subtitle: 'Sankramam & Kollavarsham',
        meaning:
          'Kerala’s solar calendar (Kollavarsham) tracks the Sun’s transit across the 12 rashis, placing Surya at the center of daily timekeeping.',
      },
    ],
    governingBoardIds: ['tdb'],
    temples: [
      {
        id: 'adityapuram-surya',
        name: 'Adityapuram Surya Deva Temple',
        role: 'Principal Sun God Sanctuary in Kerala',
        locality: 'Eravimangalam P.O., Kaduthuruthy (686613)',
        district: 'Kottayam',
        board: 'Independent / Trust',
        phones: ['+91 9495235978', '+91 4829 283112', '+91 4829 282570'],
        website: 'https://adithyapuramtemple.org/',
        note: 'Kerala’s famed ancient Surya shrine; peak pilgrim days fall on last Sundays of Vrischikam & Medam.',
      },
    ],
    sources: [
      {
        id: 'adityapuram-src',
        category: 'Official Temple Portal',
        title: 'Adityapuram Surya Deva Temple Official Website',
        url: 'https://adithyapuramtemple.org/',
        description: 'Official history, darshan hours, Raktha Chandanam seva, and route details.',
      },
    ],
    books: [
      {
        id: 'surya-kerala-ref',
        title: 'Temples of Kerala (Kottayam District)',
        author: 'S. Jayashanker',
        publisher: 'Directorate of Census Operations, Kerala',
        language: 'English',
        summary: 'Documents Adityapuram’s rare architecture and historical solar worship traditions.',
      },
    ],
    hashtags: ['#SuryaDeva', '#Adityapuram', '#SunTempleKerala', '#RathaSaptami', '#Navagraha'],
    templates: [
      {
        id: 'surya-guide',
        label: 'Share Adityapuram Guide',
        category: 'Unique Kerala Temple',
        headline: {
          English: 'Adityapuram Surya Deva — Kerala’s Ancient Temple of the Sun God',
          Malayalam: 'ആദിത്യപുരം സൂര്യദേവ ക്ഷേത്രം — കേരളത്തിലെ അപൂർവ്വ സൂര്യസന്നിധി',
        },
        body: {
          English:
            'Save verified Adityapuram phone numbers and explore Kerala’s ancient solar worship traditions, Raktha Chandanam prasadam, and Ratha Saptami.',
          Malayalam:
            'കോട്ടയം ആദിത്യപുരം സൂര്യദേവ ക്ഷേത്രത്തിന്റെ ഔദ്യോഗിക വിവരങ്ങളും രക്തചന്ദന വഴിപാടും അറിയാം.',
        },
        defaultHashtags: ['#SuryaDeva', '#Adityapuram', '#KeralaTemples'],
      },
    ],
    defaultDiscoveryQuery: 'Adityapuram Surya Temple Kottayam',
    relatedPages: [
      { slug: 'dhanvantari', label: 'Lord Dhanvantari', note: 'Ayurveda, vitality & holistic healing' },
      { slug: 'saraswathi', label: 'Saraswathi Devi', note: 'Panachikkadu shrine in Kottayam district' },
    ],
  },

  varaha: {
    slug: 'varaha',
    navLabel: 'Varahamoorthy',
    wordmark: 'Sree Varahamoorthy',
    pageTitle: 'Panniyur Sree Varahamoorthy Temple — Palakkad & Bhoomidevi Heritage',
    headerSummary: 'Anakkara, Palakkad · Malabar Devaswom · Earth & Vasthu Sanctuary',
    theme: {
      primary: '#4D7C0F',
      primaryHover: '#3F6212',
      secondary: '#92400E',
      cardStart: '#182804',
      cardMid: '#3F6212',
      cardEnd: '#0F1A02',
      glowRgb: '163, 230, 53',
    },
    invocations: {
      English: 'Om Namo Bhagavate Varahaya · Bhoomidevi Sametha',
      Malayalam: 'ഓം നമോ ഭഗവതേ വരാഹായ · പന്നിയൂർ വരാഹമൂർത്തി',
      Tamil: 'ஓம் நமோ பகவதே வராஹாய',
      Telugu: 'ఓం నమో భగవతే వరాహాయ',
      Kannada: 'ಓಂ ನಮೋ ಭಗವತೇ ವರಾಹಾಯ',
      Hindi: 'ॐ नमो भगवते वराहाय',
      Marathi: 'ॐ नमो भगवते वराहाय',
      Bengali: 'ওঁ নমো ভগবতে বরাহায়',
      Gujarati: 'ૐ નમો ભગવતે વરાહાય',
      Odia: 'ଓଁ ନମୋ ଭଗବତେ ବରାହାୟ',
      Punjabi: 'ਓਂ ਨਮੋ ਭਗਵਤੇ ਵਰਾਹਾਯ',
      Assamese: 'ওঁ নমো ভগৱতে বৰাহায়',
    },
    heroEyebrow: 'Ancient Earth-Protector Sanctuary',
    heroTitle: 'Sree Varahamoorthy & Bhoomidevi: Panniyur’s Living Architectural Legend',
    heroDescription:
      'In Anakkara, Palakkad, the historic Panniyur Sree Varahamoorthy Temple honors Lord Vishnu’s third avatar rescuing Mother Earth (Bhoomidevi). Deeply linked to the master carpenter legend of Perumthachan, it stands among Kerala’s earliest centers of heritage and Vasthu.',
    heroImage: ramanthaliImg,
    heroImageAlt: 'Ancient stone-and-laterite Kerala temple sanctum framed by warm golden twilight lamps',
    heroImageCaption: 'Panniyur’s timeless architectural harmony linking Bhoomidevi, Vasthu, and Malabar heritage.',
    cardBannerLine: 'SREE VARAHAMOORTHY  ·  PANNIYUR, PALAKKAD',
    cardFooterLine: 'Anakkara, Palakkad · Bhoomidevi · Perumthachan Heritage',
    primaryPortalUrl: 'https://panniyoortemple.com/',
    primaryPortalLabel: 'panniyoortemple.com',
    officialGuidanceTitle: 'Malabar Devaswom Board & Official Desk',
    officialGuidanceBody:
      'Panniyur Temple is administered under Malabar Devaswom Board and the Zamorin Raja heritage trust. Contact the office directly for Bhoomi Pooja, land-blessing vows, and festival schedules.',
    guideKicker: 'Heritage & Earth Reverence',
    guideTitle: 'Sacred Significance of Panniyur Varahamoorthy',
    guideDescription:
      'Explore why devotees seeking harmony with land, homes, and ecology pray to Lord Varaha and Bhoomidevi.',
    guideGroups: ['All', 'Heritage', 'Offerings & Traditions'],
    guideItems: [
      {
        number: 1,
        name: 'Rescuer of Bhoomidevi',
        group: 'Heritage',
        subtitle: 'Dashavatara Third Form',
        meaning:
          'Lord Vishnu in majestic boar form lifting Mother Earth out of cosmic waters—symbolizing ecological stewardship, grounding, and steadfast protection.',
      },
      {
        number: 2,
        name: 'Perumthachan Connection',
        group: 'Heritage',
        subtitle: 'Traditional Kerala Architecture',
        meaning:
          'Panniyur’s legend celebrates the humility of master craftsmen; even today, architects and builders seek blessings here before major construction.',
      },
      {
        number: 3,
        name: 'Panchami & Varaha Jayanthi',
        group: 'Offerings & Traditions',
        subtitle: 'Home & Land Blessings',
        meaning:
          'Devotees offer special Bhoomi-shanti prayers, lamps, and payasam for peaceful dwellings, fertile harvests, and resolution of land disputes.',
      },
    ],
    governingBoardIds: ['mdb'],
    temples: [
      {
        id: 'panniyur-varaha',
        name: 'Sri Panniyur Varahamoorthi Bhoomeedevi Temple',
        role: 'Principal Varaha Sanctuary · Palakkad',
        locality: 'Anakkara P.O. (679551)',
        district: 'Palakkad',
        board: 'Malabar Devaswom Board',
        phones: ['+91 466 2253700', '+91 9383425440'],
        email: 'panniyurvarahamoorthytemple@gmail.com',
        website: 'https://panniyoortemple.com/',
        note: 'Ancient temple under Malabar Devaswom Board & Zamorin Raja trusteeship.',
      },
    ],
    sources: [
      {
        id: 'panniyur-src',
        category: 'Official Temple Portal',
        title: 'Panniyur Varahamoorthy Temple Official Website',
        url: 'https://panniyoortemple.com/',
        description: 'Official timings, vazhipadu details, email, and Palakkad directions.',
      },
    ],
    books: [
      {
        id: 'panniyur-aithihyamala',
        title: 'Aithihyamala: Perumthachan & Panniyur Legends',
        author: 'Kottarathil Sankunni',
        publisher: 'DC Books / Hachette India',
        language: 'Malayalam / English',
        summary: 'Classical anthology recounting Panniyur’s celebrated temple lore and Kerala’s master builder traditions.',
      },
    ],
    hashtags: ['#Varahamoorthy', '#Panniyur', '#Bhoomidevi', '#Palakkad', '#KeralaTemples'],
    templates: [
      {
        id: 'varaha-guide',
        label: 'Share Panniyur Guide',
        category: 'Malabar Architectural Heritage',
        headline: {
          English: 'Panniyur Sree Varahamoorthy — Palakkad’s Ancient Earth & Vasthu Sanctuary',
          Malayalam: 'പന്നിയൂർ ശ്രീ വരാഹമൂർത്തി ക്ഷേത്രം — ഭൂമിദേവീ സമേതനായ പുണ്യസന്നിധി',
        },
        body: {
          English:
            'Explore verified Panniyur temple contacts, Bhoomidevi blessings, and Perumthachan’s timeless architectural legend in Palakkad.',
          Malayalam:
            'പാലക്കാട് പന്നിയൂർ വരാഹമൂർത്തി ക്ഷേത്രത്തിലെ ഔദ്യോഗിക വിവരങ്ങളും ചരിത്രവും അറിയാം.',
        },
        defaultHashtags: ['#Varahamoorthy', '#Panniyur', '#Palakkad', '#KeralaTemples'],
      },
    ],
    defaultDiscoveryQuery: 'Panniyur Varahamoorthy Temple Palakkad',
    relatedPages: [
      { slug: 'narasimha', label: 'Sree Narasimha', note: 'Fellow Dashavatara sanctuary in Kerala' },
      { slug: 'nagaraja', label: 'Mannarasala Nagaraja', note: 'Ecological serpent-grove stewardship' },
    ],
  },

  thirumandhamkunnu: {
    slug: 'thirumandhamkunnu',
    navLabel: 'Thirumandhamkunnu',
    wordmark: 'Thirumandhamkunnu Bhagavathi',
    pageTitle: 'Sree Thirumandhamkunnu Bhagavathi Temple — Valluvanad Heritage & Pooram',
    headerSummary: 'Angadippuram, Malappuram · Valluvanad Royal Seat · 11-Day Pooram',
    theme: {
      primary: '#9F1239',
      primaryHover: '#881337',
      secondary: '#B45309',
      cardStart: '#2B0712',
      cardMid: '#881337',
      cardEnd: '#19030A',
      glowRgb: '251, 113, 133',
    },
    invocations: {
      English: 'Amme Bhagavathi Saranam · Thirumandhamkunnilamma',
      Malayalam: 'അമ്മേ ഭഗവതി ശരണം · തിരുമാന്ധാംകുന്നിലമ്മ',
      Tamil: 'அம்மே பகவதி சரணம்',
      Telugu: 'అమ్మే భగవతి శరణం',
      Kannada: 'ಅಮ್ಮೇ ಭಗವತಿ ಶರಣಂ',
      Hindi: 'अम्मे भगवती शरणम्',
      Marathi: 'अम्मे भगवती शरणम्',
      Bengali: 'অম্মে ভগবতী শরণম্',
      Gujarati: 'અમ્મે ભગવતી શરણમ્',
      Odia: 'ଅମ୍ମେ ଭଗବତୀ ଶରଣମ୍',
      Punjabi: 'ਅੰਮੇ ਭਗਵਤੀ ਸ਼ਰਣਮ੍',
      Assamese: 'অম্মে ভগৱতী শৰণম্',
    },
    heroEyebrow: 'Valluvanad Heart of South Malabar',
    heroTitle: 'Sree Thirumandhamkunnu Bhagavathi: Hilltop Shakti, Pooram & Mangalya Pooja',
    heroDescription:
      'Perched atop a serene hill at Angadippuram in Malappuram, this historic seat of the Valluvakonathiri royal lineage celebrates the 11-day Thirumandhamkunnu Pooram, ancient Chaver memory, and cherished Mangalya Pooja blessings for families.',
    heroImage: madayikavuImg,
    heroImageAlt: 'Hilltop Kerala Bhagavathi temple gleaming with brass oil lamps against warm dusk skies',
    heroImageCaption: 'Sacred hilltop sanctuary representing the enduring Shakti culture of Valluvanad.',
    cardBannerLine: 'THIRUMANDHAMKUNNILAMMA  ·  VALLUVANAD',
    cardFooterLine: 'Angadippuram, Malappuram · 11-Day Pooram · Mangalya Pooja',
    primaryPortalUrl: 'https://www.thirumandhamkunnutemple.com/',
    primaryPortalLabel: 'thirumandhamkunnutemple.com',
    officialGuidanceTitle: 'Official Devaswam Office & Pooram Dates',
    officialGuidanceBody:
      'Confirm Mangalya Pooja slots, Kalampattu, and the 11-day Meenam Pooram Arattu dates directly through the Thirumandhamkunnu Bhagavathy Devaswam office in Angadippuram.',
    guideKicker: 'Valluvanad Shakti Tradition',
    guideTitle: 'Inside Thirumandhamkunnu Mahakshetram',
    guideDescription:
      'Explore the hilltop temple’s living connection to South Malabar art, history, and family blessings.',
    guideGroups: ['All', 'Heritage', 'Festivals & Sevas'],
    guideItems: [
      {
        number: 1,
        name: 'Bhadrakali & Sree Parvati',
        group: 'Heritage',
        subtitle: 'North-Facing Sanctum',
        meaning:
          'Features ancient shrines to both Shiva (consecrated by King Mandhata) and fierce compassionate Bhadrakali facing north.',
      },
      {
        number: 2,
        name: '11-Day Pooram Festival',
        group: 'Festivals & Sevas',
        subtitle: 'Meenam Month Highlight',
        meaning:
          'One of Malabar’s grandest Pooram festivals uniting ceremonial elephants, Panchavadyam percussion, and 21 river-bathing Arattu processions.',
      },
      {
        number: 3,
        name: 'Mangalya Pooja',
        group: 'Festivals & Sevas',
        subtitle: 'Family Harmony & Marriage Blessings',
        meaning:
          'Devotees across Kerala and abroad perform the renowned Mangalya Pooja seeking harmony, companionship, and family well-being.',
      },
    ],
    governingBoardIds: ['mdb'],
    temples: [
      {
        id: 'thirumandhamkunnu-main',
        name: 'Sree Thirumandhamkunnu Bhagavathy Devaswam',
        role: 'Principal Valluvanad Shakti Mahakshetram',
        locality: 'Post Box No. 5, Angadippuram (679321)',
        district: 'Malappuram',
        board: 'Malabar Devaswom Board',
        phones: ['+91 4933 258820', '+91 4933 258555'],
        website: 'https://www.thirumandhamkunnutemple.com/',
        note: 'Verify Meenam Pooram dates and Mangalya Pooja slots directly with the temple office.',
      },
    ],
    sources: [
      {
        id: 'tmk-src',
        category: 'Official Temple Portal',
        title: 'Sree Thirumandhamkunnu Bhagavathy Devaswam',
        url: 'https://www.thirumandhamkunnutemple.com/',
        description: 'Official website, history, Pooram calendar, and vazhipadu contacts.',
      },
    ],
    books: [
      {
        id: 'valluvanad-ref',
        title: 'Temples of Kerala (Malappuram District)',
        author: 'S. Jayashanker',
        publisher: 'Directorate of Census Operations, Kerala',
        language: 'English',
        summary: 'Architectural and historical account of Thirumandhamkunnu and South Malabar Devi temples.',
      },
    ],
    hashtags: ['#Thirumandhamkunnu', '#Valluvanad', '#Malappuram', '#MangalyaPooja', '#KeralaPooram'],
    templates: [
      {
        id: 'tmk-guide',
        label: 'Share Thirumandhamkunnu',
        category: 'Valluvanad Heritage',
        headline: {
          English: 'Sree Thirumandhamkunnu Bhagavathi — Pride of Valluvanad & Malappuram',
          Malayalam: 'തിരുമാന്ധാംകുന്ന് ഭഗവതി ക്ഷേത്രം — വള്ളുവനാടിന്റെ ആരാധന കേന്ദ്രം',
        },
        body: {
          English:
            'Explore verified Angadippuram temple contacts, the 11-day Pooram festival, and the revered Mangalya Pooja tradition.',
          Malayalam:
            'അങ്ങാടിപ്പുറം തിരുമാന്ധാംകുന്ന് ക്ഷേത്രത്തിലെ ഔദ്യോഗിക ഫോൺ നമ്പറുകളും പൂരവിശേഷങ്ങളും അറിയാം.',
        },
        defaultHashtags: ['#Thirumandhamkunnu', '#Valluvanad', '#Malappuram'],
      },
    ],
    defaultDiscoveryQuery: 'Thirumandhamkunnu Bhagavathy Temple Angadippuram Malappuram',
    relatedPages: [
      { slug: 'devi', label: 'Devi & Bhagavathi', note: 'Chottanikkara, Kodungallur & Attukal' },
      { slug: 'valayanad', label: 'Valayanad Devi', note: 'Kozhikode Zamorin royal Bhagavathi seat' },
      { slug: 'chakkulathukavu', label: 'Chakkulathukavu Devi', note: 'Alappuzha riverbank Pongala sanctuary' },
    ],
  },

  theechamundi: {
    slug: 'theechamundi',
    navLabel: 'Theechamundi Theyyam',
    wordmark: 'Theechamundi & Raktha Chamundi',
    pageTitle: 'Theechamundi & Raktha Chamundi — Fire-Entering Theyyam of North Malabar',
    headerSummary: 'Kannur & Kasaragod · Blazing Tharippana Fire Ritual · Ottakolam',
    theme: {
      primary: '#B91C1C',
      primaryHover: '#991B1B',
      secondary: '#EA580C',
      cardStart: '#2A0703',
      cardMid: '#991B1B',
      cardEnd: '#190402',
      glowRgb: '249, 115, 22',
    },
    invocations: {
      English: 'Raktha Chamundi & Theechamundi Saranam · North Malabar',
      Malayalam: 'രക്തചാമുണ്ഡി & തീച്ചാമുണ്ഡി തെയ്യം · ഉത്തര മലബാർ',
      Tamil: 'தீச்சாமுண்டி & ரக்த சாமுண்டி துணை',
      Telugu: 'తీచ్చాముండి & రక్త చాముండి',
      Kannada: 'ತೀಚ್ಚಾಮುಂಡಿ & ರಕ್ತ ಚಾಮುಂಡಿ',
      Hindi: 'तीच्चामुण्डी और रक्त चामुण्डी',
      Marathi: 'तीच्चामुण्डी आणि रक्त चामुण्डी',
      Bengali: 'তীচ্চামুণ্ডী ও রক্ত চামুণ্ডী',
      Gujarati: 'તીચ્ચામુંડી અને રક્ત ચામુંડી',
      Odia: 'ତୀଚ୍ଚାମୁଣ୍ଡୀ ଓ ରକ୍ତ ଚାମୁଣ୍ଡୀ',
      Punjabi: 'ਤੀੱਚਾਮੁੰਡੀ ਅਤੇ ਰਕਤ ਚਾਮੁੰਡੀ',
      Assamese: 'তীচ্চামুণ্ডী আৰু ৰক্ত চামুণ্ডী',
    },
    heroEyebrow: 'North Malabar Fire-Entering Theyyam',
    heroTitle: 'Theechamundi & Raktha Chamundi: Devotion Through Living Flame',
    heroDescription:
      'Among the most awe-inspiring living rituals in Kannur and Kasaragod, Theechamundi (Ottakolam) embodies fearless divine protection—leaping repeatedly into towering ember pyres (Meleeri) in a night-long vow honoring Raktha Chamundi and Vishnumoorthi.',
    heroImage: deepaAranguImg,
    heroImageAlt: 'Traditional Kerala sacred grove illuminated by blazing ritual fire and deepam lamps at night',
    heroImageCaption: 'Blazing coconut-frond fire ritual representing purification, courage, and maternal protection.',
    cardBannerLine: 'THEECHAMUNDI  ·  NORTH MALABAR KALIYATTAM',
    cardFooterLine: 'Kannur & Kasaragod · Meleeri Fire Ritual · Ottakolam',
    primaryPortalUrl: 'https://www.keralatourism.org/',
    primaryPortalLabel: 'keralatourism.org',
    officialGuidanceTitle: 'Respectful Observation at Sacred Groves',
    officialGuidanceBody:
      'Theechamundi is a sacred living vow, not a stage performance. Maintain a safe distance from ember pits, dress modestly, silence flash photography, and follow instructions from ancestral Kavu committees.',
    guideKicker: 'Fire Ritual & Heritage',
    guideTitle: 'Understanding Theechamundi & Raktha Chamundi',
    guideDescription:
      'Explore the mythological courage, ember preparation, and sacred etiquette of Malabar’s famed fire Theyyam.',
    guideGroups: ['All', 'Manifestations', 'Ritual Etiquette'],
    guideItems: [
      {
        number: 1,
        name: 'Raktha Chamundi',
        group: 'Manifestations',
        subtitle: 'Vanquisher of Negativity',
        meaning:
          'Channeling Devi’s fierce resolve to vanquish Rakthabeeja, Raktha Chamundi stands as an invincible guardian of justice and ancestral households.',
      },
      {
        number: 2,
        name: 'Meleeri & Tharippana',
        group: 'Manifestations',
        subtitle: 'Sacred Fire & Palm-Frond Armor',
        meaning:
          'Performers wear layered protective woven coconut-frond attire (Tharippana) and step calmly into glowing mounds of burning jackfruit-wood embers.',
      },
      {
        number: 3,
        name: 'Safe Distance & Silence',
        group: 'Ritual Etiquette',
        subtitle: 'Devotee & Visitor Guidelines',
        meaning:
          'Keep clear of ember boundaries and percussion zones; arrive early before dawn and carry drinking water during peak Kaliyattam season (November–May).',
      },
    ],
    governingBoardIds: ['mdb'],
    temples: [
      {
        id: 'theechamundi-kerala',
        name: 'Kannur & Kasaragod Kaliyattam Sacred Groves',
        role: 'Seasonal Regional Heritage Circuit',
        locality: 'Kannur & Kasaragod Districts',
        district: 'Kannur',
        board: 'Independent / Trust',
        phones: ['+91 495 2367735'],
        website: 'https://www.keralatourism.org/',
        note: 'Verify exact yearly Kaliyattam dates via local Kavu committees & Kerala Tourism Theyyam Calendar.',
      },
    ],
    sources: [
      {
        id: 'theechamundi-kt',
        category: 'State Heritage Portal',
        title: 'Kerala Tourism — Official Theyyam Calendar',
        url: 'https://www.keralatourism.org/',
        description: 'Official seasonal listings for Kannur & Kasaragod Kaliyattam groves.',
      },
    ],
    books: [
      {
        id: 'theechamundi-kurup',
        title: 'Theyyam: The Other Gods of Malabar',
        author: 'Dr. K. K. N. Kurup',
        publisher: 'University & Cultural Studies Press',
        language: 'English / Malayalam',
        summary: 'Classic ethnographic record of fire-entering Theyyams across Kolathunadu and Kasaragod.',
      },
    ],
    hashtags: ['#Theechamundi', '#RakthaChamundi', '#Theyyam', '#Kannur', '#Kasaragod'],
    templates: [
      {
        id: 'theechamundi-guide',
        label: 'Share Theechamundi Guide',
        category: 'Sacred Fire Theyyam',
        headline: {
          English: 'Theechamundi & Raktha Chamundi — Devotion Through Living Flame',
          Malayalam: 'തീച്ചാമുണ്ഡിയും രക്തചാമുണ്ഡിയും — ഉത്തര മലബാറിന്റെ അഗ്നിതെയ്യം',
        },
        body: {
          English:
            'Discover the meaning of Meleeri, Tharippana, and respectful etiquette for witnessing Kannur and Kasaragod’s living fire Theyyam.',
          Malayalam:
            'കണ്ണൂർ, കാസർഗോഡ് കാവുകളിലെ തീച്ചാമുണ്ഡി തെയ്യത്തിന്റെ ചരിത്രവും ദർശനമര്യാദകളും അറിയാം.',
        },
        defaultHashtags: ['#Theechamundi', '#Theyyam', '#NorthMalabar'],
      },
    ],
    defaultDiscoveryQuery: 'Theechamundi Theyyam Kannur Kasaragod',
    relatedPages: [
      { slug: 'vishnumoorthi', label: 'Sree Vishnumoorthi', note: 'Ottakolam fire-walking companion Theyyam' },
      { slug: 'muchilot', label: 'Muchilot Bhagavathi Amma', note: '58 documented North Malabar kavus' },
      { slug: 'kshethrapalan', label: 'Sree Kshethrapalan', note: 'Guardian deity of Malabar shrines' },
    ],
  },

  kshethrapalan: {
    slug: 'kshethrapalan',
    navLabel: 'Kshethrapalan',
    wordmark: 'Sree Kshethrapalan',
    pageTitle: 'Sree Kshethrapalan — Guardian Deity & Majestic Malabar Theyyam',
    headerSummary: 'Kannur, Kasaragod & Kozhikode · Temple & Boundary Protector',
    theme: {
      primary: '#334155',
      primaryHover: '#1E293B',
      secondary: '#B45309',
      cardStart: '#0F172A',
      cardMid: '#334155',
      cardEnd: '#070C17',
      glowRgb: '217, 119, 6',
    },
    invocations: {
      English: 'Om Sree Kshethrapalaya Namah · Guardian of Sacred Spaces',
      Malayalam: 'ഓം ശ്രീ ക്ഷേത്രപാലായ നമഃ · കാവും നാടും കാക്കുന്നവൻ',
      Tamil: 'ஓம் ஸ்ரீ க்ஷேத்ரபாலாய நமஹ',
      Telugu: 'ఓం శ్రీ క్షేత్రపాలాయ నమః',
      Kannada: 'ಓಂ ಶ್ರೀ ಕ್ಷೇತ್ರಪಾಲಾಯ ನಮಃ',
      Hindi: 'ॐ श्री क्षेत्रपालाय नमः',
      Marathi: 'ॐ श्री क्षेत्रपालाय नमः',
      Bengali: 'ওঁ শ্রী ক্ষেত্রপালায় নমঃ',
      Gujarati: 'ૐ શ્રી ક્ષેત્રપાલાય નમઃ',
      Odia: 'ଓଁ ଶ୍ରୀ କ୍ଷେତ୍ରପାଳାୟ ନମଃ',
      Punjabi: 'ਓਂ ਸ਼੍ਰੀ ਕਸ਼ੇਤ੍ਰਪਾਲਾਯ ਨਮਃ',
      Assamese: 'ওঁ শ্ৰী ক্ষেত্ৰপালায় নমঃ',
    },
    heroEyebrow: 'Guardian of Temples & Land',
    heroTitle: 'Sree Kshethrapalan: Towering Crown, Vigilant Justice & Sacred Grove Protector',
    heroDescription:
      'Worshipped both in agamic sanctums and as a soaring, regal Theyyam across Kannur, Kasaragod, and Kozhikode, Sree Kshethrapalan (manifestation of Shiva/Bhairava) guards temple boundaries, villages, and travelers against harm.',
    heroImage: torchCourtyardImg,
    heroImageAlt: 'Laterite North Malabar kavu courtyard lit by woven palm torches before dusk prayers',
    heroImageCaption: 'Sacred boundary guardian honored across both grand temples and village kavus of Malabar.',
    cardBannerLine: 'SREE KSHETHRAPALAN  ·  GUARDIAN OF MALABAR',
    cardFooterLine: 'Kannur · Kasaragod · Kozhikode · Tall Crown Theyyam',
    primaryPortalUrl: 'https://www.keralatourism.org/',
    primaryPortalLabel: 'keralatourism.org',
    officialGuidanceTitle: 'Regional Kavu & Temple Oversight',
    officialGuidanceBody:
      'Kshethrapalan festivals occur seasonally at ancestral temples and kavus across North Malabar (e.g., Kalarivathukkal, Madayi, and regional Kshethrapala devasthanams). Verify dates with respective committees.',
    guideKicker: 'Guardian Heritage',
    guideTitle: 'Role of Kshethrapalan in Kerala Worship',
    guideDescription:
      'Explore why temple architects, village elders, and pilgrims honor Kshethrapalan first as protector of sacred space.',
    guideGroups: ['All', 'Iconography', 'Customs'],
    guideItems: [
      {
        number: 1,
        name: 'Protector of the Perimeter',
        group: 'Iconography',
        subtitle: 'North-East Corner Guardian',
        meaning:
          'Traditionally placed near the outer enclosure or north-east quadrant, Kshethrapalan safeguards the temple’s spiritual peace and receives the closing key-keeping rites.',
      },
      {
        number: 2,
        name: 'Regal Thirumudi Crown',
        group: 'Iconography',
        subtitle: 'Tall Painted Theyyam Headgear',
        meaning:
          'In Kaliyattam performances, Kshethrapalan’s towering silver-and-crimson crown and sword dance symbolize calm authority and watchful protection.',
      },
      {
        number: 3,
        name: 'Kalamezhuthu & Velichappadu',
        group: 'Customs',
        subtitle: 'Community Blessing',
        meaning:
          'Devotees seek Kshethrapalan’s blessing before long journeys, agricultural seasons, and family milestones for safety and upright conduct.',
      },
    ],
    governingBoardIds: ['mdb'],
    temples: [
      {
        id: 'kshethrapalan-mdb',
        name: 'Malabar Devaswom Board — North Malabar Region',
        role: 'Regional Information Desk',
        locality: 'Housefed Complex, Eranhipalam (673006)',
        district: 'Kozhikode',
        board: 'Malabar Devaswom Board',
        phones: ['+91 495 2367735'],
        email: 'malabardevaswom@gmail.com',
        website: 'https://malabardevaswom.co.in',
      },
    ],
    sources: [
      {
        id: 'mdb-kshethrapalan',
        category: 'Official Devaswom Board',
        title: 'Malabar Devaswom Board Portal',
        url: 'https://malabardevaswom.co.in',
        description: 'Official information portal for North Kerala temple trusts and festivals.',
      },
    ],
    books: [
      {
        id: 'kshethrapalan-namboodiri',
        title: 'Theyyam & Folk Rituals of North Malabar',
        author: 'Dr. M. V. Vishnu Namboodiri',
        publisher: 'Kerala Bhasha Institute / Folklore Academy',
        language: 'Malayalam',
        summary: 'Documents Thottam ballads and Kshethrapalan rituals across Kannur and Kasaragod.',
      },
    ],
    hashtags: ['#Kshethrapalan', '#Theyyam', '#NorthMalabar', '#Kannur', '#GuardianDeity'],
    templates: [
      {
        id: 'kshethrapalan-guide',
        label: 'Share Kshethrapalan',
        category: 'Guardian Deity Heritage',
        headline: {
          English: 'Sree Kshethrapalan — Protector of Malabar Temples & Village Groves',
          Malayalam: 'ശ്രീ ക്ഷേത്രപാലൻ — മലബാറിന്റെ കാവൽദൈവവും തെയ്യപാരമ്പര്യവും',
        },
        body: {
          English:
            'Learn how Sree Kshethrapalan guards sacred boundaries and shines through North Malabar’s majestic Kaliyattam crowns.',
          Malayalam:
            'കണ്ണൂർ, കാസർഗോഡ്, കോഴിക്കോട് പ്രദേശങ്ങളിലെ ക്ഷേത്രപാലൻ ആരാധനയെക്കുറിച്ച് അറിയാം.',
        },
        defaultHashtags: ['#Kshethrapalan', '#Theyyam', '#NorthMalabar'],
      },
    ],
    defaultDiscoveryQuery: 'Kshethrapalan Temple Theyyam Kannur Kasaragod',
    relatedPages: [
      { slug: 'gulikan', label: 'Gulikan (Karanavan)', note: 'Ancestral village guardian Theyyam' },
      { slug: 'madayikavu-bhagavathi', label: 'Madayikavu Bhagavathi', note: 'Historic Kolathiri shrine' },
      { slug: 'theechamundi', label: 'Theechamundi', note: 'Fire-entering North Malabar Theyyam' },
    ],
  },

  'panjurli-koragajja': {
    slug: 'panjurli-koragajja',
    navLabel: 'Panjurli & Koragajja',
    wordmark: 'Panjurli & Koragajja',
    pageTitle: 'Panjurli & Koragajja — Kasaragod Daivaradhane & Tulu-Malayalam Heritage',
    headerSummary: 'Kasaragod · Bhoota Kola / Daivaradhane · Shared Tulu–Kerala Tradition',
    theme: {
      primary: '#713F12',
      primaryHover: '#58300D',
      secondary: '#B91C1C',
      cardStart: '#231204',
      cardMid: '#713F12',
      cardEnd: '#140A02',
      glowRgb: '234, 179, 8',
    },
    invocations: {
      English: 'Sree Panjurli & Koragajja Daivam · Kasaragod Daivaradhane',
      Malayalam: 'ശ്രീ പഞ്ചുരുളി & കൊറഗജ്ജ — കാസർഗോഡ് ദൈവാരാധന',
      Tamil: 'ஸ்ரீ பஞ்சுர்லி & கொரகஜ்ஜா தெய்வம்',
      Telugu: 'శ్రీ పంజుర్లి & కొరగజ్జ దైవం',
      Kannada: 'ಶ್ರೀ ಪಂಜುರ್ಲಿ & ಕೊರಗಜ್ಜ ದೈವಂ',
      Hindi: 'श्री पंजुर्ली एवं कोरगज्जा दैवम',
      Marathi: 'श्री पंजुर्ली आणि कोरगज्जा दैवम',
      Bengali: 'শ্রী পঞ্জুর্লি ও কোরগজ্জা',
      Gujarati: 'શ્રી પંજુર્લી અને કોરગજ્જા',
      Odia: 'ଶ୍ରୀ ପଞ୍ଜୁର୍ଲି ଓ କୋରଗଜ୍ଜା',
      Punjabi: 'ਸ਼੍ਰੀ ਪੰਜੁਰਲੀ ਅਤੇ ਕੋਰਗੱਜਾ',
      Assamese: 'শ্ৰী পঞ্জুৰ্লি আৰু কোৰগজ্জা',
    },
    heroEyebrow: 'Kasaragod · Shared Tulu–Malayalam Heritage',
    heroTitle: 'Panjurli & Koragajja: Daivaradhane, Justice & Living Spirit Traditions',
    heroDescription:
      'Northern Kasaragod forms a vibrant cultural bridge between Malayalam’s Theyyam and Tulu Nadu’s Daivaradhane (Bhoota Kola). Here, Tulu-, Kannada-, and Malayalam-speaking communities together honor Panjurli (guardian of land and ecology) and Koragajja (compassionate protector of truth and the humble).',
    heroImage: theyyamHeritageImg,
    heroImageAlt: 'Open-air North Malabar and Kasaragod sacred courtyard prepared with traditional lamps for ritual dance',
    heroImageCaption: 'Sacred Kola/Nemam tradition uniting Kasaragod’s multilingual ancestral communities.',
    cardBannerLine: 'DAIVARADHANE  ·  KASARAGOD & TULU NADU',
    cardFooterLine: 'Panjurli · Koragajja · Bhoota Kola · Shared Ecology',
    primaryPortalUrl: 'https://www.keralatourism.org/',
    primaryPortalLabel: 'keralatourism.org',
    officialGuidanceTitle: 'Honoring Kasaragod’s Multilingual Sacred Heritage',
    officialGuidanceBody:
      'Kolas and Nemams take place at ancestral Guttu houses and community Katte shrines across Kasaragod, Manjeshwar, Kumbla, and Ullal border belts. Always seek permission from host families before attending or photographing.',
    guideKicker: 'Daivaradhane & Border Kinship',
    guideTitle: 'The Living Daivas of Kasaragod',
    guideDescription:
      'Explore how Panjurli, Koragajja, and Guliga uphold community justice, ecological care, and dignity.',
    guideGroups: ['All', 'Principal Daivas', 'Shared Traditions'],
    guideItems: [
      {
        number: 1,
        name: 'Panjurli Daiva',
        group: 'Principal Daivas',
        subtitle: 'Guardian of Land, Crops & Harmony',
        meaning:
          'Associated with the divine boar spirit, Panjurli protects farms, water sources, and village boundaries while mediating disputes fairly through ritual dialogue.',
      },
      {
        number: 2,
        name: 'Koragajja (Aja / Grandfather)',
        group: 'Principal Daivas',
        subtitle: 'Champion of the Humble & Truthful',
        meaning:
          'Deeply loved across northern Kasaragod and coastal Karnataka for swift compassion, simple devotion, and fearless protection of marginalized communities.',
      },
      {
        number: 3,
        name: 'Kinship with Theyyam',
        group: 'Shared Traditions',
        subtitle: 'Malayalam & Tulu Dialogue',
        meaning:
          'Bhoota Kola shares deep parallels with North Malabar Theyyam: natural palm-leaf attire, ancestral oral ballads (Paddana / Thottam), sacred fire, and egalitarian blessings.',
      },
    ],
    governingBoardIds: ['mdb'],
    temples: [
      {
        id: 'kasaragod-daivaradhane',
        name: 'Kasaragod District Heritage & Daivaradhane Circuit',
        role: 'Regional Cultural Reference',
        locality: 'Manjeshwar, Kumbla & Kasaragod',
        district: 'Kasaragod',
        board: 'Independent / Trust',
        phones: ['+91 495 2367735'],
        website: 'https://www.keralatourism.org/',
        note: 'Seasonal Kola/Nemam timings are announced locally by Guttu & Katte committees.',
      },
    ],
    sources: [
      {
        id: 'kt-kasaragod',
        category: 'State Heritage Portal',
        title: 'Kerala Tourism — Kasaragod Cultural Heritage',
        url: 'https://www.keralatourism.org/',
        description: 'Overview of Kasaragod’s multilingual arts, groves, and annual heritage calendar.',
      },
    ],
    books: [
      {
        id: 'tulu-kerala-ref',
        title: 'Theyyam & Bhoota Aradhane: Living Traditions of the Coast',
        author: 'Regional Folklore Scholarship (Dr. K. K. N. Kurup et al.)',
        publisher: 'University & Cultural Press',
        language: 'English / Malayalam / Tulu / Kannada',
        summary: 'Explores the shared sacred ecology and ritual dialogue spanning Kasaragod and Tulu Nadu.',
      },
    ],
    hashtags: ['#Panjurli', '#Koragajja', '#Daivaradhane', '#Kasaragod', '#TuluHeritage'],
    templates: [
      {
        id: 'daiva-guide',
        label: 'Share Daivaradhane',
        category: 'Kasaragod Tulu-Malayalam Heritage',
        headline: {
          English: 'Panjurli & Koragajja — Living Daivaradhane Heritage of Kasaragod',
          Malayalam: 'പഞ്ചുരുളിയും കൊറഗജ്ജയും — കാസർഗോഡിന്റെ ദൈവാരാധനാ പാരമ്പര്യം',
        },
        body: {
          English:
            'Celebrate Kasaragod’s shared Tulu, Kannada, and Malayalam heritage where Panjurli, Koragajja, and Theyyam traditions unite communities in justice and respect for nature.',
          Malayalam:
            'കാസർഗോഡിലെ തുളു-മലയാളം സാംസ്കാരിക പാരമ്പര്യമായ ദൈവാരാധനയെയും പഞ്ചുരുളി, കൊറഗജ്ജ ആരാധനയെയും അടുത്തറിയാം.',
        },
        defaultHashtags: ['#Panjurli', '#Koragajja', '#Kasaragod', '#Daivaradhane'],
      },
    ],
    defaultDiscoveryQuery: 'Kasaragod Panjurli Koragajja Daivaradhane',
    relatedPages: [
      { slug: 'gulikan', label: 'Gulikan (Karanavan)', note: 'Shared across Kasaragod Theyyam & Daivaradhane' },
      { slug: 'wayanadan-kulavan', label: 'Wayanadan Kulavan', note: 'Kasaragod–Wayanad forest guardian' },
      { slug: 'muthappan', label: 'Sree Muthappan', note: 'Egalitarian North Malabar worship' },
    ],
  },

  mariamman: {
    slug: 'mariamman',
    navLabel: 'Mariamman Shrines',
    wordmark: 'Sree Mariamman',
    pageTitle: 'Sree Mariamman — Palakkad, Idukki, Kollam & Kerala Border Shakti Heritage',
    headerSummary: 'Palakkad · Munnar/Idukki · Kollam · Rain, Healing & Harmony',
    theme: {
      primary: '#BE123C',
      primaryHover: '#9F1239',
      secondary: '#D97706',
      cardStart: '#2C0612',
      cardMid: '#BE123C',
      cardEnd: '#19030A',
      glowRgb: '251, 191, 36',
    },
    invocations: {
      English: 'Om Sakthi · Sree Mariamman Thunai',
      Malayalam: 'ഓം ശക്തി · ശ്രീ മാരിയമ്മൻ തുണ',
      Tamil: 'ஓம் சக்தி · ஸ்ரீ மாரியம்மன் துணை',
      Telugu: 'ఓం శక్తి · శ్రీ మారియమ్మన్',
      Kannada: 'ಓಂ ಶಕ್ತಿ · ಶ್ರೀ ಮಾರಿಯಮ್ಮನ್',
      Hindi: 'ॐ शक्ति · श्री मारियम्मन',
      Marathi: 'ॐ शक्ती · श्री मारियम्मन',
      Bengali: 'ওঁ শক্তি · শ্রী মারিয়ম্মন',
      Gujarati: 'ૐ શક્તિ · શ્રી મારિયમ્મન',
      Odia: 'ଓଁ ଶକ୍ତି · ଶ୍ରୀ ମାରିୟମ୍ମନ',
      Punjabi: 'ਓਂ ਸ਼ਕਤੀ · ਸ਼੍ਰੀ ਮਾਰਿਅੰਮਨ',
      Assamese: 'ওঁ শক্তি · শ্ৰী মাৰিয়ম্মন',
    },
    heroEyebrow: 'Shared Tamil–Malayali Shakti Heritage',
    heroTitle: 'Sree Mariamman: Rain, Healing & Community Festivals Across Kerala’s Borders',
    heroDescription:
      'Beloved across Palakkad, Chittur, Munnar, Idukki, Kollam, and Thiruvananthapuram, Sree Mariamman is honored as the compassionate Mother of rain, fertility, and relief from seasonal illness—uniting Tamil- and Malayalam-speaking families in vibrant spring Pongal and Kumbham festivals.',
    heroImage: cherukunnuImg,
    heroImageAlt: 'Traditional South Indian Devi temple courtyard glowing with warm lamp light and garlands',
    heroImageCaption: 'Sacred neighborhood Mariamman kovil uniting families through neem leaves, turmeric, and community Pongal.',
    cardBannerLine: 'OM SAKTHI  ·  SREE MARIAMMAN THUNAI',
    cardFooterLine: 'Palakkad · Idukki · Kollam · Thiruvananthapuram',
    primaryPortalUrl: 'https://www.keralatourism.org/',
    primaryPortalLabel: 'keralatourism.org',
    officialGuidanceTitle: 'Regional Kovil & Festival Notices',
    officialGuidanceBody:
      'Annual Panguni / Chithirai Mariamman festivals feature turmeric-water processions, Kavadi, and shared Annadanam. Confirm neighborhood temple committee dates across Palakkad, Idukki, and Kollam.',
    guideKicker: 'Border Communities & Shakti',
    guideTitle: 'Living Traditions of Mariamman in Kerala',
    guideDescription:
      'Celebrate the gentle maternal devotion uniting agricultural, plantation, and coastal communities.',
    guideGroups: ['All', 'Traditions', 'Offerings'],
    guideItems: [
      {
        number: 1,
        name: 'Mother of Rain & Renewal',
        group: 'Traditions',
        subtitle: 'Neem Leaves & Turmeric',
        meaning:
          'Worshipped as the cooling balm during hot summer months, Mariamman’s shrines use fragrant neem leaves and turmeric water symbolizing purity and healing.',
      },
      {
        number: 2,
        name: 'Shared Tamil–Malayali Culture',
        group: 'Traditions',
        subtitle: 'Palakkad, Munnar & Kollam',
        meaning:
          'Across Kerala’s Eastern Ghats and border towns, Tamil and Malayalam hymns ring out together during festive Mariamman processions and communal feasts.',
      },
      {
        number: 3,
        name: 'Koozh & Pongal Offering',
        group: 'Offerings',
        subtitle: 'Simple Community Sharing',
        meaning:
          'Cool millet/ragi porridge (Koozh) and sweet rice Pongal cooked in clay pots are shared freely with neighbors, travelers, and workers.',
      },
    ],
    governingBoardIds: ['mdb', 'tdb'],
    temples: [
      {
        id: 'mariamman-kerala-info',
        name: 'Malabar & Travancore Regional Kovil Committees',
        role: 'Community Heritage Overview',
        locality: 'Palakkad, Idukki, Kollam & Thiruvananthapuram',
        district: 'Palakkad',
        board: 'Independent / Trust',
        phones: ['+91 495 2367735'],
        website: 'https://www.keralatourism.org/',
        note: 'Seasonal festivals fall mainly between February and May (Kumbham–Medam).',
      },
    ],
    sources: [
      {
        id: 'kt-mariamman',
        category: 'State Heritage Portal',
        title: 'Kerala Tourism — Cultural Festivals of Palakkad & Idukki',
        url: 'https://www.keralatourism.org/',
        description: 'Official visitor overview of regional temple festivals across eastern Kerala.',
      },
    ],
    books: [
      {
        id: 'mariamman-ref',
        title: 'Temples of Kerala (Palakkad & Border Regions)',
        author: 'S. Jayashanker',
        publisher: 'Directorate of Census Operations, Kerala',
        language: 'English',
        summary: 'Documents historic border traditions and Devi worship across Palakkad and Idukki.',
      },
    ],
    hashtags: ['#Mariamman', '#OmSakthi', '#Palakkad', '#Idukki', '#KeralaHarmony'],
    templates: [
      {
        id: 'mariamman-guide',
        label: 'Share Mariamman Guide',
        category: 'Inclusive Border Heritage',
        headline: {
          English: 'Sree Mariamman — Celebrating Shared Tamil–Malayali Shakti Heritage',
          Malayalam: 'ശ്രീ മാരിയമ്മൻ — കേരളത്തിന്റെ അതിർത്തി ഗ്രാമങ്ങളിലെ ഭക്തിയും സൗഹാർദ്ദവും',
        },
        body: {
          English:
            'Explore how Mariamman shrines across Palakkad, Idukki, Kollam, and Thiruvananthapuram unite communities in rain, healing, and community Pongal.',
          Malayalam:
            'പാലക്കാട്, ഇടുക്കി, കൊല്ലം, തിരുവനന്തപുരം ജില്ലകളിലെ മാരിയമ്മൻ ആരാധനാ പാരമ്പര്യം അറിയാം.',
        },
        defaultHashtags: ['#Mariamman', '#KeralaTemples', '#Harmony'],
      },
    ],
    defaultDiscoveryQuery: 'Mariamman Temple Palakkad Idukki Kerala',
    relatedPages: [
      { slug: 'devi', label: 'Devi & Bhagavathi', note: 'Attukal Pongala, Chottanikkara & Kodungallur' },
      { slug: 'chakkulathukavu', label: 'Chakkulathukavu Devi', note: 'Alappuzha community Pongala tradition' },
    ],
  },

  'vavar-swamy': {
    slug: 'vavar-swamy',
    navLabel: 'Vavar Swamy (Harmony)',
    wordmark: 'Vavar Swamy (Erumely)',
    pageTitle: 'Vavar Swamy & Erumely Sacred Harmony — Sabarimala Interfaith Heritage',
    headerSummary: 'Erumely, Kottayam · Nainar Mosque · Pettathullal & Universal Brotherhood',
    theme: {
      primary: '#065F46',
      primaryHover: '#064E3B',
      secondary: '#D97706',
      cardStart: '#03231B',
      cardMid: '#065F46',
      cardEnd: '#021712',
      glowRgb: '52, 211, 153',
    },
    invocations: {
      English: 'Swamiye Saranam Ayyappa · Vavar Swamy Sacred Brotherhood',
      Malayalam: 'സ്വാമിയേ ശരണമയ്യപ്പാ · എരുമേലി വാവര് സ്വാമി സൗഹാർദ്ദം',
      Tamil: 'சுவாமியே சரணம் ஐயப்பா · வாவர் சுவாமி',
      Telugu: 'స్వామియే శరణం అయ్యప్ప · వావర్ స్వామి',
      Kannada: 'ಸ್ವಾಮಿಯೇ ಶರಣಂ ಅಯ್ಯಪ್ಪ · ವಾವರ್ ಸ್ವಾಮಿ',
      Hindi: 'स्वामिये शरणम अय्यप्पा · वावर स्वामी',
      Marathi: 'स्वामिये शरणम अय्यप्पा · वावर स्वामी',
      Bengali: 'স্বামিয়ে শরণম অയ്യপ্পা · বাবর স্বামী',
      Gujarati: 'સ્વામિયે શરણમ અય્યપ્પા · વાવર સ્વામી',
      Odia: 'ସ୍ୱାମିୟେ ଶରଣମ୍ ଅയ്യପ୍ପା · ବାବର ସ୍ୱାମୀ',
      Punjabi: 'ਸਵਾਮਿਯੇ ਸ਼ਰਣਮ ਅਯੱਪਾ · ਵਾਵਰ ਸਵਾਮੀ',
      Assamese: 'স্বামিয়ে শৰণম অয়্যপ্পা · বাবৰ স্বামী',
    },
    heroEyebrow: 'Symbol of Kerala’s Interfaith Harmony',
    heroTitle: 'Vavar Swamy: Erumely Nainar Mosque & the Eternal Bond with Lord Ayyappa',
    heroDescription:
      'Every Mandala–Makaravilakku season, millions of Sabarimala pilgrims stop at Erumely to honor both Sree Dharma Sastha and Vavar Swamy—Ayyappa’s revered companion and warrior-saint—making Erumely one of the world’s most enduring living symbols of brotherhood across faiths.',
    heroImage: sabarimalaHillsImg,
    heroImageAlt: 'Misty emerald Western Ghats hills along the sacred Sabarimala and Erumely pilgrimage route at dawn',
    heroImageCaption: 'The Sabarimala trail honors timeless friendship, mutual respect, and equality above all divisions.',
    cardBannerLine: 'ERUMELY  ·  VAVAR SWAMY & SABARIMALA HARMONY',
    cardFooterLine: 'Erumely, Kottayam (686509) · Pettathullal · Chandanakudam',
    primaryPortalUrl: 'https://www.keralatourism.org/',
    primaryPortalLabel: 'keralatourism.org',
    officialGuidanceTitle: 'Pilgrim Respect & Etiquette',
    officialGuidanceBody:
      'Pilgrims visiting Erumely Vavar Juma Masjid (Nainar Mosque) during Pettathullal and the Mandala season should dress modestly, maintain serene respect inside the courtyard, and follow local queue and police guidance.',
    guideKicker: 'Living Interfaith Tradition',
    guideTitle: 'The Heritage of Erumely & Vavar Swamy',
    guideDescription:
      'Learn how timeless friendship, shared festivals, and mutual reverence define the Sabarimala pilgrimage.',
    guideGroups: ['All', 'Sacred Story', 'Festivals'],
    guideItems: [
      {
        number: 1,
        name: 'Brotherhood with Ayyappa',
        group: 'Sacred Story',
        subtitle: 'Companion & Trusted Ally',
        meaning:
          'Traditional Sabarimala lore honors Vavar Swamy as a noble warrior-saint whose courage earned Lord Ayyappa’s lifelong friendship, commemorated both at Erumely and at Sabarimala Sannidhanam.',
      },
      {
        number: 2,
        name: 'Pettathullal Procession',
        group: 'Festivals',
        subtitle: 'Erumely Town Tradition',
        meaning:
          'Pilgrims paint themselves in joyful colors and dance from the Cheriyambalam Dharma Sastha Temple past the Vavar Mosque to the Valiyambalam, celebrating harmony and victory over ego.',
      },
      {
        number: 3,
        name: 'Chandanakudam Festival',
        group: 'Festivals',
        subtitle: 'January / Makaravilakku Season',
        meaning:
          'Organized by the local Erumely Muslim community alongside visiting pilgrims, bringing lights, percussion, and warm hospitality to the entire town.',
      },
      {
        number: 4,
        name: 'Pepper & Symbolic Offerings',
        group: 'Sacred Story',
        subtitle: 'Reverent Shrine Inside the Masjid',
        meaning:
          'Inside the mosque courtyard, symbolic green silk drapes, an antique sword, and an inscribed stone honor Vavar’s memory as pilgrims offer black pepper and gratitude.',
      },
    ],
    governingBoardIds: ['tdb'],
    temples: [
      {
        id: 'erumely-vavar-masjid',
        name: 'Erumely Vavar Juma Masjid (Nainar Mosque)',
        role: 'Historic Interfaith Pilgrimage Landmark',
        locality: 'Erumely Town Junction (686509)',
        district: 'Kottayam',
        board: 'Independent / Trust',
        phones: ['+91 4735 202026'],
        website: 'https://www.keralatourism.org/',
        note: 'Located ~40–45 km before Pamba/Sabarimala base; contact info redirects to general Sabarimala pilgrim desk.',
      },
    ],
    sources: [
      {
        id: 'kt-erumely-vavar',
        category: 'State Heritage Portal',
        title: 'Kerala Tourism — Erumely Vavar Mosque & Pilgrimage Route',
        url: 'https://www.keralatourism.org/',
        description: 'Official visitor overview highlighting Kerala’s celebrated interfaith pilgrimage stop.',
      },
    ],
    books: [
      {
        id: 'sabarimala-harmony-ref',
        title: 'Sabarimala: Its History, Legends & Pilgrim Traditions',
        author: 'Kerala Heritage Studies',
        publisher: 'Regional Cultural Editions',
        language: 'English / Malayalam',
        summary: 'Explores the inclusive pilgrimage traditions linking Erumely, Vavar Swamy, and Sabarimala.',
      },
    ],
    hashtags: ['#VavarSwamy', '#Erumely', '#Sabarimala', '#KeralaHarmony', '#Pettathullal'],
    templates: [
      {
        id: 'vavar-guide',
        label: 'Share Harmony Story',
        category: 'Interfaith Kerala Heritage',
        headline: {
          English: 'Erumely Vavar Swamy — Kerala’s Timeless Symbol of Interfaith Brotherhood',
          Malayalam: 'എരുമേലി വാവര് സ്വാമി — കേരളത്തിന്റെ മതസൗഹാർദ്ദത്തിന്റെ നിത്യപ്രതീകം',
        },
        body: {
          English:
            'Share the inspiring story of Vavar Swamy, Pettathullal, and Chandanakudam uniting millions of Sabarimala pilgrims in love and mutual respect.',
          Malayalam:
            'ശബരിമല തീർത്ഥാടനത്തിന്റെ ആത്മാവായ എരുമേലി വാവര് സ്വാമിയുടെയും പേട്ടതുള്ളലിന്റെയും സൗഹാർദ്ദചരിത്രം പങ്കുവെയ്ക്കൂ.',
        },
        defaultHashtags: ['#VavarSwamy', '#Erumely', '#Sabarimala', '#KeralaHarmony'],
      },
    ],
    defaultDiscoveryQuery: 'Erumely Vavar Mosque Sabarimala Kerala',
    relatedPages: [
      { slug: 'ayyappa', label: 'Swamy Ayyappa (Sabarimala)', note: '18 sacred steps & Mandala pilgrimage guide' },
      { slug: 'oachira-parabrahma', label: 'Oachira Parabrahma', note: 'Inclusive non-iconic universal shrine' },
    ],
  },
};
