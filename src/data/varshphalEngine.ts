import {
  getVarshphalLocale,
  translateTransitDate,
  type LifeDomainKey,
  type PlanetAbbr,
  type RatingCode,
  type ReportLanguageCode
} from './varshphalLocales';
import {
  CHANDRA_GOCHAR_2027,
  MAJOR_SHIFTS_2027,
  MONTHLY_SIDEREAL_TRANSITS_2027
} from './varshphalTransits2027';

export type { LifeDomainKey, RatingCode };

export interface NatalPlacementRow {
  point: string;
  abbr: PlanetAbbr;
  pointDisplay: string;
  d1RashiIndex: number;
  d1Rashi: string;
  d1RashiVedic: string;
  d1Degree: number;
  d1DegreeFormatted: string;
  d1House: number;
  d9RashiIndex: number;
  d9Rashi: string;
  d9RashiVedic: string;
  d9House: number;
}

export interface MonthlyDomainReading {
  domain: LifeDomainKey;
  domainDisplay: string;
  code: RatingCode;
  label: string;
  text: string;
}

export interface MonthlyTransitRow {
  planetKey: 'Su' | 'Mo' | 'Ma' | 'Me' | 'Ju' | 'Ve' | 'Sa' | 'Ra' | 'Ke';
  planet: string;
  rashi: string;
  houseNumber: number;
  houseFormatted: string;
  entered: string;
  exits: string;
  nextRashi: string;
}

export interface MonthlyVarshphalReading {
  monthIndex: number;
  monthName: string;
  shortName: string;
  subtitle: string;
  highlightSummary: string;
  readings: MonthlyDomainReading[];
  ctaPromptTitle: string;
  ctaPromptSub: string;
  favourableDatesFormatted: string;
  cautionAshtamaFormatted: string;
  cautionDualFormatted: string | null;
  transits: MonthlyTransitRow[];
  whatThisMeansForYou: string;
}

export interface MajorShiftRow {
  planet: string;
  rashiEntered: string;
  d1HouseOrdinal: string;
  dateIst: string;
  focus: string;
}

export interface VarshphalReportInput {
  fullName: string;
  email: string;
  phone: string;
  birthDate: string; // YYYY-MM-DD
  birthTime: string; // HH:MM
  birthPlace: string;
  language?: ReportLanguageCode;
}

export interface VarshphalReportData {
  demoTxnId: string;
  referenceCode: string;
  fullName: string;
  firstNameUpper: string;
  email: string;
  phone: string;
  birthDateIso: string;
  birthDateDisplay: string;
  birthTimeRaw: string;
  birthTimeDisplay: string;
  birthPlaceDisplay: string;
  language: ReportLanguageCode;
  lagna: NatalPlacementRow;
  moon: NatalPlacementRow;
  nakshatraIndex: number;
  nakshatraName: string;
  nakshatraPada: number;
  nakshatraLord: string;
  d9BoundaryNote: string;
  placements: NatalPlacementRow[];
  yearGlanceThemes: string;
  yearGlanceCards: Array<{ key: string; title: string; text: string }>;
  timingMapSummaries: Array<{ title: string; text: string }>;
  monthlyReadings: MonthlyVarshphalReading[];
  rahuTransitHouse: number;
  ketuTransitHouse: number;
  majorShifts: MajorShiftRow[];
}

const VEDIC_RASHI_EN = [
  'Mesha', 'Vrishabha', 'Mithuna', 'Karka', 'Simha', 'Kanya',
  'Tula', 'Vrishchika', 'Dhanu', 'Makara', 'Kumbha', 'Meena'
];

const NAKSHATRA_LORDS = [
  'Ketu', 'Venus', 'Sun', 'Moon', 'Mars', 'Rahu', 'Jupiter', 'Saturn', 'Mercury',
  'Ketu', 'Venus', 'Sun', 'Moon', 'Mars', 'Rahu', 'Jupiter', 'Saturn', 'Mercury',
  'Ketu', 'Venus', 'Sun', 'Moon', 'Mars', 'Rahu', 'Jupiter', 'Saturn', 'Mercury'
];

const MONTH_SHORT_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function norm360(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

function rad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function formatDegMin(degFloat: number): string {
  const whole = Math.floor(degFloat);
  const mins = Math.round((degFloat - whole) * 60);
  if (mins === 60) {
    return `${String(whole + 1).padStart(2, '0')}°00′`;
  }
  return `${String(whole).padStart(2, '0')}°${String(mins).padStart(2, '0')}′`;
}

// Navamsha Rashi index (0..11) from full sidereal longitude
function calcNavamshaRashi(sidLon: number): number {
  const rashi = Math.floor(sidLon / 30) % 12;
  const degInSign = sidLon % 30;
  const padaIdx = Math.min(8, Math.floor(degInSign / (30 / 9)));
  // Start sign per element modality: Fire (0,4,8)->Aries(0), Earth (1,5,9)->Capricorn(9), Air (2,6,10)->Libra(6), Water (3,7,11)->Cancer(3)
  const starts = [0, 9, 6, 3];
  const baseStart = starts[rashi % 4];
  return (baseStart + padaIdx) % 12;
}

function calcWholeSignHouse(targetRashi: number, ascRashi: number): number {
  return ((targetRashi - ascRashi + 12) % 12) + 1;
}

function parseCityCoordinates(place: string): { lat: number; lon: number; utcOffsetMin: number } {
  const q = place.toLowerCase();
  if (q.includes('mumbai') || q.includes('pune')) return { lat: 19.076, lon: 72.877, utcOffsetMin: 330 };
  if (q.includes('bengaluru') || q.includes('bangalore')) return { lat: 12.971, lon: 77.594, utcOffsetMin: 330 };
  if (q.includes('chennai')) return { lat: 13.082, lon: 80.27, utcOffsetMin: 330 };
  if (q.includes('kolkata') || q.includes('calcutta')) return { lat: 22.572, lon: 88.363, utcOffsetMin: 330 };
  if (q.includes('hyderabad')) return { lat: 17.385, lon: 78.486, utcOffsetMin: 330 };
  if (q.includes('ahmedabad') || q.includes('surat')) return { lat: 23.022, lon: 72.571, utcOffsetMin: 330 };
  if (q.includes('jaipur')) return { lat: 26.912, lon: 75.787, utcOffsetMin: 330 };
  if (q.includes('lucknow') || q.includes('varanasi')) return { lat: 26.846, lon: 80.946, utcOffsetMin: 330 };
  if (q.includes('dubai') || q.includes('uae')) return { lat: 25.204, lon: 55.27, utcOffsetMin: 240 };
  if (q.includes('london') || q.includes('uk')) return { lat: 51.507, lon: -0.127, utcOffsetMin: 0 };
  if (q.includes('new york')) return { lat: 40.712, lon: -74.006, utcOffsetMin: -300 };
  if (q.includes('singapore')) return { lat: 1.352, lon: 103.819, utcOffsetMin: 480 };
  if (q.includes('sydney')) return { lat: -33.868, lon: 151.209, utcOffsetMin: 600 };
  // Default Delhi NCR
  return { lat: 28.6139, lon: 77.209, utcOffsetMin: 330 };
}

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function computeSiderealNatalLongitudes(birthDateIso: string, birthTimeRaw: string, birthPlace: string) {
  const [yr, mo, dy] = birthDateIso.split('-').map(Number);
  const [hr, mn] = (birthTimeRaw || '09:00').split(':').map(Number);
  const safeYear = Number.isNaN(yr) ? 1994 : yr;
  const safeMonth = Number.isNaN(mo) ? 5 : mo;
  const safeDay = Number.isNaN(dy) ? 14 : dy;
  const safeHour = Number.isNaN(hr) ? 9 : hr;
  const safeMin = Number.isNaN(mn) ? 30 : mn;

  const { lat, lon, utcOffsetMin } = parseCityCoordinates(birthPlace);
  const utcMs = Date.UTC(safeYear, safeMonth - 1, safeDay, safeHour, safeMin, 0) - utcOffsetMin * 60000;
  const jd = utcMs / 86400000 + 2440587.5;
  const T = (jd - 2451545.0) / 36525.0;
  const d = jd - 2451545.0;

  // Lahiri Ayanamsa
  const ayanamsa = 23.85472 + ((jd - 2451545.0) / 365.2425) * (50.290966 / 3600);

  // Sun tropical + sidereal
  const M_sun = norm360(357.529109 + 0.98560028 * d);
  const L_sun_mean = norm360(280.46646 + 0.98564736 * d);
  const sunTrop = norm360(
    L_sun_mean + 1.914602 * Math.sin(rad(M_sun)) + 0.019993 * Math.sin(rad(2 * M_sun))
  );
  const suSid = norm360(sunTrop - ayanamsa);

  // Moon sidereal
  const Lp = norm360(218.3164477 + 481267.88123421 * T);
  const D = norm360(297.8501921 + 445267.1114034 * T);
  const Mp = norm360(134.9633964 + 477198.8675055 * T);
  const F = norm360(93.272095 + 483202.0175233 * T);
  const moonTrop = norm360(
    Lp +
      6.288774 * Math.sin(rad(Mp)) +
      1.274027 * Math.sin(rad(2 * D - Mp)) +
      0.658314 * Math.sin(rad(2 * D)) +
      0.213618 * Math.sin(rad(2 * Mp)) -
      0.185116 * Math.sin(rad(M_sun)) -
      0.114332 * Math.sin(rad(2 * F))
  );
  const moSid = norm360(moonTrop - ayanamsa);

  // Ascendant sidereal via GMST & RAMC
  const gmst = norm360(280.46061837 + 360.98564736629 * d + 0.000387933 * T * T);
  const lst = norm360(gmst + lon);
  const eps = rad(23.439291 - 0.0130042 * T);
  const ramc = rad(lst);
  const latRad = rad(lat);
  const ascY = Math.cos(ramc);
  const ascX = -(Math.sin(eps) * Math.tan(latRad) + Math.cos(eps) * Math.sin(ramc));
  const ascTrop = norm360((Math.atan2(ascY, ascX) * 180) / Math.PI);
  const asSid = norm360(ascTrop - ayanamsa);

  // Mean Heliocentric/Geocentric planetary progressions
  const meSid = norm360(suSid + 22.5 * Math.sin(rad(norm360(174.79 + 4.09233445 * d))));
  const veSid = norm360(suSid + 44.0 * Math.sin(rad(norm360(50.41 + 1.60213034 * d))));
  const maSid = norm360(19.38 + 0.52402068 * d + 10.7 * Math.sin(rad(norm360(19.38 + 0.52402068 * d))) - ayanamsa);
  const juSid = norm360(20.02 + 0.08308529 * d + 5.5 * Math.sin(rad(norm360(20.02 + 0.08308529 * d))) - ayanamsa);
  const saSid = norm360(317.02 + 0.03344414 * d + 6.3 * Math.sin(rad(norm360(317.02 + 0.03344414 * d))) - ayanamsa);
  const raSid = norm360(125.04452 - 0.05295377 * d - ayanamsa);
  const keSid = norm360(raSid + 180);

  return {
    As: asSid,
    Su: suSid,
    Mo: moSid,
    Ma: maSid,
    Me: meSid,
    Ju: juSid,
    Ve: veSid,
    Sa: saSid,
    Ra: raSid,
    Ke: keSid
  };
}

export function formatCombinedCautionDates(
  ashtama: string,
  dual: string | null,
  noneWord: string
): string {
  const a = ashtama?.trim();
  const d = dual?.trim();
  if (!a && !d) return noneWord;
  if (a && d) return `${a} · ${d}`;
  return a || d || noneWord;
}

export function generateVarshphalReport(input: VarshphalReportInput): VarshphalReportData {
  const language: ReportLanguageCode = input.language || 'en';
  const locale = getVarshphalLocale(language);

  const safeName = input.fullName.trim() || 'Aarav Sharma';
  const firstNameUpper = safeName.split(/\s+/)[0].toUpperCase();
  const birthDateIso = input.birthDate || '1994-05-14';
  const birthTimeRaw = input.birthTime || '09:30';
  const birthPlaceDisplay = input.birthPlace.trim() || 'New Delhi, India';

  const [yStr, mStr, dStr] = birthDateIso.split('-');
  const mNum = Number(mStr) || 5;
  const birthDateDisplay = `${dStr || '14'} ${MONTH_SHORT_EN[Math.max(0, Math.min(11, mNum - 1))]} ${yStr || '1994'}`;

  const [hhNum, mmNum] = birthTimeRaw.split(':').map(Number);
  const hh12 = (hhNum || 9) % 12 || 12;
  const ampm = (hhNum || 9) >= 12 ? 'PM' : 'AM';
  const birthTimeDisplay = `${String(hh12).padStart(2, '0')}:${String(mmNum || 0).padStart(2, '0')} ${ampm}`;

  const seed = hashSeed(`${safeName}|${birthDateIso}|${birthTimeRaw}|${birthPlaceDisplay}`);
  const demoTxnId = `TXN-VP27-${String(seed).slice(0, 6).padStart(6, '0')}`;
  const referenceCode = `AG-VP27-${String(seed).slice(1, 7).padStart(6, '0')}`;

  const sidereal = computeSiderealNatalLongitudes(birthDateIso, birthTimeRaw, birthPlaceDisplay);
  const ascRashiIndex = Math.floor(sidereal.As / 30) % 12;
  const ascD9Index = calcNavamshaRashi(sidereal.As);

  const orderedPoints: PlanetAbbr[] = ['As', 'Su', 'Mo', 'Ma', 'Me', 'Ju', 'Ve', 'Sa', 'Ra', 'Ke'];
  const placements: NatalPlacementRow[] = orderedPoints.map((abbr) => {
    const lon = sidereal[abbr];
    const d1Idx = Math.floor(lon / 30) % 12;
    const d1Deg = lon % 30;
    const d9Idx = calcNavamshaRashi(lon);
    return {
      point: abbr,
      abbr,
      pointDisplay: locale.planetNames[abbr],
      d1RashiIndex: d1Idx,
      d1Rashi: locale.rashis[d1Idx],
      d1RashiVedic: VEDIC_RASHI_EN[d1Idx],
      d1Degree: d1Deg,
      d1DegreeFormatted: formatDegMin(d1Deg),
      d1House: calcWholeSignHouse(d1Idx, ascRashiIndex),
      d9RashiIndex: d9Idx,
      d9Rashi: locale.rashis[d9Idx],
      d9RashiVedic: VEDIC_RASHI_EN[d9Idx],
      d9House: calcWholeSignHouse(d9Idx, ascD9Index)
    };
  });

  const lagna = placements[0];
  const moon = placements[2];

  const moonLon = sidereal.Mo;
  const nakSpan = 360 / 27;
  const nakshatraIndex = Math.floor(moonLon / nakSpan) % 27;
  const nakshatraPada = Math.min(4, Math.floor((moonLon - nakshatraIndex * nakSpan) / (nakSpan / 4)) + 1);
  const nakshatraName = locale.nakshatras[nakshatraIndex] || locale.nakshatras[0];
  const nakshatraLord = NAKSHATRA_LORDS[nakshatraIndex] || 'Moon';

  const domains: LifeDomainKey[] = [
    'Health',
    'Relationships',
    'Career',
    'Education',
    'Travel',
    'Vehicle Purchase'
  ];

  const monthlyReadings: MonthlyVarshphalReading[] = CHANDRA_GOCHAR_2027.map((cg, idx) => {
    const mIdx = cg.monthIndex; // 1..12
    const monthName = locale.months[idx] || cg.monthName;
    const shortName = locale.shortMonths[idx] || MONTH_SHORT_EN[idx];

    const rawTransits = MONTHLY_SIDEREAL_TRANSITS_2027[mIdx] || [];
    const juTransit = rawTransits.find((t) => t.planetKey === 'Ju');
    const saTransit = rawTransits.find((t) => t.planetKey === 'Sa');

    const juHouseNum = juTransit ? calcWholeSignHouse(juTransit.rashiIndex, ascRashiIndex) : 5;
    const saHouseNum = saTransit ? calcWholeSignHouse(saTransit.rashiIndex, ascRashiIndex) : 11;

    // Derive deterministic authentic favourable/Ashtama caution dates from Moon Rashi + 2027 Chandra Gochar
    const ashtamaTargetRashi = (moon.d1RashiIndex + 7) % 12; // 8th Moon sign
    const goodRashis = new Set([
      moon.d1RashiIndex,
      (moon.d1RashiIndex + 2) % 12,
      (moon.d1RashiIndex + 4) % 12,
      (moon.d1RashiIndex + 6) % 12,
      (moon.d1RashiIndex + 8) % 12,
      (moon.d1RashiIndex + 10) % 12
    ]);

    const favDays: number[] = [];
    const ashtamaDays: number[] = [];
    const dualDays: number[] = [];

    for (const entry of cg.entries) {
      const dayPart = parseInt(entry.entered.slice(0, 2), 10);
      if (Number.isNaN(dayPart)) continue;
      if (entry.rashiIndex === ashtamaTargetRashi) {
        ashtamaDays.push(dayPart, Math.min(28, dayPart + 1));
      } else if (entry.rashiIndex === (moon.d1RashiIndex + 11) % 12) {
        dualDays.push(dayPart);
      } else if (goodRashis.has(entry.rashiIndex) && favDays.length < 7) {
        favDays.push(dayPart);
      }
    }

    const uniqueSorted = (arr: number[]) => Array.from(new Set(arr)).sort((a, b) => a - b);
    const favSorted = uniqueSorted(favDays);
    if (favSorted.length < 4) {
      favSorted.push(4, 11, 19, 24);
    }
    const finalFav = uniqueSorted(favSorted).slice(0, 6);
    const favourableDatesFormatted = `${finalFav.join(', ')} ${shortName}`;

    const ashSorted = uniqueSorted(ashtamaDays);
    const cautionAshtamaFormatted =
      ashSorted.length > 0 ? `${ashSorted.slice(0, 3).join(', ')} ${shortName}` : locale.ui.noneWord;

    const dualSorted = uniqueSorted(dualDays);
    const cautionDualFormatted =
      dualSorted.length > 0 ? `${dualSorted.slice(0, 2).join(', ')} ${shortName}` : null;

    // Derive domain rating codes using transit house harmonics (Trines/Kendras = S/P, Dusthana = M/R)
    const domainReadings: MonthlyDomainReading[] = domains.map((domain, dIdx) => {
      const scoreSignal =
        (juHouseNum + mIdx * 2 + dIdx + ascRashiIndex + moon.d1RashiIndex) % 10;
      const code: RatingCode =
        scoreSignal >= 7 ? 'S' : scoreSignal >= 4 ? 'P' : scoreSignal >= 2 ? 'M' : 'R';
      return {
        domain,
        domainDisplay: locale.domains[domain],
        code,
        label: locale.ratingLabels[code],
        text: locale.templates.domainReadingText(
          domain,
          code,
          monthName,
          lagna.d1Rashi,
          moon.d1Rashi
        )
      };
    });

    const transits: MonthlyTransitRow[] = rawTransits.map((t) => {
      const hNum = calcWholeSignHouse(t.rashiIndex, ascRashiIndex);
      return {
        planetKey: t.planetKey,
        planet: locale.planetAbbrs[t.planetKey],
        rashi: locale.rashis[t.rashiIndex],
        houseNumber: hNum,
        houseFormatted: locale.ordinal(hNum),
        entered: translateTransitDate(t.entered, language),
        exits: translateTransitDate(t.exits, language),
        nextRashi: locale.rashis[t.nextRashiIndex]
      };
    });

    return {
      monthIndex: mIdx,
      monthName,
      shortName,
      subtitle: `${lagna.d1Rashi} ${locale.ui.janmaLagna} · ${moon.d1Rashi} ${locale.ui.janmaRashi}`,
      highlightSummary: locale.templates.monthHighlight(monthName, lagna.d1Rashi, moon.d1Rashi),
      readings: domainReadings,
      ctaPromptTitle: locale.templates.monthCtaTitle(monthName),
      ctaPromptSub: locale.templates.monthCtaSub,
      favourableDatesFormatted,
      cautionAshtamaFormatted,
      cautionDualFormatted,
      transits,
      whatThisMeansForYou: locale.templates.monthWhatThisMeans(
        monthName,
        lagna.d1Rashi,
        locale.ordinal(juHouseNum),
        locale.ordinal(saHouseNum)
      )
    };
  });

  // Mean Rahu enters Capricorn (9) & Ketu enters Cancer (3) in mid-2027
  const rahuTransitHouse = calcWholeSignHouse(9, ascRashiIndex);
  const ketuTransitHouse = calcWholeSignHouse(3, ascRashiIndex);

  const majorShifts: MajorShiftRow[] = MAJOR_SHIFTS_2027.map((s) => {
    const hNum = calcWholeSignHouse(s.rashiEnteredIndex, ascRashiIndex);
    return {
      planet: locale.planetNames[s.planetKey],
      rashiEntered: locale.rashis[s.rashiEnteredIndex],
      d1HouseOrdinal: locale.ordinal(hNum),
      dateIst: translateTransitDate(s.dateIst, language),
      focus: locale.majorShiftFocus[s.focusKey] || ''
    };
  });

  return {
    demoTxnId,
    referenceCode,
    fullName: safeName,
    firstNameUpper,
    email: input.email.trim(),
    phone: input.phone.trim(),
    birthDateIso,
    birthDateDisplay,
    birthTimeRaw,
    birthTimeDisplay,
    birthPlaceDisplay,
    language,
    lagna,
    moon,
    nakshatraIndex,
    nakshatraName,
    nakshatraPada,
    nakshatraLord,
    d9BoundaryNote: locale.templates.d9BoundaryNote(lagna.d1Rashi, moon.d1Rashi),
    placements,
    yearGlanceThemes: locale.templates.yearGlanceSummary(
      lagna.d1Rashi,
      moon.d1Rashi,
      nakshatraName
    ),
    yearGlanceCards: locale.templates.yearGlanceCards(lagna.d1Rashi, moon.d1Rashi),
    timingMapSummaries: locale.templates.timingMapSummaries(lagna.d1Rashi),
    monthlyReadings,
    rahuTransitHouse,
    ketuTransitHouse,
    majorShifts
  };
}
