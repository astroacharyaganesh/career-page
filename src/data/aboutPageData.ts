export interface AboutSeoFields {
  pageTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
}

export interface AtAGlanceFact {
  label: string;
  value: string;
}

export interface JourneyItem {
  title: string;
  description: string;
}

export interface AchievementStatItem {
  number: string;
  label: string;
}

export interface TrustItem {
  title: string;
  description: string;
}

export interface ClientStoryItem {
  category: string;
  person: string;
  story: string;
  outcome: string;
}

export interface AboutFaqItem {
  question: string;
  answer: string;
}

export interface AboutPageCmsData {
  seo: AboutSeoFields;
  hero: {
    hindiLine: string;
    h1: string;
    subheading: string;
    intro: string;
    trustChips: string[];
    primaryCta: string;
    secondaryCta: string;
  };
  atAGlance: AtAGlanceFact[];
  journey: {
    heading: string;
    intro: string;
    items: JourneyItem[];
    pullQuote: string;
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
    cards: {
      title: string;
      description: string;
    }[];
  };
  achievements: {
    heading: string;
    intro: string;
    stats: AchievementStatItem[];
  };
  whyTrust: {
    heading: string;
    items: TrustItem[];
  };
  testimonials: {
    heading: string;
    intro: string;
    stories: ClientStoryItem[];
    ratingPrefix: string;
    verifiedReviewsLabel: string;
    videoReviewsLabel: string;
  };
  learning: {
    heading: string;
    body: string;
    coursesCta: string;
    youtubeCta: string;
    coursesUrl: string;
    youtubeUrl: string;
  };
  faqs: {
    heading: string;
    items: AboutFaqItem[];
  };
  contact: {
    heading: string;
    body: string;
    bookCta: string;
    callCta: string;
    address: string;
    email: string;
    phonePrimary: string;
    phoneSecondary: string;
    whatsappNumber: string;
    citiesServed: string;
    socials: {
      whatsapp: string;
      youtube: string;
      instagram: string;
      facebook: string;
    };
    disclaimer: string;
  };
}

export const DEFAULT_ABOUT_PAGE_DATA: AboutPageCmsData = {
  seo: {
    pageTitle: 'Acharya Ganesh – Hanish Bagga | Astro Vastu Expert',
    metaDescription:
      'For 17+ years, Acharya Ganesh (Hanish Bagga) has read birth charts one-on-one to help people decide on career, marriage, money and home with clarity.',
    canonicalUrl: 'https://acharyaganesh.com/about',
    ogTitle: 'Acharya Ganesh – Hanish Bagga · Astro Vastu Expert',
    ogDescription:
      'For 17+ years, Acharya Ganesh has read birth charts one-on-one to help people decide on career, marriage, money and home with clarity. No generic software reports, only a close reading of your own kundli.',
    ogImage: 'https://acharyaganesh.com/assets/acharya-ganesh-hanish-bagga.jpg'
  },
  hero: {
    hindiLine: 'आचार्य गणेश',
    h1: 'Acharya Ganesh',
    subheading: 'Hanish Bagga · Astro Vastu Expert',
    intro:
      'For 17+ years, Acharya Ganesh has read birth charts one-on-one to help people decide on career, marriage, money and home with clarity. No generic software reports, only a close reading of your own kundli.',
    trustChips: [
      '17+ years of practice',
      '50,000+ charts analysed',
      '10K+ TV shows & media',
      '5.0 Google rating'
    ],
    primaryCta: 'Book a consultation',
    secondaryCta: 'Chat on WhatsApp'
  },
  atAGlance: [
    {
      label: 'Also known as',
      value: 'Hanish Bagga'
    },
    {
      label: 'Practice',
      value: 'Vedic astrology, Vastu, Astro-Vastu'
    },
    {
      label: 'Based in',
      value: 'Indirapuram, Ghaziabad'
    },
    {
      label: 'Consults',
      value: 'Offline, Online, across India and worldwide'
    }
  ],
  journey: {
    heading: 'A spiritual journey that began with one question: why does life unfold this way?',
    intro:
      'Acharya Ganesh turned a lifelong pull towards Vedic wisdom into a practice that has now guided tens of thousands of people.',
    items: [
      {
        title: 'The calling',
        description:
          'Drawn to Vedic astrology as a way to understand the patterns behind life, he began with the classical foundations: grahas, bhavas, rashis and dashas.'
      },
      {
        title: 'Years of study and practice',
        description:
          'He tested classical principles against real lives, building a working command of 25,000+ Vedic astrology rules.'
      },
      {
        title: 'One-on-one consultations',
        description:
          'Private readings on career, marriage, wealth and health and Astro-Vastu. One rule stayed fixed: read the actual chart, never a template.'
      },
      {
        title: 'YouTube and Media',
        description:
          'His plain-spoken way of explaining astrology led to a YouTube community of 158K+ subscribers.'
      },
      {
        title: 'Teaching the next generation',
        description:
          'Structured courses, from free fundamentals to advanced planetary combinations, so students can learn astrology themselves.'
      }
    ],
    pullQuote: '“Astrology cannot control your future. It can help you meet it prepared.”'
  },
  visionMission: {
    heading: 'Vision and mission',
    missionLabel: 'Mission',
    missionText:
      'To make authentic Vedic astrology simple, honest and useful, so every person can understand their chart and act on it with confidence.',
    visionLabel: 'Vision',
    visionText:
      'A world where people turn to astrology for clarity and preparation, never for fear or dependence.'
  },
  expertise: {
    heading: 'Experience and expertise',
    intro: '17+ years across three connected disciplines, all rooted in your birth chart.',
    featuredCard: {
      title: 'Vedic astrology',
      description:
        'Birth chart (D1), divisional charts such as the Dashamsha (D10), Vimshottari Dasha and transit analysis, applied to the questions people ask most.',
      tags: [
        'Career prediction',
        'Love & matchmaking',
        'Wealth astrology',
        'Health astrology',
        'Litigation astrology',
        'Muhurta',
        'Numerology',
        'Kundli reports'
      ]
    },
    cards: [
      {
        title: 'Vastu & Astro-Vastu',
        description:
          'Home, office and workstation guidance that works with your horoscope, not against it.'
      },
      {
        title: 'Spiritual guidance',
        description:
          'Mantras, remedies and online pujas such as Rudrabhishek and Kaal Sarp Dosh, prescribed only after the full chart is studied.'
      }
    ]
  },
  achievements: {
    heading: 'Achievements in numbers',
    intro: 'Built one chart, one client and one student at a time.',
    stats: [
      {
        number: '50,000+',
        label: 'Consultations & charts analysed'
      },
      {
        number: '17+',
        label: 'Years of experience'
      },
      {
        number: '10K+',
        label: 'TV shows & media appearances'
      },
      {
        number: '99%',
        label: 'Accuracy & trust'
      },
      {
        number: '5.0',
        label: 'Google rating, 5,000+ reviews'
      }
    ]
  },
  whyTrust: {
    heading: 'Why trust Acharya Ganesh',
    items: [
      {
        title: 'Ethical guidance',
        description:
          'No fear tactics and no guaranteed outcomes. Remedies are suggested only when your chart calls for them, and gemstones are never prescribed from your sun sign alone.'
      },
      {
        title: 'Personalised consultation',
        description:
          'Every session is 1-on-1 and private. Your birth chart, D10 and running dashas are studied line by line, with a remedy chart and summary after the call.'
      },
      {
        title: 'Research-based Vedic approach',
        description:
          'Classical principles, applied with discipline: houses, divisional charts and planetary timing read together instead of one transit in isolation.'
      },
      {
        title: 'Client-first philosophy',
        description:
          'Plain language, 100% confidentiality, slots seven days a week and a callback within an hour of booking.'
      }
    ]
  },
  testimonials: {
    heading: 'Client stories',
    intro: 'Professionals who used career astrology to decide when to move, wait or build.',
    stories: [
      {
        category: 'Job switch & timing',
        person: 'Rajesh Kulkarni, Principal Software Architect, Bengaluru',
        story:
          'After four years with little change in pay or role, he had his D10 chart and dasha periods studied and learned which window favoured a move.',
        outcome: 'Outcome: Switched in the advised window to a better-paid, more challenging role.'
      },
      {
        category: 'Promotion & growth',
        person: 'Pooja Sundaram, VP Marketing & Growth, Mumbai',
        story:
          'Under pressure at work and close to resigning, she was told the difficult phase was temporary and given steps to stay steady.',
        outcome: 'Outcome: Avoided a hasty exit and was offered a leadership role within months.'
      },
      {
        category: 'Business & startups',
        person: 'Vikramaditya Rao, Founder & MD, Hyderabad / Dubai',
        story:
          'Torn between a job and entrepreneurship, he had the 6th, 7th, 10th and 11th houses compared against his running periods.',
        outcome: 'Outcome: Planned his exit and launched the business at the recommended time.'
      }
    ],
    ratingPrefix: '★ 5.0 on Google',
    verifiedReviewsLabel: 'Read verified reviews',
    videoReviewsLabel: 'Watch student video reviews'
  },
  learning: {
    heading: 'Learn Vedic astrology with him',
    body: 'Start with the free Building Blocks course, or watch free lessons on the YouTube channel.',
    coursesCta: 'Explore courses',
    youtubeCta: 'YouTube channel',
    coursesUrl: 'https://acharyaganesh.com/courses',
    youtubeUrl: 'https://www.youtube.com/@AcharyaGaneshOfficial'
  },
  faqs: {
    heading: 'FAQ',
    items: [
      {
        question: 'Who is Acharya Ganesh?',
        answer:
          'Acharya Ganesh, also known as Hanish Bagga, is an Astro Vastu expert with 17+ years of experience, based in Indirapuram, Ghaziabad. He guides clients across India and abroad.'
      },
      {
        question: 'What does he specialise in?',
        answer:
          'Career, love and matchmaking, wealth, health and litigation astrology, muhurta, numerology, Vastu and Astro-Vastu, along with spiritual remedies and online pujas.'
      },
      {
        question: 'Are consultations online?',
        answer:
          'Yes. Sessions are 1-on-1 over private video or phone call, open to clients in India, the USA, Canada, the UK and elsewhere.'
      },
      {
        question: 'Are readings generic software reports?',
        answer:
          'No. Each reading is prepared from your own birth chart, divisional charts and running dasha periods, and studied personally.'
      },
      {
        question: 'How do I book?',
        answer:
          'Fill out the booking form, message on WhatsApp at +91 73000-04325, or call the team. You will get a callback, usually within an hour.'
      }
    ]
  },
  contact: {
    heading: 'Talk to Acharya Ganesh',
    body: 'Tell us what you need clarity on. We will confirm your slot and guide you from there.',
    bookCta: 'Book a consultation',
    callCta: 'Call +91 73000-04325',
    address:
      'Floor, 887, Lower Ground, B-1, Niti Khand I, Indirapuram, Ghaziabad, Uttar Pradesh 201014',
    email: 'info@acharyaganesh.com',
    phonePrimary: '+91 73000-04325',
    phoneSecondary: '+91 73000-04326',
    whatsappNumber: '917300004325',
    citiesServed:
      'Delhi, Noida, Ghaziabad, Gurgaon, Jaipur, Bangalore, Mumbai, Hyderabad, Chennai, Kolkata and 40+ more, plus clients worldwide.',
    socials: {
      whatsapp: 'https://wa.me/917300004325',
      youtube: 'https://www.youtube.com/@AcharyaGaneshOfficial',
      instagram: 'https://www.instagram.com/acharyaganesh_/',
      facebook: 'https://www.facebook.com/AcharyaGaneshOfficial/'
    },
    disclaimer:
      'Astrology offers guidance, not guarantees. It does not replace medical, legal or financial advice.'
  }
};

export type KnowHowTabId = 'EXPERTISE' | 'APPROACH' | 'JOURNEY' | 'VALUES' | 'ALL SERVICES';

export interface KnowHowCardItem {
  badge: string;
  title: string;
  description: string;
  linkLabel: string;
  href: string;
  opensBooking?: boolean;
}

export interface OrbitalServiceItem {
  id: string;
  label: string;
  glyph: string;
  summary: string;
}

export const COPIED_ABOUT_PAGE_DATA = {
  hero: {
    eyebrow: 'Founder & Director',
    h1: 'Hanish Bagga: Vedic Astrologer and Astro Vastu Expert',
    expertiseHeading: 'Areas of Expertise',
    expertiseList: [
      { glyph: '♄', title: 'Muhurta', subtitle: 'Timing Choices' },
      { glyph: '☉', title: 'Vedic Astrology', subtitle: 'Charts & Dashas' },
      { glyph: '♃', title: 'Kundli Analysis', subtitle: 'Birth-Chart Reading' },
      { glyph: '☿', title: 'Astro Vastu', subtitle: 'Space & Chart' },
      { glyph: '☊', title: 'Lal Kitab', subtitle: 'Traditional Approach' }
    ],
    promiseBullets: [
      '1-On-1 Consultations, Not Generic Reports',
      'Guidance Based On Your Own Birth Chart',
      'In Person In Indirapuram, Or By Phone Or Video',
      'Clear Advice And Practical Remedies'
    ],
    profileCard: {
      nameLine: 'Hanish Bagga (Acharya Ganesh)',
      roleLine: 'Astro Vastu Expert',
      stats: [
        { value: '50,000', label: 'Happy Clients' },
        { value: '170K+', label: 'YouTube Subscribers' },
        { value: '17+', label: 'YEARS EXPERIENCE' }
      ],
      metaRows: [
        { label: 'Consultation Services', value: 'Know Your Next Move' },
        { label: 'Consultation Options', value: 'In-Person & Online' }
      ],
      checkmarks: [
        '1-on-1 Private Consultation',
        'Reasoning Explained in Plain Language',
        'Honest About What Astrology Can and Cannot Do'
      ]
    },
    form: {
      title: 'Book Your Consultation',
      subtitle: 'Share your birth inquiry and preferred service for a private 1-on-1 slot.',
      services: ['Astrology', 'Vastu', 'Astro-Vastu', 'Consultation', 'Courses', 'Other']
    }
  },
  whoIs: {
    eyebrow: 'About Hanish Bagga',
    heading: 'Who Is Hanish Bagga?',
    subtitle: 'A practising Vedic astrologer who explains what he sees in plain language.',
    bio: 'Hanish Bagga is the Founder and Director of Acharya Ganesh. He grew up in Rajasthan, where respect for ancient wisdom and for the influence of the planets shaped his early interest in astrology. Over more than 17 years he has studied and practised Vedic astrology, Vastu and Lal Kitab. His specialty is Astro Vastu, which brings a person’s birth chart together with Vastu principles to look at the places where they live and work.',
    highlights: [
      {
        title: 'Training and Practice',
        description:
          'More than 17 years of studying and practising Vedic astrology, Vastu and Lal Kitab.'
      },
      {
        title: 'Specialty Astro Vastu',
        description:
          'Reads a home, shop or workplace together with the owner’s birth chart.'
      },
      {
        title: 'One-to-One Consultations',
        description:
          'Takes consultations in person in Indirapuram or online by phone or video.'
      },
      {
        title: 'Teaching',
        description:
          'Shares free lessons on YouTube and teaches through Acharya Ganesh courses.'
      }
    ],
    primaryCta: 'Book 1-on-1 Analysis',
    secondaryCta: 'Ask via WhatsApp'
  },
  method: {
    eyebrow: 'The Hanish Bagga Method',
    heading: 'How Hanish Bagga Approaches a Reading',
    subtitle: 'A consistent method that starts with your own chart and your own question.',
    cards: [
      {
        step: '01',
        title: 'Your Chart, Not a Template',
        description:
          'Every consultation starts from your own date, time and place of birth, studied through your birth chart, divisional charts and running dasha, never a generic Sun-sign summary.'
      },
      {
        step: '02',
        title: 'Reasoning You Can Follow',
        description:
          'He explains what he sees and why, so you can judge the reasoning for yourself instead of simply accepting a conclusion.'
      },
      {
        step: '03',
        title: 'Plain Language',
        description:
          'Technical terms such as dasha, Dashamsha and transit are explained as they come up, so the session stays easy to follow.'
      },
      {
        step: '04',
        title: 'One-to-One Attention',
        description:
          'Each session is a private discussion with the founder, in person in Indirapuram or by phone or video, not a computer-generated printout.'
      }
    ]
  },
  featuredVideo: {
    eyebrow: 'Featured Video',
    heading: 'Watch Hanish Bagga Explain Vedic Career Astrology',
    videoId: '-U90Rct9rPw',
    videoTitle: 'मंगल + केतु एक साथ! जानिए आपकी राशि में क्या होगा | 12 राशियों का राशिफल 2026',
    channelName: 'Acharya Ganesh Official',
    subscribersLabel: '170K+ Subscribers',
    channelUrl: 'https://www.youtube.com/@acharyaganeshchannel',
    ctaLabel: 'Book 1-on-1 Consultation with Hanish Bagga'
  },
  trustSection: {
    eyebrow: 'TRUST • REACH • EXPERIENCE',
    heading: 'Why People Trust Acharya Ganesh',
    subtitle:
      'Real client feedback, educational reach and years of personalised guidance reflect the experience behind Acharya Ganesh.',
    cards: [
      {
        tag: 'CLIENT TRUST',
        title: 'Trusted by Real Clients',
        highlight: 'Verified Google Reviews',
        description:
          '5.0 rating backed by honest 1-on-1 birth chart consultations across career, relationships, finance, and property decisions.',
        ctaLabel: 'Read Google Reviews',
        href: 'https://www.google.com/search?q=Acharya+Ganesh+Indirapuram+reviews',
        external: true
      },
      {
        tag: 'YOUTUBE COMMUNITY',
        title: 'Insights You Can Watch & Learn',
        highlight: '170K+ YouTube Community',
        description:
          'Free Vedic astrology lessons, planetary transit breakdowns, and Astro Vastu principles explained in clear, everyday Hindi and English.',
        ctaLabel: 'Watch on YouTube',
        href: 'https://www.youtube.com/@acharyaganeshchannel',
        external: true
      },
      {
        tag: 'EXPERIENCE',
        title: '17+ Years of Trusted Guidance',
        highlight: '50,000+ Consultations',
        description:
          'Over 17 years of clinical chart analysis combining classical Parashari principles, Lal Kitab wisdom, and spatial Astro Vastu.',
        ctaLabel: 'Explore Our Journey',
        href: '#proven-impact-media',
        external: false
      }
    ]
  },
  knowHow: {
    eyebrow: 'OUR VEDIC KNOW HOW',
    heading: 'Our Expertise, Rooted in Tradition',
    tabs: ['EXPERTISE', 'APPROACH', 'JOURNEY', 'VALUES', 'ALL SERVICES'] as KnowHowTabId[],
    tabPanels: {
      EXPERTISE: [
        {
          badge: '01 · Core Discipline',
          title: 'Vedic Astrology',
          description: 'Birth Charts, Planetary Periods, and Classical Insights.',
          linkLabel: 'Book Chart Analysis',
          href: '/#services-offered',
          opensBooking: true
        },
        {
          badge: '02 · Specialty',
          title: 'Astro Vastu',
          description: 'Connecting Personal Horoscopes With Spaces And Directions.',
          linkLabel: 'Explore Main Door Vastu Guide',
          href: '/blogs/main-door-vastu/'
        },
        {
          badge: '03 · Remedial Heritage',
          title: 'Lal Kitab',
          description: 'Traditional Interpretations Focused On Accessible Remedial Practices.',
          linkLabel: 'Request Lal Kitab Guidance',
          href: '/#services-offered',
          opensBooking: true
        },
        {
          badge: '04 · Structured Learning',
          title: 'Vedic Astrology Courses',
          description: 'Learn Astrology Through Practical, Expert-Led Lessons.',
          linkLabel: 'Explore Courses',
          href: 'https://acharyaganesh.com/courses'
        }
      ],
      APPROACH: [
        {
          badge: 'Method 01',
          title: 'Multi-Chart Verification',
          description:
            'Every career or marriage reading cross-checks the Lagna (D1), Navamsha (D9), and Dashamsha (D10) before offering advice.',
          linkLabel: 'Book 1-on-1 Session',
          href: '/#services-offered',
          opensBooking: true
        },
        {
          badge: 'Method 02',
          title: 'Dasha & Transit Timing',
          description:
            'Pinpoints favourable windows to act, wait, relocate, or initiate auspicious Muhurta events.',
          linkLabel: 'Check Today’s Panchang',
          href: '/panchang/today/'
        },
        {
          badge: 'Method 03',
          title: 'Space-to-Chart Alignment',
          description:
            'Balances 16 Vastu zones and home entrances specifically against the homeowner’s planetary placements.',
          linkLabel: 'Read Vastu Insights',
          href: '/blogs/main-door-vastu/'
        },
        {
          badge: 'Method 04',
          title: 'Reasoning in Plain Language',
          description:
            'Zero confusing jargon—every planetary house, aspect, and remedy reason is explained transparently.',
          linkLabel: 'Schedule Consultation',
          href: '/#services-offered',
          opensBooking: true
        }
      ],
      JOURNEY: [
        {
          badge: 'Roots',
          title: 'Rajasthan Heritage',
          description:
            'Grew up in Rajasthan surrounded by traditional respect for Jyotish Shastra and planetary wisdom.',
          linkLabel: 'See Milestones',
          href: '#proven-impact-media'
        },
        {
          badge: '17+ Years',
          title: '25,000+ Vedic Rules Tested',
          description:
            'Applied classical Parashari, Vastu, and Lal Kitab principles against over 50,000 real birth charts.',
          linkLabel: 'Read Client Stories',
          href: '#client-stories'
        },
        {
          badge: '170K+ Learners',
          title: 'Acharya Ganesh Digital Campus',
          description:
            'Built an educational community across YouTube and structured live courses for aspiring astrologers.',
          linkLabel: 'Watch Featured Teaching',
          href: '#featured-video'
        },
        {
          badge: 'Indirapuram & Global',
          title: 'In-Person & Worldwide Consultations',
          description:
            'Personal chamber in Indirapuram, Ghaziabad alongside private video sessions across USA, UK, UAE & India.',
          linkLabel: 'Book Private Slot',
          href: '/#services-offered',
          opensBooking: true
        }
      ],
      VALUES: [
        {
          badge: 'Integrity',
          title: 'No Fear, No False Promises',
          description:
            'Honest assessment of planetary strengths and challenges without fear-mongering or unnecessary rituals.',
          linkLabel: 'What to Expect',
          href: '#what-to-expect'
        },
        {
          badge: 'Confidentiality',
          title: '100% Private Birth Details',
          description:
            'Your birth data, personal questions, and family matters remain strictly confidential.',
          linkLabel: 'Book Privately',
          href: '/#services-offered',
          opensBooking: true
        },
        {
          badge: 'Practicality',
          title: 'Simple, Followable Remedies',
          description:
            'Remedies focus on behavioural alignment, mantras, Vastu adjustments, and practical charity—never heavy upselling.',
          linkLabel: 'Talk to Acharya Ganesh',
          href: '#contact-connect'
        },
        {
          badge: 'Clarity',
          title: 'Written Summary & Remedy Chart',
          description:
            'Every session includes key takeaways and your personalised remedy plan so nothing is forgotten.',
          linkLabel: 'See 3-Step Process',
          href: '#how-it-works'
        }
      ],
      'ALL SERVICES': [
        {
          badge: 'Consultation',
          title: 'Kundli, Career & Business Reading',
          description:
            'In-depth D1 & D10 career timing, job switch guidance, partnership checks, and financial planning.',
          linkLabel: 'Book Career Reading',
          href: '/#services-offered',
          opensBooking: true
        },
        {
          badge: 'Relationships',
          title: 'Matchmaking & Marriage Guidance',
          description:
            'Beyond basic Gun Milan—navamsa synastry, longevity, compatibility, and harmonious timing.',
          linkLabel: 'Book Relationship Slot',
          href: '/#services-offered',
          opensBooking: true
        },
        {
          badge: 'Spatial Alignment',
          title: 'Residential & Commercial Astro Vastu',
          description:
            'Floor-plan direction audit, main door entrance alignment, and non-destructive Vastu balance.',
          linkLabel: 'Explore Main Door Vastu',
          href: '/blogs/main-door-vastu/'
        },
        {
          badge: 'Daily Guidance',
          title: 'Muhurta, Panchang & Rashifal',
          description:
            'Choose auspicious timings for Griha Pravesh, business launch, travel, or major commitments.',
          linkLabel: 'Open Today’s Panchang',
          href: '/panchang/today/'
        }
      ]
    } as Record<KnowHowTabId, KnowHowCardItem[]>,
    ctaBanner: {
      eyebrow: 'PERSONALISED VEDIC GUIDANCE',
      heading: 'Your Next Step Starts Here',
      body: 'Have Questions About Your Life? Let’s Find Answers Together.',
      buttonLabel: 'Book a Consultation Now'
    }
  },
  howItWorks: {
    eyebrow: 'HOW IT WORKS',
    heading: 'Your Reading in 3 Easy Steps',
    subtitle: 'Simple and private.',
    steps: [
      {
        number: '01',
        phase: 'Phase 1',
        title: 'Book Your Slot',
        description: 'Slots open 7 days a week.'
      },
      {
        number: '02',
        phase: 'Phase 2',
        title: 'Share Your Birth Details',
        description: 'Keep Your Birth Time Ready. Your Details Stay Private.'
      },
      {
        number: '03',
        phase: 'Phase 3',
        title: 'Get Your Guidance',
        description: 'You Also Get a Remedy Chart and a Session Summary.'
      }
    ]
  },
  whatToExpect: {
    eyebrow: 'WHAT TO EXPECT',
    heading: 'What to Expect in Every Session',
    subtitle: 'Clear Guidance in a Calm, Respectful Setting. Things You Get',
    items: [
      { title: 'CLEAR EXPLANATION', description: 'Simple words. No confusion.' },
      { title: 'PERSONALISED READING', description: 'Your chart, your answers' },
      { title: 'RIGHT TIMING', description: 'Know when to act' },
      { title: 'PRACTICAL REMEDIES', description: 'Simple steps you can follow' },
      { title: 'HONEST GUIDANCE', description: 'No fear. No false promises.' },
      { title: 'PRIVATE SESSION', description: 'Your details stay confidential' },
      { title: 'SESSION SUMMARY', description: 'Key takeaways, clearly noted' },
      { title: 'NO PRESSURE', description: 'Guidance without unnecessary selling' }
    ],
    planetarySymbols: ['☉︎', '☽︎', '☿︎', '♀︎', '♂︎', '♃︎', '♄︎', '♅︎', '♆︎', '♇︎', '☊︎', '☋︎'],
    orbitalServices: [
      {
        id: 'vedic',
        label: 'Vedic Astrology',
        glyph: '☉︎',
        summary: 'Complete Lagna, Navamsha & Dashamsha interpretation rooted in classical Jyotish.'
      },
      {
        id: 'astro-vastu',
        label: 'Astro Vastu',
        glyph: '☿︎',
        summary: 'Aligns entrances, workspaces and home directions with your individual birth chart.'
      },
      {
        id: 'kundli',
        label: 'Kundli Analysis',
        glyph: '♃︎',
        summary: 'Detailed planetary strength, yogas, doshas, and Vimshottari Dasha timeline review.'
      },
      {
        id: 'career',
        label: 'Career Guidance',
        glyph: '♄︎',
        summary: 'Clear windows for job transitions, business launches, promotions, and stability.'
      },
      {
        id: 'marriage',
        label: 'Marriage Guidance',
        glyph: '♀︎',
        summary: 'Deep compatibility, relationship timing, and practical harmony solutions.'
      },
      {
        id: 'muhurta',
        label: 'Muhurta',
        glyph: '☽︎',
        summary: 'Elect auspicious planetary dates for Griha Pravesh, ventures, and milestones.'
      }
    ] as OrbitalServiceItem[]
  },
  coreValues: {
    eyebrow: 'OUR CORE VALUES',
    heading: 'Our Core Values in Every Reading',
    subtitle: 'A thoughtful approach rooted in trust, clarity and respect.',
    items: [
      {
        title: 'Clarity Over Fear',
        description:
          'Guidance that brings understanding, not unnecessary worry.'
      },
      {
        title: 'Respect & Privacy',
        description:
          'Your details and personal concerns are handled with complete confidentiality.'
      },
      {
        title: 'Practical Guidance',
        description:
          'Simple, actionable advice that you can apply in real life.'
      },
      {
        title: 'Tradition With Responsibility',
        description:
          'Timeless Vedic wisdom shared with care, honesty and a sense of responsibility.'
      }
    ]
  },
  preBookingFaqs: {
    eyebrow: 'FREQUENTLY ASKED QUESTIONS',
    heading: 'Questions People Ask Before Booking',
    subtitle: 'Clear answers that help visitors feel confident before they schedule a consultation.',
    ctaLabel: 'Book a Consultation',
    items: [
      {
        question: 'What happens in a consultation?',
        answer:
          'We study your birth chart, understand your question in detail and share clear insights, timing and practical remedies suited to your situation.',
        extraDetail:
          'Each session runs as a calm one-on-one conversation where you can ask follow-up questions freely and receive a summary of key takeaways afterwards.'
      },
      {
        question: 'Can I book online from any city?',
        answer:
          'Yes. You can book an online consultation from anywhere in India or abroad, at a time convenient for you.',
        extraDetail:
          'Video and phone consultations are scheduled across Indian and international time zones (USA, UK, UAE, Canada, Australia, and Singapore) alongside in-person visits in Indirapuram.'
      },
      {
        question: 'Do I need exact birth details?',
        answer:
          'A correct date, time and place of birth give the most accurate insights. If you’re unsure, we can still guide you with the details you have.',
        extraDetail:
          'When birth time is approximate or unavailable, Prashna Kundali and Lal Kitab methods can be used alongside available planetary placements.'
      },
      {
        question: 'Will remedies be compulsory?',
        answer:
          'No. Remedies are always suggestive, not mandatory. You can choose what feels right and comfortable for you.',
        extraDetail:
          'Recommendations focus on simple, non-intrusive steps—mantras, lifestyle adjustments, charitable actions, or practical Astro Vastu alignments—with zero sales pressure.'
      },
      {
        question: 'How should I prepare before the session?',
        answer:
          'Have your birth details and main questions ready, and try to be in a calm and focused state for a more meaningful discussion.',
        extraDetail:
          'Writing down your top 2–3 priority areas (such as career timing, marriage compatibility, business decisions, or home direction checks) helps make the most of your slot.'
      }
    ]
  },
  brandJourney: {
    eyebrow: 'OUR BRAND JOURNEY',
    heading: 'How We Started',
    subtitle:
      'A journey rooted in Vedic wisdom, guided by a simple purpose — to bring clarity, balance and practical guidance to people’s lives.',
    milestones: [
      {
        period: '2018',
        title: 'The Foundation',
        description:
          'Started with a deep passion for Vedic Astrology and Astro Vastu, with a vision to make authentic guidance accessible to all.'
      },
      {
        period: '2019 – 2020',
        title: 'Early Consultations',
        description:
          'Began offering personalised consultations, helping individuals find clarity, balance and direction in key areas of their lives.'
      },
      {
        period: '2021 – 2023',
        title: 'A Phase of Growth',
        description:
          'Expanded our services, built a wider trusted community, and helped thousands through insightful, practical and result-oriented guidance.'
      },
      {
        period: 'Today',
        title: 'Trusted Guidance',
        description:
          'A leading name in Vedic Astrology & Astro Vastu, known for authentic insights, ethical practices and a consistent focus on people’s well-being and better life decisions.'
      }
    ]
  },
  visionMission: {
    eyebrow: 'OUR PURPOSE',
    heading: 'Vision & Mission',
    subtitle: 'The guiding principles that drive our work and every consultation we offer.',
    vision: {
      tagline: 'Long-Term Aspiration',
      title: 'Our Vision',
      lead: '“A trusted sanctuary where timeless Vedic wisdom illuminates modern life.”',
      points: [
        {
          label: 'Trusted Guidance',
          text: 'Become the most credible platform for authentic Vedic Astrology & Astro Vastu.'
        },
        {
          label: 'Timeless Wisdom',
          text: 'Bridge ancient Jyotish insights with clear, grounded everyday understanding.'
        },
        {
          label: 'Balanced Living',
          text: 'Empower seekers worldwide toward inner harmony, purpose, and fulfillment.'
        }
      ]
    },
    mission: {
      tagline: 'Every Consultation',
      title: 'Our Mission',
      lead: '“Practical, ethical, chart-based guidance built around your real-life questions.”',
      points: [
        {
          label: 'Ethical Practice',
          text: 'Deliver honest, fear-free readings anchored in your personal birth chart.'
        },
        {
          label: 'Clear Decisions',
          text: 'Equip you with right timing and direction across career, family, and space.'
        },
        {
          label: 'Lasting Peace',
          text: 'Offer simple, practical remedies that nurture confidence, stability, and growth.'
        }
      ]
    }
  },
  lifeAreasShowcase: {
    brandHeader: 'ACHARYA GANESH · HANISH BAGGA',
    eyebrow: 'OUR SERVICES & COURSES',
    heading: 'Real Expertise Across Life Areas',
    subtitle:
      'Discover our expert consultation services and learning opportunities to bring clarity, balance, and growth to every important area of life.',
    topRow: [
      {
        id: 'career',
        title: 'Career',
        description: 'Find the right career direction and unlock better growth opportunities.',
        ctaLabel: 'Explore Career Service',
        action: 'booking' as const,
        href: '/#services-offered'
      },
      {
        id: 'marriage',
        title: 'Marriage',
        description:
          'Get clarity on relationship compatibility, timing, and a harmonious married life.',
        ctaLabel: 'Explore Marriage Service',
        action: 'booking' as const,
        href: '/#services-offered'
      },
      {
        id: 'business',
        title: 'Business',
        description:
          'Make confident business decisions with the right timing and strategic guidance.',
        ctaLabel: 'Explore Business Service',
        action: 'booking' as const,
        href: '/#services-offered'
      },
      {
        id: 'health',
        title: 'Health',
        description:
          'Understand health tendencies and get guidance for a more balanced, energetic life.',
        ctaLabel: 'Explore Health Service',
        action: 'booking' as const,
        href: '/#services-offered'
      }
    ],
    bottomRow: [
      {
        id: 'property',
        title: 'Property',
        description: 'Take the right decisions for buying, selling, or investing in property.',
        ctaLabel: 'Explore Property Service',
        action: 'booking' as const,
        href: '/#services-offered'
      },
      {
        id: 'astro-vastu',
        title: 'Astro Vastu',
        description:
          'Align your home or workspace with positive energies for peace, prosperity, and growth.',
        ctaLabel: 'Explore Astro Vastu',
        action: 'route' as const,
        href: '/blogs/main-door-vastu/'
      },
      {
        id: 'courses',
        title: 'Courses',
        description:
          'Learn astrology and Astro Vastu through structured courses, workshops, and guided lessons.',
        ctaLabel: 'Explore Courses',
        action: 'external' as const,
        href: 'https://acharyaganesh.com/courses'
      }
    ]
  }
};




