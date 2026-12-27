export interface StotramVerse {
  number: number;
  lines: string[];
  meaning: string;
  phoneticText: string;
  baseDurationMs: number;
  melodyPattern: number[]; // Scale degree offsets from C4 (in semitones)
}

export interface StotramTrack {
  id: string;
  title: string;
  sanskritTitle: string;
  category:
    | 'Thottam Invocation'
    | 'Devi Stotram'
    | 'Vedic Mantra'
    | 'Dhyana Sloka'
    | 'Japa Mantra'
    | 'Bhajan & Kirtan'
    | 'Kavu Hymn'
    | 'Morning Hymn'
    | 'Evening Aarathi'
    | 'Sopana Sangeetham';
  raga: string;
  traditionNote: string;
  droneBaseHz: number;
  audioUrl?: string;
  audioSourceLabel?: string;
  audioLicense?: string;
  audioSourceUrl?: string;
  openAudioSearchQuery?: string;
  verses: StotramVerse[];
}

// Traditional Carnatic Raga semitone intervals relative to Sa:
// Madhyamavati: S(0), R2(2), M1(5), P(7), N2(10), S'(12)
// Mohanam: S(0), R2(2), G3(4), P(7), D2(9), S'(12)
// Hamsadhwani: S(0), R2(2), G3(4), P(7), N3(11), S'(12)
// Bhairavi / Devotional Pentatonic blend for serene Malabar chanting

export const STOTRAM_TRACKS: StotramTrack[] = [
  {
    id: 'muchilot-thottam',
    title: 'Muchilot Bhagavathi Dhyanam & Invocation',
    sanskritTitle: 'ॐ श्री मुच्चिलोट् भगवत्यै नमः',
    category: 'Thottam Invocation',
    raga: 'Raga Madhyamavati',
    traditionNote:
      'Serene evening invocation honouring Muchilot Bhagavathi Amma of Kolathunadu—radiant in crimson silk and circular solar thirumudi, protector of truth and humble kindness.',
    droneBaseHz: 130.81, // C3
    audioUrl: 'https://archive.org/download/NeelamperoorPadayaniKeerthanangal/004mangalangalNewVersion.mp3',
    audioSourceLabel: 'Padayani Keerthanangal — Mangalangal (Companion)',
    audioLicense: 'CC BY 3.0',
    audioSourceUrl: 'https://archive.org/details/NeelamperoorPadayaniKeerthanangal',
    openAudioSearchQuery: 'theyyam bhagavathi kavu',
    verses: [
      {
        number: 1,
        lines: [
          'Om Śrī Muciloṭ Bhagavatyai namaḥ',
          'Aruṇaprabhā maṇḍala thirumuḍi śobhe',
          'Satyapriyā karuṇāmṛta dhāre',
          'Amme Bhagavati śaraṇam prapadyāmahe',
        ],
        meaning:
          'Salutations to Sri Muchilot Bhagavathi—radiant with the dawn-bright circular crown, lover of truth, and overflowing stream of compassionate grace; we take refuge in You, Mother.',
        phoneticText:
          'Om Shree Muchilot Bhagavatyai namah, Arunaprabhaa mandala thirumudi shobhe, Satyapriyaa karunaamrita dhaare, Amme Bhagavati sharanam prapadyaamahe.',
        baseDurationMs: 11000,
        melodyPattern: [5, 7, 10, 7, 5, 2, 5, 7, 10, 12, 10, 7],
      },
      {
        number: 2,
        lines: [
          'Agniviśuddha mahātejarūpe',
          'Kolāthunāḍu kavu vilakku dīpe',
          'Dīnajanāśraya bhayavināśini',
          'Amme Bhagavati śaraṇam prapadyāmahe',
        ],
        meaning:
          'Embodiment of luminous fire-tested purity, steady lamp glowing inside the sacred Kavus of Kolathunadu, refuge of the humble and remover of fear; we bow to You, Mother.',
        phoneticText:
          'Agnivishuddha mahaatejaroope, Kolaathunaadu kavu vilakku deepe, Deenajanaashraya bhayavinaashini, Amme Bhagavati sharanam prapadyaamahe.',
        baseDurationMs: 11000,
        melodyPattern: [7, 10, 12, 10, 7, 5, 2, 5, 7, 5, 2, 0],
      },
      {
        number: 3,
        lines: [
          'Tailakalāśa pūrṇakṛpā vare',
          'Manjala kumkuma maṅgala dātṛ',
          'Annapūrṇā janani jaganmāte',
          'Amme Bhagavati śaraṇam prapadyāmahe',
        ],
        meaning:
          'Bestower of unfailing abundance symbolized by the overflowing oil vessel, giver of auspicious turmeric and vermilion, nourishing Mother of all beings; we seek refuge in You.',
        phoneticText:
          'Tailakalaasha poornakripaa vare, Manjala kumkuma mangala daatri, Annapoornaa janani jaganmaate, Amme Bhagavati sharanam prapadyaamahe.',
        baseDurationMs: 11000,
        melodyPattern: [5, 7, 10, 10, 12, 10, 7, 5, 7, 5, 2, 0],
      },
      {
        number: 4,
        lines: [
          'Om Amme Bhagavati śaraṇam',
          'Karivellūr vāsinī māte śaraṇam',
          'Rāyaramangala śānti svarūpiṇi',
          'Rakṣa māṁ rakṣa māṁ bhaktavatsale',
        ],
        meaning:
          'Mother dwelling in Karivellur, embodiment of serene wisdom recalling Rayaramangalam, tender toward every devotee—protect and guide us in truth.',
        phoneticText:
          'Om Amme Bhagavati sharanam, Karivelloor vaasinee maate sharanam, Raayaramangala shaanti svaroopini, Raksha maam raksha maam bhaktavatsale.',
        baseDurationMs: 10500,
        melodyPattern: [0, 2, 5, 7, 10, 7, 5, 2, 5, 2, 0, 0],
      },
    ],
  },
  {
    id: 'ya-devi-sarvabhuteshu',
    title: 'Ya Devi Sarvabhuteshu (Devi Mahatmyam)',
    sanskritTitle: 'या देवी सर्वभूतेषु',
    category: 'Devi Stotram',
    raga: 'Raga Mohanam',
    traditionNote:
      'Classical universal hymn from the Durga Saptashati (Devi Mahatmyam), honouring the Divine Mother residing as consciousness, wisdom, compassion, and peace in every living being.',
    droneBaseHz: 146.83, // D3
    audioUrl: 'https://archive.org/download/hyaw_07.-chandi-2/07.%20Chandi%202.mp3',
    audioSourceLabel: 'Granth-Nidhi — Chandi / Devi Mahatmyam',
    audioLicense: 'CC0 Public Domain',
    audioSourceUrl: 'https://archive.org/details/hyaw_07.-chandi-2',
    openAudioSearchQuery: 'devi mahatmyam chandi',
    verses: [
      {
        number: 1,
        lines: [
          'Yā devī sarvabhūteṣu',
          'Viṣṇumāyeti śabditā',
          'Namastasyai namastasyai',
          'Namastasyai namo namaḥ',
        ],
        meaning:
          'Salutations again and again to the Goddess who pervades all living beings as the luminous cosmic power.',
        phoneticText:
          'Yaa devee sarvabhooteshu, Vishnumaayeti shabditaa, Namastasyai namastasyai, Namastasyai namo namah.',
        baseDurationMs: 9500,
        melodyPattern: [0, 2, 4, 7, 9, 7, 4, 2, 0],
      },
      {
        number: 2,
        lines: [
          'Yā devī sarvabhūteṣu',
          'Buddhi-rūpeṇa saṁsthitā',
          'Namastasyai namastasyai',
          'Namastasyai namo namaḥ',
        ],
        meaning:
          'Salutations again and again to the Mother who dwells within all beings as clarity, discernment, and sacred wisdom.',
        phoneticText:
          'Yaa devee sarvabhooteshu, Buddhiroopena samsthitaa, Namastasyai namastasyai, Namastasyai namo namah.',
        baseDurationMs: 9500,
        melodyPattern: [4, 7, 9, 12, 9, 7, 4, 2, 0],
      },
      {
        number: 3,
        lines: [
          'Yā devī sarvabhūteṣu',
          'Śakti-rūpeṇa saṁsthitā',
          'Namastasyai namastasyai',
          'Namastasyai namo namaḥ',
        ],
        meaning:
          'Salutations again and again to the Mother who abides in all beings as quiet inner strength and fearless courage.',
        phoneticText:
          'Yaa devee sarvabhooteshu, Shaktiroopena samsthitaa, Namastasyai namastasyai, Namastasyai namo namah.',
        baseDurationMs: 9500,
        melodyPattern: [2, 4, 7, 9, 7, 4, 7, 4, 0],
      },
      {
        number: 4,
        lines: [
          'Yā devī sarvabhūteṣu',
          'Śānti-rūpeṇa saṁsthitā',
          'Namastasyai namastasyai',
          'Namastasyai namo namaḥ',
        ],
        meaning:
          'Salutations again and again to the Mother who rests within all beings as deep enduring peace.',
        phoneticText:
          'Yaa devee sarvabhooteshu, Shaantiroopena samsthitaa, Namastasyai namastasyai, Namastasyai namo namah.',
        baseDurationMs: 9500,
        melodyPattern: [0, 4, 7, 9, 12, 9, 7, 4, 0],
      },
      {
        number: 5,
        lines: [
          'Yā devī sarvabhūteṣu',
          'Mātṛ-rūpeṇa saṁsthitā',
          'Namastasyai namastasyai',
          'Namastasyai namo namaḥ',
        ],
        meaning:
          'Salutations again and again to the Goddess who resides in all beings as tender, unconditional motherhood.',
        phoneticText:
          'Yaa devee sarvabhooteshu, Maatriroopena samsthitaa, Namastasyai namastasyai, Namastasyai namo namah.',
        baseDurationMs: 9500,
        melodyPattern: [4, 7, 9, 7, 4, 2, 4, 2, 0],
      },
    ],
  },
  {
    id: 'sarvamangala-mangalye',
    title: 'Sarvamangala Mangalye',
    sanskritTitle: 'सर्वमङ्गलमाङ्गल्ये',
    category: 'Dhyana Sloka',
    raga: 'Raga Hamsadhwani',
    traditionNote:
      'Timeless concluding prayer from the Devi Mahatmyam offered before every brass nilavilakku at dusk in Kerala homes and Bhagavathi Kavus.',
    droneBaseHz: 130.81,
    audioUrl: 'https://archive.org/download/SarvamangalaStotram/SwamiParatparananda-SarvaMangala-DivinaMe.mp3',
    audioSourceLabel: 'Swami Paratparananda — Sarva Mangala',
    audioLicense: 'Public Domain',
    audioSourceUrl: 'https://archive.org/details/SarvamangalaStotram',
    openAudioSearchQuery: 'sarvamangala stotram',
    verses: [
      {
        number: 1,
        lines: [
          'Sarvamaṅgala māṅgalye',
          'Śive sarvārtha sādhike',
          'Śaraṇye tryambake gauri',
          'Nārāyaṇi namo’stu te',
        ],
        meaning:
          'O auspicious One, essence of all auspiciousness, who fulfils every noble aspiration—our shelter, three-eyed radiant Gauri, Narayani, salutations to You.',
        phoneticText:
          'Sarvamangala maangalye, Shive sarvaartha saadhike, Sharanye tryambake gauri, Naaraayani namostu te.',
        baseDurationMs: 10000,
        melodyPattern: [0, 2, 4, 7, 11, 12, 11, 7, 4, 0],
      },
      {
        number: 2,
        lines: [
          'Śaraṇāgata dīnārta',
          'Paritrāṇa parāyaṇe',
          'Sarvasyārti hare devi',
          'Nārāyaṇi namo’stu te',
        ],
        meaning:
          'Ever devoted to lifting up the distressed and those who take refuge in You, O remover of all sorrow—Narayani, salutations to You.',
        phoneticText:
          'Sharanaagata deenaarta, Paritraana paraayane, Sarvasyaarti hare devi, Naaraayani namostu te.',
        baseDurationMs: 10000,
        melodyPattern: [4, 7, 11, 12, 11, 7, 4, 2, 0],
      },
    ],
  },
  {
    id: 'aigiri-nandini',
    title: 'Aigiri Nandini (Mahishasuramardini Excerpt)',
    sanskritTitle: 'अयि गिरिनन्दिनि नन्दितमेदिनि',
    category: 'Bhajan & Kirtan',
    raga: 'Raga Revati / Rhythmic',
    traditionNote:
      'Energetic classical hymn celebrating fearless Shakti—frequently sung during Navaratri nights and evening Kavu gatherings across South India.',
    droneBaseHz: 138.59,
    audioUrl: 'https://archive.org/download/jamendo-306984/01-1672725-Sairam%20Dave-Aigiri%20Nandini.mp3',
    audioSourceLabel: 'Sairam Dave — Aigiri Nandini',
    audioLicense: 'CC BY-SA 3.0',
    audioSourceUrl: 'https://archive.org/details/jamendo-306984',
    openAudioSearchQuery: 'aigiri nandini mahishasuramardini',
    verses: [
      {
        number: 1,
        lines: [
          'Ayi girinandini nanditamedini',
          'Viśvavinodini nandinute',
          'Girivaravindhya śirodhinivāsini',
          'Viṣṇuvilāsini jiṣṇunute',
        ],
        meaning:
          'O daughter of the mountain, joy of the earth, delight of the universe praised by all noble beings—victorious Mother of boundless radiance.',
        phoneticText:
          'Ayi girinandini nanditamedini, Vishvavinodini nandinute, Girivaravindhya shirodhinivaasini, Vishnuvilaasini jishnunute.',
        baseDurationMs: 10500,
        melodyPattern: [0, 5, 7, 10, 7, 5, 2, 5, 7, 12, 10, 7],
      },
      {
        number: 2,
        lines: [
          'Bhagavati he śitikaṇṭhakuṭumbini',
          'Bhūrikuṭumbini bhūrikṛte',
          'Jaya jaya he mahiṣāsuramardini',
          'Ramyakapardini śailasute',
        ],
        meaning:
          'Victory to You, O Bhagavathi, boundless Mother whose vast family encompasses the entire world—dispeller of darkness and ignorance.',
        phoneticText:
          'Bhagavati he shitikanthakutumbini, Bhoorikutumbini bhoorikrite, Jaya jaya he mahishaasuramardini, Ramyakapardini shailasute.',
        baseDurationMs: 10500,
        melodyPattern: [7, 10, 12, 10, 7, 5, 7, 5, 2, 0],
      },
    ],
  },
  {
    id: 'devi-gayatri',
    title: 'Sri Devi Gayatri Mantra',
    sanskritTitle: 'ॐ महादेव्यै च विद्महे',
    category: 'Vedic Mantra',
    raga: 'Vedic Svara Cadence',
    traditionNote:
      'Meditative Vedic invocation ideal for 108× Japa practice at dawn before lighting the home brass lamp.',
    droneBaseHz: 130.81,
    audioUrl: 'https://archive.org/download/jamendo-218427/01-1430255-Bird-Hedgehog-Gayatri%20Mantra.mp3',
    audioSourceLabel: 'Bird-Hedgehog — Gayatri Mantra',
    audioLicense: 'CC BY-NC 3.0',
    audioSourceUrl: 'https://archive.org/details/jamendo-218427',
    openAudioSearchQuery: 'gayatri mantra',
    verses: [
      {
        number: 1,
        lines: [
          'Om Mahādevyai ca vidmahe',
          'Durgāyai ca dhīmahi',
          'Tanno devī pracodayāt',
        ],
        meaning:
          'We contemplate the supreme Divine Mother and meditate upon protective Shakti; may the Goddess illuminate our minds with truth and clarity.',
        phoneticText:
          'Om Mahaadevyai cha vidmahe, Durgaayai cha dheemahi, Tanno devee prachodayaat.',
        baseDurationMs: 9000,
        melodyPattern: [0, 2, 5, 7, 5, 2, 0, 2, 0],
      },
    ],
  },
  {
    id: 'amme-narayana',
    title: 'Amme Bhagavathi Saranam Chorus',
    sanskritTitle: 'അമ്മേ ഭഗവതി ശരണം',
    category: 'Japa Mantra',
    raga: 'Raga Hamsadhwani',
    traditionNote:
      'Simple communal call-and-response refuge chant shared by families during Friday Deeparadhana, Navaratri, and Perumkaliyattam gatherings.',
    droneBaseHz: 146.83,
    audioUrl: 'https://archive.org/download/kollur-moogambigai-amman/kollur%20moogambigai%20amman.mp3',
    audioSourceLabel: 'Kollur Moogambigai Amman (Companion)',
    audioLicense: 'CC BY-ND 4.0',
    audioSourceUrl: 'https://archive.org/details/kollur-moogambigai-amman',
    openAudioSearchQuery: 'bhagavathi amman stotram',
    verses: [
      {
        number: 1,
        lines: [
          'Amme Bhagavati śaraṇam',
          'Devi Muciloṭ śaraṇam',
          'Bhayavināśini śaraṇam',
          'Lokasamrakṣiṇi śaraṇam',
        ],
        meaning:
          'Refuge in Mother Bhagavathi, refuge in Devi of Muchilottu, dispeller of fear and compassionate protector of the world.',
        phoneticText:
          'Amme Bhagavati sharanam, Devi Muchilot sharanam, Bhayavinaashini sharanam, Lokasamrakshini sharanam.',
        baseDurationMs: 8500,
        melodyPattern: [0, 4, 7, 11, 12, 11, 7, 4, 0],
      },
      {
        number: 2,
        lines: [
          'Karivellūr amme śaraṇam',
          'Kolāthunāḍu māte śaraṇam',
          'Satyasvarūpiṇi śaraṇam',
          'Karuṇāsāgari śaraṇam',
        ],
        meaning:
          'Refuge in the Mother of Karivellur and Kolathunadu—embodiment of truth and boundless ocean of grace.',
        phoneticText:
          'Karivelloor amme sharanam, Kolaathunaadu maate sharanam, Satyasvaroopini sharanam, Karunaasaagari sharanam.',
        baseDurationMs: 8500,
        melodyPattern: [4, 7, 11, 12, 11, 7, 4, 2, 0],
      },
    ],
  },
  {
    id: 'deepa-stotram',
    title: 'Nilavilakku Deepa Stotram',
    sanskritTitle: 'शुभं करोति कल्याणम्',
    category: 'Morning Hymn',
    raga: 'Raga Madhyamavati',
    traditionNote:
      'Recited daily across Kerala homes as the brass nilavilakku is lit at dawn and dusk—inviting clarity, goodwill, and serenity.',
    droneBaseHz: 130.81,
    audioUrl: 'https://archive.org/download/ShubhamKarotimp38.63MB/Shubham%20Karoti%20(mp3,%208.63%20MB).mp3',
    audioSourceLabel: 'SUVRATSUT — Shubham Karoti',
    audioLicense: 'CC BY-ND 3.0',
    audioSourceUrl: 'https://archive.org/details/ShubhamKarotimp38.63MB',
    openAudioSearchQuery: 'shubham karoti deepa',
    verses: [
      {
        number: 1,
        lines: [
          'Śubhaṁ karoti kalyāṇam',
          'Ārogyaṁ dhanasampadaḥ',
          'Śatrubuddhi vināśāya',
          'Dīpajyotir namo’stu te',
        ],
        meaning:
          'Salutations to the sacred lamp-flame that brings auspiciousness, health, and abundance, and dissolves hostility and confusion within the mind.',
        phoneticText:
          'Shubham karoti kalyaanam, Aarogyam dhanasampadah, Shatrubuddhi vinaashaaya, Deepajyotir namostu te.',
        baseDurationMs: 9500,
        melodyPattern: [0, 2, 5, 7, 10, 7, 5, 2, 0],
      },
    ],
  },
  {
    id: 'mangala-aarathi',
    title: 'Karpoora Mangala Aarathi & Peace Prayer',
    sanskritTitle: 'लोकाः समस्ताः सुखिनो भवन्तु',
    category: 'Evening Aarathi',
    raga: 'Raga Madhyamavati',
    traditionNote:
      'Closing camphor aarathi prayer offered at the end of Kavu Deeparadhana and Friday evening satsangs, dedicating every blessing to universal peace.',
    droneBaseHz: 130.81,
    audioUrl: 'https://archive.org/download/jamendo-336234/01-1510134-Sujay%20Govindaraj-Om%20Jai%20Jagadish%20Hare%20_Aarti%20Song_.mp3',
    audioSourceLabel: 'Sujay Govindaraj — Om Jai Jagadish Hare (Aarti)',
    audioLicense: 'CC BY-NC-ND 3.0',
    audioSourceUrl: 'https://archive.org/details/jamendo-336234',
    openAudioSearchQuery: 'mangala aarti bhajan',
    verses: [
      {
        number: 1,
        lines: [
          'Om jaya jaya Muciloṭ māte',
          'Karuṇānidhe jagaddhātre',
          'Manjala kumkuma śobhāṅgi',
          'Karpūra maṅgala ārati te',
        ],
        meaning:
          'Victory to Mother Muchilot, treasure of mercy and sustainer of the universe—radiant with turmeric and vermilion, we wave this sacred camphor flame.',
        phoneticText:
          'Om jaya jaya Muchilot maate, Karunaanidhe jagaddhaatre, Manjala kumkuma shobhaangi, Karpoora mangala aarati te.',
        baseDurationMs: 9500,
        melodyPattern: [5, 7, 10, 12, 10, 7, 5, 2, 0],
      },
      {
        number: 2,
        lines: [
          'Lokāḥ samastāḥ sukhino bhavantu',
          'Sarve bhavantu sukhinaḥ',
          'Om śāntiḥ śāntiḥ śāntiḥ',
        ],
        meaning:
          'May all beings in all worlds be happy, peaceful, and free from sorrow. Om peace, peace, peace.',
        phoneticText:
          'Lokaah samastaah sukhino bhavantu, Sarve bhavantu sukhinah, Om shaantih shaantih shaantih.',
        baseDurationMs: 9000,
        melodyPattern: [7, 5, 2, 5, 7, 5, 2, 0, 0],
      },
    ],
  },
  {
    id: 'kolathunadu-thottam-pattu',
    title: 'Kolathunadu Thottam Pattu (Sacred Grove Chant)',
    sanskritTitle: 'കോലത്തുനാട് തോറ്റം പാട്ട്',
    category: 'Thottam Invocation',
    raga: 'Raga Madhyamavati',
    traditionNote:
      'Contemplative Theyyam thottam refrain evoking the dusk lighting of the brass nilavilakku inside sacred Malabar groves (kavus), chenda stillness, and ancestral blessing.',
    droneBaseHz: 130.81,
    audioUrl: 'https://archive.org/download/NeelamperoorPadayani/Ayyayya.mp3',
    audioSourceLabel: 'Neelamperoor Padayani — Ayyayya (Kerala Kavu)',
    audioLicense: 'Public Domain',
    audioSourceUrl: 'https://archive.org/details/NeelamperoorPadayani',
    openAudioSearchQuery: 'padayani kerala theyyam',
    verses: [
      {
        number: 1,
        lines: [
          'Kāvu tiruvilakku teliññu śaraṇam',
          'Kolāthunāḍu purayil vāzhuṁ amme',
          'Aruṇa paṭṭuṇṇuṁ tirumuḍi śobhe',
          'Amme bhagavatī pādaṁ namikkunnu',
        ],
        meaning:
          'As the sacred grove lamp shines brightly, we bow at the feet of the radiant Mother dwelling in Kolathunadu, adorned in crimson silk and solar crown.',
        phoneticText:
          'Kaavu tiruvilakku telinju sharanam, Kolaathunaadu purayil vaazhum amme, Aruna pattunnunnum tirumudi shobhe, Amme bhagavatee paadam namikkunnu.',
        baseDurationMs: 11000,
        melodyPattern: [0, 2, 5, 7, 5, 7, 10, 7, 5, 2, 0],
      },
      {
        number: 2,
        lines: [
          'Cheṇḍa kōluṅkaḷ śruti cheruṁ rātriyil',
          'Bhakta janangaḷuḍe hṛdayattil teḷiyuṁ',
          'Satyasvarūpiṇi śānti pradāyini',
          'Amme bhagavatī śaraṇam sadā',
        ],
        meaning:
          'In the sacred night resonant with temple drums, You shine within the hearts of devotees as pure truth and peace. We take eternal refuge in You, Mother.',
        phoneticText:
          'Chenda kolunkal shruti cherum raatriyil, Bhakta janangalude hridayattil teliyum, Satyasvaroopini shaanti pradaayini, Amme bhagavatee sharanam sadaa.',
        baseDurationMs: 11000,
        melodyPattern: [5, 7, 10, 12, 10, 7, 5, 2, 5, 2, 0],
      },
      {
        number: 3,
        lines: [
          'Annadāna puṇyam nirayuṁ muṟṟattu',
          'Karuṇakaṭākṣaṁ pozhiyuṁ māte',
          'Ārogya saubhāgya śānti tarēṇame',
          'Om śrī bhagavatyai namaḥ',
        ],
        meaning:
          'Upon the sacred courtyard filled with the grace of Annadanam, shower Your compassionate glance and grant health, harmony, and quiet peace.',
        phoneticText:
          'Annadaana punyam nirayum murrattu, Karunakataaksham pozhiyum maate, Aarogya saubhaagya shaanti tarename, Om shree bhagavatyai namah.',
        baseDurationMs: 10500,
        melodyPattern: [7, 5, 2, 5, 7, 5, 2, 0, 2, 0],
      },
    ],
  },
  {
    id: 'harivarasanam-ashtakam',
    title: 'Harivarasanam & Saranam Hymn',
    sanskritTitle: 'हरिवरासनं विश्वमोहनम्',
    category: 'Evening Aarathi',
    raga: 'Raga Madhyamavati',
    traditionNote:
      'Revered Sabarimala closing lullaby composed by Kambankudi Kulathu Sastrikal alongside the evening Dharma Sastha Dhyana Sloka for peaceful nightly listening.',
    droneBaseHz: 146.83,
    openAudioSearchQuery: 'harivarasanam ayyappa',
    verses: [
      {
        number: 1,
        lines: [
          'Harivarāsanaṁ viśvamohanaṁ',
          'Haridadhīśvaraṁ ārādhyapādukam',
          'Arivimardanaṁ nityanartanaṁ',
          'Hariharātmajaṁ devam āśraye',
        ],
        meaning:
          'I take refuge in Lord Hariharatmaja, seated on the cosmic throne, enchanting the universe, worshipped by all, vanquisher of inner enemies, serene in eternal dance.',
        phoneticText:
          'Harivaraasanam vishvamohanam, Haridadheeshvaram aaraadhyapaadukam, Arivimardanam nityanartanam, Hariharaatmajam devam aashraye.',
        baseDurationMs: 10500,
        melodyPattern: [0, 2, 5, 7, 10, 7, 5, 2, 0],
      },
      {
        number: 2,
        lines: [
          'Śaraṇakīrtanaṁ bhaktamānasaṁ',
          'Bharaṇalolupaṁ nartanālasam',
          'Aruṇabhāsuraṁ bhūtanāyakaṁ',
          'Hariharātmajaṁ devam āśraye',
        ],
        meaning:
          'Refuge in Him who delights in Saranam hymns and pure devotion, compassionate ruler of all beings, radiant like the morning dawn.',
        phoneticText:
          'Sharanakeertanam bhaktamaanasam, Bharanalolupam nartanaalasam, Arunabhaasuram bhootanaayakam, Hariharaatmajam devam aashraye.',
        baseDurationMs: 10500,
        melodyPattern: [5, 7, 10, 12, 10, 7, 5, 2, 0],
      },
      {
        number: 3,
        lines: [
          'Bhūtanātha sadānanda',
          'Sarvabhūta dayāpara',
          'Rakṣa rakṣa mahābāho',
          'Śāstre tubhyaṁ namo namaḥ',
        ],
        meaning:
          'O Lord of all beings, eternally blissful and compassionate to every creature — protect us, O mighty Dharma Sastha. Salutations again and again.',
        phoneticText:
          'Bhootanaatha sadaananda, Sarvabhoota dayaapara, Raksha raksha mahaabaaho, Shaastre tubhyam namo namah.',
        baseDurationMs: 10000,
        melodyPattern: [7, 5, 2, 5, 7, 10, 7, 5, 2, 0],
      },
    ],
  },
  {
    id: 'sopana-ashtapadi-sritakamala',
    title: 'Sopana Sangeetham: Śrita Kamala (Ashtapadi 2)',
    sanskritTitle: 'श्रितकमलाकुचमण्डल धृतकुण्डल',
    category: 'Sopana Sangeetham',
    raga: 'Raga Bhairavi (Sopana)',
    traditionNote:
      'Timeless Gita Govinda Ashtapadi traditionally sung on the sacred temple steps (sopanam) across Guruvayur, Ambalappuzha, and North Malabar shrines to the resonant pulse of the idakka.',
    droneBaseHz: 138.59, // C#3
    audioUrl: 'https://archive.org/download/JayadevaAshtapadiNamaSankeerthanamUdayalurKalyanaraman/Jayadeva%20Ashtapadi%20Nama%20Sankeerthanam%20Udayalur%20Kalyanaraman%20Part%201.mp3',
    audioSourceLabel: 'Udayalur Kalyanaraman — Jayadeva Ashtapadi',
    audioLicense: 'CC BY-NC-ND 3.0',
    audioSourceUrl: 'https://archive.org/details/JayadevaAshtapadiNamaSankeerthanamUdayalurKalyanaraman',
    openAudioSearchQuery: 'jayadeva ashtapadi gita govinda',
    verses: [
      {
        number: 1,
        lines: [
          'Śritakamalākuca maṇḍala dhṛtakuṇḍala e',
          'Kalitalalita vanamāla jaya jaya deva hare',
          'Dinamaṇimaṇḍala maṇḍana bhavakhaṇḍana e',
          'Munijanamānasa haṁsa jaya jaya deva hare',
        ],
        meaning:
          'Victory to Lord Hari adorned with forest garlands and radiant earrings, jewel of the solar sphere, destroyer of worldly sorrow, and the sacred swan gliding in the hearts of sages.',
        phoneticText:
          'Shritakamalaa kucha mandala dhritakundala ye, Kalitalalita vanamaalaa jaya jaya deva hare, Dinamanimandala mandana bhavakhandana ye, Munijanamaanasa hamsa jaya jaya deva hare.',
        baseDurationMs: 12000,
        melodyPattern: [0, 2, 3, 5, 7, 8, 7, 5, 3, 2, 0],
      },
      {
        number: 2,
        lines: [
          'Kāliya viṣadhara gañjana janarañjana e',
          'Yadukulanalina dineśa jaya jaya deva hare',
          'Madhumura naraka vināśana garuḍāsana e',
          'Surakula keli nidāna jaya jaya deva hare',
        ],
        meaning:
          'Victory to Krishna who subdued Kaliya, gladdened every devotee, shone as the dawn sun of the Yadu lineage, and rode Garuda to safeguard dharma.',
        phoneticText:
          'Kaaliya vishadhara ganjana janaranjana ye, Yadukulanalina dinesha jaya jaya deva hare, Madhumura naraka vinaashana garudaasana ye, Surakula keli nidaana jaya jaya deva hare.',
        baseDurationMs: 12000,
        melodyPattern: [5, 7, 8, 10, 12, 10, 8, 7, 5, 3, 0],
      },
      {
        number: 3,
        lines: [
          'Amala kamaladala locana bhavamocana e',
          'Tribhuvana bhavana nidhāna jaya jaya deva hare',
          'Śrī Jayadeva kaveridaṁ kurute mudam',
          'Maṅgalam ujjvala gītaṁ jaya jaya deva hare',
        ],
        meaning:
          'O lotus-eyed liberator of the three worlds—may this luminous auspicious song composed by poet Jayadeva fill every heart with serene joy.',
        phoneticText:
          'Amala kamaladala lochana bhavamochana ye, Tribhuvana bhavana nidhaana jaya jaya deva hare, Shree Jayadeva kaveridam kurute mudam, Mangalam ujjvala geetam jaya jaya deva hare.',
        baseDurationMs: 11500,
        melodyPattern: [7, 8, 7, 5, 3, 5, 7, 5, 2, 0, 0],
      },
    ],
  },
  {
    id: 'sopana-chandana-charchita',
    title: 'Sopana Sangeetham: Chandana Charchita',
    sanskritTitle: 'चन्दनचर्चित नीलकलेबर',
    category: 'Sopana Sangeetham',
    raga: 'Raga Kalyani (Sopana)',
    traditionNote:
      'Iconic temple-step rendition in graceful slow-tempo Sopana style accompanied by soft idakka swells, celebrating Sri Krishna adorned in fragrant sandal paste and yellow silk.',
    droneBaseHz: 146.83, // D3
    openAudioSearchQuery: 'chandana charchita ashtapadi',
    verses: [
      {
        number: 1,
        lines: [
          'Candana carcita nīla kalebara',
          'Pītavasana vanamālī',
          'Keli calan maṇi kuṇḍala maṇḍita',
          'Gaṇḍayuga smita śālī',
        ],
        meaning:
          'Adorned in cool sandalwood paste over his twilight-blue form, draped in golden silk and wildflower garlands, radiant with a gentle smile and swaying jewelled earrings.',
        phoneticText:
          'Chandana charchita neela kalebara, Peetavasana vanamaalee, Keli chalan mani kundala mandita, Gandayuga smita shaalee.',
        baseDurationMs: 11500,
        melodyPattern: [0, 2, 4, 6, 7, 9, 11, 12, 9, 7, 4, 2],
      },
      {
        number: 2,
        lines: [
          'Haririha mugdha vadhū nikare',
          'Vilāsini vilasati kelipare',
          'Rāse harim iha vihita vilāsaṁ',
          'Smara ti mano mama kṛta parihāsam',
        ],
        meaning:
          'Here in the serene grove of Vrindavan, Lord Hari moves gracefully among devotees—my mind remembers His joyful compassion and radiant presence.',
        phoneticText:
          'Haririha mugdha vadhoo nikare, Vilaasini vilasati kelipare, Raase harim iha vihita vilaasam, Smarati mano mama krita parihaasam.',
        baseDurationMs: 11500,
        melodyPattern: [7, 9, 11, 12, 11, 9, 7, 6, 4, 2, 0],
      },
    ],
  },
  {
    id: 'sopana-narayaneeyam-invocation',
    title: 'Sopana Sangeetham: Narayaneeyam (Sāndra-Ānanda)',
    sanskritTitle: 'सान्द्रानन्दावबोधात्मकम्',
    category: 'Sopana Sangeetham',
    raga: 'Raga Mohanam (Sopana)',
    traditionNote:
      'Opening Dasakam of Melpathur Narayana Bhattathiri’s Narayaneeyam, chanted reverently across Guruvayur and Kerala temples as a prayer for health, peace, and devotion.',
    droneBaseHz: 130.81, // C3
    audioUrl: 'https://archive.org/download/narayaneeyam-recital/001-Narayaneeyam.mp3',
    audioSourceLabel: 'Narayaneeyam Recital — Dashakam 1',
    audioLicense: 'CC BY-NC-ND 3.0',
    audioSourceUrl: 'https://archive.org/details/narayaneeyam-recital',
    openAudioSearchQuery: 'narayaneeyam dashakam',
    verses: [
      {
        number: 1,
        lines: [
          'Sāndrānandāvabodhātmakam anupamitaṁ',
          'Kāladeśāvadhibhyāṁ nirmuktaṁ nityamuktaṁ',
          'Nigamaśatasahasreṇa nirbhāsyamānam',
          'Bhāgyodreka-sthitānāṁ puraḥ',
        ],
        meaning:
          'Dense bliss and boundless awareness beyond time and space, eternally free, sung across a thousand scriptures—appearing effortlessly before those blessed with devotion.',
        phoneticText:
          'Saandraanandaavabodhaatmakam anupamitam, Kaaladeshaavadhibhyaam nirmuktam nityamuktam, Nigamashatasahasrena nirbhaasyamaanam, Bhaagyodreka sthitaanaam purah.',
        baseDurationMs: 12000,
        melodyPattern: [0, 2, 4, 7, 9, 12, 9, 7, 4, 2, 0],
      },
      {
        number: 2,
        lines: [
          'Aśeṣāṇāṁ bhūtānāṁ hṛdaya nilayam',
          'Guruvāyupureśaṁ bhajāmahe',
          'Ārogyaṁ ca saubhāgyaṁ śāntim ca',
          'Dehi me bhagavan narāyaṇa',
        ],
        meaning:
          'Residing inside the heart of every living being, O Lord of Guruvayur, we worship You—bless us with serene health, grace, and enduring peace.',
        phoneticText:
          'Asheshaanaam bhootaanaam hridaya nilayam, Guruvaayupuresham bhajaamahe, Aarogyam cha saubhaagyam shaantim cha, Dehi me bhagavan naaraayana.',
        baseDurationMs: 11500,
        melodyPattern: [4, 7, 9, 12, 9, 7, 4, 2, 4, 2, 0],
      },
    ],
  },
  {
    id: 'sopana-bilvashtakam',
    title: 'Sopana Sangeetham: Bilvashtakam (Shiva Step Chant)',
    sanskritTitle: 'त्रिदलं त्रिगुणाकारं त्रिनेत्रं च',
    category: 'Sopana Sangeetham',
    raga: 'Raga Kedaragowla',
    traditionNote:
      'Meditative Shaiva hymn sung at Vadakkunnathan, Vaikom, and Taliparamba Rajarajeshwara shrines during evening abhishekam and Vilakku Pooja.',
    droneBaseHz: 146.83, // D3
    audioUrl: 'https://archive.org/download/shiva-stotram/Shiva%20Stotram-H.A.%20Sastry%20and%20T.%20Uma%20Kameswari.mp3',
    audioSourceLabel: 'H.A. Sastry & T. Uma Kameswari — Shiva Stotram',
    audioLicense: 'Public Domain Mark',
    audioSourceUrl: 'https://archive.org/details/shiva-stotram',
    openAudioSearchQuery: 'bilvashtakam shiva stotram',
    verses: [
      {
        number: 1,
        lines: [
          'Tridalaṁ triguṇākāraṁ',
          'Trinetraṁ ca triyāyudham',
          'Trijanma pāpasaṁhāram',
          'Ekabilvaṁ śivārpaṇam',
        ],
        meaning:
          'Offering a single three-petaled koovalam (bilva) leaf—emblem of the three gunas and Lord Shiva’s three gracious eyes—clears lifetimes of sorrow.',
        phoneticText:
          'Tridalam trigunaakaaram, Trinetram cha triyaayudham, Trijanma paapasamhaaram, Ekabilvam shivaarpanam.',
        baseDurationMs: 10500,
        melodyPattern: [0, 2, 5, 7, 10, 7, 5, 4, 2, 0],
      },
      {
        number: 2,
        lines: [
          'Triśākhaiḥ bilvapatraiśca',
          'Accidraiḥ komalaiḥ śubhaiḥ',
          'Tava pūjāṁ kariṣyāmi',
          'Ekabilvaṁ śivārpaṇam',
        ],
        meaning:
          'With tender, unbroken, auspicious three-branched bilva leaves I offer humble worship unto You, Lord Mahadeva.',
        phoneticText:
          'Trishaakhaih bilvapatraishcha, Achidraih komalaih shubhaih, Tava poojaam karishyaami, Ekabilvam shivaarpanam.',
        baseDurationMs: 10500,
        melodyPattern: [5, 7, 10, 12, 10, 7, 5, 2, 0],
      },
    ],
  },
  {
    id: 'annapoorna-stotram-cherukunnu',
    title: 'Sri Annapoorna Stotram (Eternal Nourishment)',
    sanskritTitle: 'नित्यानन्दकरी वराभयकरी',
    category: 'Devi Stotram',
    raga: 'Raga Shankarabharanam',
    traditionNote:
      'Adi Shankaracharya’s radiant hymn to Goddess Annapoorneshwari, revered at Cherukunnu Annapoorneshwari Temple in Kannur for daily Annadanam and spiritual contentment.',
    droneBaseHz: 130.81, // C3
    audioUrl: 'https://archive.org/download/sri-lalitha-sahasranama-stotram-and-annapoorna-stotram/Sri%20Lalitha%20Sahasranama%20Stotram%20and%20Annapoorna%20Stotram.mp3',
    audioSourceLabel: 'Lalitha Sahasranama & Annapoorna Stotram',
    audioLicense: 'Public Domain Mark',
    audioSourceUrl: 'https://archive.org/details/sri-lalitha-sahasranama-stotram-and-annapoorna-stotram',
    openAudioSearchQuery: 'annapoorna stotram',
    verses: [
      {
        number: 1,
        lines: [
          'Nityānandakarī varābhayakarī',
          'Saundarya ratnākarī',
          'Nirdhūtākhila ghorapāvanakarī',
          'Pratyakṣa māheśvarī',
        ],
        meaning:
          'Giver of eternal bliss, boons, and fearlessness; ocean of graceful compassion and supreme Mother who purifies every corner of the heart.',
        phoneticText:
          'Nityaanandakaree varaabhayakaree, Saundarya ratnaakaree, Nirdhootaakhila ghorapaavanakaree, Pratyaksha maaheshvaree.',
        baseDurationMs: 11000,
        melodyPattern: [0, 2, 4, 5, 7, 9, 11, 12, 9, 7, 4, 0],
      },
      {
        number: 2,
        lines: [
          'Annapūrṇe sadāpūrṇe',
          'Śaṅkara prāṇavallabhe',
          'Jñānavairāgya siddhyarthaṁ',
          'Bhikṣāṁ dehi ca pārvati',
        ],
        meaning:
          'O Annapoorna, ever full and beloved of Shankara—grant us the alms of true wisdom, calm detachment, and abundance for all.',
        phoneticText:
          'Annapoorne sadaapoorne, Shankara praanavallabhe, Gnyaanavairaagya siddhyartham, Bhikshaam dehi cha paarvati.',
        baseDurationMs: 10500,
        melodyPattern: [7, 9, 11, 12, 11, 9, 7, 5, 4, 2, 0],
      },
    ],
  },
  {
    id: 'muthappan-vellattam-invocation',
    title: 'Parassinikadavu Sree Muthappan Thottam',
    sanskritTitle: 'ശ്രീ മുത്തപ്പൻ ശരണം · പറശ്ശിനി മടപ്പുര',
    category: 'Kavu Hymn',
    raga: 'Raga Malabar Bhairavi',
    traditionNote:
      'Heartfelt invocation honouring Sree Muthappan of Parassinikadavu Madappura along the Valapattanam riverbank—guardian of fairness, simplicity, and universal Annadanam.',
    droneBaseHz: 138.59, // C#3
    openAudioSearchQuery: 'muthappan thottam malabar',
    verses: [
      {
        number: 1,
        lines: [
          'Śrī Muttappā śaraṇaṁ nāyaka',
          'Valapaṭṭaṇa nadi tīra vāsā',
          'Thiruvappana veḷḷāṭṭa rūpā',
          'Dīnajanapriya kāvaṇaṁ nāyaka',
        ],
        meaning:
          'Refuge in Lord Sree Muthappan dwelling beside the calm Valapattanam river—radiant as Thiruvappana and Vellattam, welcoming every soul without distinction.',
        phoneticText:
          'Shree Muthappaa sharanam naayaka, Valapattana nadi teera vaasaa, Thiruvappana vellaatta roopaa, Deenajanapriya kaavanam naayaka.',
        baseDurationMs: 11000,
        melodyPattern: [0, 3, 5, 7, 8, 7, 5, 3, 2, 0],
      },
      {
        number: 2,
        lines: [
          'Ayyankara vāzhunna bālaka',
          'Cāpabāṇadhara dharmapālaka',
          'Parāśini maṭappura jyotirūpa',
          'Rakṣa rakṣa śrī muttappā śaraṇam',
        ],
        meaning:
          'Divine child cherished at Ayyankara, bow-bearing protector of justice, steady lamp glowing at Parassini Madappura—shelter and guide us in truth.',
        phoneticText:
          'Ayyankara vaazhunna baalaka, Chaapabaanadhara dharmapaalaka, Paraashini madappura jyotiroopa, Raksha raksha shree muttappaa sharanam.',
        baseDurationMs: 11000,
        melodyPattern: [5, 7, 10, 8, 7, 5, 3, 2, 0, 0],
      },
    ],
  },
  {
    id: 'subrahmanya-dhyanam-payyanur',
    title: 'Payyanur Sree Subrahmanya Dhyanam',
    sanskritTitle: 'ॐ शरवणभवाय नमः · षडाननं कुङ्कुम',
    category: 'Morning Hymn',
    raga: 'Raga Hamsadhwani',
    traditionNote:
      'Bright morning hymn in auspicious Hamsadhwani dedicated to Lord Subrahmanya Swamy—honoured at Payyanur Subrahmanya Kshetram (Palani of Kerala) and Haripad.',
    droneBaseHz: 146.83, // D3
    openAudioSearchQuery: 'subrahmanya stotram shanmukha',
    verses: [
      {
        number: 1,
        lines: [
          'Ṣaḍānanaṁ kuṅkuma raktavarṇaṁ',
          'Mahāmatiṁ divya mayūra vāhanam',
          'Rudrasya sūnuṁ surasainyanāthaṁ',
          'Guham sadāhaṁ śaraṇaṁ prapadye',
        ],
        meaning:
          'Six-faced Lord radiant as dawn vermilion, endowed with luminous wisdom and riding the divine peacock—I take constant refuge in Guha.',
        phoneticText:
          'Shadaananam kunkuma raktavarnam, Mahaamatim divya mayoora vaahanam, Rudrasya soonum surasainyanaatham, Guham sadaaham sharanam prapadye.',
        baseDurationMs: 10500,
        melodyPattern: [0, 2, 4, 7, 11, 12, 11, 7, 4, 2, 0],
      },
      {
        number: 2,
        lines: [
          'Om Śaravaṇabhavāya namaḥ',
          'Jñānaśaktidhara kārtikeya',
          'Payyanūr vāsā skanda nāyaka',
          'Maṅgalaṁ kuru bhaktavatsala',
        ],
        meaning:
          'Salutations to Saravanabhava holding the spear of wisdom—Lord residing in Payyanur, bestow courage, clarity, and grace upon every devotee.',
        phoneticText:
          'Om Sharavanabhavaaya namah, Gnyaanashaktidhara kaartikeya, Payyanoor vaasaa skanda naayaka, Mangalam kuru bhaktavatsala.',
        baseDurationMs: 10000,
        melodyPattern: [4, 7, 11, 12, 11, 7, 4, 2, 0],
      },
    ],
  },
  {
    id: 'lingashtakam-taliparamba',
    title: 'Sri Lingashtakam (Rajarajeshwara Sandhya)',
    sanskritTitle: 'ब्रह्ममुरारि सुरार्चित लिङ्गम्',
    category: 'Dhyana Sloka',
    raga: 'Raga Madhyamavati',
    traditionNote:
      'Classic dusk prayer recited across Taliparamba Rajarajeshwara, Thiruvillamkunnu, and Kerala Shiva kshetrams during Pradosham and Athazha Pooja.',
    droneBaseHz: 130.81, // C3
    openAudioSearchQuery: 'lingashtakam shiva stotram',
    verses: [
      {
        number: 1,
        lines: [
          'Brahmamurāri surārcita liṅgaṁ',
          'Nirmalabhāsita śobhita liṅgam',
          'Janmaja duḥkha vināśaka liṅgaṁ',
          'Tat praṇamāmi sadāśiva liṅgam',
        ],
        meaning:
          'I bow before the serene Sadashiva Lingam worshipped by Brahma, Vishnu, and celestials—pure radiance that dissolves sorrow across lifetimes.',
        phoneticText:
          'Brahmamuraari suraarchita lingam, Nirmalabhaasita shobhita lingam, Janmaja duhkha vinaashaka lingam, Tat pranamaami sadaashiva lingam.',
        baseDurationMs: 10500,
        melodyPattern: [0, 2, 5, 7, 10, 7, 5, 2, 0],
      },
      {
        number: 2,
        lines: [
          'Devamuni pravarārcita liṅgaṁ',
          'Kāmadahana karuṇākara liṅgam',
          'Rāvaṇadarpa vināśana liṅgaṁ',
          'Tat praṇamāmi sadāśiva liṅgam',
        ],
        meaning:
          'Honoured by sages, ocean of mercy who humbles ego and grants calm steadiness—I bow humbly before the eternal Sadashiva Lingam.',
        phoneticText:
          'Devamuni pravaraarchita lingam, Kaamadahana karunaakara lingam, Raavanadarpa vinaashana lingam, Tat pranamaami sadaashiva lingam.',
        baseDurationMs: 10500,
        melodyPattern: [5, 7, 10, 12, 10, 7, 5, 2, 0],
      },
    ],
  },
];
