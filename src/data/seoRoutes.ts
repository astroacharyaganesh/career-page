import {
  HOROSCOPE_PERIODS,
  HoroscopePeriodSlug,
  PERIOD_TO_SLUG,
  SLUG_TO_PERIOD,
  ZODIAC_HOROSCOPES,
  ZodiacId,
  getZodiacProfile
} from './horoscopeData';

export interface BreadcrumbItem {
  label: string;
  href: string;
}

export type AppRoute =
  | { kind: 'home'; pathname: '/' }
  | { kind: 'horoscope-hub'; pathname: '/horoscope/' }
  | {
      kind: 'horoscope-detail';
      pathname: `/horoscope/${HoroscopePeriodSlug}/${ZodiacId}/`;
      periodSlug: HoroscopePeriodSlug;
      signId: ZodiacId;
    }
  | { kind: 'panchang-hub'; pathname: '/panchang/' }
  | { kind: 'panchang-today'; pathname: '/panchang/today-panchang/' }
  | { kind: 'blog-post'; pathname: '/blogs/main-door-vastu/' }
  | { kind: 'main-door-vastu-service'; pathname: '/services/main-door-vastu/' }
  | { kind: 'about-us'; pathname: '/about-us/' }
  | { kind: 'astrologers'; pathname: '/astrologers/' }
  | { kind: 'reports'; pathname: '/reports/' }
  | { kind: 'thank-you'; pathname: '/thank-you/' };

export const SITE_BASE_URL = 'https://acharyaganesh.com';

export function normalizePathname(rawInput: string): string {
  const withoutOrigin = rawInput
    .replace(/^https?:\/\/[^/]+/i, '')
    .split('#')[0]
    .split('?')[0]
    .trim();

  if (!withoutOrigin || withoutOrigin === '/') {
    return '/';
  }

  const collapsed = `/${withoutOrigin.replace(/^\/+|\/+$/g, '')}/`;
  return collapsed.toLowerCase();
}

export function parseAppRoute(rawUrl: string): AppRoute {
  const pathname = normalizePathname(rawUrl);

  if (pathname === '/') return { kind: 'home', pathname: '/' };
  if (pathname === '/horoscope/') return { kind: 'horoscope-hub', pathname: '/horoscope/' };
  if (pathname === '/panchang/') return { kind: 'panchang-hub', pathname: '/panchang/' };
  if (pathname === '/panchang/today-panchang/') {
    return { kind: 'panchang-today', pathname: '/panchang/today-panchang/' };
  }
  if (pathname === '/blogs/main-door-vastu/') {
    return { kind: 'blog-post', pathname: '/blogs/main-door-vastu/' };
  }
  if (pathname === '/services/main-door-vastu/') {
    return { kind: 'main-door-vastu-service', pathname: '/services/main-door-vastu/' };
  }
  if (pathname === '/about-us/' || pathname === '/about/') {
    return { kind: 'about-us', pathname: '/about-us/' };
  }
  if (pathname === '/astrologers/') {
    return { kind: 'astrologers', pathname: '/astrologers/' };
  }
  if (pathname === '/reports/') {
    return { kind: 'reports', pathname: '/reports/' };
  }
  if (pathname === '/thank-you/') {
    return { kind: 'thank-you', pathname: '/thank-you/' };
  }

  const horoscopeMatch = pathname.match(
    /^\/horoscope\/(daily-horoscope|weekly-horoscope|monthly-horoscope|yearly-horoscope)\/(aries|taurus|gemini|cancer|leo|virgo|libra|scorpio|sagittarius|capricorn|aquarius|pisces)\/$/
  );

  if (horoscopeMatch) {
    const periodSlug = horoscopeMatch[1] as HoroscopePeriodSlug;
    const signId = horoscopeMatch[2] as ZodiacId;
    return {
      kind: 'horoscope-detail',
      pathname: `/horoscope/${periodSlug}/${signId}/`,
      periodSlug,
      signId
    };
  }

  return { kind: 'home', pathname: '/' };
}

export interface RouteSeoMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  jsonLd: Record<string, unknown>;
}

export function getRouteSeoMetadata(route: AppRoute): RouteSeoMetadata {
  const canonicalUrl = `${SITE_BASE_URL}${route.pathname}`;

  switch (route.kind) {
    case 'horoscope-hub':
      return {
        title: 'Daily, Weekly, Monthly & Yearly Vedic Horoscope | Acharya Ganesh',
        description:
          'Explore authentic Vedic Moon Sign (Chandra Rashi) horoscopes across all 12 zodiac signs guided by Hanish Bagga at Acharya Ganesh.',
        canonicalUrl,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Acharya Ganesh Vedic Horoscope Hub',
          url: canonicalUrl
        }
      };

    case 'horoscope-detail': {
      const profile = getZodiacProfile(route.signId);
      const period = SLUG_TO_PERIOD[route.periodSlug];
      return {
        title: `${profile.name} (${profile.vedicName}) ${period} Horoscope | Acharya Ganesh`,
        description: `Read ${profile.name} (${profile.vedicName} Rashi) ${period.toLowerCase()} predictions for career, love, finance, family and remedies at Acharya Ganesh.`,
        canonicalUrl,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: `${profile.name} (${profile.vedicName}) ${period} Horoscope`,
          url: canonicalUrl
        }
      };
    }

    case 'panchang-hub':
    case 'panchang-today':
      return {
        title: 'Today Panchang, Tithi, Nakshatra & Choghadiya | Acharya Ganesh',
        description:
          'Daily Vedic Panchang with Tithi, Nakshatra, Yoga, Karana, Rahu Kaal, Abhijit Muhurat and Choghadiya timings.',
        canonicalUrl,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Today Panchang | Acharya Ganesh',
          url: canonicalUrl
        }
      };

    case 'blog-post':
      return {
        title: 'Main Door Vastu: Directions, Remedies & Practical Guide | Acharya Ganesh',
        description:
          'Comprehensive Main Door Vastu guide covering ideal directions, entrance elements, common defects, and practical Astro Vastu remedies.',
        canonicalUrl,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'Main Door Vastu: Complete Directions & Practical Remedies Guide',
          url: canonicalUrl
        }
      };

    case 'main-door-vastu-service':
      return {
        title: 'Main Door Vastu Consultation & Varshphal Report 2027 | Acharya Ganesh',
        description:
          'Personalised Varshphal Report 2027 and Main Door Vastu guidance by Acharya Ganesh with verified ordering and instant report delivery.',
        canonicalUrl,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Main Door Vastu & Varshphal Report 2027',
          url: canonicalUrl
        }
      };

    case 'about-us':
      return {
        title: 'About Acharya Ganesh & Hanish Bagga | Vedic Astrology & Vastu',
        description:
          'Meet Hanish Bagga and the Acharya Ganesh team—offering authentic Vedic astrology, Astro Vastu, and structured Jyotish education worldwide.',
        canonicalUrl,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'About Acharya Ganesh',
          url: canonicalUrl
        }
      };

    case 'astrologers':
      return {
        title: 'Certified Vedic Astrologers & Vastu Consultants | Acharya Ganesh',
        description:
          'Consult experienced Vedic astrologers and Vastu advisors mentored by Hanish Bagga across career, marriage, business, and property decisions.',
        canonicalUrl,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Acharya Ganesh Astrologers',
          url: canonicalUrl
        }
      };

    case 'reports':
      return {
        title: 'Varshphal Report 2027 — 35-Page Personalised Vedic Blueprint | Acharya Ganesh',
        description:
          'Generate your personalised 35-page Varshphal 2027 PDF report in 10 Indian languages with D1/D9 charts, timing map, and Chandra Gochar.',
        canonicalUrl,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: 'Varshphal Report 2027',
          url: canonicalUrl
        }
      };

    case 'thank-you':
      return {
        title: 'Order Confirmed — Varshphal Report 2027 | Acharya Ganesh',
        description:
          'Your verified Varshphal Report 2027 order confirmation and PDF download portal at Acharya Ganesh.',
        canonicalUrl,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Varshphal Order Confirmation',
          url: canonicalUrl
        }
      };

    case 'home':
    default:
      return {
        title: 'Acharya Ganesh — Vedic Astrology, Vastu & Varshphal Guidance',
        description:
          'Authentic Vedic Astrology, Astro Vastu, Daily Panchang, Horoscopes & Varshphal 2027 Reports by Hanish Bagga and Acharya Ganesh.',
        canonicalUrl,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Acharya Ganesh',
          url: SITE_BASE_URL
        }
      };
  }
}

export function getAllPrerenderPaths(): string[] {
  const paths: string[] = [
    '/',
    '/horoscope/',
    '/panchang/',
    '/panchang/today-panchang/',
    '/blogs/main-door-vastu/',
    '/services/main-door-vastu/',
    '/about-us/',
    '/astrologers/',
    '/reports/',
    '/thank-you/'
  ];

  for (const period of HOROSCOPE_PERIODS) {
    const slug = PERIOD_TO_SLUG[period];
    for (const sign of ZODIAC_HOROSCOPES) {
      paths.push(`/horoscope/${slug}/${sign.id}/`);
    }
  }

  return paths;
}

// Per user requirement: all pages on this site must carry noindex and be excluded from sitemap.xml
export function getAllSitemapPaths(): string[] {
  return [];
}

export function buildSitemapXml(_baseUrl?: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>\n`;
}
