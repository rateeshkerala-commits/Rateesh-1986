import type {
  ForumLanguage,
  ForumSection,
  PledgeRole,
  PoojaOfferingType,
  PoojaRitualType,
  PoojaStage,
  PoojaStatus,
  SangamRegion,
} from '../lib/firebase';

export const IMAGES = {
  darshan: '/src/assets/images/muchilot_bhagavathi_darshan_1797997589725.jpg',
  kavuDawn: '/src/assets/images/malabar_kavu_dawn_1797997589211.jpg',
  theyyamArangu: '/src/assets/images/theyyam_deepa_arangu_1797997588898.jpg',
  kavuOfferings: '/src/assets/images/kavu_pooja_offerings_1797997589843.jpg',
  annadanam: '/src/assets/images/perumkaliyattam_annadanam_1797997591834.jpg',
} as const;

// Display label bridges so existing Firestore security rules and enum keys stay 100% intact
export const FORUM_SECTION_LABELS: Record<ForumSection, string> = {
  'Start here': 'Start here',
  'Stories and symbolism': 'Thottam & symbolism',
  'Pilgrimage help': 'Kavu visit & Perumkaliyattam',
  'Shrines and festivals': 'Kavus & Kaliyattam',
  'Bhajans and music': 'Thottam Pattu & chenda',
  'Seva corner': 'Annadanam & seva',
  Languages: 'Languages',
  'Ask a guru swami': 'Ask a Karnavar / elder',
};

export const PLEDGE_ROLE_LABELS: Record<PledgeRole, string> = {
  Devotee: 'Devotee',
  Guruswami: 'Kavu Elder / Karnavar',
  'Mandalam Coordinator': 'Kavu Committee Member',
  'Seva Volunteer': 'Annadanam & Seva Volunteer',
};

export const POOJA_RITUAL_LABELS: Record<PoojaRitualType, string> = {
  'Bhajan Sandhya': 'Thottam & Devi Sandhya',
  Deeparadhana: 'Kavu Deeparadhana',
  'Neyyabhishekam Meditation': 'Manjal & Kumkumam Dhyanam',
  Harivarasanam: 'Devi Mahatmyam Parayanam',
  '108 Saranaghosham': '108 Amme Saranam Chorus',
};

export const POOJA_STAGE_LABELS: Record<PoojaStage, string> = {
  Dhyanam: 'Dhyanam',
  Deeparadhana: 'Deeparadhana',
  Pushpanjali: 'Chethi Pushpanjali',
  'Bhajan Chorus': 'Thottam Chorus',
  Harivarasanam: 'Mangala Aarathi',
};

export interface LifeStage {
  stage: number;
  title: string;
  summary: string;
  detail: string;
  place: string;
}

export const LIFE_STAGES: LifeStage[] = [
  {
    stage: 1,
    title: 'Divine Birth & Sacred Scholarship',
    place: 'Manakkattu / Rayaramangalam, Kannur',
    summary: 'A radiant daughter born to a scholarly Brahmin household in Kolathunadu.',
    detail:
      'In many Thottam Pattu tellings, the goddess first lived as an exceptionally gifted young woman born into a learned Brahmin house near Karivellur and Rayaramangalam in North Malabar. Tradition holds she was deeply devoted to the Vedas, philosophy, and Lord Shiva from childhood.',
  },
  {
    stage: 2,
    title: 'The Sacred Debate & Triumph of Wisdom',
    place: 'Rayaramangalam Temple Assembly',
    summary: 'Outshining learned scholars in philosophical disputation.',
    detail:
      'When proud scholars assembled to test her learning, she answered every subtle question on dharma and scripture with effortless grace. Her clarity revealed that spiritual insight transcends status, age, or gender.',
  },
  {
    stage: 3,
    title: 'The Crucial Question & False Slander',
    place: 'Kolathunadu Scholarly Court',
    summary: 'A jealous rival twists her truthful answer into a false accusation.',
    detail:
      'Asked to name the greatest sorrow and the greatest joy in human experience, tradition tells that she spoke with fearless candour about childbirth and union. Out of envy at being defeated by a young woman, rivals accused her falsely of impropriety, leading to her painful exile from home.',
  },
  {
    stage: 4,
    title: 'Seeking Refuge at Rayaramangalam',
    place: 'Rayaramangalam Sanctum',
    summary: 'Standing pure before Lord Shiva amidst rejection and sorrow.',
    detail:
      'Cast out without cause, she travelled through Kolathunadu in quiet dignity, praying to Parameswaran (Lord Shiva) and the Mother Goddess. Tradition holds she vowed never to let falsehood tarnish her purity and resolved to surrender herself to the sacred fire.',
  },
  {
    stage: 5,
    title: 'The Fire Offering & the Humble Vaniya Craftsman',
    place: 'Near Karivellur / Muchilottu',
    summary: 'Calling for sesame oil from a humble oil-presser for her final offering.',
    detail:
      'At the threshold of the sacred pyre, she requested sesame oil to kindle the flames. In many tellings, a devout craftsman from the humble Vaniya (oil-presser) community stepped forward without hesitation and poured the oil he carried—and his vessel remained miraculously full.',
  },
  {
    stage: 6,
    title: 'Ascent in Radiant Flames as Muchilot Bhagavathi',
    place: 'Muchilottu Sacred Fire',
    summary: 'Entering the fire in spotless truth and rising as the presiding Mother Goddess.',
    detail:
      'Immersed in prayer to Shiva and Shakti, she stepped into the glowing fire and emerged transformed—radiant with crimson-and-gold divine lustre. Those who had doubted her bowed in remorse, and tradition holds Lord Shiva blessed her to protect the world as Muchilot Bhagavathi.',
  },
  {
    stage: 7,
    title: 'Grace Upon the Vaniya Lineage',
    place: 'Karivellur & Across Kolathunadu',
    summary: 'Choosing the humble home of the Vaniya devotee as her enduring seat.',
    detail:
      'Returning to the very community whose kindness honoured her in her darkest hour, she appeared in miraculous signs—making the oil lamp burn brightly and the sesame vessel overflow. Accepted as their presiding family goddess, her worship flourished from Karivellur across 108 Kavus in Kannur, Kasaragod, and neighbouring Malabar lands.',
  },
  {
    stage: 8,
    title: 'Eternal Living Presence in Theyyam & Perumkaliyattam',
    place: 'The Sacred Kavus of North Malabar',
    summary: 'Still walking the swept courtyard in crimson silk and towering thirumudi.',
    detail:
      'For devotees today, Muchilot Bhagavathi is not a distant story from the past. Every Kaliyattam season and Perumkaliyattam festival, she appears before her children in living Theyyam form—speaking tender counsel (vaithari), blessing families with turmeric (manjal) and vermilion (kumkumam), and welcoming every guest to the shared feast of Annadanam.',
  },
];

export const COMPANIONS = [
  {
    name: 'Vaniya / Maniyani Community Elders',
    role: 'Hereditary Custodians of the Kavus',
    description:
      'Devout families whose ancestor offered sesame oil in her hour of trial. Across North Malabar, they serve as Karnavars, temple committees, and hosts of grand Perumkaliyattam feasts welcoming every visitor without distinction.',
  },
  {
    name: 'Theyyam Kolakkaran (Vannan Tradition)',
    role: 'Sacred Ritual Performers',
    description:
      'Dedicated hereditary artists who observe strict vratham, fast, paint intricate mukhathezhuthu, sing the ancient Thottam Pattu, and carry the towering circular thirumudi so the Mother may bless her devotees directly. Specific caste roles vary respectfully across Kavus.',
  },
  {
    name: 'Lord Shiva (Parameswaran)',
    role: 'Source of Refuge & Blessing',
    description:
      'Central to Muchilot Bhagavathi’s origin lore at Rayaramangalam and Karivellur; tradition holds that her unwavering bhakti to Shiva transformed unjust suffering into radiant universal motherhood.',
  },
  {
    name: 'Sister Goddesses of Kolathunadu',
    role: 'Pulloor Kaali, Kannangat Bhagavathi & Others',
    description:
      'In North Malabar’s interconnected Kavu tradition, Muchilot Bhagavathi shares deep kinship with sister Bhagavathi deities celebrated during Kaliyattam and Perumkaliyattam seasons across Kannur and Kasaragod.',
  },
  {
    name: 'Chenda & Elathalam Ensembles',
    role: 'Sacred Percussionists',
    description:
      'Traditional musicians whose rhythmic chenda drums, veekku chenda, and bronze cymbals sustain the meditative ascent from evening Thottam to the awe-inspiring morning appearance of the Thirumudi.',
  },
];

export const SYMBOLISM_ROWS = [
  {
    character: 'Circular Thirumudi (Headgear)',
    meaning:
      'The radiant halo of cosmic sunlight, truth, and complete awareness. Crafted from arecanut-frond splints, crimson cloth, flowers, and gleaming brass accents, it crowns the deity like the rising sun.',
  },
  {
    character: 'Crimson Silk Attire (Udayada)',
    meaning:
      'Courage, vitality, righteous protection, and auspicious grace of Shakti—the colour of sacred vermilion (kumkumam) and glowing ember.',
  },
  {
    character: 'Mukhathezhuthu (Sacred Facial Art)',
    meaning:
      'Intricate patterns painted with natural pigments (manayola, turmeric, charcoal, rice paste), signifying the transcendence of personal ego into the living face of the Mother.',
  },
  {
    character: 'Overflowing Sesame Oil Vessel',
    meaning:
      'Unfailing compassion returned for a humble act of kindness. What is offered with a pure heart never diminishes; it multiplies as divine grace.',
  },
  {
    character: 'Chootu (Coconut-Leaf Torches)',
    meaning:
      'The light of truth dispelling slander, ignorance, and night—illuminating the swept laterite arangu courtyard with living warmth.',
  },
  {
    character: 'Brass Nilavilakku Oil Lamp',
    meaning:
      'Steady awareness rooted in the home and Kavu; the first flame kindled before Thottam Pattu begins and the quiet witness to every prayer.',
  },
  {
    character: 'Manjal & Kumkumam Prasadam',
    meaning:
      'Turmeric (healing, purity, earthy humility) and vermilion (vital strength and auspicious protection) placed lovingly in devotees’ palms.',
  },
  {
    character: 'Chethi & Red Hibiscus Flowers',
    meaning:
      'Simple village grove blossoms offered in total sincerity—reminding devotees that the Mother treasures devotion far above costly displays.',
  },
  {
    character: 'Thottam Pattu (Oral Sacred Song)',
    meaning:
      'Living scripture sung in Kolathunadu Malayalam, preserving history, moral courage, poetry, and invocation across generations.',
  },
  {
    character: 'Anklet (Chilanka) & Ritual Bells',
    meaning:
      'The rhythmic sound announcing that the Mother walks beside her children inside the very dust of ordinary village life.',
  },
  {
    character: 'Perumkaliyattam Annadanam',
    meaning:
      'Sharing warm meals on banana leaves across thousands of visitors without asking name or status—the supreme expression of Devi worship.',
  },
];

export const PREACHINGS_ROWS = [
  {
    teaching: 'Truth Stands Unshaken',
    meaning:
      'False accusation may wound for a moment, but steadfast honesty and inner purity outlast every slander.',
  },
  {
    teaching: 'Dignity of Humble Labour',
    meaning:
      'The Mother honoured the sesame oil-presser above proud scholars—teaching that honest work done with kindness is sacred worship.',
  },
  {
    teaching: 'Respect for Women’s Wisdom',
    meaning:
      'Muchilot Bhagavathi’s very story challenges arrogance and affirms the spiritual courage, intellect, and dignity of every woman.',
  },
  {
    teaching: 'One Family in the Kavu Courtyard',
    meaning:
      'When devotees stand shoulder to shoulder around the glowing torches and share the same banana-leaf feast, social walls dissolve.',
  },
  {
    teaching: 'Reverence for Sacred Groves',
    meaning:
      'Traditional Kavus protect ancient trees, water springs, and biodiversity—reminding us that Mother Nature and Mother Goddess are inseparable.',
  },
  {
    teaching: 'Generosity Through Annadanam',
    meaning:
      'No visitor leaves a Muchilot Kavu hungry; feeding another human being with warmth is the direct service of Amma.',
  },
  {
    teaching: 'Grace Through Living Art',
    meaning:
      'Music, painting, rhythm, and poetry in Theyyam turn the entire village into a sanctuary where art and prayer breathe as one.',
  },
  {
    teaching: 'Compassion Over Vengeance',
    meaning:
      'Though wronged, the goddess turns her fierce radiance toward protection, healing, and guiding repentant hearts back to dharma.',
  },
];

export interface SacredStep {
  number: number;
  group: 'Ritual Stages' | 'Sacred Adornments' | 'Kavu Ethics' | 'Community Seva';
  name: string;
  sanskritOrTerm: string;
  meaning: string;
}

export const EIGHTEEN_STEPS: SacredStep[] = [
  {
    number: 1,
    group: 'Ritual Stages',
    name: 'Kavu Shuddhi',
    sanskritOrTerm: 'Sacred Purification',
    meaning: 'Sweeping the red-earth courtyard, tending the grove, and preparing mind and space before lamps are lit.',
  },
  {
    number: 2,
    group: 'Ritual Stages',
    name: 'Nilavilakku Deepam',
    sanskritOrTerm: 'Kindling the First Lamp',
    meaning: 'Lighting the brass oil lamp from the sanctum flame to invoke steady awareness and peace.',
  },
  {
    number: 3,
    group: 'Ritual Stages',
    name: 'Thottam Pattu',
    sanskritOrTerm: 'Sacred Origin Song',
    meaning: 'Reciting the living oral scripture of Muchilot Bhagavathi’s life, courage, and grace as dusk deepens.',
  },
  {
    number: 4,
    group: 'Ritual Stages',
    name: 'Vellattam',
    sanskritOrTerm: 'Evening Invocation Dance',
    meaning: 'The serene twilight appearance before the full headgear is worn, blessing the courtyard with rhythmic poise.',
  },
  {
    number: 5,
    group: 'Ritual Stages',
    name: 'Thirumudi Dharana',
    sanskritOrTerm: 'Raising the Crown',
    meaning: 'Placing the towering circular crimson-and-gold headgear at the sacred hour before dawn amidst surging chenda beats.',
  },
  {
    number: 6,
    group: 'Sacred Adornments',
    name: 'Thirumudi',
    sanskritOrTerm: 'Solar Halo Crown',
    meaning: 'Hand-crafted circular crown adorned with red cloth, floral motifs, and brass mirrors symbolising boundless truth.',
  },
  {
    number: 7,
    group: 'Sacred Adornments',
    name: 'Mukhathezhuthu',
    sanskritOrTerm: 'Natural Pigment Art',
    meaning: 'Traditional turmeric, vermilion, charcoal, and rice-paste lines transforming the performer into the living icon.',
  },
  {
    number: 8,
    group: 'Sacred Adornments',
    name: 'Red Udayada',
    sanskritOrTerm: 'Crimson Ceremonial Silk',
    meaning: 'Deep vermilion vestments signifying protective Shakti, auspicious warmth, and fearless righteousness.',
  },
  {
    number: 9,
    group: 'Sacred Adornments',
    name: 'Chilanka',
    sanskritOrTerm: 'Sacred Anklets',
    meaning: 'Bronze bells encircling the ankles so every step on the swept courtyard echoes with prayer.',
  },
  {
    number: 10,
    group: 'Sacred Adornments',
    name: 'Chootu Torches',
    sanskritOrTerm: 'Coconut-Leaf Flames',
    meaning: 'Glowing torches held respectfully around the arangu, driving back darkness and honouring the fire sacrifice.',
  },
  {
    number: 11,
    group: 'Kavu Ethics',
    name: 'Satya (Truthfulness)',
    sanskritOrTerm: 'Unwavering Honesty',
    meaning: 'Speaking truth gently and standing firm against gossip, slander, or unfair judgement.',
  },
  {
    number: 12,
    group: 'Kavu Ethics',
    name: 'Humility & Respect',
    sanskritOrTerm: 'Vinaya',
    meaning: 'Honouring elders, artists, volunteers, and humble workers with equal warmth and gratitude.',
  },
  {
    number: 13,
    group: 'Kavu Ethics',
    name: 'Purity of Conduct',
    sanskritOrTerm: 'Vratham Shuddhi',
    meaning: 'Observing clean sattvic diet, calm speech, and restraint during Kaliyattam and Navaratri days.',
  },
  {
    number: 14,
    group: 'Kavu Ethics',
    name: 'Grove Ecology',
    sanskritOrTerm: 'Kavu Samrakshanam',
    meaning: 'Safeguarding ancient sacred trees, ponds, and plastic-free courtyards for generations to come.',
  },
  {
    number: 15,
    group: 'Community Seva',
    name: 'Annadanam',
    sanskritOrTerm: 'Sacred Shared Feast',
    meaning: 'Cooking and serving warm meals on banana leaves to every visitor without discrimination.',
  },
  {
    number: 16,
    group: 'Community Seva',
    name: 'Honouring Artisans',
    sanskritOrTerm: 'Kolakkaran Seva',
    meaning: 'Supporting hereditary Theyyam artists, drummers, and craftspeople who preserve North Malabar heritage.',
  },
  {
    number: 17,
    group: 'Community Seva',
    name: 'Family Counsel',
    sanskritOrTerm: 'Uriyadal & Prasadam',
    meaning: 'Receiving the Mother’s tender counsel, manjal, and kumkumam with an open and forgiving heart.',
  },
  {
    number: 18,
    group: 'Community Seva',
    name: 'Kavu Fellowship',
    sanskritOrTerm: 'Living Harmony',
    meaning: 'Carrying the light of Perumkaliyattam back into daily family life, compassion, and quiet neighbourhood care.',
  },
];

export const FIVE_SASTHA_TEMPLES = [
  {
    temple: 'Karivellur Muchilot Bhagavathi Kavu',
    place: 'Karivellur, Kannur district',
    stage: 'Adikavu (Origin Seat)',
    note: 'Revered in many tellings as the first ancestral Muchilot Kavu; host to historic Perumkaliyattam gatherings drawing devotees worldwide.',
  },
  {
    temple: 'Rayaramangalam Temple',
    place: 'Pilathara, Kannur district',
    stage: 'Seat of Wisdom & Refuge',
    note: 'Associated in Thottam Pattu tradition with the early scholarly disputation and the goddess’s deep prayer to Lord Shiva.',
  },
  {
    temple: 'Karingalam Muchilot Kavu',
    place: 'Karingalam, Kasaragod district',
    stage: 'Historic Northern Shrine',
    note: 'A deeply revered northern shrine celebrated for its traditional Kaliyattam, sacred grove ambience, and warm community Annadanam.',
  },
  {
    temple: 'Kolacherry Muchilot Bhagavathi Kavu',
    place: 'Kolacherry, Kannur district',
    stage: 'Living Perumkaliyattam Centre',
    note: 'Renowned across Kolathunadu for meticulously observed multi-day Perumkaliyattam rituals and vibrant chenda–thottam fellowship.',
  },
  {
    temple: 'Kunhimangalam & Kokkanisseri Kavus',
    place: 'Payyanur region, Kannur district',
    stage: 'Sister Sacred Groves',
    note: 'Cherished sister Kavus preserving quiet lamp-lit courtyards, ancient trees, and generations-old Vaniya devotee traditions.',
  },
  {
    temple: 'Kannapuram Muchilot Bhagavathi Kavu',
    place: 'Kannapuram, Kannur district',
    stage: 'Village Kavu Heritage',
    note: 'Known for serene evening lamp lighting, close-knit community stewardship, and traditional annual Kaliyattam observances.',
  },
  {
    temple: 'Panayal Muchilot Bhagavathi Kavu',
    place: 'Panayal, Kasaragod district',
    stage: 'Northern Kolathunadu Seat',
    note: 'Celebrated in the Kasaragod belt for warm hospitality, heartfelt Thottam recitals, and strong intergenerational participation.',
  },
  {
    temple: 'Azhikode & Valapattanam Region Kavus',
    place: 'Coastal Kannur district',
    stage: 'Coastal Sacred Groves',
    note: 'Historic coastal shrines uniting fisher, artisan, and Vaniya families in shared Devi devotion, lamps, and community feasts.',
  },
  {
    temple: 'Kanhangad & Nileshwaram Region Kavus',
    place: 'Central Kasaragod district',
    stage: 'Regional Kaliyattam Centres',
    note: 'Vibrant shrines bridging North Malabar Theyyam and neighbouring Tulunadu traditions through music, lamps, and Annadanam.',
  },
];

export interface KavuVazhipaduItem {
  name: string;
  malayalamTerm: string;
  occasion: string;
  meaning: string;
}

export const KAVU_VAZHIPADU_ITEMS: KavuVazhipaduItem[] = [
  {
    name: 'Sesame Oil Lamp (Ellu Thiri)',
    malayalamTerm: 'എള്ള് തിരി വിളക്ക്',
    occasion: 'Tuesdays, Fridays & Kaliyattam',
    meaning:
      'Recalls the humble Vaniya oil-presser whose sesame oil kindled the sacred fire; symbolises clarity, truth, and grace that never runs dry.',
  },
  {
    name: 'Chuttuvilakku (Courtyard Lamps)',
    malayalamTerm: 'ചുറ്റുവിളക്ക്',
    occasion: 'Annual Kaliyattam & Vrischikam',
    meaning:
      'Lighting rows of brass oil lamps around the sanctum walls to invoke peace, protection, and collective light for the entire village.',
  },
  {
    name: 'Red Chethi & Hibiscus Pushpanjali',
    malayalamTerm: 'ചെത്തി പുഷ്പാഞ്ജലി',
    occasion: 'Daily / Weekly Prayer',
    meaning:
      'Offering fresh local crimson blossoms in pure sincerity—honouring Shakti’s protective warmth without costly display.',
  },
  {
    name: 'Manjal & Kumkumam Archana',
    malayalamTerm: 'മഞ്ഞൾ കുങ്കുമ അർച്ചന',
    occasion: 'Navaratri & Fridays',
    meaning:
      'Offering turmeric and vermilion for family wellbeing, healing, and auspicious strength; prasadam is received gently in the right palm.',
  },
  {
    name: 'Payasam / Nivedyam Offering',
    malayalamTerm: 'പായസ നിവേദ്യം',
    occasion: 'Special Prayers & Festivals',
    meaning:
      'Sweet rice-and-jaggery offering prepared with devotion and shared lovingly with children, elders, and visitors in the courtyard.',
  },
  {
    name: 'Thottam & Vellattam Sponsorship',
    malayalamTerm: 'തോറ്റം / വെള്ളാട്ടം സമർപ്പണം',
    occasion: 'Kaliyattam Season',
    meaning:
      'Supporting the hereditary performers, drummers, and torchbearers who keep living oral scripture echoing across generations.',
  },
  {
    name: 'Annadanam Rice & Provisions',
    malayalamTerm: 'അന്നദാന സമർപ്പണം',
    occasion: 'Perumkaliyattam & Monthly Seva',
    meaning:
      'Contributing rice, vegetables, coconut, or kitchen service so every pilgrim receives a warm meal on a banana leaf with dignity.',
  },
  {
    name: 'Kavu Grove & Tree Care',
    malayalamTerm: 'കാവ് സംരക്ഷണ സേവ',
    occasion: 'Year-round / Edavam Monsoon',
    meaning:
      'Sweeping courtyards, clearing plastics, and planting native shade and flowering trees to safeguard the sacred grove ecology.',
  },
];

export interface TheyyamGlossaryItem {
  term: string;
  meaning: string;
}

export const THEYYAM_GLOSSARY: TheyyamGlossaryItem[] = [
  {
    term: 'Adikavu',
    meaning: 'The ancestral origin shrine of a lineage—traditionally Karivellur Muchilot Bhagavathi Kavu.',
  },
  {
    term: 'Arangu',
    meaning: 'The swept red-earth open courtyard of a Kavu where Thottam, Vellattam, and Theyyam take place.',
  },
  {
    term: 'Chootu',
    meaning: 'Bundle of dried coconut leaves lit as a handheld torch illuminating the night courtyard.',
  },
  {
    term: 'Chilanka',
    meaning: 'Bronze ankle bells whose cadence announces the Mother’s presence on the courtyard earth.',
  },
  {
    term: 'Elathalam',
    meaning: 'Small bronze hand cymbals keeping crisp rhythmic tala alongside the chenda drums.',
  },
  {
    term: 'Karnavar',
    meaning: 'Respected elder custodian guiding Kavu traditions, hospitality, and community consensus.',
  },
  {
    term: 'Kolakkaran',
    meaning: 'Hereditary ritual artist who prepares with fasting, pigment painting, and song to embody the deity.',
  },
  {
    term: 'Mukhathezhuthu',
    meaning: 'Sacred facial painting drawn with natural turmeric, vermilion, rice paste, and charcoal.',
  },
  {
    term: 'Perumkaliyattam',
    meaning: 'Grand multi-day festival held once every 12 or more years at major Kavus with vast Annadanam.',
  },
  {
    term: 'Thirumudi',
    meaning: 'Towering crimson-and-gold circular headgear worn during the dawn Theyyam appearance.',
  },
  {
    term: 'Thottam Pattu',
    meaning: 'Oral devotional song in Kolathunadu Malayalam recounting the deity’s life, trials, and grace.',
  },
  {
    term: 'Vaithari / Uriyadal',
    meaning: 'Tender words of counsel and blessing spoken by the Theyyam to families receiving prasadam.',
  },
];

export const KAVU_VISIT_ETIQUETTE = [
  {
    title: 'Dress Modestly & Comfortably',
    detail: 'Traditional kasavu, mundu, saree, or simple modest attire fits the serene warmth of village Kavus.',
  },
  {
    title: 'Leave Footwear Outside',
    detail: 'Remove footwear before stepping into the outer swept courtyard (arangu) and keep walkways clear.',
  },
  {
    title: 'Respect Torchbearers & Drummers',
    detail: 'Give generous space along the circular path so chootu torches, chenda players, and the Thirumudi move safely.',
  },
  {
    title: 'Mindful Photography',
    detail: 'Avoid bright flash photography or blocking elders’ view; follow local committee notices during sacred moments.',
  },
  {
    title: 'Accept Annadanam with Gratitude',
    detail: 'Sit humbly beside fellow travellers for the banana-leaf meal, take only what you can finish, and help keep halls tidy.',
  },
  {
    title: 'Keep Sacred Groves Plastic-Free',
    detail: 'Carry a reusable steel bottle and cloth bag to protect ancient trees, water springs, and birds inside the Kavu.',
  },
];

export const PILGRIMAGE_ROUTE_STOPS = [
  {
    name: 'Rayaramangalam (Pilathara)',
    role: 'Often recalled as the starting point of contemplation—honouring the scholar-devotee who answered every question with truth and humility.',
  },
  {
    name: 'Karivellur Muchilot Adikavu',
    role: 'The ancestral heart of Muchilot worship in northern Kannur, framed by laterite walls, ancient trees, and traditional lamp verandas.',
  },
  {
    name: 'Payyanur & Kokkanisseri Belt',
    role: 'Home to cherished sister Kavus where families gather for evening lamp lighting, Thottam recitals, and quiet seasonal offerings.',
  },
  {
    name: 'Karingalam & Panayal (Kasaragod)',
    role: 'Northern Malabar shrines carrying the same glowing flame of Muchilot Bhagavathi across rivers, hilltops, and coastal towns.',
  },
  {
    name: 'Kolacherry, Kannapuram & Vayaleri',
    role: 'Vibrant village Kavus celebrated for Kaliyattam nights, handcrafted Thirumudi artistry, and welcoming communal feasts.',
  },
  {
    name: 'Home Vilakku & Global Diaspora Gatherings',
    role: 'Wherever devotees light a brass lamp, chant “Amme Bhagavathi Saranam,” and serve a meal in kindness, the Mother’s courtyard stands open.',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Who is Muchilot Bhagavathi Amma?',
    a: 'Muchilot Bhagavathi is one of the most deeply loved Mother Goddesses of North Malabar (Kannur and Kasaragod, Kerala). Tradition honours her as a fearless, scholarly young woman falsely slandered and cast out, who entered sacred fire in spotless purity and rose as a radiant, compassionate goddess worshipped across more than a hundred Kavus.',
  },
  {
    q: 'Why is the circular headgear (Thirumudi) so iconic?',
    a: 'In Theyyam worship, the towering crimson-and-gold circular Thirumudi radiates like the sun—symbolising truth emerging victorious from darkness, complete cosmic awareness, and the protective grace of Shakti.',
  },
  {
    q: 'What is the difference between annual Kaliyattam and Perumkaliyattam?',
    a: 'Kaliyattam is the annual ritual season festival at a Kavu, while Perumkaliyattam is a rare, grand multi-day festival held once every 12 or more years (varying by shrine) featuring elaborate Theyyam appearances, ancient processions, and mass Annadanam serving tens of thousands of visitors.',
  },
  {
    q: 'What is Thottam Pattu?',
    a: 'Thottam Pattu is the sacred oral song sung in regional Kolathunadu Malayalam before the full Theyyam appearance. It narrates the goddess’s origin, honours her trials and virtues, and gently invokes her living presence into the courtyard.',
  },
  {
    q: 'Can anyone visit a Muchilot Kavu or pray at home?',
    a: 'Yes. Muchilot Kavus are celebrated for warm hospitality and Annadanam welcoming pilgrims of every background—simply dress modestly, follow local courtyard etiquette, and avoid flash photography during sacred moments unless invited. At home, lighting a brass lamp on Tuesdays or Fridays and chanting “Amme Bhagavathi Saranam” keeps devotion alive.',
  },
  {
    q: 'How does this guide handle variations in Thottam Pattu stories?',
    a: 'Across Kannur, Kasaragod, and Wayanad, oral traditions preserve slightly different details about family names, villages, and miracles. This archive uses respectful qualifiers such as “in many tellings” and “tradition holds” so living faith and regional scholarship remain in harmony.',
  },
];

export const UNITY_CHARTER_PRINCIPLES = [
  {
    number: '01',
    title: 'Truth & Fearless Compassion',
    description:
      'Standing for honesty, rejecting slander, and protecting the dignity of every person—especially those who speak quiet truth against pride.',
  },
  {
    number: '02',
    title: 'Honouring Humble Work & Artisans',
    description:
      'Remembering the Vaniya oil-presser and supporting hereditary Theyyam artists, drummers, and craftspeople who carry living scripture across centuries.',
  },
  {
    number: '03',
    title: 'Annadanam Without Barriers',
    description:
      'Preserving the North Malabar Kavu promise that every traveller receives a warm meal on a fresh banana leaf with dignity and open hearts.',
  },
  {
    number: '04',
    title: 'Protecting Sacred Groves (Kavus)',
    description:
      'Caring for ancient trees, village ponds, and plastic-free courtyards so both ecology and devotion flourish for future generations.',
  },
];

export const MOVEMENT_PILLARS = [
  {
    id: 'dharma',
    label: 'Pillar I · Satya & Light',
    title: 'Purity, Truth & Quiet Discipline',
    summary:
      'Devotion to Muchilot Bhagavathi invites sincerity of speech, simple living, and courage in the face of unfairness.',
    points: [
      'Lighting the evening nilavilakku at home, especially on Tuesdays and Fridays.',
      'Observing Navaratri and Kaliyattam days with cleanliness, calm reflection, and sattvic meals.',
      'Refusing gossip and nurturing patience, forgiveness, and clarity.',
    ],
  },
  {
    id: 'seva',
    label: 'Pillar II · Annadanam & Art',
    title: 'Shared Meals & Living Heritage',
    summary:
      'Every Perumkaliyattam glows with two inseparable offerings: feeding every guest generously and sustaining sacred ritual arts.',
    points: [
      'Volunteering at Kavu kitchens, water counters, and community Annadanam halls.',
      'Respecting and supporting Theyyam artists, Thottam singers, and chenda ensembles.',
      'Welcoming elders, families, and first-time visitors with Malabar warmth.',
    ],
  },
  {
    id: 'pilgrimage',
    label: 'Pillar III · Sacred Kavus',
    title: 'Preserving Kolathunadu Groves & Diaspora Unity',
    summary:
      'Linking devotees across Kannur, Kasaragod, Bengaluru, Mumbai, Chennai, the Gulf, and global communities around authentic Kavu lore.',
    points: [
      'Sharing verified Kaliyattam and Perumkaliyattam calendar updates responsibly.',
      'Practising zero-plastic, tree-respecting stewardship inside every sacred grove.',
      'Passing Thottam stories and Devi stotrams gently across 12 languages.',
    ],
  },
];

export interface CalendarEvent {
  season: string;
  window: string;
  significance: string;
  sevaSchedule: string;
  templeGuidance: string;
}

export const CALENDAR_EVENTS: CalendarEvent[] = [
  {
    season: 'Pathamudayam & Kaliyattam Opening',
    window: 'Thulam 10 (Late October)',
    significance: 'Traditional opening of the annual North Malabar Theyyam / Kaliyattam season across Kolathunadu.',
    sevaSchedule: 'Evening Deepam lighting, first Thottam Pattu recitals, and courtyard purification.',
    templeGuidance: 'Confirm individual Kavu festival dates locally, as each shrine observes its ancestral schedule.',
  },
  {
    season: 'Vrischikam & Karthika Vilakku',
    window: 'Vrischikam – Dhanu (Mid-Nov to Late Dec)',
    significance: 'Sacred lamp lighting across Kavus and households with special Bhagavathi archana and collective chanting.',
    sevaSchedule: 'Brass lamp rows around laterite walls, Devi Mahatmyam reading, and evening prasadam.',
    templeGuidance: 'Bring modest traditional attire and keep courtyard paths clear for torchbearers.',
  },
  {
    season: 'Perumkaliyattam Grand Festival',
    window: 'Typically Makaram – Meenam (Jan – Apr, periodic)',
    significance: 'Rare multi-day grand festival held once every 12+ years at major Muchilot Kavus featuring grand Thirumudi darshan.',
    sevaSchedule: 'Round-the-clock Annadanam feasts, medical aid, heritage exhibitions, and pilgrim guidance.',
    templeGuidance: 'Verify official Kavu committee schedules well ahead; plan eco-friendly travel and patience in crowds.',
  },
  {
    season: 'Navaratri & Vijayadashami',
    window: 'September – October (Ashwin / Kanni)',
    significance: 'Nine sacred nights honouring the Divine Mother as wisdom, courage, and victory of truth.',
    sevaSchedule: 'Daily Devi stotram recitation, children’s Vidyarambham, and sweet payasam offerings.',
    templeGuidance: 'Ideal season for families in the diaspora to host shared Thottam listening circles.',
  },
  {
    season: 'Edavam Closing & Sacred Grove Rest',
    window: 'Mid-May to June (Edavam)',
    significance: 'Graceful closing of annual Kaliyattam performances as monsoon rains replenish the sacred grove trees and ponds.',
    sevaSchedule: 'Sapling planting near shrine borders, grove clean-up, and monsoon study circles.',
    templeGuidance: 'Honour the monsoon quiet of the Kavus until Pathamudayam reopens the season.',
  },
];

export interface StarterMandalam {
  id: string;
  name: string;
  city: string;
  region: SangamRegion;
  guruswamiName: string;
  schedule: string;
  sevaFocus: string;
  memberCount: number;
  isReference: boolean;
}

export const STARTER_MANDALAMS: StarterMandalam[] = [
  {
    id: 'ref-karivellur',
    name: 'Karivellur Muchilot Kavu Seva Sangam',
    city: 'Karivellur, Kannur',
    region: 'Kerala',
    guruswamiName: 'Karnavar Madhavan Nair',
    schedule: 'Tuesdays & Fridays 6:30 PM · Kaliyattam Season Nights',
    sevaFocus: 'Perumkaliyattam Annadanam kitchens, sacred grove stewardship, and welcoming pilgrims.',
    memberCount: 164,
    isReference: true,
  },
  {
    id: 'ref-kolacherry',
    name: 'Kolacherry Bhagavathi Bhakta Samithi',
    city: 'Kolacherry, Kannur',
    region: 'Kerala',
    guruswamiName: 'Elder Kunhikrishnan',
    schedule: 'First Sunday 5:30 PM · Thottam Study & Lamp Lighting',
    sevaFocus: 'Supporting hereditary Theyyam artisan families and preserving oral Thottam Pattu lyrics.',
    memberCount: 118,
    isReference: true,
  },
  {
    id: 'ref-karingalam',
    name: 'Karingalam Muchilot Kavu Fellowship',
    city: 'Karingalam, Kasaragod',
    region: 'Kerala',
    guruswamiName: 'Elder Narayanan Kutty',
    schedule: 'Fridays 6:45 PM · Devi Mahatmyam & Deeparadhana',
    sevaFocus: 'Zero-plastic Kavu festivals, medicinal tree planting, and village elder support.',
    memberCount: 96,
    isReference: true,
  },
  {
    id: 'ref-bengaluru-malabar',
    name: 'Bengaluru North Malabar Muchilot Sangam',
    city: 'Bengaluru, Karnataka',
    region: 'Karnataka',
    guruswamiName: 'Coordinator Radhakrishnan',
    schedule: 'Saturdays 6:00 PM · Stotram & Family Satsang',
    sevaFocus: 'Connecting migrant families through Navaratri lamps, Annadanam drives, and Kaliyattam travel groups.',
    memberCount: 84,
    isReference: true,
  },
  {
    id: 'ref-chennai-devi',
    name: 'Chennai Kolathunadu Devi Fellowship',
    city: 'Chennai, Tamil Nadu',
    region: 'Tamil Nadu',
    guruswamiName: 'Coordinator Sumathi Amma',
    schedule: 'Fridays 7:00 PM · Lalitha & Devi Chorus',
    sevaFocus: 'Monthly community meals and bilingual Malayalam–Tamil Thottam discussions.',
    memberCount: 62,
    isReference: true,
  },
  {
    id: 'ref-global-diaspora',
    name: 'Global Muchilot Bhagavathi Parivar',
    city: 'Dubai / London / Austin (Online)',
    region: 'International',
    guruswamiName: 'Coordinator Suresh Babu',
    schedule: 'Sundays 10:00 AM IST · Live Global Deeparadhana',
    sevaFocus: 'Online Thottam Pattu sessions, children’s heritage stories, and remote support for home Kavus.',
    memberCount: 215,
    isReference: true,
  },
];

export interface StarterThread {
  id: string;
  authorName: string;
  section: ForumSection;
  language: ForumLanguage;
  title: string;
  body: string;
  sourceCitation: string;
  mediaType?: 'none' | 'song' | 'video';
  mediaUrl?: string;
  stotramId?: string;
  replyCount: number;
  createdAtLabel: string;
  isReference: boolean;
  sampleReplies: {
    id: string;
    authorName: string;
    body: string;
    sourceCitation: string;
  }[];
}

export const STARTER_THREADS: StarterThread[] = [
  {
    id: 'ref-welcome',
    authorName: 'Muchilot Sangam Editorial',
    section: 'Start here',
    language: 'English',
    title: 'Welcome to the Muchilot Bhagavathi Amma Devotee Community',
    body: 'Amme Bhagavathi Saranam. This respectful gathering connects devotees, Kavu elders, Theyyam artists, and families worldwide across 12 languages. Please share stories, Thottam meanings, Kaliyattam dates, and Annadanam memories with humility and warmth.',
    sourceCitation: 'North Malabar Kavu Unity Charter',
    replyCount: 2,
    createdAtLabel: 'Pinned Guide',
    isReference: true,
    sampleReplies: [
      {
        id: 'rep-1',
        authorName: 'Karnavar Madhavan Nair',
        body: 'May every visitor feel the same warmth here that awaits beneath the banyan trees of Karivellur during Perumkaliyattam. Respect every regional telling.',
        sourceCitation: 'Karivellur Adikavu Fellowship',
      },
      {
        id: 'rep-2',
        authorName: 'Ananya Menon (Bengaluru)',
        body: 'Grateful to have one serene space where younger generations away from Kannur can read and listen to the Mother’s story with clarity.',
        sourceCitation: '',
      },
    ],
  },
  {
    id: 'ref-malayalam-thottam',
    authorName: 'പയ്യന്നൂർ കാവു കൂട്ടായ്മ',
    section: 'Stories and symbolism',
    language: 'Malayalam',
    title: 'മുച്ചിലോട്ട് ഭഗവതിയുടെ തോറ്റംപാട്ടിലെ സത്യവും കരുണയും',
    body: 'അമ്മേ ഭഗവതി ശരണം. ഉത്തരമലബാറിലെ കാവുകളിൽ സന്ധ്യയ്ക്ക് വിളക്ക് തെളിയുമ്പോൾ മുഴങ്ങുന്ന തോറ്റംപാട്ടുകൾ വെറും പാട്ടുകളല്ല, സത്യത്തിനും അറിവിനും വിനയത്തിനും ഉള്ള ജീവിക്കുന്ന പ്രമാണങ്ങളാണ്. നിങ്ങളുടെ പ്രാദേശിക കാവിലെ തോറ്റംപാട്ട് ഓർമ്മകൾ പങ്കുവെക്കാം.',
    sourceCitation: 'Kolathunadu Thottam Pattu Oral Tradition',
    mediaType: 'song',
    stotramId: 'muchilot-thottam',
    replyCount: 1,
    createdAtLabel: 'Cultural Notes',
    isReference: true,
    sampleReplies: [
      {
        id: 'rep-ml-1',
        authorName: 'രമേശൻ കണ്ണൂർ',
        body: 'വെള്ളാട്ടവും തിരുമുടിയും അരങ്ങിൽ ഉയരുമ്പോൾ മനസ്സിനുണ്ടാകുന്ന ശാന്തത വാക്കുകളിൽ വിവരിക്കാനാവില്ല. അമ്മേ ശരണം!',
        sourceCitation: '',
      },
    ],
  },
  {
    id: 'ref-perumkaliyattam-guide',
    authorName: 'Kolacherry Heritage Desk',
    section: 'Pilgrimage help',
    language: 'English',
    title: 'Visiting Your First Perumkaliyattam: Etiquette, Attire & Timings',
    body: 'If you are travelling to Kannur or Kasaragod for a Perumkaliyattam for the first time: dress modestly, leave footwear respectfully outside the outer courtyard, avoid blocking torchbearers or drummers, and accept the Annadanam meal with gratitude.',
    sourceCitation: 'North Malabar Kavu Etiquette Guide',
    replyCount: 1,
    createdAtLabel: 'Visitor Help',
    isReference: true,
    sampleReplies: [
      {
        id: 'rep-pk-1',
        authorName: 'Deepa Nair (Dubai)',
        body: 'Also carry a reusable cloth bag and steel water bottle—many Kavus now keep their sacred groves completely plastic-free.',
        sourceCitation: '',
      },
    ],
  },
  {
    id: 'ref-annadanam-seva',
    authorName: 'Karingalam Seva Volunteers',
    section: 'Seva corner',
    language: 'English',
    title: 'Organising Zero-Plastic Banana-Leaf Annadanam & Sapling Drives',
    body: 'Sharing how our Kavu committee prepared meals for thousands using fresh banana leaves, brass vessels, and community sorting tables—plus planting native flowering trees (chethi, hibiscus, jasmine) around the outer grove.',
    sourceCitation: 'Karingalam Kavu Ecology Initiative',
    replyCount: 0,
    createdAtLabel: 'Seva Corner',
    isReference: true,
    sampleReplies: [],
  },
  {
    id: 'ref-tamil-devi',
    authorName: 'சென்னை தேவி அன்பர்கள்',
    section: 'Bhajans and music',
    language: 'Tamil',
    title: 'அம்மன் தோத்திரங்களும் முச்சிலோட்டு பகவதி வழிபாடும்',
    body: 'அம்மே பகவதி சரணம். வெள்ளிக்கிழமை மாலைகளில் விளக்கேற்றி தேவி ஸ்தோத்திரங்கள் மற்றும் மகிஷாசுர மர்த்தினி பாடல்களை கூட்டமாக பாடும் அனுபவங்களைப் பகிர்ந்து கொள்வோம்.',
    sourceCitation: 'Devi Bhakti Sampradayam',
    mediaType: 'song',
    stotramId: 'aigiri-nandini',
    replyCount: 0,
    createdAtLabel: 'Bhajan Notes',
    isReference: true,
    sampleReplies: [],
  },
  {
    id: 'ref-hindi-navaratri',
    authorName: 'उत्तर भारत देवी संगम',
    section: 'Languages',
    language: 'Hindi',
    title: 'उत्तर मालाबार की मुच्चिलोट भगवती और नवरात्रि साधना',
    body: 'अम्मे भगवति शरणम्। या देवी सर्वभूतेषु के भाव से केरल के पवित्र कावु परंपरा और तेय्यम आराधना को हिंदी भाषी भक्तों तक कैसे पहुँचाया जाए—आइए अपने विचार साझा करें।',
    sourceCitation: 'Devi Mahatmyam & Malabar Heritage',
    mediaType: 'song',
    stotramId: 'ya-devi-sarvabhuteshu',
    replyCount: 0,
    createdAtLabel: 'Cross-Language Circle',
    isReference: true,
    sampleReplies: [],
  },
  {
    id: 'ref-kannada-kavu',
    authorName: 'ಕಾಸರಗೋಡು - ಬೆಂಗಳೂರು ಭಕ್ತರು',
    section: 'Shrines and festivals',
    language: 'Kannada',
    title: 'ಕಾಸರಗೋಡು ಮತ್ತು ಕಣ್ಣೂರು ಮುಚ್ಚಿಲೋಟ್ ಕಾವಿನ ಪೆರುಂಕಳಿಯಾಟ್ಟಂ ಅನುಭವಗಳು',
    body: 'ಅಮ್ಮೇ ಭಗವತಿ ಶರಣಂ. ತುಳುನಾಡು ಮತ್ತು ಉತ್ತರ ಮಲಬಾರಿನ ದೈವಾರಾಧನೆ ಹಾಗೂ ತೆಯ್ಯಂ ಪರಂಪರೆಗಳ ನಡುವಿನ ಅಪೂರ್ವ ಆಧ್ಯಾತ್ಮಿಕ ಬಾಂಧವ್ಯದ ಕುರಿತು ಚರ್ಚಿಸೋಣ.',
    sourceCitation: 'Tulunadu – Kolathunadu Living Tradition',
    replyCount: 0,
    createdAtLabel: 'Regional Heritage',
    isReference: true,
    sampleReplies: [],
  },
  {
    id: 'ref-ask-elder',
    authorName: 'Devotee Question Circle',
    section: 'Ask a guru swami',
    language: 'English',
    title: 'How can families outside Kerala keep the Kavu spirit alive at home?',
    body: 'We live far from Kannur and can attend Kaliyattam only every few years. Which simple weekly home practices—lamp lighting, stotrams, or Annadanam—help children stay connected to Muchilot Bhagavathi Amma?',
    sourceCitation: 'Diaspora Family Query',
    replyCount: 1,
    createdAtLabel: 'Elder Q&A',
    isReference: true,
    sampleReplies: [
      {
        id: 'rep-el-1',
        authorName: 'Elder Kunhikrishnan',
        body: 'Light one small brass lamp on Friday evenings, tell one story of honesty and kindness, recite “Ya Devi Sarvabhuteshu,” and cook an extra meal to share with someone in need. The Mother dwells right there.',
        sourceCitation: 'Kolacherry Lineage Counsel',
      },
    ],
  },
  {
    id: 'ref-vazhipadu-guide',
    authorName: 'Payyanur Kavu Seva Circle',
    section: 'Pilgrimage help',
    language: 'English',
    title: 'Understanding Kavu Vazhipadukal: Ellu Thiri, Chethi & Annadanam',
    body: 'Devotees often ask which offering suits a first visit to a Muchilot Kavu. Tradition treasures simplicity: a sesame oil lamp (ellu thiri), fresh red chethi flowers, turmeric and vermilion (manjal & kumkumam), sweet payasam, or supporting the shared Annadanam kitchen.',
    sourceCitation: 'North Malabar Kavu Customs',
    replyCount: 1,
    createdAtLabel: 'Offerings Guide',
    isReference: true,
    sampleReplies: [
      {
        id: 'rep-vz-1',
        authorName: 'Sujatha Menon (Kannur)',
        body: 'In our family, sponsoring even a small sack of rice for Annadanam or lighting a brass lamp on Friday evening brings deep peace.',
        sourceCitation: '',
      },
    ],
  },
  {
    id: 'ref-chenda-thottam-rhythm',
    authorName: 'Kolathunadu Percussion Archive',
    section: 'Bhajans and music',
    language: 'English',
    title: 'How Veekku Chenda & Elathalam Carry the Night from Vellattam to Dawn',
    body: 'Watch how the rhythm breathes throughout a Kaliyattam night: gentle evening cadence during Thottam Pattu, steady pulse through twilight Vellattam, and a majestic crescendo before dawn when the crimson Thirumudi rises above the chootu torches.',
    sourceCitation: 'Theyyam Musical Heritage Notes',
    mediaType: 'song',
    stotramId: 'deepa-stotram',
    replyCount: 0,
    createdAtLabel: 'Music Notes',
    isReference: true,
    sampleReplies: [],
  },
];

export const KAVU_HOME_PRACTICES = [
  'Light the brass nilavilakku at dusk (especially Tuesdays & Fridays)',
  'Recite Amme Bhagavathi Saranam, Thottam Pattu, or a Devi sloka',
  'Offer fresh red chethi / hibiscus, turmeric (manjal), or kumkumam',
  'Keep speech honest, calm, and free of harsh gossip or slander',
  'Support Annadanam or share a warm meal with someone in need',
  'Honour hereditary Theyyam artists, drummers, and village elders',
];

export interface PoojaOfferingRecord {
  id: string;
  sessionId: string;
  authorId: string;
  authorName: string;
  offeringType: PoojaOfferingType;
  prayerLine: string;
  createdAtLabel: string;
}

export interface PoojaParticipantRecord {
  id: string;
  sessionId: string;
  userId: string;
  devoteeName: string;
  city: string;
  joinedAtLabel: string;
}

export interface PoojaSessionRecord {
  id: string;
  hostId: string;
  hostName: string;
  title: string;
  mandalamName: string;
  ritualType: PoojaRitualType;
  stotramId: string;
  language: ForumLanguage;
  status: PoojaStatus;
  currentStage: PoojaStage;
  participantCount: number;
  diyaCount: number;
  flowerCount: number;
  saranamCount: number;
  createdAtLabel: string;
  isReference: boolean;
  sampleOfferings?: PoojaOfferingRecord[];
  sampleParticipants?: PoojaParticipantRecord[];
}

export const STARTER_POOJA_SESSIONS: PoojaSessionRecord[] = [
  {
    id: 'ref-karivellur-deeparadhana',
    hostId: 'ref-host-karivellur',
    hostName: 'Karnavar Madhavan Nair',
    title: 'Evening Kavu Deeparadhana & Thottam Invocation',
    mandalamName: 'Karivellur Adikavu Online Courtyard',
    ritualType: 'Deeparadhana',
    stotramId: 'muchilot-thottam',
    language: 'Malayalam',
    status: 'live',
    currentStage: 'Deeparadhana',
    participantCount: 68,
    diyaCount: 142,
    flowerCount: 95,
    saranamCount: 318,
    createdAtLabel: 'Live Sanctuary',
    isReference: true,
    sampleOfferings: [
      {
        id: 'off-k1',
        sessionId: 'ref-karivellur-deeparadhana',
        authorId: 'u-k1',
        authorName: 'Sreejith (Kannur)',
        offeringType: 'diya',
        prayerLine: 'Amme Bhagavathi Saranam. Lit the brass lamp at dusk for peace in every home.',
        createdAtLabel: '2m ago',
      },
      {
        id: 'off-k2',
        sessionId: 'ref-karivellur-deeparadhana',
        authorId: 'u-k2',
        authorName: 'Lakshmi Nair (Kochi)',
        offeringType: 'flowers',
        prayerLine: 'Offering red chethi blossoms and turmeric at the Mother’s sacred feet.',
        createdAtLabel: '5m ago',
      },
    ],
    sampleParticipants: [
      {
        id: 'p-k1',
        sessionId: 'ref-karivellur-deeparadhana',
        userId: 'u-k1',
        devoteeName: 'Sreejith M',
        city: 'Kannur',
        joinedAtLabel: 'Online',
      },
      {
        id: 'p-k2',
        sessionId: 'ref-karivellur-deeparadhana',
        userId: 'u-k2',
        devoteeName: 'Lakshmi Nair',
        city: 'Kochi',
        joinedAtLabel: 'Online',
      },
      {
        id: 'p-k3',
        sessionId: 'ref-karivellur-deeparadhana',
        userId: 'u-k3',
        devoteeName: 'Pradeep K',
        city: 'Dubai',
        joinedAtLabel: 'Online',
      },
    ],
  },
  {
    id: 'ref-global-devi-chorus',
    hostId: 'ref-host-global',
    hostName: 'Sumathi Amma',
    title: 'Friday 108 Amme Saranam & Devi Mahatmyam Chorus',
    mandalamName: 'Global Muchilot Bhagavathi Parivar',
    ritualType: '108 Saranaghosham',
    stotramId: 'ya-devi-sarvabhuteshu',
    language: 'English',
    status: 'live',
    currentStage: 'Pushpanjali',
    participantCount: 47,
    diyaCount: 89,
    flowerCount: 124,
    saranamCount: 540,
    createdAtLabel: 'Live Gathering',
    isReference: true,
    sampleOfferings: [
      {
        id: 'off-g1',
        sessionId: 'ref-global-devi-chorus',
        authorId: 'u-g1',
        authorName: 'Meera & Family (London)',
        offeringType: 'camphor',
        prayerLine: 'Waving camphor aarathi from afar. May Amma bless our children with truth and courage.',
        createdAtLabel: '1m ago',
      },
    ],
    sampleParticipants: [
      {
        id: 'p-g1',
        sessionId: 'ref-global-devi-chorus',
        userId: 'u-g1',
        devoteeName: 'Meera Krishnan',
        city: 'London',
        joinedAtLabel: 'Online',
      },
      {
        id: 'p-g2',
        sessionId: 'ref-global-devi-chorus',
        userId: 'u-g2',
        devoteeName: 'Arvind Menon',
        city: 'Bengaluru',
        joinedAtLabel: 'Online',
      },
    ],
  },
];
