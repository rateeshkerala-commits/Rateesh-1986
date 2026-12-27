import hanumanImg from '../assets/images/payyanur_hanumarambalam_temple_1798128217311.jpg';
import vishnuImg from '../assets/images/kerala_vishnu_krishna_1798035853966.jpg';
import deviImg from '../assets/images/kerala_devi_bhagavathi_1798035853776.jpg';
import keralaTemplesImg from '../assets/images/kerala_temples_sanctum_1798035521805.jpg';
import shivaImg from '../assets/images/kerala_shiva_mahadeva_1798035853562.jpg';
import kavuOfferingsImg from '../assets/images/kavu_pooja_offerings_1797997589843.jpg';
import type { DeityPageConfig } from './deityPagesData';

export type AdditionalMajorDeitySlug =
  | 'hanuman'
  | 'narasimha'
  | 'saraswathi'
  | 'vamana'
  | 'parasurama'
  | 'dhanvantari';

export const ADDITIONAL_MAJOR_DEITY_SLUGS: ReadonlyArray<AdditionalMajorDeitySlug> = [
  'hanuman',
  'narasimha',
  'saraswathi',
  'vamana',
  'parasurama',
  'dhanvantari',
];

export const ADDITIONAL_MAJOR_DEITY_PAGES: Record<AdditionalMajorDeitySlug, DeityPageConfig> = {
  hanuman: {
    slug: 'hanuman',
    navLabel: 'Hanuman Swamy',
    wordmark: 'Hanuman Swamy',
    pageTitle: 'Lord Hanuman (Anjaneya Swamy) — Alathiyoor, Kaviyoor & Kerala Sanctuaries',
    headerSummary: 'Alathiyoor (Malappuram) · Kaviyoor · Payyanur Hanumarambalam',
    theme: {
      primary: '#B45309',
      primaryHover: '#92400E',
      secondary: '#9B1C1C',
      cardStart: '#2A1405',
      cardMid: '#78350F',
      cardEnd: '#1A0B02',
      glowRgb: '245, 158, 11',
    },
    invocations: {
      English: 'Jai Sree Ram · Sri Anjaneya Swamine Namah',
      Malayalam: 'ജയ് ശ്രീരാം · ശ്രീ ആഞ്ജനേയ സ്വാമിനേ നമഃ',
      Tamil: 'ஜெய் ஸ்ரீ ராம் · ஸ்ரீ ஆஞ்சநேய சுவாமினே நமஹ',
      Telugu: 'జై శ్రీరామ్ · శ్రీ ఆంజనేయ స్వామినే నమః',
      Kannada: 'ಜೈ ಶ್ರೀರಾಮ್ · ಶ್ರೀ ಆಂಜನೇಯ ಸ್ವಾಮಿನೇ ನಮಃ',
      Hindi: 'जय श्री राम · श्री आंजनेय स्वामिने नमः',
      Marathi: 'जय श्री राम · श्री आंजनेय स्वामिने नमः',
      Bengali: 'জয় শ্রীরাম · শ্রী আঞ্জনেয় স্বামিনে নমঃ',
      Gujarati: 'જય શ્રી રામ · શ્રી આંજનેય સ્વામિને નમઃ',
      Odia: 'ଜୟ ଶ୍ରୀରାମ · ଶ୍ରୀ ଆଞ୍ଜନେୟ ସ୍ୱାମିନେ ନମଃ',
      Punjabi: 'ਜੈ ਸ਼੍ਰੀ ਰਾਮ · ਸ਼੍ਰੀ ਆਂਜਨੇਯ ਸਵਾਮਿਨੇ ਨਮਃ',
      Assamese: 'জয় শ্ৰীৰাম · শ্ৰী আঞ্জনেয় স্বামিনে নমঃ',
    },
    heroEyebrow: 'Pan-Kerala Ramayana & Bhakti Heritage',
    heroTitle: 'Lord Hanuman (Anjaneya): Courage, Service & Kerala’s Sacred Vayuputra Shrines',
    heroDescription:
      'From the famed Alathiyoor Perumthrikkovil in Malappuram to Kaviyoor Mahadeva-Hanuman in Pathanamthitta and Payyanur Hanumarambalam in Kannur, Lord Hanuman embodies humble devotion, courage, and tireless selfless service across Kerala.',
    heroImage: hanumanImg,
    heroImageAlt: 'Traditional Kerala Hanuman temple courtyard glowing with brass lamps amidst lush tropical palms',
    heroImageCaption: 'Sacred Hanuman sanctum illuminated by evening oil lamps for Ramayana chanting.',
    cardBannerLine: 'SRI ANJANEYA SWAMINE NAMAH  ·  KERALA',
    cardFooterLine: 'Alathiyoor · Kaviyoor · Payyanur · Ramayana Masam',
    primaryPortalUrl: 'https://booking.alathiyoorhanumankavu.org/',
    primaryPortalLabel: 'alathiyoorhanumankavu.org',
    officialGuidanceTitle: 'Alathiyoor Offerings & Official Portal',
    officialGuidanceBody:
      'Avil Nivedyam (beaten rice), Vada Mala, and Kadhali Pazham offerings at Alathiyoor Hanuman Kavu should be booked directly through the official temple portal or counter in Tirur, Malappuram.',
    guideKicker: 'Shrines, Rituals & Offerings',
    guideTitle: 'Kerala’s Living Hanuman Devotion',
    guideDescription:
      'Explore the principal Hanuman sanctuaries, offerings, and Ramayana traditions celebrated across Malabar, Central Kerala, and Travancore.',
    guideGroups: ['All', 'Principal Shrines', 'Offerings & Traditions'],
    guideItems: [
      {
        number: 1,
        name: 'Alathiyoor Perumthrikkovil',
        group: 'Principal Shrines',
        subtitle: 'Tirur, Malappuram',
        meaning:
          'Ancient temple consecrated by Sage Vasistha where Lord Rama and Hanuman stand in iconic dialogue moments before the leap across the ocean to Lanka.',
      },
      {
        number: 2,
        name: 'Kaviyoor Hanuman Shrine',
        group: 'Principal Shrines',
        subtitle: 'Thiruvalla, Pathanamthitta',
        meaning:
          'Celebrated sub-shrine inside the historic Kaviyoor Mahadeva Temple where butter coating (Vennakappu) and Vada Mala vows are offered daily.',
      },
      {
        number: 3,
        name: 'Payyanur Hanumarambalam',
        group: 'Principal Shrines',
        subtitle: 'Cheruthazham, Kannur',
        meaning:
          'Serene North Malabar Hanuman sanctuary linked to Raghavapuram near Ezhimala, echoing the Ramayana tale of Sanjeevani mountain.',
      },
      {
        number: 4,
        name: 'Avil Nivedyam & Vada Mala',
        group: 'Offerings & Traditions',
        subtitle: 'Signature Kerala Vows',
        meaning:
          'Beaten rice sweetened with jaggery (Avil), garlands of crisp lentil vada, betel-leaf garlands (Vettilamala), and sweet kadhali bananas offered for strength and protection.',
      },
      {
        number: 5,
        name: 'Karkidakam Ramayana Masam',
        group: 'Offerings & Traditions',
        subtitle: 'Sundarakandam Parayanam',
        meaning:
          'Throughout the monsoon month of Karkidakam, families and temple halls recite Sundarakandam from Adhyatma Ramayanam invoking Hanuman’s fearless grace.',
      },
    ],
    governingBoardIds: ['mdb', 'tdb'],
    temples: [
      {
        id: 'alathiyoor-hanuman',
        name: 'Alathiyoor Sree Hanuman Swamy Temple (Perumthrikkovil)',
        role: 'Principal Hanuman Sanctuary · Malabar',
        locality: 'Alathiyur, Tirur',
        district: 'Malappuram',
        board: 'Malabar Devaswom Board',
        phones: ['+91 494 2430666', '+91 9497716066'],
        website: 'https://booking.alathiyoorhanumankavu.org/',
        note: 'Famous for Avil Nivedyam and leaping-pose ritual traditions linked to the Ramayana.',
      },
    ],
    sources: [
      {
        id: 'alathiyoor-src',
        category: 'Official Temple Portal',
        title: 'Alathiyoor Hanuman Kavu Official Booking Portal',
        url: 'https://booking.alathiyoorhanumankavu.org/',
        description: 'Official online vazhipadu booking and temple office contact details.',
      },
      {
        id: 'kerala-tourism-hanuman',
        category: 'State Heritage Portal',
        title: 'Kerala Tourism — Sacred Temples & Ramayana Trail',
        url: 'https://www.keralatourism.org/',
        description: 'Travel guidance across Alathiyoor, Kaviyoor, and North Malabar shrines.',
      },
    ],
    books: [
      {
        id: 'adhyatma-ramayanam-hanuman',
        title: 'Adhyatma Ramayanam Kilippattu',
        author: 'Thunchath Ezhuthachan',
        publisher: 'Sahitya Pravarthaka / DC Books',
        language: 'Malayalam / English translations',
        summary: 'Kerala’s timeless devotional retelling of the Ramayana whose Sundarakandam elevates Hanuman bhakti across every household.',
      },
      {
        id: 'aithihyamala-hanuman',
        title: 'Aithihyamala: The Garland of Legends',
        author: 'Kottarathil Sankunni',
        publisher: 'DC Books / Hachette India',
        language: 'Malayalam / English',
        summary: 'Captures centuries-old traditions surrounding Kerala’s temples including Alathiyoor and Kaviyoor.',
      },
    ],
    hashtags: ['#HanumanSwamy', '#Alathiyoor', '#Anjaneya', '#RamayanaMasam', '#KeralaTemples'],
    templates: [
      {
        id: 'hanuman-guide',
        label: 'Share Hanuman Guide',
        category: 'Bhakti & Ramayana Heritage',
        headline: {
          English: 'Kerala’s Sacred Hanuman Shrines — Alathiyoor, Kaviyoor & Payyanur',
          Malayalam: 'കേരളത്തിലെ പുണ്യ ആഞ്ജനേയ ക്ഷേത്രങ്ങൾ — ആലത്തിയൂർ, കവിയൂർ, പയ്യന്നൂർ',
        },
        body: {
          English:
            'Explore verified Alathiyoor Perumthrikkovil contacts, traditional Avil Nivedyam and Vada Mala vows, and Kerala’s Ramayana Masam Sundarakandam heritage.',
          Malayalam:
            'ആലത്തിയൂർ ഹനുമാൻ കാവ് ഔദ്യോഗിക വിവരങ്ങളും അവിൽ നിവേദ്യം, വടമാല വഴിപാടുകളും കർക്കടക രാമായണമാസ പാരമ്പര്യങ്ങളും അറിയാം.',
        },
        defaultHashtags: ['#HanumanSwamy', '#Alathiyoor', '#RamayanaMasam', '#KeralaTemples'],
      },
    ],
    defaultDiscoveryQuery: 'Alathiyoor Hanuman Temple Malappuram',
    relatedPages: [
      { slug: 'rama', label: 'Sree Rama & Nalambalam', note: 'Triprayar & Karkidakam Ramayana circuit' },
      { slug: 'payyanur-hanumarambalam', label: 'Payyanur Hanumarambalam', note: 'Kannur Raghavapuram sanctuary' },
    ],
  },

  narasimha: {
    slug: 'narasimha',
    navLabel: 'Narasimha Swamy',
    wordmark: 'Sree Narasimha',
    pageTitle: 'Sree Narasimha Swamy — Thuravoor Mahakshetram & Kerala Sanctuaries',
    headerSummary: 'Thuravoor Mahakshetram (Alappuzha) · Twin Narasimha & Sudarshana Sanctums',
    theme: {
      primary: '#7F1D1D',
      primaryHover: '#631414',
      secondary: '#B45309',
      cardStart: '#2A0909',
      cardMid: '#7F1D1D',
      cardEnd: '#190505',
      glowRgb: '217, 119, 6',
    },
    invocations: {
      English: 'Om Namo Bhagavate Narasimhaya · Sree Narasimha Saranam',
      Malayalam: 'ഓം നമോ ഭഗവതേ നരസിംഹായ · ശ്രീ നരസിംഹ ശരണം',
      Tamil: 'ஓம் நமோ பகவதே நரசிம்ஹாய',
      Telugu: 'ఓం నమో భగవతే నరసింహాయ',
      Kannada: 'ಓಂ ನಮೋ ಭಗವತೇ ನರಸಿಂಹಾಯ',
      Hindi: 'ॐ नमो भगवते नरसिंहाय',
      Marathi: 'ॐ नमो भगवते नरसिंहाय',
      Bengali: 'ওঁ নমো ভগবতে নরসিংহায়',
      Gujarati: 'ૐ નમો ભગવતે નરસિંહાય',
      Odia: 'ଓଁ ନମୋ ଭଗବତେ ନରସିଂହାୟ',
      Punjabi: 'ਓਂ ਨਮੋ ਭਗਵਤੇ ਨਰਸਿੰਹਾਯ',
      Assamese: 'ওঁ নমো ভগৱতে নৰসিংহায়',
    },
    heroEyebrow: 'Dashavatara Protection Heritage',
    heroTitle: 'Sree Narasimha Swamy: Fierce Grace, Twin Sanctums & Pilgrim Protection',
    heroDescription:
      'Worshipped across Kerala as the fearless protector who answers the heartfelt call of the innocent, Lord Narasimha anchors historic complexes led by Thuravoor Mahakshetram in Alappuzha alongside beloved shrines in Ernakulam, Thrissur, and Malabar.',
    heroImage: vishnuImg,
    heroImageAlt: 'Kerala temple sanctum corridor lit with brass nilavilakku lamps and garlands',
    heroImageCaption: 'Sacred sanctum lamps welcoming devotees for Swathi Nakshatra and Pradosham prayers.',
    cardBannerLine: 'OM NAMO BHAGAVATE NARASIMHAYA  ·  KERALA',
    cardFooterLine: 'Thuravoor Mahakshetram · Vadakkunnappan · Thekkunnappan',
    primaryPortalUrl: 'https://travancoredevaswomboard.org',
    primaryPortalLabel: 'travancoredevaswomboard.org',
    officialGuidanceTitle: 'Travancore Devaswom Board Administration',
    officialGuidanceBody:
      'Thuravoor Mahakshetram in Cherthala (Alappuzha) is administered by the Travancore Devaswom Board. Verify annual Deepavali / Thulam festival timings and special Panakam offerings directly with the temple office.',
    guideKicker: 'Sanctums & Worship',
    guideTitle: 'Sacred Traditions of Lord Narasimha in Kerala',
    guideDescription:
      'Discover why Thuravoor’s twin sanctums and Kerala’s cooling offerings hold unique devotional significance.',
    guideGroups: ['All', 'Iconic Forms', 'Offerings & Days'],
    guideItems: [
      {
        number: 1,
        name: 'Thuravoor Twin Sanctums',
        group: 'Iconic Forms',
        subtitle: 'Cherthala, Alappuzha',
        meaning:
          'Rare Mahakshetram honoring two equal presiding deities side by side: Ugra Narasimha (Vadakkunnappan) facing north-east and Maha Sudarshana Murthy (Thekkunnappan).',
      },
      {
        number: 2,
        name: 'Prahlada Anugraha Tradition',
        group: 'Iconic Forms',
        subtitle: 'Symbol of Fearless Truth',
        meaning:
          'Honors Lord Vishnu’s fourth avatar appearing from a pillar to uphold truth and protect young Prahlada—teaching devotees that the Divine pervades every atom.',
      },
      {
        number: 3,
        name: 'Swathi Nakshatra & Pradosham',
        group: 'Offerings & Days',
        subtitle: 'Special Prayer Days',
        meaning:
          'Monthly Swathi star days and twilight Pradosham hours draw devotees seeking courage, removal of fear, and mental clarity.',
      },
      {
        number: 4,
        name: 'Panakam & Cooling Offerings',
        group: 'Offerings & Days',
        subtitle: 'Jaggery-Cardamom Drink',
        meaning:
          'Spiced jaggery water (Panakam), Payasam, and tender coconut are traditionally offered to soothe the Lord’s intense protective energy.',
      },
    ],
    governingBoardIds: ['tdb'],
    temples: [
      {
        id: 'thuravoor-narasimha',
        name: 'Thuravoor Mahakshetram (Sree Narasimha Moorthy Temple)',
        role: 'Twin Sanctums · Vadakkunnappan & Thekkunnappan',
        locality: 'Thuravoor P.O., Cherthala (688532)',
        district: 'Alappuzha',
        board: 'Travancore Devaswom Board',
        phones: ['+91 478 2561470'],
        website: 'https://travancoredevaswomboard.org',
        note: 'One of Kerala’s largest twin-sanctum complexes dedicated to Narasimha & Sudarshana Murthy.',
      },
    ],
    sources: [
      {
        id: 'tdb-narasimha-src',
        category: 'Official Devaswom Board',
        title: 'Travancore Devaswom Board Official Portal',
        url: 'https://travancoredevaswomboard.org',
        description: 'Official administrative board overseeing Thuravoor Mahakshetram.',
      },
    ],
    books: [
      {
        id: 'temples-kerala-narasimha',
        title: 'Temples of Kerala',
        author: 'S. Jayashanker',
        publisher: 'Directorate of Census Operations, Kerala',
        language: 'English',
        summary: 'Documents historic Narasimha and Sudarshana shrines across Alappuzha, Ernakulam, Thrissur, and Malabar.',
      },
    ],
    hashtags: ['#NarasimhaSwamy', '#ThuravoorMahakshetram', '#Alappuzha', '#Sudarshana', '#KeralaTemples'],
    templates: [
      {
        id: 'narasimha-guide',
        label: 'Share Narasimha Guide',
        category: 'Dashavatara Heritage',
        headline: {
          English: 'Thuravoor Mahakshetram — Kerala’s Rare Twin Narasimha & Sudarshana Temple',
          Malayalam: 'തുറവൂർ മഹാക്ഷേത്രം — നരസിംഹമൂർത്തിയും സുദർശനമൂർത്തിയും ഒരുമിക്കുന്ന പുണ്യസന്നിധി',
        },
        body: {
          English:
            'Learn about Thuravoor’s twin sanctums (Vadakkunnappan & Thekkunnappan), Swathi Nakshatra prayers, and official TDB office contacts.',
          Malayalam:
            'ആലപ്പുഴ തുറവൂർ മഹാക്ഷേത്രത്തിലെ ഇരട്ട ശ്രീകോവിലുകളുടെ പ്രത്യേകതകളും ഔദ്യോഗിക ഫോൺ നമ്പറും അറിയാം.',
        },
        defaultHashtags: ['#NarasimhaSwamy', '#ThuravoorMahakshetram', '#KeralaTemples'],
      },
    ],
    defaultDiscoveryQuery: 'Thuravoor Mahakshetram Narasimha Temple Alappuzha',
    relatedPages: [
      { slug: 'vishnu', label: 'Vishnu & Krishna', note: 'Padmanabhaswamy & Guruvayur' },
      { slug: 'vishnumoorthi', label: 'Sree Vishnumoorthi', note: 'North Malabar Narasimha Theyyam' },
      { slug: 'varaha', label: 'Varahamoorthy (Panniyur)', note: 'Dashavatara Earth-protector shrine' },
    ],
  },

  saraswathi: {
    slug: 'saraswathi',
    navLabel: 'Saraswathi Devi',
    wordmark: 'Saraswathi Devi',
    pageTitle: 'Saraswathi Devi — Panachikkadu Dakshina Mookambika & Vidyarambham',
    headerSummary: 'Panachikkadu (Kottayam) · Vidyarambham · Kollur Mookambika Heritage',
    theme: {
      primary: '#1E40AF',
      primaryHover: '#1E3A8A',
      secondary: '#B45309',
      cardStart: '#0D1C42',
      cardMid: '#1E40AF',
      cardEnd: '#08122E',
      glowRgb: '251, 191, 36',
    },
    invocations: {
      English: 'Ya Kundendu Tusharahara Dhavala · Saraswathi Namastubhyam',
      Malayalam: 'സരസ്വതി നമസ്തുഭ്യം · വിദ്യാരംഭം · ദക്ഷിണ മൂകാംബിക',
      Tamil: 'சரஸ்வதி நമஸ்துப்யம் · வித்யாரம்பம்',
      Telugu: 'సరస్వతి నమస్తుభ్యం · విద్యారంభం',
      Kannada: 'ಸರಸ್ವತಿ ನಮಸ್ತುಭ್ಯಂ · ಮೂಕಾಂಬಿಕಾ',
      Hindi: 'सरस्वति नमस्तुभ्यं वरदे कामरूपिणि',
      Marathi: 'सरस्वति नमस्तुभ्यं वरदे कामरूपिणि',
      Bengali: 'সরস্বতী নমস্তুভ্যং বরদে কামরূপিণি',
      Gujarati: 'સરસ્વતી નમસ્તુભ્યં વરદે કામરૂપિણિ',
      Odia: 'ସରସ୍ୱତୀ ନମସ୍ତୁଭ୍ୟଂ ବରଦେ କାମରୂପିଣି',
      Punjabi: 'ਸਰਸਵਤੀ ਨਮਸਤੁਭ੍ਯੰ ਵਰਦੇ ਕਾਮਰੂਪਿਣਿ',
      Assamese: 'সৰস্বতী নমস্তুভ্যং বৰদে কামৰূপিণি',
    },
    heroEyebrow: 'Wisdom, Arts & Vidyarambham',
    heroTitle: 'Saraswathi Devi: Panachikkadu Dakshina Mookambika & Kerala’s Learning Heritage',
    heroDescription:
      'Known across Kerala as the Goddess of Knowledge, Music, Literature, and Clarity, Saraswathi Devi is venerated at Panachikkadu (Dakshina Mookambika) in Kottayam, where spring-fed lotus vines shelter the timeless sanctum and families gather year-round for Vidyarambham.',
    heroImage: deviImg,
    heroImageAlt: 'Traditional Kerala Devi temple sanctum lit with rows of brass lamps and white jasmine garlands',
    heroImageCaption: 'Serene lamp-lit sanctum celebrating wisdom, classical arts, and Vijayadashami Vidyarambham.',
    cardBannerLine: 'SARASWATHI NAMASTUBHYAM  ·  DAKSHINA MOOKAMBIKA',
    cardFooterLine: 'Panachikkadu, Kottayam · Vijayadashami · Vidyarambham',
    primaryPortalUrl: 'https://www.panachikkadudakshinamookambikatemple.com/',
    primaryPortalLabel: 'panachikkadu temple portal',
    officialGuidanceTitle: 'Panachikkadu Official TDB Desk',
    officialGuidanceBody:
      'Panachikkadu Dakshina Mookambika Temple functions under the Travancore Devaswom Board. Vidyarambham (Ezhuthiniruthu) is conducted on all auspicious mornings and peaks during Navaratri & Vijayadashami.',
    guideKicker: 'Learning & Sacred Arts',
    guideTitle: 'Saraswathi & Vidyarambham Traditions in Kerala',
    guideDescription:
      'Explore why Kerala honors books, instruments, and children’s first written letters every Navaratri.',
    guideGroups: ['All', 'Sacred Seats', 'Navaratri & Vidyarambham'],
    guideItems: [
      {
        number: 1,
        name: 'Panachikkadu (Dakshina Mookambika)',
        group: 'Sacred Seats',
        subtitle: 'Kuzhimattom, Kottayam',
        meaning:
          'Rare temple where Saraswathi Devi rests in a natural spring-fed depression framed by lush creepers (Kudakavelly); devotees worship facing east after visiting the adjacent Vishnu sanctum.',
      },
      {
        number: 2,
        name: 'Vidyarambham (Ezhuthiniruthu)',
        group: 'Navaratri & Vidyarambham',
        subtitle: 'Initiation into Letters',
        meaning:
          'Young children are guided by elders and scholars to trace "Hari Sri Ganapataye Namah" on raw rice grains on Vijayadashami morning, honoring lifelong learning.',
      },
      {
        number: 3,
        name: 'Pooja Veppu & Ayudha Pooja',
        group: 'Navaratri & Vidyarambham',
        subtitle: 'Durgashtami to Mahanavami',
        meaning:
          'Books, musical instruments, pens, and craft tools are placed before the lamp for rest and gratitude before reopening on Vijayadashami (Pooja Eduppu).',
      },
      {
        number: 4,
        name: 'Saraswathi Ghritham & Pushpanjali',
        group: 'Navaratri & Vidyarambham',
        subtitle: 'Devotional Offerings',
        meaning:
          'Families and students offer Vidya Pushpanjali, Saraswathi Ghritham, and lotus blossoms seeking focus, articulate speech, and humility in learning.',
      },
    ],
    governingBoardIds: ['tdb'],
    temples: [
      {
        id: 'panachikkadu-saraswathi',
        name: 'Panachikkadu Dakshina Mookambika Temple',
        role: 'Principal Saraswathi Shrine in Kerala',
        locality: 'Kuzhimattom P.O., Panachikkad (686533)',
        district: 'Kottayam',
        board: 'Travancore Devaswom Board',
        phones: ['+91 481 2330670', '+91 62829 70674'],
        email: 'panachickadtemple@gmail.com',
        website: 'https://www.panachikkadudakshinamookambikatemple.com/',
        note: 'Renowned across South India for year-round Vidyarambham and Navaratri music recitals.',
      },
    ],
    sources: [
      {
        id: 'tdb-panachikkadu',
        category: 'Official Devaswom Board',
        title: 'Travancore Devaswom Board — Official Portal',
        url: 'https://travancoredevaswomboard.org',
        description: 'Official administrative body for Panachikkadu Dakshina Mookambika Temple.',
      },
      {
        id: 'panachikkadu-portal',
        category: 'Temple Portal',
        title: 'Panachikkadu Dakshina Mookambika Temple',
        url: 'https://www.panachikkadudakshinamookambikatemple.com/',
        description: 'Official darshan timings, Vidyarambham details, and Navaratri schedules.',
      },
    ],
    books: [
      {
        id: 'navaratri-kerala-book',
        title: 'Temples of Kerala',
        author: 'S. Jayashanker',
        publisher: 'Directorate of Census Operations, Kerala',
        language: 'English',
        summary: 'Documents Kerala’s Saraswathi shrines and historic Navaratri/Vidyarambham observances.',
      },
    ],
    hashtags: ['#SaraswathiDevi', '#Panachikkadu', '#DakshinaMookambika', '#Vidyarambham', '#Navaratri'],
    templates: [
      {
        id: 'saraswathi-guide',
        label: 'Share Saraswathi Guide',
        category: 'Education & Classical Arts',
        headline: {
          English: 'Panachikkadu Dakshina Mookambika — Kerala’s Sacred Vidyarambham Seat',
          Malayalam: 'പനച്ചിക്കാട് ദക്ഷിണ മൂകാംബിക — വിദ്യാരംഭത്തിന്റെ പുണ്യസന്നിധി',
        },
        body: {
          English:
            'Find verified Panachikkadu temple phone numbers, email, and Navaratri Vidyarambham guidance for families and students.',
          Malayalam:
            'കോട്ടയം പനച്ചിക്കാട് സരസ്വതി ക്ഷേത്രത്തിലെ ഔദ്യോഗിക വിവരങ്ങളും വിജയദശമി വിദ്യാരംഭ ആചാരങ്ങളും അറിയാം.',
        },
        defaultHashtags: ['#SaraswathiDevi', '#Panachikkadu', '#Vidyarambham', '#KeralaTemples'],
      },
    ],
    defaultDiscoveryQuery: 'Panachikkadu Dakshina Mookambika Temple Kottayam',
    relatedPages: [
      { slug: 'devi', label: 'Devi & Bhagavathi', note: 'Chottanikkara, Attukal & Kodungallur' },
      { slug: 'ganapathy', label: 'Maha Ganapathy', note: 'Invoked first in "Hari Sri Ganapataye Namah"' },
    ],
  },

  vamana: {
    slug: 'vamana',
    navLabel: 'Vamanamoorthy (Onam)',
    wordmark: 'Sree Vamanamoorthy',
    pageTitle: 'Thrikkakara Vamanamoorthy Temple — Heart of Kerala’s Onam Festival',
    headerSummary: 'Thrikkakara, Kochi · 108 Divya Desams · Onam & Mahabali Heritage',
    theme: {
      primary: '#0F766E',
      primaryHover: '#115E59',
      secondary: '#B45309',
      cardStart: '#062624',
      cardMid: '#0F766E',
      cardEnd: '#041917',
      glowRgb: '245, 158, 11',
    },
    invocations: {
      English: 'Om Namo Narayanaya · Sree Vamanamoorthy & Onam Heritage',
      Malayalam: 'ഓം നമോ നാരായണായ · തൃക്കാക്കര വാമനമൂർത്തി & ഓണം',
      Tamil: 'ஓம் நமோ நாராயணாய · திருக்காக்கரை வாமனமூர்த்தி',
      Telugu: 'ఓం నమో నారాయణాయ · వామనమూర్తి',
      Kannada: 'ಓಂ ನಮೋ ನಾರಾಯಣಾಯ · ವಾಮನಮೂರ್ತಿ',
      Hindi: 'ॐ नमो नारायणाय · श्री वामनमूर्ति',
      Marathi: 'ॐ नमो नारायणाय · श्री वामनमूर्ति',
      Bengali: 'ওঁ নমো নারায়ণায় · শ্রী বামনমূর্তি',
      Gujarati: 'ૐ નમો નારાયણાય · શ્રી વામનમૂર્તિ',
      Odia: 'ଓଁ ନମୋ ନାରାୟଣାୟ · ଶ୍ରୀ ବାମନମୂର୍ତ୍ତି',
      Punjabi: 'ਓਂ ਨਮੋ ਨਾਰਾਯਣਾਯ · ਸ਼੍ਰੀ ਵਾਮਨਮੂਰਤਿ',
      Assamese: 'ওঁ নমো নাৰায়ণায় · শ্ৰী বামনমূৰ্তি',
    },
    heroEyebrow: '108 Divya Desams · Heart of Onam',
    heroTitle: 'Sree Vamanamoorthy: Thrikkakara, King Mahabali & Kerala’s Harvest of Equality',
    heroDescription:
      'Centered in Thrikkakara, Kochi, this ancient 108 Divya Desam temple is revered as the very birthplace of Onam—honoring both Lord Vishnu’s fifth avatar Vamana and the beloved righteous king Mahabali whose annual return unites all Malayalis across every faith.',
    heroImage: keralaTemplesImg,
    heroImageAlt: 'Classic Kerala copper-roofed temple courtyard framed by lush green palms and warm golden lamps',
    heroImageCaption: 'Thrikkakara heritage — uniting devotion, floral Pookalam artistry, and inclusive Onam joy.',
    cardBannerLine: 'THRIKKAKARA VAMANAMOORTHY  ·  HEART OF ONAM',
    cardFooterLine: 'Thrikkakara, Kochi · 108 Divya Desam · Thiruvonam',
    primaryPortalUrl: 'https://www.keralatourism.org/',
    primaryPortalLabel: 'keralatourism.org',
    officialGuidanceTitle: 'Travancore Devaswom Board & Onam Celebrations',
    officialGuidanceBody:
      'Thrikkakara Vamanamoorthy Temple hosts the grand ten-day Thiruvonam Mahotsavam (Chingam month) culminating in the sacred Arattu and mass Onam Sadhya. Verify festival schedules directly with TDB.',
    guideKicker: 'Onam & Divya Desam',
    guideTitle: 'The Living Story of Vamana & Mahabali',
    guideDescription:
      'Understand how humility, hospitality, and equality shape Kerala’s most beloved state festival.',
    guideGroups: ['All', 'Sacred Lore', 'Onam Traditions'],
    guideItems: [
      {
        number: 1,
        name: '108 Divya Desam Heritage',
        group: 'Sacred Lore',
        subtitle: 'Sung by Nammalvar',
        meaning:
          'Celebrated in Tamil Vaishnava Pasurams as Tirukkatkarai—one of only 11 Divya Desams in historic Malai Nadu (Kerala).',
      },
      {
        number: 2,
        name: 'Three Cosmic Steps & Humility',
        group: 'Sacred Lore',
        subtitle: 'Vamana & Mahabali',
        meaning:
          'When King Mahabali honored his vow and offered his own crown for the third step, Lord Vamana blessed him with immortality and a cherished annual visit to his people.',
      },
      {
        number: 3,
        name: 'Thrikkakara Appan & Pookalam',
        group: 'Onam Traditions',
        subtitle: 'Atham to Thiruvonam',
        meaning:
          'Clay pyramid figures (Thrikkakara Appan) placed amid concentric floral carpets welcome both Vamana and Mahabali into homes across Kerala.',
      },
      {
        number: 4,
        name: 'Onam Sadhya & Unity',
        group: 'Onam Traditions',
        subtitle: 'Banquet on Banana Leaf',
        meaning:
          'A celebratory vegetarian feast honoring abundance, generosity, and equality regardless of caste, creed, or background.',
      },
    ],
    governingBoardIds: ['tdb'],
    temples: [
      {
        id: 'thrikkakara-vamana',
        name: 'Thrikkakara Vamanamoorthy Temple',
        role: 'Principal Onam Sanctuary · 108 Divya Desam',
        locality: 'Thrikkakara, Kakkanad, Kochi (682021)',
        district: 'Ernakulam',
        board: 'Travancore Devaswom Board',
        phones: ['+91 471 2317983'],
        website: 'https://travancoredevaswomboard.org',
        note: 'General TDB administrative desk; confirm annual Atham–Thiruvonam timings prior to visit.',
      },
    ],
    sources: [
      {
        id: 'kt-thrikkakara',
        category: 'State Heritage Portal',
        title: 'Kerala Tourism — Thrikkakara Vamanamoorthy Temple',
        url: 'https://www.keralatourism.org/',
        description: 'Official state tourism overview of Thrikkakara and Onam festivities.',
      },
    ],
    books: [
      {
        id: 'onam-kerala-book',
        title: 'Temples of Kerala (Ernakulam District)',
        author: 'S. Jayashanker',
        publisher: 'Directorate of Census Operations, Kerala',
        language: 'English',
        summary: 'Surveys the architecture, inscriptions, and festival customs of Thrikkakara Vamanamoorthy Temple.',
      },
    ],
    hashtags: ['#Vamanamoorthy', '#Thrikkakara', '#Onam', '#Mahabali', '#DivyaDesam'],
    templates: [
      {
        id: 'vamana-guide',
        label: 'Share Onam & Vamana Guide',
        category: 'State Festival Heritage',
        headline: {
          English: 'Thrikkakara Vamanamoorthy — The Sacred Heart of Kerala’s Onam',
          Malayalam: 'തൃക്കാക്കര വാമനമൂർത്തി ക്ഷേത്രം — കേരളത്തിന്റെ ഓണസങ്കല്പത്തിന്റെ കേന്ദ്രം',
        },
        body: {
          English:
            'Explore the 108 Divya Desam heritage of Thrikkakara, the timeless bond of Vamana and Mahabali, and Onam’s universal message of equality.',
          Malayalam:
            'തൃക്കാക്കര വാമനമൂർത്തി ക്ഷേത്രത്തിന്റെ ഐതിഹ്യവും ഓണത്തിന്റെ സമത്വസന്ദേശവും ലോകവുമായി പങ്കുവെയ്ക്കൂ.',
        },
        defaultHashtags: ['#Vamanamoorthy', '#Thrikkakara', '#Onam', '#KeralaTemples'],
      },
    ],
    defaultDiscoveryQuery: 'Thrikkakara Vamanamoorthy Temple Kochi',
    relatedPages: [
      { slug: 'vishnu', label: 'Vishnu & Krishna', note: 'Padmanabhaswamy, Guruvayur & Aranmula' },
      { slug: 'parasurama', label: 'Lord Parasurama', note: 'Dashavatara creator of Kerala' },
    ],
  },

  parasurama: {
    slug: 'parasurama',
    navLabel: 'Parasurama Swamy',
    wordmark: 'Lord Parasurama',
    pageTitle: 'Thiruvallam Sree Parasurama Swami Temple — Creator of Kerala & Pitru Tarpanam',
    headerSummary: 'Thiruvallam (Thiruvananthapuram) · Karamana River · Karkidaka Vavu Bali',
    theme: {
      primary: '#4338CA',
      primaryHover: '#3730A3',
      secondary: '#92400E',
      cardStart: '#16123B',
      cardMid: '#312E81',
      cardEnd: '#0E0B29',
      glowRgb: '217, 119, 6',
    },
    invocations: {
      English: 'Om Sri Parasuramaya Namah · Pitru Devo Bhava',
      Malayalam: 'ഓം ശ്രീ പരശുരാമായ നമഃ · തിരുവല്ലം പിതൃതർപ്പണം',
      Tamil: 'ஓம் ஸ்ரீ பரசுராமாய நமஹ',
      Telugu: 'ఓం శ్రీ పరశురామాయ నమః',
      Kannada: 'ಓಂ ಶ್ರೀ ಪರಶುರಾಮಾಯ ನಮಃ',
      Hindi: 'ॐ श्री परशुरामाय नमः',
      Marathi: 'ॐ श्री परशुरामाय नमः',
      Bengali: 'ওঁ শ্রী পরশুরামায় নমঃ',
      Gujarati: 'ૐ શ્રી પરશુરામાય નમઃ',
      Odia: 'ଓଁ ଶ୍ରୀ ପରଶୁରାମାୟ ନମଃ',
      Punjabi: 'ਓਂ ਸ਼੍ਰੀ ਪਰਸ਼ੁਰਾਮਾਯ ਨਮਃ',
      Assamese: 'ওঁ শ্ৰী পৰশুৰামায় নমঃ',
    },
    heroEyebrow: 'Parasurama Kshetram · Ancestral Reverence',
    heroTitle: 'Lord Parasurama: Creator of Kerala & Sacred Pitru Tarpanam at Thiruvallam',
    heroDescription:
      'Standing on the tranquil banks of the Karamana River in Thiruvananthapuram, the 2,000-year-old Thiruvallam temple is uniquely dedicated to Lord Parasurama—the sixth avatar of Vishnu revered in legend for reclaiming Kerala’s coastline from the sea and anchoring ancient Kalari and temple lineages.',
    heroImage: shivaImg,
    heroImageAlt: 'Ancient stone-carved Kerala temple entrance surrounded by glowing brass lamps and serene palms',
    heroImageCaption: 'Sacred riverbank shrine uniting Trimurti worship and ancestral gratitude (Bali Tarpanam).',
    cardBannerLine: 'PARASURAMA KSHETRAM  ·  THIRUVALLAM',
    cardFooterLine: 'Karamana River, Thiruvananthapuram · Karkidaka Vavu',
    primaryPortalUrl: 'https://travancoredevaswomboard.org',
    primaryPortalLabel: 'travancoredevaswomboard.org',
    officialGuidanceTitle: 'Karkidaka Vavu & Daily Tarpanam Guidance',
    officialGuidanceBody:
      'Thiruvallam is Kerala’s principal pilgrimage center for ancestral rites (Bali Tarpanam) throughout the year, especially on Karkidaka Vavu (Amavasya). Coordinate directly with the temple office.',
    guideKicker: 'Creator of Kerala & Rites',
    guideTitle: 'Sacred Significance of Thiruvallam & Parasurama',
    guideDescription:
      'Explore the mythic reclamation of Kerala, the Trimurti shrines, and timeless rituals honoring ancestors.',
    guideGroups: ['All', 'Heritage', 'Ancestral Rites'],
    guideItems: [
      {
        number: 1,
        name: 'Reclamation of Kerala',
        group: 'Heritage',
        subtitle: 'Parasurama Kshetram',
        meaning:
          'According to the Keralolpatti tradition, Sage Parasurama hurled his sacred axe from Gokarna to Kanyakumari, inviting the ocean to recede and consecrating 108 ancient temples.',
      },
      {
        number: 2,
        name: 'Trimurti Complex',
        group: 'Heritage',
        subtitle: 'Brahma, Shiva & Vishnu',
        meaning:
          'Thiruvallam features distinct sanctums honoring Brahma, Shiva, and Vishnu alongside Parasurama—a rare synthesis of cosmic creation, balance, and transformation.',
      },
      {
        number: 3,
        name: 'Karkidaka Vavu Bali',
        group: 'Ancestral Rites',
        subtitle: 'Gratitude to Forebears',
        meaning:
          'On the new-moon morning of Karkidakam, tens of thousands gather beside the Karamana, Killi, and Parvathy Puthanar confluence to offer sesame seeds and rice in remembrance of departed ancestors.',
      },
      {
        number: 4,
        name: 'Kalaripayattu Lineage',
        group: 'Heritage',
        subtitle: 'Traditional Martial Discipline',
        meaning:
          'Many classical Kerala Kalaripayattu schools honor Parasurama as their primordial teacher of focus, self-defense, and humble service.',
      },
    ],
    governingBoardIds: ['tdb'],
    temples: [
      {
        id: 'thiruvallam-parasurama',
        name: 'Thiruvallam Sree Parasurama Swami Temple',
        role: 'Principal Parasurama & Bali Tarpanam Temple',
        locality: 'Thiruvallam, Karamana Riverbank (695027)',
        district: 'Thiruvananthapuram',
        board: 'Travancore Devaswom Board',
        phones: ['+91 471 2380706', '+91 471 2464022'],
        website: 'https://travancoredevaswomboard.org',
        note: 'Verify special Karkidaka Vavu crowd timings and morning darshan hours directly.',
      },
    ],
    sources: [
      {
        id: 'kt-thiruvallam',
        category: 'State Heritage Portal',
        title: 'Kerala Tourism — Thiruvallam Parasurama Temple',
        url: 'https://www.keralatourism.org/',
        description: 'Official visitor overview for Thiruvallam Sree Parasurama Swami Temple.',
      },
    ],
    books: [
      {
        id: 'keralolpatti-ref',
        title: 'Keralolpatti & Kerala Temple Traditions',
        author: 'Historical Chronicle / Ed. Hermann Gundert',
        publisher: 'Classical Kerala Archives',
        language: 'Malayalam / English',
        summary: 'Historic narrative recounting Parasurama’s founding of Kerala’s village settlements and temples.',
      },
    ],
    hashtags: ['#Parasurama', '#Thiruvallam', '#KarkidakaVavu', '#BaliTarpanam', '#KeralaTemples'],
    templates: [
      {
        id: 'parasurama-guide',
        label: 'Share Thiruvallam Guide',
        category: 'Ancestral & State Heritage',
        headline: {
          English: 'Thiruvallam Sree Parasurama Temple — Creator of Kerala & Bali Tarpanam',
          Malayalam: 'തിരുവല്ലം ശ്രീ പരശുരാമസ്വാമി ക്ഷേത്രം — പിതൃതർപ്പണത്തിന്റെ പുണ്യഭൂമി',
        },
        body: {
          English:
            'Save verified Thiruvallam temple office numbers and learn the rich history of Parasurama Kshetram, Trimurti sanctums, and Karkidaka Vavu Bali.',
          Malayalam:
            'തിരുവല്ലം ശ്രീ പരശുരാമ ക്ഷേത്രത്തിലെ ഔദ്യോഗിക വിവരങ്ങളും കർക്കടക വാവുബലി പാരമ്പര്യങ്ങളും അറിയാം.',
        },
        defaultHashtags: ['#Parasurama', '#Thiruvallam', '#KarkidakaVavu', '#KeralaTemples'],
      },
    ],
    defaultDiscoveryQuery: 'Thiruvallam Parasurama Swami Temple Thiruvananthapuram',
    relatedPages: [
      { slug: 'vishnu', label: 'Vishnu & Krishna', note: 'Sree Padmanabhaswamy nearby in Thiruvananthapuram' },
      { slug: 'vamana', label: 'Vamanamoorthy (Thrikkakara)', note: 'Fellow Dashavatara sanctuary in Kerala' },
    ],
  },

  dhanvantari: {
    slug: 'dhanvantari',
    navLabel: 'Dhanvantari (Ayurveda)',
    wordmark: 'Lord Dhanvantari',
    pageTitle: 'Lord Dhanvantari — Nelluvai Temple & Kerala’s Ayurveda Heritage',
    headerSummary: 'Nelluvai (Thrissur) · Thottuva · God of Healing & Ayurveda',
    theme: {
      primary: '#166534',
      primaryHover: '#14532D',
      secondary: '#A16207',
      cardStart: '#072413',
      cardMid: '#166534',
      cardEnd: '#04170C',
      glowRgb: '132, 204, 22',
    },
    invocations: {
      English: 'Om Namo Bhagavate Vasudevaya Dhanvantaraye Amritakalasha Hastaya',
      Malayalam: 'ഓം നമോ ഭഗവതേ വാസുദേവായ ധന്വന്തരയേ നമഃ',
      Tamil: 'ஓம் நமோ பகவதே வாசுதேவாய தன்வந்தரயே நமஹ',
      Telugu: 'ఓం నమో భగవతే వాసుదేవాయ ధన్వంతరయే నమః',
      Kannada: 'ಓಂ ನಮೋ ಭಗವತೇ ವಾಸುದೇವಾಯ ಧನ್ವಂತರಯೇ ನಮಃ',
      Hindi: 'ॐ नमो भगवते वासुदेवाय धन्वन्तरये नमः',
      Marathi: 'ॐ नमो भगवते वासुदेवाय धन्वन्तरये नमः',
      Bengali: 'ওঁ নমো ভগবতে বাসুদেবায় ধন্বন্তরয়ে নমঃ',
      Gujarati: 'ૐ નમો ભગવતે વાસુદેવાય ધન્વન્તરયે નમઃ',
      Odia: 'ଓଁ ନମୋ ଭଗବତେ ବାସୁଦେବାୟ ଧନ୍ୱନ୍ତରୟେ ନମଃ',
      Punjabi: 'ਓਂ ਨਮੋ ਭਗਵਤੇ ਵਾਸੁਦੇਵਾਯ ਧਨ੍ਵਨ੍ਤਰਯੇ ਨਮਃ',
      Assamese: 'ওঁ নমো ভগৱতে বাসুদেৱায় ধন্বন্তৰয়ে নমঃ',
    },
    heroEyebrow: 'Ayurveda & Holistic Wellness Heritage',
    heroTitle: 'Lord Dhanvantari: Nelluvai, Classical Ayurveda & Kerala’s Healing Tradition',
    heroDescription:
      'Celebrated worldwide as the physician of the gods emerging from the ocean of milk with the nectar of immortality (Amritakalasha), Lord Dhanvantari anchors Kerala’s unbroken Ashtavaidya Ayurveda lineage at Nelluvai (Thrissur), Thottuva (Ernakulam), and Maruthorvattom (Alappuzha).',
    heroImage: kavuOfferingsImg,
    heroImageAlt: 'Traditional Kerala medicinal leaves, flowers, brass lamp, and herbal temple offerings',
    heroImageCaption: 'Sacred offerings uniting herbal wisdom, gratitude, and healing prayers across Kerala.',
    cardBannerLine: 'OM DHANVANTARAYE NAMAH  ·  HEALING HERITAGE',
    cardFooterLine: 'Nelluvai, Thrissur · Thottuva · Mukkudi · Ayurveda',
    primaryPortalUrl: 'https://nelluvayadhanwantharitemple.org/',
    primaryPortalLabel: 'nelluvayadhanwantharitemple.org',
    officialGuidanceTitle: 'Nelluvai Official Temple Desk',
    officialGuidanceBody:
      'Contact the Nelluvai Sree Dhanwanthari Temple office directly for Mukkudi herbal prasadam schedules, Dhanvantari Homam, and annual Ekadasi festival timings.',
    guideKicker: 'Healing & Ayurvedic Lineage',
    guideTitle: 'Kerala’s Living Dhanvantari Worship',
    guideDescription:
      'Discover how classical medicine, devotion, and community care converge in Dhanvantari temples.',
    guideGroups: ['All', 'Principal Shrines', 'Healing Offerings'],
    guideItems: [
      {
        number: 1,
        name: 'Nelluvai Dhanwanthari Temple',
        group: 'Principal Shrines',
        subtitle: 'Erumapatty, Thrissur',
        meaning:
          'One of Kerala’s most revered healing shrines, frequented by patients, Ayurvedic practitioners, and Ashtavaidya families for centuries.',
      },
      {
        number: 2,
        name: 'Thottuva & Maruthorvattom',
        group: 'Principal Shrines',
        subtitle: 'Ernakulam & Alappuzha',
        meaning:
          'Celebrated companion Dhanvantari kshetrams renowned for gentle evening prayers, medicinal butter offerings, and traditional Ayurvedic patronage.',
      },
      {
        number: 3,
        name: 'Mukkudi Prasadam',
        group: 'Healing Offerings',
        subtitle: 'Herbal Buttermilk Decoction',
        meaning:
          'A sacred herbal-spice buttermilk preparation blessed inside the sanctum and offered for digestive balance and vitality.',
      },
      {
        number: 4,
        name: 'Dhanvantari Trayodashi',
        group: 'Healing Offerings',
        subtitle: 'National Ayurveda Day',
        meaning:
          'Observed with deep reverence by families and vaidyas across Kerala praying for mental peace, immunity, and compassionate healing.',
      },
    ],
    governingBoardIds: ['cdb'],
    temples: [
      {
        id: 'nelluvai-dhanvantari',
        name: 'Nelluvai Sree Dhanwanthari Temple',
        role: 'Principal Ayurveda & Healing Sanctuary',
        locality: 'Nelluvai P.O., Erumapatty (Via) (680584)',
        district: 'Thrissur',
        board: 'Cochin Devaswom Board',
        phones: ['+91 9188958053'],
        email: 'admin@nelluvaidhanwantharitemple.org',
        website: 'https://nelluvayadhanwantharitemple.org/',
        note: 'Verify Mukkudi prasadam timings and special homam slots via the official portal.',
      },
    ],
    sources: [
      {
        id: 'nelluvai-src',
        category: 'Official Temple Portal',
        title: 'Nelluvai Sree Dhanwanthari Temple Official Site',
        url: 'https://nelluvayadhanwantharitemple.org/',
        description: 'Official vazhipadu details, Mukkudi traditions, and verified phone contact.',
      },
    ],
    books: [
      {
        id: 'ashtanga-hridaya-ref',
        title: 'Ashtanga Hridaya & Kerala’s Ashtavaidya Tradition',
        author: 'Vagbhata (trans. & Kerala commentaries)',
        publisher: 'Classical Ayurvedic Editions',
        language: 'Sanskrit / Malayalam / English',
        summary: 'Foundational text studied by Kerala’s traditional healing lineages invoking Lord Dhanvantari.',
      },
    ],
    hashtags: ['#Dhanvantari', '#Nelluvai', '#AyurvedaKerala', '#Mukkudi', '#HealingPrayers'],
    templates: [
      {
        id: 'dhanvantari-guide',
        label: 'Share Dhanvantari Guide',
        category: 'Ayurveda & Wellness Heritage',
        headline: {
          English: 'Nelluvai Sree Dhanwanthari — Kerala’s Sacred Shrine of Ayurveda & Healing',
          Malayalam: 'നെല്ലുവായ് ശ്രീ ധന്വന്തരി ക്ഷേത്രം — ആയുർവേദത്തിന്റെയും ആരോഗ്യത്തിന്റെയും സന്നിധി',
        },
        body: {
          English:
            'Explore verified Nelluvai Dhanwanthari Temple contacts, the tradition of Mukkudi herbal prasadam, and Kerala’s Ashtavaidya lineage.',
          Malayalam:
            'തൃശൂർ നെല്ലുവായ് ധന്വന്തരി ക്ഷേത്രത്തിലെ ഔദ്യോഗിക വിവരങ്ങളും മുക്കുടി പ്രസാദത്തിന്റെ മഹിമയും അറിയാം.',
        },
        defaultHashtags: ['#Dhanvantari', '#Nelluvai', '#AyurvedaKerala', '#KeralaTemples'],
      },
    ],
    defaultDiscoveryQuery: 'Nelluvai Dhanwanthari Temple Thrissur',
    relatedPages: [
      { slug: 'vishnu', label: 'Vishnu & Krishna', note: 'Dhanvantari is celebrated as an amsa of Maha Vishnu' },
      { slug: 'surya', label: 'Surya Deva (Adityapuram)', note: 'Solar vitality & wellness shrine in Kottayam' },
    ],
  },
};
