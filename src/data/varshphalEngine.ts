import { calculateMoonSign, NAKSHATRA_DETAILS } from './moonSignCalculator';
import {
  CHANDRA_GOCHAR_2027,
  RASHI_NAMES_ENGLISH,
  RASHI_NAMES_VEDIC,
  SIDEREAL_TRANSITS_2027,
  type TransitStay2027
} from './varshphalTransits2027';

export type RatingCode = 'S' | 'P' | 'M' | 'R';
export type RatingLabel = 'Supportive' | 'Steady' | 'Mixed' | 'Review';

export type LifeDomainKey =
  | 'Health'
  | 'Relationships'
  | 'Career'
  | 'Education'
  | 'Travel'
  | 'Vehicle Purchase';

export interface GeoPlaceCoord {
  keywords: string[];
  label: string;
  lat: number;
  lon: number;
  utcOffsetMinutes: number;
  tzShort: string;
}

const GEO_PLACES: GeoPlaceCoord[] = [
  { keywords: ['prayagraj', 'allahabad'], label: 'Prayagraj, India', lat: 25.4358, lon: 81.8463, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['new delhi', 'delhi', 'ncr', 'noida', 'ghaziabad', 'faridabad', 'gurgaon', 'gurugram'], label: 'New Delhi, India', lat: 28.6139, lon: 77.209, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['mumbai', 'bombay', 'thane', 'navi mumbai'], label: 'Mumbai, India', lat: 19.076, lon: 72.8777, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['pune', 'poona'], label: 'Pune, India', lat: 18.5204, lon: 73.8567, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['bengaluru', 'bangalore', 'mysore', 'mysuru'], label: 'Bengaluru, India', lat: 12.9716, lon: 77.5946, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['hyderabad', 'secunderabad'], label: 'Hyderabad, India', lat: 17.385, lon: 78.4867, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['chennai', 'madras'], label: 'Chennai, India', lat: 13.0827, lon: 80.2707, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['kolkata', 'calcutta', 'howrah'], label: 'Kolkata, India', lat: 22.5726, lon: 88.3639, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['ahmedabad', 'gandhinagar'], label: 'Ahmedabad, India', lat: 23.0225, lon: 72.5714, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['surat'], label: 'Surat, India', lat: 21.1702, lon: 72.8311, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['vadodara', 'baroda'], label: 'Vadodara, India', lat: 22.3072, lon: 73.1812, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['rajkot'], label: 'Rajkot, India', lat: 22.3039, lon: 70.8022, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['jaipur'], label: 'Jaipur, India', lat: 26.9124, lon: 75.7873, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['udaipur'], label: 'Udaipur, India', lat: 24.5854, lon: 73.7125, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['jodhpur'], label: 'Jodhpur, India', lat: 26.2389, lon: 73.0243, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['kota'], label: 'Kota, India', lat: 25.2138, lon: 75.8648, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['lucknow'], label: 'Lucknow, India', lat: 26.8467, lon: 80.9462, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['kanpur'], label: 'Kanpur, India', lat: 26.4499, lon: 80.3319, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['varanasi', 'banaras', 'benaras', 'kashi'], label: 'Varanasi, India', lat: 25.3176, lon: 82.9739, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['agra', 'mathura', 'vrindavan'], label: 'Agra, India', lat: 27.1767, lon: 78.0081, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['meerut'], label: 'Meerut, India', lat: 28.9845, lon: 77.7064, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['gorakhpur'], label: 'Gorakhpur, India', lat: 26.7606, lon: 83.3732, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['ayodhya', 'faizabad'], label: 'Ayodhya, India', lat: 26.7922, lon: 82.1998, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['indore', 'ujjain'], label: 'Indore, India', lat: 22.7196, lon: 75.8577, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['bhopal'], label: 'Bhopal, India', lat: 23.2599, lon: 77.4126, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['jabalpur'], label: 'Jabalpur, India', lat: 23.1815, lon: 79.9864, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['gwalior'], label: 'Gwalior, India', lat: 26.2183, lon: 78.1828, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['patna', 'gaya'], label: 'Patna, India', lat: 25.5941, lon: 85.1376, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['ranchi', 'jamshedpur'], label: 'Ranchi, India', lat: 23.3441, lon: 85.3096, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['chandigarh', 'mohali', 'panchkula'], label: 'Chandigarh, India', lat: 30.7333, lon: 76.7794, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['amritsar'], label: 'Amritsar, India', lat: 31.634, lon: 74.8723, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['ludhiana', 'jalandhar'], label: 'Ludhiana, India', lat: 30.901, lon: 75.8573, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['dehradun', 'haridwar', 'rishikesh'], label: 'Dehradun, India', lat: 30.3165, lon: 78.0322, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['shimla'], label: 'Shimla, India', lat: 31.1048, lon: 77.1734, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['jammu', 'srinagar'], label: 'Jammu, India', lat: 32.7266, lon: 74.857, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['nagpur'], label: 'Nagpur, India', lat: 21.1458, lon: 79.0882, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['nashik'], label: 'Nashik, India', lat: 19.9975, lon: 73.7898, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['raipur'], label: 'Raipur, India', lat: 21.2514, lon: 81.6296, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['bhubaneswar', 'cuttack', 'puri'], label: 'Bhubaneswar, India', lat: 20.2961, lon: 85.8245, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['guwahati'], label: 'Guwahati, India', lat: 26.1445, lon: 91.7362, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['kochi', 'cochin', 'trivandrum', 'thiruvananthapuram'], label: 'Kochi, India', lat: 9.9312, lon: 76.2673, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['coimbatore', 'madurai'], label: 'Coimbatore, India', lat: 11.0168, lon: 76.9558, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['visakhapatnam', 'vizag', 'vijayawada'], label: 'Visakhapatnam, India', lat: 17.6868, lon: 83.2185, utcOffsetMinutes: 330, tzShort: 'IST' },
  { keywords: ['kathmandu'], label: 'Kathmandu, Nepal', lat: 27.7172, lon: 85.324, utcOffsetMinutes: 345, tzShort: 'NPT' },
  { keywords: ['colombo'], label: 'Colombo, Sri Lanka', lat: 6.9271, lon: 79.8612, utcOffsetMinutes: 330, tzShort: 'SLST' },
  { keywords: ['dhaka'], label: 'Dhaka, Bangladesh', lat: 23.8103, lon: 90.4125, utcOffsetMinutes: 360, tzShort: 'BST' },
  { keywords: ['dubai', 'abu dhabi', 'sharjah', 'uae'], label: 'Dubai, UAE', lat: 25.2048, lon: 55.2708, utcOffsetMinutes: 240, tzShort: 'GST' },
  { keywords: ['singapore'], label: 'Singapore', lat: 1.3521, lon: 103.8198, utcOffsetMinutes: 480, tzShort: 'SGT' },
  { keywords: ['london', 'manchester', 'uk', 'england'], label: 'London, UK', lat: 51.5072, lon: -0.1276, utcOffsetMinutes: 0, tzShort: 'GMT' },
  { keywords: ['new york', 'nyc', 'new jersey', 'boston'], label: 'New York, USA', lat: 40.7128, lon: -74.006, utcOffsetMinutes: -300, tzShort: 'EST' },
  { keywords: ['toronto'], label: 'Toronto, Canada', lat: 43.6532, lon: -79.3832, utcOffsetMinutes: -300, tzShort: 'EST' },
  { keywords: ['chicago', 'dallas', 'houston'], label: 'Chicago, USA', lat: 41.8781, lon: -87.6298, utcOffsetMinutes: -360, tzShort: 'CST' },
  { keywords: ['san francisco', 'los angeles', 'seattle', 'california'], label: 'Los Angeles, USA', lat: 34.0522, lon: -118.2437, utcOffsetMinutes: -480, tzShort: 'PST' },
  { keywords: ['sydney', 'melbourne', 'australia'], label: 'Sydney, Australia', lat: -33.8688, lon: 151.2093, utcOffsetMinutes: 600, tzShort: 'AEST' }
];

export interface NatalPlacementRow {
  point: 'Lagna' | 'Sun' | 'Moon' | 'Mars' | 'Mercury' | 'Jupiter' | 'Venus' | 'Saturn' | 'Rahu' | 'Ketu';
  abbr: 'As' | 'Su' | 'Mo' | 'Ma' | 'Me' | 'Ju' | 'Ve' | 'Sa' | 'Ra' | 'Ke';
  siderealLon: number;
  d1RashiIndex: number; // 0..11
  d1Rashi: string;
  d1RashiVedic: string;
  d1DegreeFormatted: string;
  d1House: number; // 1..12
  d9RashiIndex: number; // 0..11
  d9Rashi: string;
  d9RashiVedic: string;
  d9House: number; // 1..12
}

export interface MonthlyDomainReading {
  domain: LifeDomainKey;
  code: RatingCode;
  label: RatingLabel;
  text: string;
}

export interface MonthlyTransitRow extends TransitStay2027 {
  house: number; // 1..12
  houseFormatted: string; // "01".."12"
}

export interface MonthlyVarshphalReading {
  monthIndex: number; // 1..12
  monthName: string;
  shortName: string; // JAN..DEC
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
  planet: 'Jupiter' | 'Saturn';
  rashiEntered: string;
  d1House: number;
  d1HouseOrdinal: string;
  dateIst: string;
  focus: string;
}

export interface VarshphalReportData {
  fullName: string;
  firstNameUpper: string;
  email: string;
  phone: string;
  birthDateIso: string;
  birthDateDisplay: string;
  birthTimeRaw: string;
  birthTimeDisplay: string;
  birthPlaceDisplay: string;
  referenceCode: string;
  demoTxnId: string;
  generatedAtFormatted: string;
  lagna: NatalPlacementRow;
  moon: NatalPlacementRow;
  nakshatraName: string;
  nakshatraPada: number;
  nakshatraLord: string;
  placements: NatalPlacementRow[];
  d9BoundaryNote: string;
  yearGlanceThemes: string;
  yearGlanceCards: Array<{ title: LifeDomainKey; text: string }>;
  timingMapSummaries: Array<{ title: string; text: string }>;
  monthlyReadings: MonthlyVarshphalReading[];
  majorShifts: MajorShiftRow[];
  rahuTransitHouse: number;
  ketuTransitHouse: number;
}

const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;

function normalizeDeg(deg: number): number {
  const m = deg % 360;
  return m < 0 ? m + 360 : m;
}

export function formatOrdinal(n: number): string {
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

export function formatDegMin(deg: number): string {
  const totalMins = Math.round(deg * 60);
  const d = Math.floor(totalMins / 60);
  const m = totalMins % 60;
  return `${String(d).padStart(2, '0')}° ${String(m).padStart(2, '0')}′`;
}

export function formatCombinedCautionDates(
  ashtamaFormatted: string,
  dualFormatted: string | null
): string {
  const tokens: string[] = [];
  for (const part of [ashtamaFormatted, dualFormatted]) {
    if (!part) continue;
    for (const raw of part.split(',')) {
      const cleaned = raw.trim();
      if (!cleaned || cleaned === 'None' || cleaned === '—') continue;
      tokens.push(cleaned);
    }
  }
  if (tokens.length === 0) return 'None';
  tokens.sort((a, b) => {
    const aStart = parseInt(a.split(/[–-]/)[0], 10) || 0;
    const bStart = parseInt(b.split(/[–-]/)[0], 10) || 0;
    return aStart - bStart;
  });
  return tokens.join(', ');
}

function toJulianDay(year: number, month: number, dayFraction: number): number {
  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  return (
    Math.floor(365.25 * (y + 4716)) +
    Math.floor(30.6001 * (m + 1)) +
    dayFraction +
    B -
    1524.5
  );
}

function resolveBirthPlace(placeInput: string): GeoPlaceCoord {
  const cleaned = placeInput.trim().toLowerCase();
  for (const city of GEO_PLACES) {
    if (city.keywords.some((kw) => cleaned.includes(kw))) {
      return {
        ...city,
        label: placeInput.trim() || city.label
      };
    }
  }
  return {
    keywords: [],
    label: placeInput.trim() || 'New Delhi, India',
    lat: 28.6139,
    lon: 77.209,
    utcOffsetMinutes: 330,
    tzShort: 'IST'
  };
}

function solveKepler(Mdeg: number, e: number): number {
  const M = normalizeDeg(Mdeg) * DEG_TO_RAD;
  let E = M + e * Math.sin(M) * (1.0 + e * Math.cos(M));
  for (let i = 0; i < 6; i++) {
    const dE = (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    E -= dE;
    if (Math.abs(dE) < 1e-8) break;
  }
  return E;
}

interface OrbitalElements {
  N: number; // Longitude of ascending node (deg)
  i: number; // Inclination (deg)
  w: number; // Argument of perihelion (deg)
  a: number; // Semi-major axis (AU)
  e: number; // Eccentricity
  M: number; // Mean anomaly (deg)
}

function computeHeliocentricCoords(el: OrbitalElements) {
  const E = solveKepler(el.M, el.e);
  const xv = el.a * (Math.cos(E) - el.e);
  const yv = el.a * (Math.sqrt(1 - el.e * el.e) * Math.sin(E));
  const v = Math.atan2(yv, xv);
  const r = Math.hypot(xv, yv);

  const N = el.N * DEG_TO_RAD;
  const w = el.w * DEG_TO_RAD;
  const inc = el.i * DEG_TO_RAD;
  const vw = v + w;

  const xh = r * (Math.cos(N) * Math.cos(vw) - Math.sin(N) * Math.sin(vw) * Math.cos(inc));
  const yh = r * (Math.sin(N) * Math.cos(vw) + Math.cos(N) * Math.sin(vw) * Math.cos(inc));
  const zh = r * (Math.sin(vw) * Math.sin(inc));
  return { xh, yh, zh };
}

/**
 * Computes J2000-epoch-precessed tropical geocentric ecliptic longitudes using
 * Paul Schlyter / Meeus orbital elements + great inequality perturbations for Jupiter & Saturn.
 */
function computeTropicalPlanetsAndLagna(jd: number, latDeg: number, lonDeg: number) {
  const d = jd - 2451543.5; // Days since 1999 Dec 31.0 UT
  const T = (jd - 2451545.0) / 36525.0;

  // Earth (Sun elements)
  const wSun = 282.9404 + 4.70935e-5 * d;
  const eSun = 0.016709 - 1.151e-9 * d;
  const MSun = normalizeDeg(356.047 + 0.9856002585 * d);
  const Esun = solveKepler(MSun, eSun);
  const xvSun = Math.cos(Esun) - eSun;
  const yvSun = Math.sqrt(1 - eSun * eSun) * Math.sin(Esun);
  const vSun = Math.atan2(yvSun, xvSun) * RAD_TO_DEG;
  const rSun = Math.hypot(xvSun, yvSun);
  const lonSunTrop = normalizeDeg(vSun + wSun);
  const xs = rSun * Math.cos(lonSunTrop * DEG_TO_RAD);
  const ys = rSun * Math.sin(lonSunTrop * DEG_TO_RAD);
  // Earth heliocentric coords = (-xs, -ys, 0)

  const earthLon = lonSunTrop;

  const mercuryEl: OrbitalElements = {
    N: 48.3313 + 3.24587e-5 * d,
    i: 7.0047 + 5.0e-8 * d,
    w: 29.1241 + 1.01444e-5 * d,
    a: 0.387098,
    e: 0.205635 + 5.59e-10 * d,
    M: 168.6562 + 4.0923344368 * d
  };

  const venusEl: OrbitalElements = {
    N: 76.6799 + 2.4659e-5 * d,
    i: 3.3946 + 2.75e-8 * d,
    w: 54.891 + 1.38374e-5 * d,
    a: 0.72333,
    e: 0.006773 - 1.302e-9 * d,
    M: 48.0052 + 1.6021302244 * d
  };

  const marsEl: OrbitalElements = {
    N: 49.5574 + 2.11081e-5 * d,
    i: 1.8497 - 1.78e-8 * d,
    w: 286.5016 + 2.92961e-5 * d,
    a: 1.523688,
    e: 0.093405 + 2.516e-9 * d,
    M: 18.6021 + 0.5240207766 * d
  };

  const jupM = normalizeDeg(19.895 + 0.0830853001 * d);
  const satM = normalizeDeg(316.967 + 0.0334442282 * d);

  const jupiterEl: OrbitalElements = {
    N: 100.4542 + 2.76854e-5 * d,
    i: 1.303 - 1.557e-7 * d,
    w: 273.8777 + 1.64505e-5 * d,
    a: 5.20256,
    e: 0.048498 + 4.469e-9 * d,
    M: jupM
  };

  const saturnEl: OrbitalElements = {
    N: 113.6634 + 2.3898e-5 * d,
    i: 2.4886 - 1.081e-7 * d,
    w: 339.3939 + 2.97661e-5 * d,
    a: 9.55475,
    e: 0.055546 - 9.499e-9 * d,
    M: satM
  };

  const geoLonFromHelio = (el: OrbitalElements, extraLonCorr = 0) => {
    const h = computeHeliocentricCoords(el);
    const xg = h.xh + xs;
    const yg = h.yh + ys;
    return normalizeDeg(Math.atan2(yg, xg) * RAD_TO_DEG + extraLonCorr);
  };

  // Jupiter-Saturn Great Inequality perturbations in heliocentric longitude -> applied to geocentric
  const sin = (deg: number) => Math.sin(deg * DEG_TO_RAD);
  const cos = (deg: number) => Math.cos(deg * DEG_TO_RAD);

  const jupPert =
    -0.332 * sin(2 * jupM - 5 * satM - 67.6) -
    0.056 * sin(2 * jupM - 2 * satM + 21) +
    0.042 * sin(3 * jupM - 5 * satM + 21) -
    0.036 * sin(jupM - 2 * satM) +
    0.022 * cos(jupM - satM) +
    0.023 * sin(2 * jupM - 3 * satM + 52) -
    0.016 * sin(jupM - 5 * satM - 69);

  const satPert =
    +0.812 * sin(2 * jupM - 5 * satM - 67.6) -
    0.229 * cos(2 * jupM - 4 * satM - 2) +
    0.119 * sin(jupM - 2 * satM - 3) +
    0.046 * sin(2 * jupM - 6 * satM - 69) +
    0.014 * sin(jupM - 3 * satM + 32);

  // Mean Lunar Ascending Node (Rahu) in tropical coordinates
  const meanRahuTrop = normalizeDeg(
    125.04452 - 1934.136261 * T + 0.0020708 * T * T + (T * T * T) / 450000
  );

  // Sidereal Time & Tropical Ascendant
  const jd0 = jd;
  const gmst = normalizeDeg(
    280.46061837 +
      360.98564736629 * (jd0 - 2451545.0) +
      0.000387933 * T * T -
      (T * T * T) / 38710000
  );
  const lstRad = normalizeDeg(gmst + lonDeg) * DEG_TO_RAD;
  const epsRad = (23.4392911 - 0.0130042 * T) * DEG_TO_RAD;
  const latRad = latDeg * DEG_TO_RAD;

  // Ascendant formula (standard astronomical East Horizon ecliptic longitude)
  const ascRad = Math.atan2(
    Math.cos(lstRad),
    -(Math.sin(lstRad) * Math.cos(epsRad) + Math.tan(latRad) * Math.sin(epsRad))
  );
  const lagnaTrop = normalizeDeg(ascRad * RAD_TO_DEG);

  // Lahiri (Chitrapaksha) Ayanamsa aligned with Moon module
  const ayanamsa = 23.857092 + 1.396886 * T;

  return {
    ayanamsa,
    lagnaTrop,
    sunTrop: earthLon,
    mercuryTrop: geoLonFromHelio(mercuryEl),
    venusTrop: geoLonFromHelio(venusEl),
    marsTrop: geoLonFromHelio(marsEl),
    jupiterTrop: geoLonFromHelio(jupiterEl, jupPert),
    saturnTrop: geoLonFromHelio(saturnEl, satPert),
    rahuTrop: meanRahuTrop
  };
}

function getD9RashiIndex(siderealLon: number): number {
  const rashiIndex = Math.floor(siderealLon / 30) % 12;
  const degInSign = siderealLon % 30;
  const part = Math.floor(degInSign / (30 / 9)); // 0..8
  const modality = rashiIndex % 3; // 0 = Movable, 1 = Fixed, 2 = Dual
  const startSign =
    modality === 0 ? rashiIndex : modality === 1 ? (rashiIndex + 8) % 12 : (rashiIndex + 4) % 12;
  return (startSign + part) % 12;
}

function getHouseNumber(targetRashi: number, ascRashi: number): number {
  return ((targetRashi - ascRashi + 12) % 12) + 1;
}

function buildD9BoundaryNote(lagnaSiderealLon: number, lagnaD9RashiIndex: number): string {
  const navSpan = 30 / 9; // 3.3333°
  const degInSign = lagnaSiderealLon % 30;
  const posInNav = degInSign % navSpan; // 0 .. 3.3333°
  const distToPrev = posInNav;
  const distToNext = navSpan - posInNav;
  const prevRashi = RASHI_NAMES_ENGLISH[(lagnaD9RashiIndex + 11) % 12];
  const nextRashi = RASHI_NAMES_ENGLISH[(lagnaD9RashiIndex + 1) % 12];
  const currRashi = RASHI_NAMES_ENGLISH[lagnaD9RashiIndex];

  if (distToPrev <= 0.35) {
    const mins = Math.max(1, Math.round(distToPrev * 4));
    return `Birth time sensitivity: the D9 Lagna is close to the ${prevRashi}–${currRashi} boundary. Going back by roughly ${mins === 1 ? 'a minute' : `${mins} minutes`} can switch the D9 ascendant to ${prevRashi}.`;
  }
  if (distToNext <= 0.35) {
    const mins = Math.max(1, Math.round(distToNext * 4));
    return `Birth time sensitivity: the D9 Lagna is close to the ${currRashi}–${nextRashi} boundary. Moving forward by roughly ${mins === 1 ? 'a minute' : `${mins} minutes`} can switch the D9 ascendant to ${nextRashi}.`;
  }
  return `Birth time note: D9 Lagna rests cleanly in ${currRashi} (${Math.round(posInNav * 60)}′ past the previous Navamsha pada cusp).`;
}

/**
 * Evaluates 09:00–18:00 IST Chandrabala & Tarabala for a calendar day in 2027.
 */
function getChandraRashiAtTime(monthIndex: number, day: number, hour: number, minute: number): number {
  const monthData = CHANDRA_GOCHAR_2027[monthIndex - 1];
  let rashi = monthData.startsInRashiIndex;
  const targetMins = day * 1440 + hour * 60 + minute;
  for (const entry of monthData.entries) {
    const entryMins = entry.day * 1440 + entry.hour * 60 + entry.minute;
    if (entryMins <= targetMins) {
      rashi = entry.rashiIndex;
    }
  }
  return rashi;
}

function getMoonNakshatraAtIst(year: number, month: number, day: number, hour: number, minute: number): number {
  const res = calculateMoonSign({
    birthDate: `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
    birthTime: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`,
    utcOffsetMinutes: 330
  });
  if (!res) return 0;
  return Math.floor(res.siderealLongitude / (360 / 27)) % 27;
}

function isFavourableTara(transitNak: number, natalNak: number): boolean {
  // Classical 9-Tara cycle (1-indexed distance from Janma Nakshatra):
  // 2 Sampat, 4 Kshema, 6 Sadhana, 8 Mitra, 9 Parama Mitra are supportive
  const dist = (transitNak - natalNak + 27) % 27;
  const tara = (dist % 9) + 1;
  return tara === 2 || tara === 4 || tara === 6 || tara === 8 || tara === 9;
}

function isCautionTara(transitNak: number, natalNak: number): boolean {
  // 3 Vipat, 5 Pratyari, 7 Naidhana (Vadha) are caution Taras
  const dist = (transitNak - natalNak + 27) % 27;
  const tara = (dist % 9) + 1;
  return tara === 3 || tara === 5 || tara === 7;
}

function isFavourableChandrabala(transitRashi: number, natalMoonRashi: number): boolean {
  // Houses 1, 3, 6, 7, 10, 11 from natal Moon give Chandrabala
  const h = getHouseNumber(transitRashi, natalMoonRashi);
  return h === 1 || h === 3 || h === 6 || h === 7 || h === 10 || h === 11;
}

function isAshtamaChandra(transitRashi: number, natalMoonRashi: number): boolean {
  return getHouseNumber(transitRashi, natalMoonRashi) === 8;
}

function isCautionChandrabala(transitRashi: number, natalMoonRashi: number): boolean {
  // Houses 4, 8, 12 from natal Moon
  const h = getHouseNumber(transitRashi, natalMoonRashi);
  return h === 4 || h === 8 || h === 12;
}

function compressDateRanges(days: number[]): string {
  if (days.length === 0) return 'None this month';
  const sorted = [...days].sort((a, b) => a - b);
  const parts: string[] = [];
  let start = sorted[0];
  let end = sorted[0];
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === end + 1) {
      end = sorted[i];
    } else {
      parts.push(start === end ? `${start}` : `${start}–${end}`);
      start = sorted[i];
      end = sorted[i];
    }
  }
  parts.push(start === end ? `${start}` : `${start}–${end}`);
  return parts.join(', ');
}

function formatDateListSingle(days: number[]): string {
  if (days.length === 0) return 'None';
  return [...days].sort((a, b) => a - b).join(', ');
}

function daysInMonth2027(monthIndex: number): number {
  return new Date(2027, monthIndex, 0).getDate();
}

function scoreHousesForDomain(
  domain: LifeDomainKey,
  jupH: number,
  satH: number,
  marsH: number,
  venH: number,
  merH: number,
  sunH: number
): { code: RatingCode; label: RatingLabel } {
  let score = 0;

  if (domain === 'Health') {
    if ([1, 3, 5, 9, 10, 11].includes(jupH)) score += 2;
    if ([6, 8, 12].includes(satH)) score -= 2;
    if ([1, 6, 8, 12].includes(marsH)) score -= 1;
    if ([6, 8, 12].includes(sunH)) score -= 1;
    if ([1, 4, 5, 9].includes(venH)) score += 1;
    if (score >= 2) return { code: 'S', label: 'Supportive' };
    if (score >= 0) return { code: 'P', label: 'Steady' };
    if (score >= -2) return { code: 'M', label: 'Mixed' };
    return { code: 'R', label: 'Review' };
  }

  if (domain === 'Relationships') {
    if ([1, 5, 7, 9, 11].includes(venH)) score += 2;
    if ([1, 5, 7, 9, 11].includes(jupH)) score += 1;
    if ([1, 4, 7, 8, 12].includes(marsH)) score -= 2;
    if ([4, 7, 8, 12].includes(satH)) score -= 1;
    if ([1, 5, 11].includes(merH)) score += 1;
    if (score >= 2) return { code: 'S', label: 'Supportive' };
    if (score >= 0) return { code: 'P', label: 'Steady' };
    if (score >= -1) return { code: 'M', label: 'Mixed' };
    return { code: 'R', label: 'Review' };
  }

  if (domain === 'Career') {
    if ([1, 2, 3, 6, 10, 11].includes(satH)) score += 1;
    if ([1, 2, 5, 7, 9, 10, 11].includes(jupH)) score += 2;
    if ([2, 9, 10, 11].includes(merH)) score += 1;
    if ([1, 10, 11].includes(sunH)) score += 1;
    if ([4, 8, 12].includes(merH) && ![10, 11].includes(sunH)) score -= 1;
    if (score >= 2) return { code: 'S', label: 'Supportive' };
    if (score >= 1) return { code: 'P', label: 'Steady' };
    if (score >= 0) return { code: 'M', label: 'Mixed' };
    return { code: 'R', label: 'Review' };
  }

  if (domain === 'Education') {
    if ([1, 3, 4, 5, 9, 11].includes(jupH)) score += 2;
    if ([2, 4, 5, 9, 10].includes(merH)) score += 2;
    if ([3, 5, 9].includes(marsH)) score += 1;
    if ([6, 8, 12].includes(merH)) score -= 2;
    if (score >= 2) return { code: 'S', label: 'Supportive' };
    if (score >= 0) return { code: 'P', label: 'Steady' };
    if (score >= -1) return { code: 'M', label: 'Mixed' };
    return { code: 'R', label: 'Review' };
  }

  if (domain === 'Travel') {
    if ([3, 9, 12].includes(marsH) || [3, 9, 12].includes(sunH)) score -= 1;
    if ([3, 5, 7, 9, 11].includes(venH)) score += 1;
    if ([3, 9, 11].includes(jupH)) score += 1;
    if ([4, 8, 12].includes(satH)) score -= 1;
    if (score >= 2) return { code: 'S', label: 'Supportive' };
    if (score >= 1) return { code: 'P', label: 'Steady' };
    if (score >= -1) return { code: 'M', label: 'Mixed' };
    return { code: 'R', label: 'Review' };
  }

  // Vehicle Purchase
  if ([1, 4, 9, 11].includes(jupH)) score += 2;
  if ([1, 4, 5, 9, 11].includes(venH)) score += 1;
  if ([4, 8, 12].includes(satH) || [4, 8, 12].includes(marsH)) score -= 1;
  if ([1, 2, 11].includes(venH) && jupH === 4) score += 1;
  if (score >= 2) return { code: 'S', label: 'Supportive' };
  if (score >= 0) return { code: 'P', label: 'Steady' };
  if (score === -1) return { code: 'M', label: 'Mixed' };
  return { code: 'R', label: 'Review' };
}

const MONTH_SUBTITLES = [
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
];

const MONTH_CTA_QUESTIONS = [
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
];

const SHORT_MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const FULL_MONTHS = [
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
];

function format12HourTime(time24: string): string {
  const parts = time24.split(':').map(Number);
  if (parts.length !== 2 || Number.isNaN(parts[0]) || Number.isNaN(parts[1])) {
    return `${time24} IST`;
  }
  const [h, m] = parts;
  const suffix = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${String(h12).padStart(2, '0')}:${String(m).padStart(2, '0')} ${suffix}`;
}

function formatBirthDateHuman(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  return `${d} ${FULL_MONTHS[m - 1] || ''} ${y}`;
}

export function generateVarshphalReport(input: {
  fullName: string;
  email: string;
  phone: string;
  birthDate: string; // YYYY-MM-DD
  birthTime: string; // HH:MM
  birthPlace: string;
}): VarshphalReportData {
  const place = resolveBirthPlace(input.birthPlace);
  const [year, month, day] = input.birthDate.split('-').map(Number);
  let hour = 12;
  let minute = 0;
  if (input.birthTime && /^\d{1,2}:\d{2}$/.test(input.birthTime)) {
    const [h, m] = input.birthTime.split(':').map(Number);
    if (!Number.isNaN(h) && !Number.isNaN(m)) {
      hour = h;
      minute = m;
    }
  }

  const offsetHours = place.utcOffsetMinutes / 60;
  const utHours = hour + minute / 60 - offsetHours;
  const jd = toJulianDay(year, month, day + utHours / 24);

  const trop = computeTropicalPlanetsAndLagna(jd, place.lat, place.lon);
  const moonCalc = calculateMoonSign({
    birthDate: input.birthDate,
    birthTime: input.birthTime,
    utcOffsetMinutes: place.utcOffsetMinutes
  });

  const lagnaSid = normalizeDeg(trop.lagnaTrop - trop.ayanamsa);
  const ascRashiIndex = Math.floor(lagnaSid / 30) % 12;
  const ascD9RashiIndex = getD9RashiIndex(lagnaSid);

  const sunSid = normalizeDeg(trop.sunTrop - trop.ayanamsa);
  const moonSid = moonCalc ? moonCalc.siderealLongitude : normalizeDeg(sunSid + 90);
  const marsSid = normalizeDeg(trop.marsTrop - trop.ayanamsa);
  const mercurySid = normalizeDeg(trop.mercuryTrop - trop.ayanamsa);
  const jupiterSid = normalizeDeg(trop.jupiterTrop - trop.ayanamsa);
  const venusSid = normalizeDeg(trop.venusTrop - trop.ayanamsa);
  const saturnSid = normalizeDeg(trop.saturnTrop - trop.ayanamsa);
  const rahuSid = normalizeDeg(trop.rahuTrop - trop.ayanamsa);
  const ketuSid = normalizeDeg(rahuSid + 180);

  const rawPoints: Array<{ point: NatalPlacementRow['point']; abbr: NatalPlacementRow['abbr']; lon: number }> = [
    { point: 'Lagna', abbr: 'As', lon: lagnaSid },
    { point: 'Sun', abbr: 'Su', lon: sunSid },
    { point: 'Moon', abbr: 'Mo', lon: moonSid },
    { point: 'Mars', abbr: 'Ma', lon: marsSid },
    { point: 'Mercury', abbr: 'Me', lon: mercurySid },
    { point: 'Jupiter', abbr: 'Ju', lon: jupiterSid },
    { point: 'Venus', abbr: 'Ve', lon: venusSid },
    { point: 'Saturn', abbr: 'Sa', lon: saturnSid },
    { point: 'Rahu', abbr: 'Ra', lon: rahuSid },
    { point: 'Ketu', abbr: 'Ke', lon: ketuSid }
  ];

  const placements: NatalPlacementRow[] = rawPoints.map((item) => {
    const d1Idx = Math.floor(item.lon / 30) % 12;
    const d9Idx = getD9RashiIndex(item.lon);
    return {
      point: item.point,
      abbr: item.abbr,
      siderealLon: item.lon,
      d1RashiIndex: d1Idx,
      d1Rashi: RASHI_NAMES_ENGLISH[d1Idx],
      d1RashiVedic: RASHI_NAMES_VEDIC[d1Idx],
      d1DegreeFormatted: formatDegMin(item.lon % 30),
      d1House: getHouseNumber(d1Idx, ascRashiIndex),
      d9RashiIndex: d9Idx,
      d9Rashi: RASHI_NAMES_ENGLISH[d9Idx],
      d9RashiVedic: RASHI_NAMES_VEDIC[d9Idx],
      d9House: getHouseNumber(d9Idx, ascD9RashiIndex)
    };
  });

  const lagnaRow = placements[0];
  const moonRow = placements[2];
  const mercuryRow = placements[4];
  const nakIndex = Math.floor(moonSid / (360 / 27)) % 27;
  const nakInfo = NAKSHATRA_DETAILS[nakIndex] || NAKSHATRA_DETAILS[0];
  const pada = moonCalc?.pada ?? 1;

  // Compute key 2027 house placements relative to user's D1 Lagna
  const jupJanToJunH = getHouseNumber(3, ascRashiIndex); // Cancer
  const jupJunToNovH = getHouseNumber(4, ascRashiIndex); // Leo
  const jupNovOnwardH = getHouseNumber(5, ascRashiIndex); // Virgo
  const satPiscesH = getHouseNumber(11, ascRashiIndex); // Pisces
  const satAriesH = getHouseNumber(0, ascRashiIndex); // Aries
  const marsScorpioH = getHouseNumber(7, ascRashiIndex); // Scorpio
  const marsSagH = getHouseNumber(8, ascRashiIndex); // Sagittarius
  const rahuTransitHouse = getHouseNumber(9, ascRashiIndex); // Capricorn
  const ketuTransitHouse = getHouseNumber(3, ascRashiIndex); // Cancer

  const monthlyReadings: MonthlyVarshphalReading[] = FULL_MONTHS.map((monthName, idx) => {
    const monthIndex = idx + 1;

    // Active transits in this month
    const monthTransits: MonthlyTransitRow[] = SIDEREAL_TRANSITS_2027.filter((t) =>
      t.monthsActive.includes(monthIndex)
    ).map((t) => {
      const h = getHouseNumber(t.rashiIndex, ascRashiIndex);
      return {
        ...t,
        house: h,
        houseFormatted: String(h).padStart(2, '0')
      };
    });

    // Helper to get primary transit house during mid-month
    const getMidMonthHouse = (planet: TransitStay2027['planet']) => {
      const matches = monthTransits.filter((t) => t.planet === planet);
      return matches[matches.length - 1]?.house ?? 1;
    };

    const jupH = getMidMonthHouse('Jupiter');
    const satH = getMidMonthHouse('Saturn');
    const marsH = getMidMonthHouse('Mars');
    const venH = getMidMonthHouse('Venus');
    const merH = getMidMonthHouse('Mercury');
    const sunH = getMidMonthHouse('Sun');

    // Compute Favourable & Caution Dates for 09:00–18:00 IST using Moon Rashi + Nakshatra
    const totalDays = daysInMonth2027(monthIndex);
    const favDays: number[] = [];
    const ashtamaDays: number[] = [];
    const dualCautionDays: number[] = [];

    for (let d = 1; d <= totalDays; d++) {
      const r09 = getChandraRashiAtTime(monthIndex, d, 9, 0);
      const r18 = getChandraRashiAtTime(monthIndex, d, 18, 0);
      const n09 = getMoonNakshatraAtIst(2027, monthIndex, d, 9, 0);
      const n18 = getMoonNakshatraAtIst(2027, monthIndex, d, 18, 0);

      // Ashtama Chandra throughout 09:00–18:00 IST
      if (isAshtamaChandra(r09, moonRow.d1RashiIndex) && isAshtamaChandra(r18, moonRow.d1RashiIndex)) {
        ashtamaDays.push(d);
        continue;
      }

      // Caution on both lunar checks throughout 09:00–18:00 IST
      const badCh09 = isCautionChandrabala(r09, moonRow.d1RashiIndex);
      const badCh18 = isCautionChandrabala(r18, moonRow.d1RashiIndex);
      const badTa09 = isCautionTara(n09, nakIndex);
      const badTa18 = isCautionTara(n18, nakIndex);
      if (badCh09 && badCh18 && badTa09 && badTa18) {
        dualCautionDays.push(d);
        continue;
      }

      // Favourable: both Chandrabala AND Tarabala hold throughout 09:00–18:00 IST
      if (
        isFavourableChandrabala(r09, moonRow.d1RashiIndex) &&
        isFavourableChandrabala(r18, moonRow.d1RashiIndex) &&
        isFavourableTara(n09, nakIndex) &&
        isFavourableTara(n18, nakIndex)
      ) {
        favDays.push(d);
      }
    }

    const healthScore = scoreHousesForDomain('Health', jupH, satH, marsH, venH, merH, sunH);
    const relScore = scoreHousesForDomain('Relationships', jupH, satH, marsH, venH, merH, sunH);
    const carScore = scoreHousesForDomain('Career', jupH, satH, marsH, venH, merH, sunH);
    const eduScore = scoreHousesForDomain('Education', jupH, satH, marsH, venH, merH, sunH);
    const travScore = scoreHousesForDomain('Travel', jupH, satH, marsH, venH, merH, sunH);
    const vehScore = scoreHousesForDomain('Vehicle Purchase', jupH, satH, marsH, venH, merH, sunH);

    const lagnaRashiName = lagnaRow.d1Rashi;
    const highlightSummary = (() => {
      switch (monthIndex) {
        case 1:
          return `Saturn stays in your ${formatOrdinal(satPiscesH)} house. Jupiter shifts from your ${formatOrdinal(jupJunToNovH)} to your ${formatOrdinal(jupJanToJunH)} on 25 January, moving your focus toward steady preparation and daily skill-building.`;
        case 2:
          return `Jupiter works through your ${formatOrdinal(jupJanToJunH)} house all month. Mercury moves back from your ${formatOrdinal(getHouseNumber(10, ascRashiIndex))} to your ${formatOrdinal(getHouseNumber(9, ascRashiIndex))} on 24 February.`;
        case 3:
          return `Mars enters your ${formatOrdinal(getHouseNumber(3, ascRashiIndex))} house on 9 March. Mercury reaches your ${formatOrdinal(getHouseNumber(10, ascRashiIndex))} on 12 March and Venus follows on 21 March.`;
        case 4:
          return `Venus enters your ${formatOrdinal(getHouseNumber(11, ascRashiIndex))} house on 15 April. Mercury reaches your ${formatOrdinal(getHouseNumber(12, ascRashiIndex))} on 22 April and Mars shifts on 26 April.`;
        case 5:
          return `Mercury enters your ${formatOrdinal(getHouseNumber(1, ascRashiIndex))} house on 6 May and your ${formatOrdinal(getHouseNumber(2, ascRashiIndex))} on 23 May. The Sun enters your ${formatOrdinal(getHouseNumber(1, ascRashiIndex))} on 15 May.`;
        case 6:
          return `Saturn enters your ${formatOrdinal(satAriesH)} house on 3 June. Jupiter enters your ${formatOrdinal(jupJunToNovH)} on 26 June, bringing attention to your base and work setup.`;
        case 7:
          return `Jupiter stays in your ${formatOrdinal(jupJunToNovH)} house, while Mars enters your ${formatOrdinal(getHouseNumber(5, ascRashiIndex))} on 5 July. Use the month to build a steady base for practice and focused output.`;
        case 8:
          return `Mercury enters your ${formatOrdinal(getHouseNumber(4, ascRashiIndex))} house on 14 August. Mars shifts from your ${formatOrdinal(getHouseNumber(5, ascRashiIndex))} to your ${formatOrdinal(getHouseNumber(6, ascRashiIndex))} on 24 August.`;
        case 9:
          return `Venus enters your ${formatOrdinal(getHouseNumber(5, ascRashiIndex))} house on 9 September. Mercury moves from your ${formatOrdinal(getHouseNumber(5, ascRashiIndex))} to your ${formatOrdinal(getHouseNumber(6, ascRashiIndex))} on 21 September.`;
        case 10:
          return `Mars enters your ${formatOrdinal(marsScorpioH)} house on 8 October. Saturn returns to your ${formatOrdinal(satPiscesH)} on 20 October and Mercury revisits your ${formatOrdinal(getHouseNumber(5, ascRashiIndex))} on 21 October.`;
        case 11:
          return `Saturn is settled in your ${formatOrdinal(satPiscesH)} house. Jupiter enters your ${formatOrdinal(jupNovOnwardH)} house on 26 November, bringing deeper focus to growth and planning.`;
        default:
          return `Jupiter remains in your ${formatOrdinal(jupNovOnwardH)} and Saturn in your ${formatOrdinal(satPiscesH)} house. Mars reaches your ${formatOrdinal(getHouseNumber(9, ascRashiIndex))} house on 27 December.`;
      }
    })();

    const readings: MonthlyDomainReading[] = [
      {
        domain: 'Health',
        ...healthScore,
        text:
          healthScore.code === 'M' || healthScore.code === 'R'
            ? `Saturn in your ${formatOrdinal(satH)} and Mars crossing your ${formatOrdinal(marsH)} call for protected rest and unhurried meal schedules.`
            : `Keep sleep, meal timings and workload sustainable through ${monthName}; adjust pace before deadlines cluster.`
      },
      {
        domain: 'Relationships',
        ...relScore,
        text:
          relScore.code === 'R'
            ? `Mars in your ${formatOrdinal(marsH)} intensifies direct dialogue. Clarify shared expectations calmly rather than reacting quickly.`
            : `Venus transiting your ${formatOrdinal(venH)} house shapes conversations around ${lagnaRashiName} priorities—stay transparent on commitments.`
      },
      {
        domain: 'Career',
        ...carScore,
        text:
          carScore.code === 'S'
            ? `Strong momentum from your ${formatOrdinal(carScore ? merH : 10)} and ${formatOrdinal(jupH)} houses supports presenting finished deliverables and securing clear feedback.`
            : `Use Saturn in your ${formatOrdinal(satH)} house to tighten deliverables, verify briefs and align timelines in writing.`
      },
      {
        domain: 'Education',
        ...eduScore,
        text:
          eduScore.code === 'S'
            ? `Jupiter and Mercury across your ${formatOrdinal(jupH)} and ${formatOrdinal(merH)} houses support structured study, practical casework and repeatable progress.`
            : `Focus on steady revision of core material in early ${monthName}, leaving buffer time for practical self-testing.`
      },
      {
        domain: 'Travel',
        ...travScore,
        text: `Transit movement through your ${formatOrdinal(marsH)} and ${formatOrdinal(sunH)} houses favours deliberate itineraries—confirm routes, refunds and dates upfront.`
      },
      {
        domain: 'Vehicle Purchase',
        ...vehScore,
        text:
          vehScore.code === 'S'
            ? `Jupiter from your ${formatOrdinal(jupH)} supports practical evaluation; inspect service history, paperwork and total on-road cost before booking.`
            : `Compare models, dealer quotes and warranty terms side by side rather than rushing a deposit in ${monthName}.`
      }
    ];

    const whatThisMeansForYou = `Anchor ${monthName} around steady routines for your ${lagnaRashiName} Lagna while timing major talks or launches on favourable Chandrabala dates (${favDays.slice(0, 3).join(', ') || 'late month'}).`;

    return {
      monthIndex,
      monthName,
      shortName: SHORT_MONTHS[idx],
      subtitle: MONTH_SUBTITLES[idx],
      highlightSummary,
      readings,
      ctaPromptTitle: MONTH_CTA_QUESTIONS[idx].title,
      ctaPromptSub: MONTH_CTA_QUESTIONS[idx].sub,
      favourableDatesFormatted: formatDateListSingle(favDays),
      cautionAshtamaFormatted: compressDateRanges(ashtamaDays),
      cautionDualFormatted: dualCautionDays.length > 0 ? compressDateRanges(dualCautionDays) : null,
      transits: monthTransits,
      whatThisMeansForYou
    };
  });

  const majorShifts: MajorShiftRow[] = [
    {
      planet: 'Jupiter',
      rashiEntered: 'Cancer',
      d1House: jupJanToJunH,
      d1HouseOrdinal: formatOrdinal(jupJanToJunH),
      dateIst: '25 Jan, 00:52',
      focus: 'Skills, daily effort & practical refinement'
    },
    {
      planet: 'Saturn',
      rashiEntered: 'Aries',
      d1House: satAriesH,
      d1HouseOrdinal: formatOrdinal(satAriesH),
      dateIst: '03 Jun, 06:23',
      focus: 'Long-range structuring & disciplined pacing'
    },
    {
      planet: 'Jupiter',
      rashiEntered: 'Leo',
      d1House: jupJunToNovH,
      d1HouseOrdinal: formatOrdinal(jupJunToNovH),
      dateIst: '26 Jun, 05:43',
      focus: 'Home base, foundations & core stability'
    },
    {
      planet: 'Saturn',
      rashiEntered: 'Pisces',
      d1House: satPiscesH,
      d1HouseOrdinal: formatOrdinal(satPiscesH),
      dateIst: '20 Oct, 06:05',
      focus: 'Consolidation, networks & committed gains'
    },
    {
      planet: 'Jupiter',
      rashiEntered: 'Virgo',
      d1House: jupNovOnwardH,
      d1HouseOrdinal: formatOrdinal(jupNovOnwardH),
      dateIst: '26 Nov, 19:17',
      focus: 'Study, creative output & strategic clarity'
    }
  ];

  const yearGlanceThemes = `As a ${lagnaRow.d1Rashi} Lagna with ${moonRow.d1Rashi} Moon (${nakInfo.name} Pada ${pada}), focus on ${formatOrdinal(jupJanToJunH)}-house execution until June, strengthen your ${formatOrdinal(jupJunToNovH)}-house foundation from 26 June, and expand your ${formatOrdinal(jupNovOnwardH)}-house initiatives from 26 November.`;

  const yearGlanceCards: Array<{ title: LifeDomainKey; text: string }> = [
    {
      title: 'Health',
      text: `Keep sleep, hydration and workload balanced—especially between June and October when Saturn visits your ${formatOrdinal(satAriesH)} house.`
    },
    {
      title: 'Relationships',
      text: `Your ${moonRow.d1Rashi} Moon in the ${formatOrdinal(moonRow.d1House)} sets the emotional tone. Use calm direct dialogue around ${FULL_MONTHS[9]} when Mars activates your ${formatOrdinal(marsScorpioH)} house.`
    },
    {
      title: 'Career',
      text: `Natal Mercury in your ${formatOrdinal(mercuryRow.d1House)} rewards clear documentation. Build momentum in March–May and follow up with key contacts after 20 October.`
    },
    {
      title: 'Education',
      text: `Use Jupiter’s ${formatOrdinal(jupJanToJunH)}-house transit in the first half for hands-on practice, then deepen study as Jupiter moves to your ${formatOrdinal(jupNovOnwardH)} on 26 November.`
    },
    {
      title: 'Travel',
      text: `Plan short purposeful trips from late January through June. Double-check documentation when Rahu crosses your ${formatOrdinal(rahuTransitHouse)} house.`
    },
    {
      title: 'Vehicle Purchase',
      text: `Evaluate total cost, insurance and service history steadily; Late June onward aligns well with Jupiter energizing your ${formatOrdinal(jupJunToNovH)} house.`
    }
  ];

  const timingMapSummaries = [
    {
      title: 'Career and money',
      text: `Strongest visibility opens when personal planets cross your ${formatOrdinal(getHouseNumber(10, ascRashiIndex))} and ${formatOrdinal(getHouseNumber(11, ascRashiIndex))} houses. Compare full contractual terms before committing and use late October to reconnect.`
    },
    {
      title: 'Relationships and family',
      text: `Your ${moonRow.d1Rashi} Moon responds best to steady transparency. Make intentional space for personal conversations around mid-year and clarify expectations in October.`
    },
    {
      title: 'Education and personal growth',
      text: `Develop a practical skill in the first half during Jupiter’s ${formatOrdinal(jupJanToJunH)}-house phase, then build a concrete deliverable as Jupiter reaches your ${formatOrdinal(jupNovOnwardH)} on 26 November.`
    }
  ];

  const now = new Date();
  const refDigits = String(now.getTime()).slice(-6);
  const firstNameUpper = (input.fullName.trim().split(/\s+/)[0] || 'CLIENT').toUpperCase();

  return {
    fullName: input.fullName.trim(),
    firstNameUpper,
    email: input.email.trim(),
    phone: input.phone.trim(),
    birthDateIso: input.birthDate,
    birthDateDisplay: formatBirthDateHuman(input.birthDate),
    birthTimeRaw: input.birthTime,
    birthTimeDisplay: `${format12HourTime(input.birthTime)} ${place.tzShort}`,
    birthPlaceDisplay: place.label,
    referenceCode: `AG-VP27-${refDigits}`,
    demoTxnId: `DEMO-TRIAL-${refDigits}`,
    generatedAtFormatted: now.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }),
    lagna: lagnaRow,
    moon: moonRow,
    nakshatraName: nakInfo.name,
    nakshatraPada: pada,
    nakshatraLord: nakInfo.lord,
    placements,
    d9BoundaryNote: buildD9BoundaryNote(lagnaSid, ascD9RashiIndex),
    yearGlanceThemes,
    yearGlanceCards,
    timingMapSummaries,
    monthlyReadings,
    majorShifts,
    rahuTransitHouse,
    ketuTransitHouse
  };
}
