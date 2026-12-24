import type { ForumLanguage } from '../lib/firebase';
import { IMAGES } from './muchilotGuideData';

export type DevotionalMediaCategory =
  | 'Thottam Pattu & Stotrams'
  | 'Theyyam & Thirumudi'
  | 'Perumkaliyattam & Annadanam'
  | 'Devi Mahatmyam & Pan-India'
  | 'Malabar Kavu Heritage';

export interface DevotionalVideoItem {
  id: string;
  title: string;
  subtitle: string;
  category: DevotionalMediaCategory;
  language: ForumLanguage;
  linkedStotramId: string;
  visualImage: string;
  visualCaption: string;
  durationLabel: string;
  traditionCredit: string;
  description: string;
  youtubeSearchQuery: string;
  discussionPromptTitle: string;
  discussionPromptBody: string;
}

export const DEVOTIONAL_MEDIA_CATEGORIES: DevotionalMediaCategory[] = [
  'Thottam Pattu & Stotrams',
  'Theyyam & Thirumudi',
  'Perumkaliyattam & Annadanam',
  'Devi Mahatmyam & Pan-India',
  'Malabar Kavu Heritage',
];

export const DEVOTIONAL_VIDEO_LIBRARY: DevotionalVideoItem[] = [
  {
    id: 'vid-muchilot-thottam-darshan',
    title: 'Muchilot Bhagavathi Dhyanam — Twilight Kavu Darshan',
    subtitle: 'Living Thirumudi portrait & sacred Raga Madhyamavati invocation',
    category: 'Thottam Pattu & Stotrams',
    language: 'Malayalam',
    linkedStotramId: 'muchilot-thottam',
    visualImage: IMAGES.darshan,
    visualCaption: 'Muchilot Bhagavathi Theyyam · Crimson Thirumudi & Nilavilakku',
    durationLabel: '04:20 · 4 Stanzas',
    traditionCredit: 'North Malabar Kolathunadu Kavu Tradition',
    description:
      'Contemplate the radiant darshan of Muchilot Bhagavathi synchronized with evening invocation verses and multi-script lyrics across 12 Indian languages.',
    youtubeSearchQuery: 'Muchilot Bhagavathi Theyyam Thottam Pattu Karivellur Kannur',
    discussionPromptTitle: 'Reflections on Muchilot Bhagavathi Thottam Pattu',
    discussionPromptBody:
      'Amme Bhagavathi Saranam. Which verses or moments from the evening Thottam Pattu stay with your family long after Kaliyattam ends?',
  },
  {
    id: 'vid-arangu-deepam',
    title: 'Arangu, Chootu & Chenda — The Night of Kaliyattam',
    subtitle: 'Traditional courtyard ritual rhythms & Amme Saranam chorus',
    category: 'Theyyam & Thirumudi',
    language: 'Malayalam',
    linkedStotramId: 'amme-narayana',
    visualImage: IMAGES.theyyamArangu,
    visualCaption: 'Sacred Arangu Courtyard · Torches, Brass Lamps & Chenda Drums',
    durationLabel: '03:50 · Courtyard Chorus',
    traditionCredit: 'Vannan Kolakkaran & Malabar Percussion Lineage',
    description:
      'Step into the lamp-lit laterite courtyard where flickering chootu torches, rhythmic chenda drums, and quiet community reverence frame the sacred dawn appearance.',
    youtubeSearchQuery: 'Muchilot Bhagavathi Thirumudi Vellattam Kannur Kaliyattam',
    discussionPromptTitle: 'First memories of watching Thirumudi rise before dawn',
    discussionPromptBody:
      'Share your memories of waiting around the glowing torches as the circular Thirumudi is raised amidst chenda drums and collective devotion.',
  },
  {
    id: 'vid-malabar-kavu-dawn',
    title: 'Sacred Groves (Kavus) of Kannur & Kasaragod at Dawn',
    subtitle: 'Ancient banyan canopy, laterite shrines & Nilavilakku Deepa Stotram',
    category: 'Malabar Kavu Heritage',
    language: 'English',
    linkedStotramId: 'deepa-stotram',
    visualImage: IMAGES.kavuDawn,
    visualCaption: 'North Malabar Sacred Grove · Banyan Canopy & Morning Lamps',
    durationLabel: '03:15 · Architectural Study',
    traditionCredit: 'Kolathunadu Kavu Ecology & Heritage',
    description:
      'Explore the serene harmony of terracotta roofs, mossy laterite walls, ancient sacred trees, and morning brass oil lamps preserved across North Malabar Kavus.',
    youtubeSearchQuery: 'North Malabar Kavu sacred groves Kerala heritage documentary',
    discussionPromptTitle: 'Protecting sacred grove trees and ponds in our hometowns',
    discussionPromptBody:
      'How can Kavu committees and youth volunteers safeguard ancient trees, village ponds, and plastic-free courtyards during busy festival months?',
  },
  {
    id: 'vid-perumkaliyattam-annadanam',
    title: 'Perumkaliyattam Annadanam — The Shared Banana-Leaf Feast',
    subtitle: 'Mass communal hospitality & closing Mangala Aarathi peace prayer',
    category: 'Perumkaliyattam & Annadanam',
    language: 'Malayalam',
    linkedStotramId: 'mangala-aarathi',
    visualImage: IMAGES.annadanam,
    visualCaption: 'Perumkaliyattam Annadanam Hall · Brass Vessels & Banana Leaves',
    durationLabel: '04:05 · Community Film',
    traditionCredit: 'Karivellur, Kolacherry & Karingalam Volunteer Kitchens',
    description:
      'Honour the thousands of quiet volunteers who cook and serve warm meals day and night so every traveller leaves the Mother’s courtyard nourished and welcomed.',
    youtubeSearchQuery: 'Karivellur Perumkaliyattam Annadanam Kerala festival',
    discussionPromptTitle: 'Stories of volunteering in the Perumkaliyattam Annadanam kitchen',
    discussionPromptBody:
      'Amme Saranam. Share your experiences chopping vegetables, serving payasam, or welcoming strangers during a Perumkaliyattam feast.',
  },
  {
    id: 'vid-kavu-offerings',
    title: 'Chethi, Manjal & Kumkumam — Home & Kavu Offerings',
    subtitle: 'Simple devotional offerings paired with Sarvamangala Mangalye',
    category: 'Thottam Pattu & Stotrams',
    language: 'English',
    linkedStotramId: 'sarvamangala-mangalye',
    visualImage: IMAGES.kavuOfferings,
    visualCaption: 'Kavu Offerings · Brass Uruli, Red Hibiscus, Manjal & Palm-Leaf Manuscript',
    durationLabel: '03:40 · Offering Study',
    traditionCredit: 'Malabar Household & Kavu Practice',
    description:
      'A gentle guide to traditional humble offerings—brass lamp, fresh red chethi and hibiscus blossoms, turmeric, vermilion, rice grains, and coconut.',
    youtubeSearchQuery: 'Sarvamangala Mangalye Kerala Devi temple evening prayer',
    discussionPromptTitle: 'Keeping a simple Friday lamp & flower offering at home',
    discussionPromptBody:
      'How does your household prepare the brass nilavilakku and simple flowers on Tuesday or Friday evenings?',
  },
  {
    id: 'vid-ya-devi-pan-india',
    title: 'Ya Devi Sarvabhuteshu — Universal Hymn to the Mother',
    subtitle: 'Connecting North Malabar Bhagavathi devotion with pan-India Shakti hymns',
    category: 'Devi Mahatmyam & Pan-India',
    language: 'Hindi',
    linkedStotramId: 'ya-devi-sarvabhuteshu',
    visualImage: IMAGES.darshan,
    visualCaption: 'Universal Shakti · Devi Mahatmyam Across 12 Languages',
    durationLabel: '04:45 · Classical Hymn',
    traditionCredit: 'Markandeya Purana · Devi Mahatmyam Lineage',
    description:
      'Recite the serene five-verse Ya Devi Sarvabhuteshu in Devanagari, Malayalam, Tamil, Kannada, Telugu, Bengali, Odia, Gujarati, Gurmukhi, or IAST scripts.',
    youtubeSearchQuery: 'Ya Devi Sarvabhuteshu classical devotional chant',
    discussionPromptTitle: 'Connecting Muchilot Bhagavathi with Devi traditions across India',
    discussionPromptBody:
      'From Kali in Bengal to Chamundeshwari in Karnataka and Bhagavathi in Malabar—how do these traditions illuminate one compassionate Mother?',
  },
  {
    id: 'vid-aigiri-nandini',
    title: 'Aigiri Nandini — Navaratri Evening Chorus',
    subtitle: 'Fearless Shakti praise uniting families across languages',
    category: 'Devi Mahatmyam & Pan-India',
    language: 'Tamil',
    linkedStotramId: 'aigiri-nandini',
    visualImage: IMAGES.theyyamArangu,
    visualCaption: 'Navaratri Sandhya · Lamp-lit Courtyards & Collective Singing',
    durationLabel: '04:15 · Rhythmic Hymn',
    traditionCredit: 'South Indian Classical Bhakti Tradition',
    description:
      'Join rhythmic group recitation of Mahishasuramardini excerpts during Navaratri nights and Friday evening satsangs.',
    youtubeSearchQuery: 'Aigiri Nandini Mahishasuramardini traditional chorus',
    discussionPromptTitle: 'Favourite Devi bhajans sung during Navaratri & Friday satsangs',
    discussionPromptBody:
      'Share the songs and ragas your family or local community gathers to sing during Navaratri.',
  },
];

export function buildYouTubeSearchUrl(searchQuery: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(searchQuery)}`;
}
