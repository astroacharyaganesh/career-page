import { PACK_EN, PACK_HI, PACK_MR } from './locales/packsEnHiMr';
import { PACK_GU, PACK_PA, PACK_TA } from './locales/packsGuPaTa';
import { PACK_BN, PACK_KN, PACK_ML, PACK_TE } from './locales/packsSouthEast';
import type {
  LanguageFontSpec,
  LifeDomainKey,
  PlanetAbbr,
  RatingCode,
  ReportLanguageCode,
  ReportLanguageOption,
  VarshphalLocalePack
} from './locales/types';

export type {
  LanguageFontSpec,
  LifeDomainKey,
  PlanetAbbr,
  RatingCode,
  ReportLanguageCode,
  ReportLanguageOption,
  VarshphalLocalePack
};

export const REPORT_LANGUAGE_OPTIONS: ReportLanguageOption[] = [
  { code: 'en', nativeLabel: 'English', dropdownLabel: 'English (Default)', fileTag: 'EN' },
  { code: 'hi', nativeLabel: 'हिन्दी', dropdownLabel: 'हिन्दी (Hindi)', fileTag: 'HI' },
  { code: 'mr', nativeLabel: 'मराठी', dropdownLabel: 'मराठी (Marathi)', fileTag: 'MR' },
  { code: 'gu', nativeLabel: 'ગુજરાતી', dropdownLabel: 'ગુજરાતી (Gujarati)', fileTag: 'GU' },
  { code: 'pa', nativeLabel: 'ਪੰਜਾਬੀ', dropdownLabel: 'ਪੰਜਾਬੀ (Punjabi)', fileTag: 'PA' },
  { code: 'ta', nativeLabel: 'தமிழ்', dropdownLabel: 'தமிழ் (Tamil)', fileTag: 'TA' },
  { code: 'bn', nativeLabel: 'বাংলা', dropdownLabel: 'বাংলা (Bengali)', fileTag: 'BN' },
  { code: 'te', nativeLabel: 'తెలుగు', dropdownLabel: 'తెలుగు (Telugu)', fileTag: 'TE' },
  { code: 'kn', nativeLabel: 'ಕನ್ನಡ', dropdownLabel: 'ಕನ್ನಡ (Kannada)', fileTag: 'KN' },
  { code: 'ml', nativeLabel: 'മലയാളം', dropdownLabel: 'മലയാളം (Malayalam)', fileTag: 'ML' }
];

export const LANGUAGE_FONT_SPECS: Record<ReportLanguageCode, LanguageFontSpec> = {
  en: {
    serifUrl: '/fonts/DejaVuSerif.ttf',
    sansRegularUrl: '/fonts/DejaVuSans.ttf',
    sansBoldUrl: '/fonts/DejaVuSans-Bold.ttf',
    serifName: 'DejaVuSerif',
    sansName: 'DejaVuSans'
  },
  hi: {
    serifUrl: '/fonts/NotoSerifDevanagari-Regular.ttf',
    sansRegularUrl: '/fonts/NotoSansDevanagari-Regular.ttf',
    sansBoldUrl: '/fonts/NotoSansDevanagari-Bold.ttf',
    serifName: 'NotoSerifDevanagari',
    sansName: 'NotoSansDevanagari'
  },
  mr: {
    serifUrl: '/fonts/NotoSerifDevanagari-Regular.ttf',
    sansRegularUrl: '/fonts/NotoSansDevanagari-Regular.ttf',
    sansBoldUrl: '/fonts/NotoSansDevanagari-Bold.ttf',
    serifName: 'NotoSerifDevanagari',
    sansName: 'NotoSansDevanagari'
  },
  gu: {
    serifUrl: '/fonts/NotoSerifGujarati-Regular.ttf',
    sansRegularUrl: '/fonts/NotoSansGujarati-Regular.ttf',
    sansBoldUrl: '/fonts/NotoSansGujarati-Bold.ttf',
    serifName: 'NotoSerifGujarati',
    sansName: 'NotoSansGujarati'
  },
  pa: {
    serifUrl: '/fonts/NotoSerifGurmukhi-Regular.ttf',
    sansRegularUrl: '/fonts/NotoSansGurmukhi-Regular.ttf',
    sansBoldUrl: '/fonts/NotoSansGurmukhi-Bold.ttf',
    serifName: 'NotoSerifGurmukhi',
    sansName: 'NotoSansGurmukhi'
  },
  ta: {
    serifUrl: '/fonts/NotoSerifTamil-Regular.ttf',
    sansRegularUrl: '/fonts/NotoSansTamil-Regular.ttf',
    sansBoldUrl: '/fonts/NotoSansTamil-Bold.ttf',
    serifName: 'NotoSerifTamil',
    sansName: 'NotoSansTamil'
  },
  bn: {
    serifUrl: '/fonts/NotoSerifBengali-Regular.ttf',
    sansRegularUrl: '/fonts/NotoSansBengali-Regular.ttf',
    sansBoldUrl: '/fonts/NotoSansBengali-Bold.ttf',
    serifName: 'NotoSerifBengali',
    sansName: 'NotoSansBengali'
  },
  te: {
    serifUrl: '/fonts/NotoSerifTelugu-Regular.ttf',
    sansRegularUrl: '/fonts/NotoSansTelugu-Regular.ttf',
    sansBoldUrl: '/fonts/NotoSansTelugu-Bold.ttf',
    serifName: 'NotoSerifTelugu',
    sansName: 'NotoSansTelugu'
  },
  kn: {
    serifUrl: '/fonts/NotoSerifKannada-Regular.ttf',
    sansRegularUrl: '/fonts/NotoSansKannada-Regular.ttf',
    sansBoldUrl: '/fonts/NotoSansKannada-Bold.ttf',
    serifName: 'NotoSerifKannada',
    sansName: 'NotoSansKannada'
  },
  ml: {
    serifUrl: '/fonts/NotoSerifMalayalam-Regular.ttf',
    sansRegularUrl: '/fonts/NotoSansMalayalam-Regular.ttf',
    sansBoldUrl: '/fonts/NotoSansMalayalam-Bold.ttf',
    serifName: 'NotoSerifMalayalam',
    sansName: 'NotoSansMalayalam'
  }
};

const PACK_REGISTRY: Record<ReportLanguageCode, VarshphalLocalePack> = {
  en: PACK_EN,
  hi: PACK_HI,
  mr: PACK_MR,
  gu: PACK_GU,
  pa: PACK_PA,
  ta: PACK_TA,
  bn: PACK_BN,
  te: PACK_TE,
  kn: PACK_KN,
  ml: PACK_ML
};

export function getLanguageOption(code: ReportLanguageCode): ReportLanguageOption {
  return REPORT_LANGUAGE_OPTIONS.find((item) => item.code === code) || REPORT_LANGUAGE_OPTIONS[0];
}

export function getVarshphalLocale(code: ReportLanguageCode): VarshphalLocalePack {
  return PACK_REGISTRY[code] || PACK_EN;
}

const loadedFontPromises = new Map<string, Promise<{ serifFamily: string; sansFamily: string }>>();

export async function ensureBrowserLanguageFonts(
  code: ReportLanguageCode
): Promise<{ serifFamily: string; sansFamily: string }> {
  const spec = LANGUAGE_FONT_SPECS[code] || LANGUAGE_FONT_SPECS.en;
  if (code === 'en' || typeof window === 'undefined' || typeof FontFace === 'undefined') {
    return {
      serifFamily: '"Cormorant Garamond", Georgia, serif',
      sansFamily: '"Plus Jakarta Sans", system-ui, sans-serif'
    };
  }

  const existing = loadedFontPromises.get(spec.sansName);
  if (existing) {
    return existing;
  }

  const promise = (async () => {
    try {
      const regularFace = new FontFace(spec.sansName, `url(${spec.sansRegularUrl})`, {
        weight: '400'
      });
      const boldFace = new FontFace(spec.sansName, `url(${spec.sansBoldUrl})`, { weight: '700' });
      const serifFace = new FontFace(spec.serifName, `url(${spec.serifUrl})`, { weight: '400' });
      const loaded = await Promise.all([regularFace.load(), boldFace.load(), serifFace.load()]);
      for (const face of loaded) {
        document.fonts.add(face);
      }
      return {
        serifFamily: `"${spec.serifName}", "Cormorant Garamond", Georgia, serif`,
        sansFamily: `"${spec.sansName}", system-ui, sans-serif`
      };
    } catch {
      return {
        serifFamily: '"Cormorant Garamond", Georgia, serif',
        sansFamily: '"Plus Jakarta Sans", system-ui, sans-serif'
      };
    }
  })();

  loadedFontPromises.set(spec.sansName, promise);
  return promise;
}

const EN_MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function translateTransitDate(dateStr: string, lang: ReportLanguageCode): string {
  if (lang === 'en') return dateStr;
  const pack = getVarshphalLocale(lang);
  let out = dateStr;
  EN_MONTH_SHORT.forEach((enM, idx) => {
    const localized = pack.shortMonths[idx];
    if (localized && out.includes(enM)) {
      out = out.replace(new RegExp(`\\b${enM}\\b`, 'g'), localized);
    }
  });
  return out;
}
