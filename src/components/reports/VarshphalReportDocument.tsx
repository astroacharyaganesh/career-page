import React from 'react';
import {
  formatCombinedCautionDates,
  formatOrdinal,
  type RatingCode,
  type VarshphalReportData
} from '../../data/varshphalEngine';
import { CHANDRA_GOCHAR_2027, RASHI_NAMES_ENGLISH } from '../../data/varshphalTransits2027';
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

const RATING_PILL_STYLES: Record<string, string> = {
  Supportive: 'bg-[#E3ECDF] text-[#24532D]',
  Steady: 'bg-[#F3ECDF] text-[#5E4632]',
  Mixed: 'bg-[#FBEBD7] text-[#8F4A17]',
  Review: 'bg-[#F6E2DF] text-[#7E251F]'
};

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
      {/* 24 tick marks around outer band */}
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
      {/* 8 gold dots on outer ring */}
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
      {/* Inner rotated squares / Vedic chakra */}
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
  eyebrow: string;
  firstNameUpper: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

const ContentPageShell: React.FC<ContentPageShellProps> = ({
  pageNumber,
  eyebrow,
  firstNameUpper,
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
        {/* Upper warm sand header band */}
        <div className="bg-[#F4EAD8] px-9 pt-5 pb-5 border-b border-[#E5D5BF]">
          <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.06em] pb-2 border-b border-[#DECCB4]">
            <span className="text-[#7E2A20]">VARSH PHAL / {eyebrow}</span>
            <span className="text-[#6D4F3C]">ACHARYA GANESH / {firstNameUpper} 2027</span>
          </div>

          <div className="mt-4">
            <div className="w-7 h-[3px] bg-[#DF8B26] rounded-xs mb-2" />
            <h2 className="font-serif-display text-[32px] leading-[1.1] font-normal text-[#27120C] tracking-[-0.01em]">
              {title}
            </h2>
            <p className="text-[12.5px] text-[#665042] mt-1.5">{subtitle}</p>
          </div>
        </div>

        {/* Lower ivory main body */}
        <div className="px-9 pt-5 pb-3">{children}</div>
      </div>

      {/* Bottom running footer */}
      <footer className="px-9 pb-5 pt-2">
        <div className="border-t border-[#E6D7C4] pt-2.5 flex items-center justify-between text-[10.5px] text-[#5C4638]">
          <span>PRIVATE / PERSONALISED ASTROLOGY REPORT</span>
          <span className="tabular-nums font-medium">{pageStr}</span>
        </div>
      </footer>
    </article>
  );
};

interface OfferStripProps {
  text: string;
  buttonLabel: string;
  onAction: () => void;
}

const OfferStrip: React.FC<OfferStripProps> = ({ text, buttonLabel, onAction }) => (
  <div className="rounded-lg border border-[#E6D3B8] bg-[#F7EBDA] px-4 py-2.5 flex items-center justify-between gap-4">
    <div className="border-l-[3px] border-[#DF8B26] pl-3">
      <div className="text-[10px] font-bold uppercase tracking-[0.06em] text-[#7E2A20]">
        15% OFF FOR REPORT HOLDERS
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
  const handleOfferClick = () => {
    if (onOpenBooking) {
      onOpenBooking();
    } else {
      scrollToPage(35);
    }
  };

  const whatsappText = encodeURIComponent(
    `Namaste Acharya Ganesh team, I would like to claim my 15% OFF consultation offer for my Varshphal 2027 Report (Name: ${report.fullName}, Ref: ${report.referenceCode}).`
  );
  const whatsappUrl = `https://wa.me/917300004326?text=${whatsappText}`;

  return (
    <div id="varshphal-print-root" className="space-y-8 print:space-y-0">
      {/* ============================================================ */}
      {/* PAGE 1: DARK ESPRESSO BURGUNDY COVER (01 / 35)               */}
      {/* ============================================================ */}
      <article
        id="vp-page-1"
        className="varshphal-page varshphal-page-break bg-[#270D09] text-[#FBF5EA] shadow-[0_18px_46px_-16px_rgba(20,5,3,0.45)] flex flex-col justify-between overflow-hidden mx-auto relative"
      >
        {/* Top 5px orange accent bar */}
        <div className="h-[5px] w-full bg-[#D9821E]" />

        <div className="px-11 pt-7 pb-8 flex-1 flex flex-col justify-between">
          <div>
            {/* Top row: Logo badge left + PERSONAL REPORT / 2027 right */}
            <div className="flex items-center justify-between pb-6 border-b border-[#4E2820]">
              <div className="w-20 h-20 rounded-xl border border-[#724135] bg-[#361510] p-1.5 flex items-center justify-center overflow-hidden">
                <img
                  src="/ag-images/logo.webp"
                  alt="Acharya Ganesh"
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#F0BE82]">
                PERSONAL REPORT / 2027
              </div>
            </div>

            {/* Middle split: Title left + Chakra card right */}
            <div className="grid grid-cols-12 gap-5 items-center mt-8">
              <div className="col-span-7">
                <div className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#E6AE6F] mb-3">
                  VEDIC ASTROLOGY / YOUR ANNUAL READING
                </div>
                <h1 className="font-serif-display text-[56px] leading-[1.02] font-normal text-white tracking-[-0.02em]">
                  Varshphal
                </h1>
                <div className="font-serif-display text-[31px] leading-[1.15] text-[#F5EFE5] mt-1.5">
                  Your Year Ahead
                </div>
                <div className="h-px w-full bg-[#8D5038] my-6" />
                <p className="text-[13.5px] text-[#E8DACB]">
                  Birth charts, monthly readings &amp; planetary transits
                </p>
              </div>

              <div className="col-span-5">
                <div className="rounded-xl border border-[#5D2E25] bg-[#381611] p-3 flex items-center justify-center aspect-square">
                  <CoverChakraSvg className="w-full h-full" />
                </div>
              </div>
            </div>

            {/* PREPARED FOR box */}
            <div className="mt-9 rounded-xl border border-[#613127] bg-[#381611] px-6 py-5">
              <div className="border-l-[3px] border-[#DF8B26] pl-4">
                <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#E6AE6F]">
                  PREPARED FOR
                </div>
                <div className="font-serif-display text-[32px] leading-tight text-white mt-0.5">
                  {report.fullName}
                </div>
              </div>
              <div className="mt-3 text-[12.5px] text-[#E2D3C2]">
                {report.birthDateDisplay} / {report.birthTimeDisplay} / {report.birthPlaceDisplay}
              </div>
              <div className="mt-1.5 text-[12.5px] font-semibold text-white">
                1 January to 31 December 2027
              </div>
            </div>

            {/* 3-Column Quick Facts */}
            <div className="grid grid-cols-3 gap-0 mt-7 border-b border-[#4E2820] pb-6">
              <div className="pr-4 border-r border-[#4E2820]">
                <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#E6AE6F]">
                  JANMA LAGNA
                </div>
                <div className="text-[13.5px] font-medium text-white mt-1">
                  {report.lagna.d1RashiVedic} · {report.lagna.d1Rashi}
                </div>
              </div>
              <div className="px-4 border-r border-[#4E2820]">
                <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#E6AE6F]">
                  JANMA RASHI
                </div>
                <div className="text-[13.5px] font-medium text-white mt-1">
                  {report.moon.d1RashiVedic} · {report.moon.d1Rashi}
                </div>
              </div>
              <div className="pl-4">
                <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#E6AE6F]">
                  BIRTH NAKSHATRA
                </div>
                <div className="text-[13.5px] font-medium text-white mt-1">
                  {report.nakshatraName} · Pada {report.nakshatraPada}
                </div>
              </div>
            </div>

            {/* JUMP TO Navigation Buttons */}
            <div className="mt-5">
              <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#E6AE6F] mb-2.5">
                JUMP TO
              </div>
              <div className="grid grid-cols-4 gap-3">
                {[
                  { label: 'Birth Charts', page: 2 },
                  { label: 'Year Planner', page: 4 },
                  { label: 'Monthly Date List', page: 5 },
                  { label: 'Consultation Offer', page: 35 }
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
            <span>A traditional reading for reflection and planning.</span>
            <span className="tabular-nums text-[#E6AE6F]">01 / 35</span>
          </div>
        </div>
      </article>

      {/* ============================================================ */}
      {/* PAGE 2: YOUR BIRTH CHARTS (02 / 35)                          */}
      {/* ============================================================ */}
      <ContentPageShell
        pageNumber={2}
        eyebrow="BIRTH PROFILE"
        firstNameUpper={report.firstNameUpper}
        title="Your Birth Charts"
        subtitle={`${report.birthDateDisplay} / ${report.birthTimeDisplay} / ${report.birthPlaceDisplay}`}
      >
        {/* Dark Espresso Summary Strip */}
        <div className="rounded-xl bg-[#270D09] text-white px-5 py-3.5 grid grid-cols-3 gap-4 mb-4">
          <div className="border-l-[3px] border-[#DF8B26] pl-3">
            <div className="text-[9.5px] font-semibold uppercase tracking-[0.07em] text-[#E6AE6F]">
              PREPARED FOR
            </div>
            <div className="text-[15px] font-semibold mt-0.5">{report.fullName}</div>
            <div className="text-[11px] text-[#D8C5B2]">{report.birthDateDisplay}</div>
          </div>
          <div className="border-l border-[#4E2820] pl-4">
            <div className="text-[9.5px] font-semibold uppercase tracking-[0.07em] text-[#E6AE6F]">
              BIRTH TIME &amp; PLACE
            </div>
            <div className="text-[15px] font-semibold mt-0.5">{report.birthTimeDisplay}</div>
            <div className="text-[11px] text-[#D8C5B2]">{report.birthPlaceDisplay}</div>
          </div>
          <div className="border-l border-[#4E2820] pl-4">
            <div className="text-[9.5px] font-semibold uppercase tracking-[0.07em] text-[#E6AE6F]">
              BIRTH NAKSHATRA
            </div>
            <div className="text-[15px] font-semibold mt-0.5">
              {report.nakshatraName} · Pada {report.nakshatraPada}
            </div>
            <div className="text-[11px] text-[#D8C5B2]">
              {report.moon.d1RashiVedic} ({report.moon.d1Rashi}) Moon
            </div>
          </div>
        </div>

        {/* Two Side-by-Side North-Indian Charts */}
        <div className="grid grid-cols-2 gap-4">
          <VarshphalNorthIndianChart
            ascRashiIndex={report.lagna.d1RashiIndex}
            placements={report.placements}
            chartType="D1"
            eyebrow={`D1 / ${report.lagna.d1RashiVedic.toUpperCase()} (${report.lagna.d1Rashi.toUpperCase()})`}
            title="Lagna Chart"
          />
          <VarshphalNorthIndianChart
            ascRashiIndex={report.lagna.d9RashiIndex}
            placements={report.placements}
            chartType="D9"
            eyebrow={`D9 / ${report.lagna.d9RashiVedic.toUpperCase()} (${report.lagna.d9Rashi.toUpperCase()})`}
            title="Navamsha Chart"
          />
        </div>

        <p className="text-[11px] text-[#6A5243] mt-2 mb-3">
          Highlighted diamond = first house. As = Ascendant. Numbers = zodiac signs.
        </p>

        {/* Placements At Birth Table */}
        <div className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#7E2A20] mb-1.5">
          PLACEMENTS AT BIRTH
        </div>
        <table className="w-full text-[11.5px] border-collapse">
          <thead>
            <tr className="bg-[#7B2016] text-white text-left">
              <th className="py-1.5 px-3 font-semibold">Point</th>
              <th className="py-1.5 px-3 font-semibold">D1 Rashi</th>
              <th className="py-1.5 px-3 font-semibold">D1 Degree*</th>
              <th className="py-1.5 px-3 font-semibold">D1 House</th>
              <th className="py-1.5 px-3 font-semibold">D9 Rashi</th>
            </tr>
          </thead>
          <tbody>
            {report.placements.map((row, idx) => (
              <tr key={row.point} className={idx % 2 === 1 ? 'bg-[#FAF1E2]' : 'bg-[#FFFDF9]'}>
                <td className="py-1 px-3 font-bold text-[#27120C]">{row.point}</td>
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
            Janma Rashi: {report.moon.d1RashiVedic} ({report.moon.d1Rashi}) / Birth Nakshatra:{' '}
            {report.nakshatraName}, Pada {report.nakshatraPada}
          </div>
          <div className="font-semibold text-[#27120C]">{report.d9BoundaryNote}</div>
          <div className="text-[10px] text-[#6E5647]">
            *Planetary degrees rounded from sidereal Lahiri ephemeris interpolation.
          </div>
        </div>
      </ContentPageShell>

      {/* ============================================================ */}
      {/* PAGE 3: YOUR YEAR AT A GLANCE (03 / 35)                      */}
      {/* ============================================================ */}
      <ContentPageShell
        pageNumber={3}
        eyebrow="ANNUAL READING"
        firstNameUpper={report.firstNameUpper}
        title="Your Year at a Glance"
        subtitle={`January to December 2027 / ${report.lagna.d1Rashi} Lagna and ${report.moon.d1Rashi} Moon`}
      >
        <div className="rounded-xl bg-[#7B2016] text-white px-5 py-4 mb-4">
          <h3 className="font-serif-display text-[17.5px] font-normal">The main themes for 2027</h3>
          <p className="text-[12px] leading-relaxed text-[#FBF2E9] mt-1.5">
            {report.yearGlanceThemes}
          </p>
        </div>

        <div className="space-y-2.5 mb-4">
          {report.yearGlanceCards.map((card) => (
            <div
              key={card.title}
              className="rounded-xl border border-[#E6D7C3] bg-[#FDF9F2] px-4 py-3"
            >
              <h3 className="font-serif-display text-[15px] text-[#27120C]">{card.title}</h3>
              <p className="text-[12px] text-[#3F2A1F] mt-0.5 leading-snug">{card.text}</p>
            </div>
          ))}
        </div>

        <OfferStrip
          text="Ask Hanish Bagga about the turning points in your chart."
          buttonLabel="Book a Chart Review"
          onAction={handleOfferClick}
        />
      </ContentPageShell>

      {/* ============================================================ */}
      {/* PAGE 4: 2027 TIMING MAP (04 / 35)                            */}
      {/* ============================================================ */}
      <ContentPageShell
        pageNumber={4}
        eyebrow="YEAR PLANNER"
        firstNameUpper={report.firstNameUpper}
        title="2027 Timing Map"
        subtitle="Each cell summarises the reading on that month’s page."
      >
        <table className="w-full text-[11px] border-collapse">
          <thead>
            <tr className="bg-[#7B2016] text-white">
              <th className="py-2 px-3 text-left font-semibold uppercase tracking-wide">LIFE AREA</th>
              {report.monthlyReadings.map((m) => (
                <th key={m.monthIndex} className="py-2 px-1 text-center font-semibold">
                  {m.shortName}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {(
              [
                'Health',
                'Relationships',
                'Career',
                'Education',
                'Travel',
                'Vehicle Purchase'
              ] as const
            ).map((domain, rIdx) => (
              <tr key={domain} className="border-b border-white">
                <td
                  className={`py-2.5 px-3 font-semibold text-[#27120C] ${
                    rIdx % 2 === 1 ? 'bg-[#FAF1E2]' : 'bg-[#FFFDF9]'
                  }`}
                >
                  {domain}
                </td>
                {report.monthlyReadings.map((m) => {
                  const found = m.readings.find((rd) => rd.domain === domain);
                  const code = found?.code ?? 'P';
                  return (
                    <td key={m.monthIndex} className="p-0.5">
                      <button
                        type="button"
                        onClick={() => scrollToPage(6 + (m.monthIndex - 1) * 2)}
                        title={`${m.monthName} — ${domain}: ${found?.label}`}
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

        <p className="text-[11px] text-[#5C4638] mt-3 mb-4">
          S Supportive / P Steady pace / M Mixed / R Review first
        </p>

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
          text="Have an important decision coming up? Bring it to your session."
          buttonLabel="Discuss My Timing"
          onAction={handleOfferClick}
        />
      </ContentPageShell>

      {/* ============================================================ */}
      {/* PAGE 5: 2027 AT A GLANCE (05 / 35)                           */}
      {/* ============================================================ */}
      <ContentPageShell
        pageNumber={5}
        eyebrow="DATE SHORTLIST"
        firstNameUpper={report.firstNameUpper}
        title="2027 at a Glance"
        subtitle={`Personal planning dates for ${report.fullName} / 09:00–18:00 IST`}
      >
        <p className="text-[12px] text-[#3F2A1F] mb-3.5 leading-relaxed">
          Dates are based on your {report.moon.d1Rashi} Moon and {report.nakshatraName} birth
          nakshatra. Select any month below for the reading and planetary transits.
        </p>

        <table className="w-full text-[12px] border-collapse mb-3">
          <thead>
            <tr className="bg-[#7B2016] text-white text-left">
              <th className="py-2 px-3.5 font-semibold w-[22%]">Month</th>
              <th className="py-2 px-3.5 font-semibold w-[44%]">Favourable dates</th>
              <th className="py-2 px-3.5 font-semibold w-[34%]">Caution dates</th>
            </tr>
          </thead>
          <tbody>
            {report.monthlyReadings.map((m, idx) => {
              const cautionCombined = formatCombinedCautionDates(
                m.cautionAshtamaFormatted,
                m.cautionDualFormatted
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
                  <td className="py-2.5 px-3.5 tabular-nums text-[#27120C]">
                    {cautionCombined}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <p className="text-[11px] text-[#5C4638] mb-5">
          Listed dates satisfy the relevant rule throughout 09:00–18:00 IST. Dates that do not
          qualify are omitted.
        </p>

        <OfferStrip
          text="Want Hanish Bagga to review a specific date?"
          buttonLabel="Discuss My Date"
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
              eyebrow="MONTHLY READING"
              firstNameUpper={report.firstNameUpper}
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
                        {item.domain}
                      </h3>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold ${
                          RATING_PILL_STYLES[item.label]
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>
                    <p className="text-[12px] text-[#3F2A1F] mt-0.5 leading-snug">{item.text}</p>
                  </div>
                ))}
              </div>

              {/* Dark Espresso Guidance CTA Card */}
              <div className="rounded-xl bg-[#270D09] text-white px-5 py-3.5 flex items-center justify-between gap-4 mb-2.5">
                <div className="border-l-[3px] border-[#DF8B26] pl-3">
                  <div className="text-[9.5px] font-bold uppercase tracking-[0.07em] text-[#E6AE6F]">
                    PERSONAL GUIDANCE / 15% OFF
                  </div>
                  <div className="text-[12.5px] font-semibold mt-0.5">{m.ctaPromptTitle}</div>
                  <div className="text-[11px] text-[#D8C5B2] mt-0.5">{m.ctaPromptSub}</div>
                </div>
                <button
                  type="button"
                  onClick={handleOfferClick}
                  className="shrink-0 px-4 py-2.5 rounded-lg bg-[#E59E36] hover:bg-[#EDA943] text-[#27120C] text-[11.5px] font-bold inline-flex items-center gap-2 transition cursor-pointer whitespace-nowrap"
                >
                  <span>Discuss {m.monthName}</span>
                  <span className="w-4 h-4 rounded-full bg-[#27120C] text-[#E59E36] inline-flex items-center justify-center text-[10px]">
                    →
                  </span>
                </button>
              </div>

              {/* Jump button to facing Dates & Transits page */}
              <button
                type="button"
                onClick={() => scrollToPage(oddPageNum)}
                className="w-full sm:w-auto min-w-[300px] rounded-xl border border-[#DFC7A5] border-b-[3px] border-b-[#DF8B26] bg-[#FAF1E2] hover:bg-[#F4E6CE] px-4 py-2.5 flex items-center justify-between gap-6 text-[12px] font-semibold text-[#27120C] transition cursor-pointer"
              >
                <span>See {m.monthName} dates &amp; transits</span>
                <span className="w-5 h-5 rounded-full bg-[#270D09] text-white inline-flex items-center justify-center text-[11px]">
                  →
                </span>
              </button>
            </ContentPageShell>

            {/* ODD PAGE: MONTHLY DATES & SIDEREAL PLANETARY TRANSITS */}
            <ContentPageShell
              pageNumber={oddPageNum}
              eyebrow="DATES & TRANSITS"
              firstNameUpper={report.firstNameUpper}
              title={`${m.monthName} Dates`}
              subtitle="Personal planning dates / Applies from 09:00 to 18:00 IST"
            >
              <div className="grid grid-cols-2 gap-4 mb-5">
                <div className="rounded-xl border border-[#E5D3B8] bg-[#FAF1E2] px-4 py-4">
                  <div className="text-[10px] font-bold uppercase tracking-[0.06em] text-[#7E2A20]">
                    FAVOURABLE DATES
                  </div>
                  <div className="text-[17px] font-bold text-[#27120C] mt-1.5 tabular-nums">
                    {m.favourableDatesFormatted}
                  </div>
                  <p className="text-[11px] text-[#5C4638] mt-3 leading-snug">
                    Both Tarabala and Chandrabala support the listed dates during the stated hours.
                  </p>
                </div>

                <div className="rounded-xl border border-[#ECCFCE] bg-[#FBF0EF] px-4 py-4">
                  <div className="text-[10px] font-bold uppercase tracking-[0.06em] text-[#7E2A20]">
                    CAUTION DATES
                  </div>
                  <div className="text-[17px] font-bold text-[#27120C] mt-1.5 tabular-nums">
                    {m.cautionAshtamaFormatted}
                  </div>
                  <div className="text-[10.5px] text-[#6A5243]">Ashtama Chandra</div>
                  {m.cautionDualFormatted && (
                    <div className="mt-1.5">
                      <div className="text-[16px] font-bold text-[#27120C] tabular-nums">
                        {m.cautionDualFormatted}
                      </div>
                      <div className="text-[10.5px] text-[#6A5243]">
                        Caution on both lunar checks
                      </div>
                    </div>
                  )}
                  <p className="text-[11px] text-[#5C4638] mt-2 leading-snug">
                    Allow extra time to review major discretionary commitments.
                  </p>
                </div>
              </div>

              <h3 className="font-serif-display text-[17px] text-[#27120C] mb-2">
                Sidereal planetary transits
              </h3>
              <table className="w-full text-[11.5px] border-collapse">
                <thead>
                  <tr className="bg-[#7B2016] text-white text-left">
                    <th className="py-1.5 px-2.5 font-semibold">Planet</th>
                    <th className="py-1.5 px-2.5 font-semibold">Rashi</th>
                    <th className="py-1.5 px-2.5 font-semibold">House</th>
                    <th className="py-1.5 px-2.5 font-semibold">Entered</th>
                    <th className="py-1.5 px-2.5 font-semibold">Exits</th>
                    <th className="py-1.5 px-2.5 font-semibold">Next Rashi</th>
                  </tr>
                </thead>
                <tbody>
                  {m.transits.map((t, tIdx) => (
                    <tr
                      key={`${t.planet}-${t.entered}-${tIdx}`}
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
                Rahu: Capricorn ({formatOrdinal(report.rahuTransitHouse)}) and Ketu: Cancer (
                {formatOrdinal(report.ketuTransitHouse)}) all year.
                <br />
                For a specific muhurta, check the event, place and time.
              </p>

              <div className="mt-5 rounded-xl border border-[#E5D3B8] bg-[#F7EBDA] px-4 py-3.5">
                <div className="text-[10px] font-bold uppercase tracking-[0.06em] text-[#7E2A20]">
                  WHAT THIS MEANS FOR YOU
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
        eyebrow="ANNUAL TRANSITS"
        firstNameUpper={report.firstNameUpper}
        title="The Major Shifts"
        subtitle={`Selected slow-planet sign changes and the houses they activate in your ${report.lagna.d1Rashi} chart.`}
      >
        <table className="w-full text-[12px] border-collapse mb-5">
          <thead>
            <tr className="bg-[#7B2016] text-white text-left">
              <th className="py-2 px-3 font-semibold">Planet</th>
              <th className="py-2 px-3 font-semibold">Rashi entered</th>
              <th className="py-2 px-3 font-semibold">D1 House</th>
              <th className="py-2 px-3 font-semibold">Date, IST</th>
              <th className="py-2 px-3 font-semibold">Focus</th>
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
            MEAN RAHU &amp; KETU
          </div>
          <p className="text-[12.5px] text-[#27120C] mt-1.5 leading-relaxed">
            Rahu stays in Capricorn (your {formatOrdinal(report.rahuTransitHouse)} house) and Ketu
            stays in Cancer (your {formatOrdinal(report.ketuTransitHouse)}) throughout 2027. This axis
            entered on 5 December 2026 at 19:28 IST and changes on 23 June 2028 at 22:25 IST, when
            Rahu moves to Sagittarius and Ketu to Gemini.
          </p>
        </div>

        <div className="rounded-xl border border-[#E5D3B8] bg-[#FAF1E2] px-5 py-4 mb-6">
          <div className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#7E2A20]">
            HOW TO READ THE MONTHLY TABLES
          </div>
          <p className="text-[12.5px] text-[#27120C] mt-1.5 leading-relaxed">
            Entry and exit refer to the planet’s current stay in a sign. A return to a previous sign
            appears as a new stay. The D1 house is counted from your {report.lagna.d1Rashi} Lagna.
            Sign stays that begin before 2027 or end in 2028 show their year next to the date.
          </p>
        </div>

        <OfferStrip
          text="Ask how these transits connect to your own questions."
          buttonLabel="Review My Transits"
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
            eyebrow="MOON TRANSITS"
            firstNameUpper={report.firstNameUpper}
            title="Chandra Gochar"
            subtitle="Published sidereal Moon sign entries in Indian Standard Time."
          >
            <div className="grid grid-cols-3 gap-4 mb-4">
              {sliceMonths.map((cg) => (
                <div key={cg.monthIndex}>
                  <div className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#7E2A20]">
                    {cg.monthName.toUpperCase()}
                  </div>
                  <div className="text-[11px] font-medium text-[#463126] mt-0.5 mb-2">
                    Starts in {cg.startsInRashi}
                  </div>
                  <table className="w-full text-[11px] border-collapse">
                    <thead>
                      <tr className="bg-[#7B2016] text-white text-left">
                        <th className="py-1.5 px-2 font-semibold">Enters (IST)</th>
                        <th className="py-1.5 px-2 font-semibold">Rashi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cg.entries.map((entry, eIdx) => (
                        <tr
                          key={entry.entered}
                          className={eIdx % 2 === 1 ? 'bg-[#FAF1E2]' : 'bg-[#FFFDF9]'}
                        >
                          <td className="py-1.5 px-2 font-semibold tabular-nums text-[#27120C]">
                            {entry.entered}
                          </td>
                          <td className="py-1.5 px-2 text-[#27120C]">{entry.rashi}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>

            <p className="text-[11px] text-[#463126] leading-relaxed">
              Each entry also ends the previous sign stay. Chandrabala uses these sign changes, while
              Tarabala uses the Moon’s separate nakshatra changes (counted from your natal{' '}
              {report.nakshatraName} nakshatra and {RASHI_NAMES_ENGLISH[report.moon.d1RashiIndex]}{' '}
              Moon).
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
            {/* Top row */}
            <div className="flex items-center justify-between pb-6 border-b border-[#4E2820]">
              <div className="w-20 h-20 rounded-xl border border-[#724135] bg-[#361510] p-1.5 flex items-center justify-center overflow-hidden">
                <img
                  src="/ag-images/logo.webp"
                  alt="Acharya Ganesh"
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#F0BE82]">
                VARSH PHAL / CONSULTATION
              </div>
            </div>

            {/* Headline + Subtle Right Chakra Backdrop */}
            <div className="relative mt-8">
              <CoverChakraSvg className="pointer-events-none absolute -right-12 -top-8 w-56 h-56 opacity-45" />
              <div className="relative z-10 max-w-[460px]">
                <div className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#E6AE6F] mb-3">
                  PERSONAL CONSULTATION
                </div>
                <h2 className="font-serif-display text-[42px] leading-[1.08] font-normal text-white tracking-[-0.015em]">
                  Talk through your plans
                  <br />
                  with Hanish Bagga
                </h2>
                <p className="text-[13px] leading-relaxed text-[#E2D3C2] mt-4">
                  Choose the month and decision you want to discuss. Bring your report so Hanish Bagga
                  can review the timing in your Kundli.
                </p>
              </div>
            </div>

            {/* 15% OFF Cream Card */}
            <div className="mt-8 rounded-xl bg-[#F8EAE0] text-[#27120C] px-7 py-6 grid grid-cols-12 items-center border-l-[4px] border-[#DF8B26]">
              <div className="col-span-5 font-serif-display text-[40px] leading-none font-normal text-[#27120C]">
                15% OFF
              </div>
              <div className="col-span-7 border-l border-[#DFC9B7] pl-6">
                <div className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#7E2A20]">
                  VARSH PHAL REPORT HOLDER OFFER
                </div>
                <p className="text-[13px] font-medium text-[#27120C] mt-1">
                  On a personal consultation with Hanish Bagga.
                </p>
              </div>
            </div>

            {/* 3 Consultation Discussion Rows */}
            <div className="mt-8 divide-y divide-[#4E2820] border-y border-[#4E2820] text-[12.5px]">
              <div className="py-3.5 grid grid-cols-12 items-center">
                <span className="col-span-4 font-semibold text-white">Review your Kundli</span>
                <span className="col-span-8 text-[#D8C5B2]">
                  Ask about a chart placement or dasha.
                </span>
              </div>
              <div className="py-3.5 grid grid-cols-12 items-center">
                <span className="col-span-4 font-semibold text-white">Discuss a decision</span>
                <span className="col-span-8 text-[#D8C5B2]">
                  Bring a career, relationship or travel question.
                </span>
              </div>
              <div className="py-3.5 grid grid-cols-12 items-center">
                <span className="col-span-4 font-semibold text-white">Explore your timing</span>
                <span className="col-span-8 text-[#D8C5B2]">
                  Ask which periods are worth a closer look.
                </span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-12 gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:col-span-7 rounded-lg bg-[#E59E36] hover:bg-[#EDA943] text-[#27120C] text-[12.5px] font-bold px-5 py-3.5 flex items-center justify-between transition"
              >
                <span>Book on WhatsApp &amp; Claim 15% Off</span>
                <span className="w-5 h-5 rounded-full bg-[#27120C] text-[#E59E36] inline-flex items-center justify-center text-[11px]">
                  →
                </span>
              </a>
              <button
                type="button"
                onClick={handleOfferClick}
                className="sm:col-span-5 rounded-lg bg-[#7B2016] hover:bg-[#8E251A] text-white text-[12.5px] font-bold px-5 py-3.5 flex items-center justify-between transition cursor-pointer"
              >
                <span>View Consultation Options</span>
                <span className="w-5 h-5 rounded-full bg-white text-[#7B2016] inline-flex items-center justify-center text-[11px]">
                  →
                </span>
              </button>
            </div>

            <p className="text-[11px] text-[#CBB7A3] mt-4 leading-relaxed">
              The WhatsApp button opens a prepared message. Mention your Varshphal report (Ref:{' '}
              {report.referenceCode}) when booking so the team can apply your offer.
            </p>
          </div>

          <div className="pt-5 border-t border-[#4E2820] flex items-center justify-between text-[11px] text-[#CBB7A3]">
            <span>ACHARYA GANESH / VARSH PHAL</span>
            <span className="tabular-nums text-[#E6AE6F]">35 / 35</span>
          </div>
        </div>
      </article>
    </div>
  );
};
