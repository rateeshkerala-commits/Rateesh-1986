export type SocialPlatformId =
  | 'whatsapp'
  | 'facebook'
  | 'x'
  | 'threads'
  | 'bluesky'
  | 'telegram'
  | 'linkedin'
  | 'reddit'
  | 'pinterest'
  | 'tumblr'
  | 'mastodon'
  | 'flipboard'
  | 'email'
  | 'sms';

export interface SocialPlatformMeta {
  id: SocialPlatformId;
  name: string;
  tagline: string;
  accentClass: string;
}

export const DIRECT_SHARE_PLATFORMS: ReadonlyArray<SocialPlatformMeta> = [
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    tagline: 'Groups & family chats',
    accentClass: 'hover:border-[#15803D] hover:text-[#15803D]',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    tagline: 'Community pages & feeds',
    accentClass: 'hover:border-[#1D4ED8] hover:text-[#1D4ED8]',
  },
  {
    id: 'x',
    name: 'X (Twitter)',
    tagline: 'Public announcements',
    accentClass: 'hover:border-[#1C1917] hover:text-[#1C1917]',
  },
  {
    id: 'threads',
    name: 'Threads',
    tagline: 'Meta open conversations',
    accentClass: 'hover:border-[#1C1917] hover:text-[#1C1917]',
  },
  {
    id: 'bluesky',
    name: 'Bluesky',
    tagline: 'Open social timeline',
    accentClass: 'hover:border-[#0284C7] hover:text-[#0284C7]',
  },
  {
    id: 'telegram',
    name: 'Telegram',
    tagline: 'Broadcast channels',
    accentClass: 'hover:border-[#0369A1] hover:text-[#0369A1]',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    tagline: 'Diaspora & cultural networks',
    accentClass: 'hover:border-[#0A66C2] hover:text-[#0A66C2]',
  },
  {
    id: 'reddit',
    name: 'Reddit',
    tagline: 'Regional & Kerala forums',
    accentClass: 'hover:border-[#C2410C] hover:text-[#C2410C]',
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    tagline: 'Heritage & art boards',
    accentClass: 'hover:border-[#9B1C1C] hover:text-[#9B1C1C]',
  },
  {
    id: 'tumblr',
    name: 'Tumblr',
    tagline: 'Cultural essays & archives',
    accentClass: 'hover:border-[#1E3A8A] hover:text-[#1E3A8A]',
  },
  {
    id: 'mastodon',
    name: 'Mastodon',
    tagline: 'Federated open communities',
    accentClass: 'hover:border-[#5B21B6] hover:text-[#5B21B6]',
  },
  {
    id: 'flipboard',
    name: 'Flipboard',
    tagline: 'Curated community magazines',
    accentClass: 'hover:border-[#B91C1C] hover:text-[#B91C1C]',
  },
  {
    id: 'email',
    name: 'Email',
    tagline: 'Committee newsletters',
    accentClass: 'hover:border-[#92400E] hover:text-[#92400E]',
  },
  {
    id: 'sms',
    name: 'SMS',
    tagline: 'Direct mobile invites',
    accentClass: 'hover:border-[#44403C] hover:text-[#1C1917]',
  },
];

export type DiscoveryNetworkId =
  | 'youtube'
  | 'instagram'
  | 'facebook'
  | 'x'
  | 'threads'
  | 'bluesky'
  | 'reddit'
  | 'pinterest';

export interface OpenSocialDiscoveryFeed {
  id: DiscoveryNetworkId;
  name: string;
  description: string;
}

export const OPEN_SOCIAL_DISCOVERY_FEEDS: ReadonlyArray<OpenSocialDiscoveryFeed> = [
  {
    id: 'youtube',
    name: 'YouTube Live & Videos',
    description: 'Watch Kaliyattam, Thottam Pattu, and Perumkaliyattam uploads',
  },
  {
    id: 'instagram',
    name: 'Instagram Hashtag Feed',
    description: 'Browse reels, photos, and Kavu festival invitations',
  },
  {
    id: 'facebook',
    name: 'Facebook Public Posts',
    description: 'Find Kavu committees, local pages, and live streams',
  },
  {
    id: 'x',
    name: 'X (Twitter) Live Search',
    description: 'Follow real-time festival updates and heritage threads',
  },
  {
    id: 'threads',
    name: 'Threads Public Topic',
    description: 'Join open devotee conversations and festival photos',
  },
  {
    id: 'bluesky',
    name: 'Bluesky Open Feed',
    description: 'Discover cultural posts across the open social web',
  },
  {
    id: 'reddit',
    name: 'Reddit Discussions',
    description: 'Explore Kerala history, travel, and Theyyam threads',
  },
  {
    id: 'pinterest',
    name: 'Pinterest Visual Archive',
    description: 'Explore Thirumudi art, Kavu lamps, and heritage photography',
  },
];

export interface CopyFirstChannel {
  id: string;
  name: string;
  guidance: string;
}

export const COPY_FIRST_CHANNELS: ReadonlyArray<CopyFirstChannel> = [
  {
    id: 'instagram',
    name: 'Instagram Feed / Reels / Story',
    guidance: 'Download the 1080×1080 share card PNG and paste the copied caption with hashtags.',
  },
  {
    id: 'youtube',
    name: 'YouTube Community & Video Descriptions',
    guidance: 'Paste the copied message and link under Kaliyattam or Thottam Pattu uploads.',
  },
  {
    id: 'whatsapp-status',
    name: 'WhatsApp Status & Broadcast',
    guidance: 'Post the square card image to Status with the event link and Kavu locality.',
  },
  {
    id: 'threads',
    name: 'Threads & Shareable Newsletters',
    guidance: 'Copy the formatted announcement and attach the landscape or square card.',
  },
];

export type CampaignLanguage = 'English' | 'Malayalam';

export interface CampaignTemplate {
  id: string;
  label: string;
  category: string;
  headline: Record<CampaignLanguage, string>;
  body: Record<CampaignLanguage, string>;
  defaultKavu: string;
  defaultLocation: string;
  defaultDates: string;
  defaultHashtags: ReadonlyArray<string>;
}

export const OUTREACH_CAMPAIGN_TEMPLATES: ReadonlyArray<CampaignTemplate> = [
  {
    id: 'sangam-launch',
    label: 'Platform Welcome',
    category: 'Community Launch',
    headline: {
      English: 'Join Muchilot Sangam — One Common Home for Devotees Worldwide',
      Malayalam: 'മുച്ചിലോട്ട് സംഗമത്തിൽ പങ്കുചേരൂ — ലോകമെമ്പാടുമുള്ള ഭക്തർക്കായുള്ള ഒരു പൊതുവേദി',
    },
    body: {
      English:
        'Explore the Muchilot Bhagavathi Amma guide, 58+ documented North Malabar Kavus with published contacts, scholarly references, Thottam Pattu audio across 12 scripts, and our respectful community forum.',
      Malayalam:
        'മുച്ചിലോട്ട് ഭഗവതി അമ്മയുടെ പൂർണ്ണ വിവരങ്ങൾ, വടക്കൻ മലബാറിലെ 58-ലധികം കാവുകളുടെ വിവരങ്ങളും ബന്ധപ്പെടാനുള്ള നമ്പറുകളും, പഠനഗ്രന്ഥങ്ങൾ, തോറ്റംപാട്ടുകൾ, ഭക്തരുടെ പൊതുവേദി എന്നിവ ഒരേ ഇടത്ത്.',
    },
    defaultKavu: 'All Muchilot Kavus & Diaspora Circles',
    defaultLocation: 'Kannur · Kasaragod · Kozhikode · Worldwide',
    defaultDates: 'Open Year-Round',
    defaultHashtags: ['#MuchilotBhagavathi', '#AmmeBhagavathiSaranam', '#MuchilotSangam', '#Theyyam'],
  },
  {
    id: 'kaliyattam-invite',
    label: 'Kaliyattam / Perumkaliyattam',
    category: 'Festival Invite',
    headline: {
      English: 'Sacred Invitation: Annual Kaliyattam & Perumkaliyattam',
      Malayalam: 'ഭക്തിനിർഭരമായ ക്ഷണം: വാർഷിക കളിയാട്ടവും പെരുങ്കളിയാട്ടവും',
    },
    body: {
      English:
        'Amme Bhagavathi Saranam! Devotees and families are warmly invited to participate in Thottam Pattu, Deeparadhana, Theyyam darshan, and community Annadanam. Please confirm final timings directly with the local Kavu committee.',
      Malayalam:
        'അമ്മേ ഭഗവതി ശരണം! തോറ്റംപാട്ട്, ദീപാരാധന, തെയ്യം ദർശനം, അന്നദാനം എന്നിവയിൽ പങ്കുകൊള്ളാൻ എല്ലാ ഭക്തരെയും കുടുംബങ്ങളെയും ഹൃദയപൂർവ്വം ക്ഷണിക്കുന്നു. കൃത്യമായ സമയക്രമം അതത് കാവ് കമ്മിറ്റിയുമായി ഉറപ്പുവരുത്തുക.',
    },
    defaultKavu: 'Karivellur Sree Muchilottu Bhagavathi Kshethram',
    defaultLocation: 'Karivellur, Kannur District',
    defaultDates: 'Add confirmed festival dates',
    defaultHashtags: ['#Perumkaliyattam', '#Kaliyattam', '#MuchilotBhagavathi', '#NorthMalabar'],
  },
  {
    id: 'annadanam-seva',
    label: 'Annadanam & Seva Call',
    category: 'Community Seva',
    headline: {
      English: 'Join Hands for Kavu Annadanam & Sacred Grove Care',
      Malayalam: 'കാവ് അന്നദാനത്തിനും കാവുകളുടെ സംരക്ഷണത്തിനും കൈകോർക്കാം',
    },
    body: {
      English:
        'Support local Kavu Annadanam kitchens, clean-up drives, and traditional Theyyam performer families across Kolathunadu. Connect through our shared community directory and forum to volunteer.',
      Malayalam:
        'കൊലത്തുനാട്ടിലെ കാവുകളിലെ അന്നദാനം, ശുചീകരണ പ്രവർത്തനങ്ങൾ, പാരമ്പര്യ തെയ്യം കലാകാര കുടുംബങ്ങൾക്കുള്ള പിന്തുണ എന്നിവയ്ക്കായി നമ്മുടെ പൊതുവേദിയിലൂടെ ഒന്നിച്ചു ചേരാം.',
    },
    defaultKavu: 'Local Muchilot Kavu Committees',
    defaultLocation: 'North Malabar & Diaspora Chapters',
    defaultDates: 'Upcoming Seva Window',
    defaultHashtags: ['#Annadanam', '#KavuSeva', '#SacredGroves', '#MuchilotSangam'],
  },
  {
    id: 'kavu-heritage',
    label: 'Sacred Grove Awareness',
    category: 'Heritage & Ecology',
    headline: {
      English: 'Preserving North Malabar’s Sacred Groves (Kavus) & Oral Heritage',
      Malayalam: 'വടക്കൻ മലബാറിലെ കാവുകളും തെയ്യം പൈതൃകവും സംരക്ഷിക്കാം',
    },
    body: {
      English:
        'Kavus are living sanctuaries of biodiversity, justice, and ancestral memory. Read our documented bibliography, glossary of Theyyam terms, and Kavu etiquette guide—and share it with the next generation.',
      Malayalam:
        'ജൈവവൈവിധ്യത്തിന്റെയും സാംസ്കാരിക പൈതൃകത്തിന്റെയും ജീവിക്കുന്ന സ്മാരകങ്ങളാണ് നമ്മുടെ കാവുകൾ. പുസ്തകസൂചിയും തെയ്യം പദാവലിയും പുതുതലമുറയ്ക്ക് പങ്കുവയ്ക്കൂ.',
    },
    defaultKavu: '108+ Traditional Muchilot Kavus',
    defaultLocation: 'Kasaragod · Kannur · Vadakara',
    defaultDates: 'Heritage Campaign',
    defaultHashtags: ['#SacredGroves', '#Kolathunadu', '#MalabarHeritage', '#TheyyamArt'],
  },
  {
    id: 'deeparadhana-reminder',
    label: 'Tuesday / Friday Prayer',
    category: 'Weekly Devotion',
    headline: {
      English: 'Evening Deeparadhana & Devi Nama Japa Together',
      Malayalam: 'സന്ധ്യാ ദീപാരാധനയും ദേവീ നാമജപവും ഒന്നിച്ചു',
    },
    body: {
      English:
        'Light the brass nilavilakku at home this Tuesday or Friday evening and join families worldwide in quiet Devi Nama Japa and Thottam listening inside the Muchilot Sangam Live Pooja room.',
      Malayalam:
        'ഈ ചൊവ്വ / വെള്ളി സന്ധ്യയിൽ വീട്ടിൽ നിലവിളക്ക് തെളിയിക്കൂ. ലോകമെമ്പാടുമുള്ള ഭക്തർക്കൊപ്പം മുച്ചിലോട്ട് സംഗമം ലൈവ് പൂജ മുറിയിൽ ദേവീ നാമജപത്തിൽ പങ്കുചേരാം.',
    },
    defaultKavu: 'Global Home Shrines & Live Pooja Room',
    defaultLocation: 'Online Together',
    defaultDates: 'Tuesdays & Fridays · 6:30 PM IST',
    defaultHashtags: ['#Deeparadhana', '#AmmeBhagavathiSaranam', '#DeviNamaJapa', '#MuchilotAmma'],
  },
];

export const ALL_CAMPAIGN_HASHTAGS: ReadonlyArray<string> = [
  '#MuchilotBhagavathi',
  '#AmmeBhagavathiSaranam',
  '#MuchilotSangam',
  '#Theyyam',
  '#Perumkaliyattam',
  '#Kaliyattam',
  '#NorthMalabar',
  '#Kannur',
  '#Kasaragod',
  '#SacredGroves',
  '#KavuSeva',
  '#Annadanam',
  '#MalabarHeritage',
  '#Deeparadhana',
];

export interface VerifiedCommunityPortal {
  id: string;
  name: string;
  description: string;
  url: string;
  domainLabel: string;
}

export const VERIFIED_COMMUNITY_PORTALS: ReadonlyArray<VerifiedCommunityPortal> = [
  {
    id: 'portal-foundation',
    name: 'Sree Muchilottu Bhagavathi Foundation',
    description: 'Central official portal coordinating 100+ Muchilot Kavus and festival notices.',
    url: 'https://sreemuchilotbhagavathi.org',
    domainLabel: 'sreemuchilotbhagavathi.org',
  },
  {
    id: 'portal-karippodi',
    name: 'Karippodi Sree Thirur Muchilot Temple',
    description: 'Official temple portal for Karippodi Thirur Muchilot, Bekal / Kasaragod.',
    url: 'https://www.karipodymuchilot.com',
    domainLabel: 'karipodymuchilot.com',
  },
  {
    id: 'portal-perne',
    name: 'Shree Perne Muchilot Bhagavathi Kshetra',
    description: 'Official site for Perne Muchilot Kshetra, Kumbla / Kasaragod.',
    url: 'https://pernekshetra.com',
    domainLabel: 'pernekshetra.com',
  },
  {
    id: 'portal-tourism',
    name: 'Kerala Tourism Festival Directory',
    description: 'Government of Kerala official calendar for North Malabar Theyyam festivals.',
    url: 'https://www.keralatourism.org',
    domainLabel: 'keralatourism.org',
  },
];
