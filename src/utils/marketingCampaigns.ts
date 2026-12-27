import type { CampaignLanguage } from '../data/socialConnectData';

export type MarketingTemplateId =
  | 'global-launch'
  | 'whatsapp-forward'
  | 'reels-caption'
  | 'temple-committee'
  | 'live-festival';

export interface MarketingTemplate {
  id: MarketingTemplateId;
  labelEn: string;
  labelMl: string;
  bestFor: string;
  headline: Record<CampaignLanguage, string>;
  body: Record<CampaignLanguage, string>;
  hashtags: ReadonlyArray<string>;
}

export const MARKETING_TEMPLATES: ReadonlyArray<MarketingTemplate> = [
  {
    id: 'global-launch',
    labelEn: 'Website Launch Invite',
    labelMl: 'വെബ്സൈറ്റ് പരിചയപ്പെടുത്തൽ',
    bestFor: 'Facebook · LinkedIn · X · Telegram',
    headline: {
      English: 'Discover {TARGET} on Gods world of Kerala',
      Malayalam: 'കേരളത്തിലെ പുണ്യക്ഷേത്രങ്ങൾ ഒരിടത്ത് — {TARGET}',
    },
    body: {
      English:
        'Explore 52 dedicated Kerala temple & deity portals with Google Maps routes, daily Malayalam Panchangam, Rashi & Nakshatra horoscopes, verified Devaswom contacts, live telecast channels, and 12-script audio recitations.',
      Malayalam:
        '52 കേരള ക്ഷേത്രങ്ങളുടെയും ദേവതകളുടെയും വിവരങ്ങൾ, ഗൂഗിൾ മാപ്പ് വഴികൾ, നിത്യ പഞ്ചാംഗം, രാശിഫലം, ഔദ്യോഗിക ദേവസ്വം ഫോൺ നമ്പറുകൾ, തത്സമയ സംപ്രേഷണ ചാനലുകൾ എന്നിവ സൗജന്യമായി ഉപയോഗിക്കാം.',
    },
    hashtags: ['#GodsWorldOfKerala', '#KeralaTemples', '#MalayalamPanchangam', '#SacredKerala'],
  },
  {
    id: 'whatsapp-forward',
    labelEn: 'WhatsApp Family Forward',
    labelMl: 'വാട്സ്ആപ്പ് കുടുംബ സന്ദേശം',
    bestFor: 'WhatsApp Groups & Broadcasts',
    headline: {
      English: 'Useful Free App for Every Kerala Family & Pilgrim: {TARGET}',
      Malayalam: 'എല്ലാ കുടുംബങ്ങൾക്കും തീർത്ഥാടകർക്കും ഉപകാരപ്രദമായ സൗജന്യ ആപ്പ്: {TARGET}',
    },
    body: {
      English:
        'Namaskaram! Save this free devotional guide on your phone. It includes temple routes, emergency helplines (112/108), daily Panchangam, dress codes, festival countdowns, and official live telecast links — no sign-up required.',
      Malayalam:
        'നമസ്കാരം! ഈ സൗജന്യ ഭക്തി-തീർത്ഥാടന സഹായി ഫോണിൽ സേവ് ചെയ്തു വയ്ക്കൂ. ക്ഷേത്ര വഴികൾ, അടിയന്തര സഹായ നമ്പറുകൾ (112/108), നിത്യ പഞ്ചാംഗം, വസ്ത്രനിയമങ്ങൾ, ഉത്സവ വിവരങ്ങൾ എന്നിവയെല്ലാം ഒറ്റ ക്ലിക്കിൽ ലഭ്യമാണ്.',
    },
    hashtags: ['#KeralaPilgrimage', '#SaranamAyyappa', '#MuchilotBhagavathi', '#TempleGuide'],
  },
  {
    id: 'reels-caption',
    labelEn: 'Instagram / Reels / Shorts',
    labelMl: 'ഇൻസ്റ്റാഗ്രാം / റീൽസ് / ഷോർട്ട്സ്',
    bestFor: 'Instagram · YouTube Shorts · Threads',
    headline: {
      English: '52 Sacred Kerala Traditions in One Calm Digital Home — {TARGET}',
      Malayalam: 'കേരളത്തിലെ 52 പുണ്യപാരമ്പര്യങ്ങൾ ഒരൊറ്റ ഡിജിറ്റൽ സങ്കേതത്തിൽ — {TARGET}',
    },
    body: {
      English:
        'From Sabarimala & Guruvayur to North Malabar Theyyam kavus, plan your darshan, listen to hymns in 12 Indian scripts, and share official temple contacts with friends. Tap the link in bio to explore!',
      Malayalam:
        'ശബരിമലയും ഗുരുവായൂരും മുതൽ ഉത്തര മലബാറിലെ തെയ്യം കാവുകൾ വരെ. ദർശനം പ്ലാൻ ചെയ്യാനും സ്തോത്രങ്ങൾ കേൾക്കാനും ഔദ്യോഗിക നമ്പറുകൾ പങ്കുവെക്കാനും ബയോയിലെ ലിങ്ക് തുറക്കൂ!',
    },
    hashtags: ['#KeralaTemples', '#Theyyam', '#Sabarimala', '#Guruvayur', '#VisitKerala'],
  },
  {
    id: 'temple-committee',
    labelEn: 'Temple Committee Notice',
    labelMl: 'ക്ഷേത്ര സമിതി അറിയിപ്പ്',
    bestFor: 'Notice Boards · QR Flyers · Email',
    headline: {
      English: 'Official Pilgrim & Heritage Directory featuring {TARGET}',
      Malayalam: 'ഭക്തർക്കായുള്ള ഔദ്യോഗിക തീർത്ഥാടന വഴികാട്ടി — {TARGET}',
    },
    body: {
      English:
        'Share this QR code on your temple notice board or festival leaflet so visiting devotees instantly get verified routes, emergency medical numbers, dress etiquette, and nearby shrine connections.',
      Malayalam:
        'ക്ഷേത്ര നോട്ടീസ് ബോർഡിലോ ഉത്സവ നോട്ടീസിലോ ഈ QR കോഡ് ചേർക്കൂ. വന്നെത്തുന്ന ഭക്തർക്ക് വഴികൾ, വൈദ്യസഹായ നമ്പറുകൾ, വസ്ത്രനിയമങ്ങൾ എന്നിവ ഉടൻ ലഭിക്കും.',
    },
    hashtags: ['#Devaswom', '#KavuCommittee', '#Annadanam', '#KeralaHeritage'],
  },
  {
    id: 'live-festival',
    labelEn: 'Live Telecast & Festival Alert',
    labelMl: 'തത്സമയ സംപ്രേഷണ അറിയിപ്പ്',
    bestFor: 'Telegram · X · Reddit · Bluesky',
    headline: {
      English: 'Watch Official Festival Broadcasts & Countdowns — {TARGET}',
      Malayalam: 'ഉത്സവ കൗണ്ട്ഡൗണും തത്സമയ സംപ്രേഷണ ചാനലുകളും — {TARGET}',
    },
    body: {
      English:
        'Find verified Devaswom YouTube channels, regional Malayalam TV festival telecasts, live weather & Muhurtham windows, and festival countdowns for devotees in Kerala and abroad.',
      Malayalam:
        'കേരളത്തിലും വിദേശത്തുമുള്ള ഭക്തർക്കായി ഔദ്യോഗിക ദേവസ്വം ചാനലുകളും ഉത്സവ തത്സമയ സംപ്രേഷണ ലിങ്കുകളും മുഹൂർത്ത സമയവും ഇവിടെ ഒരുക്കിയിരിക്കുന്നു.',
    },
    hashtags: ['#KeralaFestivals', '#LiveDarshan', '#MalayalamLive', '#TheyyamSeason'],
  },
];

export const MARKETING_HASHTAG_PACKS: ReadonlyArray<{
  id: string;
  label: string;
  tags: ReadonlyArray<string>;
}> = [
  {
    id: 'kerala-core',
    label: 'All Kerala',
    tags: ['#GodsWorldOfKerala', '#KeralaTemples', '#SacredKerala', '#KeralaHeritage', '#VisitKerala'],
  },
  {
    id: 'sabarimala',
    label: 'Sabarimala',
    tags: ['#SwamiyeSaranamAyyappa', '#Sabarimala', '#MandalaKalam', '#Makaravilakku', '#Pamba'],
  },
  {
    id: 'theyyam-malabar',
    label: 'Malabar & Theyyam',
    tags: ['#MuchilotBhagavathi', '#Theyyam', '#Kannur', '#Kasaragod', '#NorthMalabar', '#Kaliyattam'],
  },
  {
    id: 'astrology-daily',
    label: 'Panchangam & Daily',
    tags: ['#MalayalamPanchangam', '#RashiPhalam', '#Nakshatram', '#Porutham', '#KeralaAstrology'],
  },
];

export function buildCampaignUrl(
  baseOrigin: string,
  opts: {
    utmSource: string;
    utmMedium?: string;
    utmCampaign?: string;
    hash?: string;
  },
): string {
  const cleanBase =
    baseOrigin && /^https?:\/\//i.test(baseOrigin.trim())
      ? baseOrigin.trim().replace(/\/+$/, '')
      : 'https://ais-pre-iclesxcl2qcsw3ohnuh3yr-236296110024.asia-northeast1.run.app';

  try {
    const url = new URL(`${cleanBase}/`);
    if (opts.utmSource.trim()) {
      url.searchParams.set('utm_source', opts.utmSource.trim().toLowerCase().replace(/[^a-z0-9_-]/g, ''));
    }
    url.searchParams.set('utm_medium', opts.utmMedium ?? 'social');
    url.searchParams.set('utm_campaign', opts.utmCampaign ?? 'gods_world_of_kerala');
    if (opts.hash && opts.hash.trim()) {
      const normalized = opts.hash.trim().startsWith('#') ? opts.hash.trim() : `#${opts.hash.trim()}`;
      url.hash = normalized;
    }
    return url.toString();
  } catch {
    return cleanBase;
  }
}

export function composeMarketingPost(opts: {
  template: MarketingTemplate;
  language: CampaignLanguage;
  targetName: string;
  shareUrl: string;
  customTags?: ReadonlyArray<string>;
}): string {
  const target = opts.targetName.trim() || 'Gods world of Kerala';
  const headline = opts.template.headline[opts.language].replace('{TARGET}', target);
  const body = opts.template.body[opts.language];
  const tags = (opts.customTags && opts.customTags.length > 0 ? opts.customTags : opts.template.hashtags)
    .map((t) => t.trim())
    .filter((t) => t.startsWith('#') && t.length > 1)
    .slice(0, 8);

  return [
    headline,
    '',
    body,
    '',
    opts.language === 'Malayalam' ? `ഇവിടെ തുറക്കൂ: ${opts.shareUrl}` : `Explore free: ${opts.shareUrl}`,
    tags.length > 0 ? `\n${tags.join(' ')}` : '',
  ]
    .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
    .join('\n')
    .trim();
}
