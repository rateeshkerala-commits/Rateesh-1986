import type { AnyDeityRouteSlug } from '../components/DeityPortalView';
import { DEITY_PAGES, DEITY_PAGE_SLUGS } from './deityPagesData';
import { KANNUR_TEMPLE_PAGES, KANNUR_TEMPLE_PAGE_SLUGS } from './kannurTemplesData';
import { LOCAL_DEITY_PAGES, LOCAL_DEITY_PAGE_SLUGS } from './localKeralaDeitiesData';

export type TempleMapGroup = 'featured' | 'kannur' | 'major' | 'local';

export interface KeralaTempleMapEntry {
  slug: AnyDeityRouteSlug;
  name: string;
  shortLabel: string;
  group: TempleMapGroup;
  region: string;
  accentColor: string;
  placeSearchQuery: string;
  addressHint: string;
  phone?: string;
  website?: string;
  summary: string;
}

export interface ResolvedTemplePlace {
  slug: AnyDeityRouteSlug;
  placeId: string;
  displayName: string;
  formattedAddress: string;
  lat: number;
  lng: number;
  phone?: string;
  website?: string;
  googleMapsUri?: string;
}

export interface QuickStartOrigin {
  id: string;
  label: string;
  query: string;
}

export const QUICK_START_ORIGINS: ReadonlyArray<QuickStartOrigin> = [
  { id: 'kannur', label: 'Kannur Station', query: 'Kannur Railway Station, Kerala, India' },
  { id: 'payyanur', label: 'Payyanur', query: 'Payyanur, Kannur, Kerala, India' },
  { id: 'kasaragod', label: 'Kasaragod', query: 'Kasaragod, Kerala, India' },
  { id: 'kozhikode', label: 'Kozhikode', query: 'Kozhikode Railway Station, Kerala, India' },
  { id: 'thrissur', label: 'Thrissur', query: 'Thrissur Swaraj Round, Kerala, India' },
  { id: 'kochi', label: 'Kochi (Ernakulam)', query: 'Ernakulam Junction, Kochi, Kerala, India' },
  { id: 'trivandrum', label: 'Thiruvananthapuram', query: 'Thiruvananthapuram Central, Kerala, India' },
  { id: 'mangaluru', label: 'Mangaluru', query: 'Mangaluru Central Railway Station, Karnataka, India' },
];

export const TEMPLE_MAP_GROUP_META: Record<
  TempleMapGroup,
  { label: string; shortLabel: string; description: string; color: string }
> = {
  featured: {
    label: 'Featured (2)',
    shortLabel: 'Featured',
    description: 'Principal hubs for Muchilot Bhagavathi Amma and Sabarimala Swamy Ayyappa.',
    color: '#9B1C1C',
  },
  kannur: {
    label: 'Kannur Shrines (8)',
    shortLabel: 'Kannur',
    description: 'Sacred North Malabar temples across Parassinikadavu, Madayi, Cherukunnu, Ramanthali, Payyanur & Taliparamba.',
    color: '#7C2D12',
  },
  major: {
    label: `Pan-Kerala (${DEITY_PAGE_SLUGS.length})`,
    shortLabel: 'Pan-Kerala',
    description: 'Principal kshetrams representing major pan-Kerala deities from Kannur to Thiruvananthapuram.',
    color: '#1E3A5F',
  },
  local: {
    label: `Regional & Theyyam (${LOCAL_DEITY_PAGE_SLUGS.length})`,
    shortLabel: 'Regional & Theyyam',
    description: 'Regional guardian shrines, kavus, solar/earth sanctuaries, Theyyam, border & harmony seats.',
    color: '#78350F',
  },
};

const SEARCH_QUERY_OVERRIDES: Partial<
  Record<
    AnyDeityRouteSlug,
    { query: string; region: string; addressHint: string; shortLabel?: string }
  >
> = {
  // Kannur Sacred Temples (8)
  'parashinni-muthappan': {
    query: 'Parassinikkadavu Sree Muthappan Temple Kannur Kerala',
    region: 'Kannur · Valapattanam',
    addressHint: 'Parassinikadavu, Kannur 670563',
    shortLabel: 'Parassini Muthappan',
  },
  'madayikavu-bhagavathi': {
    query: 'Madayikavu Bhagavathi Temple Pazhayangadi Kannur Kerala',
    region: 'Kannur · Madayi',
    addressHint: 'Madayi, Pazhayangadi, Kannur',
    shortLabel: 'Madayikavu Bhagavathi',
  },
  'cherukunnu-annapoorneshwari': {
    query: 'Cherukunnu Sree Annapoorneshwari Temple Kannur Kerala',
    region: 'Kannur · Cherukunnu',
    addressHint: 'Cherukunnu, Kannur 670301',
    shortLabel: 'Cherukunnu Annapoorneshwari',
  },
  'ramanthali-thiruvillamkunnu-shiva': {
    query: 'Thiruvillamkunnu Shiva Temple Ramanthali Kannur Kerala',
    region: 'Kannur · Ramanthali',
    addressHint: 'Ramanthali, near Ezhimala, Kannur',
    shortLabel: 'Thiruvillamkunnu Shiva',
  },
  'ramanthali-shankaranarayana': {
    query: 'Ramanthali Shankaranarayana Temple Kannur Kerala',
    region: 'Kannur · Thekkumbad',
    addressHint: 'Thekkumbad, Ramanthali, Kannur',
    shortLabel: 'Ramanthali Shankaranarayana',
  },
  'payyanur-subrahmanya': {
    query: 'Payyanur Subrahmanya Swamy Temple Kannur Kerala',
    region: 'Kannur · Payyanur',
    addressHint: 'Maniyan Road, Payyanur, Kannur',
    shortLabel: 'Payyanur Subrahmanya',
  },
  'payyanur-hanumarambalam': {
    query: 'Payyanur Hanumarambalam Cheruthazham Mandoor Kannur Kerala',
    region: 'Kannur · Cheruthazham',
    addressHint: 'Mandoor, Cheruthazham, near Payyanur',
    shortLabel: 'Payyanur Hanumarambalam',
  },
  'taliparamba-krishna-shiva': {
    query: 'Rajarajeshwara Temple Taliparamba Kannur Kerala',
    region: 'Kannur · Taliparamba',
    addressHint: 'Taliparamba, Kannur 670141',
    shortLabel: 'Taliparamba Rajarajeshwara',
  },

  // Major Pan-Kerala Deities (8)
  vishnu: {
    query: 'Guruvayur Sree Krishna Temple Thrissur Kerala',
    region: 'Thrissur · Guruvayur',
    addressHint: 'Guruvayur, Thrissur (Vishnu & Krishna Hub)',
    shortLabel: 'Vishnu (Guruvayur)',
  },
  shiva: {
    query: 'Vadakkunnathan Temple Thrissur Kerala',
    region: 'Thrissur · Central Kerala',
    addressHint: 'Swaraj Round, Thrissur (Mahadeva Seat)',
    shortLabel: 'Shiva (Vadakkunnathan)',
  },
  devi: {
    query: 'Chottanikkara Devi Temple Ernakulam Kerala',
    region: 'Ernakulam · Chottanikkara',
    addressHint: 'Chottanikkara, Kochi (Devi Shakti Hub)',
    shortLabel: 'Devi (Chottanikkara)',
  },
  subrahmanya: {
    query: 'Haripad Sree Subrahmanya Swamy Temple Alappuzha Kerala',
    region: 'Alappuzha · Haripad',
    addressHint: 'Haripad (Dakshina Palani), Alappuzha',
    shortLabel: 'Subrahmanya (Haripad)',
  },
  ganapathy: {
    query: 'Kottarakkara Sree Mahaganapathy Temple Kollam Kerala',
    region: 'Kollam · Kottarakkara',
    addressHint: 'Kottarakkara, Kollam',
    shortLabel: 'Ganapathy (Kottarakkara)',
  },
  rama: {
    query: 'Triprayar Sree Ramaswamy Temple Thrissur Kerala',
    region: 'Thrissur · Triprayar',
    addressHint: 'Triprayar, Thrissur (Nalambalam Seat)',
    shortLabel: 'Rama (Triprayar)',
  },
  nagaraja: {
    query: 'Mannarasala Sree Nagaraja Temple Haripad Alappuzha Kerala',
    region: 'Alappuzha · Mannarasala',
    addressHint: 'Mannarasala, Haripad, Alappuzha',
    shortLabel: 'Nagaraja (Mannarasala)',
  },
  muthappan: {
    query: 'Parassinikkadavu Sree Muthappan Temple Kannur Kerala',
    region: 'Kannur · Parassinikkadavu',
    addressHint: 'Valapattanam Riverbank, Kannur',
    shortLabel: 'Muthappan (Parassini)',
  },

  // Local, Regional & Theyyam Deities (10)
  vettakkorumakan: {
    query: 'Balussery Kotta Vettakkorumakan Temple Kozhikode Kerala',
    region: 'Kozhikode · Balussery',
    addressHint: 'Balussery Kotta, Kozhikode 673612',
    shortLabel: 'Vettakkorumakan',
  },
  vishnumaya: {
    query: 'Peringottukara Devasthanam Vishnumaya Temple Thrissur Kerala',
    region: 'Thrissur · Peringottukara',
    addressHint: 'Peringottukara, Thrissur',
    shortLabel: 'Vishnumaya (Peringottukara)',
  },
  'oachira-parabrahma': {
    query: 'Oachira Parabrahma Temple Kollam Kerala',
    region: 'Kollam · Oachira',
    addressHint: 'Oachira, Kollam / Alappuzha Border',
    shortLabel: 'Oachira Parabrahma',
  },
  chakkulathukavu: {
    query: 'Chakkulathukavu Bhagavathy Temple Neerettupuram Alappuzha Kerala',
    region: 'Alappuzha · Neerettupuram',
    addressHint: 'Neerettupuram, Thiruvalla / Alappuzha',
    shortLabel: 'Chakkulathukavu Devi',
  },
  valayanad: {
    query: 'Valayanad Devi Temple Govindapuram Kozhikode Kerala',
    region: 'Kozhikode · Govindapuram',
    addressHint: 'Valayanad, Kozhikode',
    shortLabel: 'Valayanad Devi',
  },
  vishnumoorthi: {
    query: 'Kalarivathukkal Bhagavathi Temple Kannur Kerala',
    region: 'Kasaragod & Kannur',
    addressHint: 'North Malabar Theyyam Tradition · Kasaragod–Kannur',
    shortLabel: 'Vishnumoorthi',
  },
  pottan: {
    query: 'Kanathoor Nalvar Bhoothasthanam Kasaragod Kerala',
    region: 'North Malabar · Kasaragod',
    addressHint: 'North Malabar Pottan Theyyam Heritage Region',
    shortLabel: 'Pottan Theyyam',
  },
  gulikan: {
    query: 'Kadavathoor Gulikan Devasthanam Kannur Kerala',
    region: 'Kannur · North Malabar',
    addressHint: 'North Malabar Gulikan Village Shrine',
    shortLabel: 'Gulikan',
  },
  'kathivanoor-veeran': {
    query: 'Mangad Kathivanoor Veeran Temple Kannur Kerala',
    region: 'Kannur · Mangad',
    addressHint: 'Mangad, near Kannur',
    shortLabel: 'Kathivanoor Veeran',
  },
  'wayanadan-kulavan': {
    query: 'Wayanadan Kulavan Devasthanam Kasaragod Kannur Kerala',
    region: 'Wayanad · Kasaragod · Kannur',
    addressHint: 'Western Ghats & North Malabar Forest Belt',
    shortLabel: 'Wayanadan Kulavan',
  },
  // Additional Major Pan-Kerala Deities (6)
  hanuman: {
    query: 'Alathiyoor Sree Hanuman Temple Malappuram Kerala',
    region: 'Malappuram · Tirur',
    addressHint: 'Alathiyoor, Tirur, Malappuram',
    shortLabel: 'Hanuman (Alathiyoor)',
  },
  narasimha: {
    query: 'Thuravoor Mahakshetram Narasimha Temple Alappuzha Kerala',
    region: 'Alappuzha · Cherthala',
    addressHint: 'Thuravoor, Cherthala, Alappuzha 688532',
    shortLabel: 'Narasimha (Thuravoor)',
  },
  saraswathi: {
    query: 'Panachikkadu Dakshina Mookambika Temple Kottayam Kerala',
    region: 'Kottayam · Panachikkad',
    addressHint: 'Kuzhimattom, Kottayam 686533',
    shortLabel: 'Saraswathi (Panachikkadu)',
  },
  vamana: {
    query: 'Thrikkakara Vamanamoorthy Temple Kochi Ernakulam Kerala',
    region: 'Ernakulam · Kochi',
    addressHint: 'Thrikkakara, Kakkanad, Kochi 682021',
    shortLabel: 'Vamana (Thrikkakara)',
  },
  parasurama: {
    query: 'Thiruvallam Sree Parasurama Swami Temple Thiruvananthapuram Kerala',
    region: 'Thiruvananthapuram',
    addressHint: 'Thiruvallam, Karamana River 695027',
    shortLabel: 'Parasurama (Thiruvallam)',
  },
  dhanvantari: {
    query: 'Nelluvai Sree Dhanwanthari Temple Thrissur Kerala',
    region: 'Thrissur · Erumapatty',
    addressHint: 'Nelluvai, Thrissur 680584',
    shortLabel: 'Dhanvantari (Nelluvai)',
  },
  // Additional Regional, Solar, Theyyam, Border & Harmony Traditions (8)
  surya: {
    query: 'Adityapuram Surya Deva Temple Kottayam Kerala',
    region: 'Kottayam · Kaduthuruthy',
    addressHint: 'Eravimangalam, Kottayam 686613',
    shortLabel: 'Surya (Adityapuram)',
  },
  varaha: {
    query: 'Panniyur Sree Varahamoorthy Temple Palakkad Kerala',
    region: 'Palakkad · Anakkara',
    addressHint: 'Anakkara, Palakkad 679551',
    shortLabel: 'Varaha (Panniyur)',
  },
  thirumandhamkunnu: {
    query: 'Thirumandhamkunnu Bhagavathy Temple Angadippuram Malappuram Kerala',
    region: 'Malappuram · Valluvanad',
    addressHint: 'Angadippuram, Malappuram 679321',
    shortLabel: 'Thirumandhamkunnu Devi',
  },
  theechamundi: {
    query: 'Kalarivathukkal Bhagavathi Temple Kannur Kerala',
    region: 'Kannur & Kasaragod',
    addressHint: 'North Malabar Fire Theyyam Circuit',
    shortLabel: 'Theechamundi',
  },
  kshethrapalan: {
    query: 'Kalarivathukkal Bhagavathi Temple Kannur Kerala',
    region: 'Kannur · Kasaragod · Kozhikode',
    addressHint: 'North Malabar Guardian Theyyam Belt',
    shortLabel: 'Kshethrapalan',
  },
  'panjurli-koragajja': {
    query: 'Madhur Sree Madanantheshwara Siddhivinayaka Temple Kasaragod Kerala',
    region: 'Kasaragod · Tulu Nadu Belt',
    addressHint: 'Manjeshwar–Kumbla–Kasaragod Heritage',
    shortLabel: 'Panjurli & Koragajja',
  },
  mariamman: {
    query: 'Chittur Mariamman Temple Palakkad Kerala',
    region: 'Palakkad · Idukki · Kollam',
    addressHint: 'Eastern Kerala Shared Shakti Heritage',
    shortLabel: 'Mariamman',
  },
  'vavar-swamy': {
    query: 'Erumely Vavar Juma Masjid Kottayam Kerala',
    region: 'Kottayam · Erumely',
    addressHint: 'Erumely Town Junction, Kottayam 686509',
    shortLabel: 'Vavar Swamy (Erumely)',
  },
  kandakarnan: {
    query: 'Payyanur Kannur Kavu Theyyam Kerala',
    region: 'Kannur · Kasaragod',
    addressHint: 'North Malabar Agni Theyyam Kavus',
    shortLabel: 'Kandakarnan Theyyam',
  },
  kariyathan: {
    query: 'Ezhom Payyanur Kannur Kerala',
    region: 'Kannur · Ezhom',
    addressHint: 'Kolathunadu Kottams & Tharavadus',
    shortLabel: 'Kariyathan Daivam',
  },
  'poomala-bhagavathi': {
    query: 'Thayineri Sree Kurinji Temple Payyanur Kannur Kerala',
    region: 'Kannur · Ramanthali & Payyanur',
    addressHint: 'Ezhimala, Ramanthali & Payyanur Poomala Kavus',
    shortLabel: 'Aryapoomala & Poomaruthan',
  },
  'bharatha-koodalmanikyam': {
    query: 'Sree Koodalmanikyam Temple Irinjalakuda Thrissur Kerala',
    region: 'Thrissur · Irinjalakuda',
    addressHint: 'Irinjalakuda, Thrissur (Nalambalam)',
    shortLabel: 'Bharatha (Koodalmanikyam)',
  },
  'karuppasamy-madan': {
    query: 'Ulloor Madan Nada Temple Thiruvananthapuram Kerala',
    region: 'South Kerala · Western Ghats',
    addressHint: 'Thiruvananthapuram, Kollam & Ghats Borders',
    shortLabel: 'Madan Thampuran & Karuppasamy',
  },
  malleswaran: {
    query: 'Malleswaran Temple Chemmannur Agali Attappadi Palakkad Kerala',
    region: 'Palakkad · Attappadi',
    addressHint: 'Chemmannur, Agali, Attappadi (Bhavani Valley)',
    shortLabel: 'Attappadi Malleswaran',
  },
  valliyoorkavu: {
    query: 'Sree Valliyoorkavu Bhagavathy Temple Mananthavady Wayanad Kerala',
    region: 'Wayanad · Mananthavady',
    addressHint: 'Arattuthara, Mananthavady, Wayanad 670645',
    shortLabel: 'Valliyoorkavu Bhagavathi',
  },
  'pulpally-seetha-devi': {
    query: 'Seetha Devi Lava Kusa Temple Pulpally Wayanad Kerala',
    region: 'Wayanad · Pulpally',
    addressHint: 'Pulpally P.O., Wayanad 673579',
    shortLabel: 'Seetha Devi (Pulpally)',
  },
  'yakshi-rakteshwari': {
    query: 'Panchavankadu Thiruvananthapuram Kerala Temple',
    region: 'South & North Kerala',
    addressHint: 'Travancore, Malabar & Tulu-Border Shrines',
    shortLabel: 'Yakshi & Rakteshwari',
  },
  'brahmarakshassu-pitru': {
    query: 'Thiruvallam Parasurama Temple Thiruvananthapuram Kerala',
    region: 'Pan-Kerala Ancestral',
    addressHint: 'Thiruvallam, Aluva & Thirunavaya Riverbanks',
    shortLabel: 'Brahmarakshassu & Pitru',
  },
};

function firstContactPhone(contacts: ReadonlyArray<{ phones: ReadonlyArray<string> }>): string | undefined {
  for (const c of contacts) {
    if (c.phones && c.phones.length > 0 && c.phones[0]) {
      return c.phones[0];
    }
  }
  return undefined;
}

const featuredEntries: ReadonlyArray<KeralaTempleMapEntry> = [
  {
    slug: 'muchilot',
    name: 'Muchilot Bhagavathi Kavu (Karivellur Moolasthanam)',
    shortLabel: 'Muchilot Bhagavathi',
    group: 'featured',
    region: 'Kannur · Karivellur',
    accentColor: '#9B1C1C',
    placeSearchQuery: 'Karivellur Muchilot Bhagavathi Temple Kannur Kerala',
    addressHint: 'Karivellur, Payyanur, Kannur · 58 Ancestral Kavus',
    website: 'https://www.keralatourism.org/',
    summary: 'Principal seat of Muchilot Bhagavathi Amma and gateway to the 58 ancestral kavus of Kasaragod, Kannur, and Kozhikode.',
  },
  {
    slug: 'ayyappa',
    name: 'Sabarimala Sree Dharma Sastha Temple',
    shortLabel: 'Sabarimala Ayyappa',
    group: 'featured',
    region: 'Pathanamthitta · Periyar',
    accentColor: '#14532D',
    placeSearchQuery: 'Sabarimala Sree Dharma Sastha Temple Pathanamthitta Kerala',
    addressHint: 'Sabarimala Sannidhanam, Pathanamthitta',
    phone: '+91 4735 202026',
    website: 'https://sabarimalaonline.org/',
    summary: 'Sacred hill shrine of Swamy Ayyappa surrounded by 18 mountains in the Periyar Tiger Reserve, managed by Travancore Devaswom Board.',
  },
];

const kannurEntries: ReadonlyArray<KeralaTempleMapEntry> = KANNUR_TEMPLE_PAGE_SLUGS.map((slug) => {
  const cfg = KANNUR_TEMPLE_PAGES[slug];
  const ov = SEARCH_QUERY_OVERRIDES[slug];
  return {
    slug,
    name: cfg.navLabel,
    shortLabel: ov?.shortLabel ?? cfg.navLabel,
    group: 'kannur',
    region: ov?.region ?? 'Kannur · North Malabar',
    accentColor: cfg.theme.primary,
    placeSearchQuery: ov?.query ?? `${cfg.navLabel} Temple Kannur Kerala`,
    addressHint: ov?.addressHint ?? cfg.headerSummary,
    phone: firstContactPhone(cfg.temples),
    website: cfg.primaryPortalUrl,
    summary: cfg.headerSummary,
  };
});

const majorEntries: ReadonlyArray<KeralaTempleMapEntry> = DEITY_PAGE_SLUGS.map((slug) => {
  const cfg = DEITY_PAGES[slug];
  const ov = SEARCH_QUERY_OVERRIDES[slug];
  return {
    slug,
    name: cfg.wordmark,
    shortLabel: ov?.shortLabel ?? cfg.navLabel,
    group: 'major',
    region: ov?.region ?? 'Kerala',
    accentColor: cfg.theme.primary,
    placeSearchQuery: ov?.query ?? `${cfg.navLabel} Temple Kerala`,
    addressHint: ov?.addressHint ?? cfg.headerSummary,
    phone: firstContactPhone(cfg.temples),
    website: cfg.primaryPortalUrl,
    summary: cfg.headerSummary,
  };
});

const localEntries: ReadonlyArray<KeralaTempleMapEntry> = LOCAL_DEITY_PAGE_SLUGS.map((slug) => {
  const cfg = LOCAL_DEITY_PAGES[slug];
  const ov = SEARCH_QUERY_OVERRIDES[slug];
  return {
    slug,
    name: cfg.wordmark,
    shortLabel: ov?.shortLabel ?? cfg.navLabel,
    group: 'local',
    region: ov?.region ?? 'Kerala',
    accentColor: cfg.theme.primary,
    placeSearchQuery: ov?.query ?? `${cfg.navLabel} Temple Kerala`,
    addressHint: ov?.addressHint ?? cfg.headerSummary,
    phone: firstContactPhone(cfg.temples),
    website: cfg.primaryPortalUrl,
    summary: cfg.headerSummary,
  };
});

export const KERALA_TEMPLE_MAP_ENTRIES: ReadonlyArray<KeralaTempleMapEntry> = [
  ...featuredEntries,
  ...kannurEntries,
  ...majorEntries,
  ...localEntries,
];

export function getTempleMapEntry(slug: string): KeralaTempleMapEntry | undefined {
  return KERALA_TEMPLE_MAP_ENTRIES.find((e) => e.slug === slug);
}

// Session-only in-memory cache so navigating across slides or deity pages never re-fetches resolved places
const resolvedPlaceSessionCache = new Map<string, ResolvedTemplePlace>();

export function getCachedTemplePlace(slug: string): ResolvedTemplePlace | undefined {
  return resolvedPlaceSessionCache.get(slug);
}

export function setCachedTemplePlace(slug: string, place: ResolvedTemplePlace): void {
  resolvedPlaceSessionCache.set(slug, place);
}
