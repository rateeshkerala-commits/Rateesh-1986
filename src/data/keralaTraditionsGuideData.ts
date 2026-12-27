import type { AnyDeityRouteSlug } from '../components/DeityPortalView';

export interface SacredTraditionGuide {
  id: 'kshetrams' | 'kannur' | 'kavus' | 'harmony';
  title: string;
  titleMalayalam: string;
  subtitle: string;
  accent: string;
  architecture: string;
  worshipStyle: string;
  festivalWindow: string;
  attireEtiquette: string;
  signatureOfferings: string;
  idealCircuit: string;
  representativeSlugs: ReadonlyArray<{ slug: AnyDeityRouteSlug; label: string }>;
}

export const KERALA_TRADITION_GUIDES: ReadonlyArray<SacredTraditionGuide> = [
  {
    id: 'kshetrams',
    title: 'Pan-Kerala Maha Kshetrams',
    titleMalayalam: 'മഹാക്ഷേത്ര പാരമ്പര്യം',
    subtitle: 'Tantric Agama shrines · State & Devaswom Board heritage',
    accent: '#14532D',
    architecture:
      'Copper-clad Nalambalam, circular or two-tiered Srikovil, golden Dwajasthambam, and granite Balikkallu aligned to Vastu.',
    worshipStyle:
      'Five daily Tantric poojas from Nirmalyam dawn to Athazha Pooja, accompanied by Sopana Sangeetham and Chenda melam.',
    festivalWindow:
      'Mandala–Makaravilakku (Nov–Jan), Thrissur Pooram (Apr–May), Onam & Ekadashi seasons.',
    attireEtiquette:
      'Strict traditional dress at major sanctums (mundu / kasavu saree; shirts often removed inside inner courtyard).',
    signatureOfferings: 'Neypayasam, Palpayasam, Pushpanjali, Unniyappam, and Thulabharam.',
    idealCircuit: 'Sabarimala · Padmanabhaswamy · Guruvayur · Vadakkunnathan · Thrikkakara',
    representativeSlugs: [
      { slug: 'ayyappa', label: 'Sabarimala Ayyappa' },
      { slug: 'vishnu', label: 'Vishnu / Guruvayur' },
      { slug: 'shiva', label: 'Shiva / Vadakkunnathan' },
      { slug: 'dhanvantari', label: 'Dhanvantari' },
      { slug: 'vamana', label: 'Vamana (Thrikkakara)' },
    ],
  },
  {
    id: 'kannur',
    title: 'Kannur Sacred Temple Belt',
    titleMalayalam: 'കണ്ണൂർ പുണ്യ ക്ഷേത്രനിര',
    subtitle: 'Kolathunadu royal & riverside heritage shrines',
    accent: '#1E3A5F',
    architecture:
      'Laterite and timber gabled roofs, vast stepped sacred tanks (chira), carved deepastambhams, and serene riverfront courtyards.',
    worshipStyle:
      'Blend of classical Tantric worship with centuries-old regional customs, royal processions, and daily Annadanam feasts.',
    festivalWindow:
      'Dhanu–Meenam (Dec–Mar), Kottiyoor Vaishakha Mahotsavam (May–Jun), and Navarathri.',
    attireEtiquette:
      'Traditional modest attire; note special entry hours such as Rajarajeshwara evening-only entry for women.',
    signatureOfferings: 'Annadanam, Kalabhabhishekam, Ghee lamp (Neyvilakku), and Vella Nivedyam.',
    idealCircuit: 'Taliparamba · Parassinikadavu · Madayikkavu · Payyanur · Ramanthali',
    representativeSlugs: [
      { slug: 'parashinni-muthappan', label: 'Parassinikadavu' },
      { slug: 'madayikavu-bhagavathi', label: 'Madayikavu' },
      { slug: 'cherukunnu-annapoorneshwari', label: 'Cherukunnu' },
      { slug: 'payyanur-subrahmanya', label: 'Payyanur Subrahmanya' },
      { slug: 'taliparamba-krishna-shiva', label: 'Taliparamba' },
    ],
  },
  {
    id: 'kavus',
    title: 'North Malabar Kavus & Theyyam',
    titleMalayalam: 'ഉത്തര മലബാർ കാവുകളും തെയ്യവും',
    subtitle: 'Living sacred groves · Thottam Pattu & ancestral rites',
    accent: '#9B1C1C',
    architecture:
      'Open-air sacred groves (Kavu) ringed by ancient trees, low tiled palliyara shrines, brass oil lamps, and mud-cleared performance courtyards.',
    worshipStyle:
      'Direct living dialogue between deity and devotees through Vellattam, Thottam Pattu vocal ballads, and full-ornament Theyyam / Thiruvappana.',
    festivalWindow:
      'Thulam 10 through Edavam (late Oct – May) during the vibrant Kaliyattam season.',
    attireEtiquette:
      'Modest, simple clothing suitable for outdoor courtyard vigils; remove footwear before entering the grove and respect performer space.',
    signatureOfferings: 'Payyankutty, Gurusi, Chethi blossom garlands, Manjal Podi, and Annadanam.',
    idealCircuit: 'Muchilot Kavu · Nileshwar · Kunnathurpadi · Kasaragod border groves',
    representativeSlugs: [
      { slug: 'muchilot', label: 'Muchilot Bhagavathi' },
      { slug: 'pottan', label: 'Pottan Theyyam' },
      { slug: 'gulikan', label: 'Gulikan' },
      { slug: 'theechamundi', label: 'Theechamundi' },
      { slug: 'kathivanoor-veeran', label: 'Kathivanoor Veeran' },
    ],
  },
  {
    id: 'harmony',
    title: 'Solar, Guardian & Harmony Shrines',
    titleMalayalam: 'സൂര്യ, ഗ്രാമരക്ഷാ & മതസൗഹാർദ്ദ സങ്കേതങ്ങൾ',
    subtitle: 'Unique cosmic, pastoral & interfaith Kerala heritage',
    accent: '#92400E',
    architecture:
      'Distinctive shrine forms ranging from open-air plains (Oachira) and circular solar sanctums to sacred mosque-shrine pilgrimage junctions (Erumely).',
    worshipStyle:
      'Devotional worship grounded in elemental forces, agrarian protection, ancestral vows, and Kerala’s historic Sabarimala unity tradition.',
    festivalWindow:
      'Makaram–Medam solar transits, Erumely Petta Thullal (Jan), and Panguni/Chithirai festivals.',
    attireEtiquette:
      'Clean, respectful pilgrimage attire; Erumely and Vavar traditions welcome all devotees in a spirit of fraternity.',
    signatureOfferings: 'Raktachandana, Black pepper & cardamom packets, Ghee lamps, and turmeric.',
    idealCircuit: 'Adityapuram · Oachira · Erumely · Panniyur · Thirumandhamkunnu',
    representativeSlugs: [
      { slug: 'surya', label: 'Surya (Adityapuram)' },
      { slug: 'oachira-parabrahma', label: 'Oachira Parabrahma' },
      { slug: 'vavar-swamy', label: 'Vavar Swamy (Erumely)' },
      { slug: 'varaha', label: 'Varaha (Panniyur)' },
      { slug: 'mariamman', label: 'Mariamman' },
    ],
  },
];
