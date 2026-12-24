import type { ForumLanguage } from '../lib/firebase';

export type IndicScriptId =
  | 'iast'
  | 'devanagari'
  | 'malayalam'
  | 'tamil'
  | 'telugu'
  | 'kannada'
  | 'bengali'
  | 'odia'
  | 'gujarati'
  | 'gurmukhi';

interface ScriptTable {
  om: string;
  virama: string;
  anusvara: string;
  visarga: string;
  finalMAsAnusvara: boolean;
  vowels: Record<string, string>;
  matras: Record<string, string>;
  consonants: Record<string, string>;
}

const DEVANAGARI: ScriptTable = {
  om: 'ॐ',
  virama: '्',
  anusvara: 'ं',
  visarga: 'ः',
  finalMAsAnusvara: false,
  vowels: {
    a: 'अ',
    aa: 'आ',
    ā: 'आ',
    i: 'इ',
    ee: 'ई',
    ī: 'ई',
    u: 'उ',
    oo: 'ऊ',
    ū: 'ऊ',
    ṛ: 'ऋ',
    e: 'ए',
    ai: 'ऐ',
    o: 'ओ',
    au: 'औ',
  },
  matras: {
    a: '',
    aa: 'ा',
    ā: 'ा',
    i: 'ि',
    ee: 'ी',
    ī: 'ी',
    u: 'ु',
    oo: 'ू',
    ū: 'ू',
    ṛ: 'ृ',
    e: 'े',
    ai: 'ै',
    o: 'ो',
    au: 'ौ',
  },
  consonants: {
    k: 'क',
    kh: 'ख',
    g: 'ग',
    gh: 'घ',
    ṅ: 'ङ',
    c: 'च',
    ch: 'छ',
    j: 'ज',
    jh: 'झ',
    ñ: 'ञ',
    ṭ: 'ट',
    ṭh: 'ठ',
    ḍ: 'ड',
    ḍh: 'ढ',
    ṇ: 'ण',
    t: 'त',
    th: 'थ',
    d: 'द',
    dh: 'ध',
    n: 'न',
    p: 'प',
    ph: 'फ',
    b: 'ब',
    bh: 'भ',
    m: 'म',
    y: 'य',
    r: 'र',
    l: 'ल',
    ḷ: 'ळ',
    v: 'व',
    w: 'व',
    ś: 'श',
    sh: 'श',
    ṣ: 'ष',
    s: 'स',
    h: 'ह',
  },
};

const MALAYALAM: ScriptTable = {
  om: 'ഓം',
  virama: '്',
  anusvara: 'ം',
  visarga: 'ഃ',
  finalMAsAnusvara: true,
  vowels: {
    a: 'അ',
    aa: 'ആ',
    ā: 'ആ',
    i: 'ഇ',
    ee: 'ഈ',
    ī: 'ഈ',
    u: 'ഉ',
    oo: 'ഊ',
    ū: 'ഊ',
    ṛ: 'ഋ',
    e: 'ഏ',
    ai: 'ഐ',
    o: 'ഓ',
    au: 'ഔ',
  },
  matras: {
    a: '',
    aa: 'ാ',
    ā: 'ാ',
    i: 'ി',
    ee: 'ീ',
    ī: 'ീ',
    u: 'ു',
    oo: 'ൂ',
    ū: 'ൂ',
    ṛ: 'ൃ',
    e: 'േ',
    ai: 'ൈ',
    o: 'ോ',
    au: 'ൗ',
  },
  consonants: {
    k: 'ക',
    kh: 'ഖ',
    g: 'ഗ',
    gh: 'ഘ',
    ṅ: 'ങ',
    c: 'ച',
    ch: 'ഛ',
    j: 'ജ',
    jh: 'ഝ',
    ñ: 'ഞ',
    ṭ: 'ട',
    ṭh: 'ഠ',
    ḍ: 'ഡ',
    ḍh: 'ഢ',
    ṇ: 'ണ',
    t: 'ത',
    th: 'ഥ',
    d: 'ദ',
    dh: 'ധ',
    n: 'ന',
    p: 'പ',
    ph: 'ഫ',
    b: 'ബ',
    bh: 'ഭ',
    m: 'മ',
    y: 'യ',
    r: 'ര',
    l: 'ല',
    ḷ: 'ള',
    v: 'വ',
    w: 'വ',
    ś: 'ശ',
    sh: 'ശ',
    ṣ: 'ഷ',
    s: 'സ',
    h: 'ഹ',
  },
};

const TAMIL: ScriptTable = {
  om: 'ஓம்',
  virama: '்',
  anusvara: 'ம்',
  visarga: 'ஃ',
  finalMAsAnusvara: false,
  vowels: {
    a: 'அ',
    aa: 'ஆ',
    ā: 'ஆ',
    i: 'இ',
    ee: 'ஈ',
    ī: 'ஈ',
    u: 'உ',
    oo: 'ஊ',
    ū: 'ஊ',
    ṛ: 'ரி',
    e: 'ஏ',
    ai: 'ஐ',
    o: 'ஓ',
    au: 'ஔ',
  },
  matras: {
    a: '',
    aa: 'ா',
    ā: 'ா',
    i: 'ி',
    ee: 'ீ',
    ī: 'ீ',
    u: 'ு',
    oo: 'ூ',
    ū: 'ூ',
    ṛ: '்ரி',
    e: 'ே',
    ai: 'ை',
    o: 'ோ',
    au: 'ௌ',
  },
  consonants: {
    k: 'க',
    kh: 'க',
    g: 'க',
    gh: 'க',
    ṅ: 'ங',
    c: 'ச',
    ch: 'ச',
    j: 'ஜ',
    jh: 'ஜ',
    ñ: 'ஞ',
    ṭ: 'ட',
    ṭh: 'ட',
    ḍ: 'ட',
    ḍh: 'ட',
    ṇ: 'ண',
    t: 'த',
    th: 'த',
    d: 'த',
    dh: 'த',
    n: 'ந',
    p: 'ப',
    ph: 'ப',
    b: 'ப',
    bh: 'ப',
    m: 'ம',
    y: 'ய',
    r: 'ர',
    l: 'ல',
    ḷ: 'ள',
    v: 'வ',
    w: 'வ',
    ś: 'ஸ',
    sh: 'ஷ',
    ṣ: 'ஷ',
    s: 'ஸ',
    h: 'ஹ',
  },
};

const TELUGU: ScriptTable = {
  om: 'ఓం',
  virama: '్',
  anusvara: 'ం',
  visarga: 'ః',
  finalMAsAnusvara: true,
  vowels: {
    a: 'అ',
    aa: 'ఆ',
    ā: 'ఆ',
    i: 'ఇ',
    ee: 'ఈ',
    ī: 'ఈ',
    u: 'ఉ',
    oo: 'ఊ',
    ū: 'ఊ',
    ṛ: 'ఋ',
    e: 'ఏ',
    ai: 'ఐ',
    o: 'ఓ',
    au: 'ఔ',
  },
  matras: {
    a: '',
    aa: 'ా',
    ā: 'ా',
    i: 'ి',
    ee: 'ీ',
    ī: 'ీ',
    u: 'ు',
    oo: 'ూ',
    ū: 'ూ',
    ṛ: 'ృ',
    e: 'ే',
    ai: 'ై',
    o: 'ో',
    au: 'ౌ',
  },
  consonants: {
    k: 'క',
    kh: 'ఖ',
    g: 'గ',
    gh: 'ఘ',
    ṅ: 'ఙ',
    c: 'చ',
    ch: 'ఛ',
    j: 'జ',
    jh: 'ఝ',
    ñ: 'ఞ',
    ṭ: 'ట',
    ṭh: 'ఠ',
    ḍ: 'డ',
    ḍh: 'ఢ',
    ṇ: 'ణ',
    t: 'త',
    th: 'థ',
    d: 'ద',
    dh: 'ధ',
    n: 'న',
    p: 'ప',
    ph: 'ఫ',
    b: 'బ',
    bh: 'భ',
    m: 'మ',
    y: 'య',
    r: 'ర',
    l: 'ల',
    ḷ: 'ళ',
    v: 'వ',
    w: 'వ',
    ś: 'శ',
    sh: 'శ',
    ṣ: 'ష',
    s: 'స',
    h: 'హ',
  },
};

const KANNADA: ScriptTable = {
  om: 'ಓಂ',
  virama: '್',
  anusvara: 'ಂ',
  visarga: 'ಃ',
  finalMAsAnusvara: true,
  vowels: {
    a: 'ಅ',
    aa: 'ಆ',
    ā: 'ಆ',
    i: 'ಇ',
    ee: 'ಈ',
    ī: 'ಈ',
    u: 'ಉ',
    oo: 'ಊ',
    ū: 'ಊ',
    ṛ: 'ಋ',
    e: 'ಏ',
    ai: 'ಐ',
    o: 'ಓ',
    au: 'ಔ',
  },
  matras: {
    a: '',
    aa: 'ಾ',
    ā: 'ಾ',
    i: 'ಿ',
    ee: 'ೀ',
    ī: 'ೀ',
    u: 'ು',
    oo: 'ೂ',
    ū: 'ೂ',
    ṛ: 'ೃ',
    e: 'ೇ',
    ai: 'ೈ',
    o: 'ೋ',
    au: 'ೌ',
  },
  consonants: {
    k: 'ಕ',
    kh: 'ಖ',
    g: 'ಗ',
    gh: 'ಘ',
    ṅ: 'ಙ',
    c: 'ಚ',
    ch: 'ಛ',
    j: 'ಜ',
    jh: 'ಝ',
    ñ: 'ಞ',
    ṭ: 'ಟ',
    ṭh: 'ಠ',
    ḍ: 'ಡ',
    ḍh: 'ಢ',
    ṇ: 'ಣ',
    t: 'ತ',
    th: 'ಥ',
    d: 'ದ',
    dh: 'ಧ',
    n: 'ನ',
    p: 'ಪ',
    ph: 'ಫ',
    b: 'ಬ',
    bh: 'ಭ',
    m: 'ಮ',
    y: 'ಯ',
    r: 'ರ',
    l: 'ಲ',
    ḷ: 'ಳ',
    v: 'ವ',
    w: 'ವ',
    ś: 'ಶ',
    sh: 'ಶ',
    ṣ: 'ಷ',
    s: 'ಸ',
    h: 'ಹ',
  },
};

const BENGALI: ScriptTable = {
  om: 'ওঁ',
  virama: '্',
  anusvara: 'ং',
  visarga: 'ঃ',
  finalMAsAnusvara: false,
  vowels: {
    a: 'অ',
    aa: 'আ',
    ā: 'আ',
    i: 'ই',
    ee: 'ঈ',
    ī: 'ঈ',
    u: 'উ',
    oo: 'ঊ',
    ū: 'ঊ',
    ṛ: 'ঋ',
    e: 'এ',
    ai: 'ঐ',
    o: 'ও',
    au: 'ঔ',
  },
  matras: {
    a: '',
    aa: 'া',
    ā: 'া',
    i: 'ি',
    ee: 'ী',
    ī: 'ী',
    u: 'ু',
    oo: 'ূ',
    ū: 'ূ',
    ṛ: 'ৃ',
    e: 'ে',
    ai: 'ৈ',
    o: 'ো',
    au: 'ৌ',
  },
  consonants: {
    k: 'ক',
    kh: 'খ',
    g: 'গ',
    gh: 'ঘ',
    ṅ: 'ঙ',
    c: 'চ',
    ch: 'ছ',
    j: 'জ',
    jh: 'ঝ',
    ñ: 'ঞ',
    ṭ: 'ট',
    ṭh: 'ঠ',
    ḍ: 'ড',
    ḍh: 'ঢ',
    ṇ: 'ণ',
    t: 'ত',
    th: 'থ',
    d: 'দ',
    dh: 'ধ',
    n: 'ন',
    p: 'প',
    ph: 'ফ',
    b: 'ব',
    bh: 'ভ',
    m: 'ম',
    y: 'য',
    r: 'র',
    l: 'ল',
    ḷ: 'ল',
    v: 'ব',
    w: 'ব',
    ś: 'শ',
    sh: 'শ',
    ṣ: 'ষ',
    s: 'স',
    h: 'হ',
  },
};

const ODIA: ScriptTable = {
  om: 'ଓଁ',
  virama: '୍',
  anusvara: 'ଂ',
  visarga: 'ଃ',
  finalMAsAnusvara: false,
  vowels: {
    a: 'ଅ',
    aa: 'ଆ',
    ā: 'ଆ',
    i: 'ଇ',
    ee: 'ଈ',
    ī: 'ଈ',
    u: 'ଉ',
    oo: 'ଊ',
    ū: 'ଊ',
    ṛ: 'ଋ',
    e: 'ଏ',
    ai: 'ଐ',
    o: 'ଓ',
    au: 'ଔ',
  },
  matras: {
    a: '',
    aa: 'ା',
    ā: 'ା',
    i: 'ି',
    ee: 'ୀ',
    ī: 'ୀ',
    u: 'ୁ',
    oo: 'ୂ',
    ū: 'ୂ',
    ṛ: 'ୃ',
    e: 'େ',
    ai: 'ୈ',
    o: 'ୋ',
    au: 'ୌ',
  },
  consonants: {
    k: 'କ',
    kh: 'ଖ',
    g: 'ଗ',
    gh: 'ଘ',
    ṅ: 'ଙ',
    c: 'ଚ',
    ch: 'ଛ',
    j: 'ଜ',
    jh: 'ଝ',
    ñ: 'ଞ',
    ṭ: 'ଟ',
    ṭh: 'ଠ',
    ḍ: 'ଡ',
    ḍh: 'ଢ',
    ṇ: 'ଣ',
    t: 'ତ',
    th: 'ଥ',
    d: 'ଦ',
    dh: 'ଧ',
    n: 'ନ',
    p: 'ପ',
    ph: 'ଫ',
    b: 'ବ',
    bh: 'ଭ',
    m: 'ମ',
    y: 'ଯ',
    r: 'ର',
    l: 'ଲ',
    ḷ: 'ଳ',
    v: 'ଵ',
    w: 'ଵ',
    ś: 'ଶ',
    sh: 'ଶ',
    ṣ: 'ଷ',
    s: 'ସ',
    h: 'ହ',
  },
};

const GUJARATI: ScriptTable = {
  om: 'ૐ',
  virama: '્',
  anusvara: 'ં',
  visarga: 'ઃ',
  finalMAsAnusvara: false,
  vowels: {
    a: 'અ',
    aa: 'આ',
    ā: 'આ',
    i: 'ઇ',
    ee: 'ઈ',
    ī: 'ઈ',
    u: 'ઉ',
    oo: 'ઊ',
    ū: 'ઊ',
    ṛ: 'ઋ',
    e: 'એ',
    ai: 'ઐ',
    o: 'ઓ',
    au: 'ઔ',
  },
  matras: {
    a: '',
    aa: 'ા',
    ā: 'ા',
    i: 'િ',
    ee: 'ી',
    ī: 'ી',
    u: 'ુ',
    oo: 'ૂ',
    ū: 'ૂ',
    ṛ: 'ૃ',
    e: 'ે',
    ai: 'ૈ',
    o: 'ો',
    au: 'ૌ',
  },
  consonants: {
    k: 'ક',
    kh: 'ખ',
    g: 'ગ',
    gh: 'ઘ',
    ṅ: 'ઙ',
    c: 'ચ',
    ch: 'છ',
    j: 'જ',
    jh: 'ઝ',
    ñ: 'ઞ',
    ṭ: 'ટ',
    ṭh: 'ઠ',
    ḍ: 'ડ',
    ḍh: 'ઢ',
    ṇ: 'ણ',
    t: 'ત',
    th: 'થ',
    d: 'દ',
    dh: 'ધ',
    n: 'ન',
    p: 'પ',
    ph: 'ફ',
    b: 'બ',
    bh: 'ભ',
    m: 'મ',
    y: 'ય',
    r: 'ર',
    l: 'લ',
    ḷ: 'ળ',
    v: 'વ',
    w: 'વ',
    ś: 'શ',
    sh: 'શ',
    ṣ: 'ષ',
    s: 'સ',
    h: 'હ',
  },
};

const GURMUKHI: ScriptTable = {
  om: 'ੴ',
  virama: '੍',
  anusvara: 'ਂ',
  visarga: 'ਃ',
  finalMAsAnusvara: false,
  vowels: {
    a: 'ਅ',
    aa: 'ਆ',
    ā: 'ਆ',
    i: 'ਇ',
    ee: 'ਈ',
    ī: 'ਈ',
    u: 'ਉ',
    oo: 'ਊ',
    ū: 'ਊ',
    ṛ: 'ਰਿ',
    e: 'ਏ',
    ai: 'ਐ',
    o: 'ਓ',
    au: 'ਔ',
  },
  matras: {
    a: '',
    aa: 'ਾ',
    ā: 'ਾ',
    i: 'ਿ',
    ee: 'ੀ',
    ī: 'ੀ',
    u: 'ੁ',
    oo: 'ੂ',
    ū: 'ੂ',
    ṛ: '੍ਰਿ',
    e: 'ੇ',
    ai: 'ੈ',
    o: 'ੋ',
    au: 'ੌ',
  },
  consonants: {
    k: 'ਕ',
    kh: 'ਖ',
    g: 'ਗ',
    gh: 'ਘ',
    ṅ: 'ਙ',
    c: 'ਚ',
    ch: 'ਛ',
    j: 'ਜ',
    jh: 'ਝ',
    ñ: 'ਞ',
    ṭ: 'ਟ',
    ṭh: 'ਠ',
    ḍ: 'ਡ',
    ḍh: 'ਢ',
    ṇ: 'ਣ',
    t: 'ਤ',
    th: 'ਥ',
    d: 'ਦ',
    dh: 'ਧ',
    n: 'ਨ',
    p: 'ਪ',
    ph: 'ਫ',
    b: 'ਬ',
    bh: 'ਭ',
    m: 'ਮ',
    y: 'ਯ',
    r: 'ਰ',
    l: 'ਲ',
    ḷ: 'ਲ਼',
    v: 'ਵ',
    w: 'ਵ',
    ś: 'ਸ਼',
    sh: 'ਸ਼',
    ṣ: 'ਸ਼',
    s: 'ਸ',
    h: 'ਹ',
  },
};

const TABLES: Record<Exclude<IndicScriptId, 'iast'>, ScriptTable> = {
  devanagari: DEVANAGARI,
  malayalam: MALAYALAM,
  tamil: TAMIL,
  telugu: TELUGU,
  kannada: KANNADA,
  bengali: BENGALI,
  odia: ODIA,
  gujarati: GUJARATI,
  gurmukhi: GURMUKHI,
};

export function languageToScript(language: ForumLanguage): IndicScriptId {
  switch (language) {
    case 'Malayalam':
      return 'malayalam';
    case 'Tamil':
      return 'tamil';
    case 'Telugu':
      return 'telugu';
    case 'Kannada':
      return 'kannada';
    case 'Hindi':
    case 'Marathi':
      return 'devanagari';
    case 'Bengali':
    case 'Assamese':
      return 'bengali';
    case 'Odia':
      return 'odia';
    case 'Gujarati':
      return 'gujarati';
    case 'Punjabi':
      return 'gurmukhi';
    case 'English':
    default:
      return 'iast';
  }
}

const VOWEL_KEYS = ['ai', 'au', 'aa', 'ee', 'oo', 'a', 'ā', 'i', 'ī', 'u', 'ū', 'ṛ', 'e', 'o'];
const CONS_KEYS = [
  'kh',
  'gh',
  'ch',
  'jh',
  'ṭh',
  'ḍh',
  'th',
  'dh',
  'ph',
  'bh',
  'sh',
  'k',
  'g',
  'ṅ',
  'c',
  'j',
  'ñ',
  'ṭ',
  'ḍ',
  'ṇ',
  't',
  'd',
  'n',
  'p',
  'b',
  'm',
  'y',
  'r',
  'l',
  'ḷ',
  'v',
  'w',
  'ś',
  'ṣ',
  's',
  'h',
];

function matchPrefix(str: string, index: number, keys: string[]): string | null {
  for (const key of keys) {
    if (str.startsWith(key, index)) {
      return key;
    }
  }
  return null;
}

function transliterateWord(word: string, table: ScriptTable): string {
  const lower = word.toLowerCase();
  if (lower === 'om') return table.om;

  let out = '';
  let i = 0;

  while (i < lower.length) {
    const ch = lower[i];

    if (ch === 'ṁ' || ch === 'ṃ') {
      out += table.anusvara;
      i += 1;
      continue;
    }
    if (ch === 'ḥ') {
      out += table.visarga;
      i += 1;
      continue;
    }

    const cons = matchPrefix(lower, i, CONS_KEYS);
    if (cons) {
      i += cons.length;
      const nextVowel = matchPrefix(lower, i, VOWEL_KEYS);
      if (nextVowel) {
        out += table.consonants[cons] + table.matras[nextVowel];
        i += nextVowel.length;
      } else {
        const atWordEnd = i >= lower.length;
        if (cons === 'm' && atWordEnd && table.finalMAsAnusvara) {
          out += table.anusvara;
        } else {
          out += table.consonants[cons] + table.virama;
        }
      }
      continue;
    }

    const vowel = matchPrefix(lower, i, VOWEL_KEYS);
    if (vowel) {
      out += table.vowels[vowel];
      i += vowel.length;
      continue;
    }

    out += word[i];
    i += 1;
  }

  return out;
}

export function transliterateIast(text: string, script: IndicScriptId): string {
  if (script === 'iast') return text;
  const table = TABLES[script];
  if (!table) return text;

  // Tokenize preserving whitespace, hyphens, punctuation (including uppercase IAST diacritics)
  return text.replace(
    /[A-Za-zĀāĪīŪūṚṛṄṅÑñṬṭḌḍṆṇŚśṢṣḶḷṀṁṂṃḤḥ]+/g,
    (word) => transliterateWord(word, table)
  );
}
