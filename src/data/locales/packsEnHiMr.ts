import type { VarshphalLocalePack } from './types';

function englishOrdinal(n: number): string {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  switch (n % 10) {
    case 1:
      return `${n}st`;
    case 2:
      return `${n}nd`;
    case 3:
      return `${n}rd`;
    default:
      return `${n}th`;
  }
}

export const EN_PACK: VarshphalLocalePack = {
  code: 'en',
  rashis: [
    'Aries',
    'Taurus',
    'Gemini',
    'Cancer',
    'Leo',
    'Virgo',
    'Libra',
    'Scorpio',
    'Sagittarius',
    'Capricorn',
    'Aquarius',
    'Pisces'
  ],
  nakshatras: [
    'Ashwini',
    'Bharani',
    'Krittika',
    'Rohini',
    'Mrigashira',
    'Ardra',
    'Punarvasu',
    'Pushya',
    'Ashlesha',
    'Magha',
    'Purva Phalguni',
    'Uttara Phalguni',
    'Hasta',
    'Chitra',
    'Swati',
    'Vishakha',
    'Anuradha',
    'Jyeshtha',
    'Mula',
    'Purva Ashadha',
    'Uttara Ashadha',
    'Shravana',
    'Dhanishta',
    'Shatabhisha',
    'Purva Bhadrapada',
    'Uttara Bhadrapada',
    'Revati'
  ],
  months: [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December'
  ],
  shortMonths: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'],
  planets: {
    Lagna: 'Lagna',
    Sun: 'Sun',
    Moon: 'Moon',
    Mars: 'Mars',
    Mercury: 'Mercury',
    Jupiter: 'Jupiter',
    Venus: 'Venus',
    Saturn: 'Saturn',
    Rahu: 'Rahu',
    Ketu: 'Ketu'
  },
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
  domains: {
    Health: 'Health',
    Relationships: 'Relationships',
    Career: 'Career',
    Education: 'Education',
    Travel: 'Travel',
    'Vehicle Purchase': 'Vehicle Purchase'
  },
  ratings: {
    S: 'Supportive',
    P: 'Steady',
    M: 'Mixed',
    R: 'Review'
  },
  ordinal: englishOrdinal,
  ui: {
    personalReportTag: 'PERSONAL REPORT / 2027',
    coverEyebrow: 'VEDIC ASTROLOGY / YOUR ANNUAL READING',
    coverTitle: 'Varshphal',
    coverSubtitle: 'Your Year Ahead',
    coverDesc: 'Birth charts, monthly readings & planetary transits',
    preparedFor: 'PREPARED FOR',
    reportPeriod: '1 January to 31 December 2027',
    janmaLagna: 'JANMA LAGNA',
    janmaRashi: 'JANMA RASHI',
    birthNakshatra: 'BIRTH NAKSHATRA',
    padaLabel: 'Pada',
    moonWord: 'Moon',
    jumpTo: 'JUMP TO',
    jumpBirthCharts: 'Birth Charts',
    jumpYearPlanner: 'Year Planner',
    jumpMonthlyDateList: 'Monthly Date List',
    jumpConsultationOffer: 'Consultation Offer',
    coverFooterNote: 'A traditional reading for reflection and planning.',
    headerBrand: 'ACHARYA GANESH',
    headerSectionPrefix: 'VARSH PHAL',
    privateReportFooter: 'PRIVATE / PERSONALISED ASTROLOGY REPORT',
    page2Eyebrow: 'BIRTH PROFILE',
    page2Title: 'Your Birth Charts',
    birthTimePlace: 'BIRTH TIME & PLACE',
    lagnaChart: 'Lagna Chart',
    navamshaChart: 'Navamsha Chart',
    chartLegend: 'Highlighted diamond = first house. As = Ascendant. Numbers = zodiac signs.',
    placementsAtBirth: 'PLACEMENTS AT BIRTH',
    colPoint: 'Point',
    colD1Rashi: 'D1 Rashi',
    colD1Degree: 'D1 Degree*',
    colD1House: 'D1 House',
    colD9Rashi: 'D9 Rashi',
    degreeFootnote: '*Planetary degrees rounded from sidereal Lahiri ephemeris interpolation.',
    page3Eyebrow: 'ANNUAL READING',
    page3Title: 'Your Year at a Glance',
    mainThemes2027: 'The main themes for 2027',
    offerBadge: '15% OFF FOR REPORT HOLDERS',
    offerPage3Text: 'Ask Hanish Bagga about the turning points in your chart.',
    offerPage3Btn: 'Book a Chart Review',
    page4Eyebrow: 'YEAR PLANNER',
    page4Title: '2027 Timing Map',
    page4Subtitle: 'Each cell summarises the reading on that month’s page.',
    colLifeArea: 'LIFE AREA',
    ratingLegend: 'S Supportive / P Steady pace / M Mixed / R Review first',
    offerPage4Text: 'Have an important decision coming up? Bring it to your session.',
    offerPage4Btn: 'Discuss My Timing',
    page5Eyebrow: 'DATE SHORTLIST',
    page5Title: '2027 at a Glance',
    colMonth: 'Month',
    colFavourableDates: 'Favourable dates',
    colCautionDates: 'Caution dates',
    page5Footnote:
      'Listed dates satisfy the relevant rule throughout 09:00–18:00 IST. Dates that do not qualify are omitted.',
    offerPage5Text: 'Want Hanish Bagga to review a specific date?',
    offerPage5Btn: 'Discuss My Date',
    noneThisMonth: 'None this month',
    noneWord: 'None',
    lateMonthWord: 'late month',
    monthlyEyebrow: 'MONTHLY READING',
    personalGuidanceTag: 'PERSONAL GUIDANCE / 15% OFF',
    discussMonthPrefix: 'Discuss',
    seeMonthDatesTemplate: (month) => `See ${month} dates & transits`,
    datesEyebrow: 'DATES & TRANSITS',
    datesTitleTemplate: (month) => `${month} Dates`,
    datesSubtitle: 'Personal planning dates / Applies from 09:00 to 18:00 IST',
    favourableDatesHeading: 'FAVOURABLE DATES',
    favourableDatesDesc: 'Both Tarabala and Chandrabala support the listed dates during the stated hours.',
    cautionDatesHeading: 'CAUTION DATES',
    ashtamaChandraLabel: 'Ashtama Chandra',
    dualCautionLabel: 'Caution on both lunar checks',
    cautionDatesDesc: 'Allow extra time to review major discretionary commitments.',
    siderealTransitsHeading: 'Sidereal planetary transits',
    colPlanet: 'Planet',
    colRashi: 'Rashi',
    colHouse: 'House',
    colEntered: 'Entered',
    colExits: 'Exits',
    colNextRashi: 'Next Rashi',
    muhurtaNote: 'For a specific muhurta, check the event, place and time.',
    whatThisMeansHeading: 'WHAT THIS MEANS FOR YOU',
    page30Eyebrow: 'ANNUAL TRANSITS',
    page30Title: 'The Major Shifts',
    colRashiEntered: 'Rashi entered',
    colDateIst: 'Date, IST',
    colFocus: 'Focus',
    meanRahuKetuHeading: 'MEAN RAHU & KETU',
    howToReadHeading: 'HOW TO READ THE MONTHLY TABLES',
    offerPage30Text: 'Ask how these transits connect to your own questions.',
    offerPage30Btn: 'Review My Transits',
    chandraEyebrow: 'MOON TRANSITS',
    chandraTitle: 'Chandra Gochar',
    chandraSubtitle: 'Published sidereal Moon sign entries in Indian Standard Time.',
    startsInTemplate: (rashi) => `Starts in ${rashi}`,
    colEntersIst: 'Enters (IST)',
    closingTopRight: 'VARSH PHAL / CONSULTATION',
    closingEyebrow: 'PERSONAL CONSULTATION',
    closingHeadline1: 'Talk through your plans',
    closingHeadline2: 'with Hanish Bagga',
    closingSubtitle:
      'Choose the month and decision you want to discuss. Bring your report so Hanish Bagga can review the timing in your Kundli.',
    closingOfferBadge: 'VARSH PHAL REPORT HOLDER OFFER',
    closingOfferSub: 'On a personal consultation with Hanish Bagga.',
    closingRows: [
      ['Review your Kundli', 'Ask about a chart placement or dasha.'],
      ['Discuss a decision', 'Bring a career, relationship or travel question.'],
      ['Explore your timing', 'Ask which periods are worth a closer look.']
    ],
    closingWhatsappBtn: 'Book on WhatsApp & Claim 15% Off',
    closingOptionsBtn: 'View Consultation Options',
    closingFooterBrand: 'ACHARYA GANESH / VARSH PHAL'
  },
  templates: {
    page2BirthTimeSensitivity: (dir, rA, rB, mins, past) => {
      if (dir === 'back') {
        return `Birth time sensitivity: the D9 Lagna is close to the ${rA}–${rB} boundary. Going back by roughly ${mins === 1 ? 'a minute' : `${mins} minutes`} can switch the D9 ascendant to ${rA}.`;
      }
      if (dir === 'forward') {
        return `Birth time sensitivity: the D9 Lagna is close to the ${rA}–${rB} boundary. Moving forward by roughly ${mins === 1 ? 'a minute' : `${mins} minutes`} can switch the D9 ascendant to ${rB}.`;
      }
      return `Birth time note: D9 Lagna rests cleanly in ${rA} (${past}′ past the previous Navamsha pada cusp).`;
    },
    page3Subtitle: (lagna, moon) => `January to December 2027 / ${lagna} Lagna and ${moon} Moon`,
    yearGlanceThemes: (lagna, moon, nak, pada, h1, h2, h3) =>
      `As a ${lagna} Lagna with ${moon} Moon (${nak} Pada ${pada}), focus on ${h1}-house execution until June, strengthen your ${h2}-house foundation from 26 June, and expand your ${h3}-house initiatives from 26 November.`,
    yearGlanceCards: (c) => ({
      Health: `Keep sleep, hydration and workload balanced—especially between June and October when Saturn visits your ${c.satAriesH} house.`,
      Relationships: `Your ${c.moon} Moon in the ${c.moonH} sets the emotional tone. Use calm direct dialogue around ${c.octName} when Mars activates your ${c.marsScorpioH} house.`,
      Career: `Natal Mercury in your ${c.mercuryH} rewards clear documentation. Build momentum in March–May and follow up with key contacts after 20 October.`,
      Education: `Use Jupiter’s ${c.jup1H}-house transit in the first half for hands-on practice, then deepen study as Jupiter moves to your ${c.jup3H} on 26 November.`,
      Travel: `Plan short purposeful trips from late January through June. Double-check documentation when Rahu crosses your ${c.rahuH} house.`,
      'Vehicle Purchase': `Evaluate total cost, insurance and service history steadily; Late June onward aligns well with Jupiter energizing your ${c.jup2H} house.`
    }),
    timingMapSummaries: (c) => [
      {
        title: 'Career and money',
        text: `Strongest visibility opens when personal planets cross your ${c.h10} and ${c.h11} houses. Compare full contractual terms before committing and use late October to reconnect.`
      },
      {
        title: 'Relationships and family',
        text: `Your ${c.moon} Moon responds best to steady transparency. Make intentional space for personal conversations around mid-year and clarify expectations in October.`
      },
      {
        title: 'Education and personal growth',
        text: `Develop a practical skill in the first half during Jupiter’s ${c.jup1H}-house phase, then build a concrete deliverable as Jupiter reaches your ${c.jup3H} on 26 November.`
      }
    ],
    page5Subtitle: (name) => `Personal planning dates for ${name} / 09:00–18:00 IST`,
    page5Intro: (moon, nak) =>
      `Dates are based on your ${moon} Moon and ${nak} birth nakshatra. Select any month below for the reading and planetary transits.`,
    monthSubtitles: [
      'Put a repeatable work routine in place',
      'Build a clearer communication plan',
      'Revise first, then share the work',
      'Turn professional visibility into useful contacts',
      'Refine your own direction',
      'Close loose ends before changing pace',
      'Build a stronger base for work and study',
      'Put creative work under realistic deadlines',
      'Turn study and creative work into a routine',
      'Manage partnerships and reopen useful contacts',
      'Shift from reach to depth',
      'Finish well and plan what to carry forward'
    ],
    monthCtaQuestions: [
      { title: 'Unsure where to focus at work this month?', sub: 'Bring your work and study priorities to Hanish Bagga.' },
      { title: 'Need to decide what to commit to in February?', sub: 'Discuss a deadline, course or travel plan before you commit.' },
      { title: 'Unsure when to present your work?', sub: 'Ask Hanish Bagga about timing for a pitch, application or review.' },
      { title: 'Need help deciding which opportunity to follow?', sub: 'Review an important career conversation or collaboration.' },
      { title: 'Considering a career move or a new course?', sub: 'Bring the two options you are weighing to your consultation.' },
      { title: 'Juggling work, home and travel plans?', sub: 'Ask how the June changes relate to your priorities.' },
      { title: 'Making a study, work or vehicle decision?', sub: 'Bring the decision and your preferred timeline to your session.' },
      { title: 'Overloaded with deadlines or travel plans?', sub: 'Discuss which commitments you can prioritise this month.' },
      { title: 'Trying to balance work and exam preparation?', sub: 'Discuss a schedule for the deadlines that matter most.' },
      { title: 'Facing a difficult partnership conversation?', sub: 'Talk through the situation and your timing with Hanish Bagga.' },
      { title: 'Wondering when to start a course or project?', sub: 'Review your plans against the late-November changes.' },
      { title: 'Planning a year-end decision or longer trip?', sub: 'Review your options before finalising your plans.' }
    ],
    monthHighlight: (m, c) => {
      switch (m) {
        case 1:
          return `Saturn stays in your ${c.satPiscesH} house. Jupiter shifts from your ${c.jup2H} to your ${c.jup1H} on 25 January, moving your focus toward steady preparation and daily skill-building.`;
        case 2:
          return `Jupiter works through your ${c.jup1H} house all month. Mercury moves back from your ${c.h(10)} to your ${c.h(9)} on 24 February.`;
        case 3:
          return `Mars enters your ${c.h(3)} house on 9 March. Mercury reaches your ${c.h(10)} on 12 March and Venus follows on 21 March.`;
        case 4:
          return `Venus enters your ${c.h(11)} house on 15 April. Mercury reaches your ${c.h(12)} on 22 April and Mars shifts on 26 April.`;
        case 5:
          return `Mercury enters your ${c.h(1)} house on 6 May and your ${c.h(2)} on 23 May. The Sun enters your ${c.h(1)} on 15 May.`;
        case 6:
          return `Saturn enters your ${c.satAriesH} house on 3 June. Jupiter enters your ${c.jup2H} on 26 June, bringing attention to your base and work setup.`;
        case 7:
          return `Jupiter stays in your ${c.jup2H} house, while Mars enters your ${c.h(5)} on 5 July. Use the month to build a steady base for practice and focused output.`;
        case 8:
          return `Mercury enters your ${c.h(4)} house on 14 August. Mars shifts from your ${c.h(5)} to your ${c.h(6)} on 24 August.`;
        case 9:
          return `Venus enters your ${c.h(5)} house on 9 September. Mercury moves from your ${c.h(5)} to your ${c.h(6)} on 21 September.`;
        case 10:
          return `Mars enters your ${c.marsScorpioH} house on 8 October. Saturn returns to your ${c.satPiscesH} on 20 October and Mercury revisits your ${c.h(5)} on 21 October.`;
        case 11:
          return `Saturn is settled in your ${c.satPiscesH} house. Jupiter enters your ${c.jup3H} house on 26 November, bringing deeper focus to growth and planning.`;
        default:
          return `Jupiter remains in your ${c.jup3H} and Saturn in your ${c.satPiscesH} house. Mars reaches your ${c.h(9)} house on 27 December.`;
      }
    },
    domainReadingText: (domain, code, c) => {
      if (domain === 'Health') {
        return code === 'M' || code === 'R'
          ? `Saturn in your ${c.satH} and Mars crossing your ${c.marsH} call for protected rest and unhurried meal schedules.`
          : `Keep sleep, meal timings and workload sustainable through ${c.monthName}; adjust pace before deadlines cluster.`;
      }
      if (domain === 'Relationships') {
        return code === 'R'
          ? `Mars in your ${c.marsH} intensifies direct dialogue. Clarify shared expectations calmly rather than reacting quickly.`
          : `Venus transiting your ${c.venH} house shapes conversations around ${c.lagna} priorities—stay transparent on commitments.`;
      }
      if (domain === 'Career') {
        return code === 'S'
          ? `Strong momentum from your ${c.merH} and ${c.jupH} houses supports presenting finished deliverables and securing clear feedback.`
          : `Use Saturn in your ${c.satH} house to tighten deliverables, verify briefs and align timelines in writing.`;
      }
      if (domain === 'Education') {
        return code === 'S'
          ? `Jupiter and Mercury across your ${c.jupH} and ${c.merH} houses support structured study, practical casework and repeatable progress.`
          : `Focus on steady revision of core material in early ${c.monthName}, leaving buffer time for practical self-testing.`;
      }
      if (domain === 'Travel') {
        return `Transit movement through your ${c.marsH} and ${c.sunH} houses favours deliberate itineraries—confirm routes, refunds and dates upfront.`;
      }
      return code === 'S'
        ? `Jupiter from your ${c.jupH} supports practical evaluation; inspect service history, paperwork and total on-road cost before booking.`
        : `Compare models, dealer quotes and warranty terms side by side rather than rushing a deposit in ${c.monthName}.`;
    },
    rahuKetuInline: (rahuH, ketuH) => `Rahu: Capricorn (${rahuH}) and Ketu: Cancer (${ketuH}) all year.`,
    whatThisMeansForYou: (m, lagna, fav) =>
      `Anchor ${m} around steady routines for your ${lagna} Lagna while timing major talks or launches on favourable Chandrabala dates (${fav}).`,
    page30Subtitle: (lagna) =>
      `Selected slow-planet sign changes and the houses they activate in your ${lagna} chart.`,
    majorShiftFocuses: [
      'Skills, daily effort & practical refinement',
      'Long-range structuring & disciplined pacing',
      'Home base, foundations & core stability',
      'Consolidation, networks & committed gains',
      'Study, creative output & strategic clarity'
    ],
    meanRahuKetuParagraph: (rahuH, ketuH) =>
      `Rahu stays in Capricorn (your ${rahuH} house) and Ketu stays in Cancer (your ${ketuH}) throughout 2027. This axis entered on 5 December 2026 at 19:28 IST and changes on 23 June 2028 at 22:25 IST, when Rahu moves to Sagittarius and Ketu to Gemini.`,
    howToReadTablesParagraph: (lagna) =>
      `Entry and exit refer to the planet’s current stay in a sign. A return to a previous sign appears as a new stay. The D1 house is counted from your ${lagna} Lagna. Sign stays that begin before 2027 or end in 2028 show their year next to the date.`,
    chandraGocharFootnote: (nak, moon) =>
      `Each entry also ends the previous sign stay. Chandrabala uses these sign changes, while Tarabala uses the Moon’s separate nakshatra changes (counted from your natal ${nak} nakshatra and ${moon} Moon).`,
    closingWhatsappNote: (ref) =>
      `The WhatsApp button opens a prepared message. Mention your Varshphal report (Ref: ${ref}) when booking so the team can apply your offer.`
  }
};

export const HI_PACK: VarshphalLocalePack = {
  code: 'hi',
  rashis: ['मेष', 'वृषभ', 'मिथुन', 'कर्क', 'सिंह', 'कन्या', 'तुला', 'वृश्चिक', 'धनु', 'मकर', 'कुम्भ', 'मीन'],
  nakshatras: [
    'अश्विनी', 'भरणी', 'कृत्तिका', 'रोहिणी', 'मृगशिरा', 'आर्द्रा', 'पुनर्वसु', 'पुष्य', 'आश्लेषा',
    'मघा', 'पूर्वाफाल्गुनी', 'उत्तराफाल्गुनी', 'हस्त', 'चित्रा', 'स्वाती', 'विशाखा', 'अनुराधा', 'ज्येष्ठा',
    'मूल', 'पूर्वाषाढ़ा', 'उत्तराषाढ़ा', 'श्रवण', 'धनिष्ठा', 'शतभिषा', 'पूर्वाभाद्रपद', 'उत्तराभाद्रपद', 'रेवती'
  ],
  months: [
    'जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून',
    'जुलाई', 'अगस्त', 'सितम्बर', 'अक्टूबर', 'नवम्बर', 'दिसम्बर'
  ],
  shortMonths: ['जन', 'फ़र', 'मार्च', 'अप्रै', 'मई', 'जून', 'जुला', 'अग', 'सित', 'अक्टू', 'नव', 'दिस'],
  planets: {
    Lagna: 'लग्न',
    Sun: 'सूर्य',
    Moon: 'चन्द्र',
    Mars: 'मंगल',
    Mercury: 'बुध',
    Jupiter: 'गुरु',
    Venus: 'शुक्र',
    Saturn: 'शनि',
    Rahu: 'राहु',
    Ketu: 'केतु'
  },
  planetAbbrs: {
    As: 'ल',
    Su: 'सू',
    Mo: 'चं',
    Ma: 'मं',
    Me: 'बु',
    Ju: 'गु',
    Ve: 'शु',
    Sa: 'श',
    Ra: 'रा',
    Ke: 'के'
  },
  domains: {
    Health: 'स्वास्थ्य',
    Relationships: 'रिश्ते एवं परिवार',
    Career: 'करियर एवं कार्य',
    Education: 'शिक्षा एवं अध्ययन',
    Travel: 'यात्रा',
    'Vehicle Purchase': 'वाहन क्रय'
  },
  ratings: {
    S: 'अनुकूल',
    P: 'संतुलित',
    M: 'मिश्रित',
    R: 'सावधान'
  },
  ordinal: (n) => `${n}वें`,
  ui: {
    personalReportTag: 'व्यक्तिगत रिपोर्ट / 2027',
    coverEyebrow: 'वैदिक ज्योतिष / आपका वार्षिक फलादेश',
    coverTitle: 'वर्षफल',
    coverSubtitle: 'आगामी वर्ष का मार्गदर्शन',
    coverDesc: 'जन्म कुंडली, मासिक भविष्यफल एवं ग्रह गोचर विवरण',
    preparedFor: 'रिपोर्ट धारक',
    reportPeriod: '1 जनवरी से 31 दिसम्बर 2027',
    janmaLagna: 'जन्म लग्न',
    janmaRashi: 'जन्म राशि',
    birthNakshatra: 'जन्म नक्षत्र',
    padaLabel: 'चरण',
    moonWord: 'चन्द्र',
    jumpTo: 'सीधे जाएँ',
    jumpBirthCharts: 'जन्म कुंडली',
    jumpYearPlanner: 'वार्षिक चार्ट',
    jumpMonthlyDateList: 'शुभ-अशुभ तिथियाँ',
    jumpConsultationOffer: 'परामर्श ऑफ़र',
    coverFooterNote: 'विचार एवं योजना के लिए पारम्परिक वैदिक विश्लेषण।',
    headerBrand: 'आचार्य गणेश',
    headerSectionPrefix: 'वर्षफल',
    privateReportFooter: 'व्यक्तिगत एवं गोपनीय ज्योतिष रिपोर्ट',
    page2Eyebrow: 'जन्म विवरण',
    page2Title: 'आपकी जन्म कुंडलियाँ',
    birthTimePlace: 'जन्म समय एवं स्थान',
    lagnaChart: 'लग्न कुंडली (D1)',
    navamshaChart: 'नवमांश कुंडली (D9)',
    chartLegend: 'चिह्नित चतुर्भुज = प्रथम भाव। ल = लग्न। अंक = राशियाँ।',
    placementsAtBirth: 'जन्मकालीन ग्रह स्थिति',
    colPoint: 'ग्रह / लग्न',
    colD1Rashi: 'D1 राशि',
    colD1Degree: 'अंश*',
    colD1House: 'भाव',
    colD9Rashi: 'D9 राशि',
    degreeFootnote: '*ग्रह अंश लाहिड़ी अयनमांश वैदिक पंचांग गणना पर आधारित हैं।',
    page3Eyebrow: 'वार्षिक विश्लेषण',
    page3Title: 'पूरे वर्ष का सार',
    mainThemes2027: 'वर्ष 2027 के मुख्य विषय',
    offerBadge: 'रिपोर्ट धारकों के लिए 15% छूट',
    offerPage3Text: 'अपनी कुंडली के प्रमुख मोड़ों पर हनीश बग्गा जी से परामर्श लें।',
    offerPage3Btn: 'कुंडली समीक्षा बुक करें',
    page4Eyebrow: 'वार्षिक योजना',
    page4Title: '2027 समय मानचित्र',
    page4Subtitle: 'प्रत्येक कोष्ठ उस माह के विस्तृत फलादेश का संकेत देता है।',
    colLifeArea: 'जीवन क्षेत्र',
    ratingLegend: 'अनुकूल (S) / संतुलित (P) / मिश्रित (M) / सावधान-समीक्षा (R)',
    offerPage4Text: 'कोई महत्वपूर्ण निर्णय लेना है? सत्र में चर्चा करें।',
    offerPage4Btn: 'मेरा समय जानें',
    page5Eyebrow: 'तिथि चयनिका',
    page5Title: '2027 की तिथियाँ एक नज़र में',
    colMonth: 'माह',
    colFavourableDates: 'शुभ तिथियाँ',
    colCautionDates: 'सावधानी तिथियाँ',
    page5Footnote: 'ये तिथियाँ प्रातः 09:00 से सायं 18:00 IST तक लागू हैं। शेष तिथियाँ छोड़ी गई हैं।',
    offerPage5Text: 'किसी विशेष तिथि की पुष्टि हनीश बग्गा जी से करवाएँ।',
    offerPage5Btn: 'तिथि परामर्श',
    noneThisMonth: 'इस माह कोई नहीं',
    noneWord: 'कोई नहीं',
    lateMonthWord: 'माह के अंत में',
    monthlyEyebrow: 'मासिक फलादेश',
    personalGuidanceTag: 'व्यक्तिगत परामर्श / 15% छूट',
    discussMonthPrefix: 'चर्चा करें:',
    seeMonthDatesTemplate: (month) => `${month} की तिथियाँ एवं गोचर देखें`,
    datesEyebrow: 'तिथियाँ एवं गोचर',
    datesTitleTemplate: (month) => `${month} की तिथियाँ`,
    datesSubtitle: 'व्यक्तिगत योजना तिथियाँ / प्रातः 09:00 से सायं 18:00 IST',
    favourableDatesHeading: 'शुभ तिथियाँ',
    favourableDatesDesc: 'इन तिथियों पर ताराबल और चन्द्रबल दोनों का शुभ सहयोग प्राप्त है।',
    cautionDatesHeading: 'सावधानी तिथियाँ',
    ashtamaChandraLabel: 'अष्टम चन्द्र',
    dualCautionLabel: 'दोनों चन्द्र जांच में सावधानी',
    cautionDatesDesc: 'इन दिनों में बड़े और जोखिम भरे निर्णयों की अतिरिक्त समीक्षा करें।',
    siderealTransitsHeading: 'निरयण ग्रह गोचर तालिका',
    colPlanet: 'ग्रह',
    colRashi: 'राशि',
    colHouse: 'भाव',
    colEntered: 'प्रवेश',
    colExits: 'निकास',
    colNextRashi: 'अगली राशि',
    muhurtaNote: 'विशेष मुहूर्त हेतु कार्य, स्थान और समय की अलग से जांच आवश्यक है।',
    whatThisMeansHeading: 'आपके लिए इसका अर्थ',
    page30Eyebrow: 'वार्षिक ग्रह गोचर',
    page30Title: 'प्रमुख ग्रह परिवर्तन',
    colRashiEntered: 'प्रवेश राशि',
    colDateIst: 'दिनांक, IST',
    colFocus: 'प्रभाव क्षेत्र',
    meanRahuKetuHeading: 'मध्यम राहु एवं केतु स्थिति',
    howToReadHeading: 'मासिक तालिकाएँ कैसे पढ़ें',
    offerPage30Text: 'जानें ये गोचर आपके व्यक्तिगत प्रश्नों से कैसे जुड़ते हैं।',
    offerPage30Btn: 'गोचर समीक्षा',
    chandraEyebrow: 'चन्द्र गोचर',
    chandraTitle: 'चन्द्र गोचर',
    chandraSubtitle: 'भारतीय मानक समय (IST) में चन्द्रमा के राशि प्रवेश।',
    startsInTemplate: (rashi) => `${rashi} राशि से आरम्भ`,
    colEntersIst: 'प्रवेश (IST)',
    closingTopRight: 'वर्षफल / परामर्श',
    closingEyebrow: 'व्यक्तिगत परामर्श',
    closingHeadline1: 'हनीश बग्गा जी के साथ',
    closingHeadline2: 'अपनी योजना पर चर्चा करें',
    closingSubtitle:
      'अपनी रिपोर्ट साथ रखें और जिस माह या निर्णय पर स्पष्टता चाहिए, उस पर व्यक्तिगत मार्गदर्शन प्राप्त करें।',
    closingOfferBadge: 'वर्षफल रिपोर्ट धारक विशेष ऑफ़र',
    closingOfferSub: 'हनीश बग्गा जी के साथ व्यक्तिगत परामर्श पर विशेष लाभ।',
    closingRows: [
      ['कुंडली समीक्षा', 'किसी ग्रह स्थिति या महादशा-अंतर्दशा पर प्रश्न पूछें।'],
      ['निर्णय पर चर्चा', 'करियर, विवाह, रिश्ते या यात्रा से जुड़ा प्रश्न लाएँ।'],
      ['शुभ समय की पहचान', 'जानें किन विशेष अवधियों पर ध्यान देना लाभकारी रहेगा।']
    ],
    closingWhatsappBtn: 'WhatsApp पर बुक करें व 15% छूट पाएँ',
    closingOptionsBtn: 'परामर्श विकल्प देखें',
    closingFooterBrand: 'आचार्य गणेश / वर्षफल'
  },
  templates: {
    page2BirthTimeSensitivity: (dir, rA, rB, mins, past) => {
      if (dir === 'back') {
        return `जन्म समय संवेदनशीलता: नवमांश (D9) लग्न ${rA}–${rB} संधि के निकट है। लगभग ${mins} मिनट पीछे जाने पर D9 लग्न ${rA} में बदल सकता है।`;
      }
      if (dir === 'forward') {
        return `जन्म समय संवेदनशीलता: नवमांश (D9) लग्न ${rA}–${rB} संधि के निकट है। लगभग ${mins} मिनट आगे बढ़ने पर D9 लग्न ${rB} हो सकता है।`;
      }
      return `जन्म समय टिप्पणी: नवमांश लग्न स्पष्ट रूप से ${rA} राशि में स्थित है (संधि से ${past}′ आगे)।`;
    },
    page3Subtitle: (lagna, moon) => `जनवरी से दिसम्बर 2027 / ${lagna} लग्न एवं ${moon} राशि`,
    yearGlanceThemes: (lagna, moon, nak, pada, h1, h2, h3) =>
      `${lagna} लग्न और ${moon} राशि (${nak} नक्षत्र, चरण ${pada}) के जातकों के लिए जून तक ${h1} भाव से जुड़े कार्यों को सँवारने, 26 जून से ${h2} भाव की नींव मजबूत करने और 26 नवम्बर से ${h3} भाव की योजनाओं के विस्तार पर ध्यान केंद्रित रहेगा।`,
    yearGlanceCards: (c) => ({
      Health: `नींद, जल-सेवन और कार्यभार का संतुलन बनाए रखें—विशेषकर जून से अक्टूबर के बीच जब शनि आपके ${c.satAriesH} भाव से गोचर करेंगे।`,
      Relationships: `${c.moonH} भाव में ${c.moon} चन्द्रमा भावनात्मक संवेदनशीलता दर्शाता है। ${c.octName} के आसपास जब मंगल ${c.marsScorpioH} भाव को सक्रिय करें, तब शांत और स्पष्ट संवाद रखें।`,
      Career: `${c.mercuryH} भाव का जन्मकालीन बुध सुव्यवस्थित दस्तावेज़ीकरण से लाभ देता है। मार्च–मई में गति बनाएँ और 20 अक्टूबर के बाद प्रमुख संपर्कों से पुनः जुड़ें।`,
      Education: `वर्ष के प्रथम भाग में गुरु के ${c.jup1H} भाव गोचर का उपयोग व्यावहारिक अभ्यास के लिए करें, और 26 नवम्बर को ${c.jup3H} भाव में गुरु आने पर गहन अध्ययन करें।`,
      Travel: `जनवरी उत्तरार्ध से जून तक छोटी व उद्देश्यपूर्ण यात्राएँ अनुकूल हैं। जब राहु ${c.rahuH} भाव को प्रभावित करे तो दस्तावेज़ की दोहरी जाँच करें।`,
      'Vehicle Purchase': `कुल लागत, बीमा और सर्विस रिकॉर्ड की सावधानी से तुलना करें; जून के उत्तरार्ध से गुरु आपके ${c.jup2H} भाव को ऊर्जावान बना रहे हैं।`
    }),
    timingMapSummaries: (c) => [
      {
        title: 'करियर एवं धन',
        text: `जब व्यक्तिगत ग्रह आपके ${c.h10} और ${c.h11} भाव से गुज़रें तब कार्यक्षेत्र में उत्तम पहचान मिलती है। अनुबंध की सभी शर्तें ध्यान से पढ़ें और अक्टूबर उत्तरार्ध में संपर्क बढ़ाएँ।`
      },
      {
        title: 'रिश्ते एवं परिवार',
        text: `आपकी ${c.moon} राशि निरंतर पारदर्शिता से सर्वोत्तम प्रतिक्रिया देती है। वर्ष के मध्य में पारिवारिक संवाद को समय दें और अक्टूबर में अपेक्षाएँ स्पष्ट रखें।`
      },
      {
        title: 'शिक्षा एवं व्यक्तिगत विकास',
        text: `गुरु के ${c.jup1H} भाव चरण में पहले छह महीनों के दौरान व्यावहारिक कौशल विकसित करें, तथा 26 नवम्बर को ${c.jup3H} भाव में आने पर ठोस परिणाम तैयार करें।`
      }
    ],
    page5Subtitle: (name) => `${name} के लिए व्यक्तिगत योजना तिथियाँ / 09:00–18:00 IST`,
    page5Intro: (moon, nak) =>
      `ये तिथियाँ आपकी ${moon} चन्द्र राशि और ${nak} जन्म नक्षत्र पर आधारित हैं। विस्तृत फलादेश और ग्रह गोचर के लिए नीचे किसी भी माह को देखें।`,
    monthSubtitles: [
      'नियमित और सुव्यवस्थित कार्य-प्रणाली बनाएँ',
      'संवाद एवं कार्ययोजना को स्पष्ट रूप दें',
      'पहले सुधार करें, फिर कार्य प्रस्तुत करें',
      'पेशेवर पहचान को उपयोगी संपर्कों में बदलें',
      'अपनी दिशा को और अधिक निखारें',
      'गति बदलने से पहले अधूरे कार्य पूर्ण करें',
      'कार्य एवं अध्ययन के लिए मजबूत आधार बनाएँ',
      'रचनात्मक कार्यों को यथार्थ समय-सीमा में बाँधें',
      'अध्ययन व सृजन को नियमित दिनचर्या में ढालें',
      'साझेदारी सँभालें व पुराने संपर्कों को पुनः जोड़ें',
      'विस्तार से गहराई की ओर बढ़ें',
      'वर्ष का उत्तम समापन व आगामी योजना बनाएँ'
    ],
    monthCtaQuestions: [
      { title: 'इस माह कार्यक्षेत्र में किस दिशा पर ध्यान दें?', sub: 'हनीश बग्गा जी के साथ कार्य और अध्ययन प्राथमिकताएँ तय करें।' },
      { title: 'फ़रवरी में किन प्रतिबद्धताओं को स्वीकार करें?', sub: 'निर्णय से पहले समय-सीमा, कोर्स या यात्रा की समीक्षा करें।' },
      { title: 'अपना कार्य प्रस्तुत करने का सही समय कौन सा है?', sub: 'नए अवसर, आवेदन या समीक्षा के शुभ समय पर चर्चा करें।' },
      { title: 'कौन सा अवसर चुनें, इस पर मार्गदर्शन चाहिए?', sub: 'करियर से जुड़े महत्वपूर्ण संवाद और साझेदारी की जाँच करें।' },
      { title: 'नौकरी बदलाव या नए कोर्स पर विचार कर रहे हैं?', sub: 'अपने दोनों विकल्पों की तुलना परामर्श में करें।' },
      { title: 'कार्य, घर और यात्रा योजनाओं में संतुलन चाहते हैं?', sub: 'जानें जून के ग्रह परिवर्तन आपकी प्राथमिकताओं को कैसे प्रभावित करेंगे।' },
      { title: 'अध्ययन, कार्य या वाहन संबंधी निर्णय लेना है?', sub: 'अपने निर्णय और पसंदीदा समय पर परामर्श लें।' },
      { title: 'काम के दबाव या यात्रा योजनाओं से उलझन में हैं?', sub: 'इस माह की प्राथमिकताओं को व्यवस्थित करने पर चर्चा करें।' },
      { title: 'काम और परीक्षा की तैयारी में संतुलन बनाना है?', sub: 'सबसे महत्वपूर्ण लक्ष्यों की समय-सारणी पर मार्गदर्शन पाएँ।' },
      { title: 'रिश्ते या साझेदारी में कठिन संवाद का सामना है?', sub: 'परिस्थिति और सही समय पर हनीश बग्गा जी से बात करें।' },
      { title: 'नया कोर्स या प्रोजेक्ट कब आरम्भ करें?', sub: 'नवम्बर उत्तरार्ध के गोचर के अनुसार योजना की समीक्षा करें।' },
      { title: 'वर्ष के अंत में कोई बड़ा निर्णय या यात्रा करनी है?', sub: 'योजना अंतिम करने से पहले सभी विकल्प जाँच लें।' }
    ],
    monthHighlight: (m, c) => {
      switch (m) {
        case 1:
          return `शनि आपके ${c.satPiscesH} भाव में स्थित हैं। 25 जनवरी को गुरु ${c.jup2H} भाव से ${c.jup1H} भाव में प्रवेश करेंगे, जिससे आपका ध्यान नियमित तैयारी और कौशल-विकास पर बढ़ेगा।`;
        case 2:
          return `पूरे माह गुरु आपके ${c.jup1H} भाव से प्रभाव देंगे। 24 फ़रवरी को बुध ${c.h(10)} भाव से वापस ${c.h(9)} भाव में संचरण करेंगे।`;
        case 3:
          return `9 मार्च को मंगल आपके ${c.h(3)} भाव में प्रवेश करेंगे। 12 मार्च को बुध और 21 मार्च को शुक्र आपके ${c.h(10)} भाव में पहुँचेंगे।`;
        case 4:
          return `15 अप्रैल को शुक्र आपके ${c.h(11)} भाव में प्रवेश करेंगे। 22 अप्रैल को बुध और 26 अप्रैल को मंगल ${c.h(12)} भाव में संचरण करेंगे।`;
        case 5:
          return `6 मई को बुध ${c.h(1)} भाव में और 23 मई को ${c.h(2)} भाव में जाएँगे। 15 मई को सूर्य आपके ${c.h(1)} भाव में प्रवेश करेंगे।`;
        case 6:
          return `3 जून को शनि ${c.satAriesH} भाव में प्रवेश करेंगे। 26 जून को गुरु ${c.jup2H} भाव में आएँगे, जिससे पारिवारिक आधार व कार्य-व्यवस्था पर ध्यान केंद्रित होगा।`;
        case 7:
          return `गुरु आपके ${c.jup2H} भाव में बने रहेंगे, जबकि 5 जुलाई को मंगल ${c.h(5)} भाव में प्रवेश करेंगे। इस माह का उपयोग ठोस अभ्यास और एकाग्र कार्य के लिए करें।`;
        case 8:
          return `14 अगस्त को बुध ${c.h(4)} भाव में प्रवेश करेंगे। 24 अगस्त को मंगल ${c.h(5)} भाव से ${c.h(6)} भाव में संचरण करेंगे।`;
        case 9:
          return `9 सितम्बर को शुक्र ${c.h(5)} भाव में प्रवेश करेंगे। 21 सितम्बर को बुध ${c.h(5)} से ${c.h(6)} भाव में जाएँगे।`;
        case 10:
          return `8 अक्टूबर को मंगल ${c.marsScorpioH} भाव में प्रवेश करेंगे। 20 अक्टूबर को शनि पुनः ${c.satPiscesH} भाव में और 21 अक्टूबर को बुध ${c.h(5)} भाव में लौटेंगे।`;
        case 11:
          return `शनि आपके ${c.satPiscesH} भाव में स्थिर हैं। 26 नवम्बर को गुरु ${c.jup3H} भाव में प्रवेश करेंगे, जिससे गहन विकास और योजना को बल मिलेगा।`;
        default:
          return `गुरु ${c.jup3H} भाव में और शनि ${c.satPiscesH} भाव में बने रहेंगे। 27 दिसम्बर को मंगल आपके ${c.h(9)} भाव में पहुँचेंगे।`;
      }
    },
    domainReadingText: (domain, code, c) => {
      if (domain === 'Health') {
        return code === 'M' || code === 'R'
          ? `${c.satH} भाव में शनि और ${c.marsH} भाव में मंगल का गोचर पर्याप्त विश्राम व नियमित भोजन समय का संकेत देता है।`
          : `${c.monthName} में नींद, भोजन और कार्य की गति संतुलित रखें; दबाव बढ़ने से पहले विश्राम सुनिश्चित करें।`;
      }
      if (domain === 'Relationships') {
        return code === 'R'
          ? `${c.marsH} भाव का मंगल संवाद को तीखा बना सकता है। त्वरित प्रतिक्रिया के बजाय शांति से अपेक्षाएँ स्पष्ट करें।`
          : `${c.venH} भाव में शुक्र का गोचर ${c.lagna} लग्न की प्राथमिकताओं के अनुरूप संबंधों में मधुरता लाता है—पारदर्शिता बनाए रखें।`;
      }
      if (domain === 'Career') {
        return code === 'S'
          ? `${c.merH} और ${c.jupH} भावों का शुभ सहयोग पूर्ण किए गए कार्यों को प्रस्तुत करने और सकारात्मक परिणाम पाने में सहायक है।`
          : `${c.satH} भाव के शनि का उपयोग कार्य-योजना सँवारने, दस्तावेज़ जाँचने और लिखित स्पष्टता रखने के लिए करें।`;
      }
      if (domain === 'Education') {
        return code === 'S'
          ? `${c.jupH} और ${c.merH} भावों में गुरु-बुध की स्थिति व्यवस्थित अध्ययन, अभ्यास और निरंतर प्रगति का समर्थन करती है।`
          : `${c.monthName} के आरम्भ में मुख्य विषयों के दोहराव पर ध्यान दें और स्व-मूल्यांकन के लिए पर्याप्त समय रखें।`;
      }
      if (domain === 'Travel') {
        return `${c.marsH} और ${c.sunH} भावों में ग्रह संचरण सोच-समझकर बनाई गई यात्रा योजना का समर्थन करता है—टिकट, मार्ग और तिथियाँ पहले पक्की करें।`;
      }
      return code === 'S'
        ? `${c.jupH} भाव में गुरु व्यावहारिक मूल्यांकन में सहायक हैं; बुकिंग से पहले सर्विस इतिहास, कागज़ात और कुल खर्च की जाँच अवश्य करें।`
        : `${c.monthName} में जल्दबाज़ी से बचें; विभिन्न मॉडलों, कोटेशन और वारंटी शर्तों की शांति से तुलना करें।`;
    },
    rahuKetuInline: (rahuH, ketuH) => `संपूर्ण वर्ष राहु: मकर (${rahuH} भाव) तथा केतु: कर्क (${ketuH} भाव)।`,
    whatThisMeansForYou: (m, lagna, fav) =>
      `${m} में अपने ${lagna} लग्न के लिए स्थिर दिनचर्या अपनाएँ और प्रमुख वार्ताएँ या नए आरम्भ शुभ चन्द्रबल तिथियों (${fav}) पर निर्धारित करें।`,
    page30Subtitle: (lagna) =>
      `प्रमुख धीमे ग्रहों के राशि परिवर्तन और आपके ${lagna} लग्न में सक्रिय होने वाले भाव।`,
    majorShiftFocuses: [
      'कौशल, दैनिक प्रयास एवं व्यावहारिक निखार',
      'दीर्घकालिक संरचना एवं अनुशासित गति',
      'गृह आधार, स्थिरता एवं मूल मजबूती',
      'समेकन, संपर्क-विस्तार एवं स्थायी लाभ',
      'अध्ययन, रचनात्मक कार्य एवं स्पष्ट रणनीति'
    ],
    meanRahuKetuParagraph: (rahuH, ketuH) =>
      `संपूर्ण 2027 में राहु मकर राशि (आपके ${rahuH} भाव) और केतु कर्क राशि (आपके ${ketuH} भाव) में स्थित रहेंगे। यह अक्ष 5 दिसम्बर 2026 को 19:28 IST पर आरम्भ हुआ था और 23 जून 2028 को 22:25 IST तक रहेगा, जब राहु धनु व केतु मिथुन में प्रवेश करेंगे।`,
    howToReadTablesParagraph: (lagna) =>
      `प्रवेश एवं निकास से तात्पर्य किसी राशि में ग्रह के वर्तमान ठहराव से है। पिछली राशि में पुनः लौटना नए गोचर के रूप में दर्शाया गया है। D1 भाव की गणना आपके ${lagna} लग्न से की गई है। 2027 से पहले या 2028 में समाप्त होने वाले गोचरों के आगे वर्ष अंकित है।`,
    chandraGocharFootnote: (nak, moon) =>
      `प्रत्येक प्रवेश पिछली राशि स्थिति की समाप्ति भी दर्शाता है। चन्द्रबल इन राशि परिवर्तनों पर आधारित है, जबकि ताराबल चन्द्रमा के नक्षत्र परिवर्तन (आपके जन्मकालीन ${nak} नक्षत्र व ${moon} चन्द्र से गिनकर) पर आधारित है।`,
    closingWhatsappNote: (ref) =>
      `WhatsApp बटन से पूर्व-तैयार संदेश खुलता है। बुकिंग के समय अपनी वर्षफल रिपोर्ट संदर्भ संख्या (Ref: ${ref}) अवश्य लिखें ताकि 15% छूट लागू हो सके।`
  }
};

export const MR_PACK: VarshphalLocalePack = {
  code: 'mr',
  rashis: ['मेष', 'वृषभ', 'मिथुन', 'कर्क', 'सिंह', 'कन्या', 'तुळ', 'वृश्चिक', 'धनु', 'मकर', 'कुंभ', 'मीन'],
  nakshatras: [
    'अश्विनी', 'भरणी', 'कृत्तिका', 'रोहिणी', 'मृगशीर्ष', 'आर्द्रा', 'पुनर्वसू', 'पुष्य', 'आश्लेषा',
    'मघा', 'पूर्वा फाल्गुनी', 'उत्तरा फाल्गुनी', 'हस्त', 'चित्रा', 'स्वाती', 'विशाखा', 'अनुराधा', 'ज्येष्ठा',
    'मूळ', 'पूर्वाषाढा', 'उत्तराषाढा', 'श्रवण', 'धनिष्ठा', 'शततारका', 'पूर्वा भाद्रपदा', 'उत्तरा भाद्रपदा', 'रेवती'
  ],
  months: [
    'जानेवारी', 'फेब्रुवारी', 'मार्च', 'एप्रिल', 'मे', 'जून',
    'जुलै', 'ऑगस्ट', 'सप्टेंबर', 'ऑक्टोबर', 'नोव्हेंबर', 'डिसेंबर'
  ],
  shortMonths: ['जाने', 'फेब्रु', 'मार्च', 'एप्रि', 'मे', 'जून', 'जुलै', 'ऑग', 'सप्टें', 'ऑक्टो', 'नोव्हें', 'डिसें'],
  planets: {
    Lagna: 'लग्न',
    Sun: 'रवि',
    Moon: 'चंद्र',
    Mars: 'मंगळ',
    Mercury: 'बुध',
    Jupiter: 'गुरू',
    Venus: 'शुक्र',
    Saturn: 'शनी',
    Rahu: 'राहू',
    Ketu: 'केतू'
  },
  planetAbbrs: {
    As: 'ल',
    Su: 'र',
    Mo: 'चं',
    Ma: 'मं',
    Me: 'बु',
    Ju: 'गु',
    Ve: 'शु',
    Sa: 'श',
    Ra: 'रा',
    Ke: 'के'
  },
  domains: {
    Health: 'आरोग्य',
    Relationships: 'नातेसंबंध व कुटुंब',
    Career: 'करिअर व कार्य',
    Education: 'शिक्षण व अभ्यास',
    Travel: 'प्रवास',
    'Vehicle Purchase': 'वाहन खरेदी'
  },
  ratings: {
    S: 'अनुकूल',
    P: 'संतुलित',
    M: 'मिश्र',
    R: 'सावध'
  },
  ordinal: (n) => `${n}व्या`,
  ui: {
    personalReportTag: 'वैयक्तिक अहवाल / 2027',
    coverEyebrow: 'वैदिक ज्योतिष / तुमचे वार्षिक भविष्य',
    coverTitle: 'वर्षफल',
    coverSubtitle: 'तुमचे पुढील वर्ष',
    coverDesc: 'जन्मकुंडली, मासिक भविष्य व ग्रह गोचर सखोल विश्लेषण',
    preparedFor: 'अहवाल धारक',
    reportPeriod: '1 जानेवारी ते 31 डिसेंबर 2027',
    janmaLagna: 'जन्म लग्न',
    janmaRashi: 'जन्म राशी',
    birthNakshatra: 'जन्म नक्षत्र',
    padaLabel: 'चरण',
    moonWord: 'चंद्र',
    jumpTo: 'थेट जा',
    jumpBirthCharts: 'जन्मकुंडली',
    jumpYearPlanner: 'वार्षिक नकाशा',
    jumpMonthlyDateList: 'शुभ-अशुभ तारखा',
    jumpConsultationOffer: 'सल्लामसलत ऑफर',
    coverFooterNote: 'चिंतन आणि नियोजनासाठी पारंपरिक वैदिक वाचन.',
    headerBrand: 'आचार्य गणेश',
    headerSectionPrefix: 'वर्षफल',
    privateReportFooter: 'खाजगी / वैयक्तिक ज्योतिष अहवाल',
    page2Eyebrow: 'जन्म तपशील',
    page2Title: 'तुमच्या जन्मकुंडल्या',
    birthTimePlace: 'जन्म वेळ आणि ठिकाण',
    lagnaChart: 'लग्न कुंडली (D1)',
    navamshaChart: 'नवमांश कुंडली (D9)',
    chartLegend: 'छायांकित चौकोन = प्रथम स्थान. ल = लग्न. अंक = राशी.',
    placementsAtBirth: 'जन्मकालीन ग्रहस्थिती',
    colPoint: 'ग्रह / बिंदू',
    colD1Rashi: 'D1 राशी',
    colD1Degree: 'अंश*',
    colD1House: 'स्थान',
    colD9Rashi: 'D9 राशी',
    degreeFootnote: '*ग्रह अंश लाहिरी अयनांश पंचांग गणनेवरून घेतलेले आहेत.',
    page3Eyebrow: 'वार्षिक भविष्य',
    page3Title: 'संपूर्ण वर्षाचा आढावा',
    mainThemes2027: '2027 मधील प्रमुख विषय',
    offerBadge: 'अहवाल धारकांसाठी 15% सूट',
    offerPage3Text: 'कुंडलीतील महत्त्वाच्या टप्प्यांबाबत हनीश बग्गा यांच्याशी बोला.',
    offerPage3Btn: 'कुंडली तपासणी बुक करा',
    page4Eyebrow: 'वार्षिक नियोजन',
    page4Title: '2027 कालचक्र नकाशा',
    page4Subtitle: 'प्रत्येक रकाना त्या महिन्याच्या भविष्याचा सारांश देतो.',
    colLifeArea: 'जीवन क्षेत्र',
    ratingLegend: 'अनुकूल (S) / संतुलित (P) / मिश्र (M) / सावध (R)',
    offerPage4Text: 'महत्त्वाचा निर्णय घ्यायचा आहे का? सत्रात चर्चा करा.',
    offerPage4Btn: 'माझा काळ पहा',
    page5Eyebrow: 'तारखांची यादी',
    page5Title: '2027 मधील महत्त्वाच्या तारखा',
    colMonth: 'महिना',
    colFavourableDates: 'शुभ तारखा',
    colCautionDates: 'सावधानतेच्या तारखा',
    page5Footnote: 'या तारखा सकाळी 09:00 ते सायं 18:00 IST पर्यंत लागू आहेत.',
    offerPage5Text: 'विशिष्ट तारखेबद्दल हनीश बग्गा यांचा सल्ला घ्या.',
    offerPage5Btn: 'तारीख चर्चा',
    noneThisMonth: 'या महिन्यात नाही',
    noneWord: 'नाही',
    lateMonthWord: 'महिन्याच्या शेवटी',
    monthlyEyebrow: 'मासिक भविष्य',
    personalGuidanceTag: 'वैयक्तिक मार्गदर्शन / 15% सूट',
    discussMonthPrefix: 'चर्चा:',
    seeMonthDatesTemplate: (month) => `${month} मधील तारखा व गोचर पहा`,
    datesEyebrow: 'तारखा व गोचर',
    datesTitleTemplate: (month) => `${month} च्या तारखा`,
    datesSubtitle: 'वैयक्तिक नियोजन तारखा / सकाळी 09:00 ते सायं 18:00 IST',
    favourableDatesHeading: 'शुभ तारखा',
    favourableDatesDesc: 'या तारखांना ताराबळ आणि चंद्रबळ दोन्ही अनुकूल आहेत.',
    cautionDatesHeading: 'सावधानतेच्या तारखा',
    ashtamaChandraLabel: 'अष्टम चंद्र',
    dualCautionLabel: 'दोन्ही चंद्र तपासणीत सावधगिरी',
    cautionDatesDesc: 'मोठे व महत्त्वाचे निर्णय घेण्यापूर्वी अतिरिक्त विचार करा.',
    siderealTransitsHeading: 'निरयण ग्रह गोचर तक्ता',
    colPlanet: 'ग्रह',
    colRashi: 'राशी',
    colHouse: 'स्थान',
    colEntered: 'प्रवेश',
    colExits: 'निर्गमन',
    colNextRashi: 'पुढील राशी',
    muhurtaNote: 'विशिष्ट मुहूर्तासाठी कार्य, ठिकाण व वेळ तपासून पहा.',
    whatThisMeansHeading: 'तुमच्यासाठी याचा अर्थ',
    page30Eyebrow: 'वार्षिक गोचर',
    page30Title: 'प्रमुख ग्रह बदल',
    colRashiEntered: 'प्रवेश राशी',
    colDateIst: 'दिनांक, IST',
    colFocus: 'लक्ष केंद्रित क्षेत्र',
    meanRahuKetuHeading: 'मध्यम राहू आणि केतू',
    howToReadHeading: 'मासिक तक्ते कसे वाचावेत',
    offerPage30Text: 'हे गोचर तुमच्या प्रश्नांशी कसे जोडलेले आहेत ते विचारा.',
    offerPage30Btn: 'गोचर आढावा',
    chandraEyebrow: 'चंद्र गोचर',
    chandraTitle: 'चंद्र गोचर',
    chandraSubtitle: 'भारतीय प्रमाणवेळेत (IST) चंद्राचे राशी प्रवेश.',
    startsInTemplate: (rashi) => `${rashi} राशीपासून सुरुवात`,
    colEntersIst: 'प्रवेश (IST)',
    closingTopRight: 'वर्षफल / सल्लामसलत',
    closingEyebrow: 'वैयक्तिक सल्लामसलत',
    closingHeadline1: 'हनीश बग्गा यांच्याशी',
    closingHeadline2: 'तुमच्या योजनांवर बोला',
    closingSubtitle:
      'तुमच्या कुंडलीतील अचूक काळाचा आढावा घेण्यासाठी हा अहवाल सोबत ठेवून वैयक्तिक चर्चा करा.',
    closingOfferBadge: 'वर्षफल अहवाल धारक विशेष ऑफर',
    closingOfferSub: 'हनीश बग्गा यांच्या वैयक्तिक मार्गदर्शनावर 15% सूट.',
    closingRows: [
      ['कुंडली तपासणी', 'ग्रहस्थिती किंवा महादशा-अंतर्दशेबद्दल विचारा.'],
      ['निर्णयावर चर्चा', 'करिअर, नातेसंबंध किंवा प्रवासाबाबत मार्गदर्शन घ्या.'],
      ['काळाचे नियोजन', 'कोणता काळ विशेष लाभदायक ठरेल ते समजून घ्या.']
    ],
    closingWhatsappBtn: 'WhatsApp वर बुक करा व 15% सूट मिळवा',
    closingOptionsBtn: 'सल्लामसलत पर्याय पहा',
    closingFooterBrand: 'आचार्य गणेश / वर्षफल'
  },
  templates: {
    page2BirthTimeSensitivity: (dir, rA, rB, mins, past) => {
      if (dir === 'back') {
        return `जन्म वेळेची संवेदनशीलता: D9 लग्न ${rA}–${rB} सीमेजवळ आहे. अंदाजे ${mins} मिनिटे मागे गेल्यास D9 लग्न ${rA} होऊ शकते.`;
      }
      if (dir === 'forward') {
        return `जन्म वेळेची संवेदनशीलता: D9 लग्न ${rA}–${rB} सीमेजवळ आहे. अंदाजे ${mins} मिनिटे पुढे गेल्यास D9 लग्न ${rB} होऊ शकते.`;
      }
      return `जन्म वेळ नोंद: D9 लग्न स्पष्टपणे ${rA} राशीत स्थित आहे (सीमेपासून ${past}′ पुढे).`;
    },
    page3Subtitle: (lagna, moon) => `जानेवारी ते डिसेंबर 2027 / ${lagna} लग्न व ${moon} राशी`,
    yearGlanceThemes: (lagna, moon, nak, pada, h1, h2, h3) =>
      `${lagna} लग्न आणि ${moon} राशी (${nak} चरण ${pada}) साठी जूनपर्यंत ${h1} स्थानाशी संबंधित कामांवर लक्ष केंद्रित करा, 26 जूनपासून ${h2} स्थानाचा पाया मजबूत करा आणि 26 नोव्हेंबरपासून ${h3} स्थानाच्या योजनांचा विस्तार करा.`,
    yearGlanceCards: (c) => ({
      Health: `झोप, पाणी आणि कामाचा ताण यांचा समतोल राखा—विशेषतः जून ते ऑक्टोबर दरम्यान जेव्हा शनी ${c.satAriesH} स्थानात असेल.`,
      Relationships: `${c.moonH} स्थानातील ${c.moon} चंद्र भावनिक सूर ठरवतो. ${c.octName} दरम्यान जेव्हा मंगळ ${c.marsScorpioH} स्थानात येईल तेव्हा शांत संवाद साधा.`,
      Career: `${c.mercuryH} स्थानातील बुध व्यवस्थित कागदपत्रांमधून यश देतो. मार्च–मे मध्ये गती मिळवा आणि 20 ऑक्टोबरनंतर संपर्क पुन्हा जोडा.`,
      Education: `पूर्वार्धात गुरूच्या ${c.jup1H} स्थानातील भ्रमणाचा वापर प्रत्यक्ष सरावासाठी करा आणि 26 नोव्हेंबरला गुरू ${c.jup3H} स्थानात आल्यावर सखोल अभ्यास करा.`,
      Travel: `जानेवारी अखेरपासून जूनपर्यंत लहान व उपयुक्त प्रवासांचे नियोजन करा. राहू ${c.rahuH} स्थानातून जात असताना कागदपत्रे तपासून घ्या.`,
      'Vehicle Purchase': `एकूण खर्च, विमा आणि सर्व्हिस रेकॉर्ड शांतपणे तपासा; जूनच्या उत्तरार्धापासून गुरू ${c.jup2H} स्थानाला बळ देत आहेत.`
    }),
    timingMapSummaries: (c) => [
      {
        title: 'करिअर आणि अर्थ',
        text: `जेव्हा ग्रह तुमच्या ${c.h10} आणि ${c.h11} स्थानातून भ्रमण करतात तेव्हा कामात उत्तम संधी मिळतात. कराराच्या सर्व अटी तपासून पहा.`
      },
      {
        title: 'नातेसंबंध आणि कुटुंब',
        text: `तुमची ${c.moon} राशी पारदर्शक संवादाने सकारात्मक प्रतिसाद देते. मध्यान्हात कौटुंबिक संवादासाठी वेळ काढा आणि ऑक्टोबरमध्ये स्पष्टता ठेवा.`
      },
      {
        title: 'शिक्षण आणि वैयक्तिक वाढ',
        text: `गुरूच्या ${c.jup1H} स्थानातील पहिल्या टप्प्यात व्यावहारिक कौशल्य विकसित करा आणि 26 नोव्हेंबरला ${c.jup3H} स्थानात आल्यावर ठोस प्रकल्प पूर्ण करा.`
      }
    ],
    page5Subtitle: (name) => `${name} साठी वैयक्तिक नियोजन तारखा / 09:00–18:00 IST`,
    page5Intro: (moon, nak) =>
      `या तारखा तुमच्या ${moon} चंद्र राशी आणि ${nak} जन्म नक्षत्रावर आधारित आहेत. सविस्तर वाचनासाठी खालील महिना पहा.`,
    monthSubtitles: [
      'नियमित आणि प्रभावी दिनचर्या तयार करा',
      'स्पष्ट संवादाची योजना आखा',
      'आधी सुधारणा करा, नंतर काम सादर करा',
      'व्यावसायिक ओळखीचे उपयुक्त संपर्कांत रूपांतर करा',
      'स्वतःची दिशा अधिक स्पष्ट करा',
      'वेग बदलण्यापूर्वी प्रलंबित कामे पूर्ण करा',
      'काम आणि अभ्यासासाठी मजबूत पाया रचा',
      'सृजनशील कामांना वास्तववादी वेळापत्रक द्या',
      'अभ्यास व काम यांची नियमित सवय लावा',
      'भागीदारी सांभाळा व जुने संपर्क पुन्हा जोडा',
      'विस्ताराकडून खोलीकडे वाटचाल करा',
      'वर्षाचा उत्तम शेवट आणि पुढील नियोजन करा'
    ],
    monthCtaQuestions: [
      { title: 'या महिन्यात कामात नेमके कशावर लक्ष द्यावे?', sub: 'कामाच्या आणि अभ्यासाच्या प्राधान्यांवर हनीश बग्गा यांच्याशी बोला.' },
      { title: 'फेब्रुवारीत कोणत्या जबाबदाऱ्या स्वीकाराव्यात?', sub: 'निर्णयापूर्वी वेळ, कोर्स किंवा प्रवास योजनेची चर्चा करा.' },
      { title: 'काम सादर करण्याची योग्य वेळ कोणती?', sub: 'नवीन संधी, अर्ज किंवा सादरीकरणाचा शुभ काळ विचारा.' },
      { title: 'कोणती संधी निवडावी याबद्दल गोंधळ आहे का?', sub: 'महत्त्वाची व्यावसायिक चर्चा किंवा भागीदारी तपासून पहा.' },
      { title: 'नोकरी बदल किंवा नवीन कोर्सचा विचार करत आहात?', sub: 'सल्लामसलतीत दोन्ही पर्यायांची तुलना करा.' },
      { title: 'काम, घर आणि प्रवास यांचा ताळमेळ साधायचा आहे?', sub: 'जूनमधील ग्रह बदलांचा तुमच्या योजनांशी संबंध विचारा.' },
      { title: 'अभ्यास, काम किंवा वाहन खरेदीचा निर्णय घ्यायचा आहे?', sub: 'तुमचा निर्णय आणि वेळ सत्रात तपासून घ्या.' },
      { title: 'कामाचा ताण आणि प्रवासाची गर्दी वाढली आहे का?', sub: 'या महिन्यातील प्राधान्यक्रम ठरवण्यासाठी चर्चा करा.' },
      { title: 'काम आणि परीक्षा तयारीचा समतोल साधायचा आहे?', sub: 'महत्त्वाच्या वेळापत्रकासाठी मार्गदर्शन मिळवा.' },
      { title: 'नातेसंबंध किंवा भागीदारीत संवादाची गरज आहे?', sub: 'परिस्थिती व योग्य वेळेबद्दल हनीश बग्गा यांच्याशी बोला.' },
      { title: 'नवीन कोर्स किंवा प्रकल्प कधी सुरू करावा?', sub: 'नोव्हेंबर उत्तरार्धातील बदलांनुसार योजना पहा.' },
      { title: 'वर्षअखेरीस मोठा निर्णय किंवा लांबचा प्रवास आहे का?', sub: 'योजना अंतिम करण्यापूर्वी पर्याय तपासा.' }
    ],
    monthHighlight: (m, c) => {
      switch (m) {
        case 1:
          return `शनी तुमच्या ${c.satPiscesH} स्थानात आहे. 25 जानेवारीला गुरू ${c.jup2H} स्थानातून ${c.jup1H} स्थानात प्रवेश करतील, ज्यामुळे रोजच्या तयारीला वेग येईल.`;
        case 2:
          return `संपूर्ण महिना गुरू ${c.jup1H} स्थानात कार्यरत राहतील. 24 फेब्रुवारीला बुध ${c.h(10)} स्थानातून ${c.h(9)} स्थानात मागे येतील.`;
        case 3:
          return `9 मार्चला मंगळ ${c.h(3)} स्थानात प्रवेश करतील. 12 मार्चला बुध व 21 मार्चला शुक्र ${c.h(10)} स्थानात पोहोचतील.`;
        case 4:
          return `15 एप्रिलला शुक्र ${c.h(11)} स्थानात प्रवेश करतील. 22 एप्रिलला बुध व 26 एप्रिलला मंगळ ${c.h(12)} स्थानात जातील.`;
        case 5:
          return `6 मे ला बुध ${c.h(1)} स्थानात व 23 मे ला ${c.h(2)} स्थानात प्रवेश करतील. 15 मे ला रवी ${c.h(1)} स्थानात येतील.`;
        case 6:
          return `3 जूनला शनी ${c.satAriesH} स्थानात प्रवेश करतील. 26 जूनला गुरू ${c.jup2H} स्थानात येतील, ज्यामुळे कामाचा पाया मजबूत होईल.`;
        case 7:
          return `गुरू ${c.jup2H} स्थानात राहतील, तर 5 जुलैला मंगळ ${c.h(5)} स्थानात प्रवेश करतील. सराव आणि एकाग्रतेसाठी हा उत्तम काळ आहे.`;
        case 8:
          return `14 ऑगस्टला बुध ${c.h(4)} स्थानात प्रवेश करतील. 24 ऑगस्टला मंगळ ${c.h(5)} स्थानातून ${c.h(6)} स्थानात जातील.`;
        case 9:
          return `9 सप्टेंबरला शुक्र ${c.h(5)} स्थानात प्रवेश करतील. 21 सप्टेंबरला बुध ${c.h(5)} मधून ${c.h(6)} स्थानात जातील.`;
        case 10:
          return `8 ऑक्टोबरला मंगळ ${c.marsScorpioH} स्थानात जातील. 20 ऑक्टोबरला शनी पुन्हा ${c.satPiscesH} स्थानात व 21 ला बुध ${c.h(5)} स्थानात येतील.`;
        case 11:
          return `शनी ${c.satPiscesH} स्थानात स्थिर आहेत. 26 नोव्हेंबरला गुरू ${c.jup3H} स्थानात प्रवेश करतील, ज्यामुळे दीर्घकालीन विकासाला गती मिळेल.`;
        default:
          return `गुरू ${c.jup3H} स्थानात व शनी ${c.satPiscesH} स्थानात राहतील. 27 डिसेंबरला मंगळ ${c.h(9)} स्थानात पोहोचतील.`;
      }
    },
    domainReadingText: (domain, code, c) => {
      if (domain === 'Health') {
        return code === 'M' || code === 'R'
          ? `${c.satH} स्थानातील शनी व ${c.marsH} स्थानातील मंगळामुळे पुरेशी विश्रांती व जेवणाची वेळ नियमित ठेवा.`
          : `${c.monthName} मध्ये झोप, आहार आणि कामाचा समतोल राखा; कामाचा ताण वाढण्यापूर्वी विश्रांती घ्या.`;
      }
      if (domain === 'Relationships') {
        return code === 'R'
          ? `${c.marsH} स्थानातील मंगळ थेट संवाद वाढवतो. घाईघाईत प्रतिक्रिया देण्यापेक्षा शांतपणे अपेक्षा मांडा.`
          : `${c.venH} स्थानातील शुक्र ${c.lagna} लग्नाच्या प्राधान्यांनुसार नातेसंबंधात सुसंवाद आणतो—पारदर्शकता ठेवा.`;
      }
      if (domain === 'Career') {
        return code === 'S'
          ? `${c.merH} आणि ${c.jupH} स्थानांमधील उत्तम पाठबळामुळे काम सादर करण्यास व चांगला प्रतिसाद मिळण्यास मदत होईल.`
          : `${c.satH} स्थानातील शनीच्या प्रभावात कामाचे दस्तऐवज आणि वेळापत्रक अचूक व लिखित स्वरूपात ठेवा.`;
      }
      if (domain === 'Education') {
        return code === 'S'
          ? `${c.jupH} आणि ${c.merH} स्थानांमधील गुरू-बुध नियमित अभ्यास व प्रत्यक्ष कौशल्यांना उत्तम साथ देतात.`
          : `${c.monthName} च्या सुरुवातीला मुख्य विषयांची उजळणी करा आणि स्वयं-तपासणीसाठी वेळ ठेवा.`;
      }
      if (domain === 'Travel') {
        return `${c.marsH} आणि ${c.sunH} स्थानांमधील भ्रमण नियोजनबद्ध प्रवासाला अनुकूल आहे—मार्ग आणि तारखा आधीच निश्चित करा.`;
      }
      return code === 'S'
        ? `${c.jupH} स्थानातील गुरू व्यावहारिक तपासणीला सहाय्य करतात; बुकिंगपूर्वी कागदपत्रे व एकूण खर्च पहा.`
        : `${c.monthName} मध्ये घाई न करता विविध मॉडेल्स, दर व वॉरंटी अटींची तुलना करा.`;
    },
    rahuKetuInline: (rahuH, ketuH) => `संपूर्ण वर्ष राहू: मकर (${rahuH} स्थान) व केतू: कर्क (${ketuH} स्थान).`,
    whatThisMeansForYou: (m, lagna, fav) =>
      `${m} मध्ये तुमच्या ${lagna} लग्नासाठी नियमित दिनचर्या राखा आणि महत्त्वाच्या बैठका शुभ चंद्रबळ तारखांना (${fav}) ठेवा.`,
    page30Subtitle: (lagna) =>
      `मंद ग्रहांचे राशी परिवर्तन आणि तुमच्या ${lagna} कुंडलीत सक्रिय होणारी स्थाने.`,
    majorShiftFocuses: [
      'कौशल्य, दैनंदिन प्रयत्न व व्यावहारिक सुधारणा',
      'दीर्घकालीन नियोजन व शिस्तबद्ध गती',
      'घर, पायाभूत स्थैर्य व मनःशांती',
      'एकत्रीकरण, संपर्क-जाळे व निश्चित लाभ',
      'अभ्यास, सृजनशीलता व स्पष्ट धोरण'
    ],
    meanRahuKetuParagraph: (rahuH, ketuH) =>
      `संपूर्ण 2027 मध्ये राहू मकर राशीत (तुमच्या ${rahuH} स्थानात) व केतू कर्क राशीत (तुमच्या ${ketuH} स्थानात) राहतील. हा अक्ष 5 डिसेंबर 2026 रोजी 19:28 IST ला सुरू झाला असून 23 जून 2028 रोजी 22:25 IST पर्यंत राहील.`,
    howToReadTablesParagraph: (lagna) =>
      `प्रवेश व निर्गमन म्हणजे ग्रहाचा त्या राशीतील सध्याचा मुक्काम. मागील राशीत परत येणे नवीन मुक्काम म्हणून दाखवले आहे. D1 स्थान तुमच्या ${lagna} लग्नापासून मोजले आहे.`,
    chandraGocharFootnote: (nak, moon) =>
      `प्रत्येक प्रवेश मागील राशी मुक्कामाचा शेवट दर्शवतो. चंद्रबळ या राशी बदलांवर तर ताराबळ चंद्राच्या नक्षत्र बदलांवर (तुमच्या ${nak} नक्षत्र व ${moon} चंद्रापासून मोजून) आधारित असते.`,
    closingWhatsappNote: (ref) =>
      `WhatsApp बटणावरून तयार संदेश उघडेल. 15% सूट मिळवण्यासाठी बुकिंग करताना तुमचा रिपोर्ट संदर्भ क्रमांक (Ref: ${ref}) अवश्य नमूद करा.`
  }
};
