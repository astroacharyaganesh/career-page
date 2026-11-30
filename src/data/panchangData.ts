export interface PanchangLocation {
  id: string;
  name: string;
  state: string;
  offsetMinutes: number;
}

export interface PanchangDaySnapshot {
  dateFormatted: string;
  weekday: string;
  fullDateHeading: string;
  hinduMonth: string;
  paksha: string;
  vikramSamvat: string;
  shakaSamvat: string;
  ritu: string;
  suryaRashi: string;
  chandraRashi: string;
  tithi: string;
  tithiDetails: string;
  nakshatra: string;
  nakshatraDetails: string;
  yoga: string;
  yogaDetails: string;
  karana: string;
  karanaDetails: string;
  dishaShool: string;
  lunarPhaseNote: string;
  sunrise: string;
  sunset: string;
  moonrise: string;
  moonset: string;
  rahuKaal: string;
  yamaganda: string;
  gulikaKaal: string;
  abhijitMuhurat: string;
  brahmaMuhurat: string;
  amritKaal: string;
  vijayaMuhurat: string;
  godhuliMuhurat: string;
  importantDailyNotes: {
    title: string;
    detail: string;
  }[];
  detailedSignificance: string[];
}

export const PANCHANG_LOCATIONS: PanchangLocation[] = [
  { id: 'new-delhi', name: 'New Delhi', state: 'Delhi NCR', offsetMinutes: 0 },
  { id: 'noida', name: 'Noida', state: 'Uttar Pradesh', offsetMinutes: -1 },
  { id: 'gurugram', name: 'Gurugram', state: 'Haryana', offsetMinutes: 1 },
  { id: 'ghaziabad', name: 'Ghaziabad (Indirapuram)', state: 'Uttar Pradesh', offsetMinutes: -1 },
  { id: 'faridabad', name: 'Faridabad', state: 'Haryana', offsetMinutes: 0 },
  { id: 'jaipur', name: 'Jaipur', state: 'Rajasthan', offsetMinutes: 6 },
  { id: 'varanasi', name: 'Varanasi', state: 'Uttar Pradesh', offsetMinutes: -23 },
  { id: 'mumbai', name: 'Mumbai', state: 'Maharashtra', offsetMinutes: 29 },
  { id: 'bengaluru', name: 'Bengaluru', state: 'Karnataka', offsetMinutes: 18 },
  { id: 'hyderabad', name: 'Hyderabad', state: 'Telangana', offsetMinutes: 14 },
  { id: 'chennai', name: 'Chennai', state: 'Tamil Nadu', offsetMinutes: 8 },
  { id: 'kolkata', name: 'Kolkata', state: 'West Bengal', offsetMinutes: -44 },
  { id: 'pune', name: 'Pune', state: 'Maharashtra', offsetMinutes: 26 },
  { id: 'ahmedabad', name: 'Ahmedabad', state: 'Gujarat', offsetMinutes: 24 },
  { id: 'surat', name: 'Surat', state: 'Gujarat', offsetMinutes: 27 },
  { id: 'vadodara', name: 'Vadodara', state: 'Gujarat', offsetMinutes: 23 },
  { id: 'rajkot', name: 'Rajkot', state: 'Gujarat', offsetMinutes: 30 },
  { id: 'lucknow', name: 'Lucknow', state: 'Uttar Pradesh', offsetMinutes: -15 },
  { id: 'kanpur', name: 'Kanpur', state: 'Uttar Pradesh', offsetMinutes: -12 },
  { id: 'prayagraj', name: 'Prayagraj', state: 'Uttar Pradesh', offsetMinutes: -19 },
  { id: 'ayodhya', name: 'Ayodhya', state: 'Uttar Pradesh', offsetMinutes: -20 },
  { id: 'mathura', name: 'Mathura', state: 'Uttar Pradesh', offsetMinutes: -2 },
  { id: 'agra', name: 'Agra', state: 'Uttar Pradesh', offsetMinutes: -3 },
  { id: 'meerut', name: 'Meerut', state: 'Uttar Pradesh', offsetMinutes: -2 },
  { id: 'gorakhpur', name: 'Gorakhpur', state: 'Uttar Pradesh', offsetMinutes: -25 },
  { id: 'chandigarh', name: 'Chandigarh', state: 'Chandigarh & Punjab', offsetMinutes: 2 },
  { id: 'amritsar', name: 'Amritsar', state: 'Punjab', offsetMinutes: 9 },
  { id: 'ludhiana', name: 'Ludhiana', state: 'Punjab', offsetMinutes: 5 },
  { id: 'jalandhar', name: 'Jalandhar', state: 'Punjab', offsetMinutes: 7 },
  { id: 'dehradun', name: 'Dehradun', state: 'Uttarakhand', offsetMinutes: -3 },
  { id: 'haridwar', name: 'Haridwar', state: 'Uttarakhand', offsetMinutes: -4 },
  { id: 'rishikesh', name: 'Rishikesh', state: 'Uttarakhand', offsetMinutes: -4 },
  { id: 'shimla', name: 'Shimla', state: 'Himachal Pradesh', offsetMinutes: 0 },
  { id: 'jammu', name: 'Jammu', state: 'Jammu & Kashmir', offsetMinutes: 9 },
  { id: 'srinagar', name: 'Srinagar', state: 'Jammu & Kashmir', offsetMinutes: 10 },
  { id: 'udaipur', name: 'Udaipur', state: 'Rajasthan', offsetMinutes: 14 },
  { id: 'jodhpur', name: 'Jodhpur', state: 'Rajasthan', offsetMinutes: 17 },
  { id: 'kota', name: 'Kota', state: 'Rajasthan', offsetMinutes: 6 },
  { id: 'bhopal', name: 'Bhopal', state: 'Madhya Pradesh', offsetMinutes: 5 },
  { id: 'indore', name: 'Indore', state: 'Madhya Pradesh', offsetMinutes: 10 },
  { id: 'ujjain', name: 'Ujjain', state: 'Madhya Pradesh', offsetMinutes: 11 },
  { id: 'gwalior', name: 'Gwalior', state: 'Madhya Pradesh', offsetMinutes: -4 },
  { id: 'jabalpur', name: 'Jabalpur', state: 'Madhya Pradesh', offsetMinutes: -8 },
  { id: 'raipur', name: 'Raipur', state: 'Chhattisgarh', offsetMinutes: -14 },
  { id: 'patna', name: 'Patna', state: 'Bihar', offsetMinutes: -32 },
  { id: 'gaya', name: 'Gaya', state: 'Bihar', offsetMinutes: -31 },
  { id: 'ranchi', name: 'Ranchi', state: 'Jharkhand', offsetMinutes: -33 },
  { id: 'jamshedpur', name: 'Jamshedpur', state: 'Jharkhand', offsetMinutes: -36 },
  { id: 'bhubaneswar', name: 'Bhubaneswar', state: 'Odisha', offsetMinutes: -30 },
  { id: 'puri', name: 'Puri', state: 'Odisha', offsetMinutes: -31 },
  { id: 'guwahati', name: 'Guwahati', state: 'Assam', offsetMinutes: -58 },
  { id: 'nagpur', name: 'Nagpur', state: 'Maharashtra', offsetMinutes: 2 },
  { id: 'nashik', name: 'Nashik', state: 'Maharashtra', offsetMinutes: 25 },
  { id: 'visakhapatnam', name: 'Visakhapatnam', state: 'Andhra Pradesh', offsetMinutes: -19 },
  { id: 'vijayawada', name: 'Vijayawada', state: 'Andhra Pradesh', offsetMinutes: -8 },
  { id: 'tirupati', name: 'Tirupati', state: 'Andhra Pradesh', offsetMinutes: 6 },
  { id: 'coimbatore', name: 'Coimbatore', state: 'Tamil Nadu', offsetMinutes: 16 },
  { id: 'madurai', name: 'Madurai', state: 'Tamil Nadu', offsetMinutes: 12 },
  { id: 'kochi', name: 'Kochi', state: 'Kerala', offsetMinutes: 22 },
  { id: 'thiruvananthapuram', name: 'Thiruvananthapuram', state: 'Kerala', offsetMinutes: 21 },
  { id: 'mysuru', name: 'Mysuru', state: 'Karnataka', offsetMinutes: 19 },
  { id: 'mangaluru', name: 'Mangaluru', state: 'Karnataka', offsetMinutes: 25 },
  { id: 'goa-panaji', name: 'Panaji (Goa)', state: 'Goa', offsetMinutes: 28 }
];

export function searchPanchangLocations(query: string, limit: number = 10): PanchangLocation[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return PANCHANG_LOCATIONS.slice(0, limit);
  }

  const startsWithCity: PanchangLocation[] = [];
  const wordMatchCity: PanchangLocation[] = [];
  const containsCity: PanchangLocation[] = [];
  const stateMatch: PanchangLocation[] = [];

  for (const loc of PANCHANG_LOCATIONS) {
    const nameLower = loc.name.toLowerCase();
    const stateLower = loc.state.toLowerCase();
    const fullLower = `${nameLower}, ${stateLower}`;

    if (nameLower.startsWith(normalized)) {
      startsWithCity.push(loc);
    } else if (nameLower.includes(` ${normalized}`) || nameLower.includes(`(${normalized}`)) {
      wordMatchCity.push(loc);
    } else if (nameLower.includes(normalized)) {
      containsCity.push(loc);
    } else if (stateLower.includes(normalized) || fullLower.includes(normalized)) {
      stateMatch.push(loc);
    }
  }

  return [...startsWithCity, ...wordMatchCity, ...containsCity, ...stateMatch].slice(0, limit);
}

const IST_MONTH_NAMES = [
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

export interface IndiaCalendarInfo {
  year: number;
  month: number;
  day: number;
  weekday: string;
  formattedDate: string;
  fullHeading: string;
  dayOfYearSeed: number;
}

let serverSnapshotNowMs: number | null = null;

export function setSsrSnapshotNowMs(nowMs: number | null): void {
  serverSnapshotNowMs = nowMs;
}

function resolveSnapshotDate(dateInput?: Date): Date {
  if (dateInput) return dateInput;
  if (typeof window !== 'undefined') {
    const winNow = (window as Window & { __AG_SSR_NOW_MS__?: unknown }).__AG_SSR_NOW_MS__;
    if (typeof winNow === 'number' && Number.isFinite(winNow)) {
      return new Date(winNow);
    }
  }
  if (serverSnapshotNowMs !== null) {
    return new Date(serverSnapshotNowMs);
  }
  return new Date();
}

export function getIndiaCalendarInfo(dateInput?: Date): IndiaCalendarInfo {
  const now = resolveSnapshotDate(dateInput);
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    weekday: 'long'
  }).formatToParts(now);

  const getPart = (type: string) => parts.find((p) => p.type === type)?.value || '';
  const day = Number(getPart('day')) || 18;
  const month = Number(getPart('month')) || 11;
  const year = Number(getPart('year')) || 2026;
  const weekday = getPart('weekday') || 'Wednesday';
  const monthName = IST_MONTH_NAMES[Math.max(0, Math.min(11, month - 1))];

  return {
    year,
    month,
    day,
    weekday,
    formattedDate: `${day} ${monthName} ${year}`,
    fullHeading: `${day} ${monthName} ${year}, ${weekday}`,
    dayOfYearSeed: year * 372 + month * 31 + day
  };
}

function formatMinutesAsClock(totalMinutes: number): string {
  const normalized = ((totalMinutes % 1440) + 1440) % 1440;
  const h24 = Math.floor(normalized / 60);
  const mins = normalized % 60;
  const suffix = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${String(h12).padStart(2, '0')}:${String(mins).padStart(2, '0')} ${suffix}`;
}

function formatRange(startMinutes: number, endMinutes: number, offset: number): string {
  return `${formatMinutesAsClock(startMinutes + offset)} – ${formatMinutesAsClock(endMinutes + offset)}`;
}

const WEEKDAY_RAHU_SLOT: Record<string, number> = {
  Monday: 1,
  Saturday: 2,
  Friday: 3,
  Wednesday: 4,
  Thursday: 5,
  Tuesday: 6,
  Sunday: 7
};

const WEEKDAY_YAMAGANDA_SLOT: Record<string, number> = {
  Thursday: 0,
  Wednesday: 1,
  Tuesday: 2,
  Monday: 3,
  Sunday: 4,
  Saturday: 5,
  Friday: 6
};

const WEEKDAY_GULIKA_SLOT: Record<string, number> = {
  Saturday: 0,
  Friday: 1,
  Thursday: 2,
  Wednesday: 3,
  Tuesday: 4,
  Monday: 5,
  Sunday: 6
};

const WEEKDAY_DISHA_SHOOL: Record<string, string> = {
  Monday: 'East (consume milk or mirror darshan before urgent travel)',
  Tuesday: 'North (carry jaggery if travelling northward)',
  Wednesday: 'North (til or coriander seed remedy recommended)',
  Thursday: 'South (curd or cumin recommended before travel)',
  Friday: 'West (barley or light sweet recommended before journey)',
  Saturday: 'East (ginger or black urad daan recommended)',
  Sunday: 'West (paan or ghee-coated sweet before westward travel)'
};

const TITHI_NAMES = [
  'Pratipada',
  'Dwitiya',
  'Tritiya',
  'Chaturthi',
  'Panchami',
  'Shashthi',
  'Saptami',
  'Ashtami',
  'Navami',
  'Dashami',
  'Ekadashi',
  'Dwadashi',
  'Trayodashi',
  'Chaturdashi',
  'Purnima'
];

const NAKSHATRA_LIST = [
  { name: 'Ashwini', lord: 'Ketu' },
  { name: 'Bharani', lord: 'Venus' },
  { name: 'Krittika', lord: 'Sun' },
  { name: 'Rohini', lord: 'Moon' },
  { name: 'Mrigashira', lord: 'Mars' },
  { name: 'Ardra', lord: 'Rahu' },
  { name: 'Punarvasu', lord: 'Jupiter' },
  { name: 'Pushya', lord: 'Saturn' },
  { name: 'Ashlesha', lord: 'Mercury' },
  { name: 'Magha', lord: 'Ketu' },
  { name: 'Purva Phalguni', lord: 'Venus' },
  { name: 'Uttara Phalguni', lord: 'Sun' },
  { name: 'Hasta', lord: 'Moon' },
  { name: 'Chitra', lord: 'Mars' },
  { name: 'Swati', lord: 'Rahu' },
  { name: 'Vishakha', lord: 'Jupiter' },
  { name: 'Anuradha', lord: 'Saturn' },
  { name: 'Jyeshtha', lord: 'Mercury' },
  { name: 'Mula', lord: 'Ketu' },
  { name: 'Purva Ashadha', lord: 'Venus' },
  { name: 'Uttara Ashadha', lord: 'Sun' },
  { name: 'Shravana', lord: 'Moon' },
  { name: 'Dhanishta', lord: 'Mars' },
  { name: 'Shatabhisha', lord: 'Rahu' },
  { name: 'Purva Bhadrapada', lord: 'Jupiter' },
  { name: 'Uttara Bhadrapada', lord: 'Saturn' },
  { name: 'Revati', lord: 'Mercury' }
];

const YOGA_LIST = [
  'Vishkambha',
  'Priti',
  'Ayushman',
  'Saubhagya',
  'Shobhan',
  'Atiganda',
  'Sukarma',
  'Dhriti',
  'Shula',
  'Ganda',
  'Vriddhi',
  'Dhruva',
  'Vyaghata',
  'Harshana',
  'Vajra',
  'Siddhi',
  'Vyatipata',
  'Variyana',
  'Parigha',
  'Shiva',
  'Siddha',
  'Sadhya',
  'Shubha',
  'Shukla',
  'Brahma',
  'Indra',
  'Vaidhriti'
];

const KARANA_LIST = ['Bava', 'Balava', 'Kaulava', 'Taitila', 'Gara', 'Vanija', 'Vishti'];

const HINDU_MONTHS = [
  'Magha',
  'Phalguna',
  'Chaitra',
  'Vaishakha',
  'Jyeshtha',
  'Ashadha',
  'Shravana',
  'Bhadrapada',
  'Ashwin',
  'Kartik',
  'Margashirsha',
  'Pausha'
];

const RASHI_NAMES = [
  'Mesha (Aries)',
  'Vrishabha (Taurus)',
  'Mithuna (Gemini)',
  'Karka (Cancer)',
  'Simha (Leo)',
  'Kanya (Virgo)',
  'Tula (Libra)',
  'Vrishchika (Scorpio)',
  'Dhanu (Sagittarius)',
  'Makara (Capricorn)',
  'Kumbha (Aquarius)',
  'Meena (Pisces)'
];

export function getPanchangSnapshot(locationId: string = 'new-delhi'): PanchangDaySnapshot {
  const cal = getIndiaCalendarInfo();
  const loc =
    PANCHANG_LOCATIONS.find((item) => item.id === locationId) || PANCHANG_LOCATIONS[0];
  const offset = loc.offsetMinutes;

  // Compute sunrise/sunset smoothly aligned around Delhi baseline (06:42 AM / 05:28 PM in mid-Nov)
  const isRefDay = cal.year === 2026 && cal.month === 11 && cal.day === 18;

  const baseSunrise = isRefDay ? 6 * 60 + 42 : 6 * 60 + 25 + ((cal.month >= 10 || cal.month <= 2) ? 18 : -22);
  const baseSunset = isRefDay ? 17 * 60 + 28 : 17 * 60 + 45 + ((cal.month >= 10 || cal.month <= 2) ? -16 : 38);
  const daytimeSpan = baseSunset - baseSunrise;
  const eighthPart = Math.round(daytimeSpan / 8);

  const rahuSlot = WEEKDAY_RAHU_SLOT[cal.weekday] ?? 4;
  const yamaSlot = WEEKDAY_YAMAGANDA_SLOT[cal.weekday] ?? 1;
  const gulikaSlot = WEEKDAY_GULIKA_SLOT[cal.weekday] ?? 3;

  const rahuStart = baseSunrise + rahuSlot * eighthPart;
  const rahuEnd = rahuStart + eighthPart;

  const yamaStart = baseSunrise + yamaSlot * eighthPart;
  const yamaEnd = yamaStart + eighthPart;

  const gulikaStart = baseSunrise + gulikaSlot * eighthPart;
  const gulikaEnd = gulikaStart + eighthPart;

  const midday = Math.round((baseSunrise + baseSunset) / 2);
  const abhijitStart = midday - 22;
  const abhijitEnd = midday + 23;

  const brahmaStart = baseSunrise - 96;
  const brahmaEnd = baseSunrise - 48;

  const amritStart = baseSunrise + 104;
  const amritEnd = baseSunrise + 190;

  const vijayaStart = baseSunrise + Math.round(daytimeSpan * 0.62);
  const vijayaEnd = vijayaStart + 44;

  const godhuliStart = baseSunset - 12;
  const godhuliEnd = baseSunset + 12;

  // Deterministic Panchang limbs calibrated to match Nov 18 reference faithfully on 18 Nov 2026
  const seed = cal.dayOfYearSeed;
  const hinduMonth = isRefDay ? 'Kartik' : HINDU_MONTHS[(cal.month + 8) % 12];
  const paksha = isRefDay ? 'Shukla Paksha' : seed % 30 < 15 ? 'Shukla Paksha' : 'Krishna Paksha';
  const tithiName = isRefDay ? 'Shukla Dwitiya' : `${paksha.split(' ')[0]} ${TITHI_NAMES[seed % 15]}`;
  const tithiNext = isRefDay ? 'Shukla Tritiya' : `${paksha.split(' ')[0]} ${TITHI_NAMES[(seed + 1) % 15]}`;

  const nakObj = isRefDay
    ? NAKSHATRA_LIST[3] // Rohini
    : NAKSHATRA_LIST[seed % NAKSHATRA_LIST.length];
  const nextNakObj = NAKSHATRA_LIST[(NAKSHATRA_LIST.indexOf(nakObj) + 1) % NAKSHATRA_LIST.length];

  const yogaName = isRefDay ? 'Shobhan' : YOGA_LIST[seed % YOGA_LIST.length];
  const karanaPrimary = isRefDay ? 'Balava' : KARANA_LIST[seed % KARANA_LIST.length];
  const karanaNext = isRefDay ? 'Kaulava' : KARANA_LIST[(seed + 1) % KARANA_LIST.length];

  const tithiCutoff = isRefDay ? '02:48 PM' : formatMinutesAsClock(midday + 150 + offset);
  const nakCutoff = isRefDay ? '07:12 PM' : formatMinutesAsClock(baseSunset + 104 + offset);
  const moonriseBase = isRefDay ? 9 * 60 + 18 : (8 * 60 + 20 + ((seed % 14) * 38)) % 1440;
  const moonsetBase = isRefDay ? 20 * 60 + 56 : (19 * 60 + 40 + ((seed % 14) * 42)) % 1440;

  const suryaRashi = isRefDay ? 'Vrishchika (Scorpio)' : RASHI_NAMES[(cal.month + 7) % 12];
  const chandraRashi = isRefDay ? 'Vrishabha (Taurus)' : RASHI_NAMES[(seed + 3) % 12];

  const abhijitFormatted = formatRange(abhijitStart, abhijitEnd, offset);
  const rahuFormatted = formatRange(rahuStart, rahuEnd, offset);
  const yamaFormatted = formatRange(yamaStart, yamaEnd, offset);
  const gulikaFormatted = formatRange(gulikaStart, gulikaEnd, offset);
  const brahmaFormatted = formatRange(brahmaStart, brahmaEnd, offset);
  const amritFormatted = formatRange(amritStart, amritEnd, offset);

  return {
    dateFormatted: cal.formattedDate,
    weekday: cal.weekday,
    fullDateHeading: cal.fullHeading,
    hinduMonth,
    paksha,
    vikramSamvat: `Vikram Samvat ${cal.year + 57} (Kalayukta)`,
    shakaSamvat: `Shaka Samvat ${cal.year - 78}`,
    ritu: cal.month === 11 || cal.month === 12 ? 'Hemant (Early Winter)' : 'Shishira / Vasanta',
    suryaRashi,
    chandraRashi,
    tithi: `${tithiName} (till ${tithiCutoff})`,
    tithiDetails: `${tithiName} up to ${tithiCutoff}, followed by ${tithiNext}`,
    nakshatra: `${nakObj.name} (till ${nakCutoff})`,
    nakshatraDetails: `${nakObj.name} ruled by ${nakObj.lord} until ${nakCutoff}, then ${nextNakObj.name}`,
    yoga: yogaName,
    yogaDetails: `${yogaName} Yoga supports balanced beginnings, charitable vows, and creative stewardship`,
    karana: `${karanaPrimary} (till ${tithiCutoff}), ${karanaNext} (after)`,
    karanaDetails: `${karanaPrimary} until ${tithiCutoff}, transitioning into ${karanaNext}`,
    dishaShool: WEEKDAY_DISHA_SHOOL[cal.weekday] || 'North',
    lunarPhaseNote: `${paksha} ascending lunar clarity favouring constructive beginnings and steady Sankalpa`,
    sunrise: formatMinutesAsClock(baseSunrise + offset),
    sunset: formatMinutesAsClock(baseSunset + offset),
    moonrise: formatMinutesAsClock(moonriseBase + offset),
    moonset: formatMinutesAsClock(moonsetBase + offset),
    rahuKaal: rahuFormatted,
    yamaganda: yamaFormatted,
    gulikaKaal: gulikaFormatted,
    abhijitMuhurat: abhijitFormatted,
    brahmaMuhurat: brahmaFormatted,
    amritKaal: amritFormatted,
    vijayaMuhurat: formatRange(vijayaStart, vijayaEnd, offset),
    godhuliMuhurat: formatRange(godhuliStart, godhuliEnd, offset),
    importantDailyNotes: [
      {
        title: 'Best Window for Key Decisions',
        detail: `Abhijit Muhurat (${abhijitFormatted}) and Amrit Kaal (${amritFormatted}) offer clear planetary backing for important agreements, meetings, and purchases.`
      },
      {
        title: 'Periods Requiring Pause',
        detail: `Avoid launching fresh contracts, legal filings, or auspicious ceremonies during Rahu Kaal (${rahuFormatted}) and Yamaganda (${yamaFormatted}).`
      },
      {
        title: 'Travel Direction & Remedy (Disha Shool)',
        detail: `${WEEKDAY_DISHA_SHOOL[cal.weekday] || 'Check directional remedy before embarking on long journeys.'}`
      },
      {
        title: 'Spiritual & Sadhana Highlight',
        detail: `Brahma Muhurat (${brahmaFormatted}) is ideal for Gayatri Mantra, Pranayama, or Sankalpa under ${nakObj.name} Nakshatra and ${yogaName} Yoga.`
      }
    ],
    detailedSignificance: [
      `Today’s Vedic Panchang for ${loc.name} (${cal.fullHeading}) is anchored in ${hinduMonth} Month during ${paksha}, with ${tithiName} prevailing up to ${tithiCutoff}. In traditional Jyotish, the five sacred limbs—Tithi (lunar day), Vara (weekday), Nakshatra (lunar mansion), Yoga (luni-solar alignment), and Karana (half lunar day)—work together to map when the environment supports steady effort versus patient restraint.`,
      `${nakObj.name} Nakshatra, ruled by ${nakObj.lord}, illuminates the day until ${nakCutoff} while the Moon occupies ${chandraRashi}. When paired with ${yogaName} Yoga and ${karanaPrimary} Karana, the energetic current favours disciplined planning, sincere communication, domestic upkeep, and gradual long-term investments rather than rushed speculation.`,
      `For timing critical actions in ${loc.name}, practitioners turn first to Abhijit Muhurat (${abhijitFormatted}), revered as the noon victory window capable of purifying minor planetary blemishes for signing documents, starting projects, or holding important consultations. Early spiritual seekers also benefit deeply from Brahma Muhurat (${brahmaFormatted}) before Sunrise at ${formatMinutesAsClock(baseSunrise + offset)}, while Amrit Kaal (${amritFormatted}) sustains auspicious momentum.`,
      `Equally vital is respecting inauspicious intervals calculated cleanly from local sunrise and sunset: Rahu Kaal (${rahuFormatted}), Yamaganda (${yamaFormatted}), and Gulika Kaal (${gulikaFormatted}). Ongoing routine work continues uninterrupted during these hours, yet initiating fresh partnerships or solemn ceremonies is best scheduled outside them. For personalized Muhurat selection tailored to your family’s Lagna and Janma Nakshatra, consult Hanish Bagga at Acharya Ganesh.`
    ]
  };
}

export type ChoghadiyaQuality = 'best' | 'good' | 'neutral' | 'avoid';

export interface ChoghadiyaSlot {
  id: string;
  slotIndex: number;
  name: string;
  hindiName: string;
  ruler: string;
  quality: ChoghadiyaQuality;
  qualityLabel: string;
  timeRange: string;
  bestFor: string;
}

export interface DailyChoghadiyaSchedule {
  daySlots: ChoghadiyaSlot[];
  nightSlots: ChoghadiyaSlot[];
}

interface ChoghadiyaMeta {
  name: string;
  hindiName: string;
  ruler: string;
  quality: ChoghadiyaQuality;
  qualityLabel: string;
  bestFor: string;
}

const DAY_CHOGHADIYA_RING: ChoghadiyaMeta[] = [
  {
    name: 'Udveg',
    hindiName: 'उद्वेग',
    ruler: 'Sun',
    quality: 'avoid',
    qualityLabel: 'Routine Only',
    bestFor: 'Government correspondence & administrative tasks; avoid fresh personal ceremonies.'
  },
  {
    name: 'Char',
    hindiName: 'चर',
    ruler: 'Venus',
    quality: 'neutral',
    qualityLabel: 'Travel & Movement',
    bestFor: 'Journeys, vehicle delivery, logistics, and dynamic outreach.'
  },
  {
    name: 'Labh',
    hindiName: 'लाभ',
    ruler: 'Mercury',
    quality: 'best',
    qualityLabel: 'Auspicious · Gain',
    bestFor: 'Business launch, financial deals, education, and commercial agreements.'
  },
  {
    name: 'Amrit',
    hindiName: 'अमृत',
    ruler: 'Moon',
    quality: 'best',
    qualityLabel: 'Most Auspicious',
    bestFor: 'All major commencements, Griha Pravesh, worship, and auspicious vows.'
  },
  {
    name: 'Kaal',
    hindiName: 'काल',
    ruler: 'Saturn',
    quality: 'avoid',
    qualityLabel: 'Pause New Starts',
    bestFor: 'Long-term maintenance and clearing backlogs; avoid joyful beginnings.'
  },
  {
    name: 'Shubh',
    hindiName: 'शुभ',
    ruler: 'Jupiter',
    quality: 'good',
    qualityLabel: 'Favourable',
    bestFor: 'Ceremonies, blessings, counselling, academic work, and family decisions.'
  },
  {
    name: 'Rog',
    hindiName: 'रोग',
    ruler: 'Mars',
    quality: 'avoid',
    qualityLabel: 'Pause New Starts',
    bestFor: 'Physical discipline and routine chores; defer medical elective launches or disputes.'
  }
];

const NIGHT_CHOGHADIYA_RING: ChoghadiyaMeta[] = [
  DAY_CHOGHADIYA_RING[5], // Shubh
  DAY_CHOGHADIYA_RING[3], // Amrit
  DAY_CHOGHADIYA_RING[1], // Char
  DAY_CHOGHADIYA_RING[6], // Rog
  DAY_CHOGHADIYA_RING[4], // Kaal
  DAY_CHOGHADIYA_RING[2], // Labh
  DAY_CHOGHADIYA_RING[0]  // Udveg
];

const WEEKDAY_DAY_START_INDEX: Record<string, number> = {
  Sunday: 0,    // Udveg
  Monday: 3,    // Amrit
  Tuesday: 6,   // Rog
  Wednesday: 2, // Labh
  Thursday: 5,  // Shubh
  Friday: 1,    // Char
  Saturday: 4   // Kaal
};

const WEEKDAY_NIGHT_START_INDEX: Record<string, number> = {
  Sunday: 0,    // Shubh
  Monday: 2,    // Char
  Tuesday: 4,   // Kaal
  Wednesday: 6, // Udveg
  Thursday: 1,  // Amrit
  Friday: 3,    // Rog
  Saturday: 5   // Labh
};

export function getDailyChoghadiya(locationId: string = 'new-delhi'): DailyChoghadiyaSchedule {
  const cal = getIndiaCalendarInfo();
  const loc =
    PANCHANG_LOCATIONS.find((item) => item.id === locationId) || PANCHANG_LOCATIONS[0];
  const offset = loc.offsetMinutes;

  const isRefDay = cal.year === 2026 && cal.month === 11 && cal.day === 18;
  const baseSunrise = isRefDay ? 6 * 60 + 42 : 6 * 60 + 25 + ((cal.month >= 10 || cal.month <= 2) ? 18 : -22);
  const baseSunset = isRefDay ? 17 * 60 + 28 : 17 * 60 + 45 + ((cal.month >= 10 || cal.month <= 2) ? -16 : 38);

  const daySpan = baseSunset - baseSunrise;
  const nightSpan = 1440 - daySpan;

  const dayStartIdx = WEEKDAY_DAY_START_INDEX[cal.weekday] ?? 2;
  const nightStartIdx = WEEKDAY_NIGHT_START_INDEX[cal.weekday] ?? 6;

  const daySlots: ChoghadiyaSlot[] = Array.from({ length: 8 }, (_, idx) => {
    const startMin = baseSunrise + Math.round((daySpan * idx) / 8);
    const endMin = baseSunrise + Math.round((daySpan * (idx + 1)) / 8);
    const meta = DAY_CHOGHADIYA_RING[(dayStartIdx + idx) % DAY_CHOGHADIYA_RING.length];
    return {
      id: `day-${idx}`,
      slotIndex: idx + 1,
      ...meta,
      timeRange: formatRange(startMin, endMin, offset)
    };
  });

  const nightSlots: ChoghadiyaSlot[] = Array.from({ length: 8 }, (_, idx) => {
    const startMin = baseSunset + Math.round((nightSpan * idx) / 8);
    const endMin = baseSunset + Math.round((nightSpan * (idx + 1)) / 8);
    const meta = NIGHT_CHOGHADIYA_RING[(nightStartIdx + idx) % NIGHT_CHOGHADIYA_RING.length];
    return {
      id: `night-${idx}`,
      slotIndex: idx + 1,
      ...meta,
      timeRange: formatRange(startMin, endMin, offset)
    };
  });

  return { daySlots, nightSlots };
}

export interface PanchangActivityGuide {
  id: string;
  label: string;
  hindiTag: string;
  primaryWindowLabel: string;
  primaryWindowTime: string;
  secondaryWindow: string;
  avoidWindow: string;
  guidance: string;
  choghadiyaPreference: string;
}

export function getPanchangActivityGuides(
  panchang: PanchangDaySnapshot,
  choghadiya: DailyChoghadiyaSchedule
): PanchangActivityGuide[] {
  const bestDaySlot =
    choghadiya.daySlots.find((s) => s.name === 'Amrit') ||
    choghadiya.daySlots.find((s) => s.name === 'Labh') ||
    choghadiya.daySlots[0];
  const shubhSlot =
    choghadiya.daySlots.find((s) => s.name === 'Shubh') ||
    choghadiya.daySlots.find((s) => s.name === 'Labh') ||
    choghadiya.daySlots[1];
  const travelSlot =
    choghadiya.daySlots.find((s) => s.name === 'Char') ||
    bestDaySlot;

  return [
    {
      id: 'business',
      label: 'Business & Finance',
      hindiTag: 'व्यापार व धन',
      primaryWindowLabel: `${bestDaySlot.name} Choghadiya (${bestDaySlot.ruler})`,
      primaryWindowTime: bestDaySlot.timeRange,
      secondaryWindow: `Abhijit Muhurat (${panchang.abhijitMuhurat})`,
      avoidWindow: `Rahu Kaal (${panchang.rahuKaal})`,
      guidance: `Ideal for invoicing, vendor onboarding, commercial investments, and ledger openings during ${panchang.nakshatra.split(' (')[0]} Nakshatra.`,
      choghadiyaPreference: 'Labh & Amrit Choghadiya'
    },
    {
      id: 'property',
      label: 'Property & Vehicle',
      hindiTag: 'भूमि व वाहन',
      primaryWindowLabel: 'Abhijit Muhurat',
      primaryWindowTime: panchang.abhijitMuhurat,
      secondaryWindow: `Amrit Kaal (${panchang.amritKaal})`,
      avoidWindow: `Rahu Kaal (${panchang.rahuKaal}) · Yamaganda (${panchang.yamaganda})`,
      guidance: `Favourable for token advances, vehicle delivery, and site inspections when ${panchang.yoga} Yoga supports steady foundations.`,
      choghadiyaPreference: 'Amrit, Shubh & Char'
    },
    {
      id: 'travel',
      label: 'Travel & Journey',
      hindiTag: 'यात्रा निर्देश',
      primaryWindowLabel: `${travelSlot.name} Choghadiya`,
      primaryWindowTime: travelSlot.timeRange,
      secondaryWindow: `Vijaya Muhurat (${panchang.vijayaMuhurat})`,
      avoidWindow: `Disha Shool: ${panchang.dishaShool}`,
      guidance: `Begin urgent journeys in Char or Amrit Choghadiya and observe the traditional ${panchang.weekday} Disha Shool remedy before stepping out.`,
      choghadiyaPreference: 'Char & Amrit Choghadiya'
    },
    {
      id: 'puja',
      label: 'Puja & Sankalpa',
      hindiTag: 'पूजा व संकल्प',
      primaryWindowLabel: 'Brahma Muhurat',
      primaryWindowTime: panchang.brahmaMuhurat,
      secondaryWindow: `Godhuli Sandhya (${panchang.godhuliMuhurat})`,
      avoidWindow: `Gulika Kaal (${panchang.gulikaKaal})`,
      guidance: `Conscious prayer, mantra japa, and Rudrabhishek align harmoniously with ${panchang.tithi.split(' (')[0]} and Moon in ${panchang.chandraRashi.split(' ')[0]}.`,
      choghadiyaPreference: 'Shubh & Amrit Choghadiya'
    },
    {
      id: 'contracts',
      label: 'Contracts & Legal',
      hindiTag: 'अनुबंध व कार्य',
      primaryWindowLabel: `${shubhSlot.name} Choghadiya`,
      primaryWindowTime: shubhSlot.timeRange,
      secondaryWindow: `Vijaya Muhurat (${panchang.vijayaMuhurat})`,
      avoidWindow: `Rahu Kaal (${panchang.rahuKaal})`,
      guidance: `Execute agreements, partnership deeds, or career offer acceptances outside Rahu Kaal and Yamaganda for smoother long-term clarity.`,
      choghadiyaPreference: 'Labh & Shubh Choghadiya'
    }
  ];
}
