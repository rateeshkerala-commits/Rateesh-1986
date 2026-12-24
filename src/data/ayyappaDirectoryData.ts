import type { ForumLanguage } from '../lib/firebase';
import type { CampaignLanguage } from './socialConnectData';

export const AYYAPPA_INVOCATIONS: Record<ForumLanguage, string> = {
  English: 'Swamiye Saranam Ayyappa',
  Malayalam: 'സ്വാമിയേ ശരണം അയ്യപ്പാ',
  Tamil: 'சுவாமியே சரணம் ஐயப்பா',
  Telugu: 'స్వామియే శరణం అయ్యప్పా',
  Kannada: 'ಸ್ವಾಮಿಯೇ ಶರಣಂ ಅಯ್ಯಪ್ಪಾ',
  Hindi: 'स्वामिये शरणम् अय्यप्पा',
  Marathi: 'स्वामिये शरणम् अय्यप्पा',
  Bengali: 'স্বামীয়ে শরণম্ অয়্যপ্পা',
  Odia: 'ସ୍ଵାମୀୟେ ଶରଣମ୍ ଅୟ୍ୟପ୍ପା',
  Gujarati: 'સ્વામિયે શરણમ્ અય્યપ્પા',
  Punjabi: 'ਸਵਾਮੀਏ ਸ਼ਰਣਮ੍ ਅਯੱਪਾ',
  Assamese: 'স্বামীয়ে শৰণম্ অয়্যপ্পা',
};

export interface AyyappaStep {
  number: number;
  name: string;
  meaning: string;
  group: 'Five Senses' | 'Eight Passions' | 'Three Gunas' | 'Higher Knowledge';
}

export const PATHINETTAM_PADI_STEPS: ReadonlyArray<AyyappaStep> = [
  { number: 1, name: 'Sight (Chakshus)', meaning: 'Mastery over what the eyes seek and admire.', group: 'Five Senses' },
  { number: 2, name: 'Hearing (Shrotra)', meaning: 'Turning the ears from gossip toward sacred naamam.', group: 'Five Senses' },
  { number: 3, name: 'Smell (Ghrana)', meaning: 'Detachment from sensory craving toward purity.', group: 'Five Senses' },
  { number: 4, name: 'Taste (Rasana)', meaning: 'Simplicity and sattvic discipline in food.', group: 'Five Senses' },
  { number: 5, name: 'Touch (Tvak)', meaning: 'Self-control and reverence for bodily purity.', group: 'Five Senses' },
  { number: 6, name: 'Desire (Kama)', meaning: 'Transcending restless craving into devotion.', group: 'Eight Passions' },
  { number: 7, name: 'Anger (Krodha)', meaning: 'Cultivating patience and steady composure.', group: 'Eight Passions' },
  { number: 8, name: 'Greed (Lobha)', meaning: 'Practising generosity, sharing, and Annadanam.', group: 'Eight Passions' },
  { number: 9, name: 'Delusion (Moha)', meaning: 'Seeing beyond fleeting attachment.', group: 'Eight Passions' },
  { number: 10, name: 'Pride (Mada)', meaning: 'Humility before elders, fellow Swamys, and nature.', group: 'Eight Passions' },
  { number: 11, name: 'Jealousy (Matsarya)', meaning: 'Rejoicing sincerely in the good of others.', group: 'Eight Passions' },
  { number: 12, name: 'Ostentation (Dambha)', meaning: 'Living simply without show or vanity.', group: 'Eight Passions' },
  { number: 13, name: 'Ego (Ahamkara)', meaning: 'Surrendering “I” and “mine” in Saranam.', group: 'Eight Passions' },
  { number: 14, name: 'Sattva Guna', meaning: 'Going beyond even attachment to goodness itself.', group: 'Three Gunas' },
  { number: 15, name: 'Rajas Guna', meaning: 'Quieting restless ambition and agitation.', group: 'Three Gunas' },
  { number: 16, name: 'Tamas Guna', meaning: 'Rising from inertia into alert awareness.', group: 'Three Gunas' },
  { number: 17, name: 'Vidya (Knowledge)', meaning: 'Wisdom that discerns the eternal from the passing.', group: 'Higher Knowledge' },
  { number: 18, name: 'Avidya (Ignorance)', meaning: 'Stepping beyond ignorance into Tat Tvam Asi.', group: 'Higher Knowledge' },
];

export const TDB_CENTRAL_CONTACT = {
  name: 'Travancore Devaswom Board (TDB) — Sabarimala Headquarters',
  location: 'Nanthancode, Thiruvananthapuram, Kerala · Virtual-Q & Temple Administration',
  phones: ['0471-2317983', '0471-2316963', '7025800100'],
  emails: ['eosabarimala@gmail.com', 'secretarytdbtvm@gmail.com'],
  virtualQUrl: 'https://sabarimalaonline.org',
  boardUrl: 'https://travancoredevaswomboard.org',
  govtPortalUrl: 'https://sabarimala.kerala.gov.in',
  note: 'Use only the official Travancore Devaswom Board Virtual-Q portal (sabarimalaonline.org) for darshan slots, e-poojas, and prasadam.',
} as const;

export type AyyappaRegion = 'Kerala' | 'Tamil Nadu' | 'Karnataka' | 'Delhi';

export interface AyyappaTempleEntry {
  id: string;
  name: string;
  locality: string;
  region: AyyappaRegion;
  pinCode?: string;
  role: string;
  note?: string;
  phones?: string[];
  email?: string;
  website?: string;
  contactNote?: string;
  contactStatus: 'official' | 'committee-unlisted';
}

export const AYYAPPA_REGIONS: ReadonlyArray<'All' | AyyappaRegion> = [
  'All',
  'Kerala',
  'Tamil Nadu',
  'Karnataka',
  'Delhi',
];

export const AYYAPPA_TEMPLES_DIRECTORY: ReadonlyArray<AyyappaTempleEntry> = [
  {
    id: 'sabarimala-sannidhanam',
    name: 'Sabarimala Sree Dharma Sastha Temple',
    locality: 'Sannidhanam, Pathanamthitta District',
    region: 'Kerala',
    role: 'Primary Sanctum · Naishtika Brahmachari',
    note: 'Hill shrine of Lord Ayyappa reached through the 18 sacred golden steps (Pathinettam Padi). Executive Officer, Information Desk, and Police Helpline published by TDB / Kerala Govt.',
    phones: ['04735-202026', '04735-202048', '7025800100'],
    email: 'eosabarimala@gmail.com',
    website: 'https://sabarimala.kerala.gov.in',
    contactNote: 'Official TDB Executive Officer, Info Desk & Sabarimala Helpline',
    contactStatus: 'official',
  },
  {
    id: 'pamba-base',
    name: 'Pamba Ganapathy & Base Camp Office',
    locality: 'Pamba, Pathanamthitta District',
    region: 'Kerala',
    role: 'Foothills Base · Traditional Trek Start',
    note: 'Sacred river crossing and departure point for the climb via Neelimala and Appachimedu.',
    phones: ['04735-202038'],
    website: 'https://sabarimalaonline.org',
    contactNote: 'Official Devaswom Administrative Officer, Pamba',
    contactStatus: 'official',
  },
  {
    id: 'nilakkal-base',
    name: 'Nilakkal Mahadeva & Transit Hub',
    locality: 'Nilakkal, Pathanamthitta District',
    region: 'Kerala',
    role: 'Main Base Parking & Transit Hub',
    note: 'Primary pilgrim staging centre with transit services to Pamba during Mandala–Makaravilakku.',
    phones: ['04735-205290'],
    website: 'https://sabarimala.kerala.gov.in',
    contactNote: 'Official Administrative Officer, Nilakkal (Kerala Tourism listing)',
    contactStatus: 'official',
  },
  {
    id: 'erumely-sastha',
    name: 'Erumely Sree Dharma Sastha Temple',
    locality: 'Erumely, Kottayam District',
    region: 'Kerala',
    pinCode: '686509',
    role: 'Petta Thullal · Forest Route Gateway',
    note: 'Famous for Petta Thullal and the enduring harmony with the Vavar Mosque nearby. Helpline listed below is for Sabarimala Ayyappa Seva Samajam (SASS) Erumely office.',
    phones: ['+91 79757 40319', '+91 88701 50118', '+91 94430 20118'],
    email: 'sassinservice@gmail.com',
    website: 'https://sassbharath.org',
    contactNote: 'SASS Bhavanam, behind Erumely Dharma Sastha Temple',
    contactStatus: 'official',
  },
  {
    id: 'kulathupuzha-sastha',
    name: 'Kulathupuzha Bala Sastha Temple',
    locality: 'Kulathupuzha, Kollam District',
    region: 'Kerala',
    pinCode: '691310',
    role: 'Pancha Sastha · Bala Sastha (Child Form)',
    note: 'Situated beside the Kallada River; revered as the first of the major southern Sastha shrines.',
    phones: ['+91 7012236033'],
    contactNote: 'Published temple priest reference (confirm TDB office timings locally)',
    contactStatus: 'official',
  },
  {
    id: 'aryankavu-sastha',
    name: 'Aryankavu Sree Dharma Sastha Temple',
    locality: 'Thenmala–Sengottai Road, Kollam District',
    region: 'Kerala',
    role: 'Pancha Sastha · Youthful Form (Yuvaka)',
    note: 'Historic border shrine managed by Travancore Devaswom Board.',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'achankovil-sastha',
    name: 'Achankovil Sree Dharma Sastha Temple',
    locality: 'Achankovil, Punalur, Kollam District',
    region: 'Kerala',
    pinCode: '689696',
    role: 'Pancha Sastha · Grihastha Form',
    note: 'Deep-forest shrine beside the Achankovil River, revered for traditional healing prayers.',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'pandalam-valiyakoikal',
    name: 'Pandalam Valiyakoikal Sree Dharma Sastha Temple',
    locality: 'Pandalam, Pathanamthitta District',
    region: 'Kerala',
    pinCode: '689501',
    role: 'Boyhood Home · Thiruvabharanam Origin',
    note: 'Royal palace shrine where the sacred Thiruvabharanam procession begins each Makaram.',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'chamravattam-ayyappa',
    name: 'Chamravattam Sree Ayyappa Temple',
    locality: 'Chamravattam, Tirur, Malappuram District',
    region: 'Kerala',
    role: 'Riverine Sastha Shrine',
    note: 'Distinctive temple beside the Bharathappuzha river; administered through TDB circles.',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'ranni-ayyappa',
    name: 'Ranni Sree Ayyappa Temple',
    locality: 'Ranni, Pathanamthitta District',
    region: 'Kerala',
    role: 'Traditional Transit & Devotee Hub',
    note: 'Important pilgrimage town along the riverine route leading to Sabarimala.',
    contactStatus: 'committee-unlisted',
  },
  {
    id: 'mahalingapuram-chennai',
    name: 'Sree Ayyappan–Guruvayurappan Temple, Mahalingapuram',
    locality: '18 Madhavan Nair Rd, Nungambakkam, Chennai',
    region: 'Tamil Nadu',
    pinCode: '600034',
    role: 'Major Regional Ayyappa Temple',
    note: 'Managed by Sree Ayyappa Bhaktha Sabha, one of the best-known Ayyappa shrines in Tamil Nadu.',
    phones: ['+91 44 28171197', '+91 44 28172197', '+91 44 28175197'],
    contactNote: 'Published temple office numbers',
    contactStatus: 'official',
  },
  {
    id: 'annanagar-chennai',
    name: 'Anna Nagar Sree Ayyappa Temple',
    locality: 'Anna Nagar, Chennai',
    region: 'Tamil Nadu',
    role: 'Regional Ayyappa Seva Centre',
    note: 'Managed by Sri Ayyappa Seva Samajam in Chennai.',
    website: 'https://annanagarayyappatemple.org',
    contactNote: 'Official temple website',
    contactStatus: 'official',
  },
  {
    id: 'yeshwanthpur-bengaluru',
    name: 'Yeshwanthpur Sree Ayyappa Temple',
    locality: 'Yeshwanthpur, Bengaluru',
    region: 'Karnataka',
    role: 'Major Karnataka Ayyappa Temple',
    phones: ['+91 73530 63336', '+91 93243 18960', '+91 70905 15559'],
    email: 'contact@sreeayyappatemple.com',
    website: 'https://sreeayyappatemple.com',
    contactNote: 'Official temple office contact (sreeayyappatemple.com)',
    contactStatus: 'official',
  },
  {
    id: 'jcnagar-bengaluru',
    name: 'J. C. Nagar Sree Ayyappan Temple',
    locality: 'J. C. Nagar, Bengaluru',
    region: 'Karnataka',
    role: 'Historic Bengaluru Shrine',
    phones: ['+91 80 23333352'],
    website: 'https://jcnagarayyappantemple.com',
    contactNote: 'Published temple office number',
    contactStatus: 'official',
  },
  {
    id: 'rkpuram-delhi',
    name: 'Sree Ayyappa Temple, R. K. Puram',
    locality: 'Ayyappa Mandir Marg, Sector 2, R. K. Puram, New Delhi',
    region: 'Delhi',
    pinCode: '110022',
    role: 'Major North India Ayyappa Centre',
    phones: ['+91 11 26171962', '+91 8882857705'],
    website: 'https://booking.ayyappatempledelhi.org',
    contactNote: 'Published office & Ayyappa Puja Samiti numbers',
    contactStatus: 'official',
  },
];

export interface AyyappaReferenceSource {
  id: string;
  title: string;
  url: string;
  category: string;
  description: string;
}

export const AYYAPPA_SOURCES: ReadonlyArray<AyyappaReferenceSource> = [
  {
    id: 'ay-src-tdb',
    title: 'Travancore Devaswom Board (TDB)',
    url: 'https://travancoredevaswomboard.org',
    category: 'Official Temple Board',
    description: 'Official administrative contacts, emails, and management listings for Sabarimala and allied Dharma Sastha shrines.',
  },
  {
    id: 'ay-src-virtualq',
    title: 'Sabarimala Online Virtual-Q Portal',
    url: 'https://sabarimalaonline.org',
    category: 'Official Booking Portal',
    description: 'Official darshan slot registration, e-poojas, and prasadam booking portal for Sabarimala pilgrims.',
  },
  {
    id: 'ay-src-kerala',
    title: 'Government of Kerala — Sabarimala Portal',
    url: 'https://sabarimala.kerala.gov.in',
    category: 'Government Portal',
    description: 'Official pilgrimage advisories, police control rooms, Pamba/Nilakkal updates, and emergency helplines.',
  },
  {
    id: 'ay-src-keralatourism',
    title: 'Kerala Tourism Pilgrim Directory',
    url: 'https://www.keralatourism.org',
    category: 'Government Tourism',
    description: 'Published administrative desk phone numbers for Sannidhanam, Pamba, and Nilakkal transit points.',
  },
];

export interface AyyappaBookWork {
  id: string;
  title: string;
  author: string;
  publisher: string;
  language: 'English' | 'Sanskrit / Malayalam' | 'Malayalam';
  year?: string;
  isbn?: string;
  summary: string;
}

export const AYYAPPA_BOOKS_AND_WORKS: ReadonlyArray<AyyappaBookWork> = [
  {
    id: 'ay-book-vaidyanathan',
    title: 'Pilgrimage to Sabarimala',
    author: 'K. R. Vaidyanathan',
    publisher: 'Bharatiya Vidya Bhavan',
    language: 'English',
    isbn: '978-81-7276-511-8',
    summary:
      'Classic devotee handbook covering the legend of Lord Ayyappa, the 41-day vratham discipline, Irumudi Kattu, the sacred hill trek, the 18 golden steps, and Harivarasanam.',
  },
  {
    id: 'ay-book-sekar',
    title: 'The Śabarimalai Pilgrimage and Ayyappan Cultus',
    author: 'Radhika Sekar',
    publisher: 'Motilal Banarsidass Publishers, Delhi',
    language: 'English',
    year: '1992',
    isbn: '978-81-208-1056-3',
    summary:
      'Widely cited anthropological and historical study exploring the origins of Lord Ayyappa, socio-religious traditions, vratham observances, and ritual dimensions of Sabarimala.',
  },
  {
    id: 'ay-book-bhoothanatha',
    title: 'Sree Bhoothanatha Upakhyanam (Traditional Sthalapuranam)',
    author: 'Traditional / Associated with Brahmanda Purana lore',
    publisher: 'Various regional editions (incl. Devi Books, Kerala)',
    language: 'Sanskrit / Malayalam',
    summary:
      'Foundational sthalapuranam recounting the story of Manikanta (Lord Ayyappa), the slaying of Mahishi, the Pandalam royal household, and the founding of Sabarimala.',
  },
  {
    id: 'ay-book-harivarasanam',
    title: 'Harivarasanam (Ashtakam)',
    author: 'Kambankudi Kulathu Sastrikal',
    publisher: 'Traditional Sanctum Recital (Travancore Devaswom Board)',
    language: 'Sanskrit / Malayalam',
    summary:
      'Sacred eight-verse devotional lullaby chanted each night at the closing of the Sabarimala Sannidhanam sanctum.',
  },
];

export interface AyyappaCampaignTemplate {
  id: string;
  label: string;
  category: string;
  headline: Record<CampaignLanguage, string>;
  body: Record<CampaignLanguage, string>;
  defaultTemple: string;
  defaultLocation: string;
  defaultDates: string;
  defaultHashtags: ReadonlyArray<string>;
}

export const AYYAPPA_CAMPAIGN_TEMPLATES: ReadonlyArray<AyyappaCampaignTemplate> = [
  {
    id: 'ay-welcome',
    label: 'Platform Welcome',
    category: 'Community Launch',
    headline: {
      English: 'Join Saranam Ayyappa — One Shared Guide & Temple Directory',
      Malayalam: 'ശരണം അയ്യപ്പയിൽ പങ്കുചേരൂ — ഭക്തർക്കായുള്ള ഏകീകൃത മാർഗ്ഗരേഖയും ഡയറക്ടറിയും',
    },
    body: {
      English:
        'Explore the 18 sacred steps (Pathinettam Padi), 41-day Mandala Vratham tracker, 108-bead Saranam Japa Mala, verified Sabarimala & Travancore Devaswom Board contacts, official Virtual-Q links, and classic Sabarimala references.',
      Malayalam:
        'പതിനെട്ടാം പടിയുടെ അർത്ഥം, 41 ദിവസത്തെ മണ്ഡല വ്രത ട്രാക്കർ, 108 ശരണജപ മാല, ശബരിമലയും തിരുവിതാംകൂർ ദേവസ്വം ബോർഡ് നമ്പറുകളും, ഔദ്യോഗിക വെർച്വൽ-ക്യൂ ലിങ്കുകൾ, പഠനഗ്രന്ഥങ്ങൾ എന്നിവ ഒരേ ഇടത്ത്.',
    },
    defaultTemple: 'Sabarimala & Global Ayyappa Bhaktha Sabhas',
    defaultLocation: 'Kerala · Tamil Nadu · Karnataka · Delhi · Worldwide',
    defaultDates: 'Open Year-Round',
    defaultHashtags: ['#SwamiyeSaranamAyyappa', '#Sabarimala', '#PathinettamPadi', '#Ayyappa'],
  },
  {
    id: 'ay-mandala',
    label: 'Mandala–Makaravilakku',
    category: 'Pilgrimage Season',
    headline: {
      English: 'Mandala–Makaravilakku Pilgrimage Guide & Official Helpline Reminder',
      Malayalam: 'മണ്ഡല–മകരവിളക്ക് തീർത്ഥാടന മാർഗ്ഗനിർദ്ദേശവും ഔദ്യോഗിക ഹെൽപ്‌ലൈനും',
    },
    body: {
      English:
        'Swamiye Saranam Ayyappa! Book darshan slots exclusively via sabarimalaonline.org. Keep Sabarimala, Pamba, and Nilakkal official desk numbers handy, honour the 41-day Vratham, and greet every fellow pilgrim as Swamy.',
      Malayalam:
        'സ്വാമിയേ ശരണം അയ്യപ്പാ! ദർശന ബുക്കിംഗിന് sabarimalaonline.org എന്ന ഔദ്യോഗിക പോർട്ടൽ മാത്രം ഉപയോഗിക്കുക. ശബരിമല, പമ്പ, നിലയ്ക്കൽ ഹെൽപ്‌ലൈൻ നമ്പറുകൾ സൂക്ഷിക്കുക. 41 ദിവസത്തെ വ്രതനിഷ്ഠയോടെ തീർത്ഥാടനം നടത്താം.',
    },
    defaultTemple: 'Sabarimala Sree Dharma Sastha Temple',
    defaultLocation: 'Sannidhanam · Pamba · Nilakkal, Pathanamthitta',
    defaultDates: 'Vrishchikam 1 – Makaram 1 (Mandala–Makaravilakku)',
    defaultHashtags: ['#MandalaKalam', '#Makaravilakku', '#Sabarimala', '#SwamiyeSaranamAyyappa'],
  },
  {
    id: 'ay-annadanam',
    label: 'Annadanam & Eco-Seva',
    category: 'Community Seva',
    headline: {
      English: 'Join Hands for Sabarimala Annadanam & Plastic-Free Forest Seva',
      Malayalam: 'അന്നദാനത്തിനും പ്ലാസ്റ്റിക്-മുക്ത ശബരിമല വനസംരക്ഷണത്തിനും കൈകോർക്കാം',
    },
    body: {
      English:
        'Serve fellow Swamys with simple vegetarian Annadanam, carry zero single-use plastic along Pamba and Neelimala, support local Ayyappa Seva Samajam shelters, and guide first-time Kanni Swamys safely.',
      Malayalam:
        'സഹ സ്വാമിമാർക്കായി അന്നദാനം നടത്താം, പമ്പയിലും നീലിമലയിലും പ്ലാസ്റ്റിക് ഒഴിവാക്കാം, പ്രാദേശിക അയ്യപ്പ സേവാ സമാജങ്ങളോടൊപ്പം ചേരാം, കന്നിസ്വാമിമാർക്ക് കൃത്യമായ വിവരങ്ങൾ പങ്കുവയ്ക്കാം.',
    },
    defaultTemple: 'Local Ayyappa Bhaktha Sabhas & Seva Samajams',
    defaultLocation: 'Erumely · Pamba · Sannidhanam & Regional Centres',
    defaultDates: 'Upcoming Seva Window',
    defaultHashtags: ['#Annadanam', '#SabarimalaSeva', '#CleanSabarimala', '#SwamiyeSaranamAyyappa'],
  },
  {
    id: 'ay-forest-heritage',
    label: 'Pancha Sastha & Ecology',
    category: 'Heritage & Ecology',
    headline: {
      English: 'Protecting the Sacred Periyar Hills & Pancha Sastha Heritage',
      Malayalam: 'പുണ്യ പെരിയാർ വനമേഖലയും പഞ്ചശാസ്താ പൈതൃകവും സംരക്ഷിക്കാം',
    },
    body: {
      English:
        'From Kulathupuzha, Aryankavu, and Achankovil to Sabarimala and Kanthamala, the Dharma Sastha lineage honours harmony with living forests and equal brotherhood under Tat Tvam Asi. Read and share our verified guide with the next generation.',
      Malayalam:
        'കുളത്തുപ്പുഴ, ആര്യങ്കാവ്, അച്ചൻകോവിൽ മുതൽ ശബരിമല വരെയുള്ള പഞ്ചശാസ്താ പാരമ്പര്യം പ്രകൃതിസ്നേഹത്തിന്റെയും തത്വമസി ദർശനത്തിന്റെയും പ്രതീകമാണ്. ഈ മാർഗ്ഗരേഖ പുതുതലമുറയ്ക്ക് പങ്കുവയ്ക്കൂ.',
    },
    defaultTemple: 'Pancha Sastha Temples & Forest Trail',
    defaultLocation: 'Kollam · Pathanamthitta · Kottayam, Kerala',
    defaultDates: 'Heritage Awareness Campaign',
    defaultHashtags: ['#PanchaSastha', '#TatTvamAsi', '#CleanSabarimala', '#DharmaSastha'],
  },
  {
    id: 'ay-harivarasanam-prayer',
    label: 'Saturday & Harivarasanam',
    category: 'Weekly Devotion',
    headline: {
      English: 'Saturday Saranam Vili & Nightly Harivarasanam Together',
      Malayalam: 'ശനിയാഴ്ച ശരണംവിളിയും നിത്യ ഹരിവരാസന ജപവും ഒന്നിച്ചു',
    },
    body: {
      English:
        'Light the brass lamp at home this Saturday evening, chant the 108-bead Swamiye Saranam Ayyappa mala, and listen to Harivarasanam together with families worldwide on Saranam Ayyappa.',
      Malayalam:
        'ഈ ശനിയാഴ്ച സന്ധ്യയിൽ വീട്ടിൽ വിളക്ക് തെളിയിച്ച് 108 ശരണംവിളി ജപിക്കൂ. ലോകമെമ്പാടുമുള്ള സ്വാമിമാർക്കൊപ്പം ഹരിവരാസനം കേട്ടും ജപിച്ചും പങ്കുചേരാം.',
    },
    defaultTemple: 'Global Home Shrines & Bhaktha Sabhas',
    defaultLocation: 'Online Together',
    defaultDates: 'Saturdays · Evening Saranam & Nightly Harivarasanam',
    defaultHashtags: ['#Harivarasanam', '#SwamiyeSaranamAyyappa', '#SaranamVili', '#Ayyappa'],
  },
];

export const AYYAPPA_HASHTAGS: ReadonlyArray<string> = [
  '#SwamiyeSaranamAyyappa',
  '#Sabarimala',
  '#Ayyappa',
  '#PathinettamPadi',
  '#Harivarasanam',
  '#MandalaKalam',
  '#Makaravilakku',
  '#Irumudi',
  '#Annadanam',
  '#SabarimalaSeva',
  '#DharmaSastha',
  '#CleanSabarimala',
  '#PanchaSastha',
  '#TatTvamAsi',
  '#SaranamVili',
];

export interface AyyappaCopyFirstChannel {
  id: string;
  name: string;
  guidance: string;
}

export const AYYAPPA_COPY_FIRST_CHANNELS: ReadonlyArray<AyyappaCopyFirstChannel> = [
  {
    id: 'instagram',
    name: 'Instagram Feed / Reels / Story',
    guidance: 'Download the 1080×1080 share card PNG and paste the copied Saranam caption with hashtags.',
  },
  {
    id: 'youtube',
    name: 'YouTube Community & Video Descriptions',
    guidance: 'Paste the formatted message and link under Harivarasanam, bhajan, or pilgrimage guide uploads.',
  },
  {
    id: 'whatsapp-status',
    name: 'WhatsApp Status & Mandala Groups',
    guidance: 'Post the square card image to Status with Virtual-Q reminders and your Bhaktha Sabha schedule.',
  },
  {
    id: 'threads',
    name: 'Threads & Bhaktha Sabha Newsletters',
    guidance: 'Copy the bilingual announcement and attach the 1200×630 wide card for feeds or circulars.',
  },
];

export const AYYAPPA_DISCOVERY_PRESETS: ReadonlyArray<string> = [
  'Sabarimala Ayyappa',
  'Makaravilakku',
  'Harivarasanam',
  'Pathinettam Padi',
  'Erumely Petta Thullal',
  'Swamiye Saranam Ayyappa',
];

export interface AyyappaVerifiedPortal {
  id: string;
  name: string;
  description: string;
  url: string;
  domainLabel: string;
}

export const AYYAPPA_VERIFIED_PORTALS: ReadonlyArray<AyyappaVerifiedPortal> = [
  {
    id: 'ay-portal-virtualq',
    name: 'Sabarimala Online Virtual-Q Portal',
    description: 'Official Travancore Devaswom Board darshan slots, e-poojas, and prasadam booking.',
    url: 'https://sabarimalaonline.org',
    domainLabel: 'sabarimalaonline.org',
  },
  {
    id: 'ay-portal-tdb',
    name: 'Travancore Devaswom Board (TDB)',
    description: 'Central official board managing Sabarimala and allied Dharma Sastha shrines.',
    url: 'https://travancoredevaswomboard.org',
    domainLabel: 'travancoredevaswomboard.org',
  },
  {
    id: 'ay-portal-kerala',
    name: 'Government of Kerala — Sabarimala Portal',
    description: 'Official pilgrimage advisories, Pamba/Nilakkal updates, and emergency helplines.',
    url: 'https://sabarimala.kerala.gov.in',
    domainLabel: 'sabarimala.kerala.gov.in',
  },
  {
    id: 'ay-portal-tourism',
    name: 'Kerala Tourism Pilgrim Directory',
    description: 'Official Government of Kerala travel notes and administrative desk numbers.',
    url: 'https://www.keralatourism.org',
    domainLabel: 'keralatourism.org',
  },
];
