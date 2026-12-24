import type { AnyDeityRouteSlug } from '../components/DeityPortalView';

import malabarKavuDawnImg from '../assets/images/malabar_kavu_dawn_1797997589211.jpg';
import gramaKavuGroveImg from '../assets/images/kerala_grama_kavu_grove_1798035982994.jpg';
import kavuPoojaOfferingsImg from '../assets/images/kavu_pooja_offerings_1797997589843.jpg';
import sabarimalaForestDawnImg from '../assets/images/sabarimala_forest_dawn_1797055078438.jpg';
import madayikavuImg from '../assets/images/madayikavu_bhagavathi_shrine_1798128215914.jpg';
import muthappanMadappuraImg from '../assets/images/kerala_muthappan_madappura_1798035872234.jpg';

import keralaTemplesSanctumImg from '../assets/images/kerala_temples_sanctum_1798035521805.jpg';
import launchTempleLampsImg from '../assets/images/launch_kerala_temple_lamps_1798127476467.jpg';
import taliparambaImg from '../assets/images/taliparamba_rajarajeshwara_temple_1798128219597.jpg';
import cherukunnuImg from '../assets/images/cherukunnu_annapoorneshwari_temple_1798128218105.jpg';
import thiruvillamkunnuImg from '../assets/images/thiruvillamkunnu_shiva_temple_1798128215134.jpg';
import ramanthaliShankaraImg from '../assets/images/ramanthali_shankaranarayana_temple_1798128218454.jpg';
import hanumarambalamImg from '../assets/images/payyanur_hanumarambalam_temple_1798128217311.jpg';
import pathinettamPadiImg from '../assets/images/pathinettam_padi_steps_1797055079003.jpg';

import theyyamDeepaAranguImg from '../assets/images/theyyam_deepa_arangu_1797997588898.jpg';
import theyyamTorchCourtyardImg from '../assets/images/kerala_theyyam_torch_courtyard_1798035982569.jpg';
import launchTheyyamCourtyardImg from '../assets/images/launch_theyyam_heritage_courtyard_1798127475425.jpg';
import muchilotDarshanImg from '../assets/images/muchilot_bhagavathi_darshan_1797997589725.jpg';
import perumkaliyattamAnnadanamImg from '../assets/images/perumkaliyattam_annadanam_1797997591834.jpg';
import deviBhagavathiImg from '../assets/images/kerala_devi_bhagavathi_1798035853776.jpg';

export type GalleryCategory = 'kavus' | 'architecture' | 'theyyam';

export interface SacredGalleryPhoto {
  id: string;
  title: string;
  category: GalleryCategory;
  region: string;
  caption: string;
  detailNote: string;
  src: string;
  alt: string;
  linkedPageSlug?: AnyDeityRouteSlug;
}

export const GALLERY_CATEGORY_META: Record<
  GalleryCategory,
  { label: string; shortLabel: string; description: string }
> = {
  kavus: {
    label: 'Sacred Kavus',
    shortLabel: 'Kavus',
    description: 'Ancient village groves, riverfront madappuras, and misty Western Ghats forest sanctuaries.',
  },
  architecture: {
    label: 'Temple Architecture',
    shortLabel: 'Architecture',
    description: 'Copper-clad srikovils, laterite nalambalams, gleaming brass vilakkumadam lamps, and sacred steps.',
  },
  theyyam: {
    label: 'Theyyam Rituals',
    shortLabel: 'Theyyam',
    description: 'Torchlit courtyard invocations, crimson mudi crowns, Deepa Arangu, and sacred Annadanam.',
  },
};

export const SACRED_GALLERY_PHOTOS: ReadonlyArray<SacredGalleryPhoto> = [
  // Sacred Kavus (6)
  {
    id: 'kavu-malabar-dawn',
    title: 'North Malabar Kavu at First Light',
    category: 'kavus',
    region: 'Kannur & Kasaragod',
    caption: 'Early morning mist drifts through a red-tiled ancestral kavu framed by jackfruit and banyan canopies.',
    detailNote: 'Living sacred groves preserve biodiversity alongside centuries of community worship.',
    src: malabarKavuDawnImg,
    alt: 'North Malabar sacred kavu shrine bathed in golden dawn mist beneath lush banyan trees',
    linkedPageSlug: 'muchilot',
  },
  {
    id: 'kavu-grama-grove',
    title: 'Grama Kavu Forest Sanctuary',
    category: 'kavus',
    region: 'North & Central Kerala',
    caption: 'Laterite shrines nestled inside untouched village groves where daily lamp offerings welcome the dusk.',
    detailNote: 'Traditional guardian spaces for Vettakkorumakan, Naga deities, and regional folk traditions.',
    src: gramaKavuGroveImg,
    alt: 'Ancient Kerala village kavu sheltered under sprawling sacred trees in morning light',
    linkedPageSlug: 'vettakkorumakan',
  },
  {
    id: 'kavu-pooja-offerings',
    title: 'Brass Lamps, Hibiscus & Sacred Offerings',
    category: 'kavus',
    region: 'Muchilot Kavus',
    caption: 'Fresh chethi and hibiscus blossoms, unbroken coconuts, and lit brass nilavilakku prepared for morning pooja.',
    detailNote: 'Simple natural offerings remain central to North Malabar kavu rituals.',
    src: kavuPoojaOfferingsImg,
    alt: 'Traditional Kerala brass nilavilakku oil lamps with hibiscus flowers and pooja offerings',
    linkedPageSlug: 'muchilot',
  },
  {
    id: 'kavu-madayikavu',
    title: 'Madayikavu Bhagavathi Courtyard',
    category: 'kavus',
    region: 'Madayi, Kannur',
    caption: 'Historic Chirakkal royal Shakti seat overlooking the sweeping laterite plateaus of Madayipara.',
    detailNote: 'Renowned for ancient Shaktheya worship and vibrant seasonal Theyyam calendars.',
    src: madayikavuImg,
    alt: 'Madayikavu Bhagavathi temple shrine with glowing brass lamps in traditional Kannur style',
    linkedPageSlug: 'madayikavu-bhagavathi',
  },
  {
    id: 'kavu-muthappan-madappura',
    title: 'Riverbank Muthappan Madappura',
    category: 'kavus',
    region: 'Parassinikadavu, Kannur',
    caption: 'Warm oil lamps illuminate a tranquil riverside madappura dedicated to universal hospitality and daily Theyyam.',
    detailNote: 'Pilgrims gather every morning and evening for Vellattam, Thiruvappana, and shared meals.',
    src: muthappanMadappuraImg,
    alt: 'Traditional North Malabar Muthappan Madappura shrine lit by oil lamps along the riverbank',
    linkedPageSlug: 'parashinni-muthappan',
  },
  {
    id: 'kavu-sabarimala-dawn',
    title: 'Western Ghats Dawn Over Sabarimala',
    category: 'kavus',
    region: 'Periyar Reserve, Pathanamthitta',
    caption: 'Layered forest ridges emerge through blue dawn fog along the sacred pilgrimage route to Sannidhanam.',
    detailNote: 'Surrounded by eighteen hills inside Kerala’s protected Western Ghats forests.',
    src: sabarimalaForestDawnImg,
    alt: 'Misty sunrise over the forested hills of Sabarimala in the Western Ghats',
    linkedPageSlug: 'ayyappa',
  },

  // Temple Architecture (8)
  {
    id: 'arch-kerala-sanctum',
    title: 'Copper-Roofed Srikovil & Dwajasthambam',
    category: 'architecture',
    region: 'Classic Kerala Style',
    caption: 'Sloping copper-clad roofs engineered for heavy monsoons glow gently beside the brass flagstaff at twilight.',
    detailNote: 'Iconic timber joinery, carved eaves, and concentric vilakkumadam lamp walls.',
    src: keralaTemplesSanctumImg,
    alt: 'Twilight courtyard of a traditional Kerala copper-roofed temple sanctum illuminated by brass lamps',
  },
  {
    id: 'arch-vilakkumadam-lamps',
    title: 'Glowing Rows of Vilakkumadam Lamps',
    category: 'architecture',
    region: 'Travancore · Cochin · Malabar',
    caption: 'Hundreds of hand-lit sesame oil wicks trace the wooden outer wall of a Kerala kshetram during Deeparadhana.',
    detailNote: 'Evening Deeparadhana transforms timber sanctuaries into radiant rings of warmth.',
    src: launchTempleLampsImg,
    alt: 'Rows of glowing brass oil lamps along a traditional carved wooden Kerala temple wall at dusk',
  },
  {
    id: 'arch-taliparamba',
    title: 'Taliparamba Rajarajeshwara Mahakshetram',
    category: 'architecture',
    region: 'Taliparamba, Kannur',
    caption: 'Towering multi-tiered copper roofs and grand laterite gateways define one of North Malabar’s oldest Shiva seats.',
    detailNote: 'Part of the twin Mahakshetras of Taliparamba alongside Perinchellur Krishna heritage.',
    src: taliparambaImg,
    alt: 'Grand tiered copper roofs and sacred courtyard of Taliparamba Rajarajeshwara temple',
    linkedPageSlug: 'taliparamba-krishna-shiva',
  },
  {
    id: 'arch-cherukunnu',
    title: 'Cherukunnu Annapoorneshwari Sanctum',
    category: 'architecture',
    region: 'Cherukunnu, Kannur',
    caption: 'Serene courtyard corridors lead pilgrims to the eternal Annadanam shrine of Goddess Annapoorneshwari.',
    detailNote: 'Celebrated across Malabar for unwavering daily nourishment and classic Chuttambalam design.',
    src: cherukunnuImg,
    alt: 'Traditional Kerala temple courtyard of Cherukunnu Annapoorneshwari lit softly in warm evening tones',
    linkedPageSlug: 'cherukunnu-annapoorneshwari',
  },
  {
    id: 'arch-thiruvillamkunnu',
    title: 'Thiruvillamkunnu Hilltop Shiva Shrine',
    category: 'architecture',
    region: 'Ramanthali, Kannur',
    caption: 'Elevated stone terraces and quiet gabled roofs overlook coastal palms near ancient Ezhimala.',
    detailNote: 'A peaceful hilltop kshetram uniting highland breezes with North Malabar stonework.',
    src: thiruvillamkunnuImg,
    alt: 'Hilltop Kerala Shiva temple at Ramanthali surrounded by lush green palms',
    linkedPageSlug: 'ramanthali-thiruvillamkunnu-shiva',
  },
  {
    id: 'arch-ramanthali-shankara',
    title: 'Ramanthali Shankaranarayana Temple',
    category: 'architecture',
    region: 'Thekkumbad, Kannur',
    caption: 'Steep tiled eaves and historic timber pillars honour the harmonious union of Shiva and Vishnu.',
    detailNote: 'Among the northernmost historic Tali temples traced to the 10th–12th century era.',
    src: ramanthaliShankaraImg,
    alt: 'Ancient tiled-roof Shankaranarayana temple at Ramanthali with brass lamp glow',
    linkedPageSlug: 'ramanthali-shankaranarayana',
  },
  {
    id: 'arch-payyanur-hanumarambalam',
    title: 'Payyanur Hanumarambalam Valley Shrine',
    category: 'architecture',
    region: 'Cheruthazham, Kannur',
    caption: 'Graceful wooden corridors framed by tropical greenery in the quiet Ezhimala valley near Payyanur.',
    detailNote: 'Dedicated to Lord Sri Rama and devotee Hanuman in serene architectural harmony.',
    src: hanumarambalamImg,
    alt: 'Serene Kerala temple corridor of Payyanur Hanumarambalam framed by warm brass lamps',
    linkedPageSlug: 'payyanur-hanumarambalam',
  },
  {
    id: 'arch-pathinettam-padi',
    title: 'Pathinettam Padi — Eighteen Sacred Steps',
    category: 'architecture',
    region: 'Sabarimala, Pathanamthitta',
    caption: 'Gleaming Panchaloha-covered steps ascend toward the golden Sannidhanam sanctum during Mandalam-Makaravilakku.',
    detailNote: 'Each step symbolizes mastery over senses and ego on the spiritual pilgrimage.',
    src: pathinettamPadiImg,
    alt: 'The eighteen golden sacred steps of Pathinettam Padi leading to Sabarimala sanctum',
    linkedPageSlug: 'ayyappa',
  },

  // Theyyam Rituals (6)
  {
    id: 'theyyam-deepa-arangu',
    title: 'Deepa Arangu — Sanctum of Fire & Grace',
    category: 'theyyam',
    region: 'North Malabar',
    caption: 'Rows of coconut-oil wicks blaze across the twilight courtyard as the ritual invocation begins.',
    detailNote: 'Light, rhythm, and sacred verse merge to awaken the deity’s presence before the community.',
    src: theyyamDeepaAranguImg,
    alt: 'Twilight Deepa Arangu lamp ritual courtyard illuminated by hundreds of flames in North Malabar',
    linkedPageSlug: 'muchilot',
  },
  {
    id: 'theyyam-torch-courtyard',
    title: 'Torchlit Theyyam Courtyard Ritual',
    category: 'theyyam',
    region: 'Kannur & Kasaragod',
    caption: 'Hand-held palm torches carve golden arcs against the midnight sky amidst resonant chenda percussion.',
    detailNote: 'Each Theyyam form carries its own distinctive face paint, crown geometry, and Thottampattu ballad.',
    src: theyyamTorchCourtyardImg,
    alt: 'Traditional Kerala Theyyam courtyard illuminated by blazing torches against a deep night sky',
    linkedPageSlug: 'kathivanoor-veeran',
  },
  {
    id: 'theyyam-heritage-courtyard',
    title: 'Midnight Kaliyattam Heritage Gathering',
    category: 'theyyam',
    region: 'Kolathunadu & Thulunadu',
    caption: 'Families from surrounding villages assemble beneath banyan branches as living sacred theatre unfolds until dawn.',
    detailNote: 'Preserved across generations by hereditary artist lineages and village kavu committees.',
    src: launchTheyyamCourtyardImg,
    alt: 'Vibrant Theyyam ritual courtyard lit with warm firelight and brass lamps during Kaliyattam',
  },
  {
    id: 'theyyam-muchilot-darshan',
    title: 'Muchilot Bhagavathi Darshan',
    category: 'theyyam',
    region: '58 Ancestral Kavus',
    caption: 'Radiant vermilion radiance, brass lamps, and ceremonial silks evoke the compassion of Muchilot Bhagavathi Amma.',
    detailNote: 'Celebrated in grand Perumkaliyattam festivals uniting communities across three districts.',
    src: muchilotDarshanImg,
    alt: 'Luminous sacred darshan imagery inspired by Muchilot Bhagavathi Amma surrounded by oil lamps',
    linkedPageSlug: 'muchilot',
  },
  {
    id: 'theyyam-perumkaliyattam-annadanam',
    title: 'Perumkaliyattam Sacred Annadanam',
    category: 'theyyam',
    region: 'North Malabar Festivals',
    caption: 'Community kitchens cook and serve traditional banana-leaf feasts welcoming thousands of pilgrims without distinction.',
    detailNote: 'Shared hospitality (Annadanam) stands at the heart of every Kaliyattam gathering.',
    src: perumkaliyattamAnnadanamImg,
    alt: 'Traditional Kerala festival Annadanam feast served on banana leaves during Perumkaliyattam',
    linkedPageSlug: 'muchilot',
  },
  {
    id: 'theyyam-devi-radiance',
    title: 'Radiant Shakti & Brass Lamp Devotion',
    category: 'theyyam',
    region: 'Kerala Shakti Traditions',
    caption: 'Crimson silks, fragrant garlands, and steady flames honour the divine feminine across kavus and kshetrams alike.',
    detailNote: 'From Attukal and Chottanikkara to Madayikavu and Valayanad, Devi shrines illuminate every season.',
    src: deviBhagavathiImg,
    alt: 'Devotional lamp-lit Kerala Devi Bhagavathi sanctum adorned with red flowers and gold accents',
    linkedPageSlug: 'devi',
  },
];
