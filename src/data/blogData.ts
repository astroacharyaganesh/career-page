import mainDoorHeroImg from '../assets/images/vastu_main_door_1790322028938.jpg';
import familyHarmonyImg from '../assets/images/vastu_living_room_1790322098071.jpg';
import negativeEnergyImg from '../assets/images/vastu_puja_mandir_1790322009761.jpg';
import vastuRemediesImg from '../assets/images/vastu_jal_kosh_1790322168413.jpg';
import hanishPortraitImg from '../assets/images/regenerated_image_1787726256429.png';

export interface BlogTocItem {
  id: string;
  label: string;
}

export interface DirectionGuideItem {
  direction: string;
  verdict: string;
  summary: string;
}

export interface EntranceDiagnosticOption {
  id: 'north-ne' | 'east' | 'south-sw' | 'west-nw';
  label: string;
  nature: string;
  planetaryInfluence: string;
  guidance: string;
  recommendedServiceLabel: string;
  recommendedServiceHref: string;
}

export interface HighConversionDestination {
  title: string;
  subtitle: string;
  ctaLabel: string;
  href: string;
  tag: string;
  external?: boolean;
}

export interface BlogFaqItem {
  question: string;
  answer: string;
}

export interface RelatedBlogItem {
  title: string;
  category: string;
  excerpt: string;
  author: string;
  image: string;
  imageAlt: string;
  href: string;
}

export const MAIN_DOOR_BLOG_META = {
  slug: '/blogs/main-door-vastu/',
  category: 'VASTU',
  title: 'Main Door Vastu: Entrance Direction, Placement & Remedies',
  deck: 'Main Door Vastu guide covering entrance direction, placement, design, common concerns and practical remedies.',
  authorName: 'Hanish Bagga',
  authorRole: 'Founder & Director at Acharya Ganesh',
  authorBio:
    '17+ years of experience in Vedic Astrology, Astro-Vastu, and Lal Kitab — guiding clients toward clarity in career, marriage, health, and prosperity.',
  authorImage: hanishPortraitImg,
  authorProfileHref: 'https://acharyaganesh.com/about-us',
  publishedDate: '17th November 2026',
  readTime: '5 mins read',
  heroImage: mainDoorHeroImg,
  heroImageAlt: 'Grand carved wooden Indian main entrance with marigold toran and auspicious morning light',
  heroBannerText: 'Vastu for Main Entrance'
};

export const MAIN_DOOR_TOC: BlogTocItem[] = [
  { id: 'intro', label: 'Main Door Vastu: A Practical Guide to Your Home Entrance' },
  { id: 'what-is', label: 'What Is Main door Vastu?' },
  { id: 'ideal-direction', label: 'Ideal Direction or Location' },
  { id: 'exact-placement', label: 'Exact Placement Guidance' },
  { id: 'orientation-facing', label: 'Orientation and Facing Direction' },
  { id: 'layout-guidance', label: 'Layout Guidance' },
  { id: 'colours', label: 'Colours' },
  { id: 'important-objects', label: 'Important Objects and Equipment' },
  { id: 'common-mistakes', label: 'Common Vastu Mistakes' },
  { id: 'wrong-placement', label: 'Existing Wrong Placement: What Can Be Done?' },
  { id: 'flat-vs-independent', label: 'Flat Versus Independent House' },
  { id: 'what-if-questions', label: 'What If Questions' },
  { id: 'astro-vastu', label: 'How Astro Vastu Goes Beyond General Vastu Guidelines' },
  { id: 'when-not-enough', label: 'When General Vastu Advice May Not Be Enough' },
  { id: 'practical-checklist', label: 'Practical Checklist' }
];

export const IDEAL_DIRECTIONS: DirectionGuideItem[] = [
  {
    direction: 'North',
    verdict: 'Favourable',
    summary:
      'Generally considered favourable. It can support good natural light and ventilation, provided the entrance is clean and accessible.'
  },
  {
    direction: 'East',
    verdict: 'Favourable',
    summary:
      'Often considered favourable. It is associated with morning sunlight and an open, welcoming approach.'
  },
  {
    direction: 'North-East',
    verdict: 'Auspicious',
    summary:
      'Often considered auspicious. Keep the entrance uncluttered and ensure that the approach remains clear.'
  },
  {
    direction: 'South or South-West',
    verdict: 'Needs Assessment',
    summary:
      'Requires careful assessment. These entrances may still be suitable depending on the exact door position, road orientation and internal layout.'
  },
  {
    direction: 'West',
    verdict: 'Layout Dependent',
    summary:
      'May be suitable in some layouts. Assess the approach, lighting, ventilation and connection with internal rooms.'
  }
];

export const IMPORTANT_DOOR_ELEMENTS: string[] = [
  'Main door',
  'Nameplate',
  'Doormat',
  'Lighting',
  'Footwear storage',
  'Mirror',
  'Security door',
  'Approach pathway'
];

export const COMMON_VASTU_MISTAKES: string[] = [
  'Keeping footwear, dustbins or broken items near the entrance.',
  'Using poor lighting or allowing the approach to become dark.',
  'Blocking the door with furniture or storage.',
  'Ignoring damaged door hardware or peeling paint.',
  'Placing a mirror directly facing the main door without considering visual comfort.'
];

export const ENTRANCE_DIAGNOSTICS: EntranceDiagnosticOption[] = [
  {
    id: 'north-ne',
    label: 'North / North-East',
    nature: 'Auspicious & Clarity-Supportive',
    planetaryInfluence: 'Mercury & Jupiter Zones',
    guidance:
      'Keep this entrance completely obstacle-free, brighten the threshold with warm white light, and avoid heavy shoe cabinets or dark clutter immediately beside the frame.',
    recommendedServiceLabel: 'Get Astro Vastu Entrance Audit',
    recommendedServiceHref: 'https://acharyaganesh.com/services/astro-vastu'
  },
  {
    id: 'east',
    label: 'East Facing',
    nature: 'Growth & Vitality Aligned',
    planetaryInfluence: 'Surya (Sun) Zone',
    guidance:
      'Maximize morning light reflection, ensure smooth inward-opening hinges without creaks, and pair clean brass or wooden nameplates for steady recognition and career flow.',
    recommendedServiceLabel: 'Book Career & Vastu Alignment',
    recommendedServiceHref: 'https://acharyaganesh.com/services/career-prediction'
  },
  {
    id: 'south-sw',
    label: 'South / South-West',
    nature: 'High-Sensitivity Precision Zone',
    planetaryInfluence: 'Mars & Rahu–Earth Zones',
    guidance:
      'Exact pada placement matters deeply here. A correctly mapped South P3–P4 pada can perform very well, whereas off-zone doors often need customised Astro Vastu colour, metal, or threshold remedies without demolition.',
    recommendedServiceLabel: 'Request Non-Demolition Remedy Plan',
    recommendedServiceHref: 'https://acharyaganesh.com/services/astro-vastu'
  },
  {
    id: 'west-nw',
    label: 'West / North-West',
    nature: 'Gain & Stability Dependent',
    planetaryInfluence: 'Saturn & Moon Zones',
    guidance:
      'Balance lighting at dusk, prevent dampness or cluttered utility wires near the foyer, and check how your resident chart interacts with West padas for financial steadiness.',
    recommendedServiceLabel: 'Explore Wealth & Vastu Service',
    recommendedServiceHref: 'https://acharyaganesh.com/services/wealth-astrology'
  }
];

export const HIGH_CONVERSION_DESTINATIONS: HighConversionDestination[] = [
  {
    title: 'Astro Vastu Consultation',
    subtitle: 'Align your home’s 16 directions and entrance pada with occupants’ Kundlis — without demolition.',
    ctaLabel: 'Explore Astro Vastu',
    href: 'https://acharyaganesh.com/services/astro-vastu',
    tag: 'Most Popular',
    external: true
  },
  {
    title: 'Personalised Reports',
    subtitle: 'Receive a detailed written evaluation covering entrance remedies, room zones & Dasha timing.',
    ctaLabel: 'Order Custom Report',
    href: 'https://acharyaganesh.com/reports',
    tag: 'High Demand',
    external: true
  },
  {
    title: 'Wealth Astrology Service',
    subtitle: 'Identify income blockages and activate auspicious property & prosperity windows.',
    ctaLabel: 'Check Wealth Guidance',
    href: 'https://acharyaganesh.com/services/wealth-astrology',
    tag: 'Financial Clarity',
    external: true
  },
  {
    title: 'Griha Pravesh & Today’s Muhurat',
    subtitle: 'Verify today’s live Abhijit Muhurat, Rahu Kaal and Choghadiya before moving or renovating.',
    ctaLabel: 'View Today’s Panchang',
    href: '/panchang/today/',
    tag: 'Live Timings',
    external: false
  }
];

export const BLOG_FAQS: BlogFaqItem[] = [
  {
    question: 'Which direction is best for a main door?',
    answer:
      'North, east and north-east entrances are commonly considered favourable in traditional Vastu. However, the best direction depends on the complete property layout and road orientation.'
  },
  {
    question: 'Can a south-facing main door be good?',
    answer:
      'Yes. A south-facing entrance may be suitable depending on its exact position, road orientation, internal layout and the occupants’ requirements.'
  },
  {
    question: 'What should I avoid near the main door?',
    answer:
      'Avoid clutter, broken items, poor lighting, blocked pathways and unnecessary storage near the entrance.'
  },
  {
    question: 'Do I need to change my main door for Vastu?',
    answer:
      'Not always. Many entrance concerns can be addressed through cleaning, lighting, repairs, layout adjustments or non-structural design changes.'
  }
];

export const PRACTICAL_CHECKLIST_ITEMS: string[] = [
  'Location and direction reviewed.',
  'Placement and movement space checked.',
  'Orientation and facing direction reviewed.',
  'Lighting and ventilation checked.',
  'Storage and organisation reviewed.',
  'Existing-property limitations considered.',
  'Safety and maintenance access checked.',
  'Astro Vastu consultation considered where needed.'
];

export const SIDEBAR_SERVICE_OPTIONS: string[] = [
  'Astro Vastu',
  'Wealth Astrology',
  'Career Prediction',
  'Match Making',
  'Health Astrology',
  'Muhurta Astrology',
  'Personalised Report'
];

export const RELATED_BLOGS: RelatedBlogItem[] = [
  {
    title: 'Vastu Tips for Family Harmony and Reducing Conflict at Home',
    category: 'VASTU',
    excerpt:
      'A practical guide to layout, shared spaces, light, clutter and room-level Vastu considerations that may support calm relationships.',
    author: 'HANISH BAGGA',
    image: familyHarmonyImg,
    imageAlt: 'Sunlit balanced living room layout aligned for family harmony',
    href: 'https://acharyaganesh.com/services/astro-vastu'
  },
  {
    title: 'How to Remove Negative Energy From Home: Vastu-Based Practical Steps',
    category: 'VASTU',
    excerpt:
      'Feeling stressed or blocked? Discover powerful Vastu and spiritual remedies to clear stagnant corners and restore calm energy.',
    author: 'HANISH BAGGA',
    image: negativeEnergyImg,
    imageAlt: 'Warm serene Indian home mandir lit by morning sun and diyas',
    href: 'https://acharyaganesh.com/online-puja'
  },
  {
    title: 'Vastu Remedies: Practical Corrections, Limits and When to Seek Guidance',
    category: 'VASTU',
    excerpt:
      'A central Vastu remedies guide focused on safe, practical and reversible corrections — with clear limits on structural changes.',
    author: 'HANISH BAGGA',
    image: vastuRemediesImg,
    imageAlt: 'Sacred water courtyard reflecting natural light in a harmonious Vastu home',
    href: 'https://acharyaganesh.com/reports'
  }
];
