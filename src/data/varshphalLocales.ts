import { EN_PACK, HI_PACK, MR_PACK } from './locales/packsEnHiMr';
import { GU_PACK, PA_PACK, TA_PACK } from './locales/packsGuPaTa';
import { BN_PACK, KN_PACK, ML_PACK, TE_PACK } from './locales/packsSouthEast';
import {
  REPORT_LANGUAGE_OPTIONS,
  type LanguageOption,
  type PlanetAbbr,
  type PlanetKey,
  type ReportLanguageCode,
  type VarshphalLocalePack
} from './locales/types';

export {
  REPORT_LANGUAGE_OPTIONS,
  type LanguageOption,
  type PlanetAbbr,
  type PlanetKey,
  type ReportLanguageCode,
  type VarshphalLocalePack
};

export const VARSHPHAL_LOCALES: Record<ReportLanguageCode, VarshphalLocalePack> = {
  en: EN_PACK,
  hi: HI_PACK,
  mr: MR_PACK,
  gu: GU_PACK,
  pa: PA_PACK,
  ta: TA_PACK,
  bn: BN_PACK,
  te: TE_PACK,
  kn: KN_PACK,
  ml: ML_PACK
};

export function getVarshphalLocale(lang?: ReportLanguageCode): VarshphalLocalePack {
  if (!lang || !(lang in VARSHPHAL_LOCALES)) return EN_PACK;
  return VARSHPHAL_LOCALES[lang];
}

export function getLanguageOption(lang?: ReportLanguageCode): LanguageOption {
  return REPORT_LANGUAGE_OPTIONS.find((opt) => opt.code === lang) ?? REPORT_LANGUAGE_OPTIONS[0];
}

const ENG_SHORT_MONTH_RE = /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/g;
const ENG_SHORT_MONTH_MAP: Record<string, number> = {
  Jan: 0,
  Feb: 1,
  Mar: 2,
  Apr: 3,
  May: 4,
  Jun: 5,
  Jul: 6,
  Aug: 7,
  Sep: 8,
  Oct: 9,
  Nov: 10,
  Dec: 11
};

/**
 * Localizes transit date timestamps such as "16 Dec '26 10:29" or "25 Jan, 00:52"
 * using the selected language's short month labels while keeping numbers/time crisp.
 */
export function translateTransitDate(dateStr: string, lang?: ReportLanguageCode): string {
  if (!lang || lang === 'en') return dateStr;
  const pack = getVarshphalLocale(lang);
  return dateStr.replace(ENG_SHORT_MONTH_RE, (abbr) => {
    const idx = ENG_SHORT_MONTH_MAP[abbr];
    return idx !== undefined ? pack.shortMonths[idx] : abbr;
  });
}

export function formatLocalizedBirthDate(isoDate: string, lang?: ReportLanguageCode): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  const pack = getVarshphalLocale(lang);
  return `${d} ${pack.months[m - 1] || ''} ${y}`;
}

export function translateNoneOrEmpty(text: string, lang?: ReportLanguageCode): string {
  if (!lang || lang === 'en') return text;
  const pack = getVarshphalLocale(lang);
  if (text === 'None this month') return pack.ui.noneThisMonth;
  if (text === 'None') return pack.ui.noneWord;
  return text;
}

const loadedFontPromises = new Map<
  string,
  Promise<{ serifFamily: string; sansFamily: string }>
>();

/**
 * Dynamically loads bundled Noto Sans + Noto Serif fonts from /fonts/ into document.fonts
 * for crisp HarfBuzz OpenType shaping in both the interactive report view and PDF canvas overlay.
 */
export function ensureBrowserLanguageFonts(
  lang?: ReportLanguageCode
): Promise<{ serifFamily: string; sansFamily: string }> {
  const opt = getLanguageOption(lang);
  if (!opt.fontConfig || typeof document === 'undefined' || typeof FontFace === 'undefined') {
    return Promise.resolve({
      serifFamily: '"Cormorant Garamond", Georgia, serif',
      sansFamily: '"Plus Jakarta Sans", system-ui, sans-serif'
    });
  }

  const cacheKey = opt.fontConfig.sansFamily;
  const existing = loadedFontPromises.get(cacheKey);
  if (existing) return existing;

  const { serifFamily, serifUrl, sansFamily, sansUrl, sansBoldUrl } = opt.fontConfig;

  const promise = (async () => {
    try {
      const specs = [
        { family: serifFamily, url: serifUrl, weight: '400' },
        { family: sansFamily, url: sansUrl, weight: '400' },
        { family: sansFamily, url: sansBoldUrl, weight: '700' }
      ];
      await Promise.all(
        specs.map(async (spec) => {
          const already = Array.from(document.fonts).some(
            (f) => f.family.replace(/['"]/g, '') === spec.family && f.weight === spec.weight && f.status === 'loaded'
          );
          if (already) return;
          const face = new FontFace(spec.family, `url(${spec.url})`, {
            weight: spec.weight,
            style: 'normal'
          });
          const loaded = await face.load();
          document.fonts.add(loaded);
        })
      );
      await document.fonts.ready;
    } catch {
      // Fallback to OS Indic fonts gracefully
    }
    return {
      serifFamily: `"${serifFamily}", "Cormorant Garamond", Georgia, serif`,
      sansFamily: `"${sansFamily}", "Plus Jakarta Sans", system-ui, sans-serif`
    };
  })();

  loadedFontPromises.set(cacheKey, promise);
  return promise;
}
