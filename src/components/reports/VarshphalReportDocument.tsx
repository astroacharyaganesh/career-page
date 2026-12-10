import React, { useEffect, useState } from 'react';
import {
  formatCombinedCautionDates,
  type LifeDomainKey,
  type RatingCode,
  type VarshphalReportData
} from '../../data/varshphalEngine';
import {
  ensureBrowserLanguageFonts,
  getVarshphalLocale,
  translateTransitDate
} from '../../data/varshphalLocales';
import { CHANDRA_GOCHAR_2027 } from '../../data/varshphalTransits2027';
import { VarshphalNorthIndianChart } from './VarshphalNorthIndianChart';

interface VarshphalReportDocumentProps {
  report: VarshphalReportData;
  onOpenBooking?: () => void;
}

const RATING_CELL_STYLES: Record<RatingCode, string> = {
  S: 'bg-[#E3ECDF] text-[#24532D]',
  P: 'bg-[#F3ECDF] text-[#5E4632]',
  M: 'bg-[#FBEBD7] text-[#8F4A17]',
  R: 'bg-[#F6E2DF] text-[#7E251F]'
};

const RATING_PILL_STYLES_BY_CODE: Record<RatingCode, string> = {
  S: 'bg-[#E3ECDF] text-[#24532D]',
  P: 'bg-[#F3ECDF] text-[#5E4632]',
  M: 'bg-[#FBEBD7] text-[#8F4A17]',
  R: 'bg-[#F6E2DF] text-[#7E251F]'
};

const DOMAIN_ORDER: LifeDomainKey[] = [
  'Health',
  'Relationships',
  'Career',
  'Education',
  'Travel',
  'Vehicle Purchase'
];

function scrollToPage(pageNumber: number) {
  if (typeof document === 'undefined') return;
  const el = document.getElementById(`vp-page-${pageNumber}`);
  el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function CoverChakraSvg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 220" className={className} fill="none" aria-hidden="true">
      <circle cx="110" cy="110" r="98" stroke="#7A493A" strokeWidth="0.9" />
      <circle cx="110" cy="110" r="82" stroke="#6E4134" strokeWidth="0.7" />
      {Array.from({ length: 24 }).map((_, i) => {
        const rad = (i * 15 * Math.PI) / 180;
        const r1 = 83;
        const r2 = i % 2 === 0 ? 96 : 90;
        return (
          <line
            key={i}
            x1={110 + r1 * Math.cos(rad)}
            y1={110 + r1 * Math.sin(rad)}
            x2={110 + r2 * Math.cos(rad)}
            y2={110 + r2 * Math.sin(rad)}
            stroke="#875544"
            strokeWidth="0.75"
          />
        );
      })}
      {Array.from({ length: 8 }).map((_, i) => {
        const rad = ((i * 45 + 22.5) * Math.PI) / 180;
        return (
          <circle
            key={i}
            cx={110 + 90 * Math.cos(rad)}
            cy={110 + 90 * Math.sin(rad)}
            r="2.4"
            fill="#F3CA7A"
          />
        );
      })}
      <circle cx="110" cy="110" r="56" stroke="#7A493A" strokeWidth="0.8" />
      <rect x="70" y="70" width="80" height="80" stroke="#7A493A" strokeWidth="0.8" />
      <rect
        x="70"
        y="70"
        width="80"
        height="80"
        transform="rotate(45 110 110)"
        stroke="#7A493A"
        strokeWidth="0.8"
      />
      <line x1="101" y1="110" x2="119" y2="110" stroke="#E5A952" strokeWidth="1.3" />
      <line x1="110" y1="101" x2="110" y2="119" stroke="#E5A952" strokeWidth="1.3" />
    </svg>
  );
}

interface ContentPageShellProps {
  pageNumber: number;
  headerPrefix: string;
  eyebrow: string;
  headerBrand: string;
  firstNameUpper: string;
  privateReportFooter: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

const ContentPageShell: React.FC<ContentPageShellProps> = ({
  pageNumber,
  headerPrefix,
  eyebrow,
  headerBrand,
  firstNameUpper,
  privateReportFooter,
  title,
  subtitle,
  children
}) => {
  const pageStr = `${String(pageNumber).padStart(2, '0')} / 35`;

  return (
    <article
      id={`vp-page-${pageNumber}`}
      className="varshphal-page varshphal-page-break bg-[#FFFDF9] text-[#27120C] shadow-[0_14px_40px_-16px_rgba(39,18,12,0.22)] border border-[#E4D4BE] flex flex-col justify-between overflow-hidden mx-auto"
    >
      <div>
        <div className="bg-[#F4EAD8] px-9 pt-5 pb-5 border-b border-[#E5D5BF]">
          <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.06em] pb-2 border-b border-[#DECCB4]">
            <span className="text-[#7E2A20]">
              {headerPrefix} / {eyebrow}
            </span>
            <span className="text-[#6D4F3C]">
              {headerBrand} / {firstNameUpper} 2027
            </span>
          </div>

          <div className="mt-4">
            <div className="w-7 h-[3px] bg-[#DF8B26] rounded-xs mb-2" />
            <h2 className="font-serif-display text-[30px] leading-[1.12] font-normal text-[#27120C] tracking-[-0.01em]">
              {title}
            </h2>
            <p className="text-[12px] text-[#665042] mt-1.5">{subtitle}</p>
          </div>
        </div>

        <div className="px-9 pt-5 pb-3">{children}</div>
      </div>

      <footer className="px-9 pb-5 pt-2">
        <div className="border-t border-[#E6D7C4] pt-2.5 flex items-center justify-between text-[10.5px] text-[#5C4638]">
          <span>{privateReportFooter}</span>
          <span className="tabular-nums font-medium">{pageStr}</span>
        </div>
      </footer>
    </article>
  );
};

interface OfferStripProps {
  badge: string;
  text: string;
  buttonLabel: string;
  onAction: () => void;
}

const OfferStrip: React.FC<OfferStripProps> = ({ badge, text, buttonLabel, onAction }) => (
  <div className="rounded-lg border border-[#E6D3B8] bg-[#F7EBDA] px-4 py-2.5 flex items-center justify-between gap-4">
    <div className="border-l-[3px] border-[#DF8B26] pl-3">
      <div className="text-[10px] font-bold uppercase tracking-[0.06em] text-[#7E2A20]">
        {badge}
      </div>
      <div className="text-[12px] font-semibold text-[#27120C] mt-0.5">{text}</div>
    </div>
    <button
      type="button"
      onClick={onAction}
      className="shrink-0 px-4 py-2 rounded-md bg-[#7B2016] hover:bg-[#611810] text-white text-[11.5px] font-semibold inline-flex items-center gap-2 transition cursor-pointer whitespace-nowrap"
    >
      <span>{buttonLabel}</span>
      <span className="w-4 h-4 rounded-full bg-white text-[#7B2016] inline-flex items-center justify-center text-[10px] font-bold">
        →
      </span>
    </button>
  </div>
);

export const VarshphalReportDocument: React.FC<VarshphalReportDocumentProps> = ({
  report,
  onOpenBooking
}) => {
  const locale = getVarshphalLocale(report.language);
  const { ui, templates } = locale;
  const isEnglish = report.language === 'en';

  const [fontFamilies, setFontFamilies] = useState<{ serifFamily: string; sansFamily: string }>({
    serifFamily: '"Playfair Display", Georgia, serif',
    sansFamily: '"Plus Jakarta Sans", system-ui, sans-serif'
  });

  useEffect(() => {
    let active = true;
    ensureBrowserLanguageFonts(report.language).then((loaded) => {
      if (active) setFontFamilies(loaded);
    });
    return () => {
      active = false;
    };
  }, [report.language]);

  const handleOfferClick = () => {
    if (onOpenBooking) {
      onOpenBooking();
    } else {
      scrollToPage(35);
    }
  };

  const whatsappText = encodeURIComponent(
    `Namaste Acharya Ganesh team, I would like to claim my 15% OFF consultation offer for my Varshphal 2027 Report (Name: ${report.fullName}, Ref: ${report.referenceCode}, Language: ${report.language.toUpperCase()}).`
  );
  const whatsappUrl = `https://wa.me/917300004326?text=${whatsappText}`;

  const lagnaPairLabel = isEnglish
    ? `${report.lagna.d1RashiVedic} · ${report.lagna.d1Rashi}`
    : report.lagna.d1Rashi;

  const moonPairLabel = isEnglish
    ? `${report.moon.d1RashiVedic} · ${report.moon.d1Rashi}`
    : report.moon.d1Rashi;

  const d1ChartEyebrow = isEnglish
    ? `D1 / ${report.lagna.d1RashiVedic.toUpperCase()} (${report.lagna.d1Rashi.toUpperCase()})`
    : `D1 / ${report.lagna.d1Rashi}`;

  const d9ChartEyebrow = isEnglish
    ? `D9 / ${report.lagna.d9RashiVedic.toUpperCase()} (${report.lagna.d9Rashi.toUpperCase()})`
    : `D9 / ${report.lagna.d9Rashi}`;

  const rootStyle = !isEnglish
    ? ({
        fontFamily: fontFamilies.sansFamily,
        '--vp-serif': fontFamilies.serifFamily,
        '--vp-sans': fontFamilies.sansFamily
      } as React.CSSProperties)
    : undefined;

  return (
    <div
      id="varshphal-print-root"
      data-vp-lang={report.language}
      style={rootStyle}
      className="space-y-8 print:space-y-0"
    >
      {/* ============================================================ */}
      {/* PAGE 1: DARK ESPRESSO BURGUNDY COVER (01 / 35)               */}
      {/* ============================================================ */}
      <article
        id="vp-page-1"
        className="varshphal-page varshphal-page-break bg-[#270D09] text-[#FBF5EA] shadow-[0_18px_46px_-16px_rgba(20,5,3,0.45)] flex flex-col justify-between overflow-hidden mx-auto relative"
      >
        <div className="h-[5px] w-full bg-[#D9821E]" />

        <div className="px-11 pt-7 pb-8 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-[#4E2820]">
              <div className="w-20 h-20 rounded-xl border border-[#724135] bg-[#361510] p-1.5 flex items-center justify-center overflow-hidden">
                <img
                  src="/ag-images/logo.webp"
                  alt="Acharya Ganesh"
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#F0BE82]">
                {ui.personalReportTag}
              </div>
            </div>

            <div className="grid grid-cols-12 gap-5 items-center mt-8">
              <div className="col-span-7">
                <div className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#E6AE6F] mb-3">
                  {ui.coverEyebrow}
                </div>
                <h1 className="font-serif-display text-[52px] leading-[1.05] font-normal text-white tracking-[-0.02em]">
                  {ui.coverTitle}
                </h1>
                <div className="font-serif-display text-[29px] leading-[1.18] text-[#F5EFE5] mt-1.5">
                  {ui.coverSubtitle}
                </div>
                <div className="h-px w-full bg-[#8D5038] my-6" />
                <p className="text-[13.5px] text-[#E8DACB]">{ui.coverDesc}</p>
              </div>

              <div className="col-span-5">
                <div className="rounded-xl border border-[#5D2E25] bg-[#381611] p-3 flex items-center justify-center aspect-square">
                  <CoverChakraSvg className="w-full h-full" />
                </div>
              </div>
            </div>

            <div className="mt-9 rounded-xl border border-[#613127] bg-[#381611] px-6 py-5">
              <div className="border-l-[3px] border-[#DF8B26] pl-4">
                <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#E6AE6F]">
                  {ui.preparedFor}
                </div>
                <div className="font-serif-display text-[32px] leading-tight text-white mt-0.5">
                  {report.fullName}
                </div>
              </div>
              <div className="mt-3 text-[12.5px] text-[#E2D3C2]">
                {report.birthDateDisplay} / {report.birthTimeDisplay} / {report.birthPlaceDisplay}
              </div>
              <div className="mt-1.5 text-[12.5px] font-semibold text-white">{ui.reportPeriod}</div>
            </div>

            <div className="grid grid-cols-3 gap-0 mt-7 border-b border-[#4E2820] pb-6">
              <div className="pr-4 border-r border-[#4E2820]">
                <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#E6AE6F]">
                  {ui.janmaLagna}
                </div>
                <div className="text-[13.5px] font-medium text-white mt-1">{lagnaPairLabel}</div>
              </div>
              <div className="px-4 border-r border-[#4E2820]">
                <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#E6AE6F]">
                  {ui.janmaRashi}
                </div>
                <div className="text-[13.5px] font-medium text-white mt-1">{moonPairLabel}</div>
              </div>
              <div className="pl-4">
                <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#E6AE6F]">
                  {ui.birthNakshatra}
                </div>
                <div className="text-[13.5px] font-medium text-white mt-1">
                  {report.nakshatraName} · {ui.padaLabel} {report.nakshatraPada}
                </div>
              </div>
            </div>

            <div className="mt-5">
              <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#E6AE6F] mb-2.5">
                {ui.jumpTo}
              </div>
              <div className="grid grid-cols-4 gap-3">
                {[
                  { label: ui.jumpBirthCharts, page: 2 },
                  { label: ui.jumpYearPlanner, page: 4 },
                  { label: ui.jumpMonthlyDateList, page: 5 },
                  { label: ui.jumpConsultationOffer, page: 35 }
                ].map((btn) => (
                  <button
                    key={btn.page}
                    type="button"
                    onClick={() => scrollToPage(btn.page)}
                    className="rounded-lg border border-[#613127] bg-[#361510] hover:bg-[#491D16] text-[#FBF5EA] text-[12px] font-medium py-3 px-3 text-left transition cursor-pointer"
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-[#4E2820] flex items-center justify-between text-[11px] text-[#CBB7A3]">
            <span>{ui.coverFooterNote}</span>
            <span className="tabular-nums text-[#E6AE6F]">01 / 35</span>
          </div>
        </div>
      </article>

      {/* ============================================================ */}
      {/* PAGE 2: YOUR BIRTH CHARTS (02 / 35)                          */}
      {/* ============================================================ */}
      <ContentPageShell
        pageNumber={2}
        headerPrefix={ui.headerSectionPrefix}
        eyebrow={ui.page2Eyebrow}
        headerBrand={ui.headerBrand}
        firstNameUpper={report.firstNameUpper}
        privateReportFooter={ui.privateReportFooter}
        title={ui.page2Title}
        subtitle={`${report.birthDateDisplay} / ${report.birthTimeDisplay} / ${report.birthPlaceDisplay}`}
      >
        <div className="rounded-xl bg-[#270D09] text-white px-5 py-3.5 grid grid-cols-3 gap-4 mb-4">
          <div className="border-l-[3px] border-[#DF8B26] pl-3">
            <div className="text-[9.5px] font-semibold uppercase tracking-[0.07em] text-[#E6AE6F]">
              {ui.preparedFor}
            </div>
            <div className="text-[15px] font-semibold mt-0.5">{report.fullName}</div>
            <div className="text-[11px] text-[#D8C5B2]">{report.birthDateDisplay}</div>
          </div>
          <div className="border-l border-[#4E2820] pl-4">
            <div className="text-[9.5px] font-semibold uppercase tracking-[0.07em] text-[#E6AE6F]">
              {ui.birthTimePlace}
            </div>
            <div className="text-[15px] font-semibold mt-0.5">{report.birthTimeDisplay}</div>
            <div className="text-[11px] text-[#D8C5B2]">{report.birthPlaceDisplay}</div>
          </div>
          <div className="border-l border-[#4E2820] pl-4">
            <div className="text-[9.5px] font-semibold uppercase tracking-[0.07em] text-[#E6AE6F]">
              {ui.birthNakshatra}
            </div>
            <div className="text-[15px] font-semibold mt-0.5">
              {report.nakshatraName} · {ui.padaLabel} {report.nakshatraPada}
            </div>
            <div className="text-[11px] text-[#D8C5B2]">
              {isEnglish
                ? `${report.moon.d1RashiVedic} (${report.moon.d1Rashi}) ${ui.moonWord}`
                : `${report.moon.d1Rashi} ${ui.moonWord}`}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <VarshphalNorthIndianChart
            ascRashiIndex={report.lagna.d1RashiIndex}
            placements={report.placements}
            chartType="D1"
            eyebrow={d1ChartEyebrow}
            title={ui.lagnaChart}
            planetAbbrs={locale.planetAbbrs}
            fontFamily={fontFamilies.sansFamily}
          />
          <VarshphalNorthIndianChart
            ascRashiIndex={report.lagna.d9RashiIndex}
            placements={report.placements}
            chartType="D9"
            eyebrow={d9ChartEyebrow}
            title={ui.navamshaChart}
            planetAbbrs={locale.planetAbbrs}
            fontFamily={fontFamilies.sansFamily}
          />
        </div>

        <p className="text-[11px] text-[#6A5243] mt-2 mb-3">{ui.chartLegend}</p>

        <div className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#7E2A20] mb-1.5">
          {ui.placementsAtBirth}
        </div>
        <table className="w-full text-[11.5px] border-collapse">
          <thead>
            <tr className="bg-[#7B2016] text-white text-left">
              <th className="py-1.5 px-3 font-semibold">{ui.colPoint}</th>
              <th className="py-1.5 px-3 font-semibold">{ui.colD1Rashi}</th>
              <th className="py-1.5 px-3 font-semibold">{ui.colD1Degree}</th>
              <th className="py-1.5 px-3 font-semibold">{ui.colD1House}</th>
              <th className="py-1.5 px-3 font-semibold">{ui.colD9Rashi}</th>
            </tr>
          </thead>
          <tbody>
            {report.placements.map((row, idx) => (
              <tr key={row.point} className={idx % 2 === 1 ? 'bg-[#FAF1E2]' : 'bg-[#FFFDF9]'}>
                <td className="py-1 px-3 font-bold text-[#27120C]">{row.pointDisplay}</td>
                <td className="py-1 px-3 text-[#27120C]">{row.d1Rashi}</td>
                <td className="py-1 px-3 tabular-nums text-[#27120C]">{row.d1DegreeFormatted}</td>
                <td className="py-1 px-3 tabular-nums text-[#27120C]">{row.d1House}</td>
                <td className="py-1 px-3 text-[#27120C]">{row.d9Rashi}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-2.5 space-y-1 text-[10.5px] leading-snug text-[#463126]">
          <div>
            {ui.janmaRashi}:{' '}
            {isEnglish
              ? `${report.moon.d1RashiVedic} (${report.moon.d1Rashi})`
              : report.moon.d1Rashi}{' '}
            / {ui.birthNakshatra}: {report.nakshatraName}, {ui.padaLabel} {report.nakshatraPada}
          </div>
          <div className="font-semibold text-[#27120C]">{report.d9BoundaryNote}</div>
          <div className="text-[10px] text-[#6E5647]">{ui.degreeFootnote}</div>
        </div>
      </ContentPageShell>

      {/* ============================================================ */}
      {/* PAGE 3: YOUR YEAR AT A GLANCE (03 / 35)                      */}
      {/* ============================================================ */}
      <ContentPageShell
        pageNumber={3}
        headerPrefix={ui.headerSectionPrefix}
        eyebrow={ui.page3Eyebrow}
        headerBrand={ui.headerBrand}
        firstNameUpper={report.firstNameUpper}
        privateReportFooter={ui.privateReportFooter}
        title={ui.page3Title}
        subtitle={templates.page3Subtitle(report.lagna.d1Rashi, report.moon.d1Rashi)}
      >
        <div className="rounded-xl bg-[#7B2016] text-white px-5 py-4 mb-4">
          <h3 className="font-serif-display text-[17.5px] font-normal">{ui.mainThemes2027}</h3>
          <p className="text-[12px] leading-relaxed text-[#FBF2E9] mt-1.5">
            {report.yearGlanceThemes}
          </p>
        </div>

        <div className="space-y-2.5 mb-4">
          {report.yearGlanceCards.map((card) => (
            <div
              key={card.key}
              className="rounded-xl border border-[#E6D7C3] bg-[#FDF9F2] px-4 py-3"
            >
              <h3 className="font-serif-display text-[15px] text-[#27120C]">{card.title}</h3>
              <p className="text-[12px] text-[#3F2A1F] mt-0.5 leading-snug">{card.text}</p>
            </div>
          ))}
        </div>

        <OfferStrip
          badge={ui.offerBadge}
          text={ui.offerPage3Text}
          buttonLabel={ui.offerPage3Btn}
          onAction={handleOfferClick}
        />
      </ContentPageShell>

      {/* ============================================================ */}
      {/* PAGE 4: 2027 TIMING MAP (04 / 35)                            */}
      {/* ============================================================ */}
      <ContentPageShell
        pageNumber={4}
        headerPrefix={ui.headerSectionPrefix}
        eyebrow={ui.page4Eyebrow}
        headerBrand={ui.headerBrand}
        firstNameUpper={report.firstNameUpper}
        privateReportFooter={ui.privateReportFooter}
        title={ui.page4Title}
        subtitle={ui.page4Subtitle}
      >
        <table className="w-full text-[11px] border-collapse">
          <thead>
            <tr className="bg-[#7B2016] text-white">
              <th className="py-2 px-3 text-left font-semibold uppercase tracking-wide">
                {ui.colLifeArea}
              </th>
              {report.monthlyReadings.map((m) => (
                <th key={m.monthIndex} className="py-2 px-1 text-center font-semibold">
                  {m.shortName}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DOMAIN_ORDER.map((domain, rIdx) => (
              <tr key={domain} className="border-b border-white">
                <td
                  className={`py-2.5 px-3 font-semibold text-[#27120C] ${
                    rIdx % 2 === 1 ? 'bg-[#FAF1E2]' : 'bg-[#FFFDF9]'
                  }`}
                >
                  {locale.domains[domain]}
                </td>
                {report.monthlyReadings.map((m) => {
                  const found = m.readings.find((rd) => rd.domain === domain);
                  const code = found?.code ?? 'P';
                  return (
                    <td key={m.monthIndex} className="p-0.5">
                      <button
                        type="button"
                        onClick={() => scrollToPage(6 + (m.monthIndex - 1) * 2)}
                        title={`${m.monthName} — ${locale.domains[domain]}: ${found?.label}`}
                        className={`w-full py-2.5 text-center font-semibold rounded-[2px] cursor-pointer ${RATING_CELL_STYLES[code]}`}
                      >
                        {code}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>

        <p className="text-[11px] text-[#5C4638] mt-3 mb-4">{ui.ratingLegend}</p>

        <div className="space-y-3 mb-4">
          {report.timingMapSummaries.map((card) => (
            <div
              key={card.title}
              className="rounded-xl border border-[#E6D7C3] bg-[#FDF9F2] px-5 py-3.5"
            >
              <h3 className="font-serif-display text-[17px] text-[#27120C]">{card.title}</h3>
              <p className="text-[12px] text-[#3F2A1F] mt-1 leading-relaxed">{card.text}</p>
            </div>
          ))}
        </div>

        <OfferStrip
          badge={ui.offerBadge}
          text={ui.offerPage4Text}
          buttonLabel={ui.offerPage4Btn}
          onAction={handleOfferClick}
        />
      </ContentPageShell>

      {/* ============================================================ */}
      {/* PAGE 5: 2027 AT A GLANCE (05 / 35)                           */}
      {/* ============================================================ */}
      <ContentPageShell
        pageNumber={5}
        headerPrefix={ui.headerSectionPrefix}
        eyebrow={ui.page5Eyebrow}
        headerBrand={ui.headerBrand}
        firstNameUpper={report.firstNameUpper}
        privateReportFooter={ui.privateReportFooter}
        title={ui.page5Title}
        subtitle={templates.page5Subtitle(report.fullName)}
      >
        <p className="text-[12px] text-[#3F2A1F] mb-3.5 leading-relaxed">
          {templates.page5Intro(report.moon.d1Rashi, report.nakshatraName)}
        </p>

        <table className="w-full text-[12px] border-collapse mb-3">
          <thead>
            <tr className="bg-[#7B2016] text-white text-left">
              <th className="py-2 px-3.5 font-semibold w-[22%]">{ui.colMonth}</th>
              <th className="py-2 px-3.5 font-semibold w-[44%]">{ui.colFavourableDates}</th>
              <th className="py-2 px-3.5 font-semibold w-[34%]">{ui.colCautionDates}</th>
            </tr>
          </thead>
          <tbody>
            {report.monthlyReadings.map((m, idx) => {
              const cautionCombined = formatCombinedCautionDates(
                m.cautionAshtamaFormatted,
                m.cautionDualFormatted,
                ui.noneWord
              );
              return (
                <tr key={m.monthIndex} className={idx % 2 === 1 ? 'bg-[#FAF1E2]' : 'bg-[#FFFDF9]'}>
                  <td className="py-2.5 px-3.5 font-semibold text-[#27120C]">
                    <button
                      type="button"
                      onClick={() => scrollToPage(6 + idx * 2)}
                      className="hover:text-[#7B2016] hover:underline cursor-pointer text-left"
                    >
                      {m.monthName}
                    </button>
                  </td>
                  <td className="py-2.5 px-3.5 tabular-nums text-[#27120C]">
                    {m.favourableDatesFormatted}
                  </td>
                  <td className="py-2.5 px-3.5 tabular-nums text-[#27120C]">{cautionCombined}</td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <p className="text-[11px] text-[#5C4638] mb-5">{ui.page5Footnote}</p>

        <OfferStrip
          badge={ui.offerBadge}
          text={ui.offerPage5Text}
          buttonLabel={ui.offerPage5Btn}
          onAction={handleOfferClick}
        />
      </ContentPageShell>

      {/* ============================================================ */}
      {/* PAGES 6–29: 12 MONTHLY PAIRS (EVEN = READING, ODD = DATES)  */}
      {/* ============================================================ */}
      {report.monthlyReadings.map((m, idx) => {
        const evenPageNum = 6 + idx * 2;
        const oddPageNum = evenPageNum + 1;

        return (
          <React.Fragment key={m.monthIndex}>
            {/* EVEN PAGE: MONTHLY READING */}
            <ContentPageShell
              pageNumber={evenPageNum}
              headerPrefix={ui.headerSectionPrefix}
              eyebrow={ui.monthlyEyebrow}
              headerBrand={ui.headerBrand}
              firstNameUpper={report.firstNameUpper}
              privateReportFooter={ui.privateReportFooter}
              title={`${m.monthName} 2027`}
              subtitle={m.subtitle}
            >
              <div className="rounded-xl bg-[#7B2016] text-white px-5 py-3.5 mb-3.5">
                <p className="text-[12.5px] leading-relaxed">{m.highlightSummary}</p>
              </div>

              <div className="space-y-2.5 mb-3.5">
                {m.readings.map((item) => (
                  <div
                    key={item.domain}
                    className="rounded-xl border border-[#E6D7C3] bg-[#FDF9F2] px-4 py-2.5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-serif-display text-[15px] text-[#27120C]">
                        {item.domainDisplay}
                      </h3>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold ${
                          RATING_PILL_STYLES_BY_CODE[item.code]
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>
                    <p className="text-[12px] text-[#3F2A1F] mt-0.5 leading-snug">{item.text}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-[#270D09] text-white px-5 py-3.5 flex items-center justify-between gap-4 mb-2.5">
                <div className="border-l-[3px] border-[#DF8B26] pl-3">
                  <div className="text-[9.5px] font-bold uppercase tracking-[0.07em] text-[#E6AE6F]">
                    {ui.personalGuidanceTag}
                  </div>
                  <div className="text-[12.5px] font-semibold mt-0.5">{m.ctaPromptTitle}</div>
                  <div className="text-[11px] text-[#D8C5B2] mt-0.5">{m.ctaPromptSub}</div>
                </div>
                <button
                  type="button"
                  onClick={handleOfferClick}
                  className="shrink-0 px-4 py-2.5 rounded-lg bg-[#E59E36] hover:bg-[#EDA943] text-[#27120C] text-[11.5px] font-bold inline-flex items-center gap-2 transition cursor-pointer whitespace-nowrap"
                >
                  <span>
                    {ui.discussMonthPrefix} {m.monthName}
                  </span>
                  <span className="w-4 h-4 rounded-full bg-[#27120C] text-[#E59E36] inline-flex items-center justify-center text-[10px]">
                    →
                  </span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => scrollToPage(oddPageNum)}
                className="w-full sm:w-auto min-w-[300px] rounded-xl border border-[#DFC7A5] border-b-[3px] border-b-[#DF8B26] bg-[#FAF1E2] hover:bg-[#F4E6CE] px-4 py-2.5 flex items-center justify-between gap-6 text-[12px] font-semibold text-[#27120C] transition cursor-pointer"
              >
                <span>{ui.seeMonthDatesTemplate(m.monthName)}</span>
                <span className="w-5 h-5 rounded-full bg-[#270D09] text-white inline-flex items-center justify-center text-[11px]">
                  →
                </span>
              </button>
            </ContentPageShell>

            {/* ODD PAGE: MONTHLY DATES & SIDEREAL PLANETARY TRANSITS */}
            <ContentPageShell
              pageNumber={oddPageNum}
              headerPrefix={ui.headerSectionPrefix}
              eyebrow={ui.datesEyebrow}
              headerBrand={ui.headerBrand}
              firstNameUpper={report.firstNameUpper}
              privateReportFooter={ui.privateReportFooter}
              title={ui.datesTitleTemplate(m.monthName)}
              subtitle={ui.datesSubtitle}
            >
              <div className="grid grid-cols-2 gap-4 mb-5">
                <div className="rounded-xl border border-[#E5D3B8] bg-[#FAF1E2] px-4 py-4">
                  <div className="text-[10px] font-bold uppercase tracking-[0.06em] text-[#7E2A20]">
                    {ui.favourableDatesHeading}
                  </div>
                  <div className="text-[17px] font-bold text-[#27120C] mt-1.5 tabular-nums">
                    {m.favourableDatesFormatted}
                  </div>
                  <p className="text-[11px] text-[#5C4638] mt-3 leading-snug">
                    {ui.favourableDatesDesc}
                  </p>
                </div>

                <div className="rounded-xl border border-[#ECCFCE] bg-[#FBF0EF] px-4 py-4">
                  <div className="text-[10px] font-bold uppercase tracking-[0.06em] text-[#7E2A20]">
                    {ui.cautionDatesHeading}
                  </div>
                  <div className="text-[17px] font-bold text-[#27120C] mt-1.5 tabular-nums">
                    {m.cautionAshtamaFormatted}
                  </div>
                  <div className="text-[10.5px] text-[#6A5243]">{ui.ashtamaChandraLabel}</div>
                  {m.cautionDualFormatted && (
                    <div className="mt-1.5">
                      <div className="text-[16px] font-bold text-[#27120C] tabular-nums">
                        {m.cautionDualFormatted}
                      </div>
                      <div className="text-[10.5px] text-[#6A5243]">{ui.dualCautionLabel}</div>
                    </div>
                  )}
                  <p className="text-[11px] text-[#5C4638] mt-2 leading-snug">
                    {ui.cautionDatesDesc}
                  </p>
                </div>
              </div>

              <h3 className="font-serif-display text-[17px] text-[#27120C] mb-2">
                {ui.siderealTransitsHeading}
              </h3>
              <table className="w-full text-[11.5px] border-collapse">
                <thead>
                  <tr className="bg-[#7B2016] text-white text-left">
                    <th className="py-1.5 px-2.5 font-semibold">{ui.colPlanet}</th>
                    <th className="py-1.5 px-2.5 font-semibold">{ui.colRashi}</th>
                    <th className="py-1.5 px-2.5 font-semibold">{ui.colHouse}</th>
                    <th className="py-1.5 px-2.5 font-semibold">{ui.colEntered}</th>
                    <th className="py-1.5 px-2.5 font-semibold">{ui.colExits}</th>
                    <th className="py-1.5 px-2.5 font-semibold">{ui.colNextRashi}</th>
                  </tr>
                </thead>
                <tbody>
                  {m.transits.map((t, tIdx) => (
                    <tr
                      key={`${t.planetKey}-${t.entered}-${tIdx}`}
                      className={tIdx % 2 === 1 ? 'bg-[#FAF1E2]' : 'bg-[#FFFDF9]'}
                    >
                      <td className="py-1.5 px-2.5 font-bold text-[#27120C]">{t.planet}</td>
                      <td className="py-1.5 px-2.5 text-[#27120C]">{t.rashi}</td>
                      <td className="py-1.5 px-2.5 tabular-nums text-[#27120C]">
                        {t.houseFormatted}
                      </td>
                      <td className="py-1.5 px-2.5 tabular-nums text-[#27120C]">{t.entered}</td>
                      <td className="py-1.5 px-2.5 tabular-nums text-[#27120C]">{t.exits}</td>
                      <td className="py-1.5 px-2.5 text-[#27120C]">{t.nextRashi}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <p className="text-[11px] text-[#5C4638] mt-3 leading-snug">
                {templates.rahuKetuInline(
                  locale.ordinal(report.rahuTransitHouse),
                  locale.ordinal(report.ketuTransitHouse)
                )}
                <br />
                {ui.muhurtaNote}
              </p>

              <div className="mt-5 rounded-xl border border-[#E5D3B8] bg-[#F7EBDA] px-4 py-3.5">
                <div className="text-[10px] font-bold uppercase tracking-[0.06em] text-[#7E2A20]">
                  {ui.whatThisMeansHeading}
                </div>
                <p className="text-[12px] text-[#27120C] mt-1 leading-snug">
                  {m.whatThisMeansForYou}
                </p>
              </div>
            </ContentPageShell>
          </React.Fragment>
        );
      })}

      {/* ============================================================ */}
      {/* PAGE 30: THE MAJOR SHIFTS (30 / 35)                          */}
      {/* ============================================================ */}
      <ContentPageShell
        pageNumber={30}
        headerPrefix={ui.headerSectionPrefix}
        eyebrow={ui.page30Eyebrow}
        headerBrand={ui.headerBrand}
        firstNameUpper={report.firstNameUpper}
        privateReportFooter={ui.privateReportFooter}
        title={ui.page30Title}
        subtitle={templates.page30Subtitle(report.lagna.d1Rashi)}
      >
        <table className="w-full text-[12px] border-collapse mb-5">
          <thead>
            <tr className="bg-[#7B2016] text-white text-left">
              <th className="py-2 px-3 font-semibold">{ui.colPlanet}</th>
              <th className="py-2 px-3 font-semibold">{ui.colRashiEntered}</th>
              <th className="py-2 px-3 font-semibold">{ui.colD1House}</th>
              <th className="py-2 px-3 font-semibold">{ui.colDateIst}</th>
              <th className="py-2 px-3 font-semibold">{ui.colFocus}</th>
            </tr>
          </thead>
          <tbody>
            {report.majorShifts.map((shift, idx) => (
              <tr
                key={`${shift.planet}-${shift.dateIst}`}
                className={idx % 2 === 1 ? 'bg-[#FAF1E2]' : 'bg-[#FFFDF9]'}
              >
                <td className="py-3 px-3 font-bold text-[#27120C]">{shift.planet}</td>
                <td className="py-3 px-3 text-[#27120C]">{shift.rashiEntered}</td>
                <td className="py-3 px-3 tabular-nums text-[#27120C]">{shift.d1HouseOrdinal}</td>
                <td className="py-3 px-3 tabular-nums text-[#27120C]">{shift.dateIst}</td>
                <td className="py-3 px-3 text-[#27120C]">{shift.focus}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="rounded-xl border border-[#E6D7C3] bg-[#FFFDF9] px-5 py-4 mb-4">
          <div className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#7E2A20]">
            {ui.meanRahuKetuHeading}
          </div>
          <p className="text-[12.5px] text-[#27120C] mt-1.5 leading-relaxed">
            {templates.meanRahuKetuParagraph(
              locale.ordinal(report.rahuTransitHouse),
              locale.ordinal(report.ketuTransitHouse)
            )}
          </p>
        </div>

        <div className="rounded-xl border border-[#E5D3B8] bg-[#FAF1E2] px-5 py-4 mb-6">
          <div className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#7E2A20]">
            {ui.howToReadHeading}
          </div>
          <p className="text-[12.5px] text-[#27120C] mt-1.5 leading-relaxed">
            {templates.howToReadTablesParagraph(report.lagna.d1Rashi)}
          </p>
        </div>

        <OfferStrip
          badge={ui.offerBadge}
          text={ui.offerPage30Text}
          buttonLabel={ui.offerPage30Btn}
          onAction={handleOfferClick}
        />
      </ContentPageShell>

      {/* ============================================================ */}
      {/* PAGES 31–34: CHANDRA GOCHAR (3 MONTHS PER PAGE)              */}
      {/* ============================================================ */}
      {[0, 3, 6, 9].map((startIdx, groupIdx) => {
        const pageNum = 31 + groupIdx;
        const sliceMonths = CHANDRA_GOCHAR_2027.slice(startIdx, startIdx + 3);
        return (
          <ContentPageShell
            key={pageNum}
            pageNumber={pageNum}
            headerPrefix={ui.headerSectionPrefix}
            eyebrow={ui.chandraEyebrow}
            headerBrand={ui.headerBrand}
            firstNameUpper={report.firstNameUpper}
            privateReportFooter={ui.privateReportFooter}
            title={ui.chandraTitle}
            subtitle={ui.chandraSubtitle}
          >
            <div className="grid grid-cols-3 gap-4 mb-4">
              {sliceMonths.map((cg) => {
                const localizedMonthTitle = locale.months[cg.monthIndex - 1] || cg.monthName;
                const localizedStartRashi = locale.rashis[cg.startsInRashiIndex] || cg.startsInRashi;
                return (
                  <div key={cg.monthIndex}>
                    <div className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#7E2A20]">
                      {isEnglish ? localizedMonthTitle.toUpperCase() : localizedMonthTitle}
                    </div>
                    <div className="text-[11px] font-medium text-[#463126] mt-0.5 mb-2">
                      {ui.startsInTemplate(localizedStartRashi)}
                    </div>
                    <table className="w-full text-[11px] border-collapse">
                      <thead>
                        <tr className="bg-[#7B2016] text-white text-left">
                          <th className="py-1.5 px-2 font-semibold">{ui.colEntersIst}</th>
                          <th className="py-1.5 px-2 font-semibold">{ui.colRashi}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {cg.entries.map((entry, eIdx) => (
                          <tr
                            key={entry.entered}
                            className={eIdx % 2 === 1 ? 'bg-[#FAF1E2]' : 'bg-[#FFFDF9]'}
                          >
                            <td className="py-1.5 px-2 font-semibold tabular-nums text-[#27120C]">
                              {translateTransitDate(entry.entered, report.language)}
                            </td>
                            <td className="py-1.5 px-2 text-[#27120C]">
                              {locale.rashis[entry.rashiIndex] || entry.rashi}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              })}
            </div>

            <p className="text-[11px] text-[#463126] leading-relaxed">
              {templates.chandraGocharFootnote(
                report.nakshatraName,
                locale.rashis[report.moon.d1RashiIndex]
              )}
            </p>
          </ContentPageShell>
        );
      })}

      {/* ============================================================ */}
      {/* PAGE 35: PERSONAL CONSULTATION CLOSING PAGE (35 / 35)        */}
      {/* ============================================================ */}
      <article
        id="vp-page-35"
        className="varshphal-page bg-[#270D09] text-[#FBF5EA] shadow-[0_18px_46px_-16px_rgba(20,5,3,0.45)] flex flex-col justify-between overflow-hidden mx-auto relative"
      >
        <div className="h-[5px] w-full bg-[#D9821E]" />

        <div className="px-11 pt-7 pb-8 flex-1 flex flex-col justify-between relative">
          <div className="relative z-10">
            <div className="flex items-center justify-between pb-6 border-b border-[#4E2820]">
              <div className="w-20 h-20 rounded-xl border border-[#724135] bg-[#361510] p-1.5 flex items-center justify-center overflow-hidden">
                <img
                  src="/ag-images/logo.webp"
                  alt="Acharya Ganesh"
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#F0BE82]">
                {ui.closingTopRight}
              </div>
            </div>

            <div className="relative mt-8">
              <CoverChakraSvg className="pointer-events-none absolute -right-12 -top-8 w-56 h-56 opacity-45" />
              <div className="relative z-10 max-w-[460px]">
                <div className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#E6AE6F] mb-3">
                  {ui.closingEyebrow}
                </div>
                <h2 className="font-serif-display text-[38px] leading-[1.12] font-normal text-white tracking-[-0.015em]">
                  {ui.closingHeadline1}
                  <br />
                  {ui.closingHeadline2}
                </h2>
                <p className="text-[13px] leading-relaxed text-[#E2D3C2] mt-4">
                  {ui.closingSubtitle}
                </p>
              </div>
            </div>

            <div className="mt-8 rounded-xl bg-[#F8EAE0] text-[#27120C] px-7 py-6 grid grid-cols-12 items-center border-l-[4px] border-[#DF8B26]">
              <div className="col-span-5 font-serif-display text-[40px] leading-none font-normal text-[#27120C]">
                15% OFF
              </div>
              <div className="col-span-7 border-l border-[#DFC9B7] pl-6">
                <div className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#7E2A20]">
                  {ui.closingOfferBadge}
                </div>
                <p className="text-[13px] font-medium text-[#27120C] mt-1">{ui.closingOfferSub}</p>
              </div>
            </div>

            <div className="mt-8 divide-y divide-[#4E2820] border-y border-[#4E2820] text-[12.5px]">
              {ui.closingRows.map(([rowTitle, rowSub]) => (
                <div key={rowTitle} className="py-3.5 grid grid-cols-12 items-center">
                  <span className="col-span-4 font-semibold text-white">{rowTitle}</span>
                  <span className="col-span-8 text-[#D8C5B2]">{rowSub}</span>
                </div>
              ))}
            </div>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-12 gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:col-span-7 rounded-lg bg-[#E59E36] hover:bg-[#EDA943] text-[#27120C] text-[12.5px] font-bold px-5 py-3.5 flex items-center justify-between transition"
              >
                <span>{ui.closingWhatsappBtn}</span>
                <span className="w-5 h-5 rounded-full bg-[#27120C] text-[#E59E36] inline-flex items-center justify-center text-[11px]">
                  →
                </span>
              </a>
              <button
                type="button"
                onClick={handleOfferClick}
                className="sm:col-span-5 rounded-lg bg-[#7B2016] hover:bg-[#8E251A] text-white text-[12.5px] font-bold px-5 py-3.5 flex items-center justify-between transition cursor-pointer"
              >
                <span>{ui.closingOptionsBtn}</span>
                <span className="w-5 h-5 rounded-full bg-white text-[#7B2016] inline-flex items-center justify-center text-[11px]">
                  →
                </span>
              </button>
            </div>

            <p className="text-[11px] text-[#CBB7A3] mt-4 leading-relaxed">
              {templates.closingWhatsappNote(report.referenceCode)}
            </p>
          </div>

          <div className="pt-5 border-t border-[#4E2820] flex items-center justify-between text-[11px] text-[#CBB7A3]">
            <span>{ui.closingFooterBrand}</span>
            <span className="tabular-nums text-[#E6AE6F]">35 / 35</span>
          </div>
        </div>
      </article>
    </div>
  );
};
