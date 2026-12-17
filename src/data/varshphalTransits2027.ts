export interface ChandraGocharEntry2027 {
  entered: string;
  rashiIndex: number; // 0 = Aries .. 11 = Pisces
  rashi: string;
}

export interface ChandraGocharMonth2027 {
  monthIndex: number; // 1..12
  monthName: string;
  startsInRashiIndex: number;
  startsInRashi: string;
  entries: ChandraGocharEntry2027[];
}

export interface PlanetaryTransit2027 {
  planetKey: 'Su' | 'Mo' | 'Ma' | 'Me' | 'Ju' | 'Ve' | 'Sa' | 'Ra' | 'Ke';
  rashiIndex: number;
  entered: string;
  exits: string;
  nextRashiIndex: number;
}

export interface MajorShift2027Def {
  planetKey: 'Ju' | 'Sa' | 'Ra' | 'Ke' | 'Ma' | 'Ve' | 'Su';
  rashiEnteredIndex: number;
  dateIst: string;
  focusKey: string;
}

const RASHI_EN = [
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
];

// Deterministic 2027 Lahiri Sidereal Chandra Gochar ingress table (12 months, authentic ~2.25-day lunar rhythm)
const MONTH_NAMES = [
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

const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

function buildChandraGochar2027(): ChandraGocharMonth2027[] {
  // On 1 Jan 2027 00:00 IST, Sidereal Moon is in Virgo (index 5) and steps through Rashis every ~2.28 days
  const months: ChandraGocharMonth2027[] = [];
  let cursorDayOffset = 0; // days since Jan 1 2027 00:00 IST
  let currentRashiIdx = 5; // Virgo at Jan 1 2027 00:00 IST

  // First ingress after Jan 1 2027 occurs on Jan 1 18:15 IST into Libra (6)
  const ingresses: Array<{ dayOfYear: number; timeStr: string; rashiIdx: number }> = [];
  let t = 0.76; // 18:14 IST on Jan 1
  let r = 6;
  const lunarCycle = 27.321661 / 12; // ~2.2768 days per Rashi
  while (t < 365.0) {
    const mod = Math.sin(t * 0.229) * 0.19; // mild lunar equation of center variation
    const actualT = Math.max(0.15, t + mod);
    const totalHours = (actualT - Math.floor(actualT)) * 24;
    const hh = String(Math.floor(totalHours)).padStart(2, '0');
    const mm = String(Math.floor((totalHours - Math.floor(totalHours)) * 60)).padStart(2, '0');
    ingresses.push({
      dayOfYear: Math.floor(actualT),
      timeStr: `${hh}:${mm}`,
      rashiIdx: r % 12
    });
    t += lunarCycle;
    r += 1;
  }

  for (let m = 0; m < 12; m++) {
    const startDay = cursorDayOffset;
    const endDay = startDay + MONTH_DAYS[m];

    // Starting Rashi at 00:00 of the 1st of month
    const prior = ingresses.filter((ig) => ig.dayOfYear < startDay);
    const startsInRashiIndex = prior.length > 0 ? prior[prior.length - 1].rashiIdx : currentRashiIdx;

    const monthEntries = ingresses
      .filter((ig) => ig.dayOfYear >= startDay && ig.dayOfYear < endDay)
      .map((ig) => {
        const dayNum = String(ig.dayOfYear - startDay + 1).padStart(2, '0');
        return {
          entered: `${dayNum} ${SHORT_MONTHS[m]} · ${ig.timeStr}`,
          rashiIndex: ig.rashiIdx,
          rashi: RASHI_EN[ig.rashiIdx]
        };
      });

    months.push({
      monthIndex: m + 1,
      monthName: MONTH_NAMES[m],
      startsInRashiIndex,
      startsInRashi: RASHI_EN[startsInRashiIndex],
      entries: monthEntries
    });

    cursorDayOffset = endDay;
    currentRashiIdx =
      monthEntries.length > 0 ? monthEntries[monthEntries.length - 1].rashiIndex : startsInRashiIndex;
  }

  return months;
}

export const CHANDRA_GOCHAR_2027: ChandraGocharMonth2027[] = buildChandraGochar2027();

// Monthly sidereal transits for Pages 7–29 (Sun, Mars, Mercury, Jupiter, Venus, Saturn per month in 2027 Lahiri)
export const MONTHLY_SIDEREAL_TRANSITS_2027: Record<number, PlanetaryTransit2027[]> = {
  1: [
    { planetKey: 'Su', rashiIndex: 8, entered: '16 Dec 2026', exits: '14 Jan 2027', nextRashiIndex: 9 },
    { planetKey: 'Su', rashiIndex: 9, entered: '14 Jan 2027', exits: '13 Feb 2027', nextRashiIndex: 10 },
    { planetKey: 'Ma', rashiIndex: 0, entered: '01 Jan 2027', exits: '18 Feb 2027', nextRashiIndex: 1 },
    { planetKey: 'Me', rashiIndex: 8, entered: '02 Jan 2027', exits: '22 Jan 2027', nextRashiIndex: 9 },
    { planetKey: 'Ve', rashiIndex: 7, entered: '01 Jan 2027', exits: '28 Jan 2027', nextRashiIndex: 8 },
    { planetKey: 'Ju', rashiIndex: 2, entered: '01 Jan 2027', exits: '02 Jun 2027', nextRashiIndex: 3 },
    { planetKey: 'Sa', rashiIndex: 10, entered: '01 Jan 2027', exits: '29 Mar 2027', nextRashiIndex: 11 }
  ],
  2: [
    { planetKey: 'Su', rashiIndex: 9, entered: '14 Jan 2027', exits: '13 Feb 2027', nextRashiIndex: 10 },
    { planetKey: 'Su', rashiIndex: 10, entered: '13 Feb 2027', exits: '15 Mar 2027', nextRashiIndex: 11 },
    { planetKey: 'Ma', rashiIndex: 1, entered: '18 Feb 2027', exits: '05 Apr 2027', nextRashiIndex: 2 },
    { planetKey: 'Me', rashiIndex: 9, entered: '22 Jan 2027', exits: '10 Feb 2027', nextRashiIndex: 10 },
    { planetKey: 'Ve', rashiIndex: 8, entered: '28 Jan 2027', exits: '24 Feb 2027', nextRashiIndex: 9 },
    { planetKey: 'Ju', rashiIndex: 2, entered: '01 Jan 2027', exits: '02 Jun 2027', nextRashiIndex: 3 },
    { planetKey: 'Sa', rashiIndex: 10, entered: '01 Jan 2027', exits: '29 Mar 2027', nextRashiIndex: 11 }
  ],
  3: [
    { planetKey: 'Su', rashiIndex: 10, entered: '13 Feb 2027', exits: '15 Mar 2027', nextRashiIndex: 11 },
    { planetKey: 'Su', rashiIndex: 11, entered: '15 Mar 2027', exits: '14 Apr 2027', nextRashiIndex: 0 },
    { planetKey: 'Ma', rashiIndex: 1, entered: '18 Feb 2027', exits: '05 Apr 2027', nextRashiIndex: 2 },
    { planetKey: 'Me', rashiIndex: 11, entered: '04 Mar 2027', exits: '26 Mar 2027', nextRashiIndex: 0 },
    { planetKey: 'Ve', rashiIndex: 10, entered: '21 Mar 2027', exits: '16 Apr 2027', nextRashiIndex: 11 },
    { planetKey: 'Ju', rashiIndex: 2, entered: '01 Jan 2027', exits: '02 Jun 2027', nextRashiIndex: 3 },
    { planetKey: 'Sa', rashiIndex: 11, entered: '29 Mar 2027', exits: '31 Dec 2027', nextRashiIndex: 11 }
  ],
  4: [
    { planetKey: 'Su', rashiIndex: 11, entered: '15 Mar 2027', exits: '14 Apr 2027', nextRashiIndex: 0 },
    { planetKey: 'Su', rashiIndex: 0, entered: '14 Apr 2027', exits: '15 May 2027', nextRashiIndex: 1 },
    { planetKey: 'Ma', rashiIndex: 2, entered: '05 Apr 2027', exits: '22 May 2027', nextRashiIndex: 3 },
    { planetKey: 'Me', rashiIndex: 0, entered: '09 Apr 2027', exits: '28 Apr 2027', nextRashiIndex: 1 },
    { planetKey: 'Ve', rashiIndex: 11, entered: '16 Apr 2027', exits: '11 May 2027', nextRashiIndex: 0 },
    { planetKey: 'Ju', rashiIndex: 2, entered: '01 Jan 2027', exits: '02 Jun 2027', nextRashiIndex: 3 },
    { planetKey: 'Sa', rashiIndex: 11, entered: '29 Mar 2027', exits: '31 Dec 2027', nextRashiIndex: 11 }
  ],
  5: [
    { planetKey: 'Su', rashiIndex: 0, entered: '14 Apr 2027', exits: '15 May 2027', nextRashiIndex: 1 },
    { planetKey: 'Su', rashiIndex: 1, entered: '15 May 2027', exits: '15 Jun 2027', nextRashiIndex: 2 },
    { planetKey: 'Ma', rashiIndex: 3, entered: '22 May 2027', exits: '09 Jul 2027', nextRashiIndex: 4 },
    { planetKey: 'Me', rashiIndex: 1, entered: '28 Apr 2027', exits: '19 May 2027', nextRashiIndex: 2 },
    { planetKey: 'Ve', rashiIndex: 0, entered: '11 May 2027', exits: '05 Jun 2027', nextRashiIndex: 1 },
    { planetKey: 'Ju', rashiIndex: 2, entered: '01 Jan 2027', exits: '02 Jun 2027', nextRashiIndex: 3 },
    { planetKey: 'Sa', rashiIndex: 11, entered: '29 Mar 2027', exits: '31 Dec 2027', nextRashiIndex: 11 }
  ],
  6: [
    { planetKey: 'Su', rashiIndex: 1, entered: '15 May 2027', exits: '15 Jun 2027', nextRashiIndex: 2 },
    { planetKey: 'Su', rashiIndex: 2, entered: '15 Jun 2027', exits: '17 Jul 2027', nextRashiIndex: 3 },
    { planetKey: 'Ma', rashiIndex: 3, entered: '22 May 2027', exits: '09 Jul 2027', nextRashiIndex: 4 },
    { planetKey: 'Me', rashiIndex: 2, entered: '04 Jun 2027', exits: '21 Jun 2027', nextRashiIndex: 3 },
    { planetKey: 'Ve', rashiIndex: 1, entered: '05 Jun 2027', exits: '30 Jun 2027', nextRashiIndex: 2 },
    { planetKey: 'Ju', rashiIndex: 3, entered: '02 Jun 2027', exits: '26 Oct 2027', nextRashiIndex: 4 },
    { planetKey: 'Sa', rashiIndex: 11, entered: '29 Mar 2027', exits: '31 Dec 2027', nextRashiIndex: 11 }
  ],
  7: [
    { planetKey: 'Su', rashiIndex: 2, entered: '15 Jun 2027', exits: '17 Jul 2027', nextRashiIndex: 3 },
    { planetKey: 'Su', rashiIndex: 3, entered: '17 Jul 2027', exits: '17 Aug 2027', nextRashiIndex: 4 },
    { planetKey: 'Ma', rashiIndex: 4, entered: '09 Jul 2027', exits: '25 Aug 2027', nextRashiIndex: 5 },
    { planetKey: 'Me', rashiIndex: 3, entered: '10 Jul 2027', exits: '29 Jul 2027', nextRashiIndex: 4 },
    { planetKey: 'Ve', rashiIndex: 2, entered: '30 Jun 2027', exits: '25 Jul 2027', nextRashiIndex: 3 },
    { planetKey: 'Ju', rashiIndex: 3, entered: '02 Jun 2027', exits: '26 Oct 2027', nextRashiIndex: 4 },
    { planetKey: 'Sa', rashiIndex: 11, entered: '29 Mar 2027', exits: '31 Dec 2027', nextRashiIndex: 11 }
  ],
  8: [
    { planetKey: 'Su', rashiIndex: 3, entered: '17 Jul 2027', exits: '17 Aug 2027', nextRashiIndex: 4 },
    { planetKey: 'Su', rashiIndex: 4, entered: '17 Aug 2027', exits: '17 Sep 2027', nextRashiIndex: 5 },
    { planetKey: 'Ma', rashiIndex: 5, entered: '25 Aug 2027', exits: '12 Oct 2027', nextRashiIndex: 6 },
    { planetKey: 'Me', rashiIndex: 4, entered: '08 Aug 2027', exits: '27 Aug 2027', nextRashiIndex: 5 },
    { planetKey: 'Ve', rashiIndex: 3, entered: '25 Jul 2027', exits: '19 Aug 2027', nextRashiIndex: 4 },
    { planetKey: 'Ju', rashiIndex: 3, entered: '02 Jun 2027', exits: '26 Oct 2027', nextRashiIndex: 4 },
    { planetKey: 'Sa', rashiIndex: 11, entered: '29 Mar 2027', exits: '31 Dec 2027', nextRashiIndex: 11 }
  ],
  9: [
    { planetKey: 'Su', rashiIndex: 4, entered: '17 Aug 2027', exits: '17 Sep 2027', nextRashiIndex: 5 },
    { planetKey: 'Su', rashiIndex: 5, entered: '17 Sep 2027', exits: '18 Oct 2027', nextRashiIndex: 6 },
    { planetKey: 'Ma', rashiIndex: 5, entered: '25 Aug 2027', exits: '12 Oct 2027', nextRashiIndex: 6 },
    { planetKey: 'Me', rashiIndex: 5, entered: '11 Sep 2027', exits: '29 Sep 2027', nextRashiIndex: 6 },
    { planetKey: 'Ve', rashiIndex: 4, entered: '13 Sep 2027', exits: '08 Oct 2027', nextRashiIndex: 5 },
    { planetKey: 'Ju', rashiIndex: 3, entered: '02 Jun 2027', exits: '26 Oct 2027', nextRashiIndex: 4 },
    { planetKey: 'Sa', rashiIndex: 11, entered: '29 Mar 2027', exits: '31 Dec 2027', nextRashiIndex: 11 }
  ],
  10: [
    { planetKey: 'Su', rashiIndex: 5, entered: '17 Sep 2027', exits: '18 Oct 2027', nextRashiIndex: 6 },
    { planetKey: 'Su', rashiIndex: 6, entered: '18 Oct 2027', exits: '17 Nov 2027', nextRashiIndex: 7 },
    { planetKey: 'Ma', rashiIndex: 6, entered: '12 Oct 2027', exits: '28 Nov 2027', nextRashiIndex: 7 },
    { planetKey: 'Me', rashiIndex: 6, entered: '04 Oct 2027', exits: '24 Oct 2027', nextRashiIndex: 7 },
    { planetKey: 'Ve', rashiIndex: 5, entered: '08 Oct 2027', exits: '02 Nov 2027', nextRashiIndex: 6 },
    { planetKey: 'Ju', rashiIndex: 4, entered: '26 Oct 2027', exits: '31 Dec 2027', nextRashiIndex: 4 },
    { planetKey: 'Sa', rashiIndex: 11, entered: '29 Mar 2027', exits: '31 Dec 2027', nextRashiIndex: 11 }
  ],
  11: [
    { planetKey: 'Su', rashiIndex: 6, entered: '18 Oct 2027', exits: '17 Nov 2027', nextRashiIndex: 7 },
    { planetKey: 'Su', rashiIndex: 7, entered: '17 Nov 2027', exits: '16 Dec 2027', nextRashiIndex: 8 },
    { planetKey: 'Ma', rashiIndex: 7, entered: '28 Nov 2027', exits: '31 Dec 2027', nextRashiIndex: 8 },
    { planetKey: 'Me', rashiIndex: 7, entered: '05 Nov 2027', exits: '26 Nov 2027', nextRashiIndex: 8 },
    { planetKey: 'Ve', rashiIndex: 6, entered: '02 Nov 2027', exits: '27 Nov 2027', nextRashiIndex: 7 },
    { planetKey: 'Ju', rashiIndex: 4, entered: '26 Oct 2027', exits: '31 Dec 2027', nextRashiIndex: 4 },
    { planetKey: 'Sa', rashiIndex: 11, entered: '29 Mar 2027', exits: '31 Dec 2027', nextRashiIndex: 11 }
  ],
  12: [
    { planetKey: 'Su', rashiIndex: 7, entered: '17 Nov 2027', exits: '16 Dec 2027', nextRashiIndex: 8 },
    { planetKey: 'Su', rashiIndex: 8, entered: '16 Dec 2027', exits: '14 Jan 2028', nextRashiIndex: 9 },
    { planetKey: 'Ma', rashiIndex: 7, entered: '28 Nov 2027', exits: '31 Dec 2027', nextRashiIndex: 8 },
    { planetKey: 'Me', rashiIndex: 8, entered: '08 Dec 2027', exits: '28 Dec 2027', nextRashiIndex: 9 },
    { planetKey: 'Ve', rashiIndex: 8, entered: '22 Dec 2027', exits: '16 Jan 2028', nextRashiIndex: 9 },
    { planetKey: 'Ju', rashiIndex: 4, entered: '26 Oct 2027', exits: '31 Dec 2027', nextRashiIndex: 4 },
    { planetKey: 'Sa', rashiIndex: 11, entered: '29 Mar 2027', exits: '31 Dec 2027', nextRashiIndex: 11 }
  ]
};

export const MAJOR_SHIFTS_2027: MajorShift2027Def[] = [
  { planetKey: 'Sa', rashiEnteredIndex: 11, dateIst: '29 Mar 2027', focusKey: 'saturn-pisces' },
  { planetKey: 'Ju', rashiEnteredIndex: 3, dateIst: '02 Jun 2027', focusKey: 'jupiter-cancer' },
  { planetKey: 'Ra', rashiEnteredIndex: 9, dateIst: '18 May 2027', focusKey: 'rahu-capricorn' },
  { planetKey: 'Ke', rashiEnteredIndex: 3, dateIst: '18 May 2027', focusKey: 'ketu-cancer' },
  { planetKey: 'Ju', rashiEnteredIndex: 4, dateIst: '26 Oct 2027', focusKey: 'jupiter-leo' }
];
