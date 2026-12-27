import deepaAranguImg from '../assets/images/theyyam_deepa_arangu_1797997588898.jpg';
import torchCourtyardImg from '../assets/images/kerala_theyyam_torch_courtyard_1798035982569.jpg';
import theyyamHeritageImg from '../assets/images/launch_theyyam_heritage_courtyard_1798127475425.jpg';
import gramaKavuImg from '../assets/images/kerala_grama_kavu_grove_1798035982994.jpg';
import madayikavuImg from '../assets/images/madayikavu_bhagavathi_shrine_1798128215914.jpg';
import sabarimalaHillsImg from '../assets/images/launch_sabarimala_hills_pilgrimage_1798127474583.jpg';
import lampsImg from '../assets/images/launch_kerala_temple_lamps_1798127476467.jpg';
import keralaTemplesImg from '../assets/images/kerala_temples_sanctum_1798035521805.jpg';
import kavuOfferingsImg from '../assets/images/kavu_pooja_offerings_1797997589843.jpg';
import shivaImg from '../assets/images/kerala_shiva_mahadeva_1798035853562.jpg';
import type { DeityPageConfig } from './deityPagesData';

export type AdditionalFolkDeitySlug =
  | 'kandakarnan'
  | 'kariyathan'
  | 'poomala-bhagavathi'
  | 'bharatha-koodalmanikyam'
  | 'karuppasamy-madan'
  | 'malleswaran'
  | 'valliyoorkavu'
  | 'pulpally-seetha-devi'
  | 'yakshi-rakteshwari'
  | 'brahmarakshassu-pitru';

export const ADDITIONAL_FOLK_DEITY_SLUGS: ReadonlyArray<AdditionalFolkDeitySlug> = [
  'kandakarnan',
  'kariyathan',
  'poomala-bhagavathi',
  'bharatha-koodalmanikyam',
  'karuppasamy-madan',
  'malleswaran',
  'valliyoorkavu',
  'pulpally-seetha-devi',
  'yakshi-rakteshwari',
  'brahmarakshassu-pitru',
];

export const ADDITIONAL_FOLK_DEITY_PAGES: Record<AdditionalFolkDeitySlug, DeityPageConfig> = {
  kandakarnan: {
    slug: 'kandakarnan',
    navLabel: 'Kandakarnan',
    wordmark: 'Kandakarnan Theyyam',
    pageTitle: 'Kandakarnan Theyyam — Agni Healer & Epidemic Guardian of North Malabar',
    headerSummary: 'Kannur & Kasaragod Kavus · Fire-Garlanded Protector & Vasurimala Lore',
    theme: {
      primary: '#9A3412',
      primaryHover: '#7C2D12',
      secondary: '#B45309',
      cardStart: '#2B0D04',
      cardMid: '#9A3412',
      cardEnd: '#190602',
      glowRgb: '249, 115, 22',
    },
    invocations: {
      English: 'Sree Kandakarnan Saranam · Agni Kandakarnan',
      Malayalam: 'ശ്രീ കണ്ടാകർണ്ണൻ ശരണം · അഗ്നി കണ്ടാകർണ്ണൻ',
      Tamil: 'ஸ்ரீ கண்டாகர்ணன் சரணம்',
      Telugu: 'శ్రీ కండాకర్ణన్ శరణం',
      Kannada: 'ಶ್ರೀ ಕಂಡಾಕರ್ಣನ್ ಶರಣಂ',
      Hindi: 'श्री कंटाकर्णन शरणम्',
      Marathi: 'श्री कंटाकर्णन शरणम्',
      Bengali: 'শ্রী কণ্টাকর্ণন শরণম্',
      Gujarati: 'શ્રી કંટાકર્ણન શરણમ્',
      Odia: 'ଶ୍ରୀ କଣ୍ଟାକର୍ଣ୍ଣନ ଶରଣମ୍',
      Punjabi: 'ਸ਼੍ਰੀ ਕੰਟਾਕਰਨਨ ਸ਼ਰਣਮ੍',
      Assamese: 'শ্ৰী কণ্টাকৰ্ণন শৰণম্',
    },
    heroEyebrow: 'North Malabar Fire Theyyam Tradition',
    heroTitle: 'Kandakarnan: The Fire-Crowned Healer of Sacred Groves',
    heroDescription:
      'Born from Lord Shiva’s fierce energy to cure Bhadrakali and shield villages from dreaded epidemics, Agni Kandakarnan dances wrapped in burning waist torches during Kaliyattam festivals across Kannur and Kasaragod.',
    heroImage: torchCourtyardImg,
    heroImageAlt: 'Sacred North Malabar Theyyam courtyard glowing with blazing fire torches at night',
    heroImageCaption: 'Blazing coconut-leaf torches symbolize the burning away of pestilence, impurity, and fear.',
    cardBannerLine: 'AGNI KANDAKARNAN  ·  NORTH MALABAR KAVUS',
    cardFooterLine: 'Kannur & Kasaragod · Kaliyattam (Nov–Apr) · Epidemic Guardian',
    primaryPortalUrl: 'https://www.keralatourism.org/',
    primaryPortalLabel: 'keralatourism.org',
    officialGuidanceTitle: 'Viewing Kandakarnan Kaliyattam Safely',
    officialGuidanceBody:
      'Because Kandakarnan moves swiftly with lit waist torches, maintain a respectful perimeter outside the performance ring, keep children close, and follow local Kavu committee cues.',
    guideKicker: 'Legend & Ritual Heritage',
    guideTitle: 'Core Customs of Kandakarnan & Vasurimala',
    guideDescription:
      'Explore the mythological healing bond between Lord Shiva, Bhadrakali, Kandakarnan, and Vasurimala.',
    guideGroups: ['All', 'Sacred Lore', 'Rituals'],
    guideItems: [
      {
        number: 1,
        name: 'Born from Throat & Ear',
        group: 'Sacred Lore',
        subtitle: 'Shaiva Origin',
        meaning:
          'Derived from Kanda (throat) and Karna (ear), folklore honors Kandakarnan as a fierce Shiva gana emerging to protect devotees from fever and affliction.',
      },
      {
        number: 2,
        name: 'Healer of Vasoori',
        group: 'Sacred Lore',
        subtitle: 'Paired with Vasurimala',
        meaning:
          'Honored across ancestral kavus for curing smallpox (Vasoori) and safeguarding community health before modern medicine.',
      },
      {
        number: 3,
        name: 'Agni Kandakarnan Torch Dance',
        group: 'Rituals',
        subtitle: 'Night-Long Peak Vigil',
        meaning:
          'The koladhari ties burning palm torches around the waist, leaping to thunderous chenda beats to purify the sacred grove.',
      },
      {
        number: 4,
        name: 'Co-Worship with Koormba & Bhagavathi',
        group: 'Rituals',
        subtitle: 'Kannur–Kasaragod Kavus',
        meaning:
          'Frequently performed during annual Kaliyattams inside ancestral tharavadu shrines and regional Bhagavathi groves.',
      },
    ],
    governingBoardIds: ['mdb'],
    temples: [
      {
        id: 'kannur-kandakarnan-circuit',
        name: 'North Malabar Kavu Circuit (Kannur & Kasaragod)',
        role: 'Seasonal Kaliyattam & Fire Theyyam Tradition',
        locality: 'Payyanur, Taliparamba & Nileshwar Belt',
        district: 'Kannur',
        board: 'Malabar Devaswom Board',
        phones: ['+91 497 2706336'],
        website: 'https://www.keralatourism.org/',
        note: 'DTPC Kannur seasonal inquiry line; check local Kavu calendars from November to April.',
      },
    ],
    sources: [
      {
        id: 'kt-kandakarnan',
        category: 'State Heritage Portal',
        title: 'Kerala Tourism — Theyyam Calendar & North Malabar Traditions',
        url: 'https://www.keralatourism.org/',
        description: 'Official seasonal listings for Kannur and Kasaragod Kaliyattam festivals.',
      },
    ],
    books: [
      {
        id: 'kandakarnan-ref',
        title: 'Theyyam: An Analytical Study of the Folk Culture of North Kerala',
        author: 'K.K.N. Kurup',
        publisher: 'University of Calicut / Folklore Editions',
        language: 'English / Malayalam',
        summary: 'Classic scholarship documenting Shaiva healing Theyyams including Kandakarnan and Vasurimala.',
      },
    ],
    hashtags: ['#Kandakarnan', '#AgniKandakarnan', '#Theyyam', '#Kannur', '#Kasaragod'],
    templates: [
      {
        id: 'kandakarnan-share',
        label: 'Share Heritage Note',
        category: 'North Malabar Theyyam',
        headline: {
          English: 'Kandakarnan Theyyam — The Fire-Crowned Healer of North Malabar',
          Malayalam: 'കണ്ടാകർണ്ണൻ തെയ്യം — ഉത്തര മലബാറിലെ അഗ്നിരൂപിയായ രക്ഷാകർത്താവ്',
        },
        body: {
          English:
            'Discover the legend, healing vows, and blazing Kaliyattam rituals of Kandakarnan Theyyam across Kannur and Kasaragod.',
          Malayalam:
            'കണ്ണൂരിലും കാസർഗോഡിലും കളിയാട്ടക്കാലത്ത് കെട്ടിയാടുന്ന കണ്ടാകർണ്ണൻ തെയ്യത്തിന്റെ ഐതിഹ്യവും ആചാരങ്ങളും അറിയൂ.',
        },
        defaultHashtags: ['#Kandakarnan', '#Theyyam', '#NorthMalabar'],
      },
    ],
    defaultDiscoveryQuery: 'Kandakarnan Theyyam Kannur Kasaragod Kerala',
    relatedPages: [
      { slug: 'theechamundi', label: 'Theechamundi & Raktha Chamundi', note: 'Fire-entering Ottakolam Theyyam' },
      { slug: 'gulikan', label: 'Gulikan Theyyam', note: 'Fierce Shaiva guardian of ancestral groves' },
    ],
  },

  kariyathan: {
    slug: 'kariyathan',
    navLabel: 'Kariyathan',
    wordmark: 'Kariyathan Daivam',
    pageTitle: 'Kariyathan (Thekkan Kariyathan) — Homestead & Hunter Guardian of Kolathunadu',
    headerSummary: 'Ezhom, Kannur & Kasaragod · Kottams, Livestock & Agrarian Justice',
    theme: {
      primary: '#1E3A2F',
      primaryHover: '#152A22',
      secondary: '#B45309',
      cardStart: '#0C1E17',
      cardMid: '#1E3A2F',
      cardEnd: '#08130F',
      glowRgb: '52, 211, 153',
    },
    invocations: {
      English: 'Sree Kariyathan Daivam Saranam · Thekkan Kariyathan',
      Malayalam: 'ശ്രീ കാരിയത്തൻ ദൈവം ശരണം · തെക്കൻ കാരിയത്തൻ',
      Tamil: 'ஸ்ரீ காரியத்தன் தெய்வம் சரணம்',
      Telugu: 'శ్రీ కారియత్తన్ దైవం శరణం',
      Kannada: 'ಶ್ರೀ ಕಾರಿಯತ್ತನ್ ದೈವಂ ಶರಣಂ',
      Hindi: 'श्री कारियत्तन दैवम् शरणम्',
      Marathi: 'श्री कारियत्तन दैवम् शरणम्',
      Bengali: 'শ্রী কারিয়ত্তন দৈবম্ শরণম্',
      Gujarati: 'શ્રી કારિયત્તન દૈવમ્ શરણમ્',
      Odia: 'ଶ୍ରୀ କାରିୟତ୍ତନ ଦୈବମ୍ ଶରଣମ୍',
      Punjabi: 'ਸ਼੍ਰੀ ਕਾਰਿਯੱਤਨ ਦੈਵਮ੍ ਸ਼ਰਣਮ੍',
      Assamese: 'শ্ৰী কাৰিয়ত্তন দৈৱম্ শৰণম্',
    },
    heroEyebrow: 'Kolathunadu Ancestral Guardian',
    heroTitle: 'Kariyathan Daivam: Protector of Homesteads, Forests & Harvests',
    heroDescription:
      'Deeply beloved across Kannur and Kasaragod—especially around Ezhom, Payyanur, and rural tharavadus—Kariyathan (and Thekkan Kariyathan) watches over farming households, cattle, justice, and ancestral peace.',
    heroImage: theyyamHeritageImg,
    heroImageAlt: 'Ancient North Malabar courtyard shrine surrounded by coconut palms and warm oil lamps',
    heroImageCaption: 'Revered in rural kottams and tharavadu courtyards across North Malabar.',
    cardBannerLine: 'SREE KARIYATHAN  ·  EZHOM & KOLATHUNADU',
    cardFooterLine: 'Kannur & Kasaragod · Kottams · Dhanu–Makaram Kaliyattam',
    primaryPortalUrl: 'https://www.keralatourism.org/',
    primaryPortalLabel: 'keralatourism.org',
    officialGuidanceTitle: 'Tharavadu & Kottam Etiquette',
    officialGuidanceBody:
      'Kariyathan Theyyam is frequently conducted inside ancestral family grounds (kottams) in Ezhom, Taliparamba, and Nileshwar. Respect family hosting customs, avoid flash photography near the sanctum lamp, and confirm Kaliyattam dates locally.',
    guideKicker: 'Folklore & Village Worship',
    guideTitle: 'Traditions of Kariyathan & Companion Deities',
    guideDescription:
      'Learn how hunter lore, Shaiva grace, and agrarian gratitude shape Kariyathan worship.',
    guideGroups: ['All', 'Sacred Lore', 'Community'],
    guideItems: [
      {
        number: 1,
        name: 'Shaiva & Hunter Lineage',
        group: 'Sacred Lore',
        subtitle: 'Thekkan Kariyathan Lore',
        meaning:
          'Folklore connects Kariyathan to Lord Shiva and legendary southern hunters who crossed Kolathunadu’s hills bringing righteous protection.',
      },
      {
        number: 2,
        name: 'Companion Worship with Kaikkolan',
        group: 'Sacred Lore',
        subtitle: 'Sacred Pairs',
        meaning:
          'In many North Malabar kottams, Kariyathan is invoked alongside Kaikkolan, Karivedan, or Vettakkorumakan.',
      },
      {
        number: 3,
        name: 'Guardian of Livestock & Fields',
        group: 'Community',
        subtitle: 'Agrarian Vows',
        meaning:
          'Farmers and families offer grain, lamps, and community feasts seeking protection from loss, conflict, and drought.',
      },
      {
        number: 4,
        name: 'Ezhom & Payyanur Heritage',
        group: 'Community',
        subtitle: 'Annual Thira Season',
        meaning:
          'Villages such as Ezhom preserve centuries-old Dhanu–Makaram Kaliyattam cycles uniting neighbors in Annadanam and song.',
      },
    ],
    governingBoardIds: ['mdb'],
    temples: [
      {
        id: 'ezhom-kottam-circuit',
        name: 'Ezhom & Payyanur Kariyathan Kottams',
        role: 'Ancestral Tharavadu & Kavu Worship Belt',
        locality: 'Ezhom / Payyanur Region',
        district: 'Kannur',
        board: 'Malabar Devaswom Board',
        phones: ['+91 497 2706336'],
        website: 'https://www.keralatourism.org/',
        note: 'Seasonal festivals held across Ezhom and neighboring tharavadus during Dhanu–Makaram.',
      },
    ],
    sources: [
      {
        id: 'dtpc-kannur-theyyam',
        category: 'District Tourism Portal',
        title: 'DTPC Kannur — Ezhom & Kolathunadu Theyyam Calendar',
        url: 'https://www.keralatourism.org/',
        description: 'Official district visitor guide to Kaliyattam schedules across Kannur.',
      },
    ],
    books: [
      {
        id: 'kariyathan-folklore',
        title: 'Folk Traditions & Kavu Shrines of Kolathunadu',
        author: 'Malabar Cultural Studies',
        publisher: 'Regional Heritage Editions',
        language: 'English / Malayalam',
        summary: 'Documents hunter-guardian deities including Kariyathan, Kaikkolan, and Karivedan.',
      },
    ],
    hashtags: ['#Kariyathan', '#ThekkanKariyathan', '#Ezhom', '#Kannur', '#Theyyam'],
    templates: [
      {
        id: 'kariyathan-share',
        label: 'Share Village Tradition',
        category: 'Kolathunadu Heritage',
        headline: {
          English: 'Kariyathan Daivam — North Malabar’s Beloved Guardian of Home & Harvest',
          Malayalam: 'കാരിയത്തൻ ദൈവം — ഉത്തര മലബാറിലെ കാർഷിക-കുടുംബ രക്ഷാദൈവം',
        },
        body: {
          English:
            'Explore the living Kottam rituals, hunter legends, and Dhanu–Makaram Kaliyattams of Kariyathan across Ezhom and Kannur.',
          Malayalam:
            'കണ്ണൂർ-കാസർഗോഡ് ഗ്രാമങ്ങളിലെ കാവുകളിലും കോട്ടങ്ങളിലും ആരാധിക്കപ്പെടുന്ന കാരിയത്തൻ ദൈവത്തിന്റെ പാരമ്പര്യം അറിയൂ.',
        },
        defaultHashtags: ['#Kariyathan', '#Kannur', '#Theyyam'],
      },
    ],
    defaultDiscoveryQuery: 'Ezhom Kannur Kavu Theyyam Kerala',
    relatedPages: [
      { slug: 'vettakkorumakan', label: 'Vettakkorumakan', note: 'Beloved hunter-son deity of North Kerala' },
      { slug: 'wayanadan-kulavan', label: 'Wayanadan Kulavan', note: 'Northern forest & community hunter deity' },
    ],
  },

  'poomala-bhagavathi': {
    slug: 'poomala-bhagavathi',
    navLabel: 'Aryapoomala & Poomaruthan',
    wordmark: 'Aryapoomala Bhagavathi',
    pageTitle: 'Aryapoomala Bhagavathi & Poomaruthan — Poorakali & Ocean-Voyage Heritage',
    headerSummary: 'Ramanthali, Ezhimala & Payyanur · Pooram Mahotsavam & Poorakali',
    theme: {
      primary: '#9B1C1C',
      primaryHover: '#7F1D1D',
      secondary: '#D97706',
      cardStart: '#2A0810',
      cardMid: '#881337',
      cardEnd: '#190409',
      glowRgb: '244, 114, 182',
    },
    invocations: {
      English: 'Sree Aryapoomala Bhagavathi & Poomaruthan Saranam',
      Malayalam: 'ശ്രീ ആര്യപൂമാല ഭഗവതിയും പൂമാരുതനും ശരണം',
      Tamil: 'ஸ்ரீ ஆர்யபூமாலை பகவதி சரணம்',
      Telugu: 'శ్రీ ఆర్యపూమాల భగవతి శరణం',
      Kannada: 'ಶ್ರೀ ಆರ್ಯಪೂಮಾಲ ಭಗವತಿ ಶರಣಂ',
      Hindi: 'श्री आर्यपूमाला भगवती शरणम्',
      Marathi: 'श्री आर्यपूमाला भगवती शरणम्',
      Bengali: 'শ্রী আর্যপূমালা ভগবতী শরণম্',
      Gujarati: 'શ્રી આર્યપૂમાલા ભગવતી શરણમ્',
      Odia: 'ଶ୍ରୀ ଆର୍ଯ୍ୟପୂମାଲା ଭଗବତୀ ଶରଣମ୍',
      Punjabi: 'ਸ਼੍ਰੀ ਆਰਿਯਪੂਮਾਲਾ ਭਗਵਤੀ ਸ਼ਰਣਮ੍',
      Assamese: 'শ্ৰী আৰ্যপূমালা ভগৱতী শৰণম্',
    },
    heroEyebrow: 'Coastal & Poorakali Goddess of North Malabar',
    heroTitle: 'Aryapoomala Bhagavathi & Poomaruthan: Flower, Wind & Ocean Grace',
    heroDescription:
      'According to North Malabar legend, Goddess Aryapoomala sailed across the Arabian Sea toward Ezhimala escorted by Poomaruthan—the divine wind hidden inside a flower. Their shrines celebrate Kerala’s vibrant Pooram Mahotsavam and rhythmic Poorakali.',
    heroImage: madayikavuImg,
    heroImageAlt: 'Traditional gabled Kerala Bhagavathi shrine courtyard bathed in soft dawn lamp light',
    heroImageCaption: 'Revered through floral Pooram processions, Poomaruthan Theyyam, and scholarly Poorakali debates.',
    cardBannerLine: 'ARYAPOOMALA  ·  POOMARUTHAN  ·  EZHIMALA',
    cardFooterLine: 'Payyanur · Ramanthali · Cherukunnu · Meenam Pooram',
    primaryPortalUrl: 'https://www.keralatourism.org/',
    primaryPortalLabel: 'keralatourism.org',
    officialGuidanceTitle: 'Pooram & Poorakali Festival Planning',
    officialGuidanceBody:
      'Aryapoomala herself is honored without a separate Theyyam kolam; her companion Poomaruthan performs in full splendor alongside Poorakali troupes during Meenam (March–April).',
    guideKicker: 'Ocean Legend & Living Arts',
    guideTitle: 'Sacred Traditions of Poomala Kavus',
    guideDescription:
      'Explore the poetic bond between flower-goddess, wind-captain, and North Malabar’s classical folk arts.',
    guideGroups: ['All', 'Sacred Lore', 'Festivals'],
    guideItems: [
      {
        number: 1,
        name: 'Celestial Garden to Ezhimala',
        group: 'Sacred Lore',
        subtitle: 'Marakkalam Voyage',
        meaning:
          'Folklore tells of Aryapoomala voyaging by divine ship (Marakkalam) to the Malabar coast, landing near Ezhimala and Ramanthali.',
      },
      {
        number: 2,
        name: 'Poomaruthan — Wind in a Blossom',
        group: 'Sacred Lore',
        subtitle: 'Shaiva Companion',
        meaning:
          'Literally “flower-wind,” Poomaruthan captains her vessel and performs vibrant high-energy Theyyam wearing the distinctive Kothacha Mudi crown.',
      },
      {
        number: 3,
        name: 'Poorakali & Marathukali',
        group: 'Festivals',
        subtitle: 'Temple Arts',
        meaning:
          'Men dance in tight circular unison around a lit nilavilakku lamp, singing classical verses spanning Ramayana, grammar, and devotion.',
      },
      {
        number: 4,
        name: 'Pooramkuli Bath',
        group: 'Festivals',
        subtitle: 'Meenam Spring Ritual',
        meaning:
          'Marks the joyous spring close of the nine-day Pooram festival honoring purity, blossoming harvests, and familial unity.',
      },
    ],
    governingBoardIds: ['mdb'],
    temples: [
      {
        id: 'payyanur-poomala-belt',
        name: 'Ramanthali, Ezhimala & Payyanur Poomala Kavus',
        role: 'Historic Coastal Seats of Aryapoomala & Poomaruthan',
        locality: 'Payyanur / Ramanthali / Cherukunnu',
        district: 'Kannur',
        board: 'Malabar Devaswom Board',
        phones: ['+91 497 2706336'],
        website: 'https://www.keralatourism.org/',
        note: 'Peak celebrations during Meenam Pooram Mahotsavam (March–April).',
      },
    ],
    sources: [
      {
        id: 'kt-poorakali',
        category: 'State Heritage Portal',
        title: 'Kerala Tourism — Poorakali & North Malabar Pooram Traditions',
        url: 'https://www.keralatourism.org/',
        description: 'Visitor guide to North Malabar’s classical Poorakali festival art.',
      },
    ],
    books: [
      {
        id: 'poorakali-study',
        title: 'Poorakali and Marathukali of North Kerala',
        author: 'Kerala Folklore Academy',
        publisher: 'Folklore Academy Publications',
        language: 'Malayalam / English',
        summary: 'Documents the songs, ocean legends, and Poomaruthan worship across Poomala Kavus.',
      },
    ],
    hashtags: ['#Aryapoomala', '#Poomaruthan', '#Poorakali', '#Ezhimala', '#Payyanur'],
    templates: [
      {
        id: 'poomala-share',
        label: 'Share Pooram Guide',
        category: 'Coastal Shakti Heritage',
        headline: {
          English: 'Aryapoomala & Poomaruthan — North Malabar’s Flower, Wind & Poorakali Heritage',
          Malayalam: 'ആര്യപൂമാല ഭഗവതിയും പൂമാരുതനും — ഉത്തര മലബാറിലെ പൂരക്കളി പാരമ്പര്യം',
        },
        body: {
          English:
            'Explore the ocean-voyage legend of Aryapoomala Bhagavathi, Poomaruthan Theyyam, and the vibrant Meenam Pooram celebrations.',
          Malayalam:
            'ഏഴിമല-രാമന്തളി തീരങ്ങളുമായി ബന്ധപ്പെട്ട ആര്യപൂമാല ഭഗവതിയുടെയും പൂമാരുതൻ തെയ്യത്തിന്റെയും ചരിത്രം അറിയൂ.',
        },
        defaultHashtags: ['#Aryapoomala', '#Poomaruthan', '#Poorakali'],
      },
    ],
    defaultDiscoveryQuery: 'Thayineri Sree Kurinji Temple Payyanur Kannur Kerala',
    relatedPages: [
      { slug: 'madayikavu-bhagavathi', label: 'Madayikavu Bhagavathi', note: 'Royal Kolathunadu mother shrine nearby' },
      { slug: 'cherukunnu-annapoorneshwari', label: 'Cherukunnu Annapoorneshwari', note: 'Sacred northern temple of abundance' },
    ],
  },

  'bharatha-koodalmanikyam': {
    slug: 'bharatha-koodalmanikyam',
    navLabel: 'Bharatha (Koodalmanikyam)',
    wordmark: 'Sree Bharatha (Koodalmanikyam)',
    pageTitle: 'Koodalmanikyam Temple Irinjalakuda — India’s Rare Shrine of Lord Bharatha',
    headerSummary: 'Irinjalakuda, Thrissur · Nalambalam Circuit · Official Devaswom Portal',
    theme: {
      primary: '#1E3A5F',
      primaryHover: '#172E4C',
      secondary: '#B45309',
      cardStart: '#0A192F',
      cardMid: '#1E3A5F',
      cardEnd: '#07111F',
      glowRgb: '147, 197, 253',
    },
    invocations: {
      English: 'Sree Sangameswaraya Namah · Koodalmanikyam Bharatha',
      Malayalam: 'ശ്രീ സംഗമേശ്വരായ നമഃ · കൂടൽമാണിക്യം ഭരതക്ഷേത്രം',
      Tamil: 'ஸ்ரீ சங்கமேஸ்வராய நமஹ',
      Telugu: 'శ్రీ సంగమేశ్వరాయ నమః',
      Kannada: 'ಶ್ರೀ ಸಂಗಮೇಶ್ವರಾಯ ನಮಃ',
      Hindi: 'श्री संगमेश्वराय नमः',
      Marathi: 'श्री संगमेश्वराय नमः',
      Bengali: 'শ্রী সঙ্গমেশ্বরায় নমঃ',
      Gujarati: 'શ્રી સંગમેશ્વરાય નમઃ',
      Odia: 'ଶ୍ରୀ ସଙ୍ଗମେଶ୍ୱରାୟ ନମଃ',
      Punjabi: 'ਸ਼੍ਰੀ ਸੰਗਮੇਸ਼ਵਰਾਯ ਨਮਃ',
      Assamese: 'শ্ৰী সঙ্গমেশ্বৰায় নমঃ',
    },
    heroEyebrow: 'Unique Nalambalam Heritage',
    heroTitle: 'Lord Bharatha at Koodalmanikyam: Devotion, Duty & Rare Temple Customs',
    heroDescription:
      'Located in Irinjalakuda, Thrissur, Koodalmanikyam is famed as India’s only major ancient temple dedicated exclusively to Lord Bharatha (Sangameswara), brother of Sri Rama—anchoring the cherished Karkidakam Nalambalam pilgrimage.',
    heroImage: keralaTemplesImg,
    heroImageAlt: 'Traditional copper-roofed Kerala temple courtyard framed by serene morning light',
    heroImageCaption: 'Distinctive in Kerala for having no sub-shrines, no deeparadhana, and no camphor inside the sanctum.',
    cardBannerLine: 'KOODALMANIKYAM  ·  IRINJALAKUDA  ·  NALAMBALAM',
    cardFooterLine: 'Morning 4:00–11:30 AM · Evening 5:00–8:20 PM · Medam Utsavam',
    primaryPortalUrl: 'https://www.koodalmanikyam.com',
    primaryPortalLabel: 'koodalmanikyam.com',
    officialGuidanceTitle: 'Official Koodalmanikyam Timings & Booking',
    officialGuidanceBody:
      'Darshan runs 4:00 AM–11:30 AM and 5:00 PM–8:20 PM daily. Use the official Devaswom portal (koodalmanikyam.com) for Vazhipadu bookings and Karkidakam Nalambalam crowd updates.',
    guideKicker: 'Rare Agama Customs',
    guideTitle: 'What Makes Koodalmanikyam Unique',
    guideDescription:
      'Discover the timeless practices that set Irinjalakuda’s Lord Bharatha sanctuary apart from every other temple.',
    guideGroups: ['All', 'Sacred Lore', 'Unique Customs'],
    guideItems: [
      {
        number: 1,
        name: 'Four-Brothers Nalambalam',
        group: 'Sacred Lore',
        subtitle: 'Karkidakam Pilgrimage',
        meaning:
          'Completed in a single day alongside Triprayar (Rama), Moozhikkulam (Lakshmana), and Payammal (Shatrughna) during the monsoon month of Karkidakam.',
      },
      {
        number: 2,
        name: 'Brinjal & Lotus Offerings',
        group: 'Unique Customs',
        subtitle: 'Signature Vazhipadu',
        meaning:
          'Thamaramala (lotus garland) and Vazhuthananga (brinjal) nivedyam are offered for health, peace of mind, and relief from stomach ailments.',
      },
      {
        number: 3,
        name: 'No Deeparadhana or Sub-Shrines',
        group: 'Unique Customs',
        subtitle: 'Singular Focus',
        meaning:
          'The temple uniquely contains no subsidiary deity shrines, performs no evening camphor Deeparadhana, and uses no incense inside the sanctum.',
      },
      {
        number: 4,
        name: 'Thachudaya Kaimal Heritage',
        group: 'Sacred Lore',
        subtitle: 'Historic Governance',
        meaning:
          'Traditionally guided under a dedicated Koodalmanikyam Devaswom with vibrant Medam annual festivals featuring golden caparisoned elephants.',
      },
    ],
    governingBoardIds: ['cdb'],
    temples: [
      {
        id: 'koodalmanikyam-irinjalakuda',
        name: 'Sree Koodalmanikyam Temple',
        role: 'Principal Temple of Lord Bharatha (Sangameswara)',
        locality: 'Irinjalakuda',
        district: 'Thrissur',
        board: 'Cochin Devaswom Board',
        phones: ['0480-2826631', '0480-2822631', '99617 44111'],
        email: 'contact@koodalmanikyam.com',
        website: 'https://www.koodalmanikyam.com',
        note: 'Morning: 4:00 AM–11:30 AM · Evening: 5:00 PM–8:20 PM. Official bookings via koodalmanikyam.com.',
      },
    ],
    sources: [
      {
        id: 'koodalmanikyam-official',
        category: 'Official Devaswom Portal',
        title: 'Sree Koodalmanikyam Devaswom Official Website',
        url: 'https://www.koodalmanikyam.com',
        description: 'Official timings, vazhipadu bookings, festival dates, and Nalambalam details.',
      },
    ],
    books: [
      {
        id: 'nalambalam-guide',
        title: 'Nalambalam Yatra: Sacred Guide to the Four Brothers',
        author: 'Kerala Temple Heritage Series',
        publisher: 'Thrissur Cultural Editions',
        language: 'Malayalam / English',
        summary: 'Detailed history and route notes for Triprayar, Koodalmanikyam, Moozhikkulam, and Payammal.',
      },
    ],
    hashtags: ['#Koodalmanikyam', '#Bharatha', '#Nalambalam', '#Irinjalakuda', '#Thrissur'],
    templates: [
      {
        id: 'bharatha-share',
        label: 'Share Nalambalam Guide',
        category: 'Unique Kerala Shrine',
        headline: {
          English: 'Koodalmanikyam — India’s Rare Ancient Temple Dedicated to Lord Bharatha',
          Malayalam: 'കൂടൽമാണിക്യം — ഭാരതത്തിലെ അപൂർവ്വമായ ശ്രീ ഭരതക്ഷേത്രം',
        },
        body: {
          English:
            'Plan your Nalambalam pilgrimage with official Koodalmanikyam timings (4:00–11:30 AM, 5:00–8:20 PM), phones, and sacred customs.',
          Malayalam:
            'ഇരിങ്ങാലക്കുട കൂടൽമാണിക്യം ക്ഷേത്രത്തിന്റെ ഔദ്യോഗിക ദർശന സമയവും നാലമ്പല ദർശന വിവരങ്ങളും ഇവിടെ കാണാം.',
        },
        defaultHashtags: ['#Koodalmanikyam', '#Nalambalam', '#Thrissur'],
      },
    ],
    defaultDiscoveryQuery: 'Koodalmanikyam Temple Irinjalakuda Thrissur Kerala',
    relatedPages: [
      { slug: 'rama', label: 'Sri Rama (Triprayar)', note: 'First stop of the Karkidakam Nalambalam circuit' },
      { slug: 'hanuman', label: 'Hanuman Swamy', note: 'Devoted ally of Sri Rama across Kerala shrines' },
    ],
  },

  'karuppasamy-madan': {
    slug: 'karuppasamy-madan',
    navLabel: 'Madan Thampuran & Karuppasamy',
    wordmark: 'Madan Thampuran & Karuppasamy',
    pageTitle: 'Madan Thampuran (Sudalai Madan) & Karuppasamy — South Kerala & Ghats Guardians',
    headerSummary: 'Thiruvananthapuram, Kollam & Western Ghats · Kaval Deivam Heritage',
    theme: {
      primary: '#451A03',
      primaryHover: '#2E1102',
      secondary: '#9B1C1C',
      cardStart: '#1D0A02',
      cardMid: '#5C2208',
      cardEnd: '#120601',
      glowRgb: '217, 119, 6',
    },
    invocations: {
      English: 'Sree Madan Thampuran & Karuppasamy Saranam',
      Malayalam: 'ശ്രീ മാടൻ തമ്പുരാനും കറുപ്പസ്വാമിയും ശരണം',
      Tamil: 'ஸ்ரீ சுடலை மாடன் & கருப்பசாமி சரணம்',
      Telugu: 'శ్రీ మాడన్ తంపురాన్ & కరుప్పసామి శరణం',
      Kannada: 'ಶ್ರೀ ಮಾಡನ್ ತಂಪುರಾನ್ & ಕರುಪ್ಪಸಾಮಿ ಶರಣಂ',
      Hindi: 'श्री माडन तंपुरान एवं करुप्पस्वामी शरणम्',
      Marathi: 'श्री माडन तंपुरान व करुप्पस्वामी शरणम्',
      Bengali: 'শ্রী মাডন তম্পুরান ও করুপ্পস্বামী শরণম্',
      Gujarati: 'શ્રી માડન તંપુરાન અને કરુપ્પસ્વામી શરણમ્',
      Odia: 'ଶ୍ରୀ ମାଡନ ତମ୍ପୁରାନ ଓ କରୁପ୍ପସ୍ୱାମୀ ଶରଣମ୍',
      Punjabi: 'ਸ਼੍ਰੀ ਮਾਡਨ ਤੰਪੁਰਾਨ ਅਤੇ ਕਰੁੱਪਸਵਾਮੀ ਸ਼ਰਣਮ੍',
      Assamese: 'শ্ৰী মাডন তম্পুৰান আৰু কৰুপ্পস্বামী শৰণম্',
    },
    heroEyebrow: 'South Kerala & Border Kaval Deivam',
    heroTitle: 'Madan Thampuran & Karuppasamy: Fierce Guardians of Villages & Paths',
    heroDescription:
      'Across Thiruvananthapuram, Kollam, Pathanamthitta, Palakkad, and the Sabarimala border hills, Madan Thampuran (Sudalai Madan) and Karuppasamy stand watch as protective village deities honoring truth, justice, and ancestral safety.',
    heroImage: deepaAranguImg,
    heroImageAlt: 'Glow of traditional night oil lamps illuminating a sacred southern Kerala folk courtyard',
    heroImageCaption: 'Revered in Madannada shrines with Thampuranottu songs, avil-malar, and protective vows.',
    cardBannerLine: 'MADAN THAMPURAN  ·  KARUPPASAMY  ·  KAVAL DEIVAM',
    cardFooterLine: 'South Kerala & Western Ghats · Thampuranottu · Village Protectors',
    primaryPortalUrl: 'https://www.keralatourism.org/',
    primaryPortalLabel: 'keralatourism.org',
    officialGuidanceTitle: 'Respecting Local Madannada & Border Customs',
    officialGuidanceBody:
      'Shrines vary from quiet family Madannada altars to lively annual festival courtyards. Follow dress etiquette, remove footwear, and ask temple custodians before taking photos.',
    guideKicker: 'Dravidian Folk Worship',
    guideTitle: 'Core Customs of Madan Thampuran & Karuppasamy',
    guideDescription:
      'Explore the South Kerala and Western Ghats guardian traditions bridging Kerala and Tamil heritage.',
    guideGroups: ['All', 'Guardian Lore', 'Rituals'],
    guideItems: [
      {
        number: 1,
        name: 'Shaiva Protective Lineage',
        group: 'Guardian Lore',
        subtitle: 'Kaval Deivam',
        meaning:
          'Widely revered as fierce protective aspects linked to Lord Shiva, guarding village borders, pathways, and households against harm.',
      },
      {
        number: 2,
        name: 'Thampuranottu & Nanthuni',
        group: 'Rituals',
        subtitle: 'South Kerala Songs',
        meaning:
          'Devotional ballads accompanied by the traditional stringed Nanthuni or Villadichan Pattu invoke Madan, Yakshi, and companion deities.',
      },
      {
        number: 3,
        name: 'Karuppasamy & Mountain Passes',
        group: 'Guardian Lore',
        subtitle: 'Ghats & Sabarimala Link',
        meaning:
          'In Palakkad, Idukki, and Sabarimala approach shrines (such as Karuppasamy near Erumely and Pathinettam Padi), he watches over pilgrims.',
      },
      {
        number: 4,
        name: 'Simple Rural Offerings',
        group: 'Rituals',
        subtitle: 'Avil, Malar & Lamps',
        meaning:
          'Devotees offer flattened rice (avil), puffed rice (malar), turmeric, lime, and oil lamps seeking protection and fairness.',
      },
    ],
    governingBoardIds: ['tdb'],
    temples: [
      {
        id: 'south-kerala-madannada',
        name: 'South Kerala Madannada & Ghats Shrines',
        role: 'Regional Kaval Deivam Heritage',
        locality: 'Thiruvananthapuram, Kollam & Palakkad',
        district: 'Thiruvananthapuram',
        board: 'Independent / Trust',
        phones: ['+91 471 2321132'],
        website: 'https://www.keralatourism.org/',
        note: 'Kerala Tourism general inquiry line; shrines include Ulloor, Attingal, and Ghats pass guardians.',
      },
    ],
    sources: [
      {
        id: 'kt-south-folk',
        category: 'State Heritage Portal',
        title: 'Kerala Tourism — Folk Shrines & Cultural Heritage of South Kerala',
        url: 'https://www.keralatourism.org/',
        description: 'Official cultural background on South Kerala village worship and folk music.',
      },
    ],
    books: [
      {
        id: 'south-kerala-folk',
        title: 'Village Guardians & Folk Worship of Travancore',
        author: 'South Kerala Folklore Studies',
        publisher: 'Regional Editions',
        language: 'Malayalam / English',
        summary: 'Documents Madannada shrines, Villadichan Pattu, and border guardian traditions.',
      },
    ],
    hashtags: ['#MadanThampuran', '#Karuppasamy', '#KavalDeivam', '#SouthKerala'],
    templates: [
      {
        id: 'madan-share',
        label: 'Share Guardian Lore',
        category: 'South Kerala Folk Heritage',
        headline: {
          English: 'Madan Thampuran & Karuppasamy — Guardians of South Kerala & the Ghats',
          Malayalam: 'മാടൻ തമ്പുരാനും കറുപ്പസ്വാമിയും — തെക്കൻ കേരളത്തിലെ ഗ്രാമരക്ഷാ ദൈവങ്ങൾ',
        },
        body: {
          English:
            'Learn about the Kaval Deivam traditions, Thampuranottu songs, and sacred border shrines protecting families across South Kerala.',
          Malayalam:
            'തെക്കൻ കേരളത്തിലെയും സഹ്യപർവ്വത പാതകളിലെയും മാടൻ തമ്പുരാൻ-കറുപ്പസ്വാമി ആരാധനാപാരമ്പര്യം അറിയൂ.',
        },
        defaultHashtags: ['#MadanThampuran', '#Karuppasamy', '#KeralaHeritage'],
      },
    ],
    defaultDiscoveryQuery: 'Ulloor Madan Nada Temple Thiruvananthapuram Kerala',
    relatedPages: [
      { slug: 'ayyappa', label: 'Swamy Ayyappa (Sabarimala)', note: 'Karuppasamy guards the Sabarimala ascent' },
      { slug: 'yakshi-rakteshwari', label: 'Yakshi & Rakteshwari', note: 'Companion ancestral shakti guardians' },
    ],
  },

  malleswaran: {
    slug: 'malleswaran',
    navLabel: 'Malleswaran (Attappadi)',
    wordmark: 'Attappadi Malleswaran',
    pageTitle: 'Attappadi Malleswaran Temple & Peak — Sacred Tribal Maha Shivaratri Pilgrimage',
    headerSummary: 'Agali, Attappadi (Palakkad) · Irula, Muduga & Kurumba Heritage',
    theme: {
      primary: '#14532D',
      primaryHover: '#0F3F22',
      secondary: '#B45309',
      cardStart: '#082013',
      cardMid: '#14532D',
      cardEnd: '#05140C',
      glowRgb: '110, 231, 183',
    },
    invocations: {
      English: 'Om Malleswaraya Namah · Attappadi Mudi',
      Malayalam: 'ഓം മല്ലേശ്വരായ നമഃ · അട്ടപ്പാടി മല്ലേശ്വരൻ മുടി',
      Tamil: 'ஓம் மல்லேஸ்வராய நமஹ',
      Telugu: 'ఓం మల్లేశ్వరాయ నమః',
      Kannada: 'ಓಂ ಮಲ್ಲೇಶ್ವರಾಯ ನಮಃ',
      Hindi: 'ॐ मल्लेश्वराय नमः',
      Marathi: 'ॐ मल्लेश्वराय नमः',
      Bengali: 'ওঁ মল্লেশ্বরায় নমঃ',
      Gujarati: 'ૐ મલ્લેશ્વરાય નમઃ',
      Odia: 'ଓଁ ମଲ୍ଲେଶ୍ୱରାୟ ନମଃ',
      Punjabi: 'ਓਂ ਮੱਲੇਸ਼੍ਵਰਾਯ ਨਮਃ',
      Assamese: 'ওঁ মল্লেশ্বৰায় নমঃ',
    },
    heroEyebrow: 'Indigenous Western Ghats Sanctuary',
    heroTitle: 'Malleswaran: The Sacred Peak of Attappadi’s Tribal Communities',
    heroDescription:
      'Rising 4,000 feet above the Bhavani River valley in Palakkad, Malleswaran Mudi is revered as a living natural Shivalinga by the Irula, Muduga, and Kurumba communities—crowned every Maha Shivaratri by a great ghee-and-camphor beacon.',
    heroImage: sabarimalaHillsImg,
    heroImageAlt: 'Misty towering Western Ghats mountain peak emerging in early dawn light',
    heroImageCaption: 'The annual Maha Shivaratri lamp atop Malleswaran Mudi illuminates the entire Attappadi valley.',
    cardBannerLine: 'MALLESWARAN MUDI  ·  ATTAPPADI  ·  BHAVANI VALLEY',
    cardFooterLine: 'Chemmannur / Agali, Palakkad · Maha Shivaratri Tribal Festival',
    primaryPortalUrl: 'https://www.keralatourism.org/',
    primaryPortalLabel: 'keralatourism.org',
    officialGuidanceTitle: 'Eco-Sensitive Pilgrimage & Peak Guidelines',
    officialGuidanceBody:
      'The Chemmannur riverside shrine welcomes all visitors respectfully. The summit trek to Malleswaran Mudi involves steep forest slopes—follow Kerala Forest Department permissions and Adivasi community customs, and carry zero plastic.',
    guideKicker: 'Tribal Shaiva Heritage',
    guideTitle: 'Attappadi’s Sacred Mountain & River Worship',
    guideDescription:
      'Understand the ecological reverence linking the Bhavani River, forest peaks, and ancient tribal priesthood.',
    guideGroups: ['All', 'Sacred Lore', 'Festival'],
    guideItems: [
      {
        number: 1,
        name: 'Mountain as Shivalinga',
        group: 'Sacred Lore',
        subtitle: 'Malleswaran Mudi',
        meaning:
          'Local lore tells of Shiva and Parvathy roaming Attappadi’s hills, choosing the soaring peak as their eternal dwelling.',
      },
      {
        number: 2,
        name: 'Irula, Muduga & Kurumba Custodians',
        group: 'Sacred Lore',
        subtitle: 'Living Adivasi Tradition',
        meaning:
          'Daily rites at the Chemmannur temple and annual peak observances are stewarded directly by indigenous community priests.',
      },
      {
        number: 3,
        name: 'Malleswaran Vilakku Beacon',
        group: 'Festival',
        subtitle: 'Maha Shivaratri Night',
        meaning:
          'Traditional climbers ascend the rugged summit on Shivaratri to light a massive cauldron of ghee and camphor visible across the valley.',
      },
      {
        number: 4,
        name: 'Bhavani River Gatherings',
        group: 'Festival',
        subtitle: 'Feb–Mar Vigil',
        meaning:
          'Thousands gather along the sacred Bhavani River banks for prayers, music, and shared communion with the Western Ghats.',
      },
    ],
    governingBoardIds: ['mdb'],
    temples: [
      {
        id: 'attappadi-malleswaran',
        name: 'Attappadi Malleswaran Temple (Chemmannur)',
        role: 'Principal Tribal Mountain Sanctuary',
        locality: 'Chemmannur, Agali, Attappadi',
        district: 'Palakkad',
        board: 'Independent / Trust',
        phones: ['+91 491 2538996'],
        website: 'https://www.keralatourism.org/',
        note: 'DTPC Palakkad visitor line; verify forest access rules before Maha Shivaratri summit season.',
      },
    ],
    sources: [
      {
        id: 'kt-malleswaran',
        category: 'State Heritage Portal',
        title: 'Kerala Tourism — Attappadi & Malleswaran Peak Shivaratri',
        url: 'https://www.keralatourism.org/',
        description: 'Official visitor overview of Attappadi’s tribal festival and valley ecosystem.',
      },
    ],
    books: [
      {
        id: 'attappadi-heritage',
        title: 'Indigenous Heritage & Sacred Ecology of Attappadi',
        author: 'Palakkad Cultural Archives',
        publisher: 'Regional Editions',
        language: 'English / Malayalam',
        summary: 'Explores Irula, Muduga, and Kurumba rituals centered around Malleswaran Mudi.',
      },
    ],
    hashtags: ['#Malleswaran', '#Attappadi', '#MahaShivaratri', '#Palakkad', '#WesternGhats'],
    templates: [
      {
        id: 'malleswaran-share',
        label: 'Share Peak Heritage',
        category: 'Tribal Kerala Heritage',
        headline: {
          English: 'Attappadi Malleswaran — Kerala’s Sacred Tribal Peak & Shivaratri Beacon',
          Malayalam: 'അട്ടപ്പാടി മല്ലേശ്വരൻ മുടി — ആദിവാസി സമൂഹത്തിന്റെ പുണ്യ ശിവരാത്രി സങ്കേതം',
        },
        body: {
          English:
            'Discover the indigenous Irula, Muduga, and Kurumba traditions of Malleswaran Mudi along the sacred Bhavani River.',
          Malayalam:
            'ഭവാനിപ്പുഴയുടെ തീരത്തെ അട്ടപ്പാടി മല്ലേശ്വരൻ ക്ഷേത്രത്തിന്റെയും ശിവരാത്രി വിളക്കിന്റെയും പാരമ്പര്യം അറിയൂ.',
        },
        defaultHashtags: ['#Malleswaran', '#Attappadi', '#KeralaHeritage'],
      },
    ],
    defaultDiscoveryQuery: 'Malleswaran Temple Chemmannur Agali Attappadi Palakkad Kerala',
    relatedPages: [
      { slug: 'shiva', label: 'Lord Shiva (Vadakkunnathan)', note: 'Classical & mountain Shaiva shrines of Kerala' },
      { slug: 'valliyoorkavu', label: 'Valliyoorkavu Bhagavathi', note: 'Wayanad’s cherished Adivasi & regional festival seat' },
    ],
  },

  valliyoorkavu: {
    slug: 'valliyoorkavu',
    navLabel: 'Valliyoorkavu Bhagavathi',
    wordmark: 'Valliyoorkavu Bhagavathi',
    pageTitle: 'Sree Valliyoorkavu Bhagavathi Temple — Mananthavady, Wayanad',
    headerSummary: 'Arattuthara, Mananthavady (Wayanad) · Meenam Festival · Official Contacts',
    theme: {
      primary: '#7F1D1D',
      primaryHover: '#631515',
      secondary: '#CA8A04',
      cardStart: '#260808',
      cardMid: '#7F1D1D',
      cardEnd: '#180404',
      glowRgb: '252, 211, 77',
    },
    invocations: {
      English: 'Sree Valliyoorkavu Bhagavathi Saranam · Wayanad',
      Malayalam: 'ശ്രീ വള്ളിയൂർക്കാവ് ഭഗവതി ശരണം · മാനന്തവാടി',
      Tamil: 'ஸ்ரீ வள்ளியூர்க்காவு பகவதி சரணம்',
      Telugu: 'శ్రీ వల్లియూర్కావు భగవతి శరణం',
      Kannada: 'ಶ್ರೀ ವಳ್ಳಿಯೂರ್ಕಾವು ಭಗವತಿ ಶರಣಂ',
      Hindi: 'श्री वल्लियूरक्कावु भगवती शरणम्',
      Marathi: 'श्री वल्लियूरक्कावु भगवती शरणम्',
      Bengali: 'শ্রী বল্লিয়ূরক্কাবু ভগবতী শরণম্',
      Gujarati: 'શ્રી વલ્લિયૂરક્કાવુ ભગવતી શરણમ્',
      Odia: 'ଶ୍ରୀ ବଲ୍ଲିୟୂରକ୍କାବୁ ଭଗବତୀ ଶରଣମ୍',
      Punjabi: 'ਸ਼੍ਰੀ ਵੱਲਿਯੂਰੱਕਾਵੁ ਭਗਵਤੀ ਸ਼ਰਣਮ੍',
      Assamese: 'শ্ৰী বল্লিয়ূৰক্কাবু ভগৱতী শৰণম্',
    },
    heroEyebrow: 'Supreme Mother Shrine of Wayanad',
    heroTitle: 'Valliyoorkavu Bhagavathi: Unity & Heritage of the Wayanad Plateau',
    heroDescription:
      'Set beside the Kabini tributary at Arattuthara in Mananthavady, Sree Valliyoorkavu Bhagavathi is revered as Wayanad’s foremost goddess sanctuary—uniting Adiya, Paniya, Kurichya, and local communities every March during its historic 14-day Utsavam.',
    heroImage: gramaKavuImg,
    heroImageAlt: 'Lush sacred forest grove leading to a serene traditional Kerala goddess shrine',
    heroImageCaption: 'Vana Durga, Bhadrakali, and Jala Durga honored together inside Wayanad’s revered grove.',
    cardBannerLine: 'VALLIYOORKAVU  ·  MANANTHAVADY  ·  WAYANAD',
    cardFooterLine: 'Arattuthara (670645) · Malabar Devaswom Board · 14-Day Meenam Utsavam',
    primaryPortalUrl: 'https://www.keralatourism.org/',
    primaryPortalLabel: 'keralatourism.org',
    officialGuidanceTitle: 'Verified Valliyoorkavu Office Contacts',
    officialGuidanceBody:
      'Call the Arattuthara temple office (04936-240084 / +91 9495240084) before peak 14-day Meenam Arattu crowds (March). Respect the serene riverbanks and indigenous rituals.',
    guideKicker: 'Wayanad Pilgrimage Heritage',
    guideTitle: 'The Three Aspects & Annual Utsavam',
    guideDescription:
      'Discover why Valliyoorkavu anchors both spiritual devotion and Wayanad’s communal memory.',
    guideGroups: ['All', 'Sacred Forms', 'Festival'],
    guideItems: [
      {
        number: 1,
        name: 'Vana Durga, Bhadrakali & Jala Durga',
        group: 'Sacred Forms',
        subtitle: 'Triune Presence',
        meaning:
          'Honored in three complementary aspects reflecting forest protection, righteous courage, and cool riverine grace.',
      },
      {
        number: 2,
        name: 'Adiya, Paniya & Kurichya Gathering',
        group: 'Festival',
        subtitle: 'Historic Cultural Center',
        meaning:
          'For centuries, the annual 14-day festival has brought Wayanad’s indigenous communities and farming families together in prayer and renewal.',
      },
      {
        number: 3,
        name: 'Eedhum Koorum & Kodiyettam',
        group: 'Festival',
        subtitle: 'Meenam (March)',
        meaning:
          'Distinctive bamboo lamps, oracle blessings, percussion, and river Arattu define the vibrant highland celebration.',
      },
      {
        number: 4,
        name: 'Malabar Devaswom Stewardship',
        group: 'Sacred Forms',
        subtitle: 'Arattuthara, Mananthavady',
        meaning:
          'Easily reached from Mananthavady town, making it an essential anchor alongside Thirunelly and Pulpally.',
      },
    ],
    governingBoardIds: ['mdb'],
    temples: [
      {
        id: 'valliyoorkavu-mananthavady',
        name: 'Sree Valliyoorkavu Bhagavathy Temple',
        role: 'Principal Mother Goddess Shrine of Wayanad',
        locality: 'Arattuthara, Mananthavady (670645)',
        district: 'Wayanad',
        board: 'Malabar Devaswom Board',
        phones: ['04936-240084', '+91 9495240084'],
        email: 'valliyoorkavubhagavathi@gmail.com',
        website: 'https://www.keralatourism.org/',
        note: 'Managed under Malabar Devaswom Board. Peak festival during Meenam (March).',
      },
    ],
    sources: [
      {
        id: 'kt-valliyoorkavu',
        category: 'State Heritage Portal',
        title: 'Kerala Tourism — Valliyoorkavu Bhagavathi Festival, Wayanad',
        url: 'https://www.keralatourism.org/',
        description: 'Official visitor guide to Mananthavady’s 14-day annual festival.',
      },
    ],
    books: [
      {
        id: 'wayanad-sacred-groves',
        title: 'Wayanad: Temples, Tribal Heritage & Living Festivals',
        author: 'Malabar Historical Studies',
        publisher: 'Regional Editions',
        language: 'English / Malayalam',
        summary: 'Covers Valliyoorkavu, Thirunelly, and Wayanad’s sacred community gatherings.',
      },
    ],
    hashtags: ['#Valliyoorkavu', '#Wayanad', '#Mananthavady', '#Bhagavathi', '#KeralaTemples'],
    templates: [
      {
        id: 'valliyoorkavu-share',
        label: 'Share Temple Guide',
        category: 'Wayanad Heritage',
        headline: {
          English: 'Sree Valliyoorkavu Bhagavathi — Wayanad’s Beloved Highland Sanctuary',
          Malayalam: 'ശ്രീ വള്ളിയൂർക്കാവ് ഭഗവതി — വയനാടിന്റെ പുണ്യ ആരാധനാകേന്ദ്രം',
        },
        body: {
          English:
            'Plan your Mananthavady pilgrimage with verified Valliyoorkavu office contacts (04936-240084), festival lore, and nearby circuits.',
          Malayalam:
            'മാനന്തവാടി വള്ളിയൂർക്കാവ് ഭഗവതി ക്ഷേത്രത്തിന്റെ ഫോൺ നമ്പറും ഉത്സവ വിശേഷങ്ങളും ഇവിടെ കാണാം.',
        },
        defaultHashtags: ['#Valliyoorkavu', '#Wayanad', '#KeralaTemples'],
      },
    ],
    defaultDiscoveryQuery: 'Sree Valliyoorkavu Bhagavathy Temple Mananthavady Wayanad Kerala',
    relatedPages: [
      { slug: 'pulpally-seetha-devi', label: 'Seetha Devi (Pulpally)', note: 'Rare Ramayana shrine in Wayanad' },
      { slug: 'wayanadan-kulavan', label: 'Wayanadan Kulavan', note: 'Beloved hunter-hero deity of the plateau' },
    ],
  },

  'pulpally-seetha-devi': {
    slug: 'pulpally-seetha-devi',
    navLabel: 'Seetha Devi (Pulpally)',
    wordmark: 'Seetha Devi & Lava-Kusha',
    pageTitle: 'Pulpally Seetha Devi Lava-Kusha Temple — Wayanad’s Rare Ramayana Shrine',
    headerSummary: 'Pulpally, Wayanad (673579) · Rare Mother Seetha & Twin Sons Sanctuary',
    theme: {
      primary: '#78350F',
      primaryHover: '#5C270B',
      secondary: '#14532D',
      cardStart: '#231004',
      cardMid: '#78350F',
      cardEnd: '#140902',
      glowRgb: '253, 224, 71',
    },
    invocations: {
      English: 'Sree Seetha Devi & Lava-Kusha Saranam · Pulpally',
      Malayalam: 'ശ്രീ സീതാദേവി ലവകുശ ക്ഷേത്രം · പുൽപ്പള്ളി, വയനാട്',
      Tamil: 'ஸ்ரீ சீதா தேவி & லவ-குச சரணம்',
      Telugu: 'శ్రీ సీతాదేవి & లవ-కుశ శరణం',
      Kannada: 'ಶ್ರೀ ಸೀತಾದೇವಿ & ಲವ-ಕುಶ ಶರಣಂ',
      Hindi: 'श्री सीता देवी एवं लव-कुश शरणम्',
      Marathi: 'श्री सीता देवी व लव-कुश शरणम्',
      Bengali: 'শ্রী সীতা দেবী ও লব-কুশ শরণম্',
      Gujarati: 'શ્રી સીતા દેવી અને લવ-કુશ શરણમ્',
      Odia: 'ଶ୍ରୀ ସୀତା ଦେବୀ ଓ ଲବ-କୁଶ ଶରଣମ୍',
      Punjabi: 'ਸ਼੍ਰੀ ਸੀਤਾ ਦੇਵੀ ਅਤੇ ਲਵ-ਕੁਸ਼ ਸ਼ਰਣਮ੍',
      Assamese: 'শ্ৰী সীতা দেৱী আৰু লৱ-কুশ শৰণম্',
    },
    heroEyebrow: 'Unique Ramayana Sanctuary of Kerala',
    heroTitle: 'Seetha Devi & Lava-Kusha: Pulpally’s Serene Forest Pilgrimage',
    heroDescription:
      'Set amidst Wayanad’s bamboo forests, Pulpally holds one of India’s rare ancient temples dedicated directly to Mother Seetha Devi and her twin sons Lava and Kusha—woven deeply into Kerala’s living Ramayana landscape.',
    heroImage: lampsImg,
    heroImageAlt: 'Serene traditional oil lamps glowing warmly inside a forested Kerala temple sanctum',
    heroImageCaption: 'Local lore honors Pulpally as the tranquil hermitage where Seetha Devi raised Lava and Kusha.',
    cardBannerLine: 'SEETHA DEVI  ·  LAVA-KUSHA  ·  PULPALLY',
    cardFooterLine: 'Pulpally, Wayanad (673579) · Rare Mother Seetha Sanctuary',
    primaryPortalUrl: 'https://www.keralatourism.org/',
    primaryPortalLabel: 'keralatourism.org',
    officialGuidanceTitle: 'Verified Pulpally Devaswom Contact',
    officialGuidanceBody:
      'Reach Sree Pulpally Murikkanmar Devaswom directly (+91 4936 241175 / pulpallydevaswom@gmail.com) for darshan hours and Makaram annual festival schedules.',
    guideKicker: 'Ramayana in Wayanad',
    guideTitle: 'Sacred Legends & Offerings at Pulpally',
    guideDescription:
      'Explore the enduring grace of Mother Seetha Devi and the forest geography surrounding Pulpally.',
    guideGroups: ['All', 'Sacred Story', 'Circuit'],
    guideItems: [
      {
        number: 1,
        name: 'Seetha Devi’s Hermitage',
        group: 'Sacred Story',
        subtitle: 'Valmiki Ashram Lore',
        meaning:
          'Wayanad oral tradition associates Pulpally, Valmeeki Ashram, and Ashramakkolly with the sanctuary where Seetha Devi raised Lava and Kusha.',
      },
      {
        number: 2,
        name: 'Blessings for Family & Children',
        group: 'Sacred Story',
        subtitle: 'Devotional Vows',
        meaning:
          'Families pray to Mother Seetha Devi for resilience, harmony in marriage, and the wellbeing and learning of children.',
      },
      {
        number: 3,
        name: 'Chuttuvilakku & Annual Festival',
        group: 'Circuit',
        subtitle: 'Dhanu–Makaram Season',
        meaning:
          'Draws pilgrims from across Wayanad, Kannur, and Mysuru border towns for evening lamps and traditional percussion.',
      },
      {
        number: 4,
        name: 'Wayanad Sacred Trio',
        group: 'Circuit',
        subtitle: 'Ideal Day Route',
        meaning:
          'Pairs naturally with Valliyoorkavu Bhagavathi (Mananthavady) and Thirunelly Mahavishnu Temple.',
      },
    ],
    governingBoardIds: ['mdb'],
    temples: [
      {
        id: 'pulpally-seetha-devi-temple',
        name: 'Sree Seetha Devi Lava-Kusha Temple',
        role: 'Rare Principal Sanctuary of Mother Seetha Devi',
        locality: 'Pulpally P.O. (673579)',
        district: 'Wayanad',
        board: 'Malabar Devaswom Board',
        phones: ['+91 4936 241175'],
        email: 'pulpallydevaswom@gmail.com',
        website: 'https://www.keralatourism.org/',
        note: 'Administered by Sree Pulpally Murikkanmar Devaswom. DTPC Wayanad: +91 4936 202134.',
      },
    ],
    sources: [
      {
        id: 'kt-pulpally',
        category: 'State Heritage Portal',
        title: 'Kerala Tourism — Seethadevi Temple, Pulpally, Wayanad',
        url: 'https://www.keralatourism.org/',
        description: 'Official visitor overview of Wayanad’s rare Ramayana sanctuary.',
      },
    ],
    books: [
      {
        id: 'wayanad-ramayana',
        title: 'Ramayana Sites & Sacred Groves of Wayanad',
        author: 'Kerala Heritage Studies',
        publisher: 'Regional Editions',
        language: 'English / Malayalam',
        summary: 'Traces Pulpally’s oral traditions linking Seetha Devi, Lava-Kusha, and Valmiki.',
      },
    ],
    hashtags: ['#SeethaDevi', '#Pulpally', '#LavaKusha', '#Wayanad', '#Ramayana'],
    templates: [
      {
        id: 'pulpally-share',
        label: 'Share Temple Note',
        category: 'Rare Kerala Shrine',
        headline: {
          English: 'Pulpally Seetha Devi Temple — Wayanad’s Rare Mother Seetha & Lava-Kusha Shrine',
          Malayalam: 'പുൽപ്പള്ളി സീതാദേവി ലവകുശ ക്ഷേത്രം — വയനാട്ടിലെ അപൂർവ്വ രാമായണ സങ്കേതം',
        },
        body: {
          English:
            'Explore the serene forest legends and verified contact (+91 4936 241175) for Kerala’s celebrated Seetha Devi temple in Pulpally.',
          Malayalam:
            'വയനാട് പുൽപ്പള്ളി സീതാദേവി ലവകുശ ക്ഷേത്രത്തിന്റെ ചരിത്രവും ഫോൺ നമ്പറും ഇവിടെ ലഭ്യമാണ്.',
        },
        defaultHashtags: ['#Pulpally', '#SeethaDevi', '#Wayanad'],
      },
    ],
    defaultDiscoveryQuery: 'Seetha Devi Lava Kusa Temple Pulpally Wayanad Kerala',
    relatedPages: [
      { slug: 'rama', label: 'Sri Rama (Triprayar)', note: 'Major pan-Kerala Ramayana temples' },
      { slug: 'valliyoorkavu', label: 'Valliyoorkavu Bhagavathi', note: 'Mananthavady’s mother goddess hub' },
    ],
  },

  'yakshi-rakteshwari': {
    slug: 'yakshi-rakteshwari',
    navLabel: 'Yakshi & Rakteshwari',
    wordmark: 'Yakshi & Rakteshwari',
    pageTitle: 'Yakshi (Isakki Amman) & Rakteshwari — Tharavadu & Kavu Shakti Guardians',
    headerSummary: 'South Kerala, Malabar & Tuluva Border · Ancestral Home Protectors',
    theme: {
      primary: '#881337',
      primaryHover: '#6C0F2C',
      secondary: '#9B1C1C',
      cardStart: '#2A0612',
      cardMid: '#881337',
      cardEnd: '#19030A',
      glowRgb: '251, 113, 133',
    },
    invocations: {
      English: 'Sree Rakteshwari & Yakshi Amma Saranam',
      Malayalam: 'ശ്രീ രക്തേശ്വരിയും യക്ഷി അമ്മയും ശരണം',
      Tamil: 'ஸ்ரீ இசக்கி அம்மன் & ரக்தேஸ்வரி சரணம்',
      Telugu: 'శ్రీ రక్తేశ్వరి & యక్షి అమ్మ శరణం',
      Kannada: 'ಶ್ರೀ ರಕ್ತೇಶ್ವರಿ & ಯಕ್ಷಿ ಅಮ್ಮ ಶರಣಂ',
      Hindi: 'श्री रक्तेश्वरी एवं यक्षि अम्मा शरणम्',
      Marathi: 'श्री रक्तेश्वरी व यक्षि अम्मा शरणम्',
      Bengali: 'শ্রী রক্তেশ্বরী ও যক্ষি আম্মা শরণম্',
      Gujarati: 'શ્રી રક્તેશ્વરી અને યક્ષિ અમ્મા શરણમ્',
      Odia: 'ଶ୍ରୀ ରକ୍ତେଶ୍ୱରୀ ଓ ଯକ୍ଷି ଆମ୍ମା ଶରଣମ୍',
      Punjabi: 'ਸ਼੍ਰੀ ਰਕਤੇਸ਼੍ਵਰੀ ਅਤੇ ਯਕ੍ਸ਼ਿ ਅੰਮਾ ਸ਼ਰਣਮ੍',
      Assamese: 'শ্ৰী ৰক্তেশ্বৰী আৰু যক্ষি আম্মা শৰণম্',
    },
    heroEyebrow: 'Ancestral Tharavadu & Kavu Guardians',
    heroTitle: 'Yakshi & Rakteshwari: From Folklore to Revered Family Protectors',
    heroDescription:
      'Far beyond ghost stories, Yakshi (revered in South Kerala and Kanyakumari borders as Isakki Amman) and Rakteshwari are deeply respected protective goddesses consecrated inside thousands of Kerala tharavadu compounds, serpent groves, and rural shrines.',
    heroImage: kavuOfferingsImg,
    heroImageAlt: 'Traditional Kerala sacred lamp with crimson hibiscus blossoms, turmeric, and offerings',
    heroImageCaption: 'Honored with crimson blossoms, turmeric, lime, and steady oil lamps in ancestral groves.',
    cardBannerLine: 'RAKTESHWARI  ·  YAKSHI AMMA  ·  THARAVADU SHAKTI',
    cardFooterLine: 'South, Central & North Kerala · Ancestral Shrines & Border Kovils',
    primaryPortalUrl: 'https://www.keralatourism.org/',
    primaryPortalLabel: 'keralatourism.org',
    officialGuidanceTitle: 'Reverence & Local Worship Customs',
    officialGuidanceBody:
      'Sub-shrines of Yakshi Amma and Rakteshwari appear inside both grand temples (such as southern Shakti shrines) and private family kavus. Always treat consecrated spaces with serene devotion.',
    guideKicker: 'Living Shakti Traditions',
    guideTitle: 'Understanding Yakshi, Isakki & Rakteshwari',
    guideDescription:
      'Separate respectful living worship from later literary myths across Kerala’s districts.',
    guideGroups: ['All', 'Guardian Roles', 'Offerings'],
    guideItems: [
      {
        number: 1,
        name: 'Yakshi as Protective Mother',
        group: 'Guardian Roles',
        subtitle: 'South Kerala & Isakki Amman',
        meaning:
          'Consecrated in countless southern shrines and homesteads (often alongside Madan Thampuran), Yakshi blesses mothers, infants, and justice.',
      },
      {
        number: 2,
        name: 'Rakteshwari in Kasaragod & Malabar',
        group: 'Guardian Roles',
        subtitle: 'Tuluva–Malabar Border',
        meaning:
          'Widespread in ancestral homes across Kasaragod, Kannur, and Central Kerala as a fierce guardian shielding lineages from adversity.',
      },
      {
        number: 3,
        name: 'Crimson Flowers, Turmeric & Ghee Lamps',
        group: 'Offerings',
        subtitle: 'Traditional Pooja',
        meaning:
          'Devotees offer red chethi blossoms, kumkum, turmeric, bangles, and evening lamps during Navarathri, Tuesdays, and Fridays.',
      },
      {
        number: 4,
        name: 'Pairing with Naga & Sasta',
        group: 'Guardian Roles',
        subtitle: 'Kavu Balance',
        meaning:
          'Frequently placed in quiet harmony beside Nagakkavu serpent groves and family Paradevatas to safeguard ancestral land.',
      },
    ],
    governingBoardIds: ['tdb', 'mdb'],
    temples: [
      {
        id: 'kerala-yakshi-rakteshwari',
        name: 'Kerala Tharavadu & Regional Yakshi / Rakteshwari Shrines',
        role: 'Pan-Kerala Protective Shakti Heritage',
        locality: 'Thiruvananthapuram, Kasaragod & Coastal Belt',
        district: 'Thiruvananthapuram',
        board: 'Independent / Trust',
        phones: ['+91 471 2321132'],
        website: 'https://www.keralatourism.org/',
        note: 'Found as revered sub-shrines across Travancore, Cochin, Malabar, and Tulu-border heritage homes.',
      },
    ],
    sources: [
      {
        id: 'kt-shakti-folk',
        category: 'State Heritage Portal',
        title: 'Kerala Tourism — Sacred Groves & Folk Shakti Worship',
        url: 'https://www.keralatourism.org/',
        description: 'Background overview on Kerala’s protective grove and ancestral traditions.',
      },
    ],
    books: [
      {
        id: 'yakshi-rakteshwari-ref',
        title: 'Goddesses & Guardian Spirits of Kerala’s Sacred Groves',
        author: 'Kerala Cultural Studies',
        publisher: 'Regional Editions',
        language: 'English / Malayalam',
        summary: 'Examines the transformation of Yakshi, Isakki, and Rakteshwari into protective family deities.',
      },
    ],
    hashtags: ['#Rakteshwari', '#YakshiAmma', '#IsakkiAmman', '#KeralaKavus'],
    templates: [
      {
        id: 'yakshi-share',
        label: 'Share Heritage Note',
        category: 'Ancestral Shakti',
        headline: {
          English: 'Yakshi & Rakteshwari — Protective Shakti Guardians of Kerala Homes',
          Malayalam: 'യക്ഷി അമ്മയും രക്തേശ്വരിയും — കേരളീയ തറവാടുകളുടെ രക്ഷാശക്തി',
        },
        body: {
          English:
            'Discover the respectful temple and family-grove heritage of Yakshi (Isakki Amman) and Rakteshwari across Kerala.',
          Malayalam:
            'കേരളത്തിലെ കാവുകളിലും തറവാടുകളിലും ആരാധിക്കപ്പെടുന്ന യക്ഷി അമ്മയുടെയും രക്തേശ്വരിയുടെയും പാരമ്പര്യം അറിയൂ.',
        },
        defaultHashtags: ['#Rakteshwari', '#YakshiAmma', '#KeralaHeritage'],
      },
    ],
    defaultDiscoveryQuery: 'Panchavankadu Thiruvananthapuram Kerala Temple',
    relatedPages: [
      { slug: 'karuppasamy-madan', label: 'Madan Thampuran & Karuppasamy', note: 'Companion South Kerala guardians' },
      { slug: 'panjurli-koragajja', label: 'Panjurli & Koragajja', note: 'Tuluva–Kasaragod Daiva traditions' },
    ],
  },

  'brahmarakshassu-pitru': {
    slug: 'brahmarakshassu-pitru',
    navLabel: 'Brahmarakshassu & Pitru',
    wordmark: 'Brahmarakshassu & Ancestors',
    pageTitle: 'Brahmarakshassu & Ancestral Kavu Guardians — Kerala Illam & Tharavadu Heritage',
    headerSummary: 'Pan-Kerala Illams, Manas & Tharavadus · Sacred Gratitude & Peace',
    theme: {
      primary: '#334155',
      primaryHover: '#1E293B',
      secondary: '#B45309',
      cardStart: '#0F172A',
      cardMid: '#334155',
      cardEnd: '#090E1A',
      glowRgb: '251, 191, 36',
    },
    invocations: {
      English: 'Guruve Namah · Sarva Pitru & Paradevata Saranam',
      Malayalam: 'ഗുരവേ നമഃ · ബ്രഹ്മരക്ഷസ്സും പരദേവതകളും ശരണം',
      Tamil: 'குரவே நமஹ · பித்ரு & குலதெய்வம் சரணம்',
      Telugu: 'గురవే నమః · పితృ & కులదేవత శరణం',
      Kannada: 'ಗುರವೇ ನಮಃ · ಪಿತೃ & ಕುಲದೇವತಾ ಶರಣಂ',
      Hindi: 'गुरवे नमः · सर्व पितृ एवं कुलदेवता शरणम्',
      Marathi: 'गुरवे नमः · सर्व पितृ व कुलदेवता शरणम्',
      Bengali: 'গুরবে নমঃ · সর্ব পিতৃ ও কুলদেবতা শরণম্',
      Gujarati: 'ગુરવે નમઃ · સર્વ પિતૃ અને કુલદેવતા શરણમ્',
      Odia: 'ଗୁରବେ ନମଃ · ସର୍ବ ପିତୃ ଓ କୁଳଦେବତା ଶରଣମ୍',
      Punjabi: 'ਗੁਰਵੇ ਨਮਃ · ਸਰਵ ਪਿਤ੍ਰ ਅਤੇ ਕੁਲਦੇਵਤਾ ਸ਼ਰਣਮ੍',
      Assamese: 'গুৰৱে নমঃ · সৰ্ব পিতৃ আৰু কুলদেৱতা শৰণম্',
    },
    heroEyebrow: 'Pan-Kerala Ancestral Reverence',
    heroTitle: 'Brahmarakshassu & Pitru: Honoring Scholars, Elders & Family Roots',
    heroDescription:
      'In thousands of Kerala temples and ancestral homes (Illams, Manas, and Tharavadus), small serene shrines to Brahmarakshassu and family ancestors (Karanavar / Paradevata) sit beneath trees beside the Nagas—teaching humility, gratitude, and karmic peace.',
    heroImage: shivaImg,
    heroImageAlt: 'Quiet ancient Kerala temple courtyard with stone sanctum and warm brass oil lamps',
    heroImageCaption: 'Small stone peethams lit at dusk honor learned spirits and ancestral guardians across Kerala.',
    cardBannerLine: 'BRAHMARAKSHASSU  ·  PITRU  ·  PARADEVATA',
    cardFooterLine: 'All 14 Districts · Illam & Tharavadu Shrines · Karkidakam Vavu',
    primaryPortalUrl: 'https://www.keralatourism.org/',
    primaryPortalLabel: 'keralatourism.org',
    officialGuidanceTitle: 'Quiet Evening Lamp Tradition',
    officialGuidanceBody:
      'Offer simple prayers with oil lamps, jasmine, or payasam guided by family elders or temple tantris. Karkidakam Vavu (July–August) is Kerala’s most sacred annual remembrance of ancestors.',
    guideKicker: 'Living Ancestral Heritage',
    guideTitle: 'Meaning of Brahmarakshassu & Family Guardians',
    guideDescription:
      'Understand the respectful philosophical core behind Kerala’s ubiquitous corner peetham shrines.',
    guideGroups: ['All', 'Philosophy', 'Remembrance'],
    guideItems: [
      {
        number: 1,
        name: 'Honoring Learned Souls',
        group: 'Philosophy',
        subtitle: 'Brahmarakshassu',
        meaning:
          'Rather than an object of fear, Kerala temple tradition honors a Brahmarakshassu as a scholarly, ascetic soul elevated through prayer and gratitude into a protective presence.',
      },
      {
        number: 2,
        name: 'Karanavar & Muthassi Reverence',
        group: 'Remembrance',
        subtitle: 'Tharavadu Roots',
        meaning:
          'Honoring departed elders preserves memory, family cohesion, and gratitude for the land and traditions passed down.',
      },
      {
        number: 3,
        name: 'Karkidakam Vavu Bali',
        group: 'Remembrance',
        subtitle: 'July–August New Moon',
        meaning:
          'Millions across Kerala offer thila homam and bali tharpanam at rivers and coastal beaches (Varkala, Aluva, Thirunavaya, Thiruvallam) in honor of ancestors.',
      },
      {
        number: 4,
        name: 'Evening Lamp & Simplicity',
        group: 'Philosophy',
        subtitle: 'Daily Peace',
        meaning:
          'A single brass lamp lit at dusk beside the stone seat brings stillness, humility, and harmony to the compound.',
      },
    ],
    governingBoardIds: ['tdb', 'cdb', 'mdb'],
    temples: [
      {
        id: 'thiruvallam-bali-heritage',
        name: 'Thiruvallam, Aluva & Thirunavaya Pitru Sanctuaries',
        role: 'Principal Ancestral Remembrance Riverbanks',
        locality: 'Thiruvallam / Aluva / Thirunavaya',
        district: 'Thiruvananthapuram',
        board: 'Travancore Devaswom Board',
        phones: ['+91 471 2380706'],
        website: 'https://www.keralatourism.org/',
        note: 'Primary Kerala sites for Karkidakam Vavu Bali and ancestral peace rites.',
      },
    ],
    sources: [
      {
        id: 'kt-karkidakam-vavu',
        category: 'State Heritage Portal',
        title: 'Kerala Tourism — Karkidakam Vavu & Ancestral Traditions',
        url: 'https://www.keralatourism.org/',
        description: 'Official visitor overview of Kerala’s sacred riverbanks for ancestral remembrance.',
      },
    ],
    books: [
      {
        id: 'kerala-ancestral-rites',
        title: 'Sacred Spaces of the Kerala Tharavadu',
        author: 'Kerala Architectural & Cultural Studies',
        publisher: 'Regional Editions',
        language: 'English / Malayalam',
        summary: 'Explores how Nagakkavu, Paradevata, and Brahmarakshassu peethams anchor ancestral architecture.',
      },
    ],
    hashtags: ['#Brahmarakshassu', '#KarkidakamVavu', '#Pitru', '#KeralaTharavadu'],
    templates: [
      {
        id: 'pitru-share',
        label: 'Share Remembrance Note',
        category: 'Ancestral Kerala Heritage',
        headline: {
          English: 'Brahmarakshassu & Pitru — Kerala’s Quiet Tradition of Ancestral Gratitude',
          Malayalam: 'ബ്രഹ്മരക്ഷസ്സും പിതൃപാരമ്പര്യവും — കേരളീയ തറവാടുകളുടെ കൃതജ്ഞതാ സങ്കേതം',
        },
        body: {
          English:
            'Understand the serene meaning behind Kerala’s family peethams, evening oil lamps, and Karkidakam Vavu remembrance.',
          Malayalam:
            'കേരളത്തിലെ ക്ഷേത്രങ്ങളിലും തറവാടുകളിലുമുള്ള ബ്രഹ്മരക്ഷസ്സ്, പരദേവത, കർക്കടക വാവുബലി പാരമ്പര്യങ്ങൾ അറിയൂ.',
        },
        defaultHashtags: ['#Brahmarakshassu', '#KarkidakamVavu', '#KeralaHeritage'],
      },
    ],
    defaultDiscoveryQuery: 'Thiruvallam Parasurama Temple Thiruvananthapuram Kerala',
    relatedPages: [
      { slug: 'parasurama', label: 'Parasurama (Thiruvallam)', note: 'Principal Karkidakam Vavu bali shrine' },
      { slug: 'nagaraja', label: 'Nagaraja (Mannarasala)', note: 'Sacred serpent grove companions of family compounds' },
    ],
  },
};
