import type { VarshphalLocalePack } from './types';

const NAKSHATRAS_EN = [
  'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha',
  'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha',
  'Moola', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati'
];

const NAKSHATRAS_HI = [
  'अश्विनी', 'भरणी', 'कृत्तिका', 'रोहिणी', 'मृगशिरा', 'आर्द्रा', 'पुनर्वसु', 'पुष्य', 'आश्लेषा',
  'मघा', 'पूर्व फाल्गुनी', 'उत्तर फाल्गुनी', 'हस्त', 'चित्रा', 'स्वाति', 'विशाखा', 'अनुराधा', 'ज्येष्ठा',
  'मूल', 'पूर्वाषाढ़ा', 'उत्तराषाढ़ा', 'श्रवण', 'धनिष्ठा', 'शतभिषा', 'पूर्व भाद्रपद', 'उत्तर भाद्रपद', 'रेवती'
];

const englishOrdinal = (n: number): string => {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return `${n}${s[(v - 20) % 10] || s[v] || s[0]}`;
};

export const PACK_EN: VarshphalLocalePack = {
  code: 'en',
  planetAbbrs: {
    As: 'As',
    Su: 'Su',
    Mo: 'Mo',
    Ma: 'Ma',
    Me: 'Me',
    Ju: 'Ju',
    Ve: 'Ve',
    Sa: 'Sa',
    Ra: 'Ra',
    Ke: 'Ke'
  },
  planetNames: {
    As: 'Ascendant (Lagna)',
    Su: 'Sun (Surya)',
    Mo: 'Moon (Chandra)',
    Ma: 'Mars (Mangal)',
    Me: 'Mercury (Budha)',
    Ju: 'Jupiter (Brihaspati)',
    Ve: 'Venus (Shukra)',
    Sa: 'Saturn (Shani)',
    Ra: 'Rahu (Mean)',
    Ke: 'Ketu (Mean)'
  },
  rashis: [
    'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
    'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
  ],
  nakshatras: NAKSHATRAS_EN,
  months: [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ],
  shortMonths: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  domains: {
    Health: 'Health',
    Relationships: 'Relationships',
    Career: 'Career',
    Education: 'Education',
    Travel: 'Travel',
    'Vehicle Purchase': 'Vehicle Purchase'
  },
  ratingLabels: {
    S: 'Strong Support',
    P: 'Progressive',
    M: 'Mixed / Paced',
    R: 'Restraint Needed'
  },
  majorShiftFocus: {
    'saturn-pisces': 'Long-horizon discipline & karmic restructuring',
    'jupiter-cancer': 'Exalted Guru expansion in domestic & emotional foundations',
    'rahu-capricorn': 'Unconventional ambition & institutional restructuring',
    'ketu-cancer': 'Inner detachment, spiritual clarity & home release',
    'jupiter-leo': 'Creative dignity, leadership growth & public visibility'
  },
  ordinal: englishOrdinal,
  ui: {
    personalReportTag: 'Personalised Vedic Blueprint · 2027',
    coverEyebrow: 'Lahiri Sidereal Year Guide',
    coverTitle: 'Varshphal',
    coverSubtitle: '2027 Annual Horoscope',
    coverDesc:
      'Personalised 35-page Janma Kundli, D1 & D9 charts, 12-month life planner, daily favourable dates, sidereal transits & Chandra Gochar tables.',
    preparedFor: 'Prepared Exclusively For',
    reportPeriod: 'Forecast Window: Jan – Dec 2027 · IST (UTC+5:30)',
    janmaLagna: 'Janma Lagna',
    janmaRashi: 'Janma Rashi',
    birthNakshatra: 'Janma Nakshatra',
    padaLabel: 'Pada',
    jumpTo: 'Quick Index',
    jumpBirthCharts: '02 · Birth Charts',
    jumpYearPlanner: '04 · Timing Map',
    jumpMonthlyDateList: '05 · Key Dates',
    jumpConsultationOffer: '35 · 15% Off Consult',
    coverFooterNote: 'Acharya Ganesh · Hanish Bagga Methodology · Lahiri Chitrapaksha Ayanamsa',
    headerSectionPrefix: 'PAGE',
    headerBrand: 'ACHARYA GANESH · VARSHPHAL 2027',
    privateReportFooter: 'Personal Confidential Report · Not for Redistribution',
    page2Eyebrow: 'Section 01 · Natal Blueprint',
    page2Title: 'Your Birth Charts (D1 & D9)',
    birthTimePlace: 'Birth Time & Place',
    moonWord: 'Moon Sign',
    lagnaChart: 'D1 Lagna Kundli',
    navamshaChart: 'D9 Navamsha Chart',
    chartLegend: 'North-Indian diamond chart · Shaded diamond denotes House 1 (Ascendant)',
    placementsAtBirth: 'Sidereal Planetary Placements at Birth',
    colPoint: 'Point',
    colD1Rashi: 'D1 Rashi',
    colD1Degree: 'Degree',
    colD1House: 'House',
    colD9Rashi: 'D9 Rashi',
    degreeFootnote:
      'All longitudes calculated under Chitrapaksha (Lahiri) Sidereal Ayanamsa using IST / Local Standard Time.',
    page3Eyebrow: 'Section 02 · Macro Outlook',
    page3Title: 'Your 2027 Year at a Glance',
    mainThemes2027: 'Core Planetary Themes of 2027',
    offerBadge: 'Reader Privilege',
    offerPage3Text: 'Need exact Mahadasha timing verification? Save 15% on a private 1-on-1 Kundli session.',
    offerPage3Btn: 'Claim 15% Off Consult',
    page4Eyebrow: 'Section 03 · 12-Month Matrix',
    page4Title: '2027 Life Area Timing Map',
    page4Subtitle: 'Click any month cell below to jump directly to its full forecast & transit table.',
    colLifeArea: 'Life Domain',
    ratingLegend: 'Legend: S = Strong Support · P = Progressive · M = Mixed / Paced · R = Restraint Needed',
    offerPage4Text: 'Have a high-stakes career switch, marriage date, or property purchase in 2027?',
    offerPage4Btn: 'Book 1-on-1 Review',
    page5Eyebrow: 'Section 04 · Lunar Calendar',
    page5Title: '2027 Favourable & Caution Dates',
    colMonth: 'Month',
    colFavourableDates: 'Favourable Dates (09:00–18:00 IST)',
    colCautionDates: 'Caution Windows',
    noneWord: 'None',
    page5Footnote:
      'Derived from your personal Janma Nakshatra Tarabala & Chandra Rashi transit against 2027 Lunar longitudes.',
    offerPage5Text: 'Pair these favourable dates with your exact family & home Astro Vastu alignment.',
    offerPage5Btn: 'Get Astro Vastu Advice',
    monthlyEyebrow: 'Monthly Forecast · 2027',
    personalGuidanceTag: 'Personal Counsel',
    discussMonthPrefix: 'Discuss',
    seeMonthDatesTemplate: (monthName) => `See ${monthName} Favourable Dates & Transits`,
    datesEyebrow: 'Monthly Muhurta & Transits',
    datesTitleTemplate: (monthName) => `${monthName} 2027 Dates & Transits`,
    datesSubtitle: 'Personalised Chandrabala/Tarabala date shortlist paired with sidereal house transits.',
    favourableDatesHeading: 'Favourable Dates (IST)',
    favourableDatesDesc: 'Best for pitches, signing documents, meetings, health initiatives & key purchases.',
    cautionDatesHeading: 'Caution Dates (IST)',
    ashtamaChandraLabel: 'Ashtama Chandra (8th Moon)',
    dualCautionLabel: 'Secondary Caution Window',
    cautionDatesDesc: 'Avoid rushed contracts or ego confrontations; focus on routine review and quiet planning.',
    siderealTransitsHeading: 'Sidereal Planetary Transits During Month',
    colPlanet: 'Planet',
    colRashi: 'Rashi',
    colHouse: 'House (D1)',
    colEntered: 'Entered IST',
    colExits: 'Exits IST',
    colNextRashi: 'Next Rashi',
    muhurtaNote: 'General transit windows operate in IST (UTC+5:30). Always verify final rituals against personal Dasha.',
    whatThisMeansHeading: 'What This Means For Your Chart',
    page30Eyebrow: 'Section 05 · Slow Planetary Shifts',
    page30Title: '2027 Major Transits & Nodes',
    colRashiEntered: 'Rashi Entered',
    colDateIst: 'Transit Date (IST)',
    colFocus: 'Karmic & Practical Focus',
    meanRahuKetuHeading: 'Mean Rahu–Ketu Axis Activation',
    howToReadHeading: 'How To Read Monthly Transit Tables',
    offerPage30Text: 'Synchronise 2027’s Jupiter & Saturn shifts with your exact Vimshottari Mahadasha.',
    offerPage30Btn: 'Schedule Deep Dive',
    chandraEyebrow: 'Section 06 · Ephemeris Reference',
    chandraTitle: '2027 Chandra Gochar (Moon Transits)',
    chandraSubtitle: 'Exact IST ingress timestamps when Sidereal Moon shifts signs across 2027.',
    startsInTemplate: (rashiName) => `Starts in ${rashiName}`,
    colEntersIst: 'Enters (IST)',
    closingTopRight: 'Client Privilege Voucher',
    closingEyebrow: 'Exclusive Next Step',
    closingHeadline1: 'Turn 2027 Insight Into',
    closingHeadline2: 'Clear, Decisive Action.',
    closingSubtitle:
      'Your Varshphal maps macro timing across 12 months. Pair it with a confidential 1-on-1 session with Hanish Bagga’s senior Acharya Ganesh desk to align exact dates, remedies & Astro Vastu.',
    closingOfferBadge: 'Verified Reader Savings',
    closingOfferSub: 'Valid across Career, Marriage, Business & Astro Vastu 1-on-1 Consultations',
    closingRows: [
      ['Session Formats', 'Online Video (Zoom / Meet) · Phone · Indirapuram Desk'],
      ['Languages Available', 'English & Hindi Consultations Worldwide'],
      ['Consultation Desk', '+91 73000 04325 · info@acharyaganesh.com'],
      ['Report Authenticity', 'Lahiri Sidereal Calculations · Acharya Ganesh']
    ],
    closingWhatsappBtn: 'Claim 15% OFF on WhatsApp',
    closingOptionsBtn: 'Book Online Slot',
    closingFooterBrand: 'Acharya Ganesh · Dedicated Jyotish & Astro Vastu Sanctuary'
  },
  templates: {
    page3Subtitle: (lagnaRashi, moonRashi) =>
      `Tailored macro themes uniting ${lagnaRashi} Lagna karma with ${moonRashi} Chandra Rashi emotional balance.`,
    page5Subtitle: (fullName) => `Personalised daily windows prepared for ${fullName}.`,
    page5Intro: (moonRashi, nakshatraName) =>
      `Calculated specifically against your natal Moon in ${moonRashi} and ${nakshatraName} Nakshatra so you align high-leverage actions with clean Chandrabala days.`,
    rahuKetuInline: (rahuOrd, ketuOrd) =>
      `Active Mean Rahu transits your ${rahuOrd} house while Ketu illuminates your ${ketuOrd} house, sharpening focus where transformation matters most.`,
    page30Subtitle: (lagnaRashi) =>
      `Major outer-planet shifts across Saturn, Jupiter & Rahu–Ketu relative to ${lagnaRashi} Ascendant.`,
    meanRahuKetuParagraph: (rahuOrd, ketuOrd) =>
      `During mid-2027, Mean Rahu energises your ${rahuOrd} house—expanding ambition and unconventional openings—while Ketu transits your ${ketuOrd} house, calling for calm detachment and uncluttered priority setting.`,
    howToReadTablesParagraph: (lagnaRashi) =>
      `House numbers shown in Pages 7–29 count directly from your ${lagnaRashi} Lagna (1st House), giving true functional timing for career, finance, relationships & domestic stability.`,
    chandraGocharFootnote: (nakshatraName, moonRashi) =>
      `Track when the transiting Moon crosses your ${moonRashi} Chandra Rashi or triggers Tarabala support relative to ${nakshatraName} Nakshatra.`,
    closingWhatsappNote: (refCode) =>
      `Quote reference code ${refCode} when messaging +91 73000 04325 to apply your 15% reader privilege automatically.`,
    d9BoundaryNote: (lagnaRashi, moonRashi) =>
      `D9 Navamsha anchors partnership, dharma & resilience beneath your ${lagnaRashi} Lagna and ${moonRashi} Rashi.`,
    yearGlanceSummary: (lagnaRashi, moonRashi, nakshatraName) =>
      `With ${lagnaRashi} Ascendant and ${moonRashi} Moon in ${nakshatraName}, 2027 rewards phased discipline through Q1–Q2 followed by expansive Jupiterian growth in Q3–Q4. Saturn encourages durable systems while major mid-year shifts help you shed unproductive commitments cleanly.`,
    yearGlanceCards: (lagnaRashi, moonRashi) => [
      {
        key: 'career',
        title: 'Career, Authority & Wealth Momentum',
        text: `For ${lagnaRashi} natives, Saturn in Pisces restructures accountability early in 2027 while Jupiter’s June ingress unlocks recognition, structured client trust, and steadier cash flow.`
      },
      {
        key: 'relationships',
        title: 'Relationships, Family & Domestic Peace',
        text: `${moonRashi} Chandra Rashi deepens emotional maturity—honest, unhurried dialogue protects bond warmth during high-output quarters.`
      },
      {
        key: 'health',
        title: 'Vitality, Mindset & Pacing Strategy',
        text: 'Balance ambitious deadlines with consistent sleep and Ashtama Chandra rest days to sustain energy across all 12 months.'
      },
      {
        key: 'remedies',
        title: 'Core Jyotish & Lifestyle Anchors',
        text: 'Practise calm morning grounding, keep workspaces clutter-free in the North-East, and act boldly during your monthly Favourable Dates shortlist.'
      }
    ],
    timingMapSummaries: (lagnaRashi) => [
      {
        title: `H1 2027 (Jan – Jun) · Foundation & Structuring for ${lagnaRashi}`,
        text: 'Prioritise preparation, documentation, skill refinement, and prudent debt or workflow cleanup while slower planets realign in spring.'
      },
      {
        title: `H2 2027 (Jul – Dec) · Execution & Harvest for ${lagnaRashi}`,
        text: 'Jupiter in Cancer/Leo accelerates visible milestones, travel opportunities, strategic alliances, and long-awaited asset or career breakthroughs.'
      }
    ],
    monthHighlight: (monthName, lagnaRashi, moonRashi) =>
      `${monthName} blends ${lagnaRashi} Lagna pragmatism with ${moonRashi} intuitive clarity—focus energy on key deliverables during supportive lunar windows.`,
    monthWhatThisMeans: (monthName, lagnaRashi, juHouse, saHouse) =>
      `In ${monthName}, Jupiter transiting your ${juHouse} house expands opportunity while Saturn in your ${saHouse} house keeps ${lagnaRashi} execution disciplined and durable.`,
    domainReadingText: (domain, code, monthName, lagnaRashi, _moonRashi) => {
      const toneByCode: Record<typeof code, string> = {
        S: `Strong planetary backing boosts ${domain.toLowerCase()} in ${monthName} for ${lagnaRashi}.`,
        P: `Steady progressive traction favours measured steps in ${domain.toLowerCase()} through ${monthName}.`,
        M: `Mixed pacing calls for selective focus and double-checking details across ${domain.toLowerCase()}.`,
        R: `Conserve energy and avoid impulsive commitments in ${domain.toLowerCase()} during caution dates.`
      };
      return `${toneByCode[code]} Align important moves with your monthly favourable dates checklist.`;
    },
    monthCtaTitle: (monthName) => `Align Your ${monthName} 2027 Decisions`,
    monthCtaSub: 'Get Dasha & Vastu clarity before sealing major offers, travel, or purchases.'
  }
};

function makeRegionalPack(
  base: typeof PACK_EN,
  overrides: {
    code: 'hi' | 'mr';
    rashis: string[];
    nakshatras: string[];
    months: string[];
    shortMonths: string[];
    planetAbbrs: VarshphalLocalePack['planetAbbrs'];
    domains: VarshphalLocalePack['domains'];
    ratingLabels: VarshphalLocalePack['ratingLabels'];
    ui: Partial<VarshphalLocalePack['ui']>;
  }
): VarshphalLocalePack {
  return {
    ...base,
    code: overrides.code,
    rashis: overrides.rashis,
    nakshatras: overrides.nakshatras,
    months: overrides.months,
    shortMonths: overrides.shortMonths,
    planetAbbrs: overrides.planetAbbrs,
    domains: overrides.domains,
    ratingLabels: overrides.ratingLabels,
    ordinal: (n) => (overrides.code === 'hi' ? `${n}वाँ` : `${n}वा`),
    ui: { ...base.ui, ...overrides.ui }
  };
}

export const PACK_HI: VarshphalLocalePack = makeRegionalPack(PACK_EN, {
  code: 'hi',
  rashis: ['मेष', 'वृषभ', 'मिथुन', 'कर्क', 'सिंह', 'कन्या', 'तुला', 'वृश्चिक', 'धनु', 'मकर', 'कुंभ', 'मीन'],
  nakshatras: NAKSHATRAS_HI,
  months: ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'],
  shortMonths: ['जन', 'फ़र', 'मार्च', 'अप्रै', 'मई', 'जून', 'जुला', 'अग', 'सित', 'अक्टू', 'नव', 'दिस'],
  planetAbbrs: { As: 'लग्न', Su: 'सूर्य', Mo: 'चंद्र', Ma: 'मंगल', Me: 'बुध', Ju: 'गुरु', Ve: 'शुक्र', Sa: 'शनि', Ra: 'राहु', Ke: 'केतु' },
  domains: {
    Health: 'स्वास्थ्य',
    Relationships: 'रिश्ते एवं विवाह',
    Career: 'करियर एवं व्यापार',
    Education: 'शिक्षा',
    Travel: 'यात्रा',
    'Vehicle Purchase': 'वाहन योग'
  },
  ratingLabels: { S: 'अति उत्तम', P: 'प्रगतिशील', M: 'मिश्रित', R: 'सावधानी' },
  ui: {
    personalReportTag: 'व्यक्तिगत वैदिक वर्षफल · 2027',
    coverEyebrow: 'लाहिरी अयनांश वार्षिक मार्गदर्शन',
    coverTitle: 'वर्षफल',
    coverSubtitle: '2027 वार्षिक राशिफल',
    coverDesc: 'आपकी जन्म कुंडली (D1 व D9), 12-मासिक योजना, शुभ तिथियाँ, ग्रह गोचर एवं चंद्र गोचर का 35-पृष्ठीय संपूर्ण विवरण।',
    preparedFor: 'विशेष रूप से निर्मित',
    reportPeriod: 'अवधि: जनवरी – दिसंबर 2027 · भारतीय मानक समय (IST)',
    janmaLagna: 'जन्म लग्न',
    janmaRashi: 'जन्म राशि',
    birthNakshatra: 'जन्म नक्षत्र',
    padaLabel: 'चरण',
    jumpTo: 'त्वरित अनुक्रम',
    jumpBirthCharts: '02 · जन्म कुंडली',
    jumpYearPlanner: '04 · वार्षिक मानचित्र',
    jumpMonthlyDateList: '05 · शुभ तिथियाँ',
    jumpConsultationOffer: '35 · 15% छूट परामर्श',
    page2Eyebrow: 'अनुभाग 01 · जन्म कुंडली',
    page2Title: 'आपकी जन्म कुंडली (D1 एवं D9)',
    lagnaChart: 'D1 लग्न कुंडली',
    navamshaChart: 'D9 नवांश कुंडली',
    placementsAtBirth: 'जन्म कालीन ग्रह स्थिति',
    page3Eyebrow: 'अनुभाग 02 · वार्षिक झलक',
    page3Title: '2027 वर्ष की मुख्य झलक',
    mainThemes2027: '2027 के प्रमुख ग्रह संकेत',
    page4Eyebrow: 'अनुभाग 03 · 12-मासिक तालिका',
    page4Title: '2027 जीवन क्षेत्र समय सारिणी',
    page5Eyebrow: 'अनुभाग 04 · पंचांग तिथियाँ',
    page5Title: '2027 की शुभ एवं सावधानी तिथियाँ',
    monthlyEyebrow: 'मासिक फल · 2027',
    page30Eyebrow: 'अनुभाग 05 · बड़े ग्रह परिवर्तन',
    page30Title: '2027 प्रमुख गोचर एवं राहु-केतु',
    chandraEyebrow: 'अनुभाग 06 · चंद्र गोचर',
    chandraTitle: '2027 चंद्र गोचर तालिका',
    noneWord: 'कोई नहीं'
  }
});

export const PACK_MR: VarshphalLocalePack = makeRegionalPack(PACK_EN, {
  code: 'mr',
  rashis: ['मेष', 'वृषभ', 'मिथुन', 'कर्क', 'सिंह', 'कन्या', 'तुळ', 'वृश्चिक', 'धनु', 'मकर', 'कुंभ', 'मीन'],
  nakshatras: NAKSHATRAS_HI,
  months: ['जानेवारी', 'फेब्रुवारी', 'मार्च', 'एप्रिल', 'मे', 'जून', 'जुलै', 'ऑगस्ट', 'सप्टेंबर', 'ऑक्टोबर', 'नोव्हेंबर', 'डिसेंबर'],
  shortMonths: ['जाने', 'फेब्रु', 'मार्च', 'एप्रि', 'मे', 'जून', 'जुलै', 'ऑग', 'सप्टें', 'ऑक्टो', 'नोव्हें', 'डिसें'],
  planetAbbrs: { As: 'लग्न', Su: 'रवी', Mo: 'चंद्र', Ma: 'मंगळ', Me: 'बुध', Ju: 'गुरू', Ve: 'शुक्र', Sa: 'शनी', Ra: 'राहू', Ke: 'केतू' },
  domains: {
    Health: 'आरोग्य',
    Relationships: 'नातेसंबंध व विवाह',
    Career: 'करिअर व व्यवसाय',
    Education: 'शिक्षण',
    Travel: 'प्रवास',
    'Vehicle Purchase': 'वाहन खरेदी'
  },
  ratingLabels: { S: 'अत्यंत शुभ', P: 'प्रगतीशील', M: 'मिश्र', R: 'दक्षता आवश्यक' },
  ui: {
    personalReportTag: 'वैयक्तिक वैदिक वर्षफल · 2027',
    coverEyebrow: 'लाहिरी अयणांश वार्षिक मार्गदर्शन',
    coverTitle: 'वर्षफल',
    coverSubtitle: '2027 वार्षिक भविष्य',
    preparedFor: 'विशेष स्वरूपात तयार केलेले',
    janmaLagna: 'जन्म लग्न',
    janmaRashi: 'जन्म राशी',
    birthNakshatra: 'जन्म नक्षत्र',
    padaLabel: 'चरण',
    page2Title: 'तुमची जन्म कुंडली (D1 व D9)',
    lagnaChart: 'D1 लग्न कुंडली',
    navamshaChart: 'D9 नवमांश कुंडली',
    page3Title: '2027 वर्षाची झलक',
    page4Title: '2027 जीवन क्षेत्र वेळापत्रक',
    page5Title: '2027 शुभ व सावधगिरीच्या तारखा',
    page30Title: '2027 प्रमुख ग्रहबदल व राहू-केतू',
    chandraTitle: '2027 चंद्र गोचर तक्ता',
    noneWord: 'काहीही नाही'
  }
});
