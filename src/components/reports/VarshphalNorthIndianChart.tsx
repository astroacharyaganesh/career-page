import React from 'react';
import type { NatalPlacementRow } from '../../data/varshphalEngine';
import type { PlanetAbbr } from '../../data/varshphalLocales';

interface VarshphalNorthIndianChartProps {
  ascRashiIndex: number; // 0 = Aries .. 11 = Pisces
  placements: NatalPlacementRow[];
  chartType: 'D1' | 'D9';
  eyebrow: string;
  title: string;
  planetAbbrs?: Record<PlanetAbbr, string>;
  fontFamily?: string;
}

interface HouseAnchor {
  house: number;
  signX: number;
  signY: number;
  planetX: number;
  planetY: number;
}

const HOUSE_ANCHORS: HouseAnchor[] = [
  // H1: top center diamond (shaded #EFE0DC)
  { house: 1, signX: 120, signY: 50, planetX: 120, planetY: 70 },
  // H2: top-left triangle
  { house: 2, signX: 61, signY: 16, planetX: 61, planetY: 29 },
  // H3: left-upper triangle
  { house: 3, signX: 22, signY: 52, planetX: 23, planetY: 67 },
  // H4: left center diamond
  { house: 4, signX: 61, signY: 112, planetX: 61, planetY: 132 },
  // H5: left-lower triangle
  { house: 5, signX: 22, signY: 170, planetX: 23, planetY: 185 },
  // H6: bottom-left triangle
  { house: 6, signX: 61, signY: 202, planetX: 61, planetY: 217 },
  // H7: bottom center diamond
  { house: 7, signX: 120, signY: 169, planetX: 120, planetY: 189 },
  // H8: bottom-right triangle
  { house: 8, signX: 179, signY: 202, planetX: 179, planetY: 217 },
  // H9: right-lower triangle
  { house: 9, signX: 218, signY: 170, planetX: 217, planetY: 185 },
  // H10: right center diamond
  { house: 10, signX: 179, signY: 112, planetX: 179, planetY: 132 },
  // H11: right-upper triangle
  { house: 11, signX: 218, signY: 52, planetX: 217, planetY: 67 },
  // H12: top-right triangle
  { house: 12, signX: 179, signY: 16, planetX: 179, planetY: 29 }
];

function splitTokensIntoLines(tokens: string[], maxPerLine: number): string[] {
  if (tokens.length <= maxPerLine) {
    return tokens.length > 0 ? [tokens.join(' ')] : [];
  }
  const lines: string[] = [];
  for (let i = 0; i < tokens.length; i += maxPerLine) {
    lines.push(tokens.slice(i, i + maxPerLine).join(' '));
  }
  return lines;
}

export const VarshphalNorthIndianChart: React.FC<VarshphalNorthIndianChartProps> = ({
  ascRashiIndex,
  placements,
  chartType,
  eyebrow,
  title,
  planetAbbrs,
  fontFamily = 'system-ui, -apple-system, sans-serif'
}) => {
  const planetsByHouse: Record<number, string[]> = {};
  for (let h = 1; h <= 12; h++) {
    planetsByHouse[h] = [];
  }

  const labelFor = (abbr: PlanetAbbr) => (planetAbbrs ? planetAbbrs[abbr] : abbr);

  for (const p of placements) {
    const h = chartType === 'D1' ? p.d1House : p.d9House;
    if (p.abbr !== 'As') {
      planetsByHouse[h].push(labelFor(p.abbr));
    }
  }
  // Place "As" last in House 1, matching "Ve As" / "Mo Ma Ju As" order
  planetsByHouse[1].push(labelFor('As'));

  const hasWideAbbr = Boolean(
    planetAbbrs && (Object.values(planetAbbrs) as string[]).some((tok) => tok.length >= 3)
  );

  return (
    <div className="rounded-xl border border-[#E6D7C3] bg-white p-3.5 sm:p-4">
      <div className="mb-2.5">
        <div className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#8B2B1E]">
          {eyebrow}
        </div>
        <h3 className="font-serif-display text-[19px] leading-tight font-normal text-[#2A150E]">
          {title}
        </h3>
      </div>

      <svg
        viewBox="0 0 240 240"
        className="w-full max-w-[265px] mx-auto block"
        role="img"
        aria-label={`${title} (${eyebrow})`}
      >
        {/* Outer frame */}
        <rect
          x="2"
          y="2"
          width="236"
          height="236"
          fill="#FFFFFF"
          stroke="#7C2D22"
          strokeWidth="0.9"
        />

        {/* Shaded House 1 top center diamond */}
        <polygon points="120,2 61,61 120,120 179,61" fill="#EFE0DC" />

        {/* Diagonals */}
        <line x1="2" y1="2" x2="238" y2="238" stroke="#7C2D22" strokeWidth="0.9" />
        <line x1="238" y1="2" x2="2" y2="238" stroke="#7C2D22" strokeWidth="0.9" />

        {/* Inner midpoint diamond */}
        <polygon
          points="120,2 238,120 120,238 2,120"
          fill="none"
          stroke="#7C2D22"
          strokeWidth="0.9"
        />

        {/* House sign numbers & planets */}
        {HOUSE_ANCHORS.map((anchor) => {
          const signNumber = ((ascRashiIndex + anchor.house - 1) % 12) + 1;
          const tokens = planetsByHouse[anchor.house];
          const isOuterTriangle =
            anchor.house !== 1 && anchor.house !== 4 && anchor.house !== 7 && anchor.house !== 10;
          const isNarrowSideTriangle =
            anchor.house === 3 || anchor.house === 5 || anchor.house === 9 || anchor.house === 11;
          const isTopBottomTriangle =
            anchor.house === 2 || anchor.house === 6 || anchor.house === 8 || anchor.house === 12;
          const maxPerLine = isNarrowSideTriangle
            ? 2
            : isTopBottomTriangle
            ? hasWideAbbr
              ? 2
              : 3
            : hasWideAbbr
            ? 3
            : 4;
          const lines = splitTokensIntoLines(tokens, maxPerLine);
          const lineStep = isOuterTriangle ? 10 : 12;
          const basePlanetFontSize = isOuterTriangle
            ? hasWideAbbr
              ? 8.2
              : 9.2
            : hasWideAbbr
            ? 9.4
            : 10.5;

          return (
            <g key={anchor.house}>
              <text
                x={anchor.signX}
                y={anchor.signY}
                textAnchor="middle"
                fontSize={isOuterTriangle ? '9.2' : '10'}
                fontWeight="500"
                fill="#7C2D22"
                fontFamily={fontFamily}
              >
                {signNumber}
              </text>

              {lines.map((lineText, idx) => (
                <text
                  key={idx}
                  x={anchor.planetX}
                  y={anchor.planetY + idx * lineStep}
                  textAnchor="middle"
                  fontSize={String(basePlanetFontSize)}
                  fontWeight="600"
                  fill="#27120C"
                  fontFamily={fontFamily}
                >
                  {lineText}
                </text>
              ))}
            </g>
          );
        })}
      </svg>
    </div>
  );
};
