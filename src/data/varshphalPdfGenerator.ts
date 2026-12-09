import { jsPDF } from 'jspdf';
import {
  formatCombinedCautionDates,
  formatOrdinal,
  type NatalPlacementRow,
  type RatingCode,
  type VarshphalReportData
} from './varshphalEngine';
import { CHANDRA_GOCHAR_2027, RASHI_NAMES_ENGLISH } from './varshphalTransits2027';

type RgbTuple = [number, number, number];

const PAGE_W = 595.28; // A4 width in pt
const PAGE_H = 841.89; // A4 height in pt
const ML = 34;
const CW = PAGE_W - ML * 2; // 527.28 pt

const COLORS = {
  coverBg: [39, 13, 9] as RgbTuple,
  coverCard: [56, 22, 17] as RgbTuple,
  coverBtn: [54, 21, 16] as RgbTuple,
  coverBorder: [97, 49, 39] as RgbTuple,
  coverRule: [78, 40, 32] as RgbTuple,
  amberBar: [223, 139, 38] as RgbTuple,
  amberBtn: [229, 158, 54] as RgbTuple,
  amberLight: [240, 190, 130] as RgbTuple,
  amberMuted: [230, 174, 111] as RgbTuple,
  headerBg: [244, 234, 216] as RgbTuple,
  headerBorder: [229, 213, 191] as RgbTuple,
  headerRule: [222, 204, 180] as RgbTuple,
  ivoryBg: [255, 253, 249] as RgbTuple,
  cardCream: [253, 249, 242] as RgbTuple,
  cardWarm: [250, 241, 226] as RgbTuple,
  offerBg: [247, 235, 218] as RgbTuple,
  cardBorder: [230, 215, 195] as RgbTuple,
  offerBorder: [230, 211, 184] as RgbTuple,
  cautionBg: [251, 240, 239] as RgbTuple,
  cautionBorder: [236, 207, 206] as RgbTuple,
  crimson: [123, 32, 22] as RgbTuple,
  eyebrowCrimson: [126, 42, 32] as RgbTuple,
  textDark: [39, 18, 12] as RgbTuple,
  textBody: [63, 42, 31] as RgbTuple,
  textMuted: [102, 80, 66] as RgbTuple,
  white: [255, 255, 255] as RgbTuple,
  chartFillH1: [239, 224, 220] as RgbTuple,
  chartStroke: [124, 45, 34] as RgbTuple,
  creamOfferHero: [248, 234, 224] as RgbTuple
};

const RATING_COLORS: Record<RatingCode, { bg: RgbTuple; fg: RgbTuple }> = {
  S: { bg: [227, 236, 223], fg: [36, 83, 45] },
  P: { bg: [243, 236, 223], fg: [94, 70, 50] },
  M: { bg: [251, 235, 215], fg: [143, 74, 23] },
  R: { bg: [246, 226, 223], fg: [126, 37, 31] }
};

const LABEL_TO_CODE: Record<string, RatingCode> = {
  Supportive: 'S',
  Steady: 'P',
  Mixed: 'M',
  Review: 'R'
};

let cachedFontB64: {
  serif: string;
  serifBold: string;
  sans: string;
  sansBold: string;
} | null = null;
let cachedLogoPngDataUrl: string | null = null;

function arrayBufferToBase64(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

async function ensurePdfAssetsLoaded(): Promise<void> {
  if (!cachedFontB64 && typeof fetch !== 'undefined') {
    try {
      const [serifBuf, serifBoldBuf, sansBuf, sansBoldBuf] = await Promise.all([
        fetch('/fonts/DejaVuSerif.ttf').then((r) => r.arrayBuffer()),
        fetch('/fonts/DejaVuSerif-Bold.ttf').then((r) => r.arrayBuffer()),
        fetch('/fonts/DejaVuSans.ttf').then((r) => r.arrayBuffer()),
        fetch('/fonts/DejaVuSans-Bold.ttf').then((r) => r.arrayBuffer())
      ]);
      cachedFontB64 = {
        serif: arrayBufferToBase64(serifBuf),
        serifBold: arrayBufferToBase64(serifBoldBuf),
        sans: arrayBufferToBase64(sansBuf),
        sansBold: arrayBufferToBase64(sansBoldBuf)
      };
    } catch {
      cachedFontB64 = null;
    }
  }

  if (!cachedLogoPngDataUrl && typeof document !== 'undefined') {
    cachedLogoPngDataUrl = await new Promise<string | null>((resolve) => {
      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = img.naturalWidth || 256;
          canvas.height = img.naturalHeight || 256;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(null);
            return;
          }
          ctx.drawImage(img, 0, 0);
          resolve(canvas.toDataURL('image/png'));
        } catch {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = '/ag-images/logo.webp';
    });
  }
}

function registerFonts(doc: jsPDF): { serif: string; sans: string } {
  if (cachedFontB64) {
    doc.addFileToVFS('DejaVuSerif.ttf', cachedFontB64.serif);
    doc.addFont('DejaVuSerif.ttf', 'DejaVuSerif', 'normal');
    doc.addFileToVFS('DejaVuSerif-Bold.ttf', cachedFontB64.serifBold);
    doc.addFont('DejaVuSerif-Bold.ttf', 'DejaVuSerif', 'bold');
    doc.addFileToVFS('DejaVuSans.ttf', cachedFontB64.sans);
    doc.addFont('DejaVuSans.ttf', 'DejaVuSans', 'normal');
    doc.addFileToVFS('DejaVuSans-Bold.ttf', cachedFontB64.sansBold);
    doc.addFont('DejaVuSans-Bold.ttf', 'DejaVuSans', 'bold');
    return { serif: 'DejaVuSerif', sans: 'DejaVuSans' };
  }
  return { serif: 'times', sans: 'helvetica' };
}

function setFill(doc: jsPDF, rgb: RgbTuple) {
  doc.setFillColor(rgb[0], rgb[1], rgb[2]);
}

function setDraw(doc: jsPDF, rgb: RgbTuple) {
  doc.setDrawColor(rgb[0], rgb[1], rgb[2]);
}

function setText(doc: jsPDF, rgb: RgbTuple) {
  doc.setTextColor(rgb[0], rgb[1], rgb[2]);
}

function drawChakra(doc: jsPDF, cx: number, cy: number, radius: number) {
  const s = radius / 98;
  setDraw(doc, [122, 73, 58]);
  doc.setLineWidth(0.9);
  doc.circle(cx, cy, 98 * s, 'S');
  setDraw(doc, [110, 65, 52]);
  doc.setLineWidth(0.7);
  doc.circle(cx, cy, 82 * s, 'S');

  setDraw(doc, [135, 85, 68]);
  doc.setLineWidth(0.75);
  for (let i = 0; i < 24; i++) {
    const rad = (i * 15 * Math.PI) / 180;
    const r1 = 83 * s;
    const r2 = (i % 2 === 0 ? 96 : 90) * s;
    doc.line(
      cx + r1 * Math.cos(rad),
      cy + r1 * Math.sin(rad),
      cx + r2 * Math.cos(rad),
      cy + r2 * Math.sin(rad)
    );
  }

  setFill(doc, [243, 202, 122]);
  for (let i = 0; i < 8; i++) {
    const rad = ((i * 45 + 22.5) * Math.PI) / 180;
    doc.circle(cx + 90 * s * Math.cos(rad), cy + 90 * s * Math.sin(rad), 2.3 * s, 'F');
  }

  setDraw(doc, [122, 73, 58]);
  doc.setLineWidth(0.8);
  doc.circle(cx, cy, 56 * s, 'S');

  const hs = 40 * s;
  doc.rect(cx - hs, cy - hs, hs * 2, hs * 2, 'S');
  const diag = 56.57 * s;
  doc.line(cx, cy - diag, cx + diag, cy);
  doc.line(cx + diag, cy, cx, cy + diag);
  doc.line(cx, cy + diag, cx - diag, cy);
  doc.line(cx - diag, cy, cx, cy - diag);

  setDraw(doc, [229, 169, 82]);
  doc.setLineWidth(1.2);
  doc.line(cx - 9 * s, cy, cx + 9 * s, cy);
  doc.line(cx, cy - 9 * s, cx, cy + 9 * s);
}

function drawNorthIndianChartPdf(
  doc: jsPDF,
  fonts: { serif: string; sans: string },
  x: number,
  y: number,
  size: number,
  ascRashiIndex: number,
  placements: NatalPlacementRow[],
  chartType: 'D1' | 'D9'
) {
  const s = size / 240;
  const px = (vx: number) => x + vx * s;
  const py = (vy: number) => y + vy * s;

  // White background square
  setFill(doc, COLORS.white);
  setDraw(doc, COLORS.chartStroke);
  doc.setLineWidth(0.85);
  doc.rect(px(2), py(2), 236 * s, 236 * s, 'FD');

  // Shaded House 1 top center diamond (#EFE0DC) using 2 crisp triangles
  setFill(doc, COLORS.chartFillH1);
  doc.triangle(px(120), py(2), px(61), py(61), px(120), py(120), 'F');
  doc.triangle(px(120), py(2), px(179), py(61), px(120), py(120), 'F');

  // Redraw crisp outer square + diagonals + inner diamond
  setDraw(doc, COLORS.chartStroke);
  doc.setLineWidth(0.85);
  doc.rect(px(2), py(2), 236 * s, 236 * s, 'S');
  doc.line(px(2), py(2), px(238), py(238));
  doc.line(px(238), py(2), px(2), py(238));
  doc.line(px(120), py(2), px(238), py(120));
  doc.line(px(238), py(120), px(120), py(238));
  doc.line(px(120), py(238), px(2), py(120));
  doc.line(px(2), py(120), px(120), py(2));

  const planetsByHouse: Record<number, string[]> = {};
  for (let h = 1; h <= 12; h++) planetsByHouse[h] = [];
  for (const p of placements) {
    const h = chartType === 'D1' ? p.d1House : p.d9House;
    if (p.abbr !== 'As') planetsByHouse[h].push(p.abbr);
  }
  planetsByHouse[1].push('As');

  const anchors = [
    { house: 1, signX: 120, signY: 50, planetX: 120, planetY: 70 },
    { house: 2, signX: 61, signY: 16, planetX: 61, planetY: 29 },
    { house: 3, signX: 22, signY: 52, planetX: 23, planetY: 67 },
    { house: 4, signX: 61, signY: 112, planetX: 61, planetY: 132 },
    { house: 5, signX: 22, signY: 170, planetX: 23, planetY: 185 },
    { house: 6, signX: 61, signY: 202, planetX: 61, planetY: 217 },
    { house: 7, signX: 120, signY: 169, planetX: 120, planetY: 189 },
    { house: 8, signX: 179, signY: 202, planetX: 179, planetY: 217 },
    { house: 9, signX: 218, signY: 170, planetX: 217, planetY: 185 },
    { house: 10, signX: 179, signY: 112, planetX: 179, planetY: 132 },
    { house: 11, signX: 218, signY: 52, planetX: 217, planetY: 67 },
    { house: 12, signX: 179, signY: 16, planetX: 179, planetY: 29 }
  ];

  for (const a of anchors) {
    const signNum = ((ascRashiIndex + a.house - 1) % 12) + 1;
    const isOuterTriangle = a.house !== 1 && a.house !== 4 && a.house !== 7 && a.house !== 10;
    doc.setFont(fonts.sans, 'normal');
    doc.setFontSize(isOuterTriangle ? 7.6 : 8.2);
    setText(doc, COLORS.chartStroke);
    doc.text(String(signNum), px(a.signX), py(a.signY), { align: 'center' });

    const tokens = planetsByHouse[a.house];
    if (tokens.length > 0) {
      const isSideTriangle = a.house === 3 || a.house === 5 || a.house === 9 || a.house === 11;
      const isTopBottomTriangle = a.house === 2 || a.house === 6 || a.house === 8 || a.house === 12;
      const maxPerLine = isSideTriangle ? 2 : isTopBottomTriangle ? 3 : 4;
      const lines: string[] = [];
      for (let i = 0; i < tokens.length; i += maxPerLine) {
        lines.push(tokens.slice(i, i + maxPerLine).join(' '));
      }
      doc.setFont(fonts.sans, 'bold');
      doc.setFontSize(isOuterTriangle ? 7.3 : 8.4);
      setText(doc, COLORS.textDark);
      const lineStep = isOuterTriangle ? 10 : 12;
      lines.forEach((lineText, idx) => {
        doc.text(lineText, px(a.planetX), py(a.planetY + idx * lineStep), { align: 'center' });
      });
    }
  }
}

function drawContentPageChrome(
  doc: jsPDF,
  fonts: { serif: string; sans: string },
  pageNumber: number,
  eyebrow: string,
  firstNameUpper: string,
  title: string,
  subtitle: string
) {
  // Full ivory canvas
  setFill(doc, COLORS.ivoryBg);
  doc.rect(0, 0, PAGE_W, PAGE_H, 'F');

  // Top warm sand header band
  setFill(doc, COLORS.headerBg);
  doc.rect(0, 0, PAGE_W, 114, 'F');
  setDraw(doc, COLORS.headerBorder);
  doc.setLineWidth(0.75);
  doc.line(0, 114, PAGE_W, 114);

  // Eyebrow bar
  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(8);
  setText(doc, COLORS.eyebrowCrimson);
  doc.text(`VARSH PHAL / ${eyebrow}`, ML, 25);
  setText(doc, [109, 79, 60]);
  doc.text(`ACHARYA GANESH / ${firstNameUpper} 2027`, PAGE_W - ML, 25, { align: 'right' });

  setDraw(doc, COLORS.headerRule);
  doc.setLineWidth(0.6);
  doc.line(ML, 33, PAGE_W - ML, 33);

  // Orange accent bar
  setFill(doc, COLORS.amberBar);
  doc.rect(ML, 45, 24, 2.5, 'F');

  // Title & subtitle
  doc.setFont(fonts.serif, 'normal');
  doc.setFontSize(24);
  setText(doc, COLORS.textDark);
  doc.text(title, ML, 74);

  doc.setFont(fonts.sans, 'normal');
  doc.setFontSize(9.5);
  setText(doc, COLORS.textMuted);
  doc.text(subtitle, ML, 94);

  // Footer
  setDraw(doc, [230, 215, 196]);
  doc.setLineWidth(0.65);
  doc.line(ML, 804, PAGE_W - ML, 804);

  doc.setFont(fonts.sans, 'normal');
  doc.setFontSize(8);
  setText(doc, [92, 70, 56]);
  doc.text('PRIVATE / PERSONALISED ASTROLOGY REPORT', ML, 821);
  doc.text(`${String(pageNumber).padStart(2, '0')} / 35`, PAGE_W - ML, 821, { align: 'right' });
}

function drawOfferStrip(
  doc: jsPDF,
  fonts: { serif: string; sans: string },
  y: number,
  text: string,
  buttonLabel: string,
  whatsappUrl: string
) {
  const h = 44;
  setFill(doc, COLORS.offerBg);
  setDraw(doc, COLORS.offerBorder);
  doc.setLineWidth(0.75);
  doc.roundedRect(ML, y, CW, h, 6, 6, 'FD');

  // Left accent bar
  setFill(doc, COLORS.amberBar);
  doc.rect(ML + 12, y + 9, 2.5, h - 18, 'F');

  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(7.5);
  setText(doc, COLORS.eyebrowCrimson);
  doc.text('15% OFF FOR REPORT HOLDERS', ML + 22, y + 18);

  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(9.5);
  setText(doc, COLORS.textDark);
  doc.text(text, ML + 22, y + 32);

  // Right Crimson CTA Button
  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(8.5);
  const btnW = Math.max(126, doc.getTextWidth(buttonLabel) + 42);
  const btnX = PAGE_W - ML - 12 - btnW;
  const btnY = y + 9;
  const btnH = 26;
  setFill(doc, COLORS.crimson);
  doc.roundedRect(btnX, btnY, btnW, btnH, 5, 5, 'F');

  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(8.5);
  setText(doc, COLORS.white);
  doc.text(buttonLabel, btnX + 12, btnY + 16);

  // White circle arrow
  setFill(doc, COLORS.white);
  doc.circle(btnX + btnW - 13, btnY + btnH / 2, 6, 'F');
  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(8);
  setText(doc, COLORS.crimson);
  doc.text('→', btnX + btnW - 13, btnY + btnH / 2 + 2.6, { align: 'center' });

  doc.link(btnX, btnY, btnW, btnH, { url: whatsappUrl });
}

export async function generateVarshphalPdfBlob(report: VarshphalReportData): Promise<Blob> {
  await ensurePdfAssetsLoaded();

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
    compress: true
  });
  const fonts = registerFonts(doc);

  const whatsappText = encodeURIComponent(
    `Namaste Acharya Ganesh team, I would like to claim my 15% OFF consultation offer for my Varshphal 2027 Report (Name: ${report.fullName}, Ref: ${report.referenceCode}).`
  );
  const whatsappUrl = `https://wa.me/917300004326?text=${whatsappText}`;
  const bookingUrl = 'https://acharyaganesh.com/consultations';

  // =========================================================================
  // PAGE 1: DARK ESPRESSO BURGUNDY COVER (01 / 35)
  // =========================================================================
  setFill(doc, COLORS.coverBg);
  doc.rect(0, 0, PAGE_W, PAGE_H, 'F');

  setFill(doc, [217, 130, 30]);
  doc.rect(0, 0, PAGE_W, 4.5, 'F');

  // Logo badge top left
  setFill(doc, COLORS.coverBtn);
  setDraw(doc, [114, 65, 53]);
  doc.setLineWidth(0.8);
  doc.roundedRect(42, 26, 56, 56, 7, 7, 'FD');
  if (cachedLogoPngDataUrl) {
    doc.addImage(cachedLogoPngDataUrl, 'PNG', 47, 31, 46, 46);
  }

  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(8.5);
  setText(doc, COLORS.amberLight);
  doc.text('PERSONAL REPORT / 2027', PAGE_W - 42, 57, { align: 'right' });

  setDraw(doc, COLORS.coverRule);
  doc.setLineWidth(0.75);
  doc.line(42, 98, PAGE_W - 42, 98);

  // Left hero title block
  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(8.5);
  setText(doc, COLORS.amberMuted);
  doc.text('VEDIC ASTROLOGY / YOUR ANNUAL READING', 42, 140);

  doc.setFont(fonts.serif, 'normal');
  doc.setFontSize(42);
  setText(doc, COLORS.white);
  doc.text('Varshphal', 42, 184);

  doc.setFontSize(23);
  setText(doc, [245, 239, 229]);
  doc.text('Your Year Ahead', 42, 214);

  setDraw(doc, [141, 80, 56]);
  doc.setLineWidth(0.8);
  doc.line(42, 244, 305, 244);

  doc.setFont(fonts.sans, 'normal');
  doc.setFontSize(10.5);
  setText(doc, [232, 218, 203]);
  doc.text('Birth charts, monthly readings & planetary transits', 42, 268);

  // Right Chakra container
  setFill(doc, COLORS.coverCard);
  setDraw(doc, COLORS.coverBorder);
  doc.setLineWidth(0.8);
  doc.roundedRect(352, 120, 201, 201, 8, 8, 'FD');
  drawChakra(doc, 452.5, 220.5, 86);

  // PREPARED FOR box
  setFill(doc, COLORS.coverCard);
  setDraw(doc, COLORS.coverBorder);
  doc.roundedRect(42, 372, 511, 108, 8, 8, 'FD');

  setFill(doc, COLORS.amberBar);
  doc.rect(58, 389, 2.5, 42, 'F');

  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(8);
  setText(doc, COLORS.amberMuted);
  doc.text('PREPARED FOR', 68, 399);

  doc.setFont(fonts.serif, 'normal');
  doc.setFontSize(24);
  setText(doc, COLORS.white);
  doc.text(report.fullName, 68, 426);

  doc.setFont(fonts.sans, 'normal');
  doc.setFontSize(9.5);
  setText(doc, [226, 211, 194]);
  doc.text(
    `${report.birthDateDisplay} / ${report.birthTimeDisplay} / ${report.birthPlaceDisplay}`,
    58,
    451
  );

  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(9.5);
  setText(doc, COLORS.white);
  doc.text('1 January to 31 December 2027', 58, 469);

  // 3-Column Quick Summary
  const infoCols = [
    { label: 'JANMA LAGNA', val: `${report.lagna.d1RashiVedic} · ${report.lagna.d1Rashi}` },
    { label: 'JANMA RASHI', val: `${report.moon.d1RashiVedic} · ${report.moon.d1Rashi}` },
    { label: 'BIRTH NAKSHATRA', val: `${report.nakshatraName} · Pada ${report.nakshatraPada}` }
  ];
  infoCols.forEach((col, i) => {
    const cx = 42 + i * 172;
    if (i > 0) {
      setDraw(doc, COLORS.coverRule);
      doc.setLineWidth(0.6);
      doc.line(cx - 12, 502, cx - 12, 540);
    }
    doc.setFont(fonts.sans, 'bold');
    doc.setFontSize(8);
    setText(doc, COLORS.amberMuted);
    doc.text(col.label, cx, 514);

    doc.setFont(fonts.sans, 'bold');
    doc.setFontSize(10);
    setText(doc, COLORS.white);
    doc.text(col.val, cx, 532);
  });

  setDraw(doc, COLORS.coverRule);
  doc.line(42, 554, PAGE_W - 42, 554);

  // JUMP TO row
  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(8);
  setText(doc, COLORS.amberMuted);
  doc.text('JUMP TO', 42, 578);

  const jumpBtns = [
    { label: 'Birth Charts', page: 2 },
    { label: 'Year Planner', page: 4 },
    { label: 'Monthly Date List', page: 5 },
    { label: 'Consultation Offer', page: 35 }
  ];
  jumpBtns.forEach((b, i) => {
    const bx = 42 + i * 130.5;
    const by = 590;
    const bw = 119.5;
    const bh = 36;
    setFill(doc, COLORS.coverBtn);
    setDraw(doc, COLORS.coverBorder);
    doc.roundedRect(bx, by, bw, bh, 6, 6, 'FD');

    doc.setFont(fonts.sans, 'normal');
    doc.setFontSize(9.5);
    setText(doc, [251, 245, 234]);
    doc.text(b.label, bx + 12, by + 21);

    doc.link(bx, by, bw, bh, { pageNumber: b.page });
  });

  setDraw(doc, COLORS.coverRule);
  doc.line(42, 778, PAGE_W - 42, 778);
  doc.setFont(fonts.sans, 'normal');
  doc.setFontSize(8.5);
  setText(doc, [203, 183, 163]);
  doc.text('A traditional reading for reflection and planning.', 42, 799);
  setText(doc, COLORS.amberMuted);
  doc.text('01 / 35', PAGE_W - 42, 799, { align: 'right' });

  // =========================================================================
  // PAGE 2: YOUR BIRTH CHARTS (02 / 35)
  // =========================================================================
  doc.addPage();
  drawContentPageChrome(
    doc,
    fonts,
    2,
    'BIRTH PROFILE',
    report.firstNameUpper,
    'Your Birth Charts',
    `${report.birthDateDisplay} / ${report.birthTimeDisplay} / ${report.birthPlaceDisplay}`
  );

  // Dark Espresso Strip
  setFill(doc, COLORS.coverBg);
  doc.roundedRect(ML, 126, CW, 58, 7, 7, 'F');
  setFill(doc, COLORS.amberBar);
  doc.rect(ML + 12, 136, 2.5, 38, 'F');

  const p2Cols = [
    { top: 'PREPARED FOR', main: report.fullName, sub: report.birthDateDisplay },
    { top: 'BIRTH TIME & PLACE', main: report.birthTimeDisplay, sub: report.birthPlaceDisplay },
    {
      top: 'BIRTH NAKSHATRA',
      main: `${report.nakshatraName} · Pada ${report.nakshatraPada}`,
      sub: `${report.moon.d1RashiVedic} (${report.moon.d1Rashi}) Moon`
    }
  ];
  p2Cols.forEach((col, i) => {
    const cx = ML + 22 + i * 173;
    if (i > 0) {
      setDraw(doc, COLORS.coverRule);
      doc.setLineWidth(0.6);
      doc.line(cx - 12, 136, cx - 12, 174);
    }
    doc.setFont(fonts.sans, 'bold');
    doc.setFontSize(7);
    setText(doc, COLORS.amberMuted);
    doc.text(col.top, cx, 144);

    doc.setFont(fonts.sans, 'bold');
    doc.setFontSize(10.5);
    setText(doc, COLORS.white);
    doc.text(col.main, cx, 159);

    doc.setFont(fonts.sans, 'normal');
    doc.setFontSize(8.2);
    setText(doc, [216, 197, 178]);
    doc.text(col.sub, cx, 172);
  });

  // Side-by-side Chart Cards
  const chartCardW = (CW - 14) / 2;
  const chartCardH = 224;
  const chartY = 196;

  const chartsSpec = [
    {
      x: ML,
      eyebrow: `D1 / ${report.lagna.d1RashiVedic.toUpperCase()} (${report.lagna.d1Rashi.toUpperCase()})`,
      title: 'Lagna Chart',
      ascIdx: report.lagna.d1RashiIndex,
      type: 'D1' as const
    },
    {
      x: ML + chartCardW + 14,
      eyebrow: `D9 / ${report.lagna.d9RashiVedic.toUpperCase()} (${report.lagna.d9Rashi.toUpperCase()})`,
      title: 'Navamsha Chart',
      ascIdx: report.lagna.d9RashiIndex,
      type: 'D9' as const
    }
  ];
  for (const ch of chartsSpec) {
    setFill(doc, COLORS.white);
    setDraw(doc, COLORS.cardBorder);
    doc.setLineWidth(0.75);
    doc.roundedRect(ch.x, chartY, chartCardW, chartCardH, 7, 7, 'FD');

    doc.setFont(fonts.sans, 'bold');
    doc.setFontSize(7.5);
    setText(doc, [139, 43, 30]);
    doc.text(ch.eyebrow, ch.x + 12, chartY + 17);

    doc.setFont(fonts.serif, 'normal');
    doc.setFontSize(14);
    setText(doc, COLORS.textDark);
    doc.text(ch.title, ch.x + 12, chartY + 33);

    const svgSize = 172;
    drawNorthIndianChartPdf(
      doc,
      fonts,
      ch.x + (chartCardW - svgSize) / 2,
      chartY + 42,
      svgSize,
      ch.ascIdx,
      report.placements,
      ch.type
    );
  }

  doc.setFont(fonts.sans, 'normal');
  doc.setFontSize(8.2);
  setText(doc, COLORS.textMuted);
  doc.text(
    'Highlighted diamond = first house. As = Ascendant. Numbers = zodiac signs.',
    ML,
    436
  );

  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(8);
  setText(doc, COLORS.eyebrowCrimson);
  doc.text('PLACEMENTS AT BIRTH', ML, 456);

  // 10-Row Placements Table
  const p2Headers = ['Point', 'D1 Rashi', 'D1 Degree*', 'D1 House', 'D9 Rashi'];
  const p2ColX = [ML + 10, ML + 110, ML + 215, ML + 325, ML + 425];
  let ty = 463;
  setFill(doc, COLORS.crimson);
  doc.rect(ML, ty, CW, 21, 'F');
  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(8.5);
  setText(doc, COLORS.white);
  p2Headers.forEach((h, i) => doc.text(h, p2ColX[i], ty + 14));
  ty += 21;

  report.placements.forEach((row, idx) => {
    setFill(doc, idx % 2 === 1 ? COLORS.cardWarm : COLORS.ivoryBg);
    doc.rect(ML, ty, CW, 19.5, 'F');
    doc.setFontSize(8.5);
    setText(doc, COLORS.textDark);
    doc.setFont(fonts.sans, 'bold');
    doc.text(row.point, p2ColX[0], ty + 13);
    doc.setFont(fonts.sans, 'normal');
    doc.text(row.d1Rashi, p2ColX[1], ty + 13);
    doc.text(row.d1DegreeFormatted, p2ColX[2], ty + 13);
    doc.text(String(row.d1House), p2ColX[3], ty + 13);
    doc.text(row.d9Rashi, p2ColX[4], ty + 13);
    ty += 19.5;
  });

  // Footer notes below table
  doc.setFont(fonts.sans, 'normal');
  doc.setFontSize(8.2);
  setText(doc, [70, 49, 38]);
  doc.text(
    `Janma Rashi: ${report.moon.d1RashiVedic} (${report.moon.d1Rashi}) / Birth Nakshatra: ${report.nakshatraName}, Pada ${report.nakshatraPada}`,
    ML,
    ty + 15
  );

  doc.setFont(fonts.sans, 'bold');
  setText(doc, COLORS.textDark);
  const d9Lines = doc.splitTextToSize(report.d9BoundaryNote, CW);
  doc.text(d9Lines, ML, ty + 28);

  doc.setFont(fonts.sans, 'normal');
  doc.setFontSize(7.5);
  setText(doc, [110, 86, 71]);
  doc.text(
    '*Planetary degrees rounded from sidereal Lahiri ephemeris interpolation.',
    ML,
    ty + 28 + d9Lines.length * 10.5 + 3
  );

  // =========================================================================
  // PAGE 3: YOUR YEAR AT A GLANCE (03 / 35)
  // =========================================================================
  doc.addPage();
  drawContentPageChrome(
    doc,
    fonts,
    3,
    'ANNUAL READING',
    report.firstNameUpper,
    'Your Year at a Glance',
    `January to December 2027 / ${report.lagna.d1Rashi} Lagna and ${report.moon.d1Rashi} Moon`
  );

  // Crimson Theme Box
  setFill(doc, COLORS.crimson);
  doc.roundedRect(ML, 128, CW, 68, 7, 7, 'F');
  doc.setFont(fonts.serif, 'normal');
  doc.setFontSize(13.5);
  setText(doc, COLORS.white);
  doc.text('The main themes for 2027', ML + 16, 148);

  doc.setFont(fonts.sans, 'normal');
  doc.setFontSize(9);
  setText(doc, [251, 242, 233]);
  const themeLines = doc.splitTextToSize(report.yearGlanceThemes, CW - 32);
  doc.text(themeLines, ML + 16, 165);

  let y3 = 208;
  for (const card of report.yearGlanceCards) {
    setFill(doc, COLORS.cardCream);
    setDraw(doc, COLORS.cardBorder);
    doc.setLineWidth(0.7);
    doc.roundedRect(ML, y3, CW, 76, 7, 7, 'FD');

    doc.setFont(fonts.serif, 'normal');
    doc.setFontSize(12);
    setText(doc, COLORS.textDark);
    doc.text(card.title, ML + 14, y3 + 22);

    doc.setFont(fonts.sans, 'normal');
    doc.setFontSize(9);
    setText(doc, COLORS.textBody);
    const lines = doc.splitTextToSize(card.text, CW - 28);
    doc.text(lines, ML + 14, y3 + 39);
    y3 += 85;
  }

  drawOfferStrip(
    doc,
    fonts,
    732,
    'Ask Hanish Bagga about the turning points in your chart.',
    'Book a Chart Review',
    whatsappUrl
  );

  // =========================================================================
  // PAGE 4: 2027 TIMING MAP (04 / 35)
  // =========================================================================
  doc.addPage();
  drawContentPageChrome(
    doc,
    fonts,
    4,
    'YEAR PLANNER',
    report.firstNameUpper,
    '2027 Timing Map',
    'Each cell summarises the reading on that month’s page.'
  );

  const areaColW = 114;
  const monthColW = (CW - areaColW) / 12;
  let y4 = 128;

  setFill(doc, COLORS.crimson);
  doc.rect(ML, y4, CW, 24, 'F');
  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(8);
  setText(doc, COLORS.white);
  doc.text('LIFE AREA', ML + 10, y4 + 15);
  report.monthlyReadings.forEach((m, i) => {
    doc.text(m.shortName, ML + areaColW + i * monthColW + monthColW / 2, y4 + 15, {
      align: 'center'
    });
  });
  y4 += 24;

  const domainRows = [
    'Health',
    'Relationships',
    'Career',
    'Education',
    'Travel',
    'Vehicle Purchase'
  ] as const;

  domainRows.forEach((domain, rIdx) => {
    const rowH = 33;
    setFill(doc, rIdx % 2 === 1 ? COLORS.cardWarm : COLORS.ivoryBg);
    doc.rect(ML, y4, areaColW, rowH, 'F');

    doc.setFont(fonts.sans, 'bold');
    doc.setFontSize(8.5);
    setText(doc, COLORS.textDark);
    doc.text(domain, ML + 10, y4 + 20);

    report.monthlyReadings.forEach((m, cIdx) => {
      const found = m.readings.find((rd) => rd.domain === domain);
      const code = found?.code ?? 'P';
      const rc = RATING_COLORS[code];
      const cx = ML + areaColW + cIdx * monthColW + 1.5;
      const cy = y4 + 1.5;
      const cw = monthColW - 3;
      const ch = rowH - 3;

      setFill(doc, rc.bg);
      doc.rect(cx, cy, cw, ch, 'F');

      doc.setFont(fonts.sans, 'bold');
      doc.setFontSize(8.5);
      setText(doc, rc.fg);
      doc.text(code, cx + cw / 2, y4 + 20, { align: 'center' });

      doc.link(cx, cy, cw, ch, { pageNumber: 6 + (m.monthIndex - 1) * 2 });
    });

    y4 += rowH;
  });

  doc.setFont(fonts.sans, 'normal');
  doc.setFontSize(8.5);
  setText(doc, [92, 70, 56]);
  doc.text('S Supportive / P Steady pace / M Mixed / R Review first', ML, y4 + 20);

  let y4Cards = y4 + 38;
  for (const sCard of report.timingMapSummaries) {
    setFill(doc, COLORS.cardCream);
    setDraw(doc, COLORS.cardBorder);
    doc.setLineWidth(0.7);
    doc.roundedRect(ML, y4Cards, CW, 88, 7, 7, 'FD');

    doc.setFont(fonts.serif, 'normal');
    doc.setFontSize(13);
    setText(doc, COLORS.textDark);
    doc.text(sCard.title, ML + 16, y4Cards + 24);

    doc.setFont(fonts.sans, 'normal');
    doc.setFontSize(9);
    setText(doc, COLORS.textBody);
    const lines = doc.splitTextToSize(sCard.text, CW - 32);
    doc.text(lines, ML + 16, y4Cards + 42);
    y4Cards += 98;
  }

  drawOfferStrip(
    doc,
    fonts,
    732,
    'Have an important decision coming up? Bring it to your session.',
    'Discuss My Timing',
    whatsappUrl
  );

  // =========================================================================
  // PAGE 5: 2027 AT A GLANCE (05 / 35)
  // =========================================================================
  doc.addPage();
  drawContentPageChrome(
    doc,
    fonts,
    5,
    'DATE SHORTLIST',
    report.firstNameUpper,
    '2027 at a Glance',
    `Personal planning dates for ${report.fullName} / 09:00–18:00 IST`
  );

  doc.setFont(fonts.sans, 'normal');
  doc.setFontSize(9.5);
  setText(doc, COLORS.textBody);
  const p5Intro = doc.splitTextToSize(
    `Dates are based on your ${report.moon.d1Rashi} Moon and ${report.nakshatraName} birth nakshatra. Select any month below for the reading and planetary transits.`,
    CW
  );
  doc.text(p5Intro, ML, 134);

  let y5 = 166;
  setFill(doc, COLORS.crimson);
  doc.rect(ML, y5, CW, 24, 'F');
  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(9);
  setText(doc, COLORS.white);
  doc.text('Month', ML + 12, y5 + 15);
  doc.text('Favourable dates', ML + 126, y5 + 15);
  doc.text('Caution dates', ML + 356, y5 + 15);
  y5 += 24;

  report.monthlyReadings.forEach((m, idx) => {
    const rowH = 34;
    setFill(doc, idx % 2 === 1 ? COLORS.cardWarm : COLORS.ivoryBg);
    doc.rect(ML, y5, CW, rowH, 'F');

    doc.setFont(fonts.sans, 'bold');
    doc.setFontSize(9);
    setText(doc, COLORS.textDark);
    doc.text(m.monthName, ML + 12, y5 + 20);
    doc.link(ML, y5, 118, rowH, { pageNumber: 6 + idx * 2 });

    doc.setFont(fonts.sans, 'normal');
    doc.text(m.favourableDatesFormatted, ML + 126, y5 + 20);
    const cautionCombined = formatCombinedCautionDates(
      m.cautionAshtamaFormatted,
      m.cautionDualFormatted
    );
    doc.text(cautionCombined, ML + 356, y5 + 20);
    y5 += rowH;
  });

  doc.setFont(fonts.sans, 'normal');
  doc.setFontSize(8.5);
  setText(doc, [92, 70, 56]);
  const p5Note = doc.splitTextToSize(
    'Listed dates satisfy the relevant rule throughout 09:00–18:00 IST. Dates that do not qualify are omitted.',
    CW
  );
  doc.text(p5Note, ML, y5 + 22);

  drawOfferStrip(
    doc,
    fonts,
    732,
    'Want Hanish Bagga to review a specific date?',
    'Discuss My Date',
    whatsappUrl
  );

  // =========================================================================
  // PAGES 6–29: 12 MONTHLY PAIRS (EVEN = READING, ODD = DATES)
  // =========================================================================
  report.monthlyReadings.forEach((m, idx) => {
    const evenPageNum = 6 + idx * 2;
    const oddPageNum = evenPageNum + 1;

    // EVEN PAGE: MONTHLY READING
    doc.addPage();
    drawContentPageChrome(
      doc,
      fonts,
      evenPageNum,
      'MONTHLY READING',
      report.firstNameUpper,
      `${m.monthName} 2027`,
      m.subtitle
    );

    // Crimson summary banner
    setFill(doc, COLORS.crimson);
    doc.roundedRect(ML, 128, CW, 56, 7, 7, 'F');
    doc.setFont(fonts.sans, 'normal');
    doc.setFontSize(9.5);
    setText(doc, COLORS.white);
    const sumLines = doc.splitTextToSize(m.highlightSummary, CW - 30);
    doc.text(sumLines, ML + 15, 148);

    // 6 Domain cards with Status Pills
    let ym = 196;
    for (const item of m.readings) {
      const cardH = 66;
      setFill(doc, COLORS.cardCream);
      setDraw(doc, COLORS.cardBorder);
      doc.setLineWidth(0.7);
      doc.roundedRect(ML, ym, CW, cardH, 7, 7, 'FD');

      doc.setFont(fonts.serif, 'normal');
      doc.setFontSize(12);
      setText(doc, COLORS.textDark);
      doc.text(item.domain, ML + 14, ym + 21);

      // Right-aligned status pill
      const rc = RATING_COLORS[LABEL_TO_CODE[item.label] || 'P'];
      const pillW = Math.max(52, item.label.length * 5.2 + 18);
      const pillX = PAGE_W - ML - 12 - pillW;
      const pillY = ym + 9;
      setFill(doc, rc.bg);
      doc.roundedRect(pillX, pillY, pillW, 17, 8.5, 8.5, 'F');
      doc.setFont(fonts.sans, 'bold');
      doc.setFontSize(7.8);
      setText(doc, rc.fg);
      doc.text(item.label, pillX + pillW / 2, pillY + 11.3, { align: 'center' });

      // Reading description
      doc.setFont(fonts.sans, 'normal');
      doc.setFontSize(9);
      setText(doc, COLORS.textBody);
      const descLines = doc.splitTextToSize(item.text, CW - 28);
      doc.text(descLines, ML + 14, ym + 37);

      ym += 74;
    }

    // Dark Espresso Guidance CTA Card
    const darkY = 648;
    const darkH = 68;
    setFill(doc, COLORS.coverBg);
    doc.roundedRect(ML, darkY, CW, darkH, 7, 7, 'F');
    setFill(doc, COLORS.amberBar);
    doc.rect(ML + 14, darkY + 12, 2.5, darkH - 24, 'F');

    doc.setFont(fonts.sans, 'bold');
    doc.setFontSize(7.5);
    setText(doc, COLORS.amberMuted);
    doc.text('PERSONAL GUIDANCE / 15% OFF', ML + 24, darkY + 21);

    doc.setFont(fonts.sans, 'bold');
    doc.setFontSize(9.5);
    setText(doc, COLORS.white);
    doc.text(m.ctaPromptTitle, ML + 24, darkY + 36);

    doc.setFont(fonts.sans, 'normal');
    doc.setFontSize(8.2);
    setText(doc, [216, 197, 178]);
    doc.text(m.ctaPromptSub, ML + 24, darkY + 51);

    // Orange CTA Button inside dark card
    const discussLabel = `Discuss ${m.monthName}`;
    doc.setFont(fonts.sans, 'bold');
    doc.setFontSize(9);
    const dBtnW = Math.max(126, doc.getTextWidth(discussLabel) + 42);
    const dBtnX = PAGE_W - ML - 14 - dBtnW;
    const dBtnY = darkY + 18;
    const dBtnH = 32;
    setFill(doc, COLORS.amberBtn);
    doc.roundedRect(dBtnX, dBtnY, dBtnW, dBtnH, 6, 6, 'F');
    doc.setFont(fonts.sans, 'bold');
    doc.setFontSize(9);
    setText(doc, COLORS.textDark);
    doc.text(discussLabel, dBtnX + 12, dBtnY + 19);

    setFill(doc, COLORS.textDark);
    doc.circle(dBtnX + dBtnW - 15, dBtnY + dBtnH / 2, 7, 'F');
    doc.setFont(fonts.sans, 'bold');
    doc.setFontSize(8.5);
    setText(doc, COLORS.amberBtn);
    doc.text('→', dBtnX + dBtnW - 15, dBtnY + dBtnH / 2 + 2.8, { align: 'center' });
    doc.link(dBtnX, dBtnY, dBtnW, dBtnH, { url: whatsappUrl });

    // Bottom jump button to facing Dates & Transits page
    const jmpY = 728;
    const jmpW = 248;
    const jmpH = 42;
    setFill(doc, COLORS.cardWarm);
    setDraw(doc, [223, 199, 165]);
    doc.setLineWidth(0.75);
    doc.roundedRect(ML, jmpY, jmpW, jmpH, 7, 7, 'FD');
    setFill(doc, COLORS.amberBar);
    doc.rect(ML + 2, jmpY + jmpH - 3, jmpW - 4, 3, 'F');

    doc.setFont(fonts.sans, 'bold');
    doc.setFontSize(9.5);
    setText(doc, COLORS.textDark);
    doc.text(`See ${m.monthName} dates & transits`, ML + 14, jmpY + 24);

    setFill(doc, COLORS.coverBg);
    doc.circle(ML + jmpW - 18, jmpY + jmpH / 2, 8.5, 'F');
    doc.setFont(fonts.sans, 'bold');
    doc.setFontSize(9);
    setText(doc, COLORS.white);
    doc.text('→', ML + jmpW - 18, jmpY + jmpH / 2 + 3, { align: 'center' });
    doc.link(ML, jmpY, jmpW, jmpH, { pageNumber: oddPageNum });

    // ODD PAGE: MONTHLY DATES & SIDEREAL PLANETARY TRANSITS
    doc.addPage();
    drawContentPageChrome(
      doc,
      fonts,
      oddPageNum,
      'DATES & TRANSITS',
      report.firstNameUpper,
      `${m.monthName} Dates`,
      'Personal planning dates / Applies from 09:00 to 18:00 IST'
    );

    const boxW = (CW - 14) / 2;
    const boxH = 114;
    const boxY = 128;

    // Favourable dates card
    setFill(doc, COLORS.cardWarm);
    setDraw(doc, [229, 211, 184]);
    doc.setLineWidth(0.75);
    doc.roundedRect(ML, boxY, boxW, boxH, 7, 7, 'FD');
    doc.setFont(fonts.sans, 'bold');
    doc.setFontSize(8);
    setText(doc, COLORS.eyebrowCrimson);
    doc.text('FAVOURABLE DATES', ML + 16, boxY + 22);

    doc.setFont(fonts.sans, 'bold');
    doc.setFontSize(13.5);
    setText(doc, COLORS.textDark);
    doc.text(m.favourableDatesFormatted, ML + 16, boxY + 46);

    doc.setFont(fonts.sans, 'normal');
    doc.setFontSize(8.2);
    setText(doc, [92, 70, 56]);
    const favDesc = doc.splitTextToSize(
      'Both Tarabala and Chandrabala support the listed dates during the stated hours.',
      boxW - 32
    );
    doc.text(favDesc, ML + 16, boxY + 84);

    // Caution dates card
    const cBoxX = ML + boxW + 14;
    setFill(doc, COLORS.cautionBg);
    setDraw(doc, COLORS.cautionBorder);
    doc.roundedRect(cBoxX, boxY, boxW, boxH, 7, 7, 'FD');
    doc.setFont(fonts.sans, 'bold');
    doc.setFontSize(8);
    setText(doc, COLORS.eyebrowCrimson);
    doc.text('CAUTION DATES', cBoxX + 16, boxY + 22);

    doc.setFont(fonts.sans, 'bold');
    doc.setFontSize(13.5);
    setText(doc, COLORS.textDark);
    doc.text(m.cautionAshtamaFormatted, cBoxX + 16, boxY + 42);

    doc.setFont(fonts.sans, 'normal');
    doc.setFontSize(8);
    setText(doc, COLORS.textMuted);
    doc.text('Ashtama Chandra', cBoxX + 16, boxY + 55);

    if (m.cautionDualFormatted) {
      doc.setFont(fonts.sans, 'bold');
      doc.setFontSize(12);
      setText(doc, COLORS.textDark);
      doc.text(m.cautionDualFormatted, cBoxX + 16, boxY + 72);
      doc.setFont(fonts.sans, 'normal');
      doc.setFontSize(7.8);
      setText(doc, COLORS.textMuted);
      doc.text('Caution on both lunar checks', cBoxX + 16, boxY + 83);
    }

    doc.setFont(fonts.sans, 'normal');
    doc.setFontSize(8.2);
    setText(doc, [92, 70, 56]);
    const cauDesc = doc.splitTextToSize(
      'Allow extra time to review major discretionary commitments.',
      boxW - 32
    );
    doc.text(cauDesc, cBoxX + 16, m.cautionDualFormatted ? boxY + 97 : boxY + 84);

    // Sidereal planetary transits table
    doc.setFont(fonts.serif, 'normal');
    doc.setFontSize(14);
    setText(doc, COLORS.textDark);
    doc.text('Sidereal planetary transits', ML, 266);

    const tColX = [ML + 10, ML + 78, ML + 158, ML + 210, ML + 318, ML + 428];
    const tHeaders = ['Planet', 'Rashi', 'House', 'Entered', 'Exits', 'Next Rashi'];
    let yt = 278;
    setFill(doc, COLORS.crimson);
    doc.rect(ML, yt, CW, 23, 'F');
    doc.setFont(fonts.sans, 'bold');
    doc.setFontSize(8.5);
    setText(doc, COLORS.white);
    tHeaders.forEach((h, i) => doc.text(h, tColX[i], yt + 15));
    yt += 23;

    const tRowH = m.transits.length >= 12 ? 22 : 24.5;
    m.transits.forEach((tr, tIdx) => {
      setFill(doc, tIdx % 2 === 1 ? COLORS.cardWarm : COLORS.ivoryBg);
      doc.rect(ML, yt, CW, tRowH, 'F');
      doc.setFontSize(8.5);
      setText(doc, COLORS.textDark);
      doc.setFont(fonts.sans, 'bold');
      doc.text(tr.planet, tColX[0], yt + tRowH * 0.65);
      doc.setFont(fonts.sans, 'normal');
      doc.text(tr.rashi, tColX[1], yt + tRowH * 0.65);
      doc.text(tr.houseFormatted, tColX[2], yt + tRowH * 0.65);
      doc.text(tr.entered, tColX[3], yt + tRowH * 0.65);
      doc.text(tr.exits, tColX[4], yt + tRowH * 0.65);
      doc.text(tr.nextRashi, tColX[5], yt + tRowH * 0.65);
      yt += tRowH;
    });

    doc.setFont(fonts.sans, 'normal');
    doc.setFontSize(8.5);
    setText(doc, [92, 70, 56]);
    doc.text(
      `Rahu: Capricorn (${formatOrdinal(report.rahuTransitHouse)}) and Ketu: Cancer (${formatOrdinal(report.ketuTransitHouse)}) all year.`,
      ML,
      yt + 20
    );
    doc.text('For a specific muhurta, check the event, place and time.', ML, yt + 34);

    // WHAT THIS MEANS FOR YOU box
    const wmY = Math.max(yt + 56, 650);
    const wmH = 60;
    setFill(doc, COLORS.offerBg);
    setDraw(doc, [229, 211, 184]);
    doc.roundedRect(ML, wmY, CW, wmH, 7, 7, 'FD');

    doc.setFont(fonts.sans, 'bold');
    doc.setFontSize(8);
    setText(doc, COLORS.eyebrowCrimson);
    doc.text('WHAT THIS MEANS FOR YOU', ML + 16, wmY + 20);

    doc.setFont(fonts.sans, 'normal');
    doc.setFontSize(9.5);
    setText(doc, COLORS.textDark);
    const wmLines = doc.splitTextToSize(m.whatThisMeansForYou, CW - 32);
    doc.text(wmLines, ML + 16, wmY + 37);
  });

  // =========================================================================
  // PAGE 30: THE MAJOR SHIFTS (30 / 35)
  // =========================================================================
  doc.addPage();
  drawContentPageChrome(
    doc,
    fonts,
    30,
    'ANNUAL TRANSITS',
    report.firstNameUpper,
    'The Major Shifts',
    `Selected slow-planet sign changes and the houses they activate in your ${report.lagna.d1Rashi} chart.`
  );

  const msColX = [ML + 12, ML + 92, ML + 190, ML + 266, ML + 368];
  const msHeaders = ['Planet', 'Rashi entered', 'D1 House', 'Date, IST', 'Focus'];
  let y30 = 128;
  setFill(doc, COLORS.crimson);
  doc.rect(ML, y30, CW, 24, 'F');
  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(8.5);
  setText(doc, COLORS.white);
  msHeaders.forEach((h, i) => doc.text(h, msColX[i], y30 + 15));
  y30 += 24;

  report.majorShifts.forEach((sh, idx) => {
    const rH = 44;
    setFill(doc, idx % 2 === 1 ? COLORS.cardWarm : COLORS.ivoryBg);
    doc.rect(ML, y30, CW, rH, 'F');
    doc.setFontSize(9);
    setText(doc, COLORS.textDark);
    doc.setFont(fonts.sans, 'bold');
    doc.text(sh.planet, msColX[0], y30 + 25);
    doc.setFont(fonts.sans, 'normal');
    doc.text(sh.rashiEntered, msColX[1], y30 + 25);
    doc.text(sh.d1HouseOrdinal, msColX[2], y30 + 25);
    doc.text(sh.dateIst, msColX[3], y30 + 25);
    const focusLines = doc.splitTextToSize(sh.focus, CW - 380);
    doc.text(focusLines, msColX[4], y30 + 20);
    y30 += rH;
  });

  // MEAN RAHU & KETU box
  const rkY = 398;
  setFill(doc, COLORS.ivoryBg);
  setDraw(doc, COLORS.cardBorder);
  doc.setLineWidth(0.75);
  doc.roundedRect(ML, rkY, CW, 92, 7, 7, 'FD');
  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(8);
  setText(doc, COLORS.eyebrowCrimson);
  doc.text('MEAN RAHU & KETU', ML + 16, rkY + 22);
  doc.setFont(fonts.sans, 'normal');
  doc.setFontSize(9.5);
  setText(doc, COLORS.textDark);
  const rkLines = doc.splitTextToSize(
    `Rahu stays in Capricorn (your ${formatOrdinal(report.rahuTransitHouse)} house) and Ketu stays in Cancer (your ${formatOrdinal(report.ketuTransitHouse)}) throughout 2027. This axis entered on 5 December 2026 at 19:28 IST and changes on 23 June 2028 at 22:25 IST, when Rahu moves to Sagittarius and Ketu to Gemini.`,
    CW - 32
  );
  doc.text(rkLines, ML + 16, rkY + 40);

  // HOW TO READ THE MONTHLY TABLES box
  const hrY = 508;
  setFill(doc, COLORS.cardWarm);
  setDraw(doc, [229, 211, 184]);
  doc.roundedRect(ML, hrY, CW, 92, 7, 7, 'FD');
  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(8);
  setText(doc, COLORS.eyebrowCrimson);
  doc.text('HOW TO READ THE MONTHLY TABLES', ML + 16, hrY + 22);
  doc.setFont(fonts.sans, 'normal');
  doc.setFontSize(9.5);
  setText(doc, COLORS.textDark);
  const hrLines = doc.splitTextToSize(
    `Entry and exit refer to the planet’s current stay in a sign. A return to a previous sign appears as a new stay. The D1 house is counted from your ${report.lagna.d1Rashi} Lagna. Sign stays that begin before 2027 or end in 2028 show their year next to the date.`,
    CW - 32
  );
  doc.text(hrLines, ML + 16, hrY + 40);

  drawOfferStrip(
    doc,
    fonts,
    732,
    'Ask how these transits connect to your own questions.',
    'Review My Transits',
    whatsappUrl
  );

  // =========================================================================
  // PAGES 31–34: CHANDRA GOCHAR (3 MONTHS PER PAGE)
  // =========================================================================
  [0, 3, 6, 9].forEach((startIdx, groupIdx) => {
    const pageNum = 31 + groupIdx;
    doc.addPage();
    drawContentPageChrome(
      doc,
      fonts,
      pageNum,
      'MOON TRANSITS',
      report.firstNameUpper,
      'Chandra Gochar',
      'Published sidereal Moon sign entries in Indian Standard Time.'
    );

    const colW = (CW - 24) / 3;
    const slice = CHANDRA_GOCHAR_2027.slice(startIdx, startIdx + 3);
    slice.forEach((cg, cIdx) => {
      const cx = ML + cIdx * (colW + 12);
      let cy = 142;

      doc.setFont(fonts.sans, 'bold');
      doc.setFontSize(8.5);
      setText(doc, COLORS.eyebrowCrimson);
      doc.text(cg.monthName.toUpperCase(), cx, cy);

      doc.setFont(fonts.sans, 'normal');
      doc.setFontSize(8.5);
      setText(doc, [70, 49, 38]);
      doc.text(`Starts in ${cg.startsInRashi}`, cx, cy + 16);

      cy += 28;
      setFill(doc, COLORS.crimson);
      doc.rect(cx, cy, colW, 24, 'F');
      doc.setFont(fonts.sans, 'bold');
      doc.setFontSize(8.5);
      setText(doc, COLORS.white);
      doc.text('Enters (IST)', cx + 8, cy + 15);
      doc.text('Rashi', cx + colW * 0.56, cy + 15);
      cy += 24;

      cg.entries.forEach((entry, eIdx) => {
        const erH = 26;
        setFill(doc, eIdx % 2 === 1 ? COLORS.cardWarm : COLORS.ivoryBg);
        doc.rect(cx, cy, colW, erH, 'F');
        doc.setFontSize(8.5);
        setText(doc, COLORS.textDark);
        doc.setFont(fonts.sans, 'bold');
        doc.text(entry.entered, cx + 8, cy + 16);
        doc.setFont(fonts.sans, 'normal');
        doc.text(entry.rashi, cx + colW * 0.56, cy + 16);
        cy += erH;
      });
    });

    doc.setFont(fonts.sans, 'normal');
    doc.setFontSize(8.8);
    setText(doc, [70, 49, 38]);
    const cgFootLines = doc.splitTextToSize(
      `Each entry also ends the previous sign stay. Chandrabala uses these sign changes, while Tarabala uses the Moon’s separate nakshatra changes (counted from your natal ${report.nakshatraName} nakshatra and ${RASHI_NAMES_ENGLISH[report.moon.d1RashiIndex]} Moon).`,
      CW
    );
    doc.text(cgFootLines, ML, 610);
  });

  // =========================================================================
  // PAGE 35: PERSONAL CONSULTATION CLOSING PAGE (35 / 35)
  // =========================================================================
  doc.addPage();
  setFill(doc, COLORS.coverBg);
  doc.rect(0, 0, PAGE_W, PAGE_H, 'F');

  setFill(doc, [217, 130, 30]);
  doc.rect(0, 0, PAGE_W, 4.5, 'F');

  setFill(doc, COLORS.coverBtn);
  setDraw(doc, [114, 65, 53]);
  doc.setLineWidth(0.8);
  doc.roundedRect(42, 26, 56, 56, 7, 7, 'FD');
  if (cachedLogoPngDataUrl) {
    doc.addImage(cachedLogoPngDataUrl, 'PNG', 47, 31, 46, 46);
  }

  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(8.5);
  setText(doc, COLORS.amberLight);
  doc.text('VARSH PHAL / CONSULTATION', PAGE_W - 42, 57, { align: 'right' });

  setDraw(doc, COLORS.coverRule);
  doc.setLineWidth(0.75);
  doc.line(42, 98, PAGE_W - 42, 98);

  // Subtle Right Chakra Backdrop on Closing Page
  drawChakra(doc, 512, 226, 82);

  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(8.5);
  setText(doc, COLORS.amberMuted);
  doc.text('PERSONAL CONSULTATION', 42, 138);

  doc.setFont(fonts.serif, 'normal');
  doc.setFontSize(31);
  setText(doc, COLORS.white);
  doc.text('Talk through your plans', 42, 180);
  doc.text('with Hanish Bagga', 42, 218);

  doc.setFont(fonts.sans, 'normal');
  doc.setFontSize(10);
  setText(doc, [226, 211, 194]);
  const cSub = doc.splitTextToSize(
    'Choose the month and decision you want to discuss. Bring your report so Hanish Bagga can review the timing in your Kundli.',
    355
  );
  doc.text(cSub, 42, 250);

  // 15% OFF Frosted Cream Card
  setFill(doc, COLORS.creamOfferHero);
  doc.roundedRect(42, 330, 511, 118, 9, 9, 'F');
  setFill(doc, COLORS.amberBar);
  doc.rect(42, 330, 4, 118, 'F');

  doc.setFont(fonts.serif, 'normal');
  doc.setFontSize(34);
  setText(doc, COLORS.textDark);
  doc.text('15% OFF', 60, 400);

  setDraw(doc, [223, 201, 183]);
  doc.setLineWidth(0.75);
  doc.line(228, 355, 228, 424);

  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(8.5);
  setText(doc, COLORS.eyebrowCrimson);
  doc.text('VARSH PHAL REPORT HOLDER OFFER', 244, 376);

  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(10);
  setText(doc, COLORS.textDark);
  const offLines = doc.splitTextToSize('On a personal consultation with Hanish Bagga.', 296);
  doc.text(offLines, 244, 396);

  // 3 Discussion rows
  const cRows = [
    ['Review your Kundli', 'Ask about a chart placement or dasha.'],
    ['Discuss a decision', 'Bring a career, relationship or travel question.'],
    ['Explore your timing', 'Ask which periods are worth a closer look.']
  ];
  let yr = 482;
  setDraw(doc, COLORS.coverRule);
  doc.line(42, yr, PAGE_W - 42, yr);
  cRows.forEach((cr) => {
    doc.setFont(fonts.sans, 'bold');
    doc.setFontSize(10);
    setText(doc, COLORS.white);
    doc.text(cr[0], 42, yr + 23);

    doc.setFont(fonts.sans, 'normal');
    setText(doc, [216, 197, 178]);
    doc.text(cr[1], 192, yr + 23);

    yr += 36;
    setDraw(doc, COLORS.coverRule);
    doc.line(42, yr, PAGE_W - 42, yr);
  });

  // Two Bottom CTA Buttons
  const wBtnX = 42;
  const wBtnY = 626;
  const wBtnW = 282;
  const wBtnH = 44;
  setFill(doc, COLORS.amberBtn);
  doc.roundedRect(wBtnX, wBtnY, wBtnW, wBtnH, 7, 7, 'F');
  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(10);
  setText(doc, COLORS.textDark);
  doc.text('Book on WhatsApp & Claim 15% Off', wBtnX + 16, wBtnY + 26);
  setFill(doc, COLORS.textDark);
  doc.circle(wBtnX + wBtnW - 20, wBtnY + wBtnH / 2, 8.5, 'F');
  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(9);
  setText(doc, COLORS.amberBtn);
  doc.text('→', wBtnX + wBtnW - 20, wBtnY + wBtnH / 2 + 3, { align: 'center' });
  doc.link(wBtnX, wBtnY, wBtnW, wBtnH, { url: whatsappUrl });

  const oBtnX = 336;
  const oBtnY = 626;
  const oBtnW = 217;
  const oBtnH = 44;
  setFill(doc, COLORS.crimson);
  doc.roundedRect(oBtnX, oBtnY, oBtnW, oBtnH, 7, 7, 'F');
  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(10);
  setText(doc, COLORS.white);
  doc.text('View Consultation Options', oBtnX + 14, oBtnY + 26);
  setFill(doc, COLORS.white);
  doc.circle(oBtnX + oBtnW - 19, oBtnY + oBtnH / 2, 8.5, 'F');
  doc.setFont(fonts.sans, 'bold');
  doc.setFontSize(9);
  setText(doc, COLORS.crimson);
  doc.text('→', oBtnX + oBtnW - 19, oBtnY + oBtnH / 2 + 3, { align: 'center' });
  doc.link(oBtnX, oBtnY, oBtnW, oBtnH, { url: bookingUrl });

  doc.setFont(fonts.sans, 'normal');
  doc.setFontSize(8.5);
  setText(doc, [203, 183, 163]);
  const note35 = doc.splitTextToSize(
    `The WhatsApp button opens a prepared message. Mention your Varshphal report (Ref: ${report.referenceCode}) when booking so the team can apply your offer.`,
    511
  );
  doc.text(note35, 42, 692);

  setDraw(doc, COLORS.coverRule);
  doc.line(42, 778, PAGE_W - 42, 778);
  doc.setFont(fonts.sans, 'normal');
  doc.setFontSize(8.5);
  setText(doc, [203, 183, 163]);
  doc.text('ACHARYA GANESH / VARSH PHAL', 42, 799);
  setText(doc, COLORS.amberMuted);
  doc.text('35 / 35', PAGE_W - 42, 799, { align: 'right' });

  return doc.output('blob');
}
