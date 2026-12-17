import { jsPDF } from 'jspdf';
import {
  formatCombinedCautionDates,
  type LifeDomainKey,
  type NatalPlacementRow,
  type RatingCode,
  type VarshphalReportData
} from './varshphalEngine';
import {
  LANGUAGE_FONT_SPECS,
  getVarshphalLocale,
  translateTransitDate,
  type PlanetAbbr,
  type ReportLanguageCode
} from './varshphalLocales';
import { CHANDRA_GOCHAR_2027 } from './varshphalTransits2027';

const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN = 15;
const CONTENT_W = PAGE_W - MARGIN * 2; // 180mm

const DOMAIN_ORDER: LifeDomainKey[] = [
  'Health',
  'Relationships',
  'Career',
  'Education',
  'Travel',
  'Vehicle Purchase'
];

const RATING_COLORS: Record<RatingCode, { bg: [number, number, number]; fg: [number, number, number] }> = {
  S: { bg: [227, 236, 223], fg: [36, 83, 45] },
  P: { bg: [243, 236, 223], fg: [94, 70, 50] },
  M: { bg: [251, 235, 215], fg: [143, 74, 23] },
  R: { bg: [246, 226, 223], fg: [126, 37, 31] }
};

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const sub = bytes.subarray(i, Math.min(i + chunkSize, bytes.length));
    binary += String.fromCharCode.apply(null, Array.from(sub));
  }
  return btoa(binary);
}

const fontBytesCache = new Map<string, Promise<string | null>>();

async function loadFontBase64(url: string): Promise<string | null> {
  if (typeof fetch === 'undefined') return null;
  const cached = fontBytesCache.get(url);
  if (cached) return cached;

  const p = fetch(url)
    .then(async (res) => {
      if (!res.ok) return null;
      const buf = await res.arrayBuffer();
      return arrayBufferToBase64(buf);
    })
    .catch(() => null);

  fontBytesCache.set(url, p);
  return p;
}

async function setupPdfFonts(
  doc: jsPDF,
  language: ReportLanguageCode
): Promise<{ serif: string; sans: string }> {
  const spec = LANGUAGE_FONT_SPECS[language] || LANGUAGE_FONT_SPECS.en;
  const [regB64, boldB64, serifB64] = await Promise.all([
    loadFontBase64(spec.sansRegularUrl),
    loadFontBase64(spec.sansBoldUrl),
    loadFontBase64(spec.serifUrl)
  ]);

  let sansName = 'helvetica';
  let serifName = 'times';

  if (regB64) {
    const regFile = `${spec.sansName}-Regular.ttf`;
    doc.addFileToVFS(regFile, regB64);
    doc.addFont(regFile, spec.sansName, 'normal');
    if (boldB64) {
      const boldFile = `${spec.sansName}-Bold.ttf`;
      doc.addFileToVFS(boldFile, boldB64);
      doc.addFont(boldFile, spec.sansName, 'bold');
    } else {
      doc.addFont(regFile, spec.sansName, 'bold');
    }
    sansName = spec.sansName;
  }

  if (serifB64) {
    const serifFile = `${spec.serifName}-Regular.ttf`;
    doc.addFileToVFS(serifFile, serifB64);
    doc.addFont(serifFile, spec.serifName, 'normal');
    doc.addFont(serifFile, spec.serifName, 'bold');
    serifName = spec.serifName;
  } else {
    serifName = sansName;
  }

  return { serif: serifName, sans: sansName };
}

function drawCoverChakra(doc: jsPDF, cx: number, cy: number, radius: number) {
  doc.setDrawColor(122, 73, 58);
  doc.setLineWidth(0.35);
  doc.circle(cx, cy, radius, 'S');
  doc.circle(cx, cy, radius * 0.84, 'S');
  doc.circle(cx, cy, radius * 0.62, 'S');
  doc.circle(cx, cy, radius * 0.36, 'S');
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 * Math.PI) / 180;
    doc.line(
      cx + Math.cos(a) * radius * 0.36,
      cy + Math.sin(a) * radius * 0.36,
      cx + Math.cos(a) * radius,
      cy + Math.sin(a) * radius
    );
  }
  doc.setFillColor(223, 139, 38);
  doc.circle(cx, cy, 2.2, 'F');
}

function drawNorthIndianDiamondPdf(
  doc: jsPDF,
  x: number,
  y: number,
  size: number,
  ascRashiIndex: number,
  placements: NatalPlacementRow[],
  chartType: 'D1' | 'D9',
  planetAbbrs: Record<PlanetAbbr, string>,
  sansFont: string
) {
  // Background frame
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(124, 45, 34);
  doc.setLineWidth(0.35);
  doc.rect(x, y, size, size, 'FD');

  // Shaded top diamond (House 1)
  doc.setFillColor(239, 224, 220);
  doc.triangle(x + size / 2, y, x + size * 0.25, y + size * 0.25, x + size * 0.75, y + size * 0.25, 'F');
  doc.triangle(x + size * 0.25, y + size * 0.25, x + size / 2, y + size / 2, x + size * 0.75, y + size * 0.25, 'F');

  // Diagonals & diamond
  doc.setDrawColor(124, 45, 34);
  doc.line(x, y, x + size, y + size);
  doc.line(x + size, y, x, y + size);
  doc.line(x + size / 2, y, x + size, y + size / 2);
  doc.line(x + size, y + size / 2, x + size / 2, y + size);
  doc.line(x + size / 2, y + size, x, y + size / 2);
  doc.line(x, y + size / 2, x + size / 2, y);

  const byHouse: Record<number, string[]> = {};
  for (let h = 1; h <= 12; h++) byHouse[h] = [];
  for (const p of placements) {
    const h = chartType === 'D1' ? p.d1House : p.d9House;
    if (p.abbr !== 'As') byHouse[h].push(planetAbbrs[p.abbr]);
  }
  byHouse[1].push(planetAbbrs.As);

  const anchors: Array<{ h: number; sx: number; sy: number; px: number; py: number }> = [
    { h: 1, sx: 0.5, sy: 0.21, px: 0.5, py: 0.3 },
    { h: 2, sx: 0.25, sy: 0.08, px: 0.25, py: 0.14 },
    { h: 3, sx: 0.09, sy: 0.22, px: 0.1, py: 0.29 },
    { h: 4, sx: 0.25, sy: 0.46, px: 0.25, py: 0.56 },
    { h: 5, sx: 0.09, sy: 0.71, px: 0.1, py: 0.78 },
    { h: 6, sx: 0.25, sy: 0.85, px: 0.25, py: 0.92 },
    { h: 7, sx: 0.5, sy: 0.71, px: 0.5, py: 0.8 },
    { h: 8, sx: 0.75, sy: 0.85, px: 0.75, py: 0.92 },
    { h: 9, sx: 0.91, sy: 0.71, px: 0.9, py: 0.78 },
    { h: 10, sx: 0.75, sy: 0.46, px: 0.75, py: 0.56 },
    { h: 11, sx: 0.91, sy: 0.22, px: 0.9, py: 0.29 },
    { h: 12, sx: 0.75, sy: 0.08, px: 0.75, py: 0.14 }
  ];

  for (const a of anchors) {
    const signNum = ((ascRashiIndex + a.h - 1) % 12) + 1;
    doc.setFont(sansFont, 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(124, 45, 34);
    doc.text(String(signNum), x + a.sx * size, y + a.sy * size, { align: 'center' });

    const tokens = byHouse[a.h];
    if (tokens.length > 0) {
      doc.setFont(sansFont, 'bold');
      doc.setFontSize(6.8);
      doc.setTextColor(39, 18, 12);
      const lineStr = tokens.join(' ');
      const wrapped = doc.splitTextToSize(lineStr, size * 0.26);
      doc.text(wrapped.slice(0, 2), x + a.px * size, y + a.py * size, { align: 'center' });
    }
  }
}

function drawContentShellHeaderFooter(
  doc: jsPDF,
  pageNumber: number,
  eyebrow: string,
  title: string,
  subtitle: string,
  firstNameUpper: string,
  headerPrefix: string,
  headerBrand: string,
  privateFooter: string,
  fonts: { serif: string; sans: string }
): number {
  doc.setFillColor(255, 253, 249);
  doc.rect(0, 0, PAGE_W, PAGE_H, 'F');
  doc.setFillColor(217, 130, 30);
  doc.rect(0, 0, PAGE_W, 2, 'F');

  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(126, 42, 32);
  doc.text(`${headerPrefix} ${String(pageNumber).padStart(2, '0')} / 35 · ${eyebrow.toUpperCase()}`, MARGIN, 12);
  doc.setTextColor(130, 108, 90);
  doc.text(headerBrand, PAGE_W - MARGIN, 12, { align: 'right' });

  doc.setDrawColor(230, 215, 195);
  doc.setLineWidth(0.3);
  doc.line(MARGIN, 14.5, PAGE_W - MARGIN, 14.5);

  doc.setFont(fonts.serif, 'normal');
  doc.setFontSize(20);
  doc.setTextColor(39, 18, 12);
  doc.text(title, MARGIN, 23.5);

  doc.setFont(fonts.sans, 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(92, 70, 56);
  const subLines = doc.splitTextToSize(subtitle, CONTENT_W);
  doc.text(subLines.slice(0, 2), MARGIN, 29);

  // Footer
  doc.setDrawColor(230, 215, 195);
  doc.line(MARGIN, PAGE_H - 13, PAGE_W - MARGIN, PAGE_H - 13);
  doc.setFont(fonts.sans, 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(120, 98, 82);
  doc.text(`${firstNameUpper} · ${privateFooter}`, MARGIN, PAGE_H - 8);
  doc.text(`${String(pageNumber).padStart(2, '0')} / 35`, PAGE_W - MARGIN, PAGE_H - 8, { align: 'right' });

  return subLines.length > 1 ? 37 : 34;
}

export async function generateVarshphalPdfBlob(report: VarshphalReportData): Promise<Blob> {
  const locale = getVarshphalLocale(report.language);
  const ui = locale.ui;
  const templates = locale.templates;
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
  const fonts = await setupPdfFonts(doc, report.language);

  // =========================================================================
  // PAGE 1: DARK ESPRESSO COVER (01 / 35)
  // =========================================================================
  doc.setFillColor(39, 13, 9);
  doc.rect(0, 0, PAGE_W, PAGE_H, 'F');
  doc.setFillColor(217, 130, 30);
  doc.rect(0, 0, PAGE_W, 3, 'F');

  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(9);
  doc.setTextColor(240, 190, 130);
  doc.text(ui.personalReportTag.toUpperCase(), MARGIN, 20);
  doc.text('ACHARYA GANESH', PAGE_W - MARGIN, 20, { align: 'right' });
  doc.setDrawColor(78, 40, 32);
  doc.line(MARGIN, 25, PAGE_W - MARGIN, 25);

  drawCoverChakra(doc, PAGE_W - MARGIN - 28, 72, 26);

  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(230, 174, 111);
  doc.text(ui.coverEyebrow.toUpperCase(), MARGIN, 48);

  doc.setFont(fonts.serif, 'normal');
  doc.setFontSize(34);
  doc.setTextColor(255, 255, 255);
  doc.text(ui.coverTitle, MARGIN, 64);

  doc.setFontSize(18);
  doc.setTextColor(245, 239, 229);
  doc.text(ui.coverSubtitle, MARGIN, 75);

  doc.setDrawColor(141, 80, 56);
  doc.line(MARGIN, 83, PAGE_W - MARGIN - 64, 83);

  doc.setFont(fonts.sans, 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(232, 218, 203);
  const coverDescLines = doc.splitTextToSize(ui.coverDesc, CONTENT_W - 62);
  doc.text(coverDescLines, MARGIN, 91);

  // Prepared For Card
  doc.setFillColor(56, 22, 17);
  doc.setDrawColor(97, 49, 39);
  doc.roundedRect(MARGIN, 126, CONTENT_W, 38, 3, 3, 'FD');
  doc.setFillColor(223, 139, 38);
  doc.rect(MARGIN + 5, 132, 1.5, 18, 'F');
  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(8);
  doc.setTextColor(230, 174, 111);
  doc.text(ui.preparedFor.toUpperCase(), MARGIN + 11, 136);
  doc.setFont(fonts.serif, 'normal');
  doc.setFontSize(20);
  doc.setTextColor(255, 255, 255);
  doc.text(report.fullName, MARGIN + 11, 146);
  doc.setFont(fonts.sans, 'normal');
  doc.setFontSize(9);
  doc.setTextColor(226, 211, 194);
  doc.text(`${report.birthDateDisplay} / ${report.birthTimeDisplay} / ${report.birthPlaceDisplay}`, MARGIN + 11, 155);
  doc.setTextColor(255, 255, 255);
  doc.setFont(fonts.sans, 'bold');
  doc.text(ui.reportPeriod, MARGIN + 11, 160.5);

  // 3-Column Natal Metadata
  const metaY = 180;
  const colW = CONTENT_W / 3;
  doc.setFontSize(8);
  doc.setTextColor(230, 174, 111);
  doc.text(ui.janmaLagna.toUpperCase(), MARGIN, metaY);
  doc.text(ui.janmaRashi.toUpperCase(), MARGIN + colW, metaY);
  doc.text(ui.birthNakshatra.toUpperCase(), MARGIN + colW * 2, metaY);

  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(255, 255, 255);
  doc.text(report.lagna.d1Rashi, MARGIN, metaY + 7);
  doc.text(report.moon.d1Rashi, MARGIN + colW, metaY + 7);
  doc.text(`${report.nakshatraName} · ${ui.padaLabel} ${report.nakshatraPada}`, MARGIN + colW * 2, metaY + 7);

  // Quick Index boxes
  const idxY = 212;
  doc.setFontSize(8);
  doc.setTextColor(230, 174, 111);
  doc.text(ui.jumpTo.toUpperCase(), MARGIN, idxY - 4);
  const jumpItems = [ui.jumpBirthCharts, ui.jumpYearPlanner, ui.jumpMonthlyDateList, ui.jumpConsultationOffer];
  const jw = (CONTENT_W - 9) / 4;
  jumpItems.forEach((lbl, i) => {
    const jx = MARGIN + i * (jw + 3);
    doc.setFillColor(54, 21, 16);
    doc.setDrawColor(97, 49, 39);
    doc.roundedRect(jx, idxY, jw, 16, 2, 2, 'FD');
    doc.setFontSize(8);
    doc.setTextColor(251, 245, 234);
    const lines = doc.splitTextToSize(lbl, jw - 4);
    doc.text(lines.slice(0, 2), jx + 3, idxY + 7);
  });

  doc.setDrawColor(78, 40, 32);
  doc.line(MARGIN, PAGE_H - 18, PAGE_W - MARGIN, PAGE_H - 18);
  doc.setFont(fonts.sans, 'normal');
  doc.setFontSize(8);
  doc.setTextColor(203, 183, 163);
  doc.text(ui.coverFooterNote, MARGIN, PAGE_H - 11);
  doc.setTextColor(230, 174, 111);
  doc.text('01 / 35', PAGE_W - MARGIN, PAGE_H - 11, { align: 'right' });

  // =========================================================================
  // PAGE 2: BIRTH CHARTS (D1 & D9) + PLACEMENT TABLE
  // =========================================================================
  doc.addPage();
  let curY = drawContentShellHeaderFooter(
    doc,
    2,
    ui.page2Eyebrow,
    ui.page2Title,
    `${report.birthDateDisplay} / ${report.birthTimeDisplay} / ${report.birthPlaceDisplay}`,
    report.firstNameUpper,
    ui.headerSectionPrefix,
    ui.headerBrand,
    ui.privateReportFooter,
    fonts
  );

  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(126, 42, 32);
  doc.text(ui.lagnaChart, MARGIN, curY + 4);
  doc.text(ui.navamshaChart, MARGIN + 94, curY + 4);

  drawNorthIndianDiamondPdf(doc, MARGIN, curY + 6, 82, report.lagna.d1RashiIndex, report.placements, 'D1', locale.planetAbbrs, fonts.sans);
  drawNorthIndianDiamondPdf(doc, MARGIN + 94, curY + 6, 82, report.lagna.d9RashiIndex, report.placements, 'D9', locale.planetAbbrs, fonts.sans);

  curY += 94;
  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(126, 42, 32);
  doc.text(ui.placementsAtBirth.toUpperCase(), MARGIN, curY);
  curY += 3;

  // Table header
  doc.setFillColor(123, 32, 22);
  doc.rect(MARGIN, curY, CONTENT_W, 7.5, 'F');
  doc.setFontSize(8);
  doc.setTextColor(255, 255, 255);
  doc.text(ui.colPoint, MARGIN + 3, curY + 5);
  doc.text(ui.colD1Rashi, MARGIN + 50, curY + 5);
  doc.text(ui.colD1Degree, MARGIN + 90, curY + 5);
  doc.text(ui.colD1House, MARGIN + 120, curY + 5);
  doc.text(ui.colD9Rashi, MARGIN + 145, curY + 5);
  curY += 7.5;

  report.placements.forEach((row, idx) => {
    doc.setFillColor(idx % 2 === 1 ? 250 : 255, idx % 2 === 1 ? 241 : 253, idx % 2 === 1 ? 226 : 249);
    doc.rect(MARGIN, curY, CONTENT_W, 7.2, 'F');
    doc.setTextColor(39, 18, 12);
    doc.setFont(fonts.sans, 'bold');
    doc.text(row.pointDisplay, MARGIN + 3, curY + 5);
    doc.setFont(fonts.sans, 'normal');
    doc.text(row.d1Rashi, MARGIN + 50, curY + 5);
    doc.text(row.d1DegreeFormatted, MARGIN + 90, curY + 5);
    doc.text(String(row.d1House), MARGIN + 124, curY + 5);
    doc.text(row.d9Rashi, MARGIN + 145, curY + 5);
    curY += 7.2;
  });

  curY += 6;
  doc.setFontSize(8);
  doc.setTextColor(70, 49, 38);
  doc.text(doc.splitTextToSize(report.d9BoundaryNote, CONTENT_W), MARGIN, curY);
  doc.setTextColor(110, 86, 71);
  doc.text(doc.splitTextToSize(ui.degreeFootnote, CONTENT_W), MARGIN, curY + 7);

  // =========================================================================
  // PAGE 3: YEAR AT A GLANCE
  // =========================================================================
  doc.addPage();
  curY = drawContentShellHeaderFooter(
    doc,
    3,
    ui.page3Eyebrow,
    ui.page3Title,
    templates.page3Subtitle(report.lagna.d1Rashi, report.moon.d1Rashi),
    report.firstNameUpper,
    ui.headerSectionPrefix,
    ui.headerBrand,
    ui.privateReportFooter,
    fonts
  );

  doc.setFillColor(123, 32, 22);
  doc.roundedRect(MARGIN, curY, CONTENT_W, 32, 2.5, 2.5, 'F');
  doc.setFont(fonts.serif, 'normal');
  doc.setFontSize(12);
  doc.setTextColor(255, 255, 255);
  doc.text(ui.mainThemes2027, MARGIN + 5, curY + 8);
  doc.setFont(fonts.sans, 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(251, 242, 233);
  doc.text(doc.splitTextToSize(report.yearGlanceThemes, CONTENT_W - 10), MARGIN + 5, curY + 15);
  curY += 38;

  for (const card of report.yearGlanceCards) {
    const bodyLines = doc.splitTextToSize(card.text, CONTENT_W - 10);
    const boxH = 12 + bodyLines.length * 4.2;
    doc.setFillColor(253, 249, 242);
    doc.setDrawColor(230, 215, 195);
    doc.roundedRect(MARGIN, curY, CONTENT_W, boxH, 2.5, 2.5, 'FD');
    doc.setFont(fonts.serif, 'bold');
    doc.setFontSize(11);
    doc.setTextColor(39, 18, 12);
    doc.text(card.title, MARGIN + 5, curY + 7);
    doc.setFont(fonts.sans, 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(63, 42, 31);
    doc.text(bodyLines, MARGIN + 5, curY + 13);
    curY += boxH + 4;
  }

  // =========================================================================
  // PAGE 4: 2027 TIMING MAP
  // =========================================================================
  doc.addPage();
  curY = drawContentShellHeaderFooter(
    doc,
    4,
    ui.page4Eyebrow,
    ui.page4Title,
    ui.page4Subtitle,
    report.firstNameUpper,
    ui.headerSectionPrefix,
    ui.headerBrand,
    ui.privateReportFooter,
    fonts
  );

  const labelColW = 36;
  const monthColW = (CONTENT_W - labelColW) / 12;
  doc.setFillColor(123, 32, 22);
  doc.rect(MARGIN, curY, CONTENT_W, 8, 'F');
  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(7);
  doc.setTextColor(255, 255, 255);
  doc.text(ui.colLifeArea, MARGIN + 2, curY + 5.2);
  report.monthlyReadings.forEach((m, i) => {
    doc.text(m.shortName, MARGIN + labelColW + i * monthColW + monthColW / 2, curY + 5.2, { align: 'center' });
  });
  curY += 8;

  DOMAIN_ORDER.forEach((domain, rIdx) => {
    doc.setFillColor(rIdx % 2 === 1 ? 250 : 255, rIdx % 2 === 1 ? 241 : 253, rIdx % 2 === 1 ? 226 : 249);
    doc.rect(MARGIN, curY, labelColW, 10, 'F');
    doc.setFont(fonts.sans, 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(39, 18, 12);
    doc.text(locale.domains[domain], MARGIN + 2, curY + 6.2);

    report.monthlyReadings.forEach((m, cIdx) => {
      const code = m.readings.find((r) => r.domain === domain)?.code ?? 'P';
      const clr = RATING_COLORS[code];
      const cellX = MARGIN + labelColW + cIdx * monthColW;
      doc.setFillColor(clr.bg[0], clr.bg[1], clr.bg[2]);
      doc.rect(cellX + 0.5, curY + 0.6, monthColW - 1, 8.8, 'F');
      doc.setTextColor(clr.fg[0], clr.fg[1], clr.fg[2]);
      doc.text(code, cellX + monthColW / 2, curY + 6.2, { align: 'center' });
    });
    curY += 10.5;
  });

  curY += 4;
  doc.setFont(fonts.sans, 'normal');
  doc.setFontSize(8);
  doc.setTextColor(92, 70, 56);
  doc.text(doc.splitTextToSize(ui.ratingLegend, CONTENT_W), MARGIN, curY);
  curY += 10;

  for (const s of report.timingMapSummaries) {
    const lines = doc.splitTextToSize(s.text, CONTENT_W - 10);
    const bh = 13 + lines.length * 4.5;
    doc.setFillColor(253, 249, 242);
    doc.setDrawColor(230, 215, 195);
    doc.roundedRect(MARGIN, curY, CONTENT_W, bh, 2.5, 2.5, 'FD');
    doc.setFont(fonts.serif, 'bold');
    doc.setFontSize(11);
    doc.setTextColor(39, 18, 12);
    doc.text(s.title, MARGIN + 5, curY + 7);
    doc.setFont(fonts.sans, 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(63, 42, 31);
    doc.text(lines, MARGIN + 5, curY + 13);
    curY += bh + 5;
  }

  // =========================================================================
  // PAGE 5: 2027 FAVOURABLE & CAUTION DATES
  // =========================================================================
  doc.addPage();
  curY = drawContentShellHeaderFooter(
    doc,
    5,
    ui.page5Eyebrow,
    ui.page5Title,
    templates.page5Subtitle(report.fullName),
    report.firstNameUpper,
    ui.headerSectionPrefix,
    ui.headerBrand,
    ui.privateReportFooter,
    fonts
  );

  doc.setFont(fonts.sans, 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(63, 42, 31);
  const p5IntroLines = doc.splitTextToSize(templates.page5Intro(report.moon.d1Rashi, report.nakshatraName), CONTENT_W);
  doc.text(p5IntroLines, MARGIN, curY);
  curY += p5IntroLines.length * 4.5 + 4;

  doc.setFillColor(123, 32, 22);
  doc.rect(MARGIN, curY, CONTENT_W, 8, 'F');
  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(8);
  doc.setTextColor(255, 255, 255);
  doc.text(ui.colMonth, MARGIN + 3, curY + 5.2);
  doc.text(ui.colFavourableDates, MARGIN + 42, curY + 5.2);
  doc.text(ui.colCautionDates, MARGIN + 122, curY + 5.2);
  curY += 8;

  report.monthlyReadings.forEach((m, idx) => {
    doc.setFillColor(idx % 2 === 1 ? 250 : 255, idx % 2 === 1 ? 241 : 253, idx % 2 === 1 ? 226 : 249);
    doc.rect(MARGIN, curY, CONTENT_W, 8.5, 'F');
    doc.setTextColor(39, 18, 12);
    doc.setFont(fonts.sans, 'bold');
    doc.text(m.monthName, MARGIN + 3, curY + 5.5);
    doc.setFont(fonts.sans, 'normal');
    doc.text(m.favourableDatesFormatted, MARGIN + 42, curY + 5.5);
    doc.text(formatCombinedCautionDates(m.cautionAshtamaFormatted, m.cautionDualFormatted, ui.noneWord), MARGIN + 122, curY + 5.5);
    curY += 8.5;
  });

  curY += 6;
  doc.setFontSize(8);
  doc.setTextColor(92, 70, 56);
  doc.text(doc.splitTextToSize(ui.page5Footnote, CONTENT_W), MARGIN, curY);

  // =========================================================================
  // PAGES 6–29: 12 MONTHLY PAIRS
  // =========================================================================
  report.monthlyReadings.forEach((m, idx) => {
    const evenPage = 6 + idx * 2;
    const oddPage = evenPage + 1;

    // Even Page: Monthly Readings
    doc.addPage();
    let y = drawContentShellHeaderFooter(
      doc,
      evenPage,
      ui.monthlyEyebrow,
      `${m.monthName} 2027`,
      m.subtitle,
      report.firstNameUpper,
      ui.headerSectionPrefix,
      ui.headerBrand,
      ui.privateReportFooter,
      fonts
    );

    const hlLines = doc.splitTextToSize(m.highlightSummary, CONTENT_W - 10);
    doc.setFillColor(123, 32, 22);
    doc.roundedRect(MARGIN, y, CONTENT_W, 8 + hlLines.length * 4.2, 2.5, 2.5, 'F');
    doc.setFont(fonts.sans, 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(255, 255, 255);
    doc.text(hlLines, MARGIN + 5, y + 6);
    y += 12 + hlLines.length * 4.2;

    for (const item of m.readings) {
      const txtLines = doc.splitTextToSize(item.text, CONTENT_W - 10);
      const boxH = 11 + txtLines.length * 4.2;
      doc.setFillColor(253, 249, 242);
      doc.setDrawColor(230, 215, 195);
      doc.roundedRect(MARGIN, y, CONTENT_W, boxH, 2.5, 2.5, 'FD');
      doc.setFont(fonts.serif, 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(39, 18, 12);
      doc.text(item.domainDisplay, MARGIN + 5, y + 6.5);

      const clr = RATING_COLORS[item.code];
      doc.setFillColor(clr.bg[0], clr.bg[1], clr.bg[2]);
      doc.roundedRect(PAGE_W - MARGIN - 36, y + 2.5, 32, 5.5, 2, 2, 'F');
      doc.setFont(fonts.sans, 'bold');
      doc.setFontSize(7);
      doc.setTextColor(clr.fg[0], clr.fg[1], clr.fg[2]);
      doc.text(item.label, PAGE_W - MARGIN - 20, y + 6.3, { align: 'center' });

      doc.setFont(fonts.sans, 'normal');
      doc.setFontSize(8.2);
      doc.setTextColor(63, 42, 31);
      doc.text(txtLines, MARGIN + 5, y + 12);
      y += boxH + 3.2;
    }

    // Odd Page: Monthly Dates & Planetary Transits
    doc.addPage();
    y = drawContentShellHeaderFooter(
      doc,
      oddPage,
      ui.datesEyebrow,
      ui.datesTitleTemplate(m.monthName),
      ui.datesSubtitle,
      report.firstNameUpper,
      ui.headerSectionPrefix,
      ui.headerBrand,
      ui.privateReportFooter,
      fonts
    );

    const halfW = (CONTENT_W - 6) / 2;
    doc.setFillColor(250, 241, 226);
    doc.setDrawColor(229, 211, 184);
    doc.roundedRect(MARGIN, y, halfW, 34, 2.5, 2.5, 'FD');
    doc.setFont(fonts.sans, 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(126, 42, 32);
    doc.text(ui.favourableDatesHeading.toUpperCase(), MARGIN + 4, y + 6.5);
    doc.setFontSize(12);
    doc.setTextColor(39, 18, 12);
    doc.text(m.favourableDatesFormatted, MARGIN + 4, y + 15);
    doc.setFont(fonts.sans, 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(92, 70, 56);
    doc.text(doc.splitTextToSize(ui.favourableDatesDesc, halfW - 8), MARGIN + 4, y + 22);

    const cX = MARGIN + halfW + 6;
    doc.setFillColor(251, 240, 239);
    doc.setDrawColor(236, 207, 206);
    doc.roundedRect(cX, y, halfW, 34, 2.5, 2.5, 'FD');
    doc.setFont(fonts.sans, 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(126, 42, 32);
    doc.text(ui.cautionDatesHeading.toUpperCase(), cX + 4, y + 6.5);
    doc.setFontSize(12);
    doc.setTextColor(39, 18, 12);
    doc.text(m.cautionAshtamaFormatted, cX + 4, y + 15);
    doc.setFont(fonts.sans, 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(92, 70, 56);
    doc.text(doc.splitTextToSize(ui.cautionDatesDesc, halfW - 8), cX + 4, y + 22);

    y += 42;
    doc.setFont(fonts.serif, 'bold');
    doc.setFontSize(12);
    doc.setTextColor(39, 18, 12);
    doc.text(ui.siderealTransitsHeading, MARGIN, y);
    y += 4;

    doc.setFillColor(123, 32, 22);
    doc.rect(MARGIN, y, CONTENT_W, 7.5, 'F');
    doc.setFont(fonts.sans, 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(255, 255, 255);
    doc.text(ui.colPlanet, MARGIN + 2.5, y + 5);
    doc.text(ui.colRashi, MARGIN + 26, y + 5);
    doc.text(ui.colHouse, MARGIN + 56, y + 5);
    doc.text(ui.colEntered, MARGIN + 82, y + 5);
    doc.text(ui.colExits, MARGIN + 114, y + 5);
    doc.text(ui.colNextRashi, MARGIN + 146, y + 5);
    y += 7.5;

    m.transits.forEach((t, tIdx) => {
      doc.setFillColor(tIdx % 2 === 1 ? 250 : 255, tIdx % 2 === 1 ? 241 : 253, tIdx % 2 === 1 ? 226 : 249);
      doc.rect(MARGIN, y, CONTENT_W, 7.5, 'F');
      doc.setTextColor(39, 18, 12);
      doc.setFont(fonts.sans, 'bold');
      doc.text(t.planet, MARGIN + 2.5, y + 5);
      doc.setFont(fonts.sans, 'normal');
      doc.text(t.rashi, MARGIN + 26, y + 5);
      doc.text(t.houseFormatted, MARGIN + 56, y + 5);
      doc.text(t.entered, MARGIN + 82, y + 5);
      doc.text(t.exits, MARGIN + 114, y + 5);
      doc.text(t.nextRashi, MARGIN + 146, y + 5);
      y += 7.5;
    });

    y += 8;
    const meanLines = doc.splitTextToSize(m.whatThisMeansForYou, CONTENT_W - 10);
    doc.setFillColor(247, 235, 218);
    doc.setDrawColor(229, 211, 184);
    doc.roundedRect(MARGIN, y, CONTENT_W, 13 + meanLines.length * 4.5, 2.5, 2.5, 'FD');
    doc.setFont(fonts.sans, 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(126, 42, 32);
    doc.text(ui.whatThisMeansHeading.toUpperCase(), MARGIN + 5, y + 6.5);
    doc.setFont(fonts.sans, 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(39, 18, 12);
    doc.text(meanLines, MARGIN + 5, y + 12.5);
  });

  // =========================================================================
  // PAGE 30: MAJOR SHIFTS
  // =========================================================================
  doc.addPage();
  curY = drawContentShellHeaderFooter(
    doc,
    30,
    ui.page30Eyebrow,
    ui.page30Title,
    templates.page30Subtitle(report.lagna.d1Rashi),
    report.firstNameUpper,
    ui.headerSectionPrefix,
    ui.headerBrand,
    ui.privateReportFooter,
    fonts
  );

  doc.setFillColor(123, 32, 22);
  doc.rect(MARGIN, curY, CONTENT_W, 8, 'F');
  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(255, 255, 255);
  doc.text(ui.colPlanet, MARGIN + 2.5, curY + 5.2);
  doc.text(ui.colRashiEntered, MARGIN + 38, curY + 5.2);
  doc.text(ui.colD1House, MARGIN + 70, curY + 5.2);
  doc.text(ui.colDateIst, MARGIN + 96, curY + 5.2);
  doc.text(ui.colFocus, MARGIN + 126, curY + 5.2);
  curY += 8;

  report.majorShifts.forEach((s, idx) => {
    const focusLines = doc.splitTextToSize(s.focus, 50);
    const rowH = Math.max(9, 4 + focusLines.length * 4);
    doc.setFillColor(idx % 2 === 1 ? 250 : 255, idx % 2 === 1 ? 241 : 253, idx % 2 === 1 ? 226 : 249);
    doc.rect(MARGIN, curY, CONTENT_W, rowH, 'F');
    doc.setTextColor(39, 18, 12);
    doc.setFont(fonts.sans, 'bold');
    doc.text(s.planet, MARGIN + 2.5, curY + 5.5);
    doc.setFont(fonts.sans, 'normal');
    doc.text(s.rashiEntered, MARGIN + 38, curY + 5.5);
    doc.text(s.d1HouseOrdinal, MARGIN + 70, curY + 5.5);
    doc.text(s.dateIst, MARGIN + 96, curY + 5.5);
    doc.text(focusLines, MARGIN + 126, curY + 5.5);
    curY += rowH;
  });

  curY += 8;
  const rkLines = doc.splitTextToSize(
    templates.meanRahuKetuParagraph(locale.ordinal(report.rahuTransitHouse), locale.ordinal(report.ketuTransitHouse)),
    CONTENT_W - 10
  );
  doc.setFillColor(255, 253, 249);
  doc.setDrawColor(230, 215, 195);
  doc.roundedRect(MARGIN, curY, CONTENT_W, 13 + rkLines.length * 4.5, 2.5, 2.5, 'FD');
  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(8);
  doc.setTextColor(126, 42, 32);
  doc.text(ui.meanRahuKetuHeading.toUpperCase(), MARGIN + 5, curY + 6.5);
  doc.setFont(fonts.sans, 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(39, 18, 12);
  doc.text(rkLines, MARGIN + 5, curY + 13);

  // =========================================================================
  // PAGES 31–34: CHANDRA GOCHAR (3 MONTHS PER PAGE)
  // =========================================================================
  [0, 3, 6, 9].forEach((startIdx, groupIdx) => {
    const pageNum = 31 + groupIdx;
    doc.addPage();
    const y = drawContentShellHeaderFooter(
      doc,
      pageNum,
      ui.chandraEyebrow,
      ui.chandraTitle,
      ui.chandraSubtitle,
      report.firstNameUpper,
      ui.headerSectionPrefix,
      ui.headerBrand,
      ui.privateReportFooter,
      fonts
    );

    const sliceMonths = CHANDRA_GOCHAR_2027.slice(startIdx, startIdx + 3);
    const colWidth = (CONTENT_W - 8) / 3;
    sliceMonths.forEach((cg, cIdx) => {
      const x = MARGIN + cIdx * (colWidth + 4);
      const localizedMonthTitle = locale.months[cg.monthIndex - 1] || cg.monthName;
      const localizedStartRashi = locale.rashis[cg.startsInRashiIndex] || cg.startsInRashi;

      doc.setFont(fonts.sans, 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(126, 42, 32);
      doc.text(localizedMonthTitle, x, y + 3);
      doc.setFont(fonts.sans, 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(70, 49, 38);
      doc.text(ui.startsInTemplate(localizedStartRashi), x, y + 8);

      let ty = y + 11;
      doc.setFillColor(123, 32, 22);
      doc.rect(x, ty, colWidth, 6.5, 'F');
      doc.setFont(fonts.sans, 'bold');
      doc.setFontSize(7);
      doc.setTextColor(255, 255, 255);
      doc.text(ui.colEntersIst, x + 2, ty + 4.5);
      doc.text(ui.colRashi, x + colWidth * 0.58, ty + 4.5);
      ty += 6.5;

      cg.entries.forEach((entry, eIdx) => {
        doc.setFillColor(eIdx % 2 === 1 ? 250 : 255, eIdx % 2 === 1 ? 241 : 253, eIdx % 2 === 1 ? 226 : 249);
        doc.rect(x, ty, colWidth, 6.2, 'F');
        doc.setTextColor(39, 18, 12);
        doc.setFont(fonts.sans, 'bold');
        doc.setFontSize(6.8);
        doc.text(translateTransitDate(entry.entered, report.language), x + 2, ty + 4.2);
        doc.setFont(fonts.sans, 'normal');
        doc.text(locale.rashis[entry.rashiIndex] || entry.rashi, x + colWidth * 0.58, ty + 4.2);
        ty += 6.2;
      });
    });
  });

  // =========================================================================
  // PAGE 35: PERSONAL CONSULTATION CLOSING PAGE
  // =========================================================================
  doc.addPage();
  doc.setFillColor(39, 13, 9);
  doc.rect(0, 0, PAGE_W, PAGE_H, 'F');
  doc.setFillColor(217, 130, 30);
  doc.rect(0, 0, PAGE_W, 3, 'F');

  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(9);
  doc.setTextColor(240, 190, 130);
  doc.text(ui.closingTopRight.toUpperCase(), PAGE_W - MARGIN, 20, { align: 'right' });
  doc.setDrawColor(78, 40, 32);
  doc.line(MARGIN, 25, PAGE_W - MARGIN, 25);

  drawCoverChakra(doc, PAGE_W - MARGIN - 24, 65, 22);

  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(230, 174, 111);
  doc.text(ui.closingEyebrow.toUpperCase(), MARGIN, 44);

  doc.setFont(fonts.serif, 'normal');
  doc.setFontSize(26);
  doc.setTextColor(255, 255, 255);
  doc.text(ui.closingHeadline1, MARGIN, 57);
  doc.text(ui.closingHeadline2, MARGIN, 68);

  doc.setFont(fonts.sans, 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(226, 211, 194);
  doc.text(doc.splitTextToSize(ui.closingSubtitle, CONTENT_W - 55), MARGIN, 80);

  // 15% OFF Banner
  doc.setFillColor(248, 234, 224);
  doc.roundedRect(MARGIN, 112, CONTENT_W, 32, 3, 3, 'F');
  doc.setFillColor(223, 139, 38);
  doc.rect(MARGIN, 112, 2.5, 32, 'F');
  doc.setFont(fonts.serif, 'normal');
  doc.setFontSize(26);
  doc.setTextColor(39, 18, 12);
  doc.text('15% OFF', MARGIN + 10, 131);
  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(8);
  doc.setTextColor(126, 42, 32);
  doc.text(ui.closingOfferBadge.toUpperCase(), MARGIN + 65, 123);
  doc.setFont(fonts.sans, 'normal');
  doc.setFontSize(9);
  doc.setTextColor(39, 18, 12);
  doc.text(doc.splitTextToSize(ui.closingOfferSub, CONTENT_W - 72), MARGIN + 65, 131);

  let rowY = 160;
  ui.closingRows.forEach(([rTitle, rSub]) => {
    doc.setDrawColor(78, 40, 32);
    doc.line(MARGIN, rowY, PAGE_W - MARGIN, rowY);
    doc.setFont(fonts.sans, 'bold');
    doc.setFontSize(9);
    doc.setTextColor(255, 255, 255);
    doc.text(rTitle, MARGIN, rowY + 8);
    doc.setFont(fonts.sans, 'normal');
    doc.setTextColor(216, 197, 178);
    doc.text(rSub, MARGIN + 55, rowY + 8);
    rowY += 14;
  });

  doc.setFontSize(8.5);
  doc.setTextColor(203, 183, 163);
  doc.text(doc.splitTextToSize(templates.closingWhatsappNote(report.referenceCode), CONTENT_W), MARGIN, rowY + 14);

  doc.setDrawColor(78, 40, 32);
  doc.line(MARGIN, PAGE_H - 18, PAGE_W - MARGIN, PAGE_H - 18);
  doc.text(ui.closingFooterBrand, MARGIN, PAGE_H - 11);
  doc.setTextColor(230, 174, 111);
  doc.text('35 / 35', PAGE_W - MARGIN, PAGE_H - 11, { align: 'right' });

  return doc.output('blob');
}
