import type { ForumLanguage } from '../lib/firebase';

export interface LanguageMetadata {
  code: ForumLanguage;
  nativeLabel: string;
  bcp47: string;
  invocation: string;
  scriptLabel: string;
}

export const LANGUAGE_METADATA: Record<ForumLanguage, LanguageMetadata> = {
  English: {
    code: 'English',
    nativeLabel: 'English (IAST + Sanskrit)',
    bcp47: 'en-IN',
    invocation: 'Amme Bhagavathi Saranam',
    scriptLabel: 'Roman IAST / Sanskrit',
  },
  Malayalam: {
    code: 'Malayalam',
    nativeLabel: 'മലയാളം',
    bcp47: 'ml-IN',
    invocation: 'അമ്മേ ഭഗവതി ശരണം',
    scriptLabel: 'Malayalam Script (മലയാളം)',
  },
  Tamil: {
    code: 'Tamil',
    nativeLabel: 'தமிழ்',
    bcp47: 'ta-IN',
    invocation: 'அம்மே பகவதி சரணம்',
    scriptLabel: 'Tamil Script (தமிழ்)',
  },
  Telugu: {
    code: 'Telugu',
    nativeLabel: 'తెలుగు',
    bcp47: 'te-IN',
    invocation: 'అమ్మే భగవతి శరణం',
    scriptLabel: 'Telugu Script (తెలుగు)',
  },
  Kannada: {
    code: 'Kannada',
    nativeLabel: 'ಕನ್ನಡ',
    bcp47: 'kn-IN',
    invocation: 'ಅಮ್ಮೇ ಭಗವತಿ ಶರಣಂ',
    scriptLabel: 'Kannada Script (ಕನ್ನಡ)',
  },
  Hindi: {
    code: 'Hindi',
    nativeLabel: 'हिन्दी',
    bcp47: 'hi-IN',
    invocation: 'अम्मे भगवति शरणम्',
    scriptLabel: 'Devanagari (देवनागरी)',
  },
  Marathi: {
    code: 'Marathi',
    nativeLabel: 'मराठी',
    bcp47: 'mr-IN',
    invocation: 'अम्मे भगवति शरणम्',
    scriptLabel: 'Devanagari (मराठी)',
  },
  Bengali: {
    code: 'Bengali',
    nativeLabel: 'বাংলা',
    bcp47: 'bn-IN',
    invocation: 'অম্মে ভগবতী শরণম্',
    scriptLabel: 'Bengali Script (বাংলা)',
  },
  Odia: {
    code: 'Odia',
    nativeLabel: 'ଓଡ଼ିଆ',
    bcp47: 'or-IN',
    invocation: 'ଅମ୍ମେ ଭଗବତୀ ଶରଣମ୍',
    scriptLabel: 'Odia Script (ଓଡ଼ିଆ)',
  },
  Gujarati: {
    code: 'Gujarati',
    nativeLabel: 'ગુજરાતી',
    bcp47: 'gu-IN',
    invocation: 'અમ્મે ભગવતિ શરણમ્',
    scriptLabel: 'Gujarati Script (ગુજરાતી)',
  },
  Punjabi: {
    code: 'Punjabi',
    nativeLabel: 'ਪੰਜਾਬੀ',
    bcp47: 'pa-IN',
    invocation: 'ਅੰਮੇ ਭਗਵਤੀ ਸ਼ਰਣਮ੍',
    scriptLabel: 'Gurmukhi Script (ਪੰਜਾਬੀ)',
  },
  Assamese: {
    code: 'Assamese',
    nativeLabel: 'অসমীয়া',
    bcp47: 'as-IN',
    invocation: 'অম্মে ভগৱতী শৰণম্',
    scriptLabel: 'Assamese Script (অসমীয়া)',
  },
};

export interface LocalizedUiStrings {
  navSangam: string;
  navGuide: string;
  navShrines: string;
  navLive: string;
  navForum: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaGuide: string;
  heroCtaLive: string;
  heroCtaCharter: string;
  cardGuideTitle: string;
  cardShrinesTitle: string;
  cardDirectoryTitle: string;
  cardForumTitle: string;
  liveBannerCta: string;
  recitationHeading: string;
  openFullPlayer: string;
  malaTitle: string;
  chantSaranam: string;
}

const DEFAULT_EN_STRINGS: LocalizedUiStrings = {
  navSangam: 'Sangam',
  navGuide: 'Complete Guide',
  navShrines: 'Kavus & Theyyam',
  navLive: 'Thottam & Pooja',
  navForum: 'Forum',
  heroTitle: 'Muchilot Bhagavathi Amma: Uniting Every Devotee, Kavu, and Family',
  heroSubtitle:
    'Muchilot Sangam brings devotees of the revered Mother Goddess of North Malabar together across languages, ancestral Kavus, and diaspora homes—grounded in the living heritage of Theyyam, Thottam Pattu, and boundless Annadanam.',
  heroCtaGuide: 'Read Complete Guide',
  heroCtaLive: 'Join Live Deeparadhana',
  heroCtaCharter: 'Sign the Unity Charter',
  cardGuideTitle: 'Who is Amma?',
  cardShrinesTitle: 'Theyyam & Calendar',
  cardDirectoryTitle: 'Kavu Directory',
  cardForumTitle: 'Ask a Karnavar',
  liveBannerCta: 'Enter Live Kavu Room',
  recitationHeading: 'Sacred Thottam & Devi Chants',
  openFullPlayer: 'Open Full Stanza View',
  malaTitle: '108 Devi Nama Japa',
  chantSaranam: 'Chant Amme Saranam',
};

const LOCALIZED_STRINGS: Partial<Record<ForumLanguage, Partial<LocalizedUiStrings>>> = {
  Malayalam: {
    navSangam: 'സംഗമം',
    navGuide: 'സമ്പൂർണ്ണ മാർഗ്ഗരേഖ',
    navShrines: 'കാവുകളും തെയ്യവും',
    navLive: 'തോറ്റവും പൂജയും',
    navForum: 'ഭക്തജന സഭ',
    heroTitle: 'മുച്ചിലോട്ട് ഭഗവതി അമ്മ: എല്ലാ ഭക്തരെയും കാവുകളെയും കുടുംബങ്ങളെയും ഒന്നിപ്പിക്കുന്നു',
    heroSubtitle:
      'വടക്കൻ മലബാറിലെ ആരാധ്യദേവിയായ മുച്ചിലോട്ട് ഭഗവതി അമ്മയുടെ ഭക്തരെ ഭാഷകൾക്കും പൂർവ്വിക കാവുകൾക്കും ലോകമെമ്പാടുമുള്ള കുടുംബങ്ങൾക്കും അതീതമായി തെയ്യം, തോറ്റംപാട്ട്, അന്നദാനം എന്നിവയിലൂടെ ഒന്നിപ്പിക്കുന്ന സംഗമം.',
    heroCtaGuide: 'സമ്പൂർണ്ണ മാർഗ്ഗരേഖ വായിക്കുക',
    heroCtaLive: 'തത്സമയ ദീപാരാധനയിൽ ചേരുക',
    heroCtaCharter: 'ഐക്യ പ്രതിജ്ഞയിൽ ഒപ്പിടുക',
    cardGuideTitle: 'ആരാണ് അമ്മ?',
    cardShrinesTitle: 'തെയ്യവും കലണ്ടറും',
    cardDirectoryTitle: 'കാവ് ഡയറക്ടറി',
    cardForumTitle: 'കാരണവരോട് ചോദിക്കാം',
    liveBannerCta: 'തത്സമയ കാവു സന്നിധിയിൽ പ്രവേശിക്കുക',
    recitationHeading: 'പാവന തോറ്റവും ദേവീ സ്തോത്രങ്ങളും',
    openFullPlayer: 'മുഴുവൻ ശ്ലോകങ്ങളും കാണുക',
    malaTitle: '108 ദേവീ നാമ ജപമാല',
    chantSaranam: 'അമ്മേ ശരണം വിളിക്കുക',
  },
  Tamil: {
    navSangam: 'சங்கமம்',
    navGuide: 'முழு வழிகாட்டி',
    navShrines: 'காவுகள் & தெய்யம்',
    navLive: 'தோற்றம் & பூஜை',
    navForum: 'பக்தர் மன்றம்',
    heroTitle: 'முச்சிலோட்டு பகவதி அம்மா: அனைத்து பக்தர்கள், காவுகள் மற்றும் குடும்பங்களை இணைக்கும் சங்கமம்',
    heroSubtitle:
      'வட மலபாரின் புனித தாய்த் தெய்வமான முச்சிலோட்டு பகவதி அம்மாவின் பக்தர்களை மொழி, பாரம்பரிய காவுகள், தெய்யம் மற்றும் அன்னதானத்தின் வழி ஒன்றிணைக்கும் பொதுத் தளம்.',
    heroCtaGuide: 'முழு வழிகாட்டியைப் படிக்கவும்',
    heroCtaLive: 'நேரலை தீபாராதனையில் இணையவும்',
    heroCtaCharter: 'ஒற்றுமை உறுதிமொழியில் கையொப்பமிடுங்கள்',
    cardGuideTitle: 'அம்மா யார்?',
    cardShrinesTitle: 'தெய்யம் & நாட்காட்டி',
    cardDirectoryTitle: 'காவு அடைவு',
    cardForumTitle: 'மூத்தவரிடம் கேளுங்கள்',
    liveBannerCta: 'நேரலை பூஜை அறைக்குள் நுழையவும்',
    recitationHeading: 'புனித தோற்றம் & தேவி பாராயணம்',
    openFullPlayer: 'முழு பாடலையும் காண்க',
    malaTitle: '108 தேவி நாம ஜபமாலை',
    chantSaranam: 'அம்மே சரணம்',
  },
  Telugu: {
    navSangam: 'సంగమం',
    navGuide: 'సంపూర్ణ మార్గదర్శి',
    navShrines: 'కావులు & తెయ్యం',
    navLive: 'తోట్టం & పూజ',
    navForum: 'భక్త వేదిక',
    heroTitle: 'ముచ్చిలోట్టు భగవతి అమ్మ: ప్రతి భక్తుడిని, కావును, కుటుంబాన్ని ఏకం చేసే వేదిక',
    heroSubtitle:
      'ఉత్తర మలబార్ ఆరాధ్య దేవత ముచ్చిలోట్టు భగవతి అమ్మ భక్తులను భాషలు, కావులు, తెయ్యం మరియు అన్నదానం ద్వారా ఒకే వేదికపై కలిపే సంగమం.',
    heroCtaGuide: 'సంపూర్ణ మార్గదర్శిని చదవండి',
    heroCtaLive: 'లైవ్ దీపారాధనలో చేరండి',
    heroCtaCharter: 'ఐక్యతా ప్రతిజ్ఞపై సంతకం చేయండి',
    cardGuideTitle: 'అమ్మ ఎవరు?',
    cardShrinesTitle: 'తెయ్యం & క్యాలెండర్',
    cardDirectoryTitle: 'కావు డైరెక్టరీ',
    cardForumTitle: 'పెద్దలను అడగండి',
    liveBannerCta: 'లైవ్ పూజా మందిరంలోకి వెళ్లండి',
    recitationHeading: 'పవిత్ర దేవీ స్తోత్ర పారాయణం',
    openFullPlayer: 'పూర్తి శ్లోకాలను చూడండి',
    malaTitle: '108 దేవీ నామ జపమాల',
    chantSaranam: 'అమ్మే శరణం',
  },
  Kannada: {
    navSangam: 'ಸಂಗಮ',
    navGuide: 'ಸಂಪೂರ್ಣ ಮಾರ್ಗದರ್ಶಿ',
    navShrines: 'ಕಾವುಗಳು & ತೆಯ್ಯಂ',
    navLive: 'ತೋಟ್ಟಂ & ಪೂಜೆ',
    navForum: 'ಭಕ್ತರ ವೇದಿಕೆ',
    heroTitle: 'ಮುಚ್ಚಿಲೋಟ್ಟು ಭಗವತಿ ಅಮ್ಮ: ಪ್ರತಿ ಭಕ್ತ, ಕಾವು ಮತ್ತು ಕುಟುಂಬವನ್ನು ಒಂದುಗೂಡಿಸುವ ಸಂಗಮ',
    heroSubtitle:
      'ಉತ್ತರ ಮಲಬಾರಿನ ಆರಾಧ್ಯ ದೇವತೆ ಮುಚ್ಚಿಲೋಟ್ಟು ಭಗವತಿ ಅಮ್ಮನ ಭಕ್ತರನ್ನು ಭಾಷೆ, ಕಾವು, ತೆಯ್ಯಂ ಮತ್ತು ಅನ್ನದಾನದ ಮೂಲಕ ಒಂದುಗೂಡಿಸುವ ಸಾಮೂಹಿಕ ವೇದಿಕೆ.',
    heroCtaGuide: 'ಸಂಪೂರ್ಣ ಮಾರ್ಗದರ್ಶಿ ಓದಿ',
    heroCtaLive: 'ನೇರ ದೀಪಾರಾಧನೆಯಲ್ಲಿ ಸೇರಿ',
    heroCtaCharter: 'ಏಕತಾ ಪ್ರತಿಜ್ಞೆಗೆ ಸಹಿ ಹಾಕಿ',
    cardGuideTitle: 'ಅಮ್ಮ ಯಾರು?',
    cardShrinesTitle: 'ತೆಯ್ಯಂ & ಕ್ಯಾಲೆಂಡರ್',
    cardDirectoryTitle: 'ಕಾವು ಡೈರೆಕ್ಟರಿ',
    cardForumTitle: 'ಹಿರಿಯರನ್ನು ಕೇಳಿ',
    liveBannerCta: 'ನೇರ ಕಾವು ಮಂದಿರಕ್ಕೆ ಪ್ರವೇಶಿಸಿ',
    recitationHeading: 'ಪವಿತ್ರ ದೇವೀ ಸ್ತೋತ್ರ ಪಾರಾಯಣ',
    openFullPlayer: 'ಪೂರ್ಣ ಶ್ಲೋಕಗಳನ್ನು ನೋಡಿ',
    malaTitle: '108 ದೇವೀ ನಾಮ ಜಪಮಾಲೆ',
    chantSaranam: 'ಅಮ್ಮೇ ಶರಣಂ',
  },
  Hindi: {
    navSangam: 'संगम',
    navGuide: 'संपूर्ण मार्गदर्शिका',
    navShrines: 'कावु व तेय्यम',
    navLive: 'तोत्तम व पूजा',
    navForum: 'भक्त मंच',
    heroTitle: 'मुच्चिलोट भगवती अम्मा: हर भक्त, कावु और परिवार को जोड़ने वाला संगम',
    heroSubtitle:
      'उत्तर मालाबार की पूज्य मातृदेवी मुच्चिलोट भगवती अम्मा के भक्तों को भाषाओं, पारंपरिक कावुओं, तेय्यम, तोत्तम पाठ और अन्नदान के माध्यम से जोड़ने वाला साझा मंच।',
    heroCtaGuide: 'संपूर्ण मार्गदर्शिका पढ़ें',
    heroCtaLive: 'लाइव दीपाराधना में जुड़ें',
    heroCtaCharter: 'एकता संकल्प पर हस्ताक्षर करें',
    cardGuideTitle: 'अम्मा कौन हैं?',
    cardShrinesTitle: 'तेय्यम व पंचांग',
    cardDirectoryTitle: 'कावु निर्देशिका',
    cardForumTitle: 'वरिष्ठों से पूछें',
    liveBannerCta: 'लाइव पूजा कक्ष में प्रवेश करें',
    recitationHeading: 'पवित्र तोत्तम व देवी पाठ',
    openFullPlayer: 'पूर्ण श्लोक देखें',
    malaTitle: '108 देवी नाम जप माला',
    chantSaranam: 'अम्मे शरणम्',
  },
  Marathi: {
    navSangam: 'संगम',
    navGuide: 'संपूर्ण मार्गदर्शिका',
    navShrines: 'कावु व तेय्यम',
    navLive: 'तोत्तम व पूजा',
    navForum: 'भक्त मंच',
    heroCtaGuide: 'संपूर्ण मार्गदर्शिका वाचा',
    heroCtaLive: 'थेट दीपाराधनेत सहभागी व्हा',
    heroCtaCharter: 'एकता संकल्पावर स्वाक्षरी करा',
    liveBannerCta: 'थेट पूजा कक्षात प्रवेश करा',
    recitationHeading: 'पवित्र देवी स्तोत्र पठण',
    openFullPlayer: 'संपूर्ण श्लोक पहा',
    malaTitle: '१०८ देवी नाम जपमाळ',
    chantSaranam: 'अम्मे शरणम्',
  },
  Bengali: {
    navSangam: 'সঙ্গম',
    navGuide: 'সম্পূর্ণ নির্দেশিকা',
    navShrines: 'কাভু ও তেইয়্যম',
    navLive: 'তোত্তম ও পূজা',
    navForum: 'ভক্ত সভা',
    heroCtaGuide: 'সম্পূর্ণ নির্দেশিকা পড়ুন',
    heroCtaLive: 'লাইভ দীপারতিতে যোগ দিন',
    heroCtaCharter: 'ঐক্য সনদে স্বাক্ষর করুন',
    liveBannerCta: 'লাইভ পূজা কক্ষে প্রবেশ করুন',
    recitationHeading: 'পবিত্র দেবী স্তোত্র পাঠ',
    openFullPlayer: 'সম্পূর্ণ শ্লোক দেখুন',
    malaTitle: '১০৮ দেবী নাম জপমালা',
    chantSaranam: 'অম্মে শরণম্',
  },
  Odia: {
    navSangam: 'ସଙ୍ଗମ',
    navGuide: 'ସମ୍ପୂର୍ଣ୍ଣ ମାର୍ଗଦର୍ଶିକା',
    navShrines: 'କାଭୁ ଓ ତେଇୟମ୍',
    navLive: 'ତୋତ୍ତମ୍ ଓ ପୂଜା',
    navForum: 'ଭକ୍ତ ମଞ୍ଚ',
    heroCtaGuide: 'ସମ୍ପୂର୍ଣ୍ଣ ମାର୍ଗଦର୍ଶିକା ପଢ଼ନ୍ତୁ',
    heroCtaLive: 'ଲାଇଭ୍ ଦୀପାରାଧନାରେ ଯୋଗ ଦିଅନ୍ତୁ',
    heroCtaCharter: 'ଏକତା ସଙ୍କଳ୍ପରେ ସ୍ୱାକ୍ଷର କରନ୍ତୁ',
    liveBannerCta: 'ଲାଇଭ୍ ପୂଜା କକ୍ଷକୁ ପ୍ରବେଶ କରନ୍ତୁ',
    recitationHeading: 'ପବିତ୍ର ଦେବୀ ସ୍ତୋତ୍ର ପାଠ',
    openFullPlayer: 'ସମ୍ପୂର୍ଣ୍ଣ ଶ୍ଲୋକ ଦେଖନ୍ତୁ',
    malaTitle: '୧୦୮ ଦେବୀ ନାମ ଜପମାଳା',
    chantSaranam: 'ଅମ୍ମେ ଶରଣମ୍',
  },
  Gujarati: {
    navSangam: 'સંગમ',
    navGuide: 'સંપૂર્ણ માર્ગદર્શિકા',
    navShrines: 'કાવુ અને તેય્યમ',
    navLive: 'તોત્તમ અને પૂજા',
    navForum: 'ભક્ત મંચ',
    heroCtaGuide: 'સંપૂર્ણ માર્ગદર્શિકા વાંચો',
    heroCtaLive: 'લાઇવ દીપારાધનામાં જોડાઓ',
    heroCtaCharter: 'એકતા સંકલ્પ પર સહી કરો',
    liveBannerCta: 'લાઇવ પૂજા કક્ષમાં પ્રવેશ કરો',
    recitationHeading: 'પવિત્ર દેવી સ્તોત્ર પાઠ',
    openFullPlayer: 'સંપૂર્ણ શ્લોકો જુઓ',
    malaTitle: '૧૦૮ દેવી નામ જપમાળા',
    chantSaranam: 'અમ્મે શરણમ્',
  },
  Punjabi: {
    navSangam: 'ਸੰਗਮ',
    navGuide: 'ਸੰਪੂਰਨ ਮਾਰਗਦਰਸ਼ਕ',
    navShrines: 'ਕਾਵੁ ਤੇ ਤੇਯਮ',
    navLive: 'ਤੋਤਮ ਅਤੇ ਪੂਜਾ',
    navForum: 'ਭਗਤ ਮੰਚ',
    heroCtaGuide: 'ਸੰਪੂਰਨ ਮਾਰਗਦਰਸ਼ਕ ਪੜ੍ਹੋ',
    heroCtaLive: 'ਲਾਈਵ ਦੀਪਾਰਾਧਨਾ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੋ',
    heroCtaCharter: 'ਏਕਤਾ ਪ੍ਰਣ ਉੱਤੇ ਦਸਤਖ਼ਤ ਕਰੋ',
    liveBannerCta: 'ਲਾਈਵ ਪੂਜਾ ਕਮਰੇ ਵਿੱਚ ਦਾਖਲ ਹੋਵੋ',
    recitationHeading: 'ਪਵਿੱਤਰ ਦੇਵੀ ਸਤੋਤਰ ਪਾਠ',
    openFullPlayer: 'ਪੂਰੇ ਸ਼ਲੋਕ ਦੇਖੋ',
    malaTitle: '108 ਦੇਵੀ ਨਾਮ ਜਪਮਾਲਾ',
    chantSaranam: 'ਅੰਮੇ ਸ਼ਰਣਮ੍',
  },
  Assamese: {
    navSangam: 'সঙ্গম',
    navGuide: 'সম্পূৰ্ণ নিৰ্দেশিকা',
    navShrines: 'কাভু আৰু তেইয়্যম',
    navLive: 'তোত্তম আৰু পূজা',
    navForum: 'ভক্ত সভা',
    heroCtaGuide: 'সম্পূৰ্ণ নিৰ্দেশিকা পঢ়ক',
    heroCtaLive: 'লাইভ দীপাৰাধনাত যোগ দিয়ক',
    heroCtaCharter: 'ঐক্য সংকল্পত স্বাক্ষৰ কৰক',
    liveBannerCta: 'লাইভ পূজা কক্ষত প্ৰৱেশ কৰক',
    recitationHeading: 'পবিত্ৰ দেৱী স্তোত্ৰ পাঠ',
    openFullPlayer: 'সম্পূৰ্ণ শ্লোক চাওক',
    malaTitle: '১০৮ দেৱী নাম জপমালা',
    chantSaranam: 'অম্মে শৰণম্',
  },
};

export function getUiStrings(language: ForumLanguage): LocalizedUiStrings {
  return {
    ...DEFAULT_EN_STRINGS,
    ...(LOCALIZED_STRINGS[language] ?? {}),
  };
}
