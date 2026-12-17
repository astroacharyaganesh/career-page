export const ACHARYA_GANESH_YOUTUBE_VIDEOS_URL =
  'https://www.youtube.com/@acharyaganeshchannel/videos';

export interface HoroscopeVideoItem {
  id: string;
  kind: 'monthly' | 'yearly';
  title: string;
  publishedAt: string;
  thumbnail: string;
  url: string;
}

export interface HoroscopeVideosPayload {
  channelUrl: string;
  source: string;
  monthly: HoroscopeVideoItem;
  yearly: HoroscopeVideoItem;
}

export const INITIAL_HOROSCOPE_VIDEOS: HoroscopeVideosPayload = {
  channelUrl: 'https://www.youtube.com/@acharyaganeshchannel',
  source: 'fallback',
  monthly: {
    id: 'uWVB3_2B_FI',
    kind: 'monthly',
    title: 'Monthly Transit & Rashi Impact: Stock Market, Gold, Silver & Career | All 12 Zodiacs',
    publishedAt: '2026-11-12T13:16:18+00:00',
    thumbnail: 'https://i.ytimg.com/vi/uWVB3_2B_FI/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=uWVB3_2B_FI'
  },
  yearly: {
    id: 'Pg9lREY2YNQ',
    kind: 'yearly',
    title: 'Yearly Horoscope 2026–2027: Ketu, Mars & Jupiter Major Transit | Hanish Bagga',
    publishedAt: '2026-11-17T12:30:34+00:00',
    thumbnail: 'https://i.ytimg.com/vi/Pg9lREY2YNQ/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=Pg9lREY2YNQ'
  }
};

const UTC_MONTH_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec'
];

export function formatVideoDateUtc(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return 'Recent Forecast';
  }
  const day = String(parsed.getUTCDate()).padStart(2, '0');
  const month = UTC_MONTH_SHORT[parsed.getUTCMonth()];
  const year = parsed.getUTCFullYear();
  return `${day} ${month} ${year}`;
}
