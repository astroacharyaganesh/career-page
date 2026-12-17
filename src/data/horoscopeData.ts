export type ZodiacId =
  | 'aries'
  | 'taurus'
  | 'gemini'
  | 'cancer'
  | 'leo'
  | 'virgo'
  | 'libra'
  | 'scorpio'
  | 'sagittarius'
  | 'capricorn'
  | 'aquarius'
  | 'pisces';

export type HoroscopePeriod = 'Daily' | 'Weekly' | 'Monthly' | 'Yearly';

export type HoroscopePeriodSlug =
  | 'daily-horoscope'
  | 'weekly-horoscope'
  | 'monthly-horoscope'
  | 'yearly-horoscope';

export const HOROSCOPE_PERIODS: HoroscopePeriod[] = ['Daily', 'Weekly', 'Monthly', 'Yearly'];

export const PERIOD_TO_SLUG: Record<HoroscopePeriod, HoroscopePeriodSlug> = {
  Daily: 'daily-horoscope',
  Weekly: 'weekly-horoscope',
  Monthly: 'monthly-horoscope',
  Yearly: 'yearly-horoscope'
};

export const SLUG_TO_PERIOD: Record<HoroscopePeriodSlug, HoroscopePeriod> = {
  'daily-horoscope': 'Daily',
  'weekly-horoscope': 'Weekly',
  'monthly-horoscope': 'Monthly',
  'yearly-horoscope': 'Yearly'
};

export interface DailyWeeklyReading {
  overall: string;
  career: string;
  love: string;
  finance: string;
  health: string;
  family: string;
  luckyNumber: number;
  luckyColour: string;
  luckyColourHex: string;
}

export interface MonthlyReading {
  overview: string;
  careerBusiness: string;
  loveMarriage: string;
  moneyFinance: string;
  health: string;
  familyRelationships: string;
  opportunities: string;
  avoid: string;
  luckyNumber: number;
  luckyColour: string;
  luckyColourHex: string;
}

export interface YearlyReading {
  overview: string;
  careerGrowth: string;
  business: string;
  loveRelationships: string;
  marriage: string;
  moneyWealth: string;
  healthWellness: string;
  family: string;
  education: string;
  travel: string;
  bestMonths: string;
  opportunities: string;
  challengingPeriods: string;
  luckyNumber: number;
  luckyColour: string;
  luckyColourHex: string;
}

export interface ZodiacHoroscopeProfile {
  id: ZodiacId;
  name: string;
  vedicName: string;
  glyph: string;
  rulingPlanet: string;
  element: 'Fire' | 'Earth' | 'Air' | 'Water';
  moonSyllables: string;
  planetaryInsight: string;
  daily: DailyWeeklyReading;
  weekly: DailyWeeklyReading;
  monthly: MonthlyReading;
  yearly: YearlyReading;
}

export const ZODIAC_HOROSCOPES: ZodiacHoroscopeProfile[] = [
  {
    id: 'aries',
    name: 'Aries',
    vedicName: 'Mesha',
    glyph: '♈︎',
    rulingPlanet: 'Mars (Mangal)',
    element: 'Fire',
    moonSyllables: 'Chu, Che, Cho, La, Li, Lu, Le, Lo, A',
    planetaryInsight: 'Channel Mars initiative through measured priorities rather than reactive haste.',
    daily: {
      overall: 'Clear initiative favours morning outreach, decisive follow-ups, and clearing pending work early.',
      career: 'Take ownership of one delayed deliverable before noon; senior stakeholders respond well to concise updates.',
      love: 'Honest warmth diffuses tension quickly—listen without rushing to fix every concern immediately.',
      finance: 'Good day for reviewing recurring subscriptions; postpone spontaneous gadget or luxury spending.',
      health: 'Brisk morning movement steadies restless Agni energy; hydrate well before evening.',
      family: 'A straightforward conversation with elders brings practical agreement on household schedules.',
      luckyNumber: 9,
      luckyColour: 'Vermilion Coral',
      luckyColourHex: '#C84B31'
    },
    weekly: {
      overall: 'Steady momentum builds from midweek once scattered commitments are trimmed into an actionable sequence.',
      career: 'Midweek presentations and client proposals gain traction when backed by verified timelines.',
      love: 'Shared outdoor routines or quiet dinner conversation rebuilds warmth and mutual patience.',
      finance: 'Review budget allocations on Thursday; avoid high-risk short-term speculation before Saturday.',
      health: 'Protect sleep hours and balance screen fatigue with evening neck and shoulder stretching.',
      family: 'Relatives look to your practical judgement; avoid sharp remarks when travel plans shift.',
      luckyNumber: 3,
      luckyColour: 'Saffron Amber',
      luckyColourHex: '#D9822B'
    },
    monthly: {
      overview: 'Structured action turns ambition into tangible progress across career visibility and personal discipline.',
      careerBusiness: 'Strong window for role upgrades, leadership reviews, and reorganising stagnant workflows.',
      loveMarriage: 'Sincere reliability matters more than grand gestures; clarify expectations calmly.',
      moneyFinance: 'Gradual inflow improves after the second week; keep emergency reserves ring-fenced.',
      health: 'Avoid overheating meals late at night and keep consistent walking or pranayama habits.',
      familyRelationships: 'Constructive home maintenance or celebration planning strengthens domestic harmony.',
      opportunities: 'Mentorship conversations and cross-city work inquiries opening in the second half.',
      avoid: 'Impatient ultimatums in negotiations or skipping documentation checks.',
      luckyNumber: 1,
      luckyColour: 'Warm Crimson',
      luckyColourHex: '#9E2A2B'
    },
    yearly: {
      overview: 'A pivotal year of consolidating leadership credibility, disciplined wealth building, and grounded relationships.',
      careerGrowth: 'Visibility rises during key Jupiter-Saturn supportive phases; document achievements consistently.',
      business: 'Measured expansion in core services outperforms scattered side ventures.',
      loveRelationships: 'Emotional maturity deepens bonds when ego takes a back seat to attentive listening.',
      marriage: 'Favourable discussions for committed couples clarifying residence, finances, and family roles.',
      moneyWealth: 'Systematic savings and conservative asset allocation steadily compound by year-end.',
      healthWellness: 'Pace intense work sprints with weekly rest days to preserve stamina and digestion.',
      family: 'Property upkeep and supportive milestones among younger family members bring cheer.',
      education: 'Competitive exams and technical certifications benefit from timed mock practice.',
      travel: 'Purposeful work and pilgrimage journeys flourish in spring and post-monsoon quarters.',
      bestMonths: 'February, May, October & November',
      opportunities: 'Strategic role transitions, advisory roles, and structured long-term partnerships.',
      challengingPeriods: 'March caution around rushed contracts; July vigilance on throat and sleep hygiene.',
      luckyNumber: 9,
      luckyColour: 'Deep Scarlet Gold',
      luckyColourHex: '#B8332A'
    }
  },
  {
    id: 'taurus',
    name: 'Taurus',
    vedicName: 'Vrishabha',
    glyph: '♉︎',
    rulingPlanet: 'Venus (Shukra)',
    element: 'Earth',
    moonSyllables: 'I, U, E, O, Va, Vi, Vu, Ve, Vo',
    planetaryInsight: 'Venusian grace rewards patience, tactile craft, and steady financial stewardship.',
    daily: {
      overall: 'Grounded rhythm aids practical decisions, aesthetics at home, and calm relationship dialogue.',
      career: 'Methodical execution outshines noisy meetings; polish details others overlook.',
      love: 'Thoughtful affection and reliable presence deepen trust effortlessly.',
      finance: 'Favourable day for comparing long-term savings options and auditing household expenses.',
      health: 'Keep meals light and balanced; soothe throat and vocal strain with warm water.',
      family: 'Domestic comfort improves through peaceful meals and shared practical planning.',
      luckyNumber: 6,
      luckyColour: 'Ivory Pearl',
      luckyColourHex: '#E8DFCA'
    },
    weekly: {
      overall: 'Tangible progress arrives through patient follow-through, sound money choices, and harmonious teamwork.',
      career: 'Clients appreciate dependability; secure written confirmation on scope and timelines.',
      love: 'Gentle humour and dedicated offline time restore closeness midweek.',
      finance: 'Positive cash-flow alignment; review insurance and fixed deposits calmly.',
      health: 'Steady walking and mindful portion control uplift energy.',
      family: 'Home decor improvements or family gatherings run smoothly toward the weekend.',
      luckyNumber: 2,
      luckyColour: 'Sage Emerald',
      luckyColourHex: '#4F7942'
    },
    monthly: {
      overview: 'A stabilising cycle supporting financial consolidation, creative refinement, and serene domestic progress.',
      careerBusiness: 'Steady client retention and reputation gains through consistent delivery quality.',
      loveMarriage: 'Warm mutual understanding strengthens commitment; resolve stubborn standoffs early.',
      moneyFinance: 'Good period for clearing small dues and structuring systematic investments.',
      health: 'Monitor sugar and heavy comfort foods; prioritise regular evening wind-down.',
      familyRelationships: 'Supportive conversations around shared assets and elder wellbeing.',
      opportunities: 'Creative collaborations, boutique hospitality or design mandates, and property clarity.',
      avoid: 'Clinging to outdated routines when gentle adaptation saves effort.',
      luckyNumber: 6,
      luckyColour: 'Cream Sand',
      luckyColourHex: '#D8C39E'
    },
    yearly: {
      overview: 'Steady prosperity grows when earthy pragmatism pairs with openness to wise counsel.',
      careerGrowth: 'Incremental authority and trusted domain leadership build durable career equity.',
      business: 'High-retention client models and quality-driven pricing elevate margins cleanly.',
      loveRelationships: 'Sincere devotion nurtures calm partnership stability throughout the year.',
      marriage: 'Auspicious windows support formal family introductions and harmonious home setup.',
      moneyWealth: 'Tangible asset accumulation, property upkeep, and disciplined treasury habits thrive.',
      healthWellness: 'Neck care, balanced metabolism, and peaceful sleep routines maintain high vitality.',
      family: 'Peaceful milestones at home reward patient mediation and generosity.',
      education: 'Finance, arts, architecture, and applied sciences show steady academic results.',
      travel: 'Restorative coastal or heritage retreats recharge spirits mid-year.',
      bestMonths: 'January, April, August & December',
      opportunities: 'Long-term wealth structuring, real-estate due diligence, and artisan ventures.',
      challengingPeriods: 'June expense spikes; late-September friction from inflexibility.',
      luckyNumber: 6,
      luckyColour: 'Silk Cream & Emerald',
      luckyColourHex: '#6B8E6E'
    }
  },
  {
    id: 'gemini',
    name: 'Gemini',
    vedicName: 'Mithuna',
    glyph: '♊︎',
    rulingPlanet: 'Mercury (Budha)',
    element: 'Air',
    moonSyllables: 'Ka, Ki, Ku, Gha, Nga, Chha, Ke, Ko, Ha',
    planetaryInsight: 'Mercury sharpens wit and versatility—focus ideas into two clear priorities.',
    daily: {
      overall: 'Crisp communication opens doors; verify messages and figures before hitting send.',
      career: 'Writing, pitching, and analytical coordination flow swiftly during morning hours.',
      love: 'Playful dialogue sparks closeness when paired with genuine presence.',
      finance: 'Good moment to negotiate service terms; avoid impulse online checkout buys.',
      health: 'Give busy thoughts a midday screen break and breathe deeply.',
      family: 'Helpful exchanges with siblings or cousins clarify upcoming arrangements.',
      luckyNumber: 5,
      luckyColour: 'Emerald Mint',
      luckyColourHex: '#2E8B57'
    },
    weekly: {
      overall: 'Dynamic conversations and smart scheduling move stalled projects forward smoothly.',
      career: 'Networking, editing, and vendor coordination bring fast breakthroughs around Wednesday.',
      love: 'Share curiosities openly rather than over-analysing mixed signals.',
      finance: 'Track minor digital outgoings carefully to protect weekly savings.',
      health: 'Consistent hydration and wrist-shoulder mobility prevent nervous fatigue.',
      family: 'Short family visits or joyful phone catch-ups lift domestic mood.',
      luckyNumber: 5,
      luckyColour: 'Olive Leaf',
      luckyColourHex: '#6B8E23'
    },
    monthly: {
      overview: 'Intellectual agility unlocks fresh collaborations once noisy distractions are pruned away.',
      careerBusiness: 'Strong month for media, commerce, consulting, and technology documentation.',
      loveMarriage: 'Curious, transparent dialogue resolves misunderstandings quickly.',
      moneyFinance: 'Multiple small revenue streams steady overall cash flow.',
      health: 'Guard respiratory comfort during weather shifts and keep sleep regular.',
      familyRelationships: 'Clear scheduling prevents last-minute misunderstandings at home.',
      opportunities: 'Short courses, speaking invitations, and analytical consulting leads.',
      avoid: 'Overpromising delivery timelines across too many simultaneous tasks.',
      luckyNumber: 3,
      luckyColour: 'Jade Green',
      luckyColourHex: '#3A7D5C'
    },
    yearly: {
      overview: 'An intellectually fertile year rewards structured writing, strategic alliances, and focused execution.',
      careerGrowth: 'Communication mastery and cross-functional adaptability earn meaningful promotions.',
      business: 'Digital distribution, advisory retainers, and sharp positioning multiply reach.',
      loveRelationships: 'Mental compatibility anchors affection when backed by consistent follow-through.',
      marriage: 'Candid conversations align shared career and domestic schedules harmoniously.',
      moneyWealth: 'Diversified income grows best when paired with automated monthly investing.',
      healthWellness: 'Calm pranayama balances Vata-Air restlessness and supports deep rest.',
      family: 'Extended kinship bonds strengthen through celebrations and educational support.',
      education: 'Standout gains in languages, data analytics, law, and communications.',
      travel: 'Frequent productive short business trips highlight spring and autumn.',
      bestMonths: 'March, June, September & November',
      opportunities: 'Publishing, media partnerships, multi-city consulting, and skill upgrades.',
      challengingPeriods: 'February miscommunications; August decision fatigue from scattered options.',
      luckyNumber: 5,
      luckyColour: 'Forest Emerald',
      luckyColourHex: '#2C6E49'
    }
  },
  {
    id: 'cancer',
    name: 'Cancer',
    vedicName: 'Karka',
    glyph: '♋︎',
    rulingPlanet: 'Moon (Chandra)',
    element: 'Water',
    moonSyllables: 'Hi, Hu, He, Ho, Da, Di, Du, De, Do',
    planetaryInsight: 'Honour lunar intuition while keeping emotional boundaries steady and clear.',
    daily: {
      overall: 'Quiet intuition guides wise choices in home comforts, caring ties, and steady work.',
      career: 'Supportive behind-the-scenes planning outperforms public confrontation today.',
      love: 'Gentle empathy creates safe space for heartfelt conversations.',
      finance: 'Good day for reviewing household provisions and conservative savings.',
      health: 'Warm cooked meals and calm evening rest restore digestive and emotional ease.',
      family: 'Nurturing gestures toward mother or elders bring lasting blessings.',
      luckyNumber: 2,
      luckyColour: 'Moonlit Silver',
      luckyColourHex: '#CBD5E1'
    },
    weekly: {
      overall: 'Emotional clarity rises steadily as domestic priorities and work rhythms harmonise.',
      career: 'Patient stewardship wins trust; document project milestones calmly.',
      love: 'Sincere care speaks louder than assumptions; voice needs tenderly.',
      finance: 'Steady weekly flow; review property maintenance costs pragmatically.',
      health: 'Stay hydrated and protect peaceful sleep hygiene.',
      family: 'Warm kitchen gatherings and family traditions soothe recent stress.',
      luckyNumber: 7,
      luckyColour: 'Pearl White',
      luckyColourHex: '#F4F1EA'
    },
    monthly: {
      overview: 'Deepening inner resilience empowers smarter boundary choices in work and home life.',
      careerBusiness: 'People-centric roles, education, real estate, and healthcare see steady demand.',
      loveMarriage: 'Affection flourishes when past grievances are released cleanly.',
      moneyFinance: 'Safe domestic budgeting protects long-term savings goals.',
      health: 'Balance fluid retention and chest sensitivity with gentle morning walks.',
      familyRelationships: 'Supportive family milestones bring quiet pride and togetherness.',
      opportunities: 'Real-estate clarity, nurturing advisory work, and homeland connections.',
      avoid: 'Absorbing others’ anxiety as personal responsibility.',
      luckyNumber: 2,
      luckyColour: 'Conch Ivory',
      luckyColourHex: '#E9E2D0'
    },
    yearly: {
      overview: 'A deeply restorative year transforming emotional sensitivity into intuitive wisdom and security.',
      careerGrowth: 'Steady credibility growth in leadership roles requiring empathy and foresight.',
      business: 'Trusted word-of-mouth referrals strengthen loyal clientele sustainably.',
      loveRelationships: 'Heartfelt devotion deepens as emotional security matures.',
      marriage: 'Harmonious domestic nesting, home upgrades, or auspicious family ceremonies.',
      moneyWealth: 'Property, balanced fixed income, and prudent family wealth planning flourish.',
      healthWellness: 'Emotional peace, gentle yoga, and mindful nutrition safeguard vitality.',
      family: 'Joyful multi-generational bonding and stronger ancestral connection.',
      education: 'Strong intuitive grasp in psychology, history, design, and medicine.',
      travel: 'Sacred river pilgrimages and serene family vacations recharge the soul.',
      bestMonths: 'January, May, July & October',
      opportunities: 'Residential property upgrades, advisory depth, and family enterprise stability.',
      challengingPeriods: 'April emotional sensitivity; November schedule overload.',
      luckyNumber: 2,
      luckyColour: 'Chandra Pearl',
      luckyColourHex: '#D6D9E0'
    }
  },
  {
    id: 'leo',
    name: 'Leo',
    vedicName: 'Simha',
    glyph: '♌︎',
    rulingPlanet: 'Sun (Surya)',
    element: 'Fire',
    moonSyllables: 'Ma, Mi, Mu, Me, Mo, Ta, Ti, Tu, Te',
    planetaryInsight: 'Surya radiance inspires others brightest when paired with generous humility.',
    daily: {
      overall: 'Natural poise attracts attention; lead with clarity, warmth, and prepared facts.',
      career: 'Good window for presenting strategic plans or mentoring junior teammates.',
      love: 'Generous appreciation melts reserve and invites vibrant connection.',
      finance: 'Evaluate prestige purchases carefully; focus on lasting quality over show.',
      health: 'Early sunlight and upright posture keep vitality and focus sharp.',
      family: 'Celebrate shared achievements warmly without dominating dinner discussions.',
      luckyNumber: 1,
      luckyColour: 'Imperial Gold',
      luckyColourHex: '#D4A037'
    },
    weekly: {
      overall: 'Creative authority shines through consistent preparation and magnanimous teamwork.',
      career: 'Visibility with leadership improves midweek; articulate clear outcomes.',
      love: 'Planned quality time rekindles admiration and playful romance.',
      finance: 'Solid income discipline balances festive or hospitality outlays.',
      health: 'Cardiovascular movement and balanced potassium-rich foods support stamina.',
      family: 'Fatherly or mentor guidance strengthens household confidence.',
      luckyNumber: 9,
      luckyColour: 'Sunlit Saffron',
      luckyColourHex: '#E09F3E'
    },
    monthly: {
      overview: 'Bold creative leadership brings recognition when grounded in measurable execution.',
      careerBusiness: 'Executive influence rises; streamline delegation so key priorities excel.',
      loveMarriage: 'Warmth and mutual respect elevate partnership joy.',
      moneyFinance: 'Good prospects for bonuses or fee upgrades backed by clear deliverables.',
      health: 'Protect spine, eyes, and hydration during high-output weeks.',
      familyRelationships: 'Proud family occasions call for gracious hospitality.',
      opportunities: 'Public speaking, brand leadership, government or institutional mandates.',
      avoid: 'Pride-driven arguments over minor procedural details.',
      luckyNumber: 1,
      luckyColour: 'Marigold Copper',
      luckyColourHex: '#C67D30'
    },
    yearly: {
      overview: 'A radiant year of stepping into authentic authority, creative distinction, and noble stewardship.',
      careerGrowth: 'Senior responsibilities and respected advisory stature expand through steady integrity.',
      business: 'Strong personal brand equity unlocks premium retainers and strategic alliances.',
      loveRelationships: 'Sincere warmth and loyalty make relationships resilient and joyful.',
      marriage: 'Mutual admiration thrives when partners share both ambition and quiet leisure.',
      moneyWealth: 'Focused capital allocation and royalty or equity growth reward patience.',
      healthWellness: 'Heart-healthy cardio and steady morning light nurture lifelong vigour.',
      family: 'Leadership at family milestones earns lasting gratitude across generations.',
      education: 'Standout success in management, public policy, performing arts, and governance.',
      travel: 'Sunny cultural journeys and executive retreats punctuate spring and winter.',
      bestMonths: 'February, April, August & December',
      opportunities: 'Executive elevation, authoritative speaking, and legacy projects.',
      challengingPeriods: 'May ego clashes; October fatigue from overcommitting.',
      luckyNumber: 1,
      luckyColour: 'Surya Gold',
      luckyColourHex: '#D19327'
    }
  },
  {
    id: 'virgo',
    name: 'Virgo',
    vedicName: 'Kanya',
    glyph: '♍︎',
    rulingPlanet: 'Mercury (Budha)',
    element: 'Earth',
    moonSyllables: 'To, Pa, Pi, Pu, Sha, Na, Tha, Pe, Po',
    planetaryInsight: 'Precision is a gift when used to solve problems rather than over-critique.',
    daily: {
      overall: 'Methodical focus clears backlogs smoothly and brings calm order to daily routines.',
      career: 'Audits, spreadsheets, healthcare, and operational fixes shine under your eye.',
      love: 'Thoughtful practical help expresses care powerfully; soften overly critical phrasing.',
      finance: 'Great day to reconcile invoices, tax records, and recurring bills.',
      health: 'Simple fibre-rich home food supports gut comfort and steady alertness.',
      family: 'Helpful organisation eases household logistics for everyone.',
      luckyNumber: 5,
      luckyColour: 'Sage Olive',
      luckyColourHex: '#6E8B5B'
    },
    weekly: {
      overall: 'Refined systems and calm troubleshooting deliver reliable results across every area.',
      career: 'Clean documentation solves recurring bottlenecks by Thursday.',
      love: 'Patient listening bridges subtle misunderstandings.',
      finance: 'Prudent comparison shopping saves meaningfully on essential upgrades.',
      health: 'Steady sleep hygiene settles perfectionist overthinking.',
      family: 'Supportive health or schedule care for elders runs efficiently.',
      luckyNumber: 6,
      luckyColour: 'Soft Moss',
      luckyColourHex: '#7A9A65'
    },
    monthly: {
      overview: 'Analytical clarity refines work craft, financial efficiency, and holistic daily wellness.',
      careerBusiness: 'Process improvements and specialised skill delivery earn high client trust.',
      loveMarriage: 'Appreciating small kind efforts nurtures quiet harmony.',
      moneyFinance: 'Disciplined expense tracking increases monthly surplus.',
      health: 'Mindful digestion, posture breaks, and nature walks restore balance.',
      familyRelationships: 'Clear responsibilities keep shared routines friction-free.',
      opportunities: 'Operational consulting, technical certifications, and wellness habits.',
      avoid: 'Delaying good launches in pursuit of unattainable perfection.',
      luckyNumber: 5,
      luckyColour: 'Pista Green',
      luckyColourHex: '#5F8D6B'
    },
    yearly: {
      overview: 'A deeply productive year turning quiet mastery and service excellence into lasting prosperity.',
      careerGrowth: 'Reputation for impeccable execution opens senior specialist and advisory pathways.',
      business: 'Workflow automation and high-precision service packages expand profitability.',
      loveRelationships: 'Sincere dependability builds quiet confidence and warm intimacy.',
      marriage: 'Practical alignment around wellness, finances, and shared routines strengthens harmony.',
      moneyWealth: 'Zero-waste budgeting and steady compounding build enviable reserves.',
      healthWellness: 'Consistent herbal routines, gut balance, and disciplined ergonomics excel.',
      family: 'Constructive service keeps household affairs calm and well-cared-for.',
      education: 'Distinct excellence in analytics, accounting, medicine, and Vedic Shastra study.',
      travel: 'Well-planned research, wellness, or work trips proceed seamlessly.',
      bestMonths: 'January, March, September & November',
      opportunities: 'Specialist advisory mandates, clean operational scaling, and health renewal.',
      challengingPeriods: 'June nervous strain; December minor schedule disruptions.',
      luckyNumber: 5,
      luckyColour: 'Emerald Sage',
      luckyColourHex: '#4A7C59'
    }
  },
  {
    id: 'libra',
    name: 'Libra',
    vedicName: 'Tula',
    glyph: '♎︎',
    rulingPlanet: 'Venus (Shukra)',
    element: 'Air',
    moonSyllables: 'Ra, Ri, Ru, Re, Ro, Ta, Ti, Tu, Te',
    planetaryInsight: 'True harmony chooses fair clarity over silent people-pleasing.',
    daily: {
      overall: 'Balanced diplomacy smooths partnerships, aesthetic decisions, and social grace.',
      career: 'Collaborative reviews and client diplomacy succeed when agreements are specific.',
      love: 'Graceful conversation and mutual attentiveness deepen romantic harmony.',
      finance: 'Good eye for balanced value; split shared costs transparently.',
      health: 'Hydrate evenly and keep lower-back posture relaxed during desk hours.',
      family: 'Tactful mediation brings consensus on upcoming celebrations.',
      luckyNumber: 6,
      luckyColour: 'Rose Ivory',
      luckyColourHex: '#E5B8B7'
    },
    weekly: {
      overall: 'Equilibrium returns through honest prioritization and graceful teamwork.',
      career: 'Legal, design, and client-facing projects advance cleanly toward Friday.',
      love: 'Shared cultural outings or music revive tenderness.',
      finance: 'Review joint budgets cleanly to eliminate silent friction.',
      health: 'Gentle stretching and kidney hydration support daily freshness.',
      family: 'Peaceful compromises keep household warmth intact.',
      luckyNumber: 7,
      luckyColour: 'Pastel Champagne',
      luckyColourHex: '#E6D3B3'
    },
    monthly: {
      overview: 'Partnership fairness, refined taste, and steady negotiations define an uplifting cycle.',
      careerBusiness: 'Joint ventures and advisory agreements prosper with clearly written terms.',
      loveMarriage: 'Committed bonds flourish when both voices feel equally heard.',
      moneyFinance: 'Balanced saving vs lifestyle enjoyment sustains steady wealth.',
      health: 'Maintain balanced electrolytes and avoid late-night sugar spikes.',
      familyRelationships: 'Elegant hospitality and fair decisions bring everyone together.',
      opportunities: 'Strategic alliances, brand aesthetics, and diplomatic mediation.',
      avoid: 'Postponing necessary decisions merely to avoid mild discomfort.',
      luckyNumber: 6,
      luckyColour: 'Soft Pearl',
      luckyColourHex: '#DFD3C3'
    },
    yearly: {
      overview: 'A gracious year uniting balanced partnerships, creative stature, and poised material progress.',
      careerGrowth: 'Coalition building, consulting, and leadership fairness accelerate recognition.',
      business: 'Win-win client contracts and tasteful brand upgrades elevate enterprise value.',
      loveRelationships: 'Mutual grace and honest communication enrich emotional fulfilment.',
      marriage: 'Favourable planetary blessings for engagements, vows, and marital renewal.',
      moneyWealth: 'Balanced portfolios and partnership revenue align steadily.',
      healthWellness: 'Restorative rhythm between social energy and quiet solitude preserves vigour.',
      family: 'Harmonious domestic aesthetics and supportive sibling ties shine.',
      education: 'Strength in law, diplomacy, fine arts, architecture, and human psychology.',
      travel: 'Scenic cultural retreats and balanced leisure trips brighten mid-year.',
      bestMonths: 'February, May, October & December',
      opportunities: 'High-trust joint ventures, design consulting, and legal harmony.',
      challengingPeriods: 'April indecision delays; August partnership boundaries test.',
      luckyNumber: 6,
      luckyColour: 'Silk Rose Gold',
      luckyColourHex: '#C99789'
    }
  },
  {
    id: 'scorpio',
    name: 'Scorpio',
    vedicName: 'Vrishchika',
    glyph: '♏︎',
    rulingPlanet: 'Mars (Mangal)',
    element: 'Water',
    moonSyllables: 'To, Na, Ni, Nu, Ne, No, Ya, Yi, Yu',
    planetaryInsight: 'Deep focus transforms complexity when steered with calm trust instead of suspicion.',
    daily: {
      overall: 'Piercing insight uncovers hidden solutions; act quietly and let results speak.',
      career: 'Research, turnaround planning, and confidential strategy make major headway.',
      love: 'Sincere vulnerability deepens intimacy far more than guarded testing.',
      finance: 'Good day to audit debt, insurance, or joint holdings privately.',
      health: 'Release jaw and shoulder tension through quiet evening breathing.',
      family: 'Respect unspoken feelings while keeping promises firm and kind.',
      luckyNumber: 9,
      luckyColour: 'Deep Maroon',
      luckyColourHex: '#7A1C24'
    },
    weekly: {
      overall: 'Quiet transformation clears lingering blocks and strengthens inner conviction.',
      career: 'Solve an intricate technical or financial puzzle midweek with focused grit.',
      love: 'Honest emotional reassurance dissolves unspoken doubts cleanly.',
      finance: 'Debt pruning and tax hygiene pay clear long-term dividends.',
      health: 'Prioritise restful water intake and uncluttered sleep hours.',
      family: 'Private resolution of legacy or property matters brings relief.',
      luckyNumber: 4,
      luckyColour: 'Burgundy Garnet',
      luckyColourHex: '#6E1423'
    },
    monthly: {
      overview: 'Focused depth turns intense challenges into breakthroughs in resilience and mastery.',
      careerBusiness: 'Strong cycle for audit, research, medicine, Jyotish, and deep transformation.',
      loveMarriage: 'Loyal devotion flourishes when trust replaces silent brooding.',
      moneyFinance: 'Smart restructuring improves net worth steadily.',
      health: 'Calm cooling foods and steady meditation tame emotional intensity.',
      familyRelationships: 'Protective care steadies loved ones through transition.',
      opportunities: 'Strategic turnarounds, deep research mandates, and inheritance clarity.',
      avoid: 'Replaying old grievances or reacting from unverified suspicion.',
      luckyNumber: 9,
      luckyColour: 'Copper Crimson',
      luckyColourHex: '#8C2D2D'
    },
    yearly: {
      overview: 'A transformative year rewarding fearless self-mastery, research depth, and loyal bonds.',
      careerGrowth: 'Crisis-solving poise earns high respect in complex or confidential mandates.',
      business: 'High-value niche specialisation builds unshakeable moat and client loyalty.',
      loveRelationships: 'Transformative honesty deepens soulful intimacy.',
      marriage: 'Deeper emotional fidelity as shared long-term goals crystallise.',
      moneyWealth: 'Debt reduction, asset protection, and disciplined compounding advance cleanly.',
      healthWellness: 'Regenerative rest, detox habits, and emotional release guard vitality.',
      family: 'Ancestral clarity and courageous stewardship protect family security.',
      education: 'Remarkable breakthroughs in psychology, medical science, occult, and strategy.',
      travel: 'Transformative temple pilgrimages and quiet nature retreats rejuvenate.',
      bestMonths: 'March, July, November & December',
      opportunities: 'Complex problem solving, deep research, and long-horizon capital strategy.',
      challengingPeriods: 'May power struggles; September fatigue from guarding too tightly.',
      luckyNumber: 9,
      luckyColour: 'SacredSindoor',
      luckyColourHex: '#8B1E24'
    }
  },
  {
    id: 'sagittarius',
    name: 'Sagittarius',
    vedicName: 'Dhanu',
    glyph: '♐︎',
    rulingPlanet: 'Jupiter (Brihaspati)',
    element: 'Fire',
    moonSyllables: 'Ye, Yo, Bha, Bhi, Bhu, Dha, Pha, Dha, Bhe',
    planetaryInsight: 'Dharmic optimism expands furthest when anchored in practical follow-through.',
    daily: {
      overall: 'Uplifting perspective favours learning, mentorship, and honest forward planning.',
      career: 'Teaching, advisory work, and long-range strategy sessions thrive today.',
      love: 'Open-hearted humour and shared ideals brighten companionship.',
      finance: 'Good perspective on education or travel budgets; verify small fine print.',
      health: 'Brisk open-air walking refreshes hip and thigh flexibility.',
      family: 'Inspiring counsel uplifts younger family members cleanly.',
      luckyNumber: 3,
      luckyColour: 'Turmeric Yellow',
      luckyColourHex: '#D4A017'
    },
    weekly: {
      overall: 'Generous vision aligns with concrete steps as mentors and collaborators respond warmly.',
      career: 'Publishing, higher education, and global client outreach gain fresh traction.',
      love: 'Plan a shared learning experience or scenic excursion together.',
      finance: 'Measured ethical investing brings steady peace of mind.',
      health: 'Keep liver-friendly clean meals and outdoors sunlight steady.',
      family: 'Traditions, Guru blessings, or charitable acts enrich domestic peace.',
      luckyNumber: 3,
      luckyColour: 'Saffron Gold',
      luckyColourHex: '#DAA520'
    },
    monthly: {
      overview: 'Expanding horizons in wisdom, travel, and purposeful leadership mark an inspiring month.',
      careerBusiness: 'Training, international partnerships, and legal compliance advance smoothly.',
      loveMarriage: 'Shared philosophical values deepen mutual respect.',
      moneyFinance: 'Prudent long-horizon planning beats impatient speculation.',
      health: 'Consistent outdoor movement supports metabolic buoyancy.',
      familyRelationships: 'Joyful spiritual milestones or elder blessings uplift the home.',
      opportunities: 'Global introductions, academic credentials, and publishing visibility.',
      avoid: 'Over-promising scale before confirming ground logistics.',
      luckyNumber: 9,
      luckyColour: 'Haldi Amber',
      luckyColourHex: '#C98E1A'
    },
    yearly: {
      overview: 'A dharmic, expansive year rewarding higher wisdom, integrity, and meaningful global reach.',
      careerGrowth: 'Mentorship, strategic advisory stature, and international mandates flourish.',
      business: 'Ethical brand authority and knowledge products travel smoothly across borders.',
      loveRelationships: 'Joyful companionship grows around shared curiosity and truthfulness.',
      marriage: 'Auspicious Jupiter support strengthens marriage harmony and family growth.',
      moneyWealth: 'Abundance follows principled stewardship and patient educational investments.',
      healthWellness: 'Hip mobility, balanced rich foods, and uplifting mornings keep vigour bright.',
      family: 'Auspicious ceremonies, lineage pride, and educational pride bless the household.',
      education: 'Outstanding support for higher degrees, research fellowships, and Jyotish study.',
      travel: 'Long-haul global journeys and sacred yatras bring lasting inspiration.',
      bestMonths: 'January, April, August & November',
      opportunities: 'Global expansion, teaching, publishing, and dharmic philanthropy.',
      challengingPeriods: 'June over-extension; October minor transit delays.',
      luckyNumber: 3,
      luckyColour: 'Brihaspati Yellow',
      luckyColourHex: '#C89B2B'
    }
  },
  {
    id: 'capricorn',
    name: 'Capricorn',
    vedicName: 'Makara',
    glyph: '♑︎',
    rulingPlanet: 'Saturn (Shani)',
    element: 'Earth',
    moonSyllables: 'Bho, Ja, Ji, Khi, Khu, Khe, Kho, Ga, Gi',
    planetaryInsight: 'Patient craftsmanship builds monuments that outlast fleeting shortcuts.',
    daily: {
      overall: 'Disciplined focus turns daunting responsibilities into clean, steady progress.',
      career: 'Senior stakeholders respect your composed accountability and realistic estimates.',
      love: 'Dependable deeds express care quietly; add a warm spoken compliment too.',
      finance: 'Strong day for long-term retirement review and prudent cost controls.',
      health: 'Gentle knee warming and calcium-rich balanced nourishment help joints.',
      family: 'Practical reliability eases elder care and household budgeting.',
      luckyNumber: 8,
      luckyColour: 'Indigo Slate',
      luckyColourHex: '#334155'
    },
    weekly: {
      overall: 'Patient execution stacks measurable wins across structured career and financial goals.',
      career: 'Institutional projects and governance tasks clear major milestones by Friday.',
      love: 'Carve out dedicated unhurried evening time away from work calls.',
      finance: 'Conservative discipline fortifies savings targets effortlessly.',
      health: 'Warm oil massage or stretching relieves accumulated stiffness.',
      family: 'Practical stewardship earns quiet respect from every generation.',
      luckyNumber: 4,
      luckyColour: 'Midnight Navy',
      luckyColourHex: '#1E293B'
    },
    monthly: {
      overview: 'Enduring commitment converts steady labour into respected authority and tangible stability.',
      careerBusiness: 'Long-cycle operations, real estate, engineering, and governance excel.',
      loveMarriage: 'Loyal presence anchors partnership security; soften austere tone at home.',
      moneyFinance: 'Prudent long-term fixed assets and disciplined reserves grow cleanly.',
      health: 'Protect joints, teeth, and warm hydration throughout demanding weeks.',
      familyRelationships: 'Clear long-term plans comfort dependents and elders alike.',
      opportunities: 'Executive stewardship, infrastructure projects, and structured retainers.',
      avoid: 'Carrying every burden silently when fair delegation speeds delivery.',
      luckyNumber: 8,
      luckyColour: 'Steel Blue',
      luckyColourHex: '#3B4D63'
    },
    yearly: {
      overview: 'A hallmark year where Shani discipline cements lasting institutional status and wealth.',
      careerGrowth: 'Long-earned promotions, board trust, and enduring legacy roles arrive steadily.',
      business: 'Process-backed reliability attracts large enterprise and institutional contracts.',
      loveRelationships: 'Time-tested loyalty proves worth far more than passing glamour.',
      marriage: 'Solid shared foundations in housing, parenting, and long-term security.',
      moneyWealth: 'Tangible real estate, structured treasury growth, and steady compounding prevail.',
      healthWellness: 'Joint mobility, disciplined posture, and unhurried rest preserve stamina.',
      family: 'Pillars of quiet strength deepen ancestral respect and domestic stability.',
      education: 'Strong endurance for demanding civil, legal, engineering, and medical tracks.',
      travel: 'Structured heritage, executive, and mountain retreats offer crisp clarity.',
      bestMonths: 'February, May, September & December',
      opportunities: 'Long-horizon leadership, asset consolidation, and institutional prestige.',
      challengingPeriods: 'March heavy workload; July stiffness or travel fatigue.',
      luckyNumber: 8,
      luckyColour: 'Shani Indigo',
      luckyColourHex: '#25334D'
    }
  },
  {
    id: 'aquarius',
    name: 'Aquarius',
    vedicName: 'Kumbha',
    glyph: '♒︎',
    rulingPlanet: 'Saturn (Shani)',
    element: 'Air',
    moonSyllables: 'Gu, Ge, Go, Sa, Si, Su, Se, So, Da',
    planetaryInsight: 'Original insight creates lasting impact when translated into community-friendly action.',
    daily: {
      overall: 'Inventive thinking solves stubborn bottlenecks; collaborate openly with trusted peers.',
      career: 'Technology, systems thinking, and network outreach bring fresh solutions.',
      love: 'Honest friendship at the core of romance keeps dialogue effortless.',
      finance: 'Evaluate tech tools and subscriptions for genuine utility before renewing.',
      health: 'Keep calves and ankles active with short hourly walks.',
      family: 'Respectful dialogue honours both modern choices and traditional values.',
      luckyNumber: 8,
      luckyColour: 'Electric Teal',
      luckyColourHex: '#2B6E7D'
    },
    weekly: {
      overall: 'Fresh alliances and clear systems elevate community and professional projects cleanly.',
      career: 'Brainstorming and scalable frameworks win team support midweek.',
      love: 'Give partners thoughtful space paired with genuine engaged check-ins.',
      finance: 'Balanced diversification guards against sudden digital temptations.',
      health: 'Digital sunset one hour before sleep calms nervous electricity.',
      family: 'Group discussions around shared holidays flow amicably.',
      luckyNumber: 4,
      luckyColour: 'Sapphire Slate',
      luckyColourHex: '#2E4C6D'
    },
    monthly: {
      overview: 'Humanitarian vision and structured innovation align to expand networks and income.',
      careerBusiness: 'Platforms, automation, research communities, and consulting gain traction.',
      loveMarriage: 'Intellectual rapport thrives alongside simple warm gestures.',
      moneyFinance: 'Steady collective or retainer revenues build security.',
      health: 'Circulation movement and steady electrolyte balance lift energy.',
      familyRelationships: 'Inclusive family involvement heals quiet distance.',
      opportunities: 'Community leadership, clean tech adoption, and interdisciplinary teams.',
      avoid: 'Detaching emotionally when loved ones simply need a warm ear.',
      luckyNumber: 8,
      luckyColour: 'Ocean Cyan',
      luckyColourHex: '#2A6278'
    },
    yearly: {
      overview: 'A forward-looking year transforming progressive ideas into practical, high-trust realities.',
      careerGrowth: 'Pioneering roles in systems, research, and network leadership expand reach.',
      business: 'Scalable platforms and community ecosystems compound steadily.',
      loveRelationships: 'Authenticity, friendship, and mutual freedom create resilient harmony.',
      marriage: 'Modern partnership fairness thrives on shared purpose and mutual respect.',
      moneyWealth: 'Smart tech-enabled efficiency and disciplined long-term assets grow.',
      healthWellness: 'Circulation care, calm breathwork, and digital hygiene preserve clarity.',
      family: 'Bridging generational perspectives gracefully keeps kinship vibrant.',
      education: 'Standout success in computing, economics, aerospace, and social innovation.',
      travel: 'Conference journeys, international friendships, and coastal retreats inspire.',
      bestMonths: 'January, June, October & December',
      opportunities: 'Scalable systems, influential networks, and future-ready advisory paths.',
      challengingPeriods: 'April sleep disruption; August sudden team restructuring.',
      luckyNumber: 8,
      luckyColour: 'Neelam Sapphire',
      luckyColourHex: '#244A73'
    }
  },
  {
    id: 'pisces',
    name: 'Pisces',
    vedicName: 'Meena',
    glyph: '♓︎',
    rulingPlanet: 'Jupiter (Brihaspati)',
    element: 'Water',
    moonSyllables: 'Di, Du, Tha, Jha, Na, De, Do, Cha, Chi',
    planetaryInsight: 'Compassionate intuition shines clearest when paired with clear practical schedules.',
    daily: {
      overall: 'Gentle inspiration and spiritual sensitivity guide graceful choices through the day.',
      career: 'Creative flow, healing work, and intuitive problem-solving bring quiet praise.',
      love: 'Tender empathy heals distance effortlessly when expectations stay clear.',
      finance: 'Double-check numbers and receipts calmly before finalising payments.',
      health: 'Soothing foot care, quiet meditation, and restful hydration replenish spirit.',
      family: 'Quiet kindness creates calm sanctuary across the household.',
      luckyNumber: 7,
      luckyColour: 'Lotus Saffron',
      luckyColourHex: '#D8A24A'
    },
    weekly: {
      overall: 'Reflective clarity deepens artistic flow, compassion, and wise intuitive timing.',
      career: 'Counselling, design, education, and strategic vision earn warm recognition.',
      love: 'Heartfelt poetic warmth and unhurried presence nourish closeness.',
      finance: 'Written tracking turns vague intentions into real weekly savings.',
      health: 'Lymphatic walking, restful sleep, and light dinners protect vitality.',
      family: 'Spiritual practices or charitable sharing bless family harmony.',
      luckyNumber: 3,
      luckyColour: 'Seafoam Pearl',
      luckyColourHex: '#7FA99B'
    },
    monthly: {
      overview: 'Deep spiritual poise meets practical creative output across work, family, and self-care.',
      careerBusiness: 'Creative direction, healing professions, and serene client counsel prosper.',
      loveMarriage: 'Soulful understanding grows stronger when healthy boundaries stay clear.',
      moneyFinance: 'Prudent written budgets protect generous instincts wisely.',
      health: 'Keep sleep sanctuary quiet and protect feet from damp cold.',
      familyRelationships: 'Loving forgiveness restores gentle domestic unity.',
      opportunities: 'Retreats, creative releases, charitable mentoring, and intuitive clarity.',
      avoid: 'Escaping awkward administrative tasks until deadlines crowd in.',
      luckyNumber: 7,
      luckyColour: 'Pale Gold Mist',
      luckyColourHex: '#D7B977'
    },
    yearly: {
      overview: 'A deeply blessed year turning intuition, devotion, and quiet service into gentle abundance.',
      careerGrowth: 'Wise counsel, healing arts, education, and creative mastery earn devoted respect.',
      business: 'High-integrity service and compassionate client care generate lasting goodwill.',
      loveRelationships: 'Soul-level affection deepens when grounded in practical daily reliability.',
      marriage: 'Tender devotion and spiritual shared values nurture peaceful marriage life.',
      moneyWealth: 'Automated savings and wise financial mentorship safeguard steady prosperity.',
      healthWellness: 'Pranayama, restorative sleep, and water therapies uphold bright vitality.',
      family: 'Compassionate presence strengthens harmony across elders and children.',
      education: 'Inspirational gains in music, literature, healing sciences, and philosophy.',
      travel: 'Pilgrimages near sacred waters and serene spiritual retreats refresh the heart.',
      bestMonths: 'February, May, July & November',
      opportunities: 'Creative publishing, wellness advisory, spiritual study, and gentle prosperity.',
      challengingPeriods: 'March boundary fatigue; September administrative scatter.',
      luckyNumber: 3,
      luckyColour: 'Sacred Kesar',
      luckyColourHex: '#D49B38'
    }
  }
];

export function getZodiacProfile(signId: ZodiacId): ZodiacHoroscopeProfile {
  return ZODIAC_HOROSCOPES.find((item) => item.id === signId) || ZODIAC_HOROSCOPES[0];
}

export function getZodiacImagePath(signId: ZodiacId): string {
  return `/ag-images/zodiac-${signId}.webp`;
}

export function getPeriodHref(period: HoroscopePeriod, signId: ZodiacId): string {
  const slug = PERIOD_TO_SLUG[period];
  return `/horoscope/${slug}/${signId}/`;
}

const HOROSCOPE_FOCUS_MAP: Record<ZodiacId, Record<HoroscopePeriod, string>> = {
  aries: {
    Daily: 'Focused morning initiative',
    Weekly: 'Prioritised execution & patience',
    Monthly: 'Leadership visibility & discipline',
    Yearly: 'Durable career & structured growth'
  },
  taurus: {
    Daily: 'Grounded calm & fiscal order',
    Weekly: 'Reliable delivery & budget ease',
    Monthly: 'Resource consolidation & poise',
    Yearly: 'Property, savings & loyal bonds'
  },
  gemini: {
    Daily: 'Crisp writing & verification',
    Weekly: 'High-clarity networking',
    Monthly: 'Focused collaboration & learning',
    Yearly: 'Publishing, media & versatile reach'
  },
  cancer: {
    Daily: 'Quiet intuition & domestic ease',
    Weekly: 'Nurturing rhythm & emotional clarity',
    Monthly: 'Steady boundaries & home progress',
    Yearly: 'Inner sanctuary & property stability'
  },
  leo: {
    Daily: 'Prepared poise & generous grace',
    Weekly: 'Creative authority & teamwork',
    Monthly: 'Executive clarity & recognition',
    Yearly: 'Authentic stature & noble legacy'
  },
  virgo: {
    Daily: 'Methodical backlog clearance',
    Weekly: 'Refined systems & steady rest',
    Monthly: 'Skill precision & fiscal surplus',
    Yearly: 'Mastery of craft & holistic health'
  },
  libra: {
    Daily: 'Fair dialogue & poised taste',
    Weekly: 'Transparent shared decisions',
    Monthly: 'Balanced alliances & contracts',
    Yearly: 'Partnership harmony & prestige'
  },
  scorpio: {
    Daily: 'Quiet research & calm trust',
    Weekly: 'Deep turnaround & clarity',
    Monthly: 'Strategic depth & debt hygiene',
    Yearly: 'Transformation & niche mastery'
  },
  sagittarius: {
    Daily: 'Clear learning & honest counsel',
    Weekly: 'Mentorship & purposeful outreach',
    Monthly: 'Expanding horizons & travel order',
    Yearly: 'Dharmic growth & global reach'
  },
  capricorn: {
    Daily: 'Steady accountability & pace',
    Weekly: 'Institutional milestones',
    Monthly: 'Patient craftsmanship & reserves',
    Yearly: 'Authority, assets & endurance'
  },
  aquarius: {
    Daily: 'Systems clarity & peer goodwill',
    Weekly: 'Collaborative innovation',
    Monthly: 'Network growth & warm presence',
    Yearly: 'Scalable platforms & community'
  },
  pisces: {
    Daily: 'Calm inspiration & detail checks',
    Weekly: 'Reflective creative balance',
    Monthly: 'Devotion anchored by schedules',
    Yearly: 'Intuitive wisdom & serene prosperity'
  }
};

export function getHoroscopeFocus(signId: ZodiacId, period: HoroscopePeriod): string {
  return HOROSCOPE_FOCUS_MAP[signId]?.[period] || 'Balanced Vedic alignment';
}
