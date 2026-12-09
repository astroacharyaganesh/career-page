export interface TransitStay2027 {
  planet: 'Sun' | 'Mercury' | 'Venus' | 'Mars' | 'Jupiter' | 'Saturn';
  rashi: string;
  rashiIndex: number; // 0 = Aries .. 11 = Pisces
  entered: string;
  exits: string;
  nextRashi: string;
  startIso: string;
  endIso: string;
  monthsActive: number[]; // 1..12
}

export interface ChandraGocharEntry {
  entered: string; // e.g. "01 Jan 04:46"
  rashi: string;
  rashiIndex: number; // 0..11
  day: number;
  hour: number;
  minute: number;
}

export interface MonthlyChandraGocharData {
  monthIndex: number; // 1..12
  monthName: string;
  startsInRashi: string;
  startsInRashiIndex: number;
  entries: ChandraGocharEntry[];
}

export const RASHI_NAMES_ENGLISH = [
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
] as const;

export const RASHI_NAMES_VEDIC = [
  'Mesha',
  'Vrishabha',
  'Mithuna',
  'Karka',
  'Simha',
  'Kanya',
  'Tula',
  'Vrishchika',
  'Dhanu',
  'Makara',
  'Kumbha',
  'Meena'
] as const;

/**
 * Published 2027 Sidereal (Lahiri) Planetary Transits in IST.
 * Houses relative to the user's D1 Lagna are computed dynamically at report generation.
 */
export const SIDEREAL_TRANSITS_2027: TransitStay2027[] = [
  // Sun
  { planet: 'Sun', rashi: 'Sagittarius', rashiIndex: 8, entered: "16 Dec '26 10:29", exits: '14 Jan 21:14', nextRashi: 'Capricorn', startIso: '2026-12-16', endIso: '2027-01-14', monthsActive: [1] },
  { planet: 'Sun', rashi: 'Capricorn', rashiIndex: 9, entered: '14 Jan 21:14', exits: '13 Feb 10:12', nextRashi: 'Aquarius', startIso: '2027-01-14', endIso: '2027-02-13', monthsActive: [1, 2] },
  { planet: 'Sun', rashi: 'Aquarius', rashiIndex: 10, entered: '13 Feb 10:12', exits: '15 Mar 07:04', nextRashi: 'Pisces', startIso: '2027-02-13', endIso: '2027-03-15', monthsActive: [2, 3] },
  { planet: 'Sun', rashi: 'Pisces', rashiIndex: 11, entered: '15 Mar 07:04', exits: '14 Apr 15:32', nextRashi: 'Aries', startIso: '2027-03-15', endIso: '2027-04-14', monthsActive: [3, 4] },
  { planet: 'Sun', rashi: 'Aries', rashiIndex: 0, entered: '14 Apr 15:32', exits: '15 May 12:24', nextRashi: 'Taurus', startIso: '2027-04-14', endIso: '2027-05-15', monthsActive: [4, 5] },
  { planet: 'Sun', rashi: 'Taurus', rashiIndex: 1, entered: '15 May 12:24', exits: '15 Jun 19:00', nextRashi: 'Gemini', startIso: '2027-05-15', endIso: '2027-06-15', monthsActive: [5, 6] },
  { planet: 'Sun', rashi: 'Gemini', rashiIndex: 2, entered: '15 Jun 19:00', exits: '17 Jul 05:52', nextRashi: 'Cancer', startIso: '2027-06-15', endIso: '2027-07-17', monthsActive: [6, 7] },
  { planet: 'Sun', rashi: 'Cancer', rashiIndex: 3, entered: '17 Jul 05:52', exits: '17 Aug 14:16', nextRashi: 'Leo', startIso: '2027-07-17', endIso: '2027-08-17', monthsActive: [7, 8] },
  { planet: 'Sun', rashi: 'Leo', rashiIndex: 4, entered: '17 Aug 14:16', exits: '17 Sep 14:13', nextRashi: 'Virgo', startIso: '2027-08-17', endIso: '2027-09-17', monthsActive: [8, 9] },
  { planet: 'Sun', rashi: 'Virgo', rashiIndex: 5, entered: '17 Sep 14:13', exits: '18 Oct 02:12', nextRashi: 'Libra', startIso: '2027-09-17', endIso: '2027-10-18', monthsActive: [9, 10] },
  { planet: 'Sun', rashi: 'Libra', rashiIndex: 6, entered: '18 Oct 02:12', exits: '17 Nov 02:02', nextRashi: 'Scorpio', startIso: '2027-10-18', endIso: '2027-11-17', monthsActive: [10, 11] },
  { planet: 'Sun', rashi: 'Scorpio', rashiIndex: 7, entered: '17 Nov 02:02', exits: '16 Dec 16:41', nextRashi: 'Sagittarius', startIso: '2027-11-17', endIso: '2027-12-16', monthsActive: [11, 12] },
  { planet: 'Sun', rashi: 'Sagittarius', rashiIndex: 8, entered: '16 Dec 16:41', exits: "14 Jan '28 15:56", nextRashi: 'Capricorn', startIso: '2027-12-16', endIso: '2028-01-14', monthsActive: [12] },

  // Mercury
  { planet: 'Mercury', rashi: 'Sagittarius', rashiIndex: 8, entered: "22 Dec '26 07:42", exits: '10 Jan 00:39', nextRashi: 'Capricorn', startIso: '2026-12-22', endIso: '2027-01-10', monthsActive: [1] },
  { planet: 'Mercury', rashi: 'Capricorn', rashiIndex: 9, entered: '10 Jan 00:39', exits: '28 Jan 03:36', nextRashi: 'Aquarius', startIso: '2027-01-10', endIso: '2027-01-28', monthsActive: [1] },
  { planet: 'Mercury', rashi: 'Aquarius', rashiIndex: 10, entered: '28 Jan 03:36', exits: '24 Feb 04:33', nextRashi: 'Capricorn', startIso: '2027-01-28', endIso: '2027-02-24', monthsActive: [1, 2] },
  { planet: 'Mercury', rashi: 'Capricorn', rashiIndex: 9, entered: '24 Feb 04:33', exits: '12 Mar 05:13', nextRashi: 'Aquarius', startIso: '2027-02-24', endIso: '2027-03-12', monthsActive: [2, 3] },
  { planet: 'Mercury', rashi: 'Aquarius', rashiIndex: 10, entered: '12 Mar 05:13', exits: '05 Apr 16:18', nextRashi: 'Pisces', startIso: '2027-03-12', endIso: '2027-04-05', monthsActive: [3, 4] },
  { planet: 'Mercury', rashi: 'Pisces', rashiIndex: 11, entered: '05 Apr 16:18', exits: '22 Apr 08:14', nextRashi: 'Aries', startIso: '2027-04-05', endIso: '2027-04-22', monthsActive: [4] },
  { planet: 'Mercury', rashi: 'Aries', rashiIndex: 0, entered: '22 Apr 08:14', exits: '06 May 12:38', nextRashi: 'Taurus', startIso: '2027-04-22', endIso: '2027-05-06', monthsActive: [4, 5] },
  { planet: 'Mercury', rashi: 'Taurus', rashiIndex: 1, entered: '06 May 12:38', exits: '23 May 18:35', nextRashi: 'Gemini', startIso: '2027-05-06', endIso: '2027-05-23', monthsActive: [5] },
  { planet: 'Mercury', rashi: 'Gemini', rashiIndex: 2, entered: '23 May 18:35', exits: '30 Jul 18:32', nextRashi: 'Cancer', startIso: '2027-05-23', endIso: '2027-07-30', monthsActive: [5, 6, 7] },
  { planet: 'Mercury', rashi: 'Cancer', rashiIndex: 3, entered: '30 Jul 18:32', exits: '14 Aug 11:54', nextRashi: 'Leo', startIso: '2027-07-30', endIso: '2027-08-14', monthsActive: [7, 8] },
  { planet: 'Mercury', rashi: 'Leo', rashiIndex: 4, entered: '14 Aug 11:54', exits: '31 Aug 02:02', nextRashi: 'Virgo', startIso: '2027-08-14', endIso: '2027-08-31', monthsActive: [8] },
  { planet: 'Mercury', rashi: 'Virgo', rashiIndex: 5, entered: '31 Aug 02:02', exits: '21 Sep 18:23', nextRashi: 'Libra', startIso: '2027-08-31', endIso: '2027-09-21', monthsActive: [8, 9] },
  { planet: 'Mercury', rashi: 'Libra', rashiIndex: 6, entered: '21 Sep 18:23', exits: '21 Oct 08:07', nextRashi: 'Virgo', startIso: '2027-09-21', endIso: '2027-10-21', monthsActive: [9, 10] },
  { planet: 'Mercury', rashi: 'Virgo', rashiIndex: 5, entered: '21 Oct 08:07', exits: '05 Nov 17:14', nextRashi: 'Libra', startIso: '2027-10-21', endIso: '2027-11-05', monthsActive: [10, 11] },
  { planet: 'Mercury', rashi: 'Libra', rashiIndex: 6, entered: '05 Nov 17:14', exits: '26 Nov 00:31', nextRashi: 'Scorpio', startIso: '2027-11-05', endIso: '2027-11-26', monthsActive: [11] },
  { planet: 'Mercury', rashi: 'Scorpio', rashiIndex: 7, entered: '26 Nov 00:31', exits: '15 Dec 02:08', nextRashi: 'Sagittarius', startIso: '2027-11-26', endIso: '2027-12-15', monthsActive: [11, 12] },
  { planet: 'Mercury', rashi: 'Sagittarius', rashiIndex: 8, entered: '15 Dec 02:08', exits: "02 Jan '28 20:56", nextRashi: 'Capricorn', startIso: '2027-12-15', endIso: '2028-01-02', monthsActive: [12] },

  // Venus
  { planet: 'Venus', rashi: 'Libra', rashiIndex: 6, entered: "22 Nov '26 17:38", exits: '01 Jan 23:27', nextRashi: 'Scorpio', startIso: '2026-11-22', endIso: '2027-01-01', monthsActive: [1] },
  { planet: 'Venus', rashi: 'Scorpio', rashiIndex: 7, entered: '01 Jan 23:27', exits: '29 Jan 18:45', nextRashi: 'Sagittarius', startIso: '2027-01-01', endIso: '2027-01-29', monthsActive: [1] },
  { planet: 'Venus', rashi: 'Sagittarius', rashiIndex: 8, entered: '29 Jan 18:45', exits: '24 Feb 15:19', nextRashi: 'Capricorn', startIso: '2027-01-29', endIso: '2027-02-24', monthsActive: [1, 2] },
  { planet: 'Venus', rashi: 'Capricorn', rashiIndex: 9, entered: '24 Feb 15:19', exits: '21 Mar 18:55', nextRashi: 'Aquarius', startIso: '2027-02-24', endIso: '2027-03-21', monthsActive: [2, 3] },
  { planet: 'Venus', rashi: 'Aquarius', rashiIndex: 10, entered: '21 Mar 18:55', exits: '15 Apr 15:23', nextRashi: 'Pisces', startIso: '2027-03-21', endIso: '2027-04-15', monthsActive: [3, 4] },
  { planet: 'Venus', rashi: 'Pisces', rashiIndex: 11, entered: '15 Apr 15:23', exits: '10 May 08:52', nextRashi: 'Aries', startIso: '2027-04-15', endIso: '2027-05-10', monthsActive: [4, 5] },
  { planet: 'Venus', rashi: 'Aries', rashiIndex: 0, entered: '10 May 08:52', exits: '04 Jun 00:44', nextRashi: 'Taurus', startIso: '2027-05-10', endIso: '2027-06-04', monthsActive: [5, 6] },
  { planet: 'Venus', rashi: 'Taurus', rashiIndex: 1, entered: '04 Jun 00:44', exits: '28 Jun 14:42', nextRashi: 'Gemini', startIso: '2027-06-04', endIso: '2027-06-28', monthsActive: [6] },
  { planet: 'Venus', rashi: 'Gemini', rashiIndex: 2, entered: '28 Jun 14:42', exits: '23 Jul 01:49', nextRashi: 'Cancer', startIso: '2027-06-28', endIso: '2027-07-23', monthsActive: [6, 7] },
  { planet: 'Venus', rashi: 'Cancer', rashiIndex: 3, entered: '23 Jul 01:49', exits: '16 Aug 09:36', nextRashi: 'Leo', startIso: '2027-07-23', endIso: '2027-08-16', monthsActive: [7, 8] },
  { planet: 'Venus', rashi: 'Leo', rashiIndex: 4, entered: '16 Aug 09:36', exits: '09 Sep 14:43', nextRashi: 'Virgo', startIso: '2027-08-16', endIso: '2027-09-09', monthsActive: [8, 9] },
  { planet: 'Venus', rashi: 'Virgo', rashiIndex: 5, entered: '09 Sep 14:43', exits: '03 Oct 18:27', nextRashi: 'Libra', startIso: '2027-09-09', endIso: '2027-10-03', monthsActive: [9, 10] },
  { planet: 'Venus', rashi: 'Libra', rashiIndex: 6, entered: '03 Oct 18:27', exits: '27 Oct 22:00', nextRashi: 'Scorpio', startIso: '2027-10-03', endIso: '2027-10-27', monthsActive: [10] },
  { planet: 'Venus', rashi: 'Scorpio', rashiIndex: 7, entered: '27 Oct 22:00', exits: '21 Nov 02:11', nextRashi: 'Sagittarius', startIso: '2027-10-27', endIso: '2027-11-21', monthsActive: [10, 11] },
  { planet: 'Venus', rashi: 'Sagittarius', rashiIndex: 8, entered: '21 Nov 02:11', exits: '15 Dec 08:13', nextRashi: 'Capricorn', startIso: '2027-11-21', endIso: '2027-12-15', monthsActive: [11, 12] },
  { planet: 'Venus', rashi: 'Capricorn', rashiIndex: 9, entered: '15 Dec 08:13', exits: "08 Jan '28 19:18", nextRashi: 'Aquarius', startIso: '2027-12-15', endIso: '2028-01-08', monthsActive: [12] },

  // Mars
  { planet: 'Mars', rashi: 'Leo', rashiIndex: 4, entered: "12 Nov '26 20:30", exits: '09 Mar 23:53', nextRashi: 'Cancer', startIso: '2026-11-12', endIso: '2027-03-09', monthsActive: [1, 2, 3] },
  { planet: 'Mars', rashi: 'Cancer', rashiIndex: 3, entered: '09 Mar 23:53', exits: '26 Apr 12:08', nextRashi: 'Leo', startIso: '2027-03-09', endIso: '2027-04-26', monthsActive: [3, 4] },
  { planet: 'Mars', rashi: 'Leo', rashiIndex: 4, entered: '26 Apr 12:08', exits: '05 Jul 04:41', nextRashi: 'Virgo', startIso: '2027-04-26', endIso: '2027-07-05', monthsActive: [4, 5, 6, 7] },
  { planet: 'Mars', rashi: 'Virgo', rashiIndex: 5, entered: '05 Jul 04:41', exits: '24 Aug 09:56', nextRashi: 'Libra', startIso: '2027-07-05', endIso: '2027-08-24', monthsActive: [7, 8] },
  { planet: 'Mars', rashi: 'Libra', rashiIndex: 6, entered: '24 Aug 09:56', exits: '08 Oct 01:33', nextRashi: 'Scorpio', startIso: '2027-08-24', endIso: '2027-10-08', monthsActive: [8, 9, 10] },
  { planet: 'Mars', rashi: 'Scorpio', rashiIndex: 7, entered: '08 Oct 01:33', exits: '18 Nov 08:50', nextRashi: 'Sagittarius', startIso: '2027-10-08', endIso: '2027-11-18', monthsActive: [10, 11] },
  { planet: 'Mars', rashi: 'Sagittarius', rashiIndex: 8, entered: '18 Nov 08:50', exits: '27 Dec 13:08', nextRashi: 'Capricorn', startIso: '2027-11-18', endIso: '2027-12-27', monthsActive: [11, 12] },
  { planet: 'Mars', rashi: 'Capricorn', rashiIndex: 9, entered: '27 Dec 13:08', exits: "03 Feb '28 15:47", nextRashi: 'Aquarius', startIso: '2027-12-27', endIso: '2028-02-03', monthsActive: [12] },

  // Jupiter
  { planet: 'Jupiter', rashi: 'Leo', rashiIndex: 4, entered: "31 Oct '26 12:50", exits: '25 Jan 00:52', nextRashi: 'Cancer', startIso: '2026-10-31', endIso: '2027-01-25', monthsActive: [1] },
  { planet: 'Jupiter', rashi: 'Cancer', rashiIndex: 3, entered: '25 Jan 00:52', exits: '26 Jun 05:43', nextRashi: 'Leo', startIso: '2027-01-25', endIso: '2027-06-26', monthsActive: [1, 2, 3, 4, 5, 6] },
  { planet: 'Jupiter', rashi: 'Leo', rashiIndex: 4, entered: '26 Jun 05:43', exits: '26 Nov 19:17', nextRashi: 'Virgo', startIso: '2027-06-26', endIso: '2027-11-26', monthsActive: [6, 7, 8, 9, 10, 11] },
  { planet: 'Jupiter', rashi: 'Virgo', rashiIndex: 5, entered: '26 Nov 19:17', exits: "28 Feb '28 18:50", nextRashi: 'Leo', startIso: '2027-11-26', endIso: '2028-02-28', monthsActive: [11, 12] },

  // Saturn
  { planet: 'Saturn', rashi: 'Pisces', rashiIndex: 11, entered: "29 Mar '25 23:01", exits: '03 Jun 06:23', nextRashi: 'Aries', startIso: '2025-03-29', endIso: '2027-06-03', monthsActive: [1, 2, 3, 4, 5, 6] },
  { planet: 'Saturn', rashi: 'Aries', rashiIndex: 0, entered: '03 Jun 06:23', exits: '20 Oct 06:05', nextRashi: 'Pisces', startIso: '2027-06-03', endIso: '2027-10-20', monthsActive: [6, 7, 8, 9, 10] },
  { planet: 'Saturn', rashi: 'Pisces', rashiIndex: 11, entered: '20 Oct 06:05', exits: "23 Feb '28 20:00", nextRashi: 'Aries', startIso: '2027-10-20', endIso: '2028-02-23', monthsActive: [10, 11, 12] }
];

export const CHANDRA_GOCHAR_2027: MonthlyChandraGocharData[] = [
  {
    monthIndex: 1,
    monthName: 'January',
    startsInRashi: 'Virgo',
    startsInRashiIndex: 5,
    entries: [
      { entered: '01 Jan 04:46', rashi: 'Libra', rashiIndex: 6, day: 1, hour: 4, minute: 46 },
      { entered: '03 Jan 14:59', rashi: 'Scorpio', rashiIndex: 7, day: 3, hour: 14, minute: 59 },
      { entered: '06 Jan 03:06', rashi: 'Sagittarius', rashiIndex: 8, day: 6, hour: 3, minute: 6 },
      { entered: '08 Jan 15:58', rashi: 'Capricorn', rashiIndex: 9, day: 8, hour: 15, minute: 58 },
      { entered: '11 Jan 04:34', rashi: 'Aquarius', rashiIndex: 10, day: 11, hour: 4, minute: 34 },
      { entered: '13 Jan 15:39', rashi: 'Pisces', rashiIndex: 11, day: 13, hour: 15, minute: 39 },
      { entered: '15 Jan 23:50', rashi: 'Aries', rashiIndex: 0, day: 15, hour: 23, minute: 50 },
      { entered: '18 Jan 04:21', rashi: 'Taurus', rashiIndex: 1, day: 18, hour: 4, minute: 21 },
      { entered: '20 Jan 05:37', rashi: 'Gemini', rashiIndex: 2, day: 20, hour: 5, minute: 37 },
      { entered: '22 Jan 05:09', rashi: 'Cancer', rashiIndex: 3, day: 22, hour: 5, minute: 9 },
      { entered: '24 Jan 04:52', rashi: 'Leo', rashiIndex: 4, day: 24, hour: 4, minute: 52 },
      { entered: '26 Jan 06:44', rashi: 'Virgo', rashiIndex: 5, day: 26, hour: 6, minute: 44 },
      { entered: '28 Jan 12:08', rashi: 'Libra', rashiIndex: 6, day: 28, hour: 12, minute: 8 },
      { entered: '30 Jan 21:21', rashi: 'Scorpio', rashiIndex: 7, day: 30, hour: 21, minute: 21 }
    ]
  },
  {
    monthIndex: 2,
    monthName: 'February',
    startsInRashi: 'Scorpio',
    startsInRashiIndex: 7,
    entries: [
      { entered: '02 Feb 09:21', rashi: 'Sagittarius', rashiIndex: 8, day: 2, hour: 9, minute: 21 },
      { entered: '04 Feb 22:17', rashi: 'Capricorn', rashiIndex: 9, day: 4, hour: 22, minute: 17 },
      { entered: '07 Feb 10:36', rashi: 'Aquarius', rashiIndex: 10, day: 7, hour: 10, minute: 36 },
      { entered: '09 Feb 21:16', rashi: 'Pisces', rashiIndex: 11, day: 9, hour: 21, minute: 16 },
      { entered: '12 Feb 05:41', rashi: 'Aries', rashiIndex: 0, day: 12, hour: 5, minute: 41 },
      { entered: '14 Feb 11:27', rashi: 'Taurus', rashiIndex: 1, day: 14, hour: 11, minute: 27 },
      { entered: '16 Feb 14:34', rashi: 'Gemini', rashiIndex: 2, day: 16, hour: 14, minute: 34 },
      { entered: '18 Feb 15:41', rashi: 'Cancer', rashiIndex: 3, day: 18, hour: 15, minute: 41 },
      { entered: '20 Feb 16:07', rashi: 'Leo', rashiIndex: 4, day: 20, hour: 16, minute: 7 },
      { entered: '22 Feb 17:29', rashi: 'Virgo', rashiIndex: 5, day: 22, hour: 17, minute: 29 },
      { entered: '24 Feb 21:29', rashi: 'Libra', rashiIndex: 6, day: 24, hour: 21, minute: 29 },
      { entered: '27 Feb 05:13', rashi: 'Scorpio', rashiIndex: 7, day: 27, hour: 5, minute: 13 }
    ]
  },
  {
    monthIndex: 3,
    monthName: 'March',
    startsInRashi: 'Scorpio',
    startsInRashiIndex: 7,
    entries: [
      { entered: '01 Mar 16:26', rashi: 'Sagittarius', rashiIndex: 8, day: 1, hour: 16, minute: 26 },
      { entered: '04 Mar 05:20', rashi: 'Capricorn', rashiIndex: 9, day: 4, hour: 5, minute: 20 },
      { entered: '06 Mar 17:34', rashi: 'Aquarius', rashiIndex: 10, day: 6, hour: 17, minute: 34 },
      { entered: '09 Mar 03:39', rashi: 'Pisces', rashiIndex: 11, day: 9, hour: 3, minute: 39 },
      { entered: '11 Mar 11:19', rashi: 'Aries', rashiIndex: 0, day: 11, hour: 11, minute: 19 },
      { entered: '13 Mar 16:54', rashi: 'Taurus', rashiIndex: 1, day: 13, hour: 16, minute: 54 },
      { entered: '15 Mar 20:50', rashi: 'Gemini', rashiIndex: 2, day: 15, hour: 20, minute: 50 },
      { entered: '17 Mar 23:32', rashi: 'Cancer', rashiIndex: 3, day: 17, hour: 23, minute: 32 },
      { entered: '20 Mar 01:31', rashi: 'Leo', rashiIndex: 4, day: 20, hour: 1, minute: 31 },
      { entered: '22 Mar 03:44', rashi: 'Virgo', rashiIndex: 5, day: 22, hour: 3, minute: 44 },
      { entered: '24 Mar 07:32', rashi: 'Libra', rashiIndex: 6, day: 24, hour: 7, minute: 32 },
      { entered: '26 Mar 14:17', rashi: 'Scorpio', rashiIndex: 7, day: 26, hour: 14, minute: 17 },
      { entered: '29 Mar 00:31', rashi: 'Sagittarius', rashiIndex: 8, day: 29, hour: 0, minute: 31 },
      { entered: '31 Mar 13:07', rashi: 'Capricorn', rashiIndex: 9, day: 31, hour: 13, minute: 7 }
    ]
  },
  {
    monthIndex: 4,
    monthName: 'April',
    startsInRashi: 'Capricorn',
    startsInRashiIndex: 9,
    entries: [
      { entered: '03 Apr 01:32', rashi: 'Aquarius', rashiIndex: 10, day: 3, hour: 1, minute: 32 },
      { entered: '05 Apr 11:31', rashi: 'Pisces', rashiIndex: 11, day: 5, hour: 11, minute: 31 },
      { entered: '07 Apr 18:25', rashi: 'Aries', rashiIndex: 0, day: 7, hour: 18, minute: 25 },
      { entered: '09 Apr 22:56', rashi: 'Taurus', rashiIndex: 1, day: 9, hour: 22, minute: 56 },
      { entered: '12 Apr 02:13', rashi: 'Gemini', rashiIndex: 2, day: 12, hour: 2, minute: 13 },
      { entered: '14 Apr 05:11', rashi: 'Cancer', rashiIndex: 3, day: 14, hour: 5, minute: 11 },
      { entered: '16 Apr 08:17', rashi: 'Leo', rashiIndex: 4, day: 16, hour: 8, minute: 17 },
      { entered: '18 Apr 11:51', rashi: 'Virgo', rashiIndex: 5, day: 18, hour: 11, minute: 51 },
      { entered: '20 Apr 16:30', rashi: 'Libra', rashiIndex: 6, day: 20, hour: 16, minute: 30 },
      { entered: '22 Apr 23:16', rashi: 'Scorpio', rashiIndex: 7, day: 22, hour: 23, minute: 16 },
      { entered: '25 Apr 08:56', rashi: 'Sagittarius', rashiIndex: 8, day: 25, hour: 8, minute: 56 },
      { entered: '27 Apr 21:10', rashi: 'Capricorn', rashiIndex: 9, day: 27, hour: 21, minute: 10 },
      { entered: '30 Apr 09:53', rashi: 'Aquarius', rashiIndex: 10, day: 30, hour: 9, minute: 53 }
    ]
  },
  {
    monthIndex: 5,
    monthName: 'May',
    startsInRashi: 'Aquarius',
    startsInRashiIndex: 10,
    entries: [
      { entered: '02 May 20:22', rashi: 'Pisces', rashiIndex: 11, day: 2, hour: 20, minute: 22 },
      { entered: '05 May 03:14', rashi: 'Aries', rashiIndex: 0, day: 5, hour: 3, minute: 14 },
      { entered: '07 May 06:55', rashi: 'Taurus', rashiIndex: 1, day: 7, hour: 6, minute: 55 },
      { entered: '09 May 08:55', rashi: 'Gemini', rashiIndex: 2, day: 9, hour: 8, minute: 55 },
      { entered: '11 May 10:49', rashi: 'Cancer', rashiIndex: 3, day: 11, hour: 10, minute: 49 },
      { entered: '13 May 13:40', rashi: 'Leo', rashiIndex: 4, day: 13, hour: 13, minute: 40 },
      { entered: '15 May 17:51', rashi: 'Virgo', rashiIndex: 5, day: 15, hour: 17, minute: 51 },
      { entered: '17 May 23:32', rashi: 'Libra', rashiIndex: 6, day: 17, hour: 23, minute: 32 },
      { entered: '20 May 07:02', rashi: 'Scorpio', rashiIndex: 7, day: 20, hour: 7, minute: 2 },
      { entered: '22 May 16:49', rashi: 'Sagittarius', rashiIndex: 8, day: 22, hour: 16, minute: 49 },
      { entered: '25 May 04:52', rashi: 'Capricorn', rashiIndex: 9, day: 25, hour: 4, minute: 52 },
      { entered: '27 May 17:48', rashi: 'Aquarius', rashiIndex: 10, day: 27, hour: 17, minute: 48 },
      { entered: '30 May 05:08', rashi: 'Pisces', rashiIndex: 11, day: 30, hour: 5, minute: 8 }
    ]
  },
  {
    monthIndex: 6,
    monthName: 'June',
    startsInRashi: 'Pisces',
    startsInRashiIndex: 11,
    entries: [
      { entered: '01 Jun 12:49', rashi: 'Aries', rashiIndex: 0, day: 1, hour: 12, minute: 49 },
      { entered: '03 Jun 16:37', rashi: 'Taurus', rashiIndex: 1, day: 3, hour: 16, minute: 37 },
      { entered: '05 Jun 17:49', rashi: 'Gemini', rashiIndex: 2, day: 5, hour: 17, minute: 49 },
      { entered: '07 Jun 18:19', rashi: 'Cancer', rashiIndex: 3, day: 7, hour: 18, minute: 19 },
      { entered: '09 Jun 19:47', rashi: 'Leo', rashiIndex: 4, day: 9, hour: 19, minute: 47 },
      { entered: '11 Jun 23:17', rashi: 'Virgo', rashiIndex: 5, day: 11, hour: 23, minute: 17 },
      { entered: '14 Jun 05:10', rashi: 'Libra', rashiIndex: 6, day: 14, hour: 5, minute: 10 },
      { entered: '16 Jun 13:21', rashi: 'Scorpio', rashiIndex: 7, day: 16, hour: 13, minute: 21 },
      { entered: '18 Jun 23:39', rashi: 'Sagittarius', rashiIndex: 8, day: 18, hour: 23, minute: 39 },
      { entered: '21 Jun 11:48', rashi: 'Capricorn', rashiIndex: 9, day: 21, hour: 11, minute: 48 },
      { entered: '24 Jun 00:50', rashi: 'Aquarius', rashiIndex: 10, day: 24, hour: 0, minute: 50 },
      { entered: '26 Jun 12:51', rashi: 'Pisces', rashiIndex: 11, day: 26, hour: 12, minute: 51 },
      { entered: '28 Jun 21:47', rashi: 'Aries', rashiIndex: 0, day: 28, hour: 21, minute: 47 }
    ]
  },
  {
    monthIndex: 7,
    monthName: 'July',
    startsInRashi: 'Aries',
    startsInRashiIndex: 0,
    entries: [
      { entered: '01 Jul 02:41', rashi: 'Taurus', rashiIndex: 1, day: 1, hour: 2, minute: 41 },
      { entered: '03 Jul 04:12', rashi: 'Gemini', rashiIndex: 2, day: 3, hour: 4, minute: 12 },
      { entered: '05 Jul 04:01', rashi: 'Cancer', rashiIndex: 3, day: 5, hour: 4, minute: 1 },
      { entered: '07 Jul 04:02', rashi: 'Leo', rashiIndex: 4, day: 7, hour: 4, minute: 2 },
      { entered: '09 Jul 05:58', rashi: 'Virgo', rashiIndex: 5, day: 9, hour: 5, minute: 58 },
      { entered: '11 Jul 10:52', rashi: 'Libra', rashiIndex: 6, day: 11, hour: 10, minute: 52 },
      { entered: '13 Jul 18:57', rashi: 'Scorpio', rashiIndex: 7, day: 13, hour: 18, minute: 57 },
      { entered: '16 Jul 05:39', rashi: 'Sagittarius', rashiIndex: 8, day: 16, hour: 5, minute: 39 },
      { entered: '18 Jul 18:03', rashi: 'Capricorn', rashiIndex: 9, day: 18, hour: 18, minute: 3 },
      { entered: '21 Jul 07:03', rashi: 'Aquarius', rashiIndex: 10, day: 21, hour: 7, minute: 3 },
      { entered: '23 Jul 19:18', rashi: 'Pisces', rashiIndex: 11, day: 23, hour: 19, minute: 18 },
      { entered: '26 Jul 05:13', rashi: 'Aries', rashiIndex: 0, day: 26, hour: 5, minute: 13 },
      { entered: '28 Jul 11:38', rashi: 'Taurus', rashiIndex: 1, day: 28, hour: 11, minute: 38 },
      { entered: '30 Jul 14:29', rashi: 'Gemini', rashiIndex: 2, day: 30, hour: 14, minute: 29 }
    ]
  },
  {
    monthIndex: 8,
    monthName: 'August',
    startsInRashi: 'Gemini',
    startsInRashiIndex: 2,
    entries: [
      { entered: '01 Aug 14:47', rashi: 'Cancer', rashiIndex: 3, day: 1, hour: 14, minute: 47 },
      { entered: '03 Aug 14:15', rashi: 'Leo', rashiIndex: 4, day: 3, hour: 14, minute: 15 },
      { entered: '05 Aug 14:49', rashi: 'Virgo', rashiIndex: 5, day: 5, hour: 14, minute: 49 },
      { entered: '07 Aug 18:06', rashi: 'Libra', rashiIndex: 6, day: 7, hour: 18, minute: 6 },
      { entered: '10 Aug 01:06', rashi: 'Scorpio', rashiIndex: 7, day: 10, hour: 1, minute: 6 },
      { entered: '12 Aug 11:33', rashi: 'Sagittarius', rashiIndex: 8, day: 12, hour: 11, minute: 33 },
      { entered: '15 Aug 00:06', rashi: 'Capricorn', rashiIndex: 9, day: 15, hour: 0, minute: 6 },
      { entered: '17 Aug 13:03', rashi: 'Aquarius', rashiIndex: 10, day: 17, hour: 13, minute: 3 },
      { entered: '20 Aug 01:04', rashi: 'Pisces', rashiIndex: 11, day: 20, hour: 1, minute: 4 },
      { entered: '22 Aug 11:10', rashi: 'Aries', rashiIndex: 0, day: 22, hour: 11, minute: 10 },
      { entered: '24 Aug 18:38', rashi: 'Taurus', rashiIndex: 1, day: 24, hour: 18, minute: 38 },
      { entered: '26 Aug 23:06', rashi: 'Gemini', rashiIndex: 2, day: 26, hour: 23, minute: 6 },
      { entered: '29 Aug 00:52', rashi: 'Cancer', rashiIndex: 3, day: 29, hour: 0, minute: 52 },
      { entered: '31 Aug 01:02', rashi: 'Leo', rashiIndex: 4, day: 31, hour: 1, minute: 2 }
    ]
  },
  {
    monthIndex: 9,
    monthName: 'September',
    startsInRashi: 'Leo',
    startsInRashiIndex: 4,
    entries: [
      { entered: '02 Sep 01:12', rashi: 'Virgo', rashiIndex: 5, day: 2, hour: 1, minute: 12 },
      { entered: '04 Sep 03:15', rashi: 'Libra', rashiIndex: 6, day: 4, hour: 3, minute: 15 },
      { entered: '06 Sep 08:46', rashi: 'Scorpio', rashiIndex: 7, day: 6, hour: 8, minute: 46 },
      { entered: '08 Sep 18:16', rashi: 'Sagittarius', rashiIndex: 8, day: 8, hour: 18, minute: 16 },
      { entered: '11 Sep 06:36', rashi: 'Capricorn', rashiIndex: 9, day: 11, hour: 6, minute: 36 },
      { entered: '13 Sep 19:33', rashi: 'Aquarius', rashiIndex: 10, day: 13, hour: 19, minute: 33 },
      { entered: '16 Sep 07:13', rashi: 'Pisces', rashiIndex: 11, day: 16, hour: 7, minute: 13 },
      { entered: '18 Sep 16:47', rashi: 'Aries', rashiIndex: 0, day: 18, hour: 16, minute: 47 },
      { entered: '21 Sep 00:11', rashi: 'Taurus', rashiIndex: 1, day: 21, hour: 0, minute: 11 },
      { entered: '23 Sep 05:31', rashi: 'Gemini', rashiIndex: 2, day: 23, hour: 5, minute: 31 },
      { entered: '25 Sep 08:51', rashi: 'Cancer', rashiIndex: 3, day: 25, hour: 8, minute: 51 },
      { entered: '27 Sep 10:32', rashi: 'Leo', rashiIndex: 4, day: 27, hour: 10, minute: 32 },
      { entered: '29 Sep 11:33', rashi: 'Virgo', rashiIndex: 5, day: 29, hour: 11, minute: 33 }
    ]
  },
  {
    monthIndex: 10,
    monthName: 'October',
    startsInRashi: 'Virgo',
    startsInRashiIndex: 5,
    entries: [
      { entered: '01 Oct 13:25', rashi: 'Libra', rashiIndex: 6, day: 1, hour: 13, minute: 25 },
      { entered: '03 Oct 17:56', rashi: 'Scorpio', rashiIndex: 7, day: 3, hour: 17, minute: 56 },
      { entered: '06 Oct 02:14', rashi: 'Sagittarius', rashiIndex: 8, day: 6, hour: 2, minute: 14 },
      { entered: '08 Oct 13:58', rashi: 'Capricorn', rashiIndex: 9, day: 8, hour: 13, minute: 58 },
      { entered: '11 Oct 02:55', rashi: 'Aquarius', rashiIndex: 10, day: 11, hour: 2, minute: 55 },
      { entered: '13 Oct 14:30', rashi: 'Pisces', rashiIndex: 11, day: 13, hour: 14, minute: 30 },
      { entered: '15 Oct 23:28', rashi: 'Aries', rashiIndex: 0, day: 15, hour: 23, minute: 28 },
      { entered: '18 Oct 06:00', rashi: 'Taurus', rashiIndex: 1, day: 18, hour: 6, minute: 0 },
      { entered: '20 Oct 10:53', rashi: 'Gemini', rashiIndex: 2, day: 20, hour: 10, minute: 53 },
      { entered: '22 Oct 14:42', rashi: 'Cancer', rashiIndex: 3, day: 22, hour: 14, minute: 42 },
      { entered: '24 Oct 17:41', rashi: 'Leo', rashiIndex: 4, day: 24, hour: 17, minute: 41 },
      { entered: '26 Oct 20:09', rashi: 'Virgo', rashiIndex: 5, day: 26, hour: 20, minute: 9 },
      { entered: '28 Oct 22:58', rashi: 'Libra', rashiIndex: 6, day: 28, hour: 22, minute: 58 },
      { entered: '31 Oct 03:30', rashi: 'Scorpio', rashiIndex: 7, day: 31, hour: 3, minute: 30 }
    ]
  },
  {
    monthIndex: 11,
    monthName: 'November',
    startsInRashi: 'Scorpio',
    startsInRashiIndex: 7,
    entries: [
      { entered: '02 Nov 11:05', rashi: 'Sagittarius', rashiIndex: 8, day: 2, hour: 11, minute: 5 },
      { entered: '04 Nov 22:06', rashi: 'Capricorn', rashiIndex: 9, day: 4, hour: 22, minute: 6 },
      { entered: '07 Nov 10:59', rashi: 'Aquarius', rashiIndex: 10, day: 7, hour: 10, minute: 59 },
      { entered: '09 Nov 22:56', rashi: 'Pisces', rashiIndex: 11, day: 9, hour: 22, minute: 56 },
      { entered: '12 Nov 07:55', rashi: 'Aries', rashiIndex: 0, day: 12, hour: 7, minute: 55 },
      { entered: '14 Nov 13:42', rashi: 'Taurus', rashiIndex: 1, day: 14, hour: 13, minute: 42 },
      { entered: '16 Nov 17:22', rashi: 'Gemini', rashiIndex: 2, day: 16, hour: 17, minute: 22 },
      { entered: '18 Nov 20:12', rashi: 'Cancer', rashiIndex: 3, day: 18, hour: 20, minute: 12 },
      { entered: '20 Nov 23:06', rashi: 'Leo', rashiIndex: 4, day: 20, hour: 23, minute: 6 },
      { entered: '23 Nov 02:27', rashi: 'Virgo', rashiIndex: 5, day: 23, hour: 2, minute: 27 },
      { entered: '25 Nov 06:32', rashi: 'Libra', rashiIndex: 6, day: 25, hour: 6, minute: 32 },
      { entered: '27 Nov 12:01', rashi: 'Scorpio', rashiIndex: 7, day: 27, hour: 12, minute: 1 },
      { entered: '29 Nov 19:46', rashi: 'Sagittarius', rashiIndex: 8, day: 29, hour: 19, minute: 46 }
    ]
  },
  {
    monthIndex: 12,
    monthName: 'December',
    startsInRashi: 'Sagittarius',
    startsInRashiIndex: 8,
    entries: [
      { entered: '02 Dec 06:23', rashi: 'Capricorn', rashiIndex: 9, day: 2, hour: 6, minute: 23 },
      { entered: '04 Dec 19:07', rashi: 'Aquarius', rashiIndex: 10, day: 4, hour: 19, minute: 7 },
      { entered: '07 Dec 07:38', rashi: 'Pisces', rashiIndex: 11, day: 7, hour: 7, minute: 38 },
      { entered: '09 Dec 17:26', rashi: 'Aries', rashiIndex: 0, day: 9, hour: 17, minute: 26 },
      { entered: '11 Dec 23:26', rashi: 'Taurus', rashiIndex: 1, day: 11, hour: 23, minute: 26 },
      { entered: '14 Dec 02:21', rashi: 'Gemini', rashiIndex: 2, day: 14, hour: 2, minute: 21 },
      { entered: '16 Dec 03:44', rashi: 'Cancer', rashiIndex: 3, day: 16, hour: 3, minute: 44 },
      { entered: '18 Dec 05:10', rashi: 'Leo', rashiIndex: 4, day: 18, hour: 5, minute: 10 },
      { entered: '20 Dec 07:48', rashi: 'Virgo', rashiIndex: 5, day: 20, hour: 7, minute: 48 },
      { entered: '22 Dec 12:13', rashi: 'Libra', rashiIndex: 6, day: 22, hour: 12, minute: 13 },
      { entered: '24 Dec 18:39', rashi: 'Scorpio', rashiIndex: 7, day: 24, hour: 18, minute: 39 },
      { entered: '27 Dec 03:14', rashi: 'Sagittarius', rashiIndex: 8, day: 27, hour: 3, minute: 14 },
      { entered: '29 Dec 14:03', rashi: 'Capricorn', rashiIndex: 9, day: 29, hour: 14, minute: 3 }
    ]
  }
];
