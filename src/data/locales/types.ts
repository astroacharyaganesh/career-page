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

export type PlanetAbbr = 'As' | 'Su' | 'Mo' | 'Ma' | 'Me' | 'Ju' | 'Ve' | 'Sa' | 'Ra' | 'Ke';

export type LifeDomainKey =
  | 'Health'
  | 'Relationships'
  | 'Career'
  | 'Education'
  | 'Travel'
  | 'Vehicle Purchase';

export type RatingCode = 'S' | 'P' | 'M' | 'R';

export interface LanguageFontSpec {
  serifUrl: string;
  sansRegularUrl: string;
  sansBoldUrl: string;
  serifName: string;
  sansName: string;
}

export interface ReportLanguageOption {
  code: ReportLanguageCode;
  nativeLabel: string;
  dropdownLabel: string;
  fileTag: string;
}

export interface VarshphalLocalePack {
  code: ReportLanguageCode;
  planetAbbrs: Record<PlanetAbbr, string>;
  planetNames: Record<PlanetAbbr, string>;
  rashis: string[];
  nakshatras: string[];
  months: string[];
  shortMonths: string[];
  domains: Record<LifeDomainKey, string>;
  ratingLabels: Record<RatingCode, string>;
  majorShiftFocus: Record<string, string>;
  ordinal: (n: number) => string;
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
    jumpTo: string;
    jumpBirthCharts: string;
    jumpYearPlanner: string;
    jumpMonthlyDateList: string;
    jumpConsultationOffer: string;
    coverFooterNote: string;
    headerSectionPrefix: string;
    headerBrand: string;
    privateReportFooter: string;
    page2Eyebrow: string;
    page2Title: string;
    birthTimePlace: string;
    moonWord: string;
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
    noneWord: string;
    page5Footnote: string;
    offerPage5Text: string;
    offerPage5Btn: string;
    monthlyEyebrow: string;
    personalGuidanceTag: string;
    discussMonthPrefix: string;
    seeMonthDatesTemplate: (monthName: string) => string;
    datesEyebrow: string;
    datesTitleTemplate: (monthName: string) => string;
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
    startsInTemplate: (rashiName: string) => string;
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
    page3Subtitle: (lagnaRashi: string, moonRashi: string) => string;
    page5Subtitle: (fullName: string) => string;
    page5Intro: (moonRashi: string, nakshatraName: string) => string;
    rahuKetuInline: (rahuOrd: string, ketuOrd: string) => string;
    page30Subtitle: (lagnaRashi: string) => string;
    meanRahuKetuParagraph: (rahuOrd: string, ketuOrd: string) => string;
    howToReadTablesParagraph: (lagnaRashi: string) => string;
    chandraGocharFootnote: (nakshatraName: string, moonRashi: string) => string;
    closingWhatsappNote: (refCode: string) => string;
    d9BoundaryNote: (lagnaRashi: string, moonRashi: string) => string;
    yearGlanceSummary: (lagnaRashi: string, moonRashi: string, nakshatraName: string) => string;
    yearGlanceCards: (lagnaRashi: string, moonRashi: string) => Array<{ key: string; title: string; text: string }>;
    timingMapSummaries: (lagnaRashi: string) => Array<{ title: string; text: string }>;
    monthHighlight: (monthName: string, lagnaRashi: string, moonRashi: string) => string;
    monthWhatThisMeans: (monthName: string, lagnaRashi: string, juHouse: string, saHouse: string) => string;
    domainReadingText: (
      domain: LifeDomainKey,
      code: RatingCode,
      monthName: string,
      lagnaRashi: string,
      moonRashi: string
    ) => string;
    monthCtaTitle: (monthName: string) => string;
    monthCtaSub: string;
  };
}
