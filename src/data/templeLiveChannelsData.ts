import type { AnyDeityRouteSlug } from '../components/DeityPortalView';

export type LiveChannelCategory = 'official' | 'regional-tv' | 'festival-media';

export interface TempleLiveChannel {
  id: string;
  channelName: string;
  channelNameMl: string;
  category: LiveChannelCategory;
  categoryLabel: string;
  categoryLabelMl: string;
  templeFocus: string;
  templeFocusMl: string;
  deitySlug: AnyDeityRouteSlug;
  relatedSlugs?: ReadonlyArray<AnyDeityRouteSlug>;
  district: string;
  cadence: string;
  cadenceMl: string;
  coverageSummary: string;
  url: string;
  searchUrl: string;
}

export interface SeasonalTempleBroadcastNote {
  id: string;
  templeName: string;
  templeNameMl: string;
  deitySlug: AnyDeityRouteSlug;
  festivalName: string;
  typicalCoverage: string;
  searchQuery: string;
  searchUrl: string;
}

export const TEMPLE_LIVE_CHANNELS: ReadonlyArray<TempleLiveChannel> = [
  {
    id: 'guruvayur-devaswom-official',
    channelName: 'Guruvayur Devaswom Official',
    channelNameMl: 'ഗുരുവായൂർ ദേവസ്വം ഔദ്യോഗികം',
    category: 'official',
    categoryLabel: 'Official Temple Board',
    categoryLabelMl: 'ഔദ്യോഗിക ദേവസ്വം',
    templeFocus: 'Guruvayur Sree Krishna Temple',
    templeFocusMl: 'ഗുരുവായൂർ ശ്രീകൃഷ്ണ ക്ഷേത്രം',
    deitySlug: 'vishnu',
    district: 'Thrissur',
    cadence: 'Regular Events & Updates',
    cadenceMl: 'ചടങ്ങുകളും അറിയിപ്പുകളും',
    coverageSummary:
      'Official Devaswom channel broadcasting temple programs, Ekadashi events, and festival announcements (no 24/7 sanctum camera).',
    url: 'https://www.youtube.com/@GuruvayurDevaswomOfficial',
    searchUrl:
      'https://www.youtube.com/results?search_query=Guruvayur+Devaswom+Official+live',
  },
  {
    id: 'tdb-official-sabarimala',
    channelName: 'Travancore Devaswom Board Official',
    channelNameMl: 'തിരുവിതാംകൂർ ദേവസ്വം ബോർഡ്',
    category: 'official',
    categoryLabel: 'Official Temple Board',
    categoryLabelMl: 'ഔദ്യോഗിക ദേവസ്വം',
    templeFocus: 'Sabarimala & TDB Major Shrines',
    templeFocusMl: 'ശബരിമല & പ്രധാന ക്ഷേത്രങ്ങൾ',
    deitySlug: 'ayyappa',
    relatedSlugs: ['shiva', 'devi', 'vishnu'],
    district: 'Pathanamthitta · South Kerala',
    cadence: 'Season & Major Ceremonies',
    cadenceMl: 'മണ്ഡല-മകരവിളക്ക് & ചടങ്ങുകൾ',
    coverageSummary:
      'Official Travancore Devaswom Board broadcasts covering Sabarimala Padi Pooja, Mandala–Makaravilakku updates, and official shrine announcements.',
    url: 'https://www.youtube.com/@TDBOfficial',
    searchUrl:
      'https://www.youtube.com/results?search_query=Travancore+Devaswom+Board+Sabarimala+live',
  },
  {
    id: 'attukal-temple-trust-official',
    channelName: 'Attukal Bhagavathy Temple Trust',
    channelNameMl: 'ആറ്റുകാൽ ഭഗവതി ക്ഷേത്രം ട്രസ്റ്റ്',
    category: 'official',
    categoryLabel: 'Official Temple Trust',
    categoryLabelMl: 'ഔദ്യോഗിക ക്ഷേത്രം ട്രസ്റ്റ്',
    templeFocus: 'Attukal Bhagavathy Temple',
    templeFocusMl: 'ആറ്റുകാൽ ഭഗവതി ക്ഷേത്രം',
    deitySlug: 'devi',
    district: 'Thiruvananthapuram',
    cadence: 'Festival & Pongala Updates',
    cadenceMl: 'പൊങ്കാല & ഉത്സവ വാർത്തകൾ',
    coverageSummary:
      'Official temple trust channel sharing Attukal Pongala guidance, ritual announcements, and recorded or live festival highlights.',
    url: 'https://www.youtube.com/@Attukal_Temple',
    searchUrl:
      'https://www.youtube.com/results?search_query=Attukal+Bhagavathy+Temple+live',
  },
  {
    id: 'janam-tv-main',
    channelName: 'Janam TV',
    channelNameMl: 'ജനം ടിവി',
    category: 'regional-tv',
    categoryLabel: 'Malayalam TV Network',
    categoryLabelMl: 'മലയാളം ടിവി ചാനൽ',
    templeFocus: 'Sabarimala, Attukal & Major Festivals',
    templeFocusMl: 'ശബരിമല, ആറ്റുകാൽ & ഉത്സവങ്ങൾ',
    deitySlug: 'ayyappa',
    relatedSlugs: ['devi', 'vishnu', 'shiva', 'muchilot'],
    district: 'Kerala-wide',
    cadence: 'Live News & Festival Specials',
    cadenceMl: 'തത്സമയ വാർത്തകളും ഉത്സവങ്ങളും',
    coverageSummary:
      'Carries extensive live telecasts for Sabarimala Makaravilakku, Mandala season updates, Attukal Pongala, and major Kerala temple processions.',
    url: 'https://www.youtube.com/@tvjanam',
    searchUrl:
      'https://www.youtube.com/results?search_query=Janam+TV+temple+live+Kerala',
  },
  {
    id: 'janam-tv-online',
    channelName: 'Janam TV Online',
    channelNameMl: 'ജനം ടിവി ഓൺലൈൻ',
    category: 'regional-tv',
    categoryLabel: 'Malayalam TV Network',
    categoryLabelMl: 'മലയാളം ടിവി ചാനൽ',
    templeFocus: 'Attukal, Chottanikkara & Padmanabhaswamy',
    templeFocusMl: 'ആറ്റുകാൽ, ചോറ്റാനിക്കര, പത്മനാഭസ്വാമി',
    deitySlug: 'devi',
    relatedSlugs: ['vishnu', 'ayyappa', 'chakkulathukavu'],
    district: 'Kerala-wide',
    cadence: 'Seasonal Festival Streams',
    cadenceMl: 'പ്രധാന ഉത്സവ സംപ്രേഷണം',
    coverageSummary:
      'Digital stream companion carrying Makam Thozhal, Alpassi/Panguni Arattu processions, and special pilgrimage reports.',
    url: 'https://www.youtube.com/@JanamTVOnline1',
    searchUrl:
      'https://www.youtube.com/results?search_query=Janam+TV+Online+live+festival',
  },
  {
    id: 'amrita-tv',
    channelName: 'Amrita Television',
    channelNameMl: 'അമൃത ടിവി',
    category: 'regional-tv',
    categoryLabel: 'Malayalam TV Network',
    categoryLabelMl: 'മലയാളം ടിവി ചാനൽ',
    templeFocus: 'Vadakkunnathan, Thrissur Pooram & Sabarimala',
    templeFocusMl: 'വടക്കുന്നാഥൻ, തൃശ്ശൂർ പൂരം & ശബരിമല',
    deitySlug: 'shiva',
    relatedSlugs: ['ayyappa', 'vishnu', 'devi'],
    district: 'Kerala-wide',
    cadence: 'Special Festival Telecasts',
    cadenceMl: 'ഉത്സവ പ്രത്യേക സംപ്രേഷണം',
    coverageSummary:
      'Regional Malayalam broadcaster featuring Aanayoottu, Thrissur Pooram, Sabarimala season coverage, and devotional programs.',
    url: 'https://www.youtube.com/@AmritaTelevision',
    searchUrl:
      'https://www.youtube.com/results?search_query=Amrita+TV+Kerala+temple+live',
  },
  {
    id: 'news18-kerala',
    channelName: 'News18 Kerala',
    channelNameMl: 'ന്യൂസ്18 കേരള',
    category: 'regional-tv',
    categoryLabel: 'Malayalam News Network',
    categoryLabelMl: 'മലയാളം വാർത്താ ചാനൽ',
    templeFocus: 'Sabarimala, Guruvayur, Padmanabhaswamy & Thrissur Pooram',
    templeFocusMl: 'ശബരിമല, ഗുരുവായൂർ, തൃശ്ശൂർ പൂരം',
    deitySlug: 'ayyappa',
    relatedSlugs: ['vishnu', 'shiva', 'devi', 'chakkulathukavu'],
    district: 'Kerala-wide',
    cadence: '24/7 News · Live Festival Windows',
    cadenceMl: '24/7 വാർത്ത · ഉത്സവ ലൈവ്',
    coverageSummary:
      'Live crowd, weather, and Pamba/Nilakkal updates during Mandala season plus live feeds of major annual festivals like Thrissur Pooram and Arattu.',
    url: 'https://www.youtube.com/@News18Kerala',
    searchUrl:
      'https://www.youtube.com/results?search_query=News18+Kerala+temple+festival+live',
  },
  {
    id: 'asianet-news',
    channelName: 'Asianet News',
    channelNameMl: 'ഏഷ്യാനെറ്റ് ന്യൂസ്',
    category: 'regional-tv',
    categoryLabel: 'Malayalam News Network',
    categoryLabelMl: 'മലയാളം വാർത്താ ചാനൽ',
    templeFocus: 'Sabarimala, Attukal Pongala & Major Utsavams',
    templeFocusMl: 'ശബരിമല, ആറ്റുകാൽ പൊങ്കാല',
    deitySlug: 'ayyappa',
    relatedSlugs: ['devi', 'vishnu', 'shiva'],
    district: 'Kerala-wide',
    cadence: '24/7 News · Live Festival Windows',
    cadenceMl: '24/7 വാർത്ത · ഉത്സവ ലൈവ്',
    coverageSummary:
      'Live Malayalam broadcast coverage of Sabarimala pilgrimage logistics, Makarajyothi darshan, Attukal Pongala, and statewide temple events.',
    url: 'https://www.youtube.com/@asianetnews',
    searchUrl:
      'https://www.youtube.com/results?search_query=Asianet+News+Sabarimala+Attukal+live',
  },
  {
    id: 'kshethra-media',
    channelName: 'Kshethra Media',
    channelNameMl: 'ക്ഷേത്ര മീഡിയ',
    category: 'festival-media',
    categoryLabel: 'Dedicated Temple Media',
    categoryLabelMl: 'ക്ഷേത്ര സംപ്രേഷണ ചാനൽ',
    templeFocus: 'Vadakkunnathan, Ettumanoor & Vaikom Mahadeva',
    templeFocusMl: 'വടക്കുന്നാഥൻ, ഏറ്റുമാനൂർ, വൈക്കം',
    deitySlug: 'shiva',
    relatedSlugs: ['vishnu', 'devi', 'subrahmanya', 'ganapathy'],
    district: 'Central Kerala',
    cadence: 'Utsavam & Ritual Streams',
    cadenceMl: 'ഉത്സവ തത്സമയ സംപ്രേഷണം',
    coverageSummary:
      'Dedicated Kerala temple festival channel streaming Ezharapponnana, Vaikathashtami, Aanayoottu, and major central-Kerala arattu rituals.',
    url: 'https://www.youtube.com/@kshethramedia',
    searchUrl:
      'https://www.youtube.com/results?search_query=Kshethra+Media+live+temple',
  },
  {
    id: 'kannur-vision',
    channelName: 'Kannur Vision',
    channelNameMl: 'കണ്ണൂർ വിഷൻ',
    category: 'festival-media',
    categoryLabel: 'North Malabar Cable/Live',
    categoryLabelMl: 'ഉത്തര മലബാർ ചാനൽ',
    templeFocus: 'Parassinikadavu Muthappan & Kannur Shrines',
    templeFocusMl: 'പറശ്ശിനിക്കടവ് മുത്തപ്പൻ & കണ്ണൂർ',
    deitySlug: 'parashinni-muthappan',
    relatedSlugs: [
      'muthappan',
      'muchilot',
      'madayikavu-bhagavathi',
      'cherukunnu-annapoorneshwari',
      'payyanur-subrahmanya',
    ],
    district: 'Kannur',
    cadence: 'Theyyam & Thiruvappana Live',
    cadenceMl: 'തിരുവപ്പന & തെയ്യം ഉത്സവം',
    coverageSummary:
      'Regional Kannur broadcaster covering Parassinikadavu Puthari Thiruvappana Mahotsavam and major North Malabar temple and kavu festivals.',
    url: 'https://www.youtube.com/@KannurVisionOnlinenews',
    searchUrl:
      'https://www.youtube.com/results?search_query=Kannur+Vision+Parassinikadavu+Muthappan+live',
  },
  {
    id: 'city-channel-irinjalakuda',
    channelName: 'City Channel Irinjalakuda',
    channelNameMl: 'സിറ്റി ചാനൽ ഇരിങ്ങാലക്കുട',
    category: 'festival-media',
    categoryLabel: 'Local Festival Broadcaster',
    categoryLabelMl: 'പ്രാദേശിക ഉത്സവ ചാനൽ',
    templeFocus: 'Sree Koodalmanikyam Temple (Bharatha)',
    templeFocusMl: 'ശ്രീ കൂടൽമാണിക്യം ക്ഷേത്രം',
    deitySlug: 'bharatha-koodalmanikyam',
    district: 'Thrissur',
    cadence: 'Annual Thiruvutsavam Live',
    cadenceMl: 'തിരുവുത്സവ തത്സമയ സംപ്രേഷണം',
    coverageSummary:
      'Local cable network streaming Sree Koodalmanikyam annual Thiruvutsavam, Pallivetta, and Arattu processions.',
    url: 'https://www.youtube.com/@citychannelirinjalakuda',
    searchUrl:
      'https://www.youtube.com/results?search_query=City+Channel+Irinjalakuda+Koodalmanikyam+live',
  },
  {
    id: 'tcn-care',
    channelName: 'TCN Care',
    channelNameMl: 'ടിസിഎൻ കെയർ',
    category: 'festival-media',
    categoryLabel: 'Local Festival Broadcaster',
    categoryLabelMl: 'പ്രാദേശിക ഉത്സവ ചാനൽ',
    templeFocus: 'Koodalmanikyam & Thrissur District Temples',
    templeFocusMl: 'കൂടൽമാണിക്യം & തൃശ്ശൂർ ക്ഷേത്രങ്ങൾ',
    deitySlug: 'bharatha-koodalmanikyam',
    relatedSlugs: ['shiva', 'vishnu'],
    district: 'Thrissur',
    cadence: 'Annual Festival Coverage',
    cadenceMl: 'വാർഷിക ഉത്സവ സംപ്രേഷണം',
    coverageSummary:
      'Regional Thrissur cable live channel covering Koodalmanikyam rituals and surrounding temple festivals.',
    url: 'https://www.youtube.com/@tcncare',
    searchUrl:
      'https://www.youtube.com/results?search_query=TCN+Care+Koodalmanikyam+live',
  },
  {
    id: 'vaikom-live',
    channelName: 'Vaikom Live',
    channelNameMl: 'വൈക്കം ലൈവ്',
    category: 'festival-media',
    categoryLabel: 'Local Festival Broadcaster',
    categoryLabelMl: 'പ്രാദേശിക ഉത്സവ ചാനൽ',
    templeFocus: 'Vaikom Mahadeva Temple',
    templeFocusMl: 'വൈക്കം മഹാദേവ ക്ഷേത്രം',
    deitySlug: 'shiva',
    district: 'Kottayam',
    cadence: 'Vaikathashtami & Processions',
    cadenceMl: 'വൈക്കത്തഷ്ടമി & എഴുന്നള്ളത്ത്',
    coverageSummary:
      'Dedicated local livestream channel covering Vaikathashtami, Kodiyettam, and special temple processions at Vaikom.',
    url: 'https://www.youtube.com/@VaikomLive',
    searchUrl:
      'https://www.youtube.com/results?search_query=Vaikom+Live+Vaikathashtami',
  },
];

export const SEASONAL_BROADCAST_NOTES: ReadonlyArray<SeasonalTempleBroadcastNote> = [
  {
    id: 'padmanabhaswamy-arattu',
    templeName: 'Sree Padmanabhaswamy Temple',
    templeNameMl: 'ശ്രീ പത്മനാഭസ്വാമി ക്ഷേത്രം',
    deitySlug: 'vishnu',
    festivalName: 'Alpassi & Panguni Arattu',
    typicalCoverage: 'No 24/7 sanctum camera due to security protocols; processions telecast by Malayalam news channels.',
    searchQuery: 'Sree Padmanabhaswamy Arattu live',
    searchUrl: 'https://www.youtube.com/results?search_query=Sree+Padmanabhaswamy+Arattu+live',
  },
  {
    id: 'chottanikkara-makam',
    templeName: 'Chottanikkara Bhagavathy Temple',
    templeNameMl: 'ചോറ്റാനിക്കര ഭഗവതി ക്ഷേത്രം',
    deitySlug: 'devi',
    festivalName: 'Makam Thozhal',
    typicalCoverage: 'No permanent sanctum stream; annual Makam Thozhal covered by regional news networks.',
    searchQuery: 'Chottanikkara Makam Thozhal live',
    searchUrl: 'https://www.youtube.com/results?search_query=Chottanikkara+Makam+Thozhal+live',
  },
  {
    id: 'kodungallur-bharani',
    templeName: 'Kodungallur Kurumba Bhagavathy',
    templeNameMl: 'കൊടുങ്ങല്ലൂർ കുറുംബ ഭഗവതി',
    deitySlug: 'devi',
    festivalName: 'Meena Bharani & Thalappoli',
    typicalCoverage: 'No official 24/7 YouTube handle; seasonal broadcasts available on regional Malayalam channels.',
    searchQuery: 'Kodungallur Bharani live',
    searchUrl: 'https://www.youtube.com/results?search_query=Kodungallur+Bharani+live',
  },
  {
    id: 'mannarasala-ayilyam',
    templeName: 'Mannarasala Nagaraja Temple',
    templeNameMl: 'മണ്ണാറശ്ശാല നാഗരാജ ക്ഷേത്രം',
    deitySlug: 'nagaraja',
    festivalName: 'Ayilya Mahotsavam',
    typicalCoverage: 'No permanent livestream; regional channels cover Ayilyam procession during Thulam season.',
    searchQuery: 'Mannarasala Ayilya Maholsavam live',
    searchUrl: 'https://www.youtube.com/results?search_query=Mannarasala+Ayilya+Maholsavam+live',
  },
  {
    id: 'kottiyoor-vaisakha',
    templeName: 'Kottiyoor Perumal Temple',
    templeNameMl: 'കൊട്ടിയൂർ പെരുമാൾ ക്ഷേത്രം',
    deitySlug: 'shiva',
    festivalName: 'Vaisakha Mahotsavam',
    typicalCoverage: 'Seasonal shrine open ~28 days a year; Malabar media covers key ceremonies such as Neyyattam and Ilaneerattam.',
    searchQuery: 'Kottiyoor Vaisakha Mahotsavam live',
    searchUrl: 'https://www.youtube.com/results?search_query=Kottiyoor+Vaisakha+Mahotsavam+live',
  },
  {
    id: 'madayikavu-payyanur',
    templeName: 'Madayikavu & North Malabar Kavus',
    templeNameMl: 'മാടായിക്കാവ് & ഉത്തര മലബാർ കാവുകൾ',
    deitySlug: 'madayikavu-bhagavathi',
    festivalName: 'Perumkaliyattam & Kaliyattam',
    typicalCoverage: 'No official standalone YouTube handles; covered by Kannur cable broadcasters and local festival streams.',
    searchQuery: 'Madayikavu Muchilot Perumkaliyattam live',
    searchUrl: 'https://www.youtube.com/results?search_query=Madayikavu+Muchilot+Perumkaliyattam+live',
  },
];

export function getLiveChannelsForDeity(slug: AnyDeityRouteSlug): TempleLiveChannel[] {
  return TEMPLE_LIVE_CHANNELS.filter(
    (ch) => ch.deitySlug === slug || ch.relatedSlugs?.includes(slug),
  );
}

export function getSeasonalNotesForDeity(
  slug: AnyDeityRouteSlug,
): SeasonalTempleBroadcastNote[] {
  return SEASONAL_BROADCAST_NOTES.filter((note) => note.deitySlug === slug);
}
