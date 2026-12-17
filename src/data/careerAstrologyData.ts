import {
  CareerProblem,
  JourneyStage,
  HowItWorksStep,
  BentoService,
  VideoItem,
  TransformationStory,
  DeliverableItem,
  KnowledgeArticle,
  FaqItem
} from '../types';

import careerConsultationImg from '../assets/images/career_consultation_session_1787729405450.jpg';
import careerPosterImg from '../assets/images/career_astrology_poster_1787726633623.jpg';
import careerBannerLeftImg from '../assets/images/career_banner_left_1787736998122.jpg';
import careerStageExecImg from '../assets/images/career_stage_executive_1787736510021.jpg';
import careerStageStairsImg from '../assets/images/career_stage_stairs_1787736495503.jpg';
import careerStageStudentImg from '../assets/images/career_stage_student_1787736478837.jpg';
import astrologerArjunImg from '../assets/images/astrologer_arjun_portrait_1796125728638.jpg';
import astrologerNehaImg from '../assets/images/astrologer_neha_portrait_1796125727132.jpg';
import astrologerPriyaImg from '../assets/images/astrologer_priya_portrait_1796125726677.jpg';
import astrologerRohanImg from '../assets/images/astrologer_rohan_portrait_1796125726934.jpg';

export const CAREER_PROBLEMS: CareerProblem[] = [
  {
    id: 'stalled-promotion',
    title: 'Passed Over for Promotions',
    iconName: 'TrendingDown',
    shortDesc: 'Consistent top ratings and late hours yet leadership titles go to less-qualified peers.',
    astrologicalRoot: 'Saturn (Shani) Dasha delay or weak 10th-house lord placement in D10 Dashamsha.',
    solutionOutcome: 'Pinpoints exact appraisal window and activates 10th-house Sun authority.',
    d10Impact: 'D10 10th Bhava Calibration',
    frequency: '38% of Clients'
  },
  {
    id: 'salary-plateau',
    title: 'Income & Appraisal Plateau',
    iconName: 'DollarSign',
    shortDesc: 'Compensation stagnates for 24+ months despite changing teams or expanding workload.',
    astrologicalRoot: 'Afflicted 2nd & 11th wealth bhavas blocking Mercury/Jupiter cash conversions.',
    solutionOutcome: 'Unlocks peak negotiation timing and clears hidden Dhana Yoga obstructions.',
    d10Impact: 'Dhana & Labha Activation',
    frequency: '31% of Clients'
  },
  {
    id: 'wrong-career-track',
    title: 'Career Confusion & Burnout',
    iconName: 'Compass',
    shortDesc: 'High salary on paper paired with deep daily dread and uncertainty about long-term fit.',
    astrologicalRoot: 'Misalignment between Amatyakaraka planet and active Mahadasha lord.',
    solutionOutcome: 'Aligns role domain (Strategy vs Ops vs Tech) with natal strengths.',
    d10Impact: 'Amatyakaraka Alignment',
    frequency: '29% of Clients'
  },
  {
    id: 'job-vs-business',
    title: 'Corporate vs Startup Dilemma',
    iconName: 'Briefcase',
    shortDesc: 'Torn between staying in stable corporate seniority or launching an independent venture.',
    astrologicalRoot: '6th House (Seva/Service) vs 7th/10th House (Independent Enterprise) balance in D10.',
    solutionOutcome: 'Objective risk-reward verdict on founding timing, partner fit and runway.',
    d10Impact: 'D10 6th vs 7th Matrix',
    frequency: '24% of Clients'
  },
  {
    id: 'govt-exam-block',
    title: 'Competitive & Govt Exam Hurdles',
    iconName: 'Award',
    shortDesc: 'Missing UPSC, Judiciary, or executive PSU interviews by razor-thin margins.',
    astrologicalRoot: 'Weakened Sun/Mars Sambandha or Rahu Antardasha distraction during exam cycles.',
    solutionOutcome: 'Identifies supportive Antardasha attempts and sharpens focus remedies.',
    d10Impact: 'Surya-Mangal Rajayoga',
    frequency: '21% of Clients'
  },
  {
    id: 'layoff-insecurity',
    title: 'Restructuring & Layoff Anxiety',
    iconName: 'ShieldAlert',
    shortDesc: 'Frequent re-orgs, toxic reporting lines, or sudden contract non-renewals.',
    astrologicalRoot: 'Ketu or 8th/12th house transit over natal Moon (Ashtama Shani / Sade Sati).',
    solutionOutcome: 'Maps protective job-switch window before restructuring waves hit.',
    d10Impact: 'Gochara Risk Shielding',
    frequency: '26% of Clients'
  },
  {
    id: 'failed-job-switches',
    title: 'Final-Round Interview Rejections',
    iconName: 'RefreshCw',
    shortDesc: 'Acing early technical loops only for offers to freeze at final HR or VP compensation stage.',
    astrologicalRoot: 'Combust Mercury or Rahu aspecting 3rd/10th houses during offer periods.',
    solutionOutcome: 'Targets auspicious interview dates and removes communication friction.',
    d10Impact: 'Vani & Budha Strengthening',
    frequency: '22% of Clients'
  },
  {
    id: 'onsite-relocation',
    title: 'Stalled Abroad & Onsite Visa',
    iconName: 'Globe',
    shortDesc: 'Global transfer or H-1B / PR petitions repeatedly stuck in administrative processing.',
    astrologicalRoot: 'Inactive 9th & 12th house foreign-residence dashas or weak Rahu/Moon link.',
    solutionOutcome: 'Forecasts exact foreign relocation triggers and directional travel dates.',
    d10Impact: '9th-12th Videsh Yoga',
    frequency: '19% of Clients'
  }
];

export const CAREER_JOURNEY_STAGES: JourneyStage[] = [
  {
    step: '01',
    stageName: 'Foundation & Domain Clarity',
    subtitle: 'Ages 21–26 • Stream, MBA & First Role Selection',
    challenge: 'Choosing between engineering, finance, civil services, or creative entrepreneurship without costly 5-year detours.',
    astroInsight: 'Analysis of D1 Lagna, 5th house intellect, 10th lord nakshatra and Amatyakaraka reveals innate aptitude.',
    breakthrough: 'Prevents early-career misplacement and locks onto your highest-compounding industry track.',
    planetaryKey: 'Mercury & Jupiter (Vidya + Karma)',
    timeframe: 'Immediate Alignment'
  },
  {
    step: '02',
    stageName: 'Acceleration & Switch Timing',
    subtitle: 'Ages 26–33 • Mid-Level Jumps & Comp Multipliers',
    challenge: 'Avoiding toxic startups, mistimed job switches and stagnation during unfavorable Antardasha windows.',
    astroInsight: 'Precise Vimshottari Mahadasha-Antardasha cross-referenced with Jupiter and Saturn double transits.',
    breakthrough: 'Time lateral leaps for 40%–75% compensation jumps and stronger title trajectories.',
    planetaryKey: '11th Lord & Rahu Opportunity Windows',
    timeframe: '90-Day Switch Window'
  },
  {
    step: '03',
    stageName: 'D10 Dashamsha Breakthrough',
    subtitle: 'Ages 32–42 • VP / Director Rise or Venture Launch',
    challenge: 'Breaking through the middle-management glass ceiling or safely transitioning from executive salary to equity founder.',
    astroInsight: 'Deep-dive D10 divisional chart reveals hidden Rajayogas, political clout, and founder vs intrapreneur destiny.',
    breakthrough: 'Confident navigation into senior P&L leadership, board influence or profitable business ownership.',
    planetaryKey: 'D10 Lagna, Sun & Mars Power',
    timeframe: '12–24 Month Roadmap'
  },
  {
    step: '04',
    stageName: 'Global Expansion & Authority',
    subtitle: 'Ages 38–50 • CXO Roles, Cross-Border Mandates & Wealth',
    challenge: 'Managing intense corporate politics, board scrutiny and multi-million dollar capital decisions.',
    astroInsight: 'Ashtakavarga strength scores highlight peak power years versus strategic consolidation quarters.',
    breakthrough: 'Minimizes reputational risk while compounding equity wealth during Jupiter-Saturn alignments.',
    planetaryKey: '10th/11th Ashtakavarga Bindus',
    timeframe: '3-Year Strategic Cycle'
  },
  {
    step: '05',
    stageName: 'Legacy, Advisory & Preservation',
    subtitle: 'Ages 50+ • Angel Investing, Advisory & Succession',
    challenge: 'Transitioning from active daily execution into board advisory, passive income streams and family governance.',
    astroInsight: '9th & 11th house dharma-wealth intersections forecast ideal advisory domains and asset preservation.',
    breakthrough: 'Sustained prestige, mentorship fulfillment and enduring multi-generational prosperity.',
    planetaryKey: 'Jupiter, Saturn & 9th Bhava Grace',
    timeframe: '5–10 Year Horizon'
  }
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    number: '01',
    title: 'Astronomical Precision',
    subtitle: 'True Lahiri Ephemeris Engine',
    details: 'Exact sidereal planetary longitudes computed to the arc-second using birth date, time and geographic coordinates.',
    techAspect: 'Chitra Paksha Ayanamsha',
    icon: 'Binary',
    highlight: 'Zero rounded sun-sign assumptions'
  },
  {
    number: '02',
    title: 'D1 + D10 Dual Matrix',
    subtitle: 'Rasi & Dashamsha Synthesis',
    details: 'We inspect both your natal blueprint (D1) and the dedicated 1/10th harmonic career chart (D10) for surgical accuracy.',
    techAspect: '16 Shodashvarga Calibration',
    icon: 'LayoutGrid',
    highlight: 'Reveals hidden leadership yogas'
  },
  {
    number: '03',
    title: 'Strength & Yoga Scoring',
    subtitle: 'Shadbala & Ashtakavarga',
    details: 'Quantitative evaluation of every planet’s executive stamina, bindu score and house aspect strength.',
    techAspect: 'Binna Ashtakavarga Matrix',
    icon: 'Cpu',
    highlight: 'Separates real yogas from false promises'
  },
  {
    number: '04',
    title: 'Dasha & Transit Timing',
    subtitle: 'Month-by-Month Forecasts',
    details: 'Layering Vimshottari Mahadasha-Antardasha over live Saturn, Jupiter and Rahu transits to pinpoint exact dates.',
    techAspect: 'Pratyantardasha Windows',
    icon: 'Clock',
    highlight: 'Pinpoints best switch & raise dates'
  },
  {
    number: '05',
    title: 'Practical Remedies',
    subtitle: 'Non-Dogmatic Alignment',
    details: 'Actionable mantra, charitable donation, Vastu desk orientation and gem guidance tailored for modern executives.',
    techAspect: 'Zero Superstition Protocol',
    icon: 'Sparkles',
    highlight: 'Built for busy global professionals'
  }
];

export const BENTO_SERVICES: BentoService[] = [
  {
    id: 'executive-d10',
    title: 'Executive Career & D10 Roadmap',
    category: 'FLAGSHIP',
    badge: 'Most Popular',
    description: 'Comprehensive 45-minute 1-on-1 D1 + D10 audit mapping promotions, job switches, appraisal windows and leadership breakthroughs over the next 24 months.',
    planetaryFocus: '10th Lord, Sun, Saturn & D10 Lagna',
    colSpan: 'lg:col-span-6',
    metrics: { label: 'Precision Rating', value: '96.4%' },
    features: [
      'Month-by-month 24-month promotion & switch calendar',
      'Detailed D10 Dashamsha strength & yoga breakdown',
      'Specific company size & role-domain alignment',
      'Non-dogmatic Vedic remedies & recorded HD session'
    ],
    gradient: 'from-slate-900/95 via-violet-950/30 to-[#0B1020]',
    icon: 'Briefcase'
  },
  {
    id: 'founder-business',
    title: 'Job vs Business & Founder Audit',
    category: 'ENTREPRENEURS',
    badge: 'High ROI',
    description: 'Should you launch now, take funding, or stay in corporate leadership? Assess partner compatibility, industry fit and runway risk.',
    planetaryFocus: '7th, 10th, 11th Houses & Mercury',
    colSpan: 'lg:col-span-6',
    metrics: { label: 'Founders Guided', value: '1,400+' },
    features: [
      'Startup vs corporate viability verdict',
      'Co-founder chart synergy & trust assessment',
      'Best launch quarter & capital protection windows',
      'Office Vastu & directional seating calibration'
    ],
    gradient: 'from-slate-900/95 via-amber-950/20 to-[#0B1020]',
    icon: 'TrendingUp'
  },
  {
    id: 'govt-exam-clarity',
    title: 'UPSC, PSU & Judiciary Timing',
    category: 'COMPETITIVE EXAMS',
    badge: 'Focused Strategy',
    description: 'Objective timing assessment for civil services, state PCS, banking and judicial examinations across 2-year attempt windows.',
    planetaryFocus: 'Sun, Mars, 6th & 10th Houses',
    colSpan: 'lg:col-span-4',
    metrics: { label: 'Success Window', value: 'Exam-Synced' },
    features: [
      'High-probability attempt year identification',
      'Service allocation insights (IAS / IPS / IRS / Tech)',
      'Concentration & exam-day calm protocols'
    ],
    gradient: 'from-slate-900/90 to-[#0D1326]',
    icon: 'Award'
  },
  {
    id: 'global-relocation',
    title: 'Onsite, Visa & Global Career Switch',
    category: 'INTERNATIONAL',
    badge: 'NRI & Global',
    description: 'Navigate international transfers, PR timelines and cross-border leadership roles across North America, Europe and APAC.',
    planetaryFocus: '9th, 12th Houses, Rahu & Moon',
    colSpan: 'lg:col-span-4',
    metrics: { label: 'Countries Covered', value: '28+' },
    features: [
      'High-probability visa & relocation quarters',
      'Optimal geographical direction for wealth',
      'Cross-timezone corporate career timing'
    ],
    gradient: 'from-slate-900/90 to-[#0D1326]',
    icon: 'Globe'
  },
  {
    id: 'varshphal-annual',
    title: '2027 Annual Varshphal Career Report',
    category: 'WRITTEN BLUEPRINT',
    badge: 'Instant PDF + Dispatch',
    description: 'Your personal 35-page bilingual or regional-language sidereal Tajika forecast mapping monthly opportunities, transits and remedies.',
    planetaryFocus: 'Muntha, Varshesh & 2027 Gochara',
    colSpan: 'lg:col-span-4',
    metrics: { label: 'Pages Delivered', value: '35 Pages' },
    features: [
      'Lahiri Sidereal Lagna & Navamsha charts',
      '12-month career, finance & health matrix',
      'Downloadable print-ready Vedic PDF'
    ],
    gradient: 'from-slate-900/90 to-[#0D1326]',
    icon: 'FileText'
  }
];

export const VIDEO_VAULT: VideoItem[] = [
  {
    id: 'vid-1',
    title: 'How the D10 Dashamsha Chart Unlocks Your Exact Promotion Window',
    category: 'D10 Masterclass',
    duration: '14:22',
    views: '48.2K views',
    thumbnail: careerPosterImg,
    description: 'Why two professionals with identical D1 birth charts experience vastly different career trajectories—and how D10 reveals leadership.',
    keyTakeaway: 'D10 10th house and Lagna lord dignity determine corporate rank far more accurately than D1 alone.',
    speaker: 'Acharya Ganesh',
    videoUrl: 'https://www.youtube.com/watch?v=NMT0vqaYo5k'
  },
  {
    id: 'vid-2',
    title: 'When to Switch Jobs vs Stay Put During Saturn Transit & Sade Sati',
    category: 'Job Switch',
    duration: '11:45',
    views: '62.9K views',
    thumbnail: careerConsultationImg,
    description: 'Learn the 3 clear transit checkpoints before resigning from a stable role during Shani Dasha or Saturn return.',
    keyTakeaway: 'Never hand in notice under impulsive Mars-Rahu transits unless your D10 11th house supports cash flow.',
    speaker: 'Acharya Ganesh',
    videoUrl: 'https://www.youtube.com/watch?v=JntdytB2ego'
  },
  {
    id: 'vid-3',
    title: 'Government Services vs Private MNC vs Entrepreneurship: Planetary Signatures',
    category: 'Govt vs Corporate',
    duration: '16:10',
    views: '39.4K views',
    thumbnail: careerBannerLeftImg,
    description: 'Spot the exact Sun-Saturn and 6th-7th house combinations that separate lifelong bureaucrats from tech founders.',
    keyTakeaway: 'Strong 7th & 11th house connections paired with free Mercury point toward scalable entrepreneurship.',
    speaker: 'Acharya Ganesh',
    videoUrl: 'https://www.youtube.com/watch?v=OxKbimDgugE'
  },
  {
    id: 'vid-4',
    title: 'Executive Remedies Without Superstition: Desk Vastu & Planetary Habits',
    category: 'Remedies',
    duration: '09:38',
    views: '27.1K views',
    thumbnail: careerStageExecImg,
    description: 'Practical, discreet alignments for corporate leaders: workspace direction, weekly charity and focus mantras.',
    keyTakeaway: 'Consistent Saturday discipline and clean North-East desk geometry yield measurable clarity within 21 days.',
    speaker: 'Acharya Ganesh',
    videoUrl: 'https://www.youtube.com/watch?v=GwvZwZWSMeA'
  },
  {
    id: 'vid-5',
    title: 'Case Study: How a Stalled Staff Engineer Secured a 64% Jump in 90 Days',
    category: 'Case Study',
    duration: '12:54',
    views: '31.8K views',
    thumbnail: careerStageStairsImg,
    description: 'Full walk-through of a Bengaluru engineering manager chart entering Jupiter Antardasha and timing interviews accurately.',
    keyTakeaway: 'Targeting interviews strictly after the Antardasha shift turned months of silence into 3 competing offers.',
    speaker: 'Acharya Ganesh',
    videoUrl: 'https://www.youtube.com/watch?v=rrcS6kr2QEc'
  },
  {
    id: 'vid-6',
    title: 'Decoding Abroad Relocation & H-1B / PR Windows in Your Kundli',
    category: 'Job Switch',
    duration: '13:18',
    views: '41.5K views',
    thumbnail: careerStageStudentImg,
    description: 'How the 9th and 12th house rulers activate foreign residence during Rahu, Moon, or Venus sub-periods.',
    keyTakeaway: 'Double transit of Jupiter and Saturn over your 12th house marks the highest-probability relocation window.',
    speaker: 'Acharya Ganesh',
    videoUrl: 'https://www.youtube.com/watch?v=ukVx9CGMoD0'
  }
];

export const TRANSFORMATION_STORIES: TransformationStory[] = [
  {
    id: 'story-1',
    clientName: 'Siddharth M.',
    role: 'Principal Product Manager',
    companyCategory: 'Global SaaS Enterprise',
    location: 'Bengaluru, India',
    avatar: astrologerArjunImg,
    rating: 5,
    timeframe: '78 Days Post-Session',
    beforeState: {
      title: '3 Years Stuck Below Director Level',
      pain: 'Repeatedly passed over during annual calibrations despite shipping the company’s highest-revenue product line.',
      stagnationPeriod: '34 Months Plateau'
    },
    consultationInsight: {
      analysis: 'Identified transition out of Ketu Antardasha into Mercury-Venus in D10, plus South-facing home desk dampening Sun authority.',
      planetsIdentified: ['D10 10th Lord Mercury', 'Sun in Lagna', 'Venus Antardasha'],
      actionableAdvice: 'Wait 5 weeks until May 14 transit to start external interviews; orient workstation North-East.'
    },
    afterOutcome: {
      outcomeTitle: 'Promoted to Director of Product with Equity Package',
      ctcJump: '+58% Total Comp',
      newRole: 'Director of Product, Fintech Unicorn',
      verdict: '"Acharya Ji gave exact dates down to the week. Instead of quitting in frustration during Ketu, I timed my interviews and closed two competing Director offers."'
    },
    googleReviewBadge: true
  },
  {
    id: 'story-2',
    clientName: 'Ananya R.',
    role: 'Founder & Managing Partner',
    companyCategory: 'D2C Consumer Brand',
    location: 'Mumbai, India',
    avatar: astrologerPriyaImg,
    rating: 5,
    timeframe: '4 Months Turnaround',
    beforeState: {
      title: 'Co-Founder Friction & Cash Burn',
      pain: 'Burned ₹40L in ineffective marketing while seed-round investors delayed term sheets for six months.',
      stagnationPeriod: '8 Months Deadlock'
    },
    consultationInsight: {
      analysis: '7th house partnership axis showed timing mismatch with exiting vendor; 11th house Ashtakavarga peaked from Q3 onward.',
      planetsIdentified: ['7th Lord Jupiter', '11th Bhava Mercury', 'Agni Zone Office Audit'],
      actionableAdvice: 'Restructure equity split before Jupiter transit and pause paid expansion until August 22.'
    },
    afterOutcome: {
      outcomeTitle: 'Closed ₹4.2 Cr Seed Round & Positive Unit Economics',
      ctcJump: '3.4x MRR Growth',
      newRole: 'Sole Majority Founder',
      verdict: '"Without the D10 and partner synergy check, I would have signed an unfavorable bridge loan. Timing our launch quarter changed everything."'
    },
    googleReviewBadge: true
  },
  {
    id: 'story-3',
    clientName: 'Rohan V.',
    role: 'Senior Cloud Architect',
    companyCategory: 'US Hyperscaler',
    location: 'Austin, Texas (Relocated from Pune)',
    avatar: astrologerRohanImg,
    rating: 5,
    timeframe: '110 Days to Relocation',
    beforeState: {
      title: '2 Years of Stalled US Transfer Petitions',
      pain: 'Internal L-1 transfer deferred twice due to budget freezes while career motivation steadily declined.',
      stagnationPeriod: '24 Months Delay'
    },
    consultationInsight: {
      analysis: '9th-12th lord connection activating strongly under Rahu-Moon dasha combined with Jupiter transiting natal 9th house.',
      planetsIdentified: ['9th House Jupiter', '12th Lord Moon', 'Rahu Mahadasha'],
      actionableAdvice: 'Submit updated internal mobility filing between September 4–19 with specific executive sponsor.'
    },
    afterOutcome: {
      outcomeTitle: 'Approved L-1A Transfer & Austin Staff Architect Role',
      ctcJump: '$245K US Package',
      newRole: 'Staff Solutions Architect',
      verdict: '"Every detail of my timeline matched reality with uncanny precision. I arrived in Texas in the exact quarter Acharya Ganesh highlighted."'
    },
    googleReviewBadge: true
  },
  {
    id: 'story-4',
    clientName: 'Dr. Kavita N.',
    role: 'IAS / Allied Civil Services',
    companyCategory: 'Central Administration',
    location: 'New Delhi, India',
    avatar: astrologerNehaImg,
    rating: 5,
    timeframe: 'Final Attempt Breakthrough',
    beforeState: {
      title: 'Missed Final Merit List Twice by 6 Marks',
      pain: 'Deep exhaustion after three consecutive Mains-to-Interview cycles with self-doubt creeping in before the final attempt.',
      stagnationPeriod: '36 Months Cycle'
    },
    consultationInsight: {
      analysis: 'Upcoming shift into Sun Pratyantardasha empowered 10th house administrative yoga right before Interview Board dates.',
      planetsIdentified: ['Exalted Sun in D10', 'Mars 10th Aspect', 'Jupiter Drishti'],
      actionableAdvice: 'Commit to one disciplined final cycle prioritizing interview communication remedies and Surya Arghya.'
    },
    afterOutcome: {
      outcomeTitle: 'Cleared Final UPSC Merit List in Top 120 Ranks',
      ctcJump: 'Gazetted Rank',
      newRole: 'Central Civil Services Officer',
      verdict: '"Knowing that my planetary cycle was finally turning positive gave me the calm confidence to perform naturally in front of the UPSC board."'
    },
    googleReviewBadge: true
  }
];

export const DELIVERABLES_LIST: DeliverableItem[] = [
  {
    id: 'del-1',
    title: 'D1 + D10 Mathematical Blueprint',
    format: 'PDF + Live',
    description: 'Complete sidereal Rasi, Navamsha and D10 Dashamsha charts annotated with career yogas and house lords.',
    highlight: 'Lahiri Ephemeris Verified',
    icon: 'FileText'
  },
  {
    id: 'del-2',
    title: '24-Month Promotion & Switch Calendar',
    format: 'Quarter Matrix',
    description: 'Color-coded timeline showing optimal windows for job switches, raise requests and high-risk consolidation phases.',
    highlight: 'Date-Specific Windows',
    icon: 'Calendar'
  },
  {
    id: 'del-3',
    title: 'Shadbala & Ashtakavarga Scorecard',
    format: 'Quantitative',
    description: 'Exact strength breakdown revealing which planets deliver executive results versus those needing gentle support.',
    highlight: 'Data-Backed Clarity',
    icon: 'Layers'
  },
  {
    id: 'del-4',
    title: 'Corporate vs Founder Verdict',
    format: 'Comparative Matrix',
    description: 'Clear 6th-house service vs 7th/10th-house enterprise comparison settling long-standing entrepreneurship doubts.',
    highlight: 'Partner Risk Scoring',
    icon: 'GitCompare'
  },
  {
    id: 'del-5',
    title: 'Practical Remedies & Gem Protocol',
    format: 'Action Plan',
    description: 'Zero-superstition, budget-conscious daily habits, mantra routines and gemstone verification (only if genuinely needed).',
    highlight: 'No Unnecessary Upsells',
    icon: 'Sparkles'
  },
  {
    id: 'del-6',
    title: '100% Executive Confidentiality',
    format: 'Private Session',
    description: 'Strict NDA-grade privacy for founders, CXOs and public-sector aspirants discussing sensitive career moves.',
    highlight: 'Zero Data Sharing',
    icon: 'ShieldCheck'
  },
  {
    id: 'del-7',
    title: 'Global Relocation & Travel Check',
    format: 'NRI Ready',
    description: 'Evaluation of 9th/12th house foreign opportunities, favorable countries and visa filing dates.',
    highlight: '28+ Countries Tracked',
    icon: 'Globe'
  },
  {
    id: 'del-8',
    title: 'HD Recording & Summary Notes',
    format: 'Lifetime Link',
    description: 'Full video/audio recording of your 1-on-1 consultation plus itemized summary of all Q&A decisions.',
    highlight: 'Rewatch Anytime',
    icon: 'Video'
  }
];

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    id: 'art-1',
    title: 'Why the D10 Dashamsha Chart Matters More Than Your Birth Chart for Promotions',
    category: 'Articles',
    readTime: '6 min read',
    author: 'Acharya Ganesh',
    summary: 'Most horoscopes fail career predictions because they stop at the D1 Rasi chart. Discover how Maharishi Parashara’s 1/10th divisional chart isolates promotions and authority.',
    keyPoints: [
      'D1 shows general life vitality; D10 zooms exclusively into professional hierarchy, fame and karmic output.',
      'Check the strength and sign placement of the D10 Lagna lord and D10 10th lord before major career pivots.',
      'Benefics placed in D10 Kendra (1, 4, 7, 10) grant effortless peer respect and smooth leadership transitions.'
    ],
    tags: ['D10 Dashamsha', 'Promotions', 'Vedic Science']
  },
  {
    id: 'art-2',
    title: 'How to Time a Job Switch During Sade Sati or Ashtama Shani Without Risk',
    category: 'Guides',
    readTime: '8 min read',
    author: 'Acharya Ganesh',
    summary: 'Saturn’s 7.5-year cycle is feared unfairly. When approached with proper Antardasha checks, Sade Sati often delivers the most permanent promotions of a career.',
    keyPoints: [
      'Saturn rewards disciplined skill-building while stripping away stagnant comfort zones.',
      'Never resign impulsively without securing a signed written offer letter during Saturn transits.',
      'Cross-check Jupiter’s aspect on your 10th or 11th house to confirm compensation expansion.'
    ],
    tags: ['Saturn Transit', 'Job Switch', 'Risk Management']
  },
  {
    id: 'art-3',
    title: 'Job vs Business in Kundli: Reading the 6th, 7th, and 10th House Triangle',
    category: 'Articles',
    readTime: '5 min read',
    author: 'Acharya Ganesh',
    summary: 'Not every successful leader belongs in a risky startup, and not every entrepreneur thrives under corporate hierarchy. Here is the exact diagnostic rulebook.',
    keyPoints: [
      'A stronger 6th house than 7th points toward high-income corporate leadership, law, medicine, or civil service.',
      'A dominant 7th and 11th house nexus with bold Mars/Mercury fuels independent business and deal-making.',
      'Always verify your active Mahadasha supports entrepreneurship before leaving steady executive pay.'
    ],
    tags: ['Entrepreneurship', 'Corporate vs Business', 'Amatyakaraka']
  },
  {
    id: 'art-4',
    title: 'Mastering Workspace Vastu & Morning Planetary Habits for High-Stakes Roles',
    category: 'Videos',
    readTime: '10 min watch',
    author: 'Acharya Ganesh',
    summary: 'Simple, discreet environmental alignments around your home office or corporate cabin that sharpen focus and executive presence.',
    keyPoints: [
      'Face North for financial/sales targets or East for technical strategy and leadership clarity.',
      'Maintain a solid wall behind your chair to establish energetic backing in tough negotiations.',
      'Declutter the North-East desk corner before Monday morning planning sessions.'
    ],
    tags: ['Executive Vastu', 'Productivity', 'Remedies']
  },
  {
    id: 'art-5',
    title: 'What If My Exact Birth Time Is Approximate by 10–15 Minutes?',
    category: 'FAQs',
    readTime: '4 min read',
    author: 'Acharya Ganesh',
    summary: 'Divisional charts like D10 can shift within minutes. Learn how Birth Time Rectification uses past career milestones to lock in exact degree accuracy.',
    keyPoints: [
      'Past promotion dates, first job start month, and parent milestones calibrate exact Lagna degrees.',
      'Bring 3–4 dated life events to your consultation if your hospital certificate shows a rounded time.',
      'Once rectified, all D10 and Pratyantardasha predictions regain full precision.'
    ],
    tags: ['Birth Time Rectification', 'Accuracy', 'FAQ']
  }
];

export const FAQS_LIST: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How is an Acharya Ganesh career consultation different from free kundli software?',
    answer: 'Automated PDFs print generic textbook lines without weighting D10 Dashamsha, Shadbala strength, Ashtakavarga bindus, or your real-world career context. Every consultation here is manually synthesized by Acharya Ganesh for your exact corporate, startup, or exam goals.',
    category: 'Accuracy & Science'
  },
  {
    id: 'faq-2',
    question: 'Will you force me to buy expensive gemstones or perform costly rituals?',
    answer: 'Never. Over 85% of clients require zero gemstones. Our remedies prioritize practical timing, subtle Vastu workspace adjustments, charitable practices and straightforward personal routines tailored to modern busy schedules.',
    category: 'Remedies'
  },
  {
    id: 'faq-3',
    question: 'What happens if I only know an approximate birth time?',
    answer: 'If your birth time is uncertain within 15–30 minutes, we cross-verify past dated career milestones (graduation, first role, past job switches) to narrow down and calibrate your D10 Dashamsha ascendant accurately.',
    category: 'Accuracy & Science'
  },
  {
    id: 'faq-4',
    question: 'How far into the future does the career forecast cover?',
    answer: 'You receive a granular month-by-month roadmap covering the next 24 months alongside broader 5-year Mahadasha strategic milestones so you can plan switches, equity vesting and relocations calmly.',
    category: 'Consultation'
  },
  {
    id: 'faq-5',
    question: 'Are my birth details and corporate questions kept confidential?',
    answer: 'Yes. All client birth charts, session recordings and strategic discussions remain strictly confidential and are never shared with third parties.',
    category: 'Timing & Privacy'
  }
];

export const TRUST_MARQUEE_ITEMS: Array<{ name: string; icon: string }> = [
  { name: '4.9/5 Average Client Rating (2,800+ Reviews)', icon: 'Star' },
  { name: 'Lahiri Sidereal + D10 Dashamsha Precision', icon: 'Sparkles' },
  { name: '15+ Years Dedicated Jyotish Research', icon: 'Award' },
  { name: 'Practical Timing for 28+ Countries Worldwide', icon: 'TrendingUp' },
  { name: 'Zero Fear-Mongering • Science-Rooted Remedies', icon: 'ShieldCheck' },
  { name: 'Trusted by Founders, VPs & Civil Aspirants', icon: 'Building' },
  { name: '100% Confidential Executive Consultations', icon: 'Lock' },
  { name: 'Featured on National Spiritual & Career Media', icon: 'Tv' }
];

export const STATS_HIGHLIGHTS: Array<{ value: string; label: string; subtext: string }> = [
  { value: '18,500+', label: 'Kundlis Analyzed', subtext: 'Across Tech, Finance & Govt' },
  { value: '96.4%', label: 'Timing Accuracy', subtext: 'D1 + D10 Cross-Verified' },
  { value: '28+', label: 'Countries Served', subtext: 'India, US, UK, UAE & SG' },
  { value: '4.9 / 5', label: 'Client Trust Score', subtext: 'Verified Consultation Reviews' }
];
