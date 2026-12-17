import hanishPortrait from '../assets/images/regenerated_image_1787726256429.png';
import mainDoorHero from '../assets/images/vastu_main_door_1790322028938.jpg';
import livingRoomImg from '../assets/images/vastu_living_room_1790322098071.jpg';
import kitchenAgniImg from '../assets/images/vastu_kitchen_agni_1790322042906.jpg';
import studyRoomImg from '../assets/images/vastu_study_room_1790322073430.jpg';

export const MAIN_DOOR_BLOG_META = {
  category: 'VASTU SHASTRA GUIDE',
  title: 'Main Door Vastu: Ideal Directions, Entrance Colours & Practical Remedies',
  deck: 'A clear, superstition-free architectural and Astro Vastu guide to turning your home or office entrance (Singh Dwar) into a balanced gateway for calm focus, relationships, and steady prosperity.',
  authorName: 'Hanish Bagga',
  authorRole: 'Founder & Principal Mentor · Acharya Ganesh',
  authorBio:
    'With 17+ years of Jyotish and non-destructive Astro Vastu research, Hanish Bagga has guided over 40,000 individuals and enterprises across 30+ countries.',
  authorImage: hanishPortrait,
  authorProfileHref: '/about-us/',
  publishedDate: 'Updated for 2026–2027',
  readTime: '8 Min Read',
  heroImage: mainDoorHero,
  heroImageAlt: 'Traditional carved wooden main entrance decorated with warm brass lighting and marigold toran',
  heroBannerText: 'Singh Dwar (Main Entrance) — The Gateway of Pranic Energy & Opportunity'
};

export const MAIN_DOOR_TOC = [
  { id: 'why-main-door-matters', label: '1. Why the Main Entrance Matters in Vastu' },
  { id: 'ideal-directions', label: '2. Ideal Main Door Directions & Pada Insights' },
  { id: 'door-design-materials', label: '3. Door Proportions, Swings & Wood Quality' },
  { id: 'lighting-colours', label: '4. Lighting, Nameplate & Entrance Colours' },
  { id: 'important-objects', label: '5. Important Objects & Entrance Elements' },
  { id: 'common-mistakes', label: '6. Common Main Door Mistakes to Avoid' },
  { id: 'entrance-diagnostics', label: '7. Interactive Entrance Facing Checker' },
  { id: 'checklist', label: '8. Practical 6-Point Main Door Checklist' },
  { id: 'faqs', label: '9. Frequently Asked Questions' }
];

export const IDEAL_DIRECTIONS = [
  {
    direction: 'North & North-East (N3 / N4 / E1 / E2)',
    verdict: 'Highly Auspicious · Opportunities & Mental Clarity',
    summary:
      'Governed by Kuber (North) and Ishan (North-East), entrances in balanced N3–E2 padas encourage smoother client outreach, steady income opportunities, and calm household decisions.'
  },
  {
    direction: 'East (E3 / E4)',
    verdict: 'Favourable · Recognition & Social Vitality',
    summary:
      'Connected to Surya Dev and Air/Light vitality, E3–E4 entrances support visibility, leadership networks, and joyful family warmth when kept bright and clutter-free.'
  },
  {
    direction: 'South-East & South (S3 / S4)',
    verdict: 'Beneficial S3–S4 · Caution on S1/S2/S6–S8',
    summary:
      'While South entrances carry unwarranted fear, a precisely measured S3 or S4 entrance supports fame and steady discipline—whereas outer South padas require directional metal balancing.'
  },
  {
    direction: 'West & North-West (W4 / W5 / NW)',
    verdict: 'Supportive W4–W5 · Gains & Stability',
    summary:
      'Centered West (W4–W5) entrances are traditionally strong for business gains, institutional reliability, and international connections when well lit.'
  }
];

export const IMPORTANT_DOOR_ELEMENTS = [
  'Balanced wooden threshold (Dehleez)',
  'Warm, bright 3000K–4000K entrance lighting',
  'Crisp, readable nameplate without cracks',
  'Quiet hinges (no creaking or dragging)',
  'Inside clockwise opening swing',
  'Clean enclosed shoe cabinet away from step',
  'Healthy green or natural toran decor',
  'Subtle brass/wood hardware matching finish'
];

export const COMMON_VASTU_MISTAKES = [
  'Placing cluttered open shoe racks, dustbins, or broken planters directly in front of the entrance step.',
  'Allowing dark, flickering hallway bulbs or peeling exterior paint around the door frame.',
  'Positioning a mirror directly opposite the main entrance that bounces incoming prana straight back outside.',
  'Creaking hinges, chipped door corners, or obstructed full 90-degree inward door swing.',
  'Direct T-junction road hit (Veedhi Shoola) left unbuffered without expert Astro Vastu balancing.'
];

export const ENTRANCE_DIAGNOSTICS = [
  {
    id: 'north-ne' as const,
    label: 'North / North-East',
    nature: 'Opportunistic & Calm (Chandra / Budha / Guru Zone)',
    planetaryInfluence: 'Water & Clarity Zone · Keep clutter-free',
    guidance:
      'Emphasise soft ivory, cream, light teal, or wood tones. Keep a clean warm light above the nameplate and avoid heavy storage cabinets blocking the North foyer.',
    recommendedServiceLabel: 'Book Main Door & Varshphal Consultation',
    recommendedServiceHref: '/services/main-door-vastu/'
  },
  {
    id: 'east-se' as const,
    label: 'East / South-East',
    nature: 'Energetic & Growth-Oriented (Surya / Shukra Zone)',
    planetaryInfluence: 'Solar Light & Agni Zone · Warmth & Action',
    guidance:
      'Natural teak or warm golden lighting keeps East entrances lively. If your entrance tilts South-East (Agni corner), moderate dark blues/blacks and use subtle copper accents.',
    recommendedServiceLabel: 'Explore Personalised Varshphal 2027',
    recommendedServiceHref: '/reports/'
  },
  {
    id: 'south-sw' as const,
    label: 'South / South-West',
    nature: 'Requires Precision Pada Verification (Mangal / Rahu Zone)',
    planetaryInfluence: 'Earth & Strength Axis · Never ignore S6–SW tilts',
    guidance:
      'Measure exact compass degree from the home Brahmasthan. S3/S4 is naturally constructive, while South-West entrances benefit greatly from non-destructive brass or lead-free earthy remedies.',
    recommendedServiceLabel: 'Get Exact Compass & Kundli Audit',
    recommendedServiceHref: '/services/main-door-vastu/'
  },
  {
    id: 'west-nw' as const,
    label: 'West / North-West',
    nature: 'Supportive Gains & Movement (Shani / Chandra Zone)',
    planetaryInfluence: 'Space & Air Zone · Stability & Outreach',
    guidance:
      'Maintain metallic charcoal, champagne, or warm teak hardware with bright illumination. Avoid red heavy curtains or messy storage directly inside the foyer.',
    recommendedServiceLabel: 'Consult an Acharya Ganesh Expert',
    recommendedServiceHref: '/astrologers/'
  }
];

export const HIGH_CONVERSION_DESTINATIONS = [
  {
    tag: 'FLAGSHIP SERVICE',
    title: 'Main Door Vastu + Personalised Varshphal 2027',
    subtitle: 'Align your home entrance with your 2027 planetary transits without breaking a single brick.',
    ctaLabel: 'Explore Package',
    href: '/services/main-door-vastu/',
    external: false
  },
  {
    tag: '35-PAGE PDF BLUEPRINT',
    title: 'Personalised Varshphal Report 2027',
    subtitle: 'Instant Sidereal D1/D9 charts, 12-month ratings, favourable dates & Chandra Gochar tables.',
    ctaLabel: 'Generate Preview',
    href: '/reports/',
    external: false
  },
  {
    tag: 'DAILY TIMING',
    title: 'Today’s Panchang & Auspicious Muhurta',
    subtitle: 'Plan Griha Pravesh, threshold remedies, and key initiatives with live IST Tithi & Choghadiya.',
    ctaLabel: 'Open Panchang',
    href: '/panchang/',
    external: false
  }
];

export const PRACTICAL_CHECKLIST_ITEMS = [
  'Entrance hinges open smoothly past 90° without squeaking or scraping',
  'Warm entrance bulb stays illuminated cleanly every evening after sunset',
  'Nameplate is level, clean, and displays legible family or business lettering',
  'Footwear stays tucked inside a closed cabinet to the side—not scattered on the welcome mat',
  'No cracked tiles, peeling paint, or broken objects rest near the Dehleez threshold',
  'Compass degree checked from center of home (Brahmasthan) to confirm exact Pada'
];

export const SIDEBAR_SERVICE_OPTIONS = [
  'Astro Vastu',
  'Main Door Vastu Consultation',
  'Varshphal Report 2027',
  'Career & Business Astrology',
  'Marriage & Matchmaking'
];

export const BLOG_FAQS = [
  {
    question: 'Does a South-facing main door always bring bad luck in Vastu?',
    answer:
      'No. In classical Vishwakarma Prakash and Samarangan Sutradhara texts, the central South padas (S3 Vitatha and S4 Grihakshat) are positive and supportive. Only specific corner padas create imbalance, which can be resolved cleanly without demolition.'
  },
  {
    question: 'Can rented apartments still fix main door Vastu defects?',
    answer:
      'Yes. Over 80% of our urban consultations apply to apartments where structural changes are impossible. Colour accents, warm lighting, threshold cleanliness, and tailored metal strips deliver strong alignment effortlessly.'
  },
  {
    question: 'Should the main door be the largest door in the house?',
    answer:
      'Traditionally, yes. Making the primary entrance slightly taller and wider than internal room doors reinforces clear hierarchy and stable energy flow.'
  },
  {
    question: 'How does Main Door Vastu connect with my personal Janma Kundli?',
    answer:
      'Astro Vastu correlates the planetary ruler of your entrance zone with your 1st, 4th, 10th, and 11th house lords in your birth chart—explaining why two neighbours in identical apartments often experience different results.'
  }
];

export const RELATED_BLOGS = [
  {
    category: 'VASTU GUIDE',
    title: 'Living Room Vastu: Seating, Clutter Zones & Calm Conversation Flow',
    excerpt: 'How furniture orientation, East/North light, and artwork support household harmony without crowding space.',
    author: 'Acharya Ganesh Desk',
    image: livingRoomImg,
    imageAlt: 'Bright, balanced Vedic living room interior with warm brass accents',
    href: '/services/main-door-vastu/'
  },
  {
    category: 'AGNI ZONE',
    title: 'Kitchen Vastu Essentials: Stove Facing, Sink Distance & Colour Calm',
    excerpt: 'Simple ways to separate Fire (Agni) and Water elements even inside compact modular city kitchens.',
    author: 'Hanish Bagga',
    image: kitchenAgniImg,
    imageAlt: 'Well-lit South-East modular kitchen balancing copper and ivory tones',
    href: '/services/main-door-vastu/'
  },
  {
    category: 'STUDY & CAREER',
    title: 'Study & Home Office Vastu: Focus Facing & Desk Geometry',
    excerpt: 'Positioning your desk toward North or East while supporting strong backing for unbroken concentration.',
    author: 'Acharya Ganesh Desk',
    image: studyRoomImg,
    imageAlt: 'Serene sunlit wooden study desk facing North-East window',
    href: '/blogs/main-door-vastu/'
  }
];
