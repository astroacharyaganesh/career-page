import type { LifeDomainKey, RatingCode } from '../varshphalEngine';

export type ReportLanguageCode =
  | 'en'
  | 'hi'
  | 'mr'
  | 'gu'
  | 'pa'
  | 'ta'
  | 'bn'
  | 'te'
  | 'kn'
  | 'ml';

export interface LanguageOption {
  code: ReportLanguageCode;
  nameEnglish: string;
  nativeLabel: string;
  dropdownLabel: string;
  fileTag: string;
  fontConfig: {
    serifFamily: string;
    serifUrl: string;
    sansFamily: string;
    sansUrl: string;
    sansBoldUrl: string;
  } | null;
}

export const REPORT_LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    code: 'en',
    nameEnglish: 'English',
    nativeLabel: 'English',
    dropdownLabel: 'English',
    fileTag: 'EN',
    fontConfig: null
  },
  {
    code: 'hi',
    nameEnglish: 'Hindi',
    nativeLabel: 'हिन्दी',
    dropdownLabel: 'हिन्दी (Hindi)',
    fileTag: 'Hindi',
    fontConfig: {
      serifFamily: 'NotoSerifDevanagari',
      serifUrl: '/fonts/NotoSerifDevanagari-Regular.ttf',
      sansFamily: 'NotoSansDevanagari',
      sansUrl: '/fonts/NotoSansDevanagari-Regular.ttf',
      sansBoldUrl: '/fonts/NotoSansDevanagari-Bold.ttf'
    }
  },
  {
    code: 'mr',
    nameEnglish: 'Marathi',
    nativeLabel: 'मराठी',
    dropdownLabel: 'मराठी (Marathi)',
    fileTag: 'Marathi',
    fontConfig: {
      serifFamily: 'NotoSerifDevanagari',
      serifUrl: '/fonts/NotoSerifDevanagari-Regular.ttf',
      sansFamily: 'NotoSansDevanagari',
      sansUrl: '/fonts/NotoSansDevanagari-Regular.ttf',
      sansBoldUrl: '/fonts/NotoSansDevanagari-Bold.ttf'
    }
  },
  {
    code: 'gu',
    nameEnglish: 'Gujarati',
    nativeLabel: 'ગુજરાતી',
    dropdownLabel: 'ગુજરાતી (Gujarati)',
    fileTag: 'Gujarati',
    fontConfig: {
      serifFamily: 'NotoSerifGujarati',
      serifUrl: '/fonts/NotoSerifGujarati-Regular.ttf',
      sansFamily: 'NotoSansGujarati',
      sansUrl: '/fonts/NotoSansGujarati-Regular.ttf',
      sansBoldUrl: '/fonts/NotoSansGujarati-Bold.ttf'
    }
  },
  {
    code: 'pa',
    nameEnglish: 'Punjabi',
    nativeLabel: 'ਪੰਜਾਬੀ',
    dropdownLabel: 'ਪੰਜਾਬੀ (Punjabi)',
    fileTag: 'Punjabi',
    fontConfig: {
      serifFamily: 'NotoSerifGurmukhi',
      serifUrl: '/fonts/NotoSerifGurmukhi-Regular.ttf',
      sansFamily: 'NotoSansGurmukhi',
      sansUrl: '/fonts/NotoSansGurmukhi-Regular.ttf',
      sansBoldUrl: '/fonts/NotoSansGurmukhi-Bold.ttf'
    }
  },
  {
    code: 'ta',
    nameEnglish: 'Tamil',
    nativeLabel: 'தமிழ்',
    dropdownLabel: 'தமிழ் (Tamil)',
    fileTag: 'Tamil',
    fontConfig: {
      serifFamily: 'NotoSerifTamil',
      serifUrl: '/fonts/NotoSerifTamil-Regular.ttf',
      sansFamily: 'NotoSansTamil',
      sansUrl: '/fonts/NotoSansTamil-Regular.ttf',
      sansBoldUrl: '/fonts/NotoSansTamil-Bold.ttf'
    }
  },
  {
    code: 'bn',
    nameEnglish: 'Bengali',
    nativeLabel: 'বাংলা',
    dropdownLabel: 'বাংলা (Bengali)',
    fileTag: 'Bengali',
    fontConfig: {
      serifFamily: 'NotoSerifBengali',
      serifUrl: '/fonts/NotoSerifBengali-Regular.ttf',
      sansFamily: 'NotoSansBengali',
      sansUrl: '/fonts/NotoSansBengali-Regular.ttf',
      sansBoldUrl: '/fonts/NotoSansBengali-Bold.ttf'
    }
  },
  {
    code: 'te',
    nameEnglish: 'Telugu',
    nativeLabel: 'తెలుగు',
    dropdownLabel: 'తెలుగు (Telugu)',
    fileTag: 'Telugu',
    fontConfig: {
      serifFamily: 'NotoSerifTelugu',
      serifUrl: '/fonts/NotoSerifTelugu-Regular.ttf',
      sansFamily: 'NotoSansTelugu',
      sansUrl: '/fonts/NotoSansTelugu-Regular.ttf',
      sansBoldUrl: '/fonts/NotoSansTelugu-Bold.ttf'
    }
  },
  {
    code: 'kn',
    nameEnglish: 'Kannada',
    nativeLabel: 'ಕನ್ನಡ',
    dropdownLabel: 'ಕನ್ನಡ (Kannada)',
    fileTag: 'Kannada',
    fontConfig: {
      serifFamily: 'NotoSerifKannada',
      serifUrl: '/fonts/NotoSerifKannada-Regular.ttf',
      sansFamily: 'NotoSansKannada',
      sansUrl: '/fonts/NotoSansKannada-Regular.ttf',
      sansBoldUrl: '/fonts/NotoSansKannada-Bold.ttf'
    }
  },
  {
    code: 'ml',
    nameEnglish: 'Malayalam',
    nativeLabel: 'മലയാളം',
    dropdownLabel: 'മലയാളം (Malayalam)',
    fileTag: 'Malayalam',
    fontConfig: {
      serifFamily: 'NotoSerifMalayalam',
      serifUrl: '/fonts/NotoSerifMalayalam-Regular.ttf',
      sansFamily: 'NotoSansMalayalam',
      sansUrl: '/fonts/NotoSansMalayalam-Regular.ttf',
      sansBoldUrl: '/fonts/NotoSansMalayalam-Bold.ttf'
    }
  }
];

export type PlanetKey =
  | 'Lagna'
  | 'Sun'
  | 'Moon'
  | 'Mars'
  | 'Mercury'
  | 'Jupiter'
  | 'Venus'
  | 'Saturn'
  | 'Rahu'
  | 'Ketu';

export type PlanetAbbr = 'As' | 'Su' | 'Mo' | 'Ma' | 'Me' | 'Ju' | 'Ve' | 'Sa' | 'Ra' | 'Ke';

export interface VarshphalLocalePack {
  code: ReportLanguageCode;
  rashis: string[]; // 12 rashis
  nakshatras: string[]; // 27 nakshatras
  months: string[]; // 12 full months
  shortMonths: string[]; // 12 short headers for matrix
  planets: Record<PlanetKey, string>;
  planetAbbrs: Record<PlanetAbbr, string>;
  domains: Record<LifeDomainKey, string>;
  ratings: Record<RatingCode, string>;
  ordinal: (house: number) => string;
  ui: {
    personalReportTag: string;
    coverEyebrow: string;
    coverTitle: string;
    coverSubtitle: string;
    coverDesc: string;
    preparedFor: string;
    reportPeriod: string;
    janmaLagna: string;
    janmaRashi: string;
    birthNakshatra: string;
    padaLabel: string;
    moonWord: string;
    jumpTo: string;
    jumpBirthCharts: string;
    jumpYearPlanner: string;
    jumpMonthlyDateList: string;
    jumpConsultationOffer: string;
    coverFooterNote: string;
    headerBrand: string;
    headerSectionPrefix: string;
    privateReportFooter: string;
    page2Eyebrow: string;
    page2Title: string;
    birthTimePlace: string;
    lagnaChart: string;
    navamshaChart: string;
    chartLegend: string;
    placementsAtBirth: string;
    colPoint: string;
    colD1Rashi: string;
    colD1Degree: string;
    colD1House: string;
    colD9Rashi: string;
    degreeFootnote: string;
    page3Eyebrow: string;
    page3Title: string;
    mainThemes2027: string;
    offerBadge: string;
    offerPage3Text: string;
    offerPage3Btn: string;
    page4Eyebrow: string;
    page4Title: string;
    page4Subtitle: string;
    colLifeArea: string;
    ratingLegend: string;
    offerPage4Text: string;
    offerPage4Btn: string;
    page5Eyebrow: string;
    page5Title: string;
    colMonth: string;
    colFavourableDates: string;
    colCautionDates: string;
    page5Footnote: string;
    offerPage5Text: string;
    offerPage5Btn: string;
    noneThisMonth: string;
    noneWord: string;
    lateMonthWord: string;
    monthlyEyebrow: string;
    personalGuidanceTag: string;
    discussMonthPrefix: string;
    seeMonthDatesTemplate: (month: string) => string;
    datesEyebrow: string;
    datesTitleTemplate: (month: string) => string;
    datesSubtitle: string;
    favourableDatesHeading: string;
    favourableDatesDesc: string;
    cautionDatesHeading: string;
    ashtamaChandraLabel: string;
    dualCautionLabel: string;
    cautionDatesDesc: string;
    siderealTransitsHeading: string;
    colPlanet: string;
    colRashi: string;
    colHouse: string;
    colEntered: string;
    colExits: string;
    colNextRashi: string;
    muhurtaNote: string;
    whatThisMeansHeading: string;
    page30Eyebrow: string;
    page30Title: string;
    colRashiEntered: string;
    colDateIst: string;
    colFocus: string;
    meanRahuKetuHeading: string;
    howToReadHeading: string;
    offerPage30Text: string;
    offerPage30Btn: string;
    chandraEyebrow: string;
    chandraTitle: string;
    chandraSubtitle: string;
    startsInTemplate: (rashi: string) => string;
    colEntersIst: string;
    closingTopRight: string;
    closingEyebrow: string;
    closingHeadline1: string;
    closingHeadline2: string;
    closingSubtitle: string;
    closingOfferBadge: string;
    closingOfferSub: string;
    closingRows: [string, string][];
    closingWhatsappBtn: string;
    closingOptionsBtn: string;
    closingFooterBrand: string;
  };
  templates: {
    page2BirthTimeSensitivity: (
      direction: 'back' | 'forward' | 'clean',
      rashiA: string,
      rashiB: string,
      minutes: number,
      minsPastCusp: number
    ) => string;
    page3Subtitle: (lagna: string, moon: string) => string;
    yearGlanceThemes: (
      lagna: string,
      moon: string,
      nakshatra: string,
      pada: number,
      h1: string,
      h2: string,
      h3: string
    ) => string;
    yearGlanceCards: (ctx: {
      lagna: string;
      moon: string;
      moonH: string;
      mercuryH: string;
      satAriesH: string;
      marsScorpioH: string;
      jup1H: string;
      jup2H: string;
      jup3H: string;
      rahuH: string;
      octName: string;
    }) => Record<LifeDomainKey, string>;
    timingMapSummaries: (ctx: {
      h10: string;
      h11: string;
      moon: string;
      jup1H: string;
      jup3H: string;
    }) => Array<{ title: string; text: string }>;
    page5Subtitle: (fullName: string) => string;
    page5Intro: (moon: string, nakshatra: string) => string;
    monthSubtitles: string[];
    monthCtaQuestions: Array<{ title: string; sub: string }>;
    monthHighlight: (
      monthIndex: number,
      ctx: {
        satPiscesH: string;
        satAriesH: string;
        jup1H: string;
        jup2H: string;
        jup3H: string;
        marsScorpioH: string;
        h: (rashiIdx: number) => string;
      }
    ) => string;
    domainReadingText: (
      domain: LifeDomainKey,
      code: RatingCode,
      ctx: {
        monthName: string;
        lagna: string;
        jupH: string;
        satH: string;
        marsH: string;
        venH: string;
        merH: string;
        sunH: string;
      }
    ) => string;
    rahuKetuInline: (rahuH: string, ketuH: string) => string;
    whatThisMeansForYou: (monthName: string, lagna: string, favDates: string) => string;
    page30Subtitle: (lagna: string) => string;
    majorShiftFocuses: [string, string, string, string, string];
    meanRahuKetuParagraph: (rahuH: string, ketuH: string) => string;
    howToReadTablesParagraph: (lagna: string) => string;
    chandraGocharFootnote: (nakshatra: string, moonRashi: string) => string;
    closingWhatsappNote: (refCode: string) => string;
  };
}
