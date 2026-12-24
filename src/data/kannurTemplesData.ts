import muthappanImg from '../assets/images/kerala_muthappan_madappura_1798035872234.jpg';
import subrahmanyaImg from '../assets/images/kerala_subrahmanya_swamy_1798035854520.jpg';
import madayikavuImg from '../assets/images/madayikavu_bhagavathi_shrine_1798128215914.jpg';
import cherukunnuImg from '../assets/images/cherukunnu_annapoorneshwari_temple_1798128218105.jpg';
import thiruvillamkunnuImg from '../assets/images/thiruvillamkunnu_shiva_temple_1798128215134.jpg';
import ramanthaliShankaraImg from '../assets/images/ramanthali_shankaranarayana_temple_1798128218454.jpg';
import hanumarambalamImg from '../assets/images/payyanur_hanumarambalam_temple_1798128217311.jpg';
import taliparambaImg from '../assets/images/taliparamba_rajarajeshwara_temple_1798128219597.jpg';
import type { DeityPageConfig } from './deityPagesData';

export type KannurTemplePageSlug =
  | 'parashinni-muthappan'
  | 'madayikavu-bhagavathi'
  | 'cherukunnu-annapoorneshwari'
  | 'ramanthali-thiruvillamkunnu-shiva'
  | 'ramanthali-shankaranarayana'
  | 'payyanur-subrahmanya'
  | 'payyanur-hanumarambalam'
  | 'taliparamba-krishna-shiva';

export const KANNUR_TEMPLE_PAGE_SLUGS: ReadonlyArray<KannurTemplePageSlug> = [
  'parashinni-muthappan',
  'madayikavu-bhagavathi',
  'cherukunnu-annapoorneshwari',
  'ramanthali-thiruvillamkunnu-shiva',
  'ramanthali-shankaranarayana',
  'payyanur-subrahmanya',
  'payyanur-hanumarambalam',
  'taliparamba-krishna-shiva',
];

export const KANNUR_TEMPLE_PAGES: Record<KannurTemplePageSlug, DeityPageConfig> = {
  'parashinni-muthappan': {
    slug: 'parashinni-muthappan',
    navLabel: 'Parassinikadavu Muthappan',
    wordmark: 'Parassinikadavu Muthappan',
    pageTitle: 'Parassinikadavu Sree Muthappan Madappura — Timings, Rituals & Guide',
    headerSummary: 'Valapattanam Riverbank, Kannur · Daily Vellattam & Thiruvappana',
    theme: {
      primary: '#7C2D12',
      primaryHover: '#5E200B',
      secondary: '#B45309',
      cardStart: '#230C06',
      cardMid: '#7C2D12',
      cardEnd: '#170703',
      glowRgb: '217, 119, 6',
    },
    invocations: {
      English: 'Sree Muthappan Thiruvappana & Vellattam · Parassini Madappura',
      Malayalam: 'ശ്രീ മുത്തപ്പൻ തിരുവപ്പന · പറശ്ശിനിക്കടവ് മടപ്പുര',
      Tamil: 'ஸ்ரீ முத்தப்பன் திருவப்பனை · பறசினிக்கடவு മടപ്പുര',
      Telugu: 'శ్రీ ముత్తప్పన్ తిరువప్పన · పరశ్శినక్కాడవు',
      Kannada: 'ಶ್ರೀ ಮುತ್ತಪ್ಪನ್ ತಿರುವಪ್ಪನ · ಪರಶಿನಿಕಡವು ಮಡಪ್ಪುರ',
      Hindi: 'श्री मुत्तप्पन तिरुवप्पना · परश्शिनिक्कडवु मडप्पुरा',
      Marathi: 'श्री मुत्तप्पन तिरुवप्पना · परश्शिनिक्कडवु',
      Bengali: 'শ্রী মুত্তপ্পন তিরুবপ্পনা · পরশ্বিনিক্কডবু',
      Gujarati: 'શ્રી મુત્તપ્પન તિરુવપ્પના · પરશ્શિનિક્કડવુ',
      Odia: 'ଶ୍ରୀ ମୁତ୍ତପ୍ପନ ତିରୁବପ୍ପନା · ପରଶ୍ଶିନିକ୍କଡବୁ',
      Punjabi: 'ਸ਼੍ਰੀ ਮੁੱਤੱਪਨ ਤਿਰੁਵੱਪਨਾ · ਪਰਸ਼ਿਨਿੱਕਡਵੁ',
      Assamese: 'শ্ৰী মুত্তপ্পন তিৰুবপ্পনা · পৰশ্বিনিক্কডবু',
    },
    heroEyebrow: 'Kolathunadu · Valapattanam Riverbank Sanctuary',
    heroTitle: 'Parassinikadavu Sree Muthappan: Madappura, Thiruvappana & Universal Hospitality',
    heroDescription:
      'Standing beside the calm Valapattanam river in Kannur, Parassini Madappura welcomes every pilgrim without distinction of caste or creed. Every day, devotees witness living Theyyam manifestations of Thiruvappana and Vellattam and share the temple’s famed hospitality of tea, boiled gram, and midday meals.',
    heroImage: muthappanImg,
    heroImageAlt: 'Traditional North Malabar Muthappan Madappura shrine illuminated by glowing brass oil lamps along the riverbank',
    heroImageCaption: 'Parassinikadavu Madappura — where daily Vellattam and Thiruvappana unfold beside the Valapattanam river.',
    cardBannerLine: 'SREE MUTHAPPAN SARANAM  ·  PARASSINI MADAPPURA',
    cardFooterLine: 'Parassinikadavu · Kannur 670563 · Valapattanam River',
    primaryPortalUrl: 'https://parassinimadappurasreemuthappan.com/',
    primaryPortalLabel: 'parassinimadappurasreemuthappan.com',
    officialGuidanceTitle: 'Official Parassini Madappura Darshan & Pooja Desk',
    officialGuidanceBody:
      'Unlike standard temples, daily rituals follow the Theyyam schedule (morning ~4:00 AM–12:30 PM, evening ~5:00 PM–8:30 PM). Confirm special festival timings and Payankutti vows directly with the official Madappura office before travelling.',
    guideKicker: 'Daily Rituals & Heritage',
    guideTitle: 'Inside Parassinikadavu Sree Muthappan Madappura',
    guideDescription:
      'Understand the twin manifestations of Muthappan, sacred Madappura customs, and offerings upheld across centuries.',
    guideGroups: ['All', 'Manifestations', 'Daily Rituals', 'Customs & Seva'],
    guideItems: [
      {
        number: 1,
        name: 'Thiruvappana',
        group: 'Manifestations',
        subtitle: 'Vishnu Aspect · Tall Crescent Crown',
        meaning:
          'Manifested daily in the morning wearing the majestic curved crown (Mudi) and vibrant vermilion attire, embodying supreme protection, grace, and fairness.',
      },
      {
        number: 2,
        name: 'Vellattam',
        group: 'Manifestations',
        subtitle: 'Shiva Aspect · Evening & Early Invocation',
        meaning:
          'The vigorous, approachable elder-hunter form performed at dawn and dusk, listening directly to devotees’ prayers and offering frank counsel.',
      },
      {
        number: 3,
        name: 'Thottampattu & Chenda',
        group: 'Daily Rituals',
        subtitle: 'Sacred Ballad of Muthappan',
        meaning:
          'Traditional percussion and sung narratives recounting the childhood at Ayyankara, miraculous bow-play, and divine arrival along the riverbanks of Kannur.',
      },
      {
        number: 4,
        name: 'Payankutti & Offerings',
        group: 'Daily Rituals',
        subtitle: 'Traditional Madappura Vows',
        meaning:
          'Devotees offer boiled black gram (payaru), tender coconut slices, roasted items, and traditional toddy symbolism in keeping with age-old folk practice.',
      },
      {
        number: 5,
        name: 'Universal Annadanam',
        group: 'Customs & Seva',
        subtitle: 'Tea, Payaru & Midday Meals',
        meaning:
          'Every visitor receives black tea and boiled gram regardless of background, alongside free midday meals embodying Muthappan’s egalitarian ethos.',
      },
      {
        number: 6,
        name: 'Sacred Dogs of Muthappan',
        group: 'Customs & Seva',
        subtitle: 'Bronze Vahana Offerings',
        meaning:
          'Honored as Muthappan’s loyal companions; bronze dog figurines stand at the entrance and devotees frequently offer vows dedicated to protection and justice.',
      },
      {
        number: 7,
        name: 'Kunnathoor Padi Heritage',
        group: 'Manifestations',
        subtitle: 'Hillside Ancestral Seat',
        meaning:
          'Connected to the famed annual hilltop festival at Kunnathoor Padi, celebrating Muthappan’s wanderings through the forests and hills of North Malabar.',
      },
      {
        number: 8,
        name: 'Daily Darshan Schedule',
        group: 'Customs & Seva',
        subtitle: 'Morning 4:00/5:00 AM – 12:30 PM · Evening 5:00 – 8:30 PM',
        meaning:
          'Ritual timings shift slightly on Sankramam, Puthari, and annual festival days; always verify with the official Parassini Madappura desk.',
      },
    ],
    governingBoardIds: ['mdb'],
    temples: [
      {
        id: 'parassini-main',
        name: 'Parassini Madappura Sree Muthappan Temple',
        role: 'Principal Madappura Sanctuary',
        locality: 'Parassinikadavu, Valapattanam Riverbank, Kannur – 670563',
        district: 'Kannur',
        board: 'Independent / Trust',
        phones: ['0497 278 0722', '+91 95629 80722'],
        website: 'https://parassinimadappurasreemuthappan.com/',
        note: 'Daily Thiruvappana & Vellattam. Open roughly 4:00/5:00 AM–12:30 PM and 5:00–8:30 PM (varies on festival days).',
      },
    ],
    sources: [
      {
        id: 'pm-official',
        category: 'Official Temple Portal',
        title: 'Parassini Madappura Sree Muthappan Official Website',
        url: 'https://parassinimadappurasreemuthappan.com/',
        description: 'Official information on daily Theyyam rituals, heritage, pilgrim address, and contact lines.',
      },
      {
        id: 'pm-tourism',
        category: 'State Heritage Portal',
        title: 'Kerala Tourism — Kannur Heritage & Theyyam',
        url: 'https://www.keralatourism.org/',
        description: 'Official state travel reference for Parassinikadavu, river access, and North Malabar festivals.',
      },
    ],
    books: [
      {
        id: 'pm-book-1',
        title: 'Kunnathoor Padiyum Sree Muthappanum',
        author: 'Malabar Folklore Studies',
        publisher: 'Regional Heritage Editions, Kannur',
        language: 'Malayalam',
        summary: 'Narratives of Muthappan’s legends from Kunnathoor Padi to Parassinikadavu along the Valapattanam river.',
      },
      {
        id: 'pm-book-2',
        title: 'Theyyam: The Other Gods of Malabar',
        author: 'K. K. N. Kurup',
        publisher: 'University & Cultural Press',
        language: 'English / Malayalam',
        summary: 'Foundational academic study documenting Kolathunadu Theyyam shrines including Muthappan Madappuras.',
      },
    ],
    hashtags: [
      '#Parassinikadavu',
      '#SreeMuthappan',
      '#Thiruvappana',
      '#Vellattam',
      '#KannurHeritage',
      '#TheyyamOfKerala',
      '#Kolathunadu',
      '#NorthMalabar',
    ],
    templates: [
      {
        id: 'pm-darshan',
        label: 'Daily Darshan Invite',
        category: 'DAILY MADAPPURA',
        headline: {
          English: 'Parassinikadavu Sree Muthappan — Daily Thiruvappana & Vellattam',
          Malayalam: 'പറശ്ശിനിക്കടവ് ശ്രീ മുത്തപ്പൻ — നിത്യ തിരുവപ്പനയും വെള്ളാട്ടവും',
        },
        body: {
          English:
            'Beside the serene Valapattanam river in Kannur, Parassini Madappura welcomes every pilgrim with open doors, tea, boiled gram, and midday meals. View verified contacts and ritual customs before your visit.',
          Malayalam:
            'കണ്ണൂരിലെ വളപട്ടണം പുഴയോരത്തുള്ള പറശ്ശിനിക്കടവ് മടപ്പുര എല്ലാ ഭക്തരെയും സമത്വത്തോടെ സ്വാഗതം ചെയ്യുന്നു. ദർശന സമയവും ഔദ്യോഗിക വിവരങ്ങളും ഇവിടെ കാണാം.',
        },
        defaultHashtags: ['#Parassinikadavu', '#SreeMuthappan', '#Thiruvappana', '#KannurHeritage'],
      },
      {
        id: 'pm-annadanam',
        label: 'Universal Hospitality',
        category: 'ANNADANAM SEVA',
        headline: {
          English: 'Tea, Payaru & Open-Hearted Annadanam at Parassini Madappura',
          Malayalam: 'പറശ്ശിനി മടപ്പുരയിലെ നിത്യ അന്നദാനവും സൽക്കാരവും',
        },
        body: {
          English:
            'Honoring equality and compassion, Sree Muthappan’s shrine serves every guest without barrier. Share this verified guide with families planning a Kannur pilgrimage.',
          Malayalam:
            'ജാതി-മത ഭേദമന്യേ എത്തുന്ന എല്ലാവർക്കും ചായയും പയറും ഭക്ഷണവും നൽകുന്ന പറശ്ശിനി മടപ്പുരയുടെ ചരിത്രവും സേവനങ്ങളും പങ്കുവെയ്ക്കൂ.',
        },
        defaultHashtags: ['#SreeMuthappan', '#Parassinikadavu', '#NorthMalabar', '#TheyyamOfKerala'],
      },
    ],
    defaultDiscoveryQuery: 'Parassinikadavu Muthappan Temple Kannur',
    relatedPages: [
      { slug: 'muchilot', label: 'Muchilot Bhagavathi Amma', note: 'Flagship North Malabar Kavu & Theyyam portal' },
      { slug: 'muthappan', label: 'Sree Muthappan Overview', note: 'Pan-Kerala Muthappan heritage index' },
      { slug: 'madayikavu-bhagavathi', label: 'Madayikavu Bhagavathi', note: 'Ancient Kolathiri shrine & Shiva sanctum' },
      { slug: 'taliparamba-krishna-shiva', label: 'Taliparamba Temples', note: 'Rajarajeshwara & Trichambaram Mahakshetras' },
    ],
  },

  'madayikavu-bhagavathi': {
    slug: 'madayikavu-bhagavathi',
    navLabel: 'Madayikavu Bhagavathi',
    wordmark: 'Madayikavu Bhagavathi & Shiva',
    pageTitle: 'Madayikavu Thiruvarkkattu Bhagavathi & Lord Shiva Temple — Official Guide',
    headerSummary: 'Madayi, Pazhayangadi, Kannur · Chirakkal Royal Seat & Theyyam Calendar',
    theme: {
      primary: '#881337',
      primaryHover: '#6B0F2B',
      secondary: '#B45309',
      cardStart: '#260612',
      cardMid: '#881337',
      cardEnd: '#14040B',
      glowRgb: '244, 63, 94',
    },
    invocations: {
      English: 'Sree Thiruvarkkattu Bhagavathi & Mahadeva Namah · Madayikavu',
      Malayalam: 'ശ്രീ തിരുവർക്കാട്ട് ഭഗവതിയും മഹാദേവനും · മാടായിക്കാവ്',
      Tamil: 'ஸ்ரீ திருவர்க்காட்டு பகவதி · மாடாயிக்காவு',
      Telugu: 'శ్రీ తిరువర్క్కాట్టు భగవతి · మాడాయిక్కావు',
      Kannada: 'ಶ್ರೀ ತಿರುವರ್ಕ್ಕಾಟ್ಟು ಭಗವತಿ · ಮಾಡಾಯಿಕಾವು',
      Hindi: 'श्री तिरुवर्क्काट्टु भगवती व महादेव · माडायिक्कावु',
      Marathi: 'श्री तिरुवर्क्काट्टु भगवती · माडायिक्कावु',
      Bengali: 'শ্রী তিরুবর্ক্কাট্টু ভগবতী · মাডায়িক্কাবু',
      Gujarati: 'શ્રી તિરુવર્ક્કાટ્ટુ ભગવતી · માડાયિક્કાવુ',
      Odia: 'ଶ୍ରୀ ତିରୁବର୍କ୍କାଟ୍ଟୁ ଭଗବତୀ · ମାଡାୟିକ୍କାବୁ',
      Punjabi: 'ਸ਼੍ਰੀ ਤਿਰੁਵਰੱਕਾੱਟੁ ਭਗਵਤੀ · ਮਾਡਾਇੱਕਾਵੁ',
      Assamese: 'শ্ৰী তিৰুবৰ্ক্কাট্টু ভগৱতী · মাডায়িক্কাবু',
    },
    heroEyebrow: 'Chirakkal Kovilakam · Mother Shrine of North Malabar',
    heroTitle: 'Madayikavu: Thiruvarkkattu Bhagavathi & Ancient Lord Shiva Sanctuary',
    heroDescription:
      'Revered as the ancestral Bhadrakali shrine of the Kolathiri royal house (Chirakkal Kovilakam), Madayikavu stands atop historic Madayi in Kannur. Its unique worship sequence guides pilgrims past Lord Sastha, Kshetrapalakan, and Lord Shiva before bowing before the fierce, compassionate Mother Goddess.',
    heroImage: madayikavuImg,
    heroImageAlt: 'Ancient North Malabar Bhagavathi temple courtyard at twilight lined with brass lamps and laterite walls',
    heroImageCaption: 'Twilight vilakkumadam at Madayikavu — uniting Shaktha traditions, Lord Shiva worship, and Kolathunadu Theyyam.',
    cardBannerLine: 'THIRUVARKKATTU BHAGAVATHI  ·  MADAYIKAVU KANNUR',
    cardFooterLine: 'Pazhayangadi · Madayi 670334 · Pooram & Kalasham',
    primaryPortalUrl: 'https://www.madayikavutemple.org/',
    primaryPortalLabel: 'madayikavutemple.org',
    officialGuidanceTitle: 'Official Madayikavu Temple Office & Worship Order',
    officialGuidanceBody:
      'Daily darshan runs 5:30 AM–1:00 PM (Usha Pooja ~6:00 AM, Ucha Pooja ~11:30 AM) and 5:00 PM–7:45 PM (Sandhya Pooja ~5:30 PM). Enter through the eastern nada and follow the traditional pradakshina sequence via Lord Shiva before entering the Bhagavathi sanctum.',
    guideKicker: 'Worship Sequence & Festivals',
    guideTitle: 'Sacred Order, Shiva Shrine & Annual Festivals of Madayikavu',
    guideDescription:
      'Walk the traditional circumambulatory sequence honoring both Lord Shiva and Goddess Thiruvarkkattu Bhagavathi.',
    guideGroups: ['All', 'Shrine Sequence', 'Annual Festivals'],
    guideItems: [
      {
        number: 1,
        name: 'Lord Sastha & Kshetrapalakan',
        group: 'Shrine Sequence',
        subtitle: 'Opening Salutations',
        meaning:
          'Upon entering through the eastern nada, devotees first offer salutations to Lord Sastha and guardian Kshetrapalakan who watch over the sacred compound.',
      },
      {
        number: 2,
        name: 'Ancient Lord Shiva Shrine',
        group: 'Shrine Sequence',
        subtitle: 'Essential Pre-Darshan Worship',
        meaning:
          'Central to Madayikavu’s heritage, Lord Shiva is worshipped in serene dignity alongside the Mathrusaala before devotees proceed to behold the main Goddess.',
      },
      {
        number: 3,
        name: 'Thiruvarkkattu Bhagavathi',
        group: 'Shrine Sequence',
        subtitle: 'West-Facing Bhadrakali Sanctum',
        meaning:
          'The presiding Mother Goddess revered as the fierce yet merciful guardian of Kolathunadu, uniting Vedic ritual with ancient Shaktha and Theyyam streams.',
      },
      {
        number: 4,
        name: 'Pattutsavam (Makaram)',
        group: 'Annual Festivals',
        subtitle: 'January – February',
        meaning:
          'Celebrated with devotional songs, traditional ritual lamps, and community offerings invoking the Goddess’s blessings for the agrarian year.',
      },
      {
        number: 5,
        name: 'Pooram Mahotsavam (Meenam)',
        group: 'Annual Festivals',
        subtitle: 'March – April',
        meaning:
          'One of North Kerala’s signature spring festivals featuring ceremonial processions, flower tributes (Poorakkali heritage), and large pilgrim gatherings.',
      },
      {
        number: 6,
        name: 'Kalasham (Edavam)',
        group: 'Annual Festivals',
        subtitle: 'May – June · Close of Theyyam Season',
        meaning:
          'Marks the ceremonial conclusion of the Kolathunadu Theyyam calendar as towering sacred Thirumudi crowns of Bhagavathi, Kshetrapalakan, Kalaratri, Someshwari, and Chuzhali Bhagavathy assemble.',
      },
    ],
    governingBoardIds: ['mdb'],
    temples: [
      {
        id: 'madayikavu-main',
        name: 'Sree Madayikavu Thiruvarkkattu Bhagavathi Temple',
        role: 'Principal Shrine (Bhagavathi & Lord Shiva)',
        locality: 'Pazhayangadi P.O., Madayi, Kannur – 670334',
        district: 'Kannur',
        board: 'Independent / Trust',
        phones: ['+91 497 2875834'],
        email: 'info@madayikavutemple.org',
        website: 'https://www.madayikavutemple.org/',
        note: 'Associated with Chirakkal Kovilakam. Open 5:30 AM–1:00 PM & 5:00 PM–7:45 PM daily.',
      },
    ],
    sources: [
      {
        id: 'mk-official',
        category: 'Official Temple Portal',
        title: 'Sree Madayikavu Temple Official Website',
        url: 'https://www.madayikavutemple.org/',
        description: 'Official worship timings, pradakshina sequence, festival calendar, and temple office email.',
      },
      {
        id: 'mk-kerala',
        category: 'State Heritage Portal',
        title: 'Kerala Tourism — Malabar Sacred Sites',
        url: 'https://www.keralatourism.org/',
        description: 'Travel guidance covering Madayipara, Pazhayangadi, and nearby Cherukunnu.',
      },
    ],
    books: [
      {
        id: 'mk-book-1',
        title: 'Madayikkavum Kolathunadum',
        author: 'Malabar Cultural Archive',
        publisher: 'Kannur Heritage Publications',
        language: 'Malayalam',
        summary: 'Historical overview linking Madayikavu, the Kolathiri royal lineage, and the annual Kalasham cycle.',
      },
      {
        id: 'mk-book-2',
        title: 'Temples of Kerala: Kannur District',
        author: 'S. Jayashanker',
        publisher: 'Directorate of Census Operations, Kerala',
        language: 'English',
        summary: 'Authoritative architectural and ritual survey of ancient temples across Kannur district.',
      },
    ],
    hashtags: [
      '#Madayikavu',
      '#ThiruvarkkattuBhagavathi',
      '#MadayiShiva',
      '#ChirakkalKovilakam',
      '#PooramMahotsavam',
      '#Kalasham',
      '#KannurTemples',
      '#Kolathunadu',
    ],
    templates: [
      {
        id: 'mk-darshan',
        label: 'Darshan & Sequence',
        category: 'SACRED SEQUENCE',
        headline: {
          English: 'Madayikavu: Worshipping Lord Shiva & Thiruvarkkattu Bhagavathi',
          Malayalam: 'മാടായിക്കാവ്: മഹാദേവനും തിരുവർക്കാട്ട് ഭഗവതിയും',
        },
        body: {
          English:
            'Explore the historic Kolathiri royal sanctuary in Pazhayangadi, Kannur—featuring daily darshan timings, traditional worship order past Lord Shiva, and verified temple office contacts.',
          Malayalam:
            'പഴയങ്ങാടി മാടായിക്കാവിലെ ദർശനക്രമം, മഹാദേവ സന്നിധി വന്ദനം, പൂരം–കലശം ഉത്സവ വിവരങ്ങൾ എന്നിവ ഇവിടെ അറിയാം.',
        },
        defaultHashtags: ['#Madayikavu', '#ThiruvarkkattuBhagavathi', '#KannurTemples', '#Kolathunadu'],
      },
      {
        id: 'mk-kalasham',
        label: 'Pooram & Kalasham',
        category: 'ANNUAL FESTIVALS',
        headline: {
          English: 'From Pattutsavam to Kalasham — Madayikavu’s Sacred Year',
          Malayalam: 'പാട്ടുത്സവം മുതൽ കലശം വരെ — മാടായിക്കാവ് ഉത്സവകാലം',
        },
        body: {
          English:
            'Every Edavam, the grand Kalasham at Madayikavu closes North Malabar’s traditional Theyyam season. Confirm annual dates directly with the official temple desk.',
          Malayalam:
            'ഇടവമാസത്തിലെ പെരുങ്കളിയാട്ട കലശത്തോടെ വടക്കൻ മലബാറിന്റെ തെയ്യക്കാലത്തിന് സമാപനം കുറിക്കുന്ന മാടായിക്കാവ് ചരിത്രം.',
        },
        defaultHashtags: ['#Kalasham', '#PooramMahotsavam', '#Madayikavu', '#Kolathunadu'],
      },
    ],
    defaultDiscoveryQuery: 'Madayikavu Thiruvarkkattu Bhagavathi Temple Kannur',
    relatedPages: [
      { slug: 'cherukunnu-annapoorneshwari', label: 'Cherukunnu Annapoorneshwari', note: 'Neighboring famed Devi & Annadanam temple' },
      { slug: 'parashinni-muthappan', label: 'Parassinikadavu Muthappan', note: 'Riverbank Madappura across Kannur' },
      { slug: 'ramanthali-thiruvillamkunnu-shiva', label: 'Thiruvillamkunnu Shiva', note: 'Hillside Shiva shrine near Ezhimala' },
      { slug: 'muchilot', label: 'Muchilot Bhagavathi Amma', note: 'Flagship North Malabar Devi & Theyyam hub' },
    ],
  },

  'cherukunnu-annapoorneshwari': {
    slug: 'cherukunnu-annapoorneshwari',
    navLabel: 'Cherukunnu Annapoorneshwari',
    wordmark: 'Cherukunnu Annapoorneshwari',
    pageTitle: 'Cherukunnu Sree Annapoorneshwari Temple — Timings, Annadanam & Guide',
    headerSummary: 'Cherukunnu, Kannur · Malabar Devaswom · Eternal Annadanam Shrine',
    theme: {
      primary: '#B45309',
      primaryHover: '#92400E',
      secondary: '#9B1C1C',
      cardStart: '#291504',
      cardMid: '#92400E',
      cardEnd: '#1A0D02',
      glowRgb: '245, 158, 11',
    },
    invocations: {
      English: 'Om Annapoornayai Namah · Cherukunnu Sree Annapoorneshwari',
      Malayalam: 'ഓം അന്നപൂർണ്ണായൈ നമഃ · ചെറുകുന്ന് ശ്രീ അന്നപൂർണ്ണേശ്വരി',
      Tamil: 'ஓம் அன்னபூர்ணாயை நமঃ · செறுகுன்னு',
      Telugu: 'ఓం అన్నపూర్ణాయై నమః · చెరుకున్ను',
      Kannada: 'ಓಂ ಅನ್ನಪೂರ್ಣಾಯೈ ನಮಃ · ಚೆರುಕುನ್ನು',
      Hindi: 'ॐ अन्नपूर्णायै नमः · चेरुकुन्नु श्री अन्नपूर्णेश्वरी',
      Marathi: 'ॐ अन्नपूर्णायै नमः · चेरुकुन्नु अन्नपूर्णेश्वरी',
      Bengali: 'ওম্ অন্নপূর্ণায়ৈ নমঃ · চেরুকুন্নু',
      Gujarati: 'ૐ અન્નપૂર્ણાયૈ નમઃ · ચેરુકુન્નુ',
      Odia: 'ଓଁ ଅନ୍ନପୂର୍ଣ୍ଣାୟୈ ନମଃ · ଚେରୁକୁନ୍ନୁ',
      Punjabi: 'ਓਂ ਅੰਨਪੂਰਣਾਯੈ ਨਮਃ · ਚੇਰੁਕੁੰਨੁ',
      Assamese: 'ওঁ অন্নপূৰ্ণায়ৈ নমঃ · চেৰুকুন্নু',
    },
    heroEyebrow: 'Kannur · Sanctuary of Nourishment & Abundance',
    heroTitle: 'Cherukunnu Sree Annapoorneshwari: Grace, Annadanam & Medam Festival',
    heroDescription:
      'Nestled among quiet groves near Kannapuram and Madayi in Kannur, Cherukunnu Sree Annapoorneshwari Temple is beloved as the seat of Goddess Annapoorna—bestower of nourishment, peace, and prosperity—worshipped alongside Lord Sree Krishna in a radiant copper-roofed sanctum under the Malabar Devaswom Board.',
    heroImage: cherukunnuImg,
    heroImageAlt: 'Golden morning light falling across a traditional Kerala copper-roofed Devi temple courtyard with brass uruli flowers and lamps',
    heroImageCaption: 'Morning radiance at Cherukunnu — home to daily Annadanam and timeless Shaktha devotion.',
    cardBannerLine: 'SREE ANNAPOORNESHWARI  ·  CHERUKUNNU KANNUR',
    cardFooterLine: 'Malabar Devaswom Board · Daily Annadanam · Medam Festival',
    primaryPortalUrl: 'https://www.cherukunnuannapoorneswari.in',
    primaryPortalLabel: 'cherukunnuannapoorneswari.in',
    officialGuidanceTitle: 'Official Cherukunnu Timings & Daily Annadanam',
    officialGuidanceBody:
      'Darshan typically opens 5:00 AM–12:30 PM (Nirmalya ~5:30 AM, Usha & Ucha Poojas) and 5:00 PM–7:40/8:00 PM (Deeparadhana at sunset & Athazha Pooja). Free Annadanam is traditionally served around 12:40–1:30 PM and evening ~7:50 PM. Confirm exact schedules with the temple office.',
    guideKicker: 'Daily Schedule & Traditions',
    guideTitle: 'Sanctum Worship, Annadanam & Annual Celebrations',
    guideDescription:
      'Learn about the dual worship of Annapoorneshwari and Sree Krishna, sacred meal service, and key Malayalam calendar observances.',
    guideGroups: ['All', 'Daily Poojas', 'Festivals & Seva'],
    guideItems: [
      {
        number: 1,
        name: 'Dual Sanctum Grace',
        group: 'Daily Poojas',
        subtitle: 'Annapoorneshwari & Sree Krishna',
        meaning:
          'Pilgrims offer prayers to both Goddess Annapoorneshwari and Lord Sree Krishna, harmonizing nourishing Shaktha grace with gentle Vaishnava devotion.',
      },
      {
        number: 2,
        name: 'Morning Pooja Sequence',
        group: 'Daily Poojas',
        subtitle: '5:00 AM – 12:30 PM',
        meaning:
          'Begins with Nirmalya Darshanam at ~5:30 AM, followed by Usha Pooja and midday Ucha Pooja offering traditional neyvedyams.',
      },
      {
        number: 3,
        name: 'Evening Deeparadhana',
        group: 'Daily Poojas',
        subtitle: '5:00 PM – 7:40/8:00 PM',
        meaning:
          'Hundreds of brass oil lamps illuminate the carved woodwork at sunset, followed by serene Athazha Pooja before sanctum closing.',
      },
      {
        number: 4,
        name: 'Sacred Daily Annadanam',
        group: 'Festivals & Seva',
        subtitle: 'Midday ~12:40 PM & Evening ~7:50 PM',
        meaning:
          'Living expression of the Goddess’s boon—every devotee who visits is blessed with prasadam meals, upheld by grateful families across generations.',
      },
      {
        number: 5,
        name: 'Medam Annual Festival',
        group: 'Festivals & Seva',
        subtitle: 'Begins Medam 1 (Mid-April)',
        meaning:
          'The principal multi-day festival opening on Vishu/Medam 1 with vibrant processions, traditional temple percussion, and community feasts.',
      },
      {
        number: 6,
        name: 'Navarathri & Karthika',
        group: 'Festivals & Seva',
        subtitle: 'Autumn & Winter Observances',
        meaning:
          'Devotional music, Vidyarambham, Vishu, Karthika Sankramam lamps, and Mandala prayers draw devotees from across North Malabar.',
      },
    ],
    governingBoardIds: ['mdb'],
    temples: [
      {
        id: 'cherukunnu-main',
        name: 'Cherukunnu Sree Annapoorneshwari Temple',
        role: 'Principal Shrine (Malabar Devaswom Board)',
        locality: 'Cherukunnu P.O., Kannur District, Kerala',
        district: 'Kannur',
        board: 'Malabar Devaswom Board',
        phones: ['+91 497 2862603'],
        website: 'https://www.cherukunnuannapoorneswari.in',
        note: 'Daily Annadanam lunch (~12:40–1:30 PM) & evening (~7:50 PM). Annual festival begins Medam 1.',
      },
    ],
    sources: [
      {
        id: 'ca-official',
        category: 'Official Temple Portal',
        title: 'Cherukunnu Sree Annapoorneshwari Temple Website',
        url: 'https://www.cherukunnuannapoorneswari.in',
        description: 'Official pooja timetable, Annadanam schedule, vazhipadu list, and temple office contact.',
      },
      {
        id: 'ca-mdb',
        category: 'Devaswom Board',
        title: 'Malabar Devaswom Board Official Portal',
        url: 'https://malabardevaswom.co.in',
        description: 'Statutory governance and directory details for North Kerala temples.',
      },
    ],
    books: [
      {
        id: 'ca-book-1',
        title: 'Aithihyamala (Legends of Kerala)',
        author: 'Kottarathil Sankunni',
        publisher: 'Kottayam Literary Heritage Editions',
        language: 'Malayalam / English',
        summary: 'Classic anthology illuminating Kerala’s temple lore, hospitality traditions, and sacred vows.',
      },
      {
        id: 'ca-book-2',
        title: 'Temples of Kerala: Kannur District',
        author: 'S. Jayashanker',
        publisher: 'Directorate of Census Operations, Kerala',
        language: 'English',
        summary: 'Architectural notes and festival traditions of historic shrines across Kannur.',
      },
    ],
    hashtags: [
      '#Cherukunnu',
      '#Annapoorneshwari',
      '#Annadanam',
      '#KannurTemples',
      '#MalabarDevaswom',
      '#MedamFestival',
      '#DeviBlessings',
      '#NorthMalabar',
    ],
    templates: [
      {
        id: 'ca-annadanam',
        label: 'Annadanam Blessing',
        category: 'DAILY ANNADANAM',
        headline: {
          English: 'Cherukunnu Sree Annapoorneshwari — Grace, Food & Harmony',
          Malayalam: 'ചെറുകുന്ന് ശ്രീ അന്നപൂർണ്ണേശ്വരി — നിത്യ അന്നദാനവും ദർശനവും',
        },
        body: {
          English:
            'Plan your visit to Cherukunnu Sree Annapoorneshwari Temple in Kannur with official darshan hours, daily Annadanam timings, and Malabar Devaswom reference contacts.',
          Malayalam:
            'ചെറുകുന്ന് അന്നപൂർണ്ണേശ്വരി ക്ഷേത്രത്തിലെ പൂജാ സമയങ്ങൾ, നിത്യ അന്നദാനം, മേടം ഉത്സവം എന്നിവയുടെ ഔദ്യോഗിക വിവരങ്ങൾ.',
        },
        defaultHashtags: ['#Cherukunnu', '#Annapoorneshwari', '#Annadanam', '#KannurTemples'],
      },
      {
        id: 'ca-medam',
        label: 'Medam Festival Invite',
        category: 'ANNUAL FESTIVAL',
        headline: {
          English: 'Celebrate Medam 1 Annual Festival at Cherukunnu Temple',
          Malayalam: 'ചെറുകുന്ന് ക്ഷേത്രത്തിലെ മേടം 1 വാർഷിക ഉത്സവം',
        },
        body: {
          English:
            'Welcoming the Malayalam new year from Medam 1 (mid-April), Cherukunnu Temple glows with lamps, classical music, and sacred feasts.',
          Malayalam:
            'മേടം ഒന്ന് മുതൽ ചെറുകുന്ന് അന്നപൂർണ്ണേശ്വരി ക്ഷേത്രത്തിൽ നടക്കുന്ന വാർഷിക ഉത്സവത്തിന്റെയും ആഘോഷങ്ങളുടെയും വിവരങ്ങൾ.',
        },
        defaultHashtags: ['#MedamFestival', '#Cherukunnu', '#NorthMalabar', '#Annapoorneshwari'],
      },
    ],
    defaultDiscoveryQuery: 'Cherukunnu Annapoorneshwari Temple Kannur',
    relatedPages: [
      { slug: 'madayikavu-bhagavathi', label: 'Madayikavu Bhagavathi', note: 'Nearby historic Bhadrakali & Shiva shrine' },
      { slug: 'taliparamba-krishna-shiva', label: 'Taliparamba Temples', note: 'Rajarajeshwara & Trichambaram Mahakshetras' },
      { slug: 'devi', label: 'Devi & Bhagavathi Overview', note: 'Major Shakti shrines across Kerala' },
      { slug: 'parashinni-muthappan', label: 'Parassinikadavu Muthappan', note: 'Famous riverbank sanctuary in Kannur' },
    ],
  },

  'ramanthali-thiruvillamkunnu-shiva': {
    slug: 'ramanthali-thiruvillamkunnu-shiva',
    navLabel: 'Thiruvillamkunnu Shiva',
    wordmark: 'Thiruvillamkunnu Mahadeva',
    pageTitle: 'Thiruvillamkunnu Sree Mahadeva (Shiva) Kshetram, Ramanthali — Heritage Guide',
    headerSummary: 'Ramanthali, Near Ezhimala, Kannur · Ancient Hilltop Shiva Shrine',
    theme: {
      primary: '#334155',
      primaryHover: '#1E293B',
      secondary: '#B45309',
      cardStart: '#0F172A',
      cardMid: '#334155',
      cardEnd: '#090E1A',
      glowRgb: '148, 163, 184',
    },
    invocations: {
      English: 'Om Namah Shivaya · Thiruvillamkunnu Mahadeva, Ramanthali',
      Malayalam: 'ഓം നമഃ ശിവായ · തിരുവില്ലംകുന്ന് മഹാദേവ ക്ഷേത്രം, രാമന്തളി',
      Tamil: 'ஓம் நமசிவாய · திருவில்லம்குன்னு மகாதேவர்',
      Telugu: 'ఓం నమః శివాయ · తిరువిల్లంకున్ను మహాదేవ',
      Kannada: 'ಓಂ ನಮಃ ಶಿವಾಯ · ತಿರುವಿಲ್ಲಂಕುನ್ನು ಮಹಾದೇವ',
      Hindi: 'ॐ नमः शिवाय · तिरुविल्लमकुन्नु महादेव, रामन्तली',
      Marathi: 'ॐ नमः शिवाय · तिरुविल्लमकुन्नु महादेव',
      Bengali: 'ওম্ নমঃ শিবায় · তিরুবিল্লমকুন্নু মহাদেব',
      Gujarati: 'ૐ નમઃ શિવાય · તિરુવિલ્લમકુન્નુ મહાદેવ',
      Odia: 'ଓଁ ନମଃ ଶିବାୟ · ତିରୁବିଲ୍ଲମକୁନ୍ନୁ ମହାଦେବ',
      Punjabi: 'ਓਂ ਨਮਃ ਸ਼ਿਵਾਯ · ਤਿਰੁਵਿੱਲਮਕੁੰਨੁ ਮਹਾਦੇਵ',
      Assamese: 'ওঁ নমঃ শিৱায় · তিৰুবিল্লমকুন্নু মহাদেৱ',
    },
    heroEyebrow: 'Ramanthali · Northern Slope of Historic Ezhimala',
    heroTitle: 'Thiruvillamkunnu Sree Mahadeva Kshetram: Hilltop Stillness in Ramanthali',
    heroDescription:
      'Resting on elevated laterite slopes north of the storied Ezhimala hills near Payyanur, Thiruvillamkunnu Shiva Kshetram preserves the quiet Shaivite heritage of coastal Ramanthali. Pilgrims visit for meditative Pradosham prayers, Shivaratri vigils, and ancient North Malabar temple serenity.',
    heroImage: thiruvillamkunnuImg,
    heroImageAlt: 'Ancient Kerala hilltop Mahadeva Shiva temple overlooking misty coastal hills beside a banyan tree and lamp-lit stone steps at dusk',
    heroImageCaption: 'Blue-hour silence overlooking Ezhimala — the contemplative hillside heritage of Thiruvillamkunnu Mahadeva.',
    cardBannerLine: 'OM NAMAH SHIVAYA  ·  THIRUVILLAMKUNNU RAMANTHALI',
    cardFooterLine: 'Ramanthali · Near Ezhimala · Kannur 670308',
    primaryPortalUrl: 'https://malabardevaswom.co.in',
    primaryPortalLabel: 'malabardevaswom.co.in',
    officialGuidanceTitle: 'Visitor & Regional Board Guidance',
    officialGuidanceBody:
      'Thiruvillamkunnu Mahadeva Kshetram (around Vadakkumbad/Karanthat, Ramanthali) does not publish a separate standalone phone helpline or website. Pilgrims planning Pradosham or Shivaratri visits should confirm timings locally in Ramanthali/Payyanur or through the regional Malabar Devaswom Board desk.',
    guideKicker: 'Heritage & Observances',
    guideTitle: 'Sacred Landscape & Shaivite Worship at Ramanthali',
    guideDescription:
      'Explore the hillside geography, core Shiva observances, and neighboring pilgrimage circuit around Ezhimala.',
    guideGroups: ['All', 'Sacred Landscape', 'Shaivite Rites'],
    guideItems: [
      {
        number: 1,
        name: 'Northern Ezhimala Slope',
        group: 'Sacred Landscape',
        subtitle: 'Ramanthali (670308)',
        meaning:
          'Located near the legendary hills of Ezhimala and ancient Mooshika heritage lands, offering a serene coastal-hilltop approach shaded by banyan groves.',
      },
      {
        number: 2,
        name: 'Ramanthali Sacred Circuit',
        group: 'Sacred Landscape',
        subtitle: 'Paired with Shankara Narayana Temple',
        meaning:
          'Pilgrims traditionally combine Thiruvillamkunnu Mahadeva darshan with nearby Ramanthali Sree Shankara Narayana Temple and Payyanur Subrahmanya Swamy Temple.',
      },
      {
        number: 3,
        name: 'Pradosham Evening Lamps',
        group: 'Shaivite Rites',
        subtitle: 'Dusk Vigil on Trayodashi',
        meaning:
          'Earthen and brass lamps illuminate the mossy laterite steps during twilight Pradosham prayers honoring Lord Shiva as the source of stillness.',
      },
      {
        number: 4,
        name: 'Maha Shivaratri Observance',
        group: 'Shaivite Rites',
        subtitle: 'Kumbham Month',
        meaning:
          'Families gather through the sacred night for Vilva (Koovala) leaf offerings, Panchakshara chanting, and lamps welcoming the dawn.',
      },
      {
        number: 5,
        name: 'Dhara & Koovala Archana',
        group: 'Shaivite Rites',
        subtitle: 'Traditional Cooling Offerings',
        meaning:
          'Sacred jaladhara / ksheeradhara and fresh trilobed koovala garlands remain timeless vows offered for inner peace and family wellbeing.',
      },
    ],
    governingBoardIds: ['mdb'],
    temples: [
      {
        id: 'thiruvillamkunnu-shiva',
        name: 'Thiruvillamkunnu Sree Mahadeva (Shiva) Kshetram',
        role: 'Ancient Hilltop Shiva Shrine',
        locality: 'Ramanthali (Vadakkumbad / Karanthat area), Near Ezhimala, Kannur – 670308',
        district: 'Kannur',
        board: 'Malabar Devaswom Board',
        phones: ['+91 495 2367735'],
        website: 'https://malabardevaswom.co.in',
        note: 'No standalone published shrine phone; regional Malabar Devaswom Board line listed for general administrative guidance.',
      },
    ],
    sources: [
      {
        id: 'tvk-mdb',
        category: 'Regional Devaswom Board',
        title: 'Malabar Devaswom Board',
        url: 'https://malabardevaswom.co.in',
        description: 'Official administrative oversight portal for North Malabar temples.',
      },
      {
        id: 'tvk-tourism',
        category: 'Regional Heritage',
        title: 'Kerala Tourism — Ezhimala & Payyanur Circuit',
        url: 'https://www.keralatourism.org/',
        description: 'Regional travel reference covering Ezhimala, Ramanthali, and Payyanur sacred sites.',
      },
    ],
    books: [
      {
        id: 'tvk-book-1',
        title: 'History of Kolathunadu & Ezhimala',
        author: 'Kerala Historical Research Studies',
        publisher: 'Academic Heritage Press',
        language: 'English / Malayalam',
        summary: 'Context on ancient Mooshika kingdom coastal sanctuaries surrounding Ezhimala and Ramanthali.',
      },
      {
        id: 'tvk-book-2',
        title: 'Temples of Kerala: Kannur District',
        author: 'S. Jayashanker',
        publisher: 'Directorate of Census Operations, Kerala',
        language: 'English',
        summary: 'Standard scholarly reference cataloging historic Shaivite and Vaishnavite shrines of Kannur.',
      },
    ],
    hashtags: [
      '#Thiruvillamkunnu',
      '#Ramanthali',
      '#Ezhimala',
      '#Mahadeva',
      '#KannurShiva',
      '#PayyanurCircuit',
      '#NorthMalabar',
      '#OmNamahShivaya',
    ],
    templates: [
      {
        id: 'tvk-circuit',
        label: 'Ezhimala Sacred Circuit',
        category: 'HERITAGE GUIDE',
        headline: {
          English: 'Thiruvillamkunnu Mahadeva — Quiet Shiva Sanctuary in Ramanthali',
          Malayalam: 'തിരുവില്ലംകുന്ന് മഹാദേവ ക്ഷേത്രം — രാമന്തളിയുടെ ശൈവ പൈതൃകം',
        },
        body: {
          English:
            'Discover the serene hilltop Shiva shrine on the northern side of historic Ezhimala in Ramanthali, ideal to pair with Shankara Narayana Temple and Payyanur Subrahmanya Swamy Temple.',
          Malayalam:
            'ഏഴിമലയുടെ വടക്കൻ ചരിവിലുള്ള രാമന്തളി തിരുവില്ലംകുന്ന് മഹാദേവ ക്ഷേത്രത്തിന്റെ പൈതൃകവും സമീപ ക്ഷേത്ര ദർശന വഴികളും.',
        },
        defaultHashtags: ['#Thiruvillamkunnu', '#Ramanthali', '#Ezhimala', '#KannurShiva'],
      },
    ],
    defaultDiscoveryQuery: 'Thiruvillamkunnu Shiva Temple Ramanthali Kannur',
    relatedPages: [
      { slug: 'ramanthali-shankaranarayana', label: 'Ramanthali Shankara Narayana', note: 'Ancient 10th-century Gajaprishta Tali temple' },
      { slug: 'payyanur-subrahmanya', label: 'Payyanur Subrahmanya Swamy', note: 'Historic Parasurama temple in Payyanur' },
      { slug: 'payyanur-hanumarambalam', label: 'Payyanur Hanumarambalam', note: 'Raghavapuram shrine facing Ezhimala' },
      { slug: 'shiva', label: 'Lord Shiva Overview', note: 'Major Mahadeva temples across Kerala' },
    ],
  },

  'ramanthali-shankaranarayana': {
    slug: 'ramanthali-shankaranarayana',
    navLabel: 'Ramanthali Shankara Narayana',
    wordmark: 'Ramanthali Shankara Narayana',
    pageTitle: 'Ramanthali Sree Shankara Narayana Temple — Gajaprishta Heritage & Festival',
    headerSummary: 'Thekkumbad, Ramanthali, Kannur · Northernmost Tali Temple (928–1132 CE)',
    theme: {
      primary: '#1E3A5F',
      primaryHover: '#152A46',
      secondary: '#92400E',
      cardStart: '#0A192B',
      cardMid: '#1E3A5F',
      cardEnd: '#07121E',
      glowRgb: '96, 165, 250',
    },
    invocations: {
      English: 'Hari Hara Roopaya Namah · Ramanthali Sree Shankara Narayana',
      Malayalam: 'ഹരിഹര രൂപായ നമഃ · രാമന്തളി ശ്രീ ശങ്കരനാരായണ ക്ഷേത്രം',
      Tamil: 'ஹரிஹர ரூபாய நமঃ · ராமந்தளி சங்கரநாராயணர்',
      Telugu: 'హరిహర రూపాయ నమః · రామంతళి శంకరనారాయణ',
      Kannada: 'ಹರಿಹರ ರೂಪಾಯ ನಮಃ · ರಾಮಂತಳಿ ಶಂಕರನಾರಾಯಣ',
      Hindi: 'हरिहर रूपाय नमः · रामन्तली श्री शंकरनारायण मंदिर',
      Marathi: 'हरिहर रूपाय नमः · रामन्तली शंकरनारायण',
      Bengali: 'হরিহর রূপায় নমঃ · রামন্তলি শঙ্করনারায়ণ',
      Gujarati: 'હરિહર રૂપાય નમઃ · રામન્તલી શંકરનારાયણ',
      Odia: 'ହରିହର ରୂପାୟ ନମଃ · ରାମନ୍ତଳି ଶଙ୍କରନାରାୟଣ',
      Punjabi: 'ਹਰਿਹਰ ਰੂਪਾਯ ਨਮਃ · ਰਾਮੰਤਲੀ ਸ਼ੰਕਰਨਾਰਾਯਣ',
      Assamese: 'হৰিহৰ ৰূপায় নমঃ · ৰামন্তলি শংকৰনাৰায়ণ',
    },
    heroEyebrow: 'Northernmost Tali Temple · 928–1132 CE Epigraphy',
    heroTitle: 'Ramanthali Sree Shankara Narayana: Rare Gajaprishta Sanctum of Hari-Hara',
    heroDescription:
      'Celebrated as Kerala’s northernmost ancient Tali temple, Ramanthali Sree Shankara Narayana houses a rare nearly 6-foot panchaloha idol uniting Lord Shiva on the right and Lord Vishnu on the left inside a curved elephant-back (Gajaprishta) sanctum dating back over a millennium.',
    heroImage: ramanthaliShankaraImg,
    heroImageAlt: 'Rare ancient Kerala Gajaprishta apsidal curved copper-roofed sanctum glowing with warm vilakkumadam brass lamps at dusk',
    heroImageCaption: 'Classic Gajaprishta architecture echoing the millennial Hari-Hara sanctuary at Thekkumbad, Ramanthali.',
    cardBannerLine: 'HARI HARA NAMAH  ·  RAMANTHALI SHANKARA NARAYANA',
    cardFooterLine: 'Thekkumbad, Ramanthali 670308 · Meenam 17–22 Utsavam',
    primaryPortalUrl: 'https://www.keralatourism.org/',
    primaryPortalLabel: 'keralatourism.org',
    officialGuidanceTitle: 'Heritage Reference & Festival Coordination',
    officialGuidanceBody:
      'Ramanthali Sree Shankara Narayana Temple does not operate a standalone official website. The annual Kodiyetta Mahotsavam runs Meenam 17–22 (March–April) featuring Thidambu Nritham and Pallivetta. Use the published Kerala Tourism festival listing reference (+91-4985-223600) or confirm directly on-site in Thekkumbad.',
    guideKicker: 'Architecture, Epigraphy & Festival',
    guideTitle: 'Treasures of the Northernmost Tali Sanctuary',
    guideDescription:
      'Discover the temple’s thousand-year-old inscriptions, rare Hari-Hara panchaloha idol, and traditional offerings.',
    guideGroups: ['All', 'Architecture & History', 'Festival & Offerings'],
    guideItems: [
      {
        number: 1,
        name: '928–1132 CE Inscriptions',
        group: 'Architecture & History',
        subtitle: 'Epigraphical Antiquity',
        meaning:
          'Unearthed stone inscriptions document over a thousand years of continuous stewardship by historic local families (Kodiyam, Puzhukkunadu, Kambungadu Nambiar & Koyithatta Pothuval) and later Taliyil Thirumumbu.',
      },
      {
        number: 2,
        name: '6-Foot Panchaloha Idol',
        group: 'Architecture & History',
        subtitle: 'Composite Hari-Hara Form',
        meaning:
          'A rare full-standing nearly 6-foot five-metal idol depicting Lord Shiva on the right half and Lord Vishnu on the left half—symbolizing non-dual cosmic harmony.',
      },
      {
        number: 3,
        name: 'Gajaprishta Sreekovil',
        group: 'Architecture & History',
        subtitle: 'Curved Elephant-Back Style',
        meaning:
          'Its distinctive apsidal sanctum roof curves like the back of a resting elephant, making it an architectural gem of North Malabar.',
      },
      {
        number: 4,
        name: 'Valiyavattalam Payasam',
        group: 'Festival & Offerings',
        subtitle: 'Santhana Soubhagya Offering',
        meaning:
          'Devotees pray here for progeny (Santhana Soubhagyam), traditionally offering Valiyavattalam Payasam and Kadali Pazham.',
      },
      {
        number: 5,
        name: 'Meenam 17–22 Mahotsavam',
        group: 'Festival & Offerings',
        subtitle: 'Annual Kodiyetta Festival (March–April)',
        meaning:
          'Opens with Kodiyettam on Meenam 17 and culminates on Meenam 22 with Pallivetta, Prasadam Oottu, and Kodiyirakku.',
      },
      {
        number: 6,
        name: 'Thidambu Nritham & Kolkali',
        group: 'Festival & Offerings',
        subtitle: 'Living North Malabar Arts',
        meaning:
          'Traditional priest-dancers perform the stately Thidambu Nritham with rhythmic melam alongside Kolkali, Kalavara Nirakkal, and bhajans.',
      },
    ],
    governingBoardIds: ['mdb'],
    temples: [
      {
        id: 'ramanthali-sn-main',
        name: 'Ramanthali Sree Shankara Narayana Temple',
        role: 'Northernmost Ancient Tali Temple',
        locality: 'Thekkumbad, Ramanthali, Kannur – 670308 (9.2 km from Payyanur)',
        district: 'Kannur',
        board: 'Malabar Devaswom Board',
        phones: ['+91 4985 223600'],
        website: 'https://www.keralatourism.org/',
        note: 'Phone reflects Kerala Tourism festival listing coordination reference. Annual Utsavam: Meenam 17–22.',
      },
    ],
    sources: [
      {
        id: 'rsn-kerala',
        category: 'State Heritage Portal',
        title: 'Kerala Tourism — Festival & Heritage Reference',
        url: 'https://www.keralatourism.org/',
        description: 'Official Kerala festival directory documenting Ramanthali Shankara Narayana Mahotsavam.',
      },
      {
        id: 'rsn-mdb',
        category: 'Regional Devaswom Board',
        title: 'Malabar Devaswom Board',
        url: 'https://malabardevaswom.co.in',
        description: 'Regional temple supervision body for historic Malabar Tali temples.',
      },
    ],
    books: [
      {
        id: 'rsn-book-1',
        title: 'South Indian Inscriptions (Kerala & Malabar Volumes)',
        author: 'Archaeological Survey of India',
        publisher: 'ASI Publications',
        language: 'English / Malayalam',
        summary: 'Epigraphical records preserving ancient temple grants and medieval Malayalam script from Ramanthali.',
      },
      {
        id: 'rsn-book-2',
        title: 'Temples of Kerala: Kannur District',
        author: 'S. Jayashanker',
        publisher: 'Directorate of Census Operations, Kerala',
        language: 'English',
        summary: 'Detailed notes on Gajaprishta architecture and ritual traditions across Kannur.',
      },
    ],
    hashtags: [
      '#Ramanthali',
      '#ShankaraNarayana',
      '#HariHara',
      '#TaliTemple',
      '#Gajaprishta',
      '#ThidambuNritham',
      '#PayyanurHeritage',
      '#KannurTemples',
    ],
    templates: [
      {
        id: 'rsn-utsavam',
        label: 'Meenam Utsavam Guide',
        category: 'ANNUAL FESTIVAL',
        headline: {
          English: 'Ramanthali Shankara Narayana — Meenam 17–22 Thidambu Nritham',
          Malayalam: 'രാമന്തളി ശങ്കരനാരായണ ക്ഷേത്രം — മീനം 17–22 ഉത്സവം',
        },
        body: {
          English:
            'Explore Kerala’s northernmost ancient Tali temple in Thekkumbad, Ramanthali—home to a rare 6-foot Hari-Hara panchaloha idol, Gajaprishta sanctum, and Valiyavattalam Payasam.',
          Malayalam:
            'കേരളത്തിലെ ഏറ്റവും വടക്കേയറ്റത്തുള്ള തളി ക്ഷേത്രമായ രാമന്തളി ശങ്കരനാരായണ ക്ഷേത്രത്തിലെ ഗജപൃഷ്ഠ ശ്രീകോവിലും വലിയവട്ടളം പായസവും മീനം ഉത്സവവും.',
        },
        defaultHashtags: ['#Ramanthali', '#ShankaraNarayana', '#ThidambuNritham', '#KannurTemples'],
      },
    ],
    defaultDiscoveryQuery: 'Ramanthali Shankara Narayana Temple Kannur',
    relatedPages: [
      { slug: 'ramanthali-thiruvillamkunnu-shiva', label: 'Thiruvillamkunnu Shiva', note: 'Nearby hilltop Mahadeva shrine in Ramanthali' },
      { slug: 'payyanur-subrahmanya', label: 'Payyanur Subrahmanya Swamy', note: '9 km away · Historic Aradhana Mahotsavam' },
      { slug: 'vishnu', label: 'Vishnu & Krishna Overview', note: 'Major Vaishnava temples of Kerala' },
      { slug: 'shiva', label: 'Lord Shiva Overview', note: 'Major Shaivite sanctuaries across Kerala' },
    ],
  },

  'payyanur-subrahmanya': {
    slug: 'payyanur-subrahmanya',
    navLabel: 'Payyanur Subrahmanya',
    wordmark: 'Payyanur Subrahmanya Swamy',
    pageTitle: 'Payyanur Sree Subrahmanya Swamy Temple — Aradhana, Pavithra Mothiram & Guide',
    headerSummary: 'Maniyan Road, Payyanur · Malabar Devaswom · Palani of Kerala',
    theme: {
      primary: '#9A3412',
      primaryHover: '#7C2D12',
      secondary: '#B45309',
      cardStart: '#290E05',
      cardMid: '#9A3412',
      cardEnd: '#190803',
      glowRgb: '251, 146, 60',
    },
    invocations: {
      English: 'Vettrivel Muruganukku Arohara · Payyanur Sree Subrahmanya Swamy',
      Malayalam: 'ഓം ശരവണ ഭവ · പയ്യന്നൂർ ശ്രീ സുബ്രഹ്മണ്യ സ്വാമി ക്ഷേത്രം',
      Tamil: 'வெற்றிவேல் முருகனுக்கு அரோகரா · பையனூர்',
      Telugu: 'ఓం శరవణ భవ · పయ్యనూర్ శ్రీ సుబ్రహ్మణ్య స్వామి',
      Kannada: 'ಓಂ ಶರವಣ ಭವ · ಪಯ್ಯನೂರು ಶ್ರೀ ಸುಬ್ರಹ್ಮಣ್ಯ ಸ್ವಾಮಿ',
      Hindi: 'ॐ शरवण भव · पय्यन्नूर श्री सुब्रह्मण्य स्वामी मंदिर',
      Marathi: 'ॐ शरवण भव · पय्यन्नूर सुब्रह्मण्य स्वामी',
      Bengali: 'ওম্ শরবণ ভব · পয্যন্নূর সুব্রহ্মণ্য স্বামী',
      Gujarati: 'ૐ શરવણ ભવ · પય્યન્નૂર સુબ્રહ્મણ્ય સ્વામી',
      Odia: 'ଓଁ ଶରବଣ ଭବ · ପୟ୍ୟନ୍ନୂର ସୁବ୍ରହ୍ମଣ୍ୟ ସ୍ବାମୀ',
      Punjabi: 'ਓਂ ਸ਼ਰਵਣ ਭਵ · ਪਯੰਨੂਰ ਸੁਬ੍ਰਹਮਣ੍ਯ ਸਵਾਮੀ',
      Assamese: 'ওঁ শৰৱণ ভৱ · পয্যন্নূৰ সুব্ৰহ্মণ্য স্বামী',
    },
    heroEyebrow: 'Ancient Parasurama Gramam · Palani of Kerala',
    heroTitle: 'Payyanur Sree Subrahmanya Swamy: Aradhana & Sacred Pavithra Mothiram',
    heroDescription:
      'Founded according to legend by Sage Parasurama as the heart of historic Payyanur Gramam, this revered Maha Subrahmanya sanctuary houses a striking 6-foot Bala-warrior idol inside a two-tiered Gajaprishta sanctum. Known worldwide for the sacred Pavithra Mothiram ring and its 14-day Aradhana festival without elephants or flag hoisting.',
    heroImage: subrahmanyaImg,
    heroImageAlt: 'Traditional Kerala Subrahmanya Swamy temple courtyard glowing with warm brass lamps and copper-roofed sanctum',
    heroImageCaption: 'Sacred sanctum of Lord Subrahmanya Swamy in Payyanur — honoring ancient Parasurama Maryada traditions.',
    cardBannerLine: 'OM SARAVANA BHAVA  ·  PAYYANUR SUBRAHMANYA SWAMY',
    cardFooterLine: 'Maniyan Road, Payyanur 670307 · Pavithra Mothiram',
    primaryPortalUrl: 'https://sstemplepayyanur.in/',
    primaryPortalLabel: 'sstemplepayyanur.in',
    officialGuidanceTitle: 'Official Payyanur Devaswom Office & Pavithra Mothiram',
    officialGuidanceBody:
      'Daily darshan runs 4:00 AM–12:00 PM and 5:00 PM–9:00 PM. Traditional gold/darbha Pavithra Mothiram rings must be ordered and consecrated strictly through official temple procedures. Call 04985 205116 or +91 9400135116 before travelling.',
    guideKicker: 'Unique Customs & History',
    guideTitle: 'Parasurama Heritage, Pavithra Mothiram & Aradhana Festival',
    guideDescription:
      'Explore the remarkable ritual disciplines that set Payyanur apart among South India’s Subrahmanya sanctuaries.',
    guideGroups: ['All', 'Sacred Heritage', 'Unique Customs'],
    guideItems: [
      {
        number: 1,
        name: 'Parasurama Gramam',
        group: 'Sacred Heritage',
        subtitle: '6-Foot Bala Subrahmanya Idol',
        meaning:
          'Attributed to Sage Parasurama as a spiritual center of ancient Malabar, with customary laws historically documented in the famed Payyanur Pattola.',
      },
      {
        number: 2,
        name: '1788 Destruction & 1838 Consecration',
        group: 'Sacred Heritage',
        subtitle: 'Rebuilt in Strict Vastu',
        meaning:
          'After fire damaged the temple during Tipu Sultan’s 1788 campaign, devotees faithfully reconstructed the two-tiered Gajaprishta sanctum and reconsecrated the idol in the 19th century.',
      },
      {
        number: 3,
        name: 'Payyanur Pavithra Mothiram',
        group: 'Unique Customs',
        subtitle: 'Sacred Consecrated Ring',
        meaning:
          'Crafted traditionally in darbha or gold under strict purity observances and energized through sanctum rituals inside the temple before being worn.',
      },
      {
        number: 4,
        name: 'No Kodimaram & No Elephants',
        group: 'Unique Customs',
        subtitle: 'Distinct Festival Discipline',
        meaning:
          'Unlike most major Kerala shrines, Payyanur has no flagstaff (kodimaram) and conducts its entire 14-day festival without caparisoned elephants.',
      },
      {
        number: 5,
        name: '14-Day Aradhana Mahotsavam',
        group: 'Unique Customs',
        subtitle: 'Begins Vrishchikam 1 (Mid-November)',
        meaning:
          'Grand Samaradhana opening North Malabar’s festive season, highlighted by Thidambu Ezhunnallathu, Thidambu Nritham, Panchavadyam, and Pandi Melam.',
      },
      {
        number: 6,
        name: 'Thaipooyam & Shashti',
        group: 'Sacred Heritage',
        subtitle: 'Year-Round Murugan Vows',
        meaning:
          'Devotees observe Skanda Shashti fasting, Kavadi processions, and Thaipooyam prayers seeking courage, wisdom, and grace.',
      },
    ],
    governingBoardIds: ['mdb'],
    temples: [
      {
        id: 'payyanur-ss-main',
        name: 'Payyanur Sree Subrahmanya Swamy Temple',
        role: 'Principal Maha Subrahmanya Shrine',
        locality: 'Maniyan Road, Payyanur, Kannur – 670307',
        district: 'Kannur',
        board: 'Malabar Devaswom Board',
        phones: ['04985 205116', '+91 9400135116'],
        email: 'sstemplepayyanur@gmail.com',
        website: 'https://sstemplepayyanur.in/',
        note: 'Open 4:00 AM–12:00 PM & 5:00 PM–9:00 PM. Official Pavithra Mothiram consecration desk.',
      },
    ],
    sources: [
      {
        id: 'ps-official',
        category: 'Official Temple Portal',
        title: 'Payyanur Sree Subrahmanya Swamy Temple Official Site',
        url: 'https://sstemplepayyanur.in/',
        description: 'Direct temple office contacts, vazhipadu list, Pavithra Mothiram info, and history.',
      },
      {
        id: 'ps-tourism',
        category: 'State Heritage Portal',
        title: 'Kerala Tourism — Payyanur Aradhana Mahotsavam',
        url: 'https://www.keralatourism.org/',
        description: 'Festival calendar coverage and regional pilgrim guidance for Payyanur.',
      },
    ],
    books: [
      {
        id: 'ps-book-1',
        title: 'Payyanur Pattola (Early Malayalam Verse)',
        author: 'Traditional Malabar Archive',
        publisher: 'University Historical Editions',
        language: 'Malayalam',
        summary: 'One of the earliest known Malayalam literary works preserving medieval trade and temple customs of Payyanur.',
      },
      {
        id: 'ps-book-2',
        title: 'Temples of Kerala: Kannur District',
        author: 'S. Jayashanker',
        publisher: 'Directorate of Census Operations, Kerala',
        language: 'English',
        summary: 'Documents the distinctive Gajaprishta sanctum and festival customs of Payyanur Subrahmanya Temple.',
      },
    ],
    hashtags: [
      '#PayyanurSubrahmanya',
      '#PavithraMothiram',
      '#AradhanaMahotsavam',
      '#PalaniOfKerala',
      '#KannurTemples',
      '#ThidambuNritham',
      '#OmSaravanaBhava',
      '#MalabarDevaswom',
    ],
    templates: [
      {
        id: 'ps-aradhana',
        label: 'Aradhana Festival Invite',
        category: 'VRISHCHIKAM 1',
        headline: {
          English: 'Payyanur Aradhana Mahotsavam — 14 Days of Thidambu Nritham',
          Malayalam: 'പയ്യന്നൂർ ആരാധന മഹോത്സവം — തിടമ്പുനൃത്തവും സമരാധനയും',
        },
        body: {
          English:
            'Beginning Vrishchikam 1 each year, Payyanur Sree Subrahmanya Swamy Temple celebrates a rare 14-day festival guided by Parasurama Maryada—with official contact info and daily timings.',
          Malayalam:
            'വൃശ്ചികം ഒന്നിന് ആരംഭിക്കുന്ന പയ്യന്നൂർ ശ്രീ സുബ്രഹ്മണ്യ സ്വാമി ക്ഷേത്രത്തിലെ 14 ദിവസത്തെ ആരാധന മഹോത്സവ വിവരങ്ങൾ.',
        },
        defaultHashtags: ['#PayyanurSubrahmanya', '#AradhanaMahotsavam', '#ThidambuNritham', '#KannurTemples'],
      },
      {
        id: 'ps-mothiram',
        label: 'Pavithra Mothiram Info',
        category: 'SACRED TRADITION',
        headline: {
          English: 'Official Guide to the Sacred Payyanur Pavithra Mothiram',
          Malayalam: 'പയ്യന്നൂർ പവിത്രമോതിരം — ഔദ്യോഗിക വിവരങ്ങൾ',
        },
        body: {
          English:
            'Learn how the renowned Pavithra Mothiram ring is consecrated inside Payyanur Sree Subrahmanya Swamy Temple and contact the Devaswom office directly.',
          Malayalam:
            'പയ്യന്നൂർ ക്ഷേത്രത്തിൽ പൂജിച്ച് നൽകുന്ന പവിത്രമോതിരത്തെക്കുറിച്ചും ഔദ്യോഗിക ബന്ധപ്പെടൽ വിവരങ്ങളെക്കുറിച്ചും അറിയൂ.',
        },
        defaultHashtags: ['#PavithraMothiram', '#PayyanurSubrahmanya', '#MalabarDevaswom'],
      },
    ],
    defaultDiscoveryQuery: 'Payyanur Sree Subrahmanya Swamy Temple',
    relatedPages: [
      { slug: 'payyanur-hanumarambalam', label: 'Payyanur Hanumarambalam', note: 'Ancient Raghavapuram valley shrine near Ezhimala' },
      { slug: 'ramanthali-shankaranarayana', label: 'Ramanthali Shankara Narayana', note: 'Ancient Gajaprishta Hari-Hara shrine' },
      { slug: 'subrahmanya', label: 'Subrahmanya Overview', note: 'Major Murugan sanctuaries across Kerala' },
      { slug: 'taliparamba-krishna-shiva', label: 'Taliparamba Temples', note: 'Rajarajeshwara & Trichambaram Mahakshetras' },
    ],
  },

  'payyanur-hanumarambalam': {
    slug: 'payyanur-hanumarambalam',
    navLabel: 'Payyanur Hanumarambalam',
    wordmark: 'Payyanur Hanumarambalam',
    pageTitle: 'Payyanur Hanumarambalam (Sree Raghavapuram Temple) — Legend, Timings & Guide',
    headerSummary: 'Cheruthazham, Mandoor, Payyanur · Ezhimala Valley · Sri Rama & Hanuman',
    theme: {
      primary: '#C2410C',
      primaryHover: '#9A3412',
      secondary: '#14532D',
      cardStart: '#2C1004',
      cardMid: '#C2410C',
      cardEnd: '#190802',
      glowRgb: '249, 115, 22',
    },
    invocations: {
      English: 'Jai Sri Ram · Jaya Anjaneya · Sree Raghavapuram Hanumarambalam',
      Malayalam: 'ജയ് ശ്രീറാം · ശ്രീരാഘവപുരം ഹനുമാരമ്പലം, ചെറുതാഴം',
      Tamil: 'ஜெய் ஸ்ரீராம் · அனுமாறம்பலம், பையனூர்',
      Telugu: 'జై శ్రీరామ్ · రాఘవపురం హనుమారంబలం',
      Kannada: 'ಜೈ ಶ್ರೀರಾಮ್ · ರಾಘವಪುರಂ ಹನುಮಾರಂಬಲಂ',
      Hindi: 'जय श्री राम · जय बजरंगबली · राघवपुरम हनुमारम्बलम',
      Marathi: 'जय श्री राम · राघवपुरम हनुमारम्बलम',
      Bengali: 'জয় শ্রীরাম · রাঘবপুরম হনুমারম্বলম',
      Gujarati: 'જય શ્રી રામ · રાઘવપુરમ હનુમારમ્બલમ',
      Odia: 'ଜୟ ଶ୍ରୀରାମ · ରାଘବପୁରମ ହନୁମାରମ୍ବଲମ',
      Punjabi: 'ਜੈ ਸ਼੍ਰੀ ਰਾਮ · ਰਾਘਵਪੁਰਮ ਹਨੁਮਾਰੰਬਲਮ',
      Assamese: 'জয় শ্ৰীৰাম · ৰাঘৱপুৰম হনুমাৰম্বলম',
    },
    heroEyebrow: 'Cheruthazham Valley · Facing Sacred Ezhimala',
    heroTitle: 'Payyanur Hanumarambalam: Sree Raghavapuram & the Sanjeevani Legend',
    heroDescription:
      'Set in the quiet valley of Cheruthazham across from the forested Ezhimala ridge, historic Sree Raghavapuram Temple is cherished as Hanumarambalam. While Lord Sri Rama, Sita Devi, and Lakshmana share a rare single pedestal inside the main sanctum, devotees come from far and wide for Lord Hanuman’s fierce protective grace at the northwest corner.',
    heroImage: hanumarambalamImg,
    heroImageAlt: 'Ancient Kerala valley temple with red-tiled nalambalam glowing with brass lamps and stone pond reflecting misty hills resembling Ezhimala',
    heroImageCaption: 'Dusk reflections in Cheruthazham — Sree Raghavapuram Hanumarambalam looking toward Ezhimala.',
    cardBannerLine: 'JAI SRI RAM  ·  PAYYANUR HANUMARAMBALAM',
    cardFooterLine: 'Sree Raghavapuram · Cheruthazham 670501 · Makaram Festival',
    primaryPortalUrl: 'https://www.keralatourism.org/',
    primaryPortalLabel: 'keralatourism.org',
    officialGuidanceTitle: 'Executive Officer Contact & Daily Timings',
    officialGuidanceBody:
      'Morning darshan runs 4:30 AM–12:30 PM (Usha Pooja & Shivelli ~6:00 AM, Ucha Pooja ~12:00 PM) and evening 5:30 PM–8:00 PM (Deeparadhana ~6:30 PM, Athazha Pooja ~7:30 PM). Reach the Executive Officer desk at +91 497 2810477 to confirm Makaram festival dates.',
    guideKicker: 'Legend, Architecture & Schedule',
    guideTitle: 'The Sanjeevani Story & Sacred Layout of Hanumarambalam',
    guideDescription:
      'Discover how Mooshika royal builders, the Kolathiri revival, and the legend of Ezhimala shaped this beloved Kannur shrine.',
    guideGroups: ['All', 'Legend & History', 'Daily Rituals & Festival'],
    guideItems: [
      {
        number: 1,
        name: 'Mooshika & Kolathiri Origins',
        group: 'Legend & History',
        subtitle: 'Renovated 8th Century CE',
        meaning:
          'Built originally by the Mooshika dynasty and significantly renovated by Udaya Varma Kolathiri, who settled 237 scholarly Brahmin families from Tulunadu around the temple valley.',
      },
      {
        number: 2,
        name: 'Rama-Sita-Lakshmana Pedestal',
        group: 'Legend & History',
        subtitle: 'Rare Main Sanctum Consecration',
        meaning:
          'Inside the Sreekovil, Sri Rama stands together with Sita Devi and Lakshmana on the same pedestal—a treasured iconographic configuration in North Kerala.',
      },
      {
        number: 3,
        name: 'Vayu Mula Hanuman Shrine',
        group: 'Legend & History',
        subtitle: 'Why It Is Called Hanumarambalam',
        meaning:
          'Though Sri Rama is the principal deity, Lord Hanuman holds extraordinary devotional prominence in the northwest corner (Vayu Mula) of the Nalambalam.',
      },
      {
        number: 4,
        name: 'Legend of Sanjeevani & Ezhimala',
        group: 'Legend & History',
        subtitle: 'West-Facing Doorway',
        meaning:
          'Local tradition holds that a fragment of the healing Sanjeevani mountain carried by Hanuman formed nearby Ezhimala; ancient prashnam led priests to open the western door facing those hills.',
      },
      {
        number: 5,
        name: 'Daily Pooja Rhythm',
        group: 'Daily Rituals & Festival',
        subtitle: '4:30 AM – 12:30 PM · 5:30 PM – 8:00 PM',
        meaning:
          'Includes Usha Pooja & Shivelli (~6:00 AM), Ucha Pooja (~12:00 PM), serene twilight Deeparadhana (~6:30 PM), and Athazha Pooja & Shiveli (~7:30 PM).',
      },
      {
        number: 6,
        name: 'Makaram Kodiyetta Mahotsavam',
        group: 'Daily Rituals & Festival',
        subtitle: 'January – February · Thidambu Nritham',
        meaning:
          'Celebrated across the valley with traditional Thidambu Nritham priest-dance, percussion ensembles, and community gatherings.',
      },
    ],
    governingBoardIds: ['mdb'],
    temples: [
      {
        id: 'hanumarambalam-main',
        name: 'Sree Raghavapuram Temple (Hanumarambalam)',
        role: 'Principal Shrine (Sri Rama & Hanuman)',
        locality: 'Cheruthazham, P.O. Mandoor (via Kunhimangalam), Payyanur, Kannur – 670501',
        district: 'Kannur',
        board: 'Malabar Devaswom Board',
        phones: ['+91 497 2810477'],
        website: 'https://www.keralatourism.org/',
        note: 'Executive Officer / Temple Office line. Open 4:30 AM–12:30 PM & 5:30–8:00 PM.',
      },
    ],
    sources: [
      {
        id: 'hb-kerala',
        category: 'State Heritage Portal',
        title: 'Kerala Tourism — Sree Raghavapuram Hanumarambalam',
        url: 'https://www.keralatourism.org/',
        description: 'Official festival directory entry listing address, Makaram festival, and EO contact number.',
      },
      {
        id: 'hb-mdb',
        category: 'Regional Devaswom Board',
        title: 'Malabar Devaswom Board',
        url: 'https://malabardevaswom.co.in',
        description: 'Regional administration overseeing North Malabar heritage temples.',
      },
    ],
    books: [
      {
        id: 'hb-book-1',
        title: 'Kolathunadu Kshetra Charithram',
        author: 'Malabar Historical Studies',
        publisher: 'Kannur Cultural Press',
        language: 'Malayalam',
        summary: 'Narratives of ancient Gramam temples established by Mooshika and Kolathiri rulers.',
      },
      {
        id: 'hb-book-2',
        title: 'Temples of Kerala: Kannur District',
        author: 'S. Jayashanker',
        publisher: 'Directorate of Census Operations, Kerala',
        language: 'English',
        summary: 'Scholarly record of Sree Raghavapuram’s architecture, iconography, and history.',
      },
    ],
    hashtags: [
      '#Hanumarambalam',
      '#SreeRaghavapuram',
      '#Payyanur',
      '#Ezhimala',
      '#Cheruthazham',
      '#JaiSriRam',
      '#KannurTemples',
      '#ThidambuNritham',
    ],
    templates: [
      {
        id: 'hb-darshan',
        label: 'Visit & Timings',
        category: 'PILGRIM GUIDE',
        headline: {
          English: 'Payyanur Hanumarambalam (Sree Raghavapuram) — Timings & Legend',
          Malayalam: 'പയ്യന്നൂർ ഹനുമാരമ്പലം (ശ്രീരാഘവപുരം) — ദർശന സമയവും ഐതിഹ്യവും',
        },
        body: {
          English:
            'Plan your pilgrimage to Sree Raghavapuram Hanumarambalam in Cheruthazham facing Ezhimala hills—with verified EO contact (+91 497 2810477), pooja hours, and Makaram festival guide.',
          Malayalam:
            'ഏഴിമലയ്ക്ക് അഭിമുഖമായി നിലകൊള്ളുന്ന ചെറുതാഴം ശ്രീരാഘവപുരം ഹനുമാരമ്പലത്തിലെ പൂജാ സമയവും ഉത്സവ വിവരങ്ങളും ബന്ധപ്പെടൽ നമ്പറും.',
        },
        defaultHashtags: ['#Hanumarambalam', '#SreeRaghavapuram', '#Payyanur', '#KannurTemples'],
      },
    ],
    defaultDiscoveryQuery: 'Hanumarambalam Raghavapuram Temple Payyanur Kannur',
    relatedPages: [
      { slug: 'payyanur-subrahmanya', label: 'Payyanur Subrahmanya Swamy', note: 'Nearby historic Maha Subrahmanya shrine' },
      { slug: 'ramanthali-thiruvillamkunnu-shiva', label: 'Thiruvillamkunnu Shiva', note: 'Hillside Shiva shrine near Ezhimala' },
      { slug: 'rama', label: 'Sree Rama & Nalambalam', note: 'Major Sri Rama shrines across Kerala' },
      { slug: 'madayikavu-bhagavathi', label: 'Madayikavu Bhagavathi', note: 'Nearby ancestral Bhadrakali & Shiva shrine' },
    ],
  },

  'taliparamba-krishna-shiva': {
    slug: 'taliparamba-krishna-shiva',
    navLabel: 'Taliparamba Krishna & Shiva',
    wordmark: 'Taliparamba Rajarajeshwara & Trichambaram',
    pageTitle: 'Taliparamba Rajarajeshwara (Shiva) & Trichambaram (Sree Krishna) — TTK Devaswom Guide',
    headerSummary: 'Taliparamba, Kannur · TTK Devaswom · Twin Mahakshetras of North Malabar',
    theme: {
      primary: '#1E3A8A',
      primaryHover: '#172554',
      secondary: '#B45309',
      cardStart: '#0B1638',
      cardMid: '#1E3A8A',
      cardEnd: '#070E24',
      glowRgb: '251, 191, 36',
    },
    invocations: {
      English: 'Om Rajarajeshwaraya Namah · Hare Krishna · Taliparamba & Trichambaram',
      Malayalam: 'ഓം രാജരാജേശ്വരായ നമഃ · തളിപ്പറമ്പ് & തൃച്ചംബരം ശ്രീകൃഷ്ണ ക്ഷേത്രം',
      Tamil: 'ஓம் ராஜராஜேஸ்வராய நமঃ · தளிப்பறம்பா & திருச்சம்பரம்',
      Telugu: 'ఓం రాజరాజేశ్వరాయ నమః · తళిపరంబ & త్రిచంబరం',
      Kannada: 'ಓಂ ರಾಜರಾಜೇಶ್ವರಾಯ ನಮಃ · ತಳಿಪರಂಬ & ತ್ರಿಚಂಬರಂ',
      Hindi: 'ॐ राजराजेश्वराय नमः · तालिपरंबा व त्रिचंबरम श्री कृष्ण',
      Marathi: 'ॐ राजराजेश्वराय नमः · तालिपरंबा व त्रिचंबरम',
      Bengali: 'ওম্ রাজরাজেশ্বরায় নমঃ · তালিপরম্বা ও ত্রিচম্বরম',
      Gujarati: 'ૐ રાજરાજેશ્વરાય નમઃ · તાલિપરમ્બા & ત્રિચમ્બરમ',
      Odia: 'ଓଁ ରାଜରାଜେଶ୍ବରାୟ ନମଃ · ତାଳିପରମ୍ବା ଓ ତ୍ରିଚମ୍ବରମ',
      Punjabi: 'ਓਂ ਰਾਜਰਾਜੇਸ਼ਵਰਾਯ ਨਮਃ · ਤਾਲਿਪਰੰਬਾ ਅਤੇ ਤ੍ਰਿਚੰਬਰਮ',
      Assamese: 'ওঁ ৰাজৰাজেশ্বৰায় নমঃ · তালিপাৰম্বা আৰু ত্ৰিচম্বৰম',
    },
    heroEyebrow: 'TTK Devaswom · Twin Mahakshetras of Taliparamba',
    heroTitle: 'Taliparamba: Rajarajeshwara (Shiva) & Trichambaram (Sree Krishna)',
    heroDescription:
      'Administered together under the historic Taliparamba–Trichambaram–Kanjirangad (TTK) Devaswom, these twin sacred pillars anchor North Kerala’s classical temple heritage. Devotees offer ghee pots and Neyyvilakku at Lord Rajarajeshwara’s towering copper-clad Mahakshetra, then walk to Trichambaram to behold the vibrant Kumbham–Meenam Thidambu Nritham of Lord Krishna and Balarama.',
    heroImage: taliparambaImg,
    heroImageAlt: 'Towering multi-tiered copper-roofed North Kerala Mahakshetra temple illuminated by brass ghee lamps on stone sopanam steps against twilight blue sky',
    heroImageCaption: 'Sopanam ghee lamps glowing beneath the towering sanctum of Taliparamba Rajarajeshwara Mahakshetra.',
    cardBannerLine: 'TTK DEVASWOM  ·  RAJARAJESHWARA & TRICHAMBARAM',
    cardFooterLine: 'Taliparamba 670141 · Neyyvilakku & Thidambu Nritham',
    primaryPortalUrl: 'http://rajarajeswaratemple.com/',
    primaryPortalLabel: 'rajarajeswaratemple.com',
    officialGuidanceTitle: 'TTK Devaswom Office Phones & Customs',
    officialGuidanceBody:
      'Taliparamba Rajarajeshwara office: 0460 2203457 (10 AM–5 PM), enquiry 0460 2300326 / 0460 2200723. TTK Devaswom / Trichambaram line: 0460 2201022. Confirm specific Neyyvilakku, Ponnumkudam, and evening women’s darshan protocols at Rajarajeshwara before visiting.',
    guideKicker: 'Twin Sanctuaries & Offerings',
    guideTitle: 'Rajarajeshwara, Trichambaram & Kanjirangad Triad',
    guideDescription:
      'Experience the sacred triad administered by TTK Devaswom—honoring Lord Shiva as King of Kings, fierce post-Kamsa Krishna, and Vaidyanatha the Healer.',
    guideGroups: ['All', 'Rajarajeshwara (Shiva)', 'Trichambaram (Krishna)', 'TTK Triad'],
    guideItems: [
      {
        number: 1,
        name: 'Rajarajeshwara Mahakshetra',
        group: 'Rajarajeshwara (Shiva)',
        subtitle: 'King of Kings · Towering Sanctum',
        meaning:
          'One of ancient Kerala’s 108 major Shiva temples, famed for its majestic two-tiered copper-roofed sanctum and towering dignity; historically visited by legends seeking royal grace and victory.',
      },
      {
        number: 2,
        name: 'Neyyvilakku & Ponnumkudam',
        group: 'Rajarajeshwara (Shiva)',
        subtitle: 'Ghee Pots on the Sopanam',
        meaning:
          'Pilgrims offer small pots of ghee (Neyyamrithu / Neyyvilakku) on the sacred steps as royal tribute, alongside famed Ponnumkudam (gold pot) and Vellikkudam (silver pot) vows.',
      },
      {
        number: 3,
        name: 'Trichambaram Sree Krishna',
        group: 'Trichambaram (Krishna)',
        subtitle: 'Post-Kamsavadham Raudra Bhava',
        meaning:
          'Revered as Lord Krishna in fierce victorious poise immediately after vanquishing Kamsa. General darshan runs ~5:00 AM–12:00 PM and ~5:00–8:00 PM.',
      },
      {
        number: 4,
        name: 'Kumbham 22 – Meenam 6 Utsavam',
        group: 'Trichambaram (Krishna)',
        subtitle: '14-Day Fortnight Festival (March)',
        meaning:
          'Opens with Kodiyettam on Kumbham 22 and concludes on Meenam 6 with Koodipiriyal. Elephants are traditionally excluded from this festival due to the deity’s fierce mood.',
      },
      {
        number: 5,
        name: 'Pookoth Nada Thidambu Nritham',
        group: 'Trichambaram (Krishna)',
        subtitle: '11 Days of Krishna & Balarama Dance',
        meaning:
          'The decorated idols of Lord Krishna and elder brother Balarama (from Mazhoor Dharmikulangara Temple) meet and dance together at Pookoth Nada amidst exhilarating percussion.',
      },
      {
        number: 6,
        name: 'Kanjirangad Vaidyanatha',
        group: 'TTK Triad',
        subtitle: 'Third Pillar of TTK Devaswom',
        meaning:
          'Completing the Taliparamba–Trichambaram–Kanjirangad circuit, devotees visit ancient Kanjirangad Vaidyanatha Temple seeking healing and restorative blessings.',
      },
    ],
    governingBoardIds: ['mdb'],
    temples: [
      {
        id: 'taliparamba-rajarajeshwara',
        name: 'Taliparamba Sree Rajarajeshwara Temple (Shiva)',
        role: 'Mahakshetra · TTK Devaswom',
        locality: 'Taliparamba P.O., Kannur – 670141',
        district: 'Kannur',
        board: 'Malabar Devaswom Board',
        phones: ['0460 2203457', '0460 2300326', '0460 2200723'],
        website: 'http://rajarajeswaratemple.com/',
        note: 'Office hours 10:00 AM–5:00 PM. Traditional offerings: Neyyvilakku, Ponnumkudam, Vellikkudam.',
      },
      {
        id: 'taliparamba-trichambaram',
        name: 'Trichambaram Sree Krishna Temple',
        role: 'Principal Krishna Shrine · TTK Devaswom',
        locality: 'Trichambaram, Taliparamba P.O., Kannur – 670141',
        district: 'Kannur',
        board: 'Malabar Devaswom Board',
        phones: ['0460 2201022'],
        website: 'https://www.keralatourism.org/',
        note: 'Darshan ~5:00 AM–12:00 PM & ~5:00–8:00 PM. Annual Utsavam: Kumbham 22–Meenam 6 (no elephants).',
      },
    ],
    sources: [
      {
        id: 'ttk-raja',
        category: 'Official Temple Portal',
        title: 'Taliparamba Rajarajeshwara Temple Official Website',
        url: 'http://rajarajeswaratemple.com/',
        description: 'Direct TTK Devaswom office lines, Neyyvilakku / Ponnumkudam vazhipadu details, and timings.',
      },
      {
        id: 'ttk-kerala',
        category: 'State Heritage Portal',
        title: 'Kerala Tourism — Trichambaram Utsavam',
        url: 'https://www.keralatourism.org/',
        description: 'Official travel reference for Trichambaram Sree Krishna Temple and Pookoth Nada festival.',
      },
    ],
    books: [
      {
        id: 'ttk-book-1',
        title: 'Perinchellur (Taliparamba) Mahatmyam',
        author: 'Malabar Temple Archives',
        publisher: 'Regional Heritage Editions',
        language: 'Malayalam',
        summary: 'Classic accounts of Perinchellur Brahmin settlement, Rajarajeshwara Mahakshetra, and Trichambaram legends.',
      },
      {
        id: 'ttk-book-2',
        title: 'Temples of Kerala: Kannur District',
        author: 'S. Jayashanker',
        publisher: 'Directorate of Census Operations, Kerala',
        language: 'English',
        summary: 'Architectural survey detailing Rajarajeshwara’s massive srikovil and Trichambaram’s medieval murals.',
      },
    ],
    hashtags: [
      '#Taliparamba',
      '#Rajarajeshwara',
      '#Trichambaram',
      '#TTKDevaswom',
      '#ThidambuNritham',
      '#Neyyvilakku',
      '#KannurTemples',
      '#NorthMalabar',
    ],
    templates: [
      {
        id: 'ttk-twin',
        label: 'Twin Temple Pilgrimage',
        category: 'TTK DEVASWOM',
        headline: {
          English: 'Taliparamba Rajarajeshwara & Trichambaram — Verified Pilgrim Guide',
          Malayalam: 'തളിപ്പറമ്പ് രാജരാജേശ്വരനും തൃച്ചംബരം ശ്രീകൃഷ്ണനും',
        },
        body: {
          English:
            'Visit both towering pillars of Taliparamba’s TTK Devaswom heritage: Lord Rajarajeshwara Shiva (0460 2203457) and Trichambaram Sree Krishna (0460 2201022). Share with devotees planning a North Kerala yatra.',
          Malayalam:
            'ടി.ടി.കെ. ദേവസ്വത്തിന് കീഴിലുള്ള തളിപ്പറമ്പ് രാജരാജേശ്വര ക്ഷേത്രത്തിന്റെയും തൃച്ചംബരം ശ്രീകൃഷ്ണ ക്ഷേത്രത്തിന്റെയും ഔദ്യോഗിക വിവരങ്ങളും ഉത്സവ സമയവും.',
        },
        defaultHashtags: ['#Taliparamba', '#Rajarajeshwara', '#Trichambaram', '#TTKDevaswom'],
      },
      {
        id: 'ttk-utsavam',
        label: 'Trichambaram Utsavam',
        category: 'KUMBHAM–MEENAM',
        headline: {
          English: 'Trichambaram Utsavam: 11 Days of Thidambu Nritham at Pookoth Nada',
          Malayalam: 'തൃച്ചംബരം ഉത്സവം: പൂക്കോത്ത് നടയിലെ തിടമ്പുനൃത്തം',
        },
        body: {
          English:
            'From Kumbham 22 to Meenam 6, witness Krishna and Balarama’s joyous Thidambu Nritham meeting at Pookoth Nada—one of Kerala’s most stirring temple traditions.',
          Malayalam:
            'കുംഭം 22 മുതൽ മീനം 6 വരെ പൂക്കോത്ത് നടയിൽ നടക്കുന്ന കൃഷ്ണ–ബലരാമന്മാരുടെ തിടമ്പുനൃത്തവും തൃച്ചംബരം ഉത്സവവും.',
        },
        defaultHashtags: ['#Trichambaram', '#ThidambuNritham', '#Taliparamba', '#KannurTemples'],
      },
    ],
    defaultDiscoveryQuery: 'Taliparamba Rajarajeshwara Trichambaram Temple Kannur',
    relatedPages: [
      { slug: 'parashinni-muthappan', label: 'Parassinikadavu Muthappan', note: 'Nearby Valapattanam riverbank sanctuary' },
      { slug: 'cherukunnu-annapoorneshwari', label: 'Cherukunnu Annapoorneshwari', note: 'Famed Annadanam Devi temple in Kannur' },
      { slug: 'shiva', label: 'Lord Shiva Overview', note: 'Major Mahadeva sanctuaries across Kerala' },
      { slug: 'vishnu', label: 'Vishnu & Krishna Overview', note: 'Major Krishna & Vishnu temples of Kerala' },
    ],
  },
};
