export interface AchievementStatItem {
  number: string;
  label: string;
}

export interface AtAGlanceFact {
  title: string;
  description: string;
}

export type KnowHowTabId =
  | 'EXPERTISE'
  | 'HOROSCOPE'
  | 'NUMEROLOGY'
  | 'ASTRO VASTU'
  | 'REMEDIES';

export interface AboutPageCmsData {
  contact: {
    heading: string;
    body: string;
    bookCta: string;
    callCta: string;
    whatsappNumber: string;
    phonePrimary: string;
    phoneSecondary: string;
    address: string;
    email: string;
    citiesServed: string;
    socials: {
      whatsapp: string;
      youtube: string;
      instagram: string;
      facebook: string;
    };
  };
  achievements: {
    heading: string;
    intro: string;
    stats: AchievementStatItem[];
  };
  testimonials: {
    heading: string;
    intro: string;
    ratingPrefix: string;
    verifiedReviewsLabel: string;
    videoReviewsLabel: string;
    stories: Array<{
      category: string;
      person: string;
      story: string;
      outcome: string;
    }>;
  };
  learning: {
    heading: string;
    body: string;
    coursesUrl: string;
    coursesCta: string;
    youtubeUrl: string;
    youtubeCta: string;
  };
  hero: {
    hindiLine: string;
    h1: string;
    subheading: string;
    intro: string;
    trustChips: string[];
    primaryCta: string;
    secondaryCta: string;
  };
  whyTrust: {
    heading: string;
    items: Array<{ title: string; description: string }>;
  };
  journey: {
    heading: string;
    intro: string;
    pullQuote: string;
    items: Array<{ yearOrPhase: string; title: string; description: string }>;
  };
  visionMission: {
    heading: string;
    missionLabel: string;
    missionText: string;
    visionLabel: string;
    visionText: string;
  };
  expertise: {
    heading: string;
    intro: string;
    featuredCard: {
      title: string;
      description: string;
      tags: string[];
    };
    cards: Array<{ title: string; description: string }>;
  };
  faqs: {
    heading: string;
    items: Array<{ question: string; answer: string }>;
  };
}

export const DEFAULT_ABOUT_PAGE_DATA: AboutPageCmsData = {
  contact: {
    heading: 'Speak with Acharya Ganesh Desk',
    body: 'Whether you are seeking clarity on a major career transition, marriage timing, or architectural Vastu alignment, connect directly with our consultation desk.',
    bookCta: 'Book 1-on-1 Consultation',
    callCta: 'Call +91 73000 04325',
    whatsappNumber: '917300004325',
    phonePrimary: '+91 73000 04325',
    phoneSecondary: '+91 73000 04326',
    address:
      'Hall No. 201, Plot No. 959, Niti Khand 1, Indirapuram, Ghaziabad, Uttar Pradesh 201014',
    email: 'info@acharyaganesh.com',
    citiesServed:
      'Delhi NCR, Mumbai, Bengaluru, Hyderabad, Pune, Jaipur, Ahmedabad, London, Dubai, Singapore & USA',
    socials: {
      whatsapp: 'https://wa.me/917300004325',
      youtube: 'https://www.youtube.com/@acharyaganeshchannel',
      instagram: 'https://www.instagram.com/acharyaganesh',
      facebook: 'https://www.facebook.com/acharyaganesh'
    }
  },
  achievements: {
    heading: 'Trusted Guidance Impact',
    intro:
      'Rooted in Parashari Jyotish, Lal Kitab remedies, and non-destructive Astro Vastu with thousands of families and enterprises guided globally.',
    stats: [
      { number: '17+', label: 'Years Experience' },
      { number: '40K+', label: '1-on-1 Readings' },
      { number: '3L+', label: 'Global Seekers' },
      { number: '4.9/5', label: 'Client Satisfaction' }
    ]
  },
  testimonials: {
    heading: 'Real Stories & Client Outcomes',
    intro:
      'How calm timing, honest chart analysis, and practical remedies helped families and founders move past prolonged uncertainty.',
    ratingPrefix: '4.9 ★ Google & Direct Feedback',
    verifiedReviewsLabel: 'View Verified Reviews',
    videoReviewsLabel: 'Watch Student & Client Stories',
    stories: [
      {
        category: 'Main Door & Astro Vastu',
        person: 'Rohan & Meera Kapoor · Gurugram',
        story:
          'We were facing recurring cash-flow stalls and constant fatigue after moving into a new floor. Hanish ji correlated our South-West entrance imbalance with our 4th-house transit without suggesting any structural demolition.',
        outcome: 'Implemented brass strip & threshold remedies — business receivables stabilised in 6 weeks.'
      },
      {
        category: 'Career & Job Transition',
        person: 'Ananya Deshmukh · Bengaluru',
        story:
          'Two senior offers fell through back to back. My D10 Dashamsha and Mahadasha review pinpointed exact 45-day patience before a cleaner leadership role opened.',
        outcome: 'Joined as VP Product during her Jupiter Antardasha window.'
      },
      {
        category: 'Marriage & Family Harmony',
        person: 'Siddharth & Kavita Joshi · Mumbai',
        story:
          'Traditional matchmaking left us anxious over superficial Gun Milan scores. Acharya Ganesh analysed Manglik strength, Navamsha stability, and clear timing windows.',
        outcome: 'Happily married with aligned family blessings and zero superstition.'
      }
    ]
  },
  learning: {
    heading: 'Learn Authentic Jyotish & Vastu',
    body: 'Join structured live and recorded cohorts taught by Hanish Bagga covering Parashari Kundli reading, Prashna Shastra, Lal Kitab, and practical Astro Vastu.',
    coursesUrl: 'https://acharyaganesh.com/courses',
    coursesCta: 'Explore Courses',
    youtubeUrl: 'https://www.youtube.com/@acharyaganeshchannel',
    youtubeCta: 'Watch YouTube Lessons'
  },
  hero: {
    hindiLine: 'ज्योतिष एवं वास्तु शास्त्र में प्रमाणिक मार्गदर्शन',
    h1: 'Acharya Ganesh — Authentic Vedic Astrology & Astro Vastu',
    subheading: 'Founded by Hanish Bagga · 17+ Years · 40,000+ Consultations',
    intro:
      'Replacing fear and superstition with classical Parashari Jyotish, Lal Kitab insight, and practical remedies tailored to modern lives.',
    trustChips: [
      'Non-Destructive Vastu',
      'Scripture-Rooted Jyotish',
      'Confidential 1-on-1 Sessions',
      'Online & In-Person'
    ],
    primaryCta: 'Book Personal Consultation',
    secondaryCta: 'Connect on WhatsApp'
  },
  whyTrust: {
    heading: 'Why Families & Founders Trust Acharya Ganesh',
    items: [
      {
        title: 'Zero Fear-Mongering',
        description:
          'Never exaggerated doshas or costly rituals—only honest explanations and practical, everyday remedies.'
      },
      {
        title: 'Hanish Bagga Methodology',
        description:
          'Every reading integrates Lagna (D1), Navamsha (D9), Dashamsha (D10), and active Vimshottari Dasha.'
      },
      {
        title: 'Non-Destructive Vastu',
        description:
          'Modern flats and commercial offices corrected cleanly through directional zoning, colours, and metals without demolition.'
      },
      {
        title: 'Strict Privacy',
        description:
          'Your birth time, family charts, and floor plans stay completely confidential.'
      }
    ]
  },
  journey: {
    heading: 'Our Journey of Purposeful Guidance',
    intro:
      'From focused 1-on-1 consultations in Delhi NCR to an international sanctuary for Jyotish wisdom and education.',
    pullQuote:
      'Astrology is not meant to frighten you about fate—it exists to illuminate your timing so you act with courage and grace.',
    items: [
      {
        yearOrPhase: '2008 – 2012',
        title: 'Foundations in Classical Shastra',
        description:
          'Deep immersion in Parashari Jyotish, Lal Kitab principles, and Vastu Vidya with unwavering commitment to empirical accuracy.'
      },
      {
        yearOrPhase: '2013 – 2017',
        title: 'Astro Vastu Synthesis',
        description:
          'Pioneered correlating individual Janma Kundli house lords directly with residential and commercial floor plans.'
      },
      {
        yearOrPhase: '2018 – 2022',
        title: 'Acharya Ganesh Academy',
        description:
          'Launched structured certification cohorts mentoring thousands of students worldwide in logical horoscope and Vastu analysis.'
      },
      {
        yearOrPhase: '2023 – Present',
        title: 'Global Consultation & Digital Hub',
        description:
          'Serving over 3 Lakh seekers across 30+ countries via confidential video sessions, reports, and live community education.'
      }
    ]
  },
  visionMission: {
    heading: 'Vision & Mission',
    missionLabel: 'Our Mission',
    missionText:
      'To deliver clear, compassionate, and actionable Vedic astrology and non-destructive Vastu guidance rooted in authentic texts rather than superstition.',
    visionLabel: 'Our Vision',
    visionText:
      'To make structured Jyotish and Vastu literacy respected globally as practical tools for clarity, harmony, and timely decision-making.'
  },
  expertise: {
    heading: 'Core Areas of Mastery',
    intro:
      'Comprehensive consultations combining planetary timing with spatial harmony.',
    featuredCard: {
      title: 'Astro Vastu — Kundli + Property Alignment',
      description:
        'Synchronising your personal birth chart planetary strengths with your home or office directional zones for effortless momentum without structural breakage.',
      tags: ['Non-Destructive', 'Blueprint Mapping', 'Entrance Remedies', 'Zone Activation']
    },
    cards: [
      {
        title: 'Career, Business & Finance',
        description:
          'D10 Dashamsha timing, job-switch windows, startup viability, and wealth-leak diagnosis.'
      },
      {
        title: 'Marriage, Love & Family',
        description:
          'Compatibility depth beyond surface Gun Milan scores, marriage timing, and domestic peace.'
      }
    ]
  },
  faqs: {
    heading: 'Frequently Asked Questions',
    items: [
      {
        question: 'Do Vastu remedies require breaking walls or doors?',
        answer:
          'No. Acharya Ganesh specialises in non-destructive Astro Vastu solutions using colour harmony, directional objects, copper/brass tapes, and practical behavioural shifts.'
      },
      {
        question: 'Can I book an online consultation if I live outside India?',
        answer:
          'Yes. Over half our consultations are conducted online via Zoom, Google Meet, or phone for clients in the USA, UK, UAE, Singapore, Canada, and Australia.'
      },
      {
        question: 'What details should I keep ready before a session?',
        answer:
          'Keep your date of birth, exact birth time, birth city, and for Vastu reviews, a clear north-marked floor plan or compass screenshot of your entrance.'
      }
    ]
  }
};

export const COPIED_ABOUT_PAGE_DATA = {
  hero: {
    eyebrow: 'VEDIC ASTROLOGY · ASTRO VASTU · LAL KITAB',
    h1: 'Clarity for Life’s Defining Decisions — Guided by Hanish Bagga',
    expertiseHeading: 'Areas of Expertise',
    expertiseList: [
      { glyph: '☉', title: 'Career', subtitle: 'D10 & Growth' },
      { glyph: '♀', title: 'Marriage', subtitle: 'Compatibility' },
      { glyph: '♃', title: 'Astro Vastu', subtitle: 'Zero Breakage' },
      { glyph: '☿', title: 'Business', subtitle: 'Cash Flow' },
      { glyph: '☊', title: 'Lal Kitab', subtitle: 'Simple Upaya' }
    ],
    promiseBullets: [
      'Authentic Parashari Jyotish paired with non-destructive Astro Vastu',
      'Clear timing windows across career, marriage, health & property',
      'Practical remedies tailored to everyday modern homes & schedules',
      '100% confidential 1-on-1 online & Indirapuram in-person sessions'
    ],
    form: {
      title: 'Book Your Consultation',
      subtitle: 'Share your query below — our consultation desk responds promptly with available slots.',
      services: [
        'Astro Vastu Consultation',
        'Career & Job Astrology',
        'Marriage & Relationship Kundli',
        'Business & Finance Guidance',
        'Main Door Vastu Review',
        'Varshphal Annual Reading'
      ]
    },
    profileCard: {
      roleLine: 'Founder · Astro Vastu & Jyotish Mentor',
      stats: [
        { value: '40,000+', label: 'Personal Consultations' },
        { value: '3 Lakh+', label: 'Seekers Reached' }
      ] as [{ value: string; label: string }, { value: string; label: string }],
      checkmarks: [
        'Direct Parashari + Lal Kitab synthesis',
        'Non-destructive spatial Vastu fixes',
        'Online Zoom, Phone & NCR Desk'
      ]
    }
  },
  whoIs: {
    eyebrow: 'FOUNDER & PRINCIPAL MENTOR',
    heading: 'Who Is Hanish Bagga?',
    subtitle: 'Vedic Astrologer, Astro Vastu Pioneer & Founder of Acharya Ganesh',
    bio: 'Over 17+ years of dedicated practice and research, Hanish Bagga has guided entrepreneurs, executives, families, and students across 30+ countries. Known for calm reasoning, pinpoint timing across D1/D9/D10 charts, and remedies free of superstition, he bridges timeless Vedic wisdom with modern practicality.',
    highlights: [
      {
        title: 'Scripture-Grounded Rigour',
        description: 'Synthesises Bhrigu, Parashari Dashas, Ashtakavarga, and Lal Kitab cleanly.'
      },
      {
        title: 'Astro Vastu Integration',
        description: 'Connects birth chart planetary triggers directly to home or workplace zones.'
      },
      {
        title: '40,000+ Consultations',
        description: 'Decades of real case patterns across careers, marriages, and businesses.'
      },
      {
        title: 'Educator & Mentor',
        description: 'Over 3 Lakh learners and seekers impacted through structured courses and media.'
      }
    ],
    primaryCta: 'Book 1-on-1 Session',
    secondaryCta: 'Message on WhatsApp'
  },
  coreValues: {
    eyebrow: 'OUR GUIDING PRINCIPLES',
    heading: 'Core Values Behind Every Reading',
    subtitle: 'Ethical clarity, scientific discipline, and genuine human empathy in every consultation.',
    items: [
      {
        title: 'Truth Without Fear',
        description: 'We explain planetary challenges transparently without alarming language or superstition.'
      },
      {
        title: 'Total Confidentiality',
        description: 'Your birth chart, family details, and floor blueprints remain strictly private.'
      },
      {
        title: 'Practical Remedies',
        description: 'Simple, non-destructive remedies that seamlessly fit busy modern routines.'
      },
      {
        title: 'Empowering Timing',
        description: 'Helping you prepare patiently during testing phases and act boldly in open windows.'
      }
    ]
  },
  method: {
    eyebrow: 'CONSULTATION METHODOLOGY',
    heading: 'How Hanish Bagga Approaches a Reading',
    subtitle: 'A structured 4-layer Vedic workflow designed for precision rather than guesswork.',
    cards: [
      {
        step: 'STEP 01',
        title: 'D1, D9 & D10 Mapping',
        description: 'Verify Janma Lagna, Navamsha strength, and Dashamsha career alignment with degree-level accuracy.'
      },
      {
        step: 'STEP 02',
        title: 'Dasha & Gochar Timing',
        description: 'Cross-check active Mahadasha/Antardasha periods against 2026–2027 Jupiter & Saturn transits.'
      },
      {
        step: 'STEP 03',
        title: 'Spatial Vastu Sync',
        description: 'Where relevant, align directional zones and entrances at home or work with your personal chart.'
      },
      {
        step: 'STEP 04',
        title: 'Actionable Blueprint',
        description: 'Leave with clear dates, practical priority steps, and doable remedies tailored to your schedule.'
      }
    ]
  },
  brandJourney: {
    eyebrow: 'ACHARYA GANESH CHRONICLE',
    heading: 'Our Journey From Humble Study to Global Trust',
    subtitle: 'Replacing superstition with authentic, calm Vedic wisdom across generations.',
    milestones: [
      {
        period: '2008 – 2012',
        title: 'Roots in Classical Shastra',
        description: 'Years of disciplined Parashari, Nakshatra, and Lal Kitab study alongside early personal consultations.'
      },
      {
        period: '2013 – 2017',
        title: 'Birth of Astro Vastu Practice',
        description: 'Combined Kundli triggers with floor-plan diagnostics to solve real-world problems without demolition.'
      },
      {
        period: '2018 – 2022',
        title: 'Teaching & Digital Community',
        description: 'Launched structured online Jyotish cohorts empowering students globally to read charts with integrity.'
      },
      {
        period: '2023 – Now',
        title: '3 Lakh+ Global Seekers',
        description: 'Expanded into a trusted consultation & educational institution serving families worldwide.'
      }
    ]
  },
  visionMission: {
    eyebrow: 'OUR PURPOSE',
    heading: 'Guided by Dharma, Driven by Clarity',
    subtitle: 'Bridging classical Jyotish and Vastu architecture with everyday modern decisions.',
    vision: {
      tagline: 'LONG-TERM HORIZON',
      title: 'Our Vision',
      lead: 'To elevate Vedic Astrology & Vastu as respected sciences of timing and spatial harmony worldwide.',
      points: [
        {
          label: 'Zero Superstition',
          text: 'Replace fear-based myths with rational, scripture-backed interpretation.'
        },
        {
          label: 'Global Access',
          text: 'Deliver structured consultation & learning experiences across continents.'
        },
        {
          label: 'Lasting Literacy',
          text: 'Mentor ethical practitioners who uphold accuracy and human compassion.'
        }
      ]
    },
    mission: {
      tagline: 'EVERYDAY COMMITMENT',
      title: 'Our Mission',
      lead: 'To give every seeker honest answers, realistic timing, and peaceful actionable remedies.',
      points: [
        {
          label: 'Precision Charts',
          text: 'Every question checked against D1, divisional charts, and live transits.'
        },
        {
          label: 'Zero Breakage',
          text: 'Vastu harmony achieved cleanly through colours, orientation, and subtle adjustments.'
        },
        {
          label: 'Client Dignity',
          text: 'Unrushed listening, privacy, and clear guidance you can genuinely act on.'
        }
      ]
    }
  },
  lifeAreasShowcase: {
    brandHeader: 'ACHARYA GANESH CONSULTATION PILLARS',
    eyebrow: 'PERSONAL & PROFESSIONAL CLARITY',
    heading: 'Guidance Across Every Defining Sphere of Life',
    subtitle: 'Select a focus area below to explore dedicated Vastu, Horoscope, or 1-on-1 Kundli pathways.',
    topRow: [
      {
        id: 'career',
        title: 'Career & Promotion',
        description: 'Job switches, leadership milestones, and D10 Dashamsha timing windows.',
        ctaLabel: 'Book Career Reading',
        action: 'booking' as const,
        href: '#booking'
      },
      {
        id: 'marriage',
        title: 'Love & Marriage',
        description: 'Deep compatibility, Manglik evaluation, and partnership harmony guidance.',
        ctaLabel: 'Explore Horoscopes',
        action: 'route' as const,
        href: '/horoscope/'
      },
      {
        id: 'business',
        title: 'Business & Wealth',
        description: 'Cash-flow blocks, partner synergy, and expansion auspicious timing.',
        ctaLabel: 'Order 2027 Blueprint',
        action: 'route' as const,
        href: '/reports/'
      },
      {
        id: 'health',
        title: 'Health & Vitality',
        description: '6th-house stressors, lunar energy cycles, and restorative lifestyle routines.',
        ctaLabel: 'Book Wellness Session',
        action: 'booking' as const,
        href: '#booking'
      }
    ],
    bottomRow: [
      {
        id: 'property',
        title: 'Property & Home Vastu',
        description: 'Non-destructive floor plan balancing, plot selection, and home peace.',
        ctaLabel: 'Read Main Door Guide',
        action: 'route' as const,
        href: '/blogs/main-door-vastu/'
      },
      {
        id: 'astro-vastu',
        title: 'Main Door & Astro Vastu',
        description: 'Align your house entrance and directional zones with your birth chart.',
        ctaLabel: 'Book Vastu + Varshphal',
        action: 'route' as const,
        href: '/services/main-door-vastu/'
      },
      {
        id: 'courses',
        title: 'Vedic Courses & Training',
        description: 'Master Parashari Astrology, Lal Kitab, Muhurta, and Astro Vastu step by step.',
        ctaLabel: 'Browse Courses',
        action: 'external' as const,
        href: 'https://acharyaganesh.com/courses'
      }
    ]
  },
  featuredVideo: {
    eyebrow: 'FEATURED SESSION INSIGHT',
    heading: 'Watch Hanish Bagga Explain Authentic Jyotish & Remedies',
    channelName: 'Acharya Ganesh Official',
    subscribersLabel: '1.1M+ Seekers & Students',
    channelUrl: 'https://www.youtube.com/@acharyaganeshchannel',
    videoId: '-U90Rct9rPw',
    videoTitle: 'Acharya Ganesh — Authentic Vedic Astrology & Practical Vastu Philosophy',
    ctaLabel: 'Schedule Your Personal Session'
  },
  trustSection: {
    eyebrow: 'REACH & CREDIBILITY',
    heading: 'Why Seekers Worldwide Choose Acharya Ganesh',
    subtitle: 'Decades of verifiable case depth, transparent education, and calm personal counsel.',
    cards: [
      {
        tag: 'VERIFIED IMPACT',
        title: '40,000+ Consultations Completed',
        description: 'Families, founders, and working professionals guided through career pivots, marriages, and property milestones.',
        highlight: '4.9/5 Average Client Rating',
        href: '/astrologers/',
        ctaLabel: 'Meet Our Astrologers',
        external: false
      },
      {
        tag: 'OPEN EDUCATION',
        title: '3 Lakh+ Seekers Educated',
        description: 'Daily transit breakdowns, Panchang insights, and practical Vedic lessons shared transparently online.',
        highlight: 'Live YouTube & Courses',
        href: 'https://www.youtube.com/@acharyaganeshchannel',
        ctaLabel: 'Visit YouTube Channel',
        external: true
      },
      {
        tag: 'NON-DESTRUCTIVE',
        title: 'Zero-Breakage Astro Vastu',
        description: 'Practical remedies combining chart house lords with simple spatial adjustments suitable for rented or owned spaces.',
        highlight: 'Personalised 35-Page Reports',
        href: '/reports/',
        ctaLabel: 'Explore Varshphal 2027',
        external: false
      }
    ]
  },
  preBookingFaqs: {
    eyebrow: 'BEFORE YOU BOOK',
    heading: 'Common Questions Prior to Consultation',
    subtitle: 'Clear answers so you walk into your session relaxed and well prepared.',
    ctaLabel: 'Proceed to Book Your Session',
    items: [
      {
        question: 'What happens if I am slightly unsure of my exact birth time?',
        answer: 'Hanish Bagga uses birth-time rectification events alongside Prashna Kundli verification to narrow down your accurate Lagna and Navamsha.',
        extraDetail: 'Bringing 3–4 past milestone years (education, job start, marriage, relocation) allows swift precision verification during the consultation.'
      },
      {
        question: 'Are sessions available in both Hindi and English?',
        answer: 'Yes. Consultations are conducted comfortably in either English or Hindi depending on your preference.',
        extraDetail: 'Our personalised Varshphal 2027 reports can also be generated across 10 regional and national languages.'
      },
      {
        question: 'How soon after booking is my appointment scheduled?',
        answer: 'Standard sessions are scheduled promptly within 24–48 business hours, with priority slots arranged for urgent decisions.',
        extraDetail: 'You receive a clear calendar link and dial-in details via WhatsApp and email immediately upon confirmation.'
      },
      {
        question: 'Will I be asked to perform expensive pujas or structural Vastu changes?',
        answer: 'Never. Remedies focus on accessible daily habits, charitable gestures, colours, metals, and clear timing.',
        extraDetail: 'Every recommendation is realistic for modern apartment living and busy work schedules.'
      },
      {
        question: 'Is a follow-up question supported after my session?',
        answer: 'Yes. Our desk welcomes brief clarification follow-ups on the discussed remedies and action plan.',
        extraDetail: 'You can also schedule structured 6-month or annual Varshphal check-ins as transits evolve.'
      }
    ]
  },
  knowHow: {
    eyebrow: 'OUR VEDIC KNOW HOW',
    heading: 'Explore Our Core Disciplines & Specialisations',
    tabs: ['EXPERTISE', 'HOROSCOPE', 'NUMEROLOGY', 'ASTRO VASTU', 'REMEDIES'] as KnowHowTabId[],
    tabPanels: {
      EXPERTISE: [
        {
          badge: 'KUNDLI READING',
          title: 'Parashari Birth Chart Mastery',
          description: 'Full synthesis of D1 Lagna, D9 Navamsha, and D10 Dashamsha for career and life clarity.',
          linkLabel: 'Explore Reports',
          href: '/reports/',
          opensBooking: false
        },
        {
          badge: 'ANNUAL TIMING',
          title: 'Varshphal 2027 Blueprint',
          description: '35-page personalised monthly calendar mapping favourable dates and planetary transits.',
          linkLabel: 'Order Report',
          href: '/services/main-door-vastu/',
          opensBooking: false
        },
        {
          badge: 'CONSULTATION',
          title: '1-on-1 Guidance with Experts',
          description: 'Direct session addressing your most pressing decisions across work, marriage, and finances.',
          linkLabel: 'Book Session',
          href: '#booking',
          opensBooking: true
        },
        {
          badge: 'MUHURTA',
          title: 'Daily Panchang & Muhurta',
          description: 'Tithi, Nakshatra, Abhijit Muhurat, and Choghadiya windows updated daily.',
          linkLabel: 'View Panchang',
          href: '/panchang/',
          opensBooking: false
        }
      ],
      HOROSCOPE: [
        {
          badge: 'CHANDRA RASHI',
          title: 'Daily, Weekly & Yearly Rashifal',
          description: 'Authentic Moon-sign predictions for all 12 Rashis based on Lahiri sidereal transits.',
          linkLabel: 'Open Horoscopes',
          href: '/horoscope/',
          opensBooking: false
        },
        {
          badge: 'FREE TOOL',
          title: 'Vedic Moon Sign Calculator',
          description: 'Discover your true Janma Rashi, Nakshatra, Pada, and Namakshar from birth details.',
          linkLabel: 'Calculate Rashi',
          href: '/#moon-sign-calculator',
          opensBooking: false
        },
        {
          badge: 'VIDEO INSIGHTS',
          title: 'Monthly & Yearly Transit Videos',
          description: 'Hanish Bagga’s detailed macro and personal transit briefings for every zodiac.',
          linkLabel: 'Watch Forecasts',
          href: '/horoscope/',
          opensBooking: false
        },
        {
          badge: 'PERSONALIZED',
          title: '2027 Chandra Gochar Guide',
          description: 'Every Moon sign transition across 2027 mapped cleanly for your personal Rashi.',
          linkLabel: 'Generate Blueprint',
          href: '/reports/',
          opensBooking: false
        }
      ],
      NUMEROLOGY: [
        {
          badge: 'NAME & VIBRATION',
          title: 'Chaldean & Vedic Name Harmony',
          description: 'Align brand names, business registrations, and baby Namakshar syllables gracefully.',
          linkLabel: 'Book Consultation',
          href: '#booking',
          opensBooking: true
        },
        {
          badge: 'MOBILE & HOUSE NO.',
          title: 'Property & Vehicle Number Checks',
          description: 'Practical vibrational compatibility checks grounded in your ruling natal planets.',
          linkLabel: 'Book Check',
          href: '#booking',
          opensBooking: true
        },
        {
          badge: 'BUSINESS TIMING',
          title: 'Launch & Incorporation Dates',
          description: 'Combine numerological harmony with Panchang Muhurta for new ventures.',
          linkLabel: 'Consult Team',
          href: '/astrologers/',
          opensBooking: false
        },
        {
          badge: '2027 FORECAST',
          title: 'Personal Year Timing Sync',
          description: 'Integrate personal annual transits with auspicious monthly dates.',
          linkLabel: 'View 2027 Report',
          href: '/reports/',
          opensBooking: false
        }
      ],
      'ASTRO VASTU': [
        {
          badge: 'MAIN ENTRANCE',
          title: 'Main Door Vastu Guide',
          description: 'Master N3, E3, S3, and W5 Devta padas, thresholds, lighting, and entrance remedies.',
          linkLabel: 'Read Article',
          href: '/blogs/main-door-vastu/',
          opensBooking: false
        },
        {
          badge: 'RESIDENTIAL',
          title: 'Home Sanctuary Zone Mapping',
          description: 'Balance Agni kitchen, Ishan mandir, and Nairutya master bedroom without structural breakage.',
          linkLabel: 'Vastu Consultation',
          href: '/services/main-door-vastu/',
          opensBooking: false
        },
        {
          badge: 'COMMERCIAL',
          title: 'Office & Factory Vastu Audits',
          description: 'Improve team retention, cash receivables, and executive clarity via workspace zoning.',
          linkLabel: 'Book Audit',
          href: '#booking',
          opensBooking: true
        },
        {
          badge: '16 ZONES',
          title: 'Interactive Vastu Concept Hub',
          description: 'Explore 19+ critical home and business Vastu zones with practical symptoms & fixes.',
          linkLabel: 'Explore Hub',
          href: '/',
          opensBooking: false
        }
      ],
      REMEDIES: [
        {
          badge: 'LAL KITAB',
          title: 'Simple Everyday Planetary Upaya',
          description: 'Practical, affordable gestures tailored to strengthen weak or afflicted chart houses.',
          linkLabel: 'Book Remedy Review',
          href: '#booking',
          opensBooking: true
        },
        {
          badge: 'ZERO DEMOLITION',
          title: 'Colour & Metal Balancing',
          description: 'Use copper, brass, earthy textures, and lighting placement instead of breaking walls.',
          linkLabel: 'Main Door Remedies',
          href: '/blogs/main-door-vastu/',
          opensBooking: false
        },
        {
          badge: 'TIMING DISCIPLINE',
          title: 'Chandra Tarabala Calendar',
          description: 'Know which days favour bold pitches and which call for calm consolidation.',
          linkLabel: 'Get 2027 Report',
          href: '/reports/',
          opensBooking: false
        },
        {
          badge: 'MANTRA & SEVA',
          title: 'Rashi-Specific Sacred Practices',
          description: 'Authentic mantra and Seva alignment suited to your Janma Nakshatra.',
          linkLabel: 'View Rashifal',
          href: '/horoscope/',
          opensBooking: false
        }
      ]
    } as Record<
      KnowHowTabId,
      Array<{
        badge: string;
        title: string;
        description: string;
        linkLabel: string;
        href: string;
        opensBooking?: boolean;
      }>
    >,
    ctaBanner: {
      eyebrow: 'PERSONALISED 1-ON-1 COUNSEL',
      heading: 'Your Next Clear Step Starts With One Focused Reading',
      body: 'Stop second-guessing conflicting advice. Connect with Hanish Bagga and certified Acharya Ganesh advisors for a confidential blueprint tailored to your chart.',
      buttonLabel: 'Book Your Session'
    }
  },
  howItWorks: {
    heading: 'Your Consultation in 3 Clear Steps',
    subtitle: 'Simple, transparent, and confidential from booking to action plan.',
    steps: [
      {
        number: '01',
        phase: 'STEP ONE',
        title: 'Share Birth Details & Focus Questions',
        description: 'Career, Marriage, Finance or Vastu'
      },
      {
        number: '02',
        phase: 'STEP TWO',
        title: 'Deep Chart & Transit Preparation',
        description: 'D1, D9, D10 & Dasha Reviewed Before Call'
      },
      {
        number: '03',
        phase: 'STEP THREE',
        title: 'Live 1-on-1 Session & Remedy Plan',
        description: 'Clear Timing Windows & Practical Upaya'
      }
    ]
  },
  whatToExpect: {
    eyebrow: 'SESSION DELIVERABLES',
    heading: 'What to Expect in Your Consultation',
    subtitle: 'Every session combines precision astronomical calculations with calm practical clarity.',
    items: [
      {
        title: '01 · Exact Lagna Check',
        description: 'Verification of D1, D9 Navamsha & D10 Dashamsha placements.'
      },
      {
        title: '02 · Dasha & Transit Timeline',
        description: 'Pinpoint favourable and caution windows over 12–24 months.'
      },
      {
        title: '03 · Core Question Deep Dive',
        description: 'Unrushed answers to your highest-priority career, love, or property doubts.'
      },
      {
        title: '04 · Non-Destructive Remedies',
        description: 'Zero-superstition, practical adjustments easy to maintain.'
      }
    ],
    orbitalServices: [
      {
        id: 'career',
        label: 'Career & D10 Timing',
        glyph: '♄',
        summary: 'Pinpoint promotion windows, role transitions, and 10th-house momentum cleanly.'
      },
      {
        id: 'vastu',
        label: 'Astro Vastu Mapping',
        glyph: '♃',
        summary: 'Synchronise your floor plan zones and entrance with your personal chart.'
      },
      {
        id: 'marriage',
        label: 'Marriage & Harmony',
        glyph: '♀',
        summary: 'Evaluates emotional resilience, timing, and Navamsha bond longevity.'
      },
      {
        id: 'wealth',
        label: 'Business & Wealth Flow',
        glyph: '☿',
        summary: 'Identify revenue leaks, partnership compatibility, and cash-flow stability.'
      }
    ],
    planetarySymbols: ['☉', '☽', '♂', '☿', '♃', '♀', '♄', '☊', '☋']
  }
};
