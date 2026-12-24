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
    | 'Evening Aarathi';
  raga: string;
  traditionNote: string;
  droneBaseHz: number;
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
];
