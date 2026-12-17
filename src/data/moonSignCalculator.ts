import { getZodiacProfile, ZodiacHoroscopeProfile, ZodiacId } from './horoscopeData';

export interface BirthCityPreset {
  id: string;
  label: string;
  timezoneLabel: string;
  utcOffsetMinutes: number;
  keywords?: string;
}

export const BIRTH_CITY_PRESETS: BirthCityPreset[] = [
  { id: 'delhi', label: 'New Delhi / NCR, India', timezoneLabel: 'IST (UTC+5:30)', utcOffsetMinutes: 330, keywords: 'noida gurgaon ghaziabad faridabad indirapuram' },
  { id: 'mumbai', label: 'Mumbai, Maharashtra', timezoneLabel: 'IST (UTC+5:30)', utcOffsetMinutes: 330, keywords: 'pune thane nagpur nashik' },
  { id: 'bengaluru', label: 'Bengaluru, Karnataka', timezoneLabel: 'IST (UTC+5:30)', utcOffsetMinutes: 330, keywords: 'bangalore mysore mangalore' },
  { id: 'hyderabad', label: 'Hyderabad, Telangana', timezoneLabel: 'IST (UTC+5:30)', utcOffsetMinutes: 330, keywords: 'secunderabad warangal' },
  { id: 'chennai', label: 'Chennai, Tamil Nadu', timezoneLabel: 'IST (UTC+5:30)', utcOffsetMinutes: 330, keywords: 'madurai coimbatore trichy' },
  { id: 'kolkata', label: 'Kolkata, West Bengal', timezoneLabel: 'IST (UTC+5:30)', utcOffsetMinutes: 330, keywords: 'howrah siliguri durgapur' },
  { id: 'ahmedabad', label: 'Ahmedabad, Gujarat', timezoneLabel: 'IST (UTC+5:30)', utcOffsetMinutes: 330, keywords: 'surat vadodara rajkot' },
  { id: 'jaipur', label: 'Jaipur, Rajasthan', timezoneLabel: 'IST (UTC+5:30)', utcOffsetMinutes: 330, keywords: 'udaipur jodhpur kota' },
  { id: 'lucknow', label: 'Lucknow, Uttar Pradesh', timezoneLabel: 'IST (UTC+5:30)', utcOffsetMinutes: 330, keywords: 'kanpur varanasi prayagraj agra' },
  { id: 'chandigarh', label: 'Chandigarh / Punjab', timezoneLabel: 'IST (UTC+5:30)', utcOffsetMinutes: 330, keywords: 'ludhiana amritsar jalandhar mohali' },
  { id: 'dubai', label: 'Dubai / Abu Dhabi, UAE', timezoneLabel: 'GST (UTC+4:00)', utcOffsetMinutes: 240, keywords: 'sharjah middle east' },
  { id: 'singapore', label: 'Singapore', timezoneLabel: 'SGT (UTC+8:00)', utcOffsetMinutes: 480, keywords: 'asia' },
  { id: 'london', label: 'London, United Kingdom', timezoneLabel: 'GMT (UTC+0:00)', utcOffsetMinutes: 0, keywords: 'uk manchester birmingham' },
  { id: 'newyork', label: 'New York, USA', timezoneLabel: 'EST (UTC-5:00)', utcOffsetMinutes: -300, keywords: 'new jersey boston washington east coast' },
  { id: 'toronto', label: 'Toronto, Canada', timezoneLabel: 'EST (UTC-5:00)', utcOffsetMinutes: -300, keywords: 'ontario mississauga brampton' },
  { id: 'losangeles', label: 'Los Angeles / SF, USA', timezoneLabel: 'PST (UTC-8:00)', utcOffsetMinutes: -480, keywords: 'california seattle silicon valley' },
  { id: 'sydney', label: 'Sydney / Melbourne, Australia', timezoneLabel: 'AEST (UTC+10:00)', utcOffsetMinutes: 600, keywords: 'brisbane perth' }
];

export interface NamaksharEntry {
  rashiId: ZodiacId;
  syllables: string[];
}

export const NAMAKSHAR_LOOKUP: NamaksharEntry[] = [
  { rashiId: 'aries', syllables: ['Chu', 'Che', 'Cho', 'La', 'Li', 'Lu', 'Le', 'Lo', 'A'] },
  { rashiId: 'taurus', syllables: ['I', 'U', 'E', 'O', 'Va', 'Vi', 'Vu', 'Ve', 'Vo'] },
  { rashiId: 'gemini', syllables: ['Ka', 'Ki', 'Ku', 'Gha', 'Chha', 'Ke', 'Ko', 'Ha'] },
  { rashiId: 'cancer', syllables: ['Hi', 'Hu', 'He', 'Ho', 'Da', 'Di', 'Du', 'De', 'Do'] },
  { rashiId: 'leo', syllables: ['Ma', 'Mi', 'Mu', 'Me', 'Mo', 'Ta', 'Ti', 'Tu', 'Te'] },
  { rashiId: 'virgo', syllables: ['To', 'Pa', 'Pi', 'Pu', 'Sha', 'Na', 'Tha', 'Pe', 'Po'] },
  { rashiId: 'libra', syllables: ['Ra', 'Ri', 'Ru', 'Re', 'Ro', 'Ta', 'Ti', 'Tu', 'Te'] },
  { rashiId: 'scorpio', syllables: ['To', 'Na', 'Ni', 'Nu', 'Ne', 'No', 'Ya', 'Yi', 'Yu'] },
  { rashiId: 'sagittarius', syllables: ['Ye', 'Yo', 'Bha', 'Bhi', 'Bhu', 'Dha', 'Pha', 'Bhe'] },
  { rashiId: 'capricorn', syllables: ['Bho', 'Ja', 'Ji', 'Khi', 'Khu', 'Khe', 'Kho', 'Ga', 'Gi'] },
  { rashiId: 'aquarius', syllables: ['Gu', 'Ge', 'Go', 'Sa', 'Si', 'Su', 'Se', 'So', 'Da'] },
  { rashiId: 'pisces', syllables: ['Di', 'Du', 'Tha', 'Jha', 'De', 'Do', 'Cha', 'Chi'] }
];

const RASHI_ORDER: ZodiacId[] = [
  'aries',
  'taurus',
  'gemini',
  'cancer',
  'leo',
  'virgo',
  'libra',
  'scorpio',
  'sagittarius',
  'capricorn',
  'aquarius',
  'pisces'
];

const NAKSHATRA_NAMES = [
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
  'Moola',
  'Purva Ashadha',
  'Uttara Ashadha',
  'Shravana',
  'Dhanishta',
  'Shatabhisha',
  'Purva Bhadrapada',
  'Uttara Bhadrapada',
  'Revati'
];

// Standard 108 Pada syllables matching Vimshottari / Avakahada Chakra
const PADA_SYLLABLES = [
  'Chu', 'Che', 'Cho', 'La', // Ashwini
  'Li', 'Lu', 'Le', 'Lo', // Bharani
  'A', 'I', 'U', 'E', // Krittika
  'O', 'Va', 'Vi', 'Vu', // Rohini
  'Ve', 'Vo', 'Ka', 'Ki', // Mrigashira
  'Ku', 'Gha', 'Nga', 'Chha', // Ardra
  'Ke', 'Ko', 'Ha', 'Hi', // Punarvasu
  'Hu', 'He', 'Ho', 'Da', // Pushya
  'Di', 'Du', 'De', 'Do', // Ashlesha
  'Ma', 'Mi', 'Mu', 'Me', // Magha
  'Mo', 'Ta', 'Ti', 'Tu', // P Phalguni
  'Te', 'To', 'Pa', 'Pi', // U Phalguni
  'Pu', 'Sha', 'Na', 'Tha', // Hasta
  'Pe', 'Po', 'Ra', 'Ri', // Chitra
  'Ru', 'Re', 'Ro', 'Ta', // Swati
  'Ti', 'Tu', 'Te', 'To', // Vishakha
  'Na', 'Ni', 'Nu', 'Ne', // Anuradha
  'No', 'Ya', 'Yi', 'Yu', // Jyeshtha
  'Ye', 'Yo', 'Bha', 'Bhi', // Moola
  'Bhu', 'Dha', 'Pha', 'Dha', // P Ashadha
  'Bhe', 'Bho', 'Ja', 'Ji', // U Ashadha
  'Khi', 'Khu', 'Khe', 'Kho', // Shravana
  'Ga', 'Gi', 'Gu', 'Ge', // Dhanishta
  'Go', 'Sa', 'Si', 'Su', // Shatabhisha
  'Se', 'So', 'Da', 'Di', // P Bhadrapada
  'Du', 'Tha', 'Jha', 'Nya', // U Bhadrapada
  'De', 'Do', 'Cha', 'Chi' // Revati
];

export interface MoonSignCalculationResult {
  profile: ZodiacHoroscopeProfile;
  rashiIndex: number;
  siderealLongitude: number;
  degreeInSign: number;
  degreeInSignFormatted: string;
  nakshatraIndex: number;
  nakshatraName: string;
  pada: number;
  namakshar: string;
  ayanamsaDeg: number;
  ayanamsaFormatted: string;
  isNearCusp: boolean;
}

function norm360(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

function rad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function formatDms(degFloat: number): string {
  const whole = Math.floor(degFloat);
  const minsFloat = (degFloat - whole) * 60;
  const mins = Math.floor(minsFloat);
  const secs = Math.round((minsFloat - mins) * 60);
  if (secs === 60) {
    return `${whole}° ${String(mins + 1).padStart(2, '0')}′ 00″`;
  }
  return `${whole}° ${String(mins).padStart(2, '0')}′ ${String(secs).padStart(2, '0')}″`;
}

export function calculateMoonSign(input: {
  birthDate: string;
  birthTime: string;
  utcOffsetMinutes: number;
}): MoonSignCalculationResult | null {
  const dateParts = input.birthDate.split('-').map(Number);
  if (dateParts.length !== 3 || dateParts.some(Number.isNaN)) {
    return null;
  }
  const [year, month, day] = dateParts;
  if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }

  const timeParts = (input.birthTime || '12:00').split(':').map(Number);
  const hour = Number.isNaN(timeParts[0]) ? 12 : timeParts[0];
  const minute = Number.isNaN(timeParts[1]) ? 0 : timeParts[1];

  const utcMs =
    Date.UTC(year, month - 1, day, hour, minute, 0) - input.utcOffsetMinutes * 60 * 1000;
  const jd = utcMs / 86400000 + 2440587.5;
  const T = (jd - 2451545.0) / 36525.0;

  // Tropical Moon Mean & Principal Perturbations (Meeus Ch. 47 simplified high precision)
  const Lp = norm360(
    218.3164477 +
      481267.88123421 * T -
      0.0015786 * T * T +
      (T * T * T) / 538841 -
      (T * T * T * T) / 65194000
  );
  const D = norm360(
    297.8501921 +
      445267.1114034 * T -
      0.0018819 * T * T +
      (T * T * T) / 545868 -
      (T * T * T * T) / 113065000
  );
  const M = norm360(357.5291092 + 35999.0502909 * T - 0.0001536 * T * T + (T * T * T) / 24490000);
  const Mp = norm360(
    134.9633964 +
      477198.8675055 * T +
      0.0087414 * T * T +
      (T * T * T) / 69699 -
      (T * T * T * T) / 14712000
  );
  const F = norm360(
    93.272095 +
      483202.0175233 * T -
      0.0036539 * T * T -
      (T * T * T) / 3526000 +
      (T * T * T * T) / 863310000
  );

  const dLon =
    6.288774 * Math.sin(rad(Mp)) +
    1.274027 * Math.sin(rad(2 * D - Mp)) +
    0.658314 * Math.sin(rad(2 * D)) +
    0.213618 * Math.sin(rad(2 * Mp)) -
    0.185116 * Math.sin(rad(M)) -
    0.114332 * Math.sin(rad(2 * F)) +
    0.058793 * Math.sin(rad(2 * D - 2 * Mp)) +
    0.057066 * Math.sin(rad(2 * D - M - Mp)) +
    0.053322 * Math.sin(rad(2 * D + Mp)) +
    0.045758 * Math.sin(rad(2 * D - M)) -
    0.040923 * Math.sin(rad(M - Mp)) -
    0.03472 * Math.sin(rad(D)) -
    0.030383 * Math.sin(rad(M + Mp)) +
    0.015327 * Math.sin(rad(2 * D - 2 * F)) -
    0.012528 * Math.sin(rad(Mp + 2 * F)) +
    0.01098 * Math.sin(rad(Mp - 2 * F));

  const tropicalMoon = norm360(Lp + dLon);

  // Chitrapaksha / Lahiri Ayanamsa (~23.854° at J2000, rate 50.290966"/yr)
  const yearsSinceJ2000 = (jd - 2451545.0) / 365.2425;
  const ayanamsaDeg = 23.85472 + yearsSinceJ2000 * (50.290966 / 3600);
  const siderealLongitude = norm360(tropicalMoon - ayanamsaDeg);

  const rashiIndex = Math.floor(siderealLongitude / 30) % 12;
  const degreeInSign = siderealLongitude % 30;
  const nakshatraSpan = 360 / 27; // 13.3333°
  const nakshatraIndex = Math.floor(siderealLongitude / nakshatraSpan) % 27;
  const degIntoNakshatra = siderealLongitude - nakshatraIndex * nakshatraSpan;
  const pada = Math.min(4, Math.floor(degIntoNakshatra / (nakshatraSpan / 4)) + 1);
  const padaGlobalIdx = nakshatraIndex * 4 + (pada - 1);

  const profile = getZodiacProfile(RASHI_ORDER[rashiIndex]);
  const isNearCusp = degreeInSign < 1.2 || degreeInSign > 28.8;

  return {
    profile,
    rashiIndex,
    siderealLongitude,
    degreeInSign,
    degreeInSignFormatted: formatDms(degreeInSign),
    nakshatraIndex,
    nakshatraName: NAKSHATRA_NAMES[nakshatraIndex],
    pada,
    namakshar: PADA_SYLLABLES[padaGlobalIdx] || profile.moonSyllables.split(',')[0],
    ayanamsaDeg,
    ayanamsaFormatted: formatDms(ayanamsaDeg),
    isNearCusp
  };
}
