import { jsPDF } from 'jspdf';
import {
  formatCombinedCautionDates,
  type LifeDomainKey,
  type NatalPlacementRow,
  type RatingCode,
  type VarshphalReportData
} from './varshphalEngine';
import {
  ensureBrowserLanguageFonts,
  getLanguageOption,
  getVarshphalLocale,
  translateTransitDate,
  type PlanetAbbr
} from './varshphalLocales';
import { CHANDRA_GOCHAR_2027 } from './varshphalTransits2027';

type RgbTuple = [number, number, number];

const PAGE_W = 595.28; // A4 width in pt
const PAGE_H = 841.89; // A4 height in pt
const ML = 34;
const CW = PAGE_W - ML * 2; // 527.28 pt
const CANVAS_SCALE = 2.5; // High-DPI HarfBuzz text overlay for Indic scripts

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

async function ensurePdfAssetsLoaded(isEnglish: boolean): Promise<void> {
  if (isEnglish && !cachedFontB64 && typeof fetch !== 'undefined') {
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

function registerEnglishFonts(doc: jsPDF): { serif: string; sans: string } {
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

/**
 * Dual-mode PDF text painter:
 * - For English ('en'): native selectable jsPDF vector fonts (exact ~330 KB PDF).
 * - For Indic scripts: native browser HarfBuzz-shaped HTML5 transparent canvas overlay
 *   using loaded Noto Serif/Sans fonts so complex matras, half-letters and repha render cleanly
 *   on top of 100% vector backgrounds, tables, North-Indian charts, borders & links.
 */
class PdfTextPainter {
  private doc: jsPDF;
  private isEnglish: boolean;
  private serifFontName: string;
  private sansFontName: string;

  private curKind: 'serif' | 'sans' = 'sans';
  private curWeight: 'normal' | 'bold' = 'normal';
  private curSizePt = 10;
  private curRgb: RgbTuple = COLORS.textDark;

  private overlayCanvas: HTMLCanvasElement | null = null;
  private overlayCtx: CanvasRenderingContext2D | null = null;
  private hasOverlayText = false;

  constructor(
    doc: jsPDF,
    isEnglish: boolean,
    fonts: { serif: string; sans: string },
    indicFonts?: { serifFamily: string; sansFamily: string }
  ) {
    this.doc = doc;
    this.isEnglish = isEnglish;
    if (isEnglish || typeof document === 'undefined') {
      this.serifFontName = fonts.serif;
      this.sansFontName = fonts.sans;
    } else {
      this.serifFontName = indicFonts?.serifFamily || 'serif';
      this.sansFontName = indicFonts?.sansFamily || 'sans-serif';
      this.initCanvas();
    }
  }

  private initCanvas() {
    if (typeof document === 'undefined') return;
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(PAGE_W * CANVAS_SCALE);
    canvas.height = Math.round(PAGE_H * CANVAS_SCALE);
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.setTransform(CANVAS_SCALE, 0, 0, CANVAS_SCALE, 0, 0);
      ctx.textBaseline = 'alphabetic';
      this.overlayCanvas = canvas;
      this.overlayCtx = ctx;
      this.hasOverlayText = false;
    }
  }

  private applyCanvasStyle() {
    if (!this.overlayCtx) return;
    const weight = this.curWeight === 'bold' ? '700' : '400';
    const family = this.curKind === 'serif' ? this.serifFontName : this.sansFontName;
    this.overlayCtx.font = `${weight} ${this.curSizePt}px ${family}`;
    this.overlayCtx.fillStyle = `rgb(${this.curRgb[0]}, ${this.curRgb[1]}, ${this.curRgb[2]})`;
  }

  setStyle(kind: 'serif' | 'sans', weight: 'normal' | 'bold', sizePt: number, rgb: RgbTuple) {
    this.curKind = kind;
    this.curWeight = weight;
    this.curSizePt = sizePt;
    this.curRgb = rgb;

    if (this.isEnglish) {
      this.doc.setFont(kind === 'serif' ? this.serifFontName : this.sansFontName, weight);
      this.doc.setFontSize(sizePt);
      this.doc.setTextColor(rgb[0], rgb[1], rgb[2]);
    } else {
      this.applyCanvasStyle();
    }
  }

  setColor(rgb: RgbTuple) {
    this.curRgb = rgb;
    if (this.isEnglish) {
      this.doc.setTextColor(rgb[0], rgb[1], rgb[2]);
    } else if (this.overlayCtx) {
      this.overlayCtx.fillStyle = `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
    }
  }

  setSize(sizePt: number) {
    this.curSizePt = sizePt;
    if (this.isEnglish) {
      this.doc.setFontSize(sizePt);
    } else {
      this.applyCanvasStyle();
    }
  }

  setWeight(weight: 'normal' | 'bold') {
    this.curWeight = weight;
    if (this.isEnglish) {
      this.doc.setFont(this.curKind === 'serif' ? this.serifFontName : this.sansFontName, weight);
    } else {
      this.applyCanvasStyle();
    }
  }

  measureWidth(text: string): number {
    if (this.isEnglish || !this.overlayCtx) {
      return this.doc.getTextWidth(text);
    }
    this.applyCanvasStyle();
    return this.overlayCtx.measureText(text).width;
  }

  splitLines(text: string, maxWidthPt: number): string[] {
    if (this.isEnglish || !this.overlayCtx) {
      return this.doc.splitTextToSize(text, maxWidthPt) as string[];
    }
    this.applyCanvasStyle();
    const lines: string[] = [];
    const paragraphs = text.split('\n');
    for (const para of paragraphs) {
      const words = para.split(/\s+/).filter(Boolean);
      if (words.length === 0) {
        lines.push('');
        continue;
      }
      let currentLine = words[0];
      for (let i = 1; i < words.length; i++) {
        const candidate = `${currentLine} ${words[i]}`;
        if (this.overlayCtx.measureText(candidate).width <= maxWidthPt) {
          currentLine = candidate;
        } else {
          lines.push(currentLine);
          currentLine = words[i];
        }
      }
      lines.push(currentLine);
    }
    return lines;
  }

  drawText(
    text: string | string[],
    x: number,
    y: number,
    opts?: { align?: 'left' | 'center' | 'right'; lineHeightPt?: number }
  ) {
    const align = opts?.align || 'left';
    const lineH = opts?.lineHeightPt ?? this.curSizePt * 1.28;

    if (this.isEnglish || !this.overlayCtx) {
      if (Array.isArray(text)) {
        text.forEach((line, idx) => {
          this.doc.text(line, x, y + idx * lineH, { align });
        });
      } else {
        this.doc.text(text, x, y, { align });
      }
      return;
    }

    this.applyCanvasStyle();
    this.overlayCtx.textAlign = align;
    const arr = Array.isArray(text) ? text : [text];
    arr.forEach((line, idx) => {
      this.overlayCtx!.fillText(line, x, y + idx * lineH);
    });
    this.hasOverlayText = true;
  }

  flushAndAddPage() {
    this.flushPageOverlay();
    this.doc.addPage();
    if (!this.isEnglish && this.overlayCtx && this.overlayCanvas) {
      this.overlayCtx.setTransform(1, 0, 0, 1, 0, 0);
      this.overlayCtx.clearRect(0, 0, this.overlayCanvas.width, this.overlayCanvas.height);
      this.overlayCtx.setTransform(CANVAS_SCALE, 0, 0, CANVAS_SCALE, 0, 0);
      this.hasOverlayText = false;
    }
  }

  flushPageOverlay() {
    if (this.isEnglish || !this.overlayCanvas || !this.hasOverlayText) return;
    const pngDataUrl = this.overlayCanvas.toDataURL('image/png');
    this.doc.addImage(pngDataUrl, 'PNG', 0, 0, PAGE_W, PAGE_H, undefined, 'FAST');
  }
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
  painter: PdfTextPainter,
  x: number,
  y: number,
  size: number,
  ascRashiIndex: number,
  placements: NatalPlacementRow[],
  chartType: 'D1' | 'D9',
  planetAbbrs: Record<PlanetAbbr, string>
) {
  const s = size / 240;
  const px = (vx: number) => x + vx * s;
  const py = (vy: number) => y + vy * s;

  setFill(doc, COLORS.white);
  setDraw(doc, COLORS.chartStroke);
  doc.setLineWidth(0.85);
  doc.rect(px(2), py(2), 236 * s, 236 * s, 'FD');

  setFill(doc, COLORS.chartFillH1);
  doc.triangle(px(120), py(2), px(61), py(61), px(120), py(120), 'F');
  doc.triangle(px(120), py(2), px(179), py(61), px(120), py(120), 'F');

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
    if (p.abbr !== 'As') planetsByHouse[h].push(planetAbbrs[p.abbr]);
  }
  planetsByHouse[1].push(planetAbbrs.As);

  const hasWideAbbr = Object.values(planetAbbrs).some((tok) => tok.length >= 3);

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
    painter.setStyle('sans', 'normal', isOuterTriangle ? 7.6 : 8.2, COLORS.chartStroke);
    painter.drawText(String(signNum), px(a.signX), py(a.signY), { align: 'center' });

    const tokens = planetsByHouse[a.house];
    if (tokens.length > 0) {
      const isSideTriangle = a.house === 3 || a.house === 5 || a.house === 9 || a.house === 11;
      const isTopBottomTriangle = a.house === 2 || a.house === 6 || a.house === 8 || a.house === 12;
      const maxPerLine = isSideTriangle
        ? 2
        : isTopBottomTriangle
        ? hasWideAbbr
          ? 2
          : 3
        : hasWideAbbr
        ? 3
        : 4;
      const lines: string[] = [];
      for (let i = 0; i < tokens.length; i += maxPerLine) {
        lines.push(tokens.slice(i, i + maxPerLine).join(' '));
      }
      const pFontSize = isOuterTriangle ? (hasWideAbbr ? 6.5 : 7.3) : hasWideAbbr ? 7.4 : 8.4;
      painter.setStyle('sans', 'bold', pFontSize, COLORS.textDark);
      const lineStep = isOuterTriangle ? 10 : 12;
      lines.forEach((lineText, idx) => {
        painter.drawText(lineText, px(a.planetX), py(a.planetY + idx * lineStep), {
          align: 'center'
        });
      });
    }
  }
}

function drawContentPageChrome(
  doc: jsPDF,
  painter: PdfTextPainter,
  pageNumber: number,
  headerPrefix: string,
  eyebrow: string,
  headerBrand: string,
  firstNameUpper: string,
  privateReportFooter: string,
  title: string,
  subtitle: string
) {
  setFill(doc, COLORS.ivoryBg);
  doc.rect(0, 0, PAGE_W, PAGE_H, 'F');

  setFill(doc, COLORS.headerBg);
  doc.rect(0, 0, PAGE_W, 114, 'F');
  setDraw(doc, COLORS.headerBorder);
  doc.setLineWidth(0.75);
  doc.line(0, 114, PAGE_W, 114);

  painter.setStyle('sans', 'bold', 8, COLORS.eyebrowCrimson);
  painter.drawText(`${headerPrefix} / ${eyebrow}`, ML, 25);
  painter.setColor([109, 79, 60]);
  painter.drawText(`${headerBrand} / ${firstNameUpper} 2027`, PAGE_W - ML, 25, { align: 'right' });

  setDraw(doc, COLORS.headerRule);
  doc.setLineWidth(0.6);
  doc.line(ML, 33, PAGE_W - ML, 33);

  setFill(doc, COLORS.amberBar);
  doc.rect(ML, 45, 24, 2.5, 'F');

  painter.setStyle('serif', 'normal', 23, COLORS.textDark);
  if (painter.measureWidth(title) > CW - 10) {
    painter.setSize(19.5);
  }
  painter.drawText(title, ML, 74);

  painter.setStyle('sans', 'normal', 9.2, COLORS.textMuted);
  if (painter.measureWidth(subtitle) > CW - 4) {
    painter.setSize(8.3);
  }
  painter.drawText(subtitle, ML, 94);

  setDraw(doc, [230, 215, 196]);
  doc.setLineWidth(0.65);
  doc.line(ML, 804, PAGE_W - ML, 804);

  painter.setStyle('sans', 'normal', 8, [92, 70, 56]);
  painter.drawText(privateReportFooter, ML, 821);
  painter.drawText(`${String(pageNumber).padStart(2, '0')} / 35`, PAGE_W - ML, 821, {
    align: 'right'
  });
}

function drawOfferStrip(
  doc: jsPDF,
  painter: PdfTextPainter,
  y: number,
  badge: string,
  text: string,
  buttonLabel: string,
  whatsappUrl: string
) {
  const h = 44;
  setFill(doc, COLORS.offerBg);
  setDraw(doc, COLORS.offerBorder);
  doc.setLineWidth(0.75);
  doc.roundedRect(ML, y, CW, h, 6, 6, 'FD');

  setFill(doc, COLORS.amberBar);
  doc.rect(ML + 12, y + 9, 2.5, h - 18, 'F');

  painter.setStyle('sans', 'bold', 8.3, COLORS.white);
  const btnW = Math.min(205, Math.max(126, painter.measureWidth(buttonLabel) + 42));
  const btnX = PAGE_W - ML - 12 - btnW;
  const btnY = y + 9;
  const btnH = 26;

  const textMaxW = btnX - (ML + 22) - 10;

  painter.setStyle('sans', 'bold', 7.3, COLORS.eyebrowCrimson);
  painter.drawText(badge, ML + 22, y + 17);

  painter.setStyle('sans', 'bold', 9.2, COLORS.textDark);
  if (painter.measureWidth(text) > textMaxW) {
    painter.setSize(8.1);
  }
  painter.drawText(text, ML + 22, y + 32);

  setFill(doc, COLORS.crimson);
  doc.roundedRect(btnX, btnY, btnW, btnH, 5, 5, 'F');

  painter.setStyle('sans', 'bold', 8.3, COLORS.white);
  if (painter.measureWidth(buttonLabel) > btnW - 36) {
    painter.setSize(7.5);
  }
  painter.drawText(buttonLabel, btnX + 12, btnY + 16);

  setFill(doc, COLORS.white);
  doc.circle(btnX + btnW - 13, btnY + btnH / 2, 6, 'F');
  painter.setStyle('sans', 'bold', 8, COLORS.crimson);
  painter.drawText('→', btnX + btnW - 13, btnY + btnH / 2 + 2.6, { align: 'center' });

  doc.link(btnX, btnY, btnW, btnH, { url: whatsappUrl });
}

export async function generateVarshphalPdfBlob(report: VarshphalReportData): Promise<Blob> {
  const isEnglish = report.language === 'en';
  const locale = getVarshphalLocale(report.language);
  const { ui, templates } = locale;

  const [, indicFonts] = await Promise.all([
    ensurePdfAssetsLoaded(isEnglish),
    isEnglish ? Promise.resolve(undefined) : ensureBrowserLanguageFonts(report.language)
  ]);

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
    compress: true
  });

  const englishFonts = isEnglish
    ? registerEnglishFonts(doc)
    : { serif: 'serif', sans: 'sans-serif' };
  const painter = new PdfTextPainter(doc, isEnglish, englishFonts, indicFonts);

  const whatsappText = encodeURIComponent(
    `Namaste Acharya Ganesh team, I would like to claim my 15% OFF consultation offer for my Varshphal 2027 Report (Name: ${report.fullName}, Ref: ${report.referenceCode}, Language: ${report.language.toUpperCase()}).`
  );
  const whatsappUrl = `https://wa.me/917300004326?text=${whatsappText}`;
  const bookingUrl = 'https://acharyaganesh.com/consultations';

  const lagnaPairLabel = isEnglish
    ? `${report.lagna.d1RashiVedic} · ${report.lagna.d1Rashi}`
    : report.lagna.d1Rashi;
  const moonPairLabel = isEnglish
    ? `${report.moon.d1RashiVedic} · ${report.moon.d1Rashi}`
    : report.moon.d1Rashi;

  // =========================================================================
  // PAGE 1: DARK ESPRESSO BURGUNDY COVER (01 / 35)
  // =========================================================================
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

  painter.setStyle('sans', 'bold', 8.5, COLORS.amberLight);
  painter.drawText(ui.personalReportTag, PAGE_W - 42, 57, { align: 'right' });

  setDraw(doc, COLORS.coverRule);
  doc.setLineWidth(0.75);
  doc.line(42, 98, PAGE_W - 42, 98);

  painter.setStyle('sans', 'bold', 8.5, COLORS.amberMuted);
  painter.drawText(ui.coverEyebrow, 42, 140);

  painter.setStyle('serif', 'normal', isEnglish ? 42 : 38, COLORS.white);
  if (painter.measureWidth(ui.coverTitle) > 290) {
    painter.setSize(32);
  }
  painter.drawText(ui.coverTitle, 42, 184);

  painter.setStyle('serif', 'normal', isEnglish ? 23 : 20, [245, 239, 229]);
  const subTitleLines = painter.splitLines(ui.coverSubtitle, 290);
  painter.drawText(subTitleLines, 42, 214, { lineHeightPt: 25 });

  setDraw(doc, [141, 80, 56]);
  doc.setLineWidth(0.8);
  doc.line(42, 250, 305, 250);

  painter.setStyle('sans', 'normal', 10, [232, 218, 203]);
  const descLines = painter.splitLines(ui.coverDesc, 295);
  painter.drawText(descLines, 42, 272, { lineHeightPt: 14 });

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

  painter.setStyle('sans', 'bold', 8, COLORS.amberMuted);
  painter.drawText(ui.preparedFor, 68, 399);

  painter.setStyle('serif', 'normal', 24, COLORS.white);
  painter.drawText(report.fullName, 68, 426);

  painter.setStyle('sans', 'normal', 9.5, [226, 211, 194]);
  painter.drawText(
    `${report.birthDateDisplay} / ${report.birthTimeDisplay} / ${report.birthPlaceDisplay}`,
    58,
    451
  );

  painter.setStyle('sans', 'bold', 9.5, COLORS.white);
  painter.drawText(ui.reportPeriod, 58, 469);

  // 3-Column Quick Summary
  const infoCols = [
    { label: ui.janmaLagna, val: lagnaPairLabel },
    { label: ui.janmaRashi, val: moonPairLabel },
    { label: ui.birthNakshatra, val: `${report.nakshatraName} · ${ui.padaLabel} ${report.nakshatraPada}` }
  ];
  infoCols.forEach((col, i) => {
    const cx = 42 + i * 172;
    if (i > 0) {
      setDraw(doc, COLORS.coverRule);
      doc.setLineWidth(0.6);
      doc.line(cx - 12, 502, cx - 12, 542);
    }
    painter.setStyle('sans', 'bold', 7.8, COLORS.amberMuted);
    painter.drawText(col.label, cx, 514);

    painter.setStyle('sans', 'bold', isEnglish ? 10 : 9.4, COLORS.white);
    const valLines = painter.splitLines(col.val, 155);
    painter.drawText(valLines, cx, 531, { lineHeightPt: 12.5 });
  });

  setDraw(doc, COLORS.coverRule);
  doc.line(42, 558, PAGE_W - 42, 558);

  // JUMP TO row
  painter.setStyle('sans', 'bold', 8, COLORS.amberMuted);
  painter.drawText(ui.jumpTo, 42, 580);

  const jumpBtns = [
    { label: ui.jumpBirthCharts, page: 2 },
    { label: ui.jumpYearPlanner, page: 4 },
    { label: ui.jumpMonthlyDateList, page: 5 },
    { label: ui.jumpConsultationOffer, page: 35 }
  ];
  jumpBtns.forEach((b, i) => {
    const bx = 42 + i * 130.5;
    const by = 592;
    const bw = 119.5;
    const bh = 38;
    setFill(doc, COLORS.coverBtn);
    setDraw(doc, COLORS.coverBorder);
    doc.roundedRect(bx, by, bw, bh, 6, 6, 'FD');

    painter.setStyle('sans', 'normal', 9, [251, 245, 234]);
    const bLines = painter.splitLines(b.label, bw - 18);
    if (bLines.length > 1) {
      painter.setSize(8.2);
      const bLinesSmall = painter.splitLines(b.label, bw - 18);
      painter.drawText(bLinesSmall.slice(0, 2), bx + 10, by + 16, { lineHeightPt: 11 });
    } else {
      painter.drawText(b.label, bx + 10, by + 22);
    }

    doc.link(bx, by, bw, bh, { pageNumber: b.page });
  });

  setDraw(doc, COLORS.coverRule);
  doc.line(42, 778, PAGE_W - 42, 778);
  painter.setStyle('sans', 'normal', 8.5, [203, 183, 163]);
  painter.drawText(ui.coverFooterNote, 42, 799);
  painter.setColor(COLORS.amberMuted);
  painter.drawText('01 / 35', PAGE_W - 42, 799, { align: 'right' });

  // =========================================================================
  // PAGE 2: YOUR BIRTH CHARTS (02 / 35)
  // =========================================================================
  painter.flushAndAddPage();
  drawContentPageChrome(
    doc,
    painter,
    2,
    ui.headerSectionPrefix,
    ui.page2Eyebrow,
    ui.headerBrand,
    report.firstNameUpper,
    ui.privateReportFooter,
    ui.page2Title,
    `${report.birthDateDisplay} / ${report.birthTimeDisplay} / ${report.birthPlaceDisplay}`
  );

  setFill(doc, COLORS.coverBg);
  doc.roundedRect(ML, 126, CW, 58, 7, 7, 'F');
  setFill(doc, COLORS.amberBar);
  doc.rect(ML + 12, 136, 2.5, 38, 'F');

  const p2Cols = [
    { top: ui.preparedFor, main: report.fullName, sub: report.birthDateDisplay },
    { top: ui.birthTimePlace, main: report.birthTimeDisplay, sub: report.birthPlaceDisplay },
    {
      top: ui.birthNakshatra,
      main: `${report.nakshatraName} · ${ui.padaLabel} ${report.nakshatraPada}`,
      sub: isEnglish
        ? `${report.moon.d1RashiVedic} (${report.moon.d1Rashi}) ${ui.moonWord}`
        : `${report.moon.d1Rashi} ${ui.moonWord}`
    }
  ];
  p2Cols.forEach((col, i) => {
    const cx = ML + 22 + i * 173;
    if (i > 0) {
      setDraw(doc, COLORS.coverRule);
      doc.setLineWidth(0.6);
      doc.line(cx - 12, 136, cx - 12, 174);
    }
    painter.setStyle('sans', 'bold', 7, COLORS.amberMuted);
    painter.drawText(col.top, cx, 144);

    painter.setStyle('sans', 'bold', 10, COLORS.white);
    if (painter.measureWidth(col.main) > 154) {
      painter.setSize(8.8);
    }
    painter.drawText(col.main, cx, 159);

    painter.setStyle('sans', 'normal', 8.2, [216, 197, 178]);
    if (painter.measureWidth(col.sub) > 154) {
      painter.setSize(7.5);
    }
    painter.drawText(col.sub, cx, 172);
  });

  const chartCardW = (CW - 14) / 2;
  const chartCardH = 224;
  const chartY = 196;

  const d1Eyebrow = isEnglish
    ? `D1 / ${report.lagna.d1RashiVedic.toUpperCase()} (${report.lagna.d1Rashi.toUpperCase()})`
    : `D1 / ${report.lagna.d1Rashi}`;
  const d9Eyebrow = isEnglish
    ? `D9 / ${report.lagna.d9RashiVedic.toUpperCase()} (${report.lagna.d9Rashi.toUpperCase()})`
    : `D9 / ${report.lagna.d9Rashi}`;

  const chartsSpec = [
    {
      x: ML,
      eyebrow: d1Eyebrow,
      title: ui.lagnaChart,
      ascIdx: report.lagna.d1RashiIndex,
      type: 'D1' as const
    },
    {
      x: ML + chartCardW + 14,
      eyebrow: d9Eyebrow,
      title: ui.navamshaChart,
      ascIdx: report.lagna.d9RashiIndex,
      type: 'D9' as const
    }
  ];
  for (const ch of chartsSpec) {
    setFill(doc, COLORS.white);
    setDraw(doc, COLORS.cardBorder);
    doc.setLineWidth(0.75);
    doc.roundedRect(ch.x, chartY, chartCardW, chartCardH, 7, 7, 'FD');

    painter.setStyle('sans', 'bold', 7.5, [139, 43, 30]);
    painter.drawText(ch.eyebrow, ch.x + 12, chartY + 17);

    painter.setStyle('serif', 'normal', 13.5, COLORS.textDark);
    painter.drawText(ch.title, ch.x + 12, chartY + 33);

    const svgSize = 172;
    drawNorthIndianChartPdf(
      doc,
      painter,
      ch.x + (chartCardW - svgSize) / 2,
      chartY + 42,
      svgSize,
      ch.ascIdx,
      report.placements,
      ch.type,
      locale.planetAbbrs
    );
  }

  painter.setStyle('sans', 'normal', 8.2, COLORS.textMuted);
  painter.drawText(ui.chartLegend, ML, 436);

  painter.setStyle('sans', 'bold', 8, COLORS.eyebrowCrimson);
  painter.drawText(ui.placementsAtBirth, ML, 456);

  const p2Headers = [ui.colPoint, ui.colD1Rashi, ui.colD1Degree, ui.colD1House, ui.colD9Rashi];
  const p2ColX = [ML + 10, ML + 110, ML + 215, ML + 325, ML + 425];
  let ty = 463;
  setFill(doc, COLORS.crimson);
  doc.rect(ML, ty, CW, 21, 'F');
  painter.setStyle('sans', 'bold', 8.3, COLORS.white);
  p2Headers.forEach((h, i) => painter.drawText(h, p2ColX[i], ty + 14));
  ty += 21;

  report.placements.forEach((row, idx) => {
    setFill(doc, idx % 2 === 1 ? COLORS.cardWarm : COLORS.ivoryBg);
    doc.rect(ML, ty, CW, 19.5, 'F');
    painter.setStyle('sans', 'bold', 8.5, COLORS.textDark);
    painter.drawText(row.pointDisplay, p2ColX[0], ty + 13);
    painter.setWeight('normal');
    painter.drawText(row.d1Rashi, p2ColX[1], ty + 13);
    painter.drawText(row.d1DegreeFormatted, p2ColX[2], ty + 13);
    painter.drawText(String(row.d1House), p2ColX[3], ty + 13);
    painter.drawText(row.d9Rashi, p2ColX[4], ty + 13);
    ty += 19.5;
  });

  painter.setStyle('sans', 'normal', 8.2, [70, 49, 38]);
  const rashiLabelP2 = isEnglish
    ? `${report.moon.d1RashiVedic} (${report.moon.d1Rashi})`
    : report.moon.d1Rashi;
  painter.drawText(
    `${ui.janmaRashi}: ${rashiLabelP2} / ${ui.birthNakshatra}: ${report.nakshatraName}, ${ui.padaLabel} ${report.nakshatraPada}`,
    ML,
    ty + 15
  );

  painter.setStyle('sans', 'bold', 8.1, COLORS.textDark);
  const d9Lines = painter.splitLines(report.d9BoundaryNote, CW);
  painter.drawText(d9Lines, ML, ty + 28, { lineHeightPt: 10.5 });

  painter.setStyle('sans', 'normal', 7.5, [110, 86, 71]);
  painter.drawText(ui.degreeFootnote, ML, ty + 28 + d9Lines.length * 10.5 + 3);

  // =========================================================================
  // PAGE 3: YOUR YEAR AT A GLANCE (03 / 35)
  // =========================================================================
  painter.flushAndAddPage();
  drawContentPageChrome(
    doc,
    painter,
    3,
    ui.headerSectionPrefix,
    ui.page3Eyebrow,
    ui.headerBrand,
    report.firstNameUpper,
    ui.privateReportFooter,
    ui.page3Title,
    templates.page3Subtitle(report.lagna.d1Rashi, report.moon.d1Rashi)
  );

  setFill(doc, COLORS.crimson);
  doc.roundedRect(ML, 128, CW, 70, 7, 7, 'F');
  painter.setStyle('serif', 'normal', 13, COLORS.white);
  painter.drawText(ui.mainThemes2027, ML + 16, 147);

  painter.setStyle('sans', 'normal', isEnglish ? 9 : 8.4, [251, 242, 233]);
  const themeLines = painter.splitLines(report.yearGlanceThemes, CW - 32);
  painter.drawText(themeLines, ML + 16, 163, { lineHeightPt: 11.4 });

  let y3 = 208;
  for (const card of report.yearGlanceCards) {
    setFill(doc, COLORS.cardCream);
    setDraw(doc, COLORS.cardBorder);
    doc.setLineWidth(0.7);
    doc.roundedRect(ML, y3, CW, 76, 7, 7, 'FD');

    painter.setStyle('serif', 'normal', 12, COLORS.textDark);
    painter.drawText(card.title, ML + 14, y3 + 22);

    painter.setStyle('sans', 'normal', isEnglish ? 9 : 8.4, COLORS.textBody);
    const lines = painter.splitLines(card.text, CW - 28);
    painter.drawText(lines, ML + 14, y3 + 39, { lineHeightPt: 11.2 });
    y3 += 85;
  }

  drawOfferStrip(
    doc,
    painter,
    732,
    ui.offerBadge,
    ui.offerPage3Text,
    ui.offerPage3Btn,
    whatsappUrl
  );

  // =========================================================================
  // PAGE 4: 2027 TIMING MAP (04 / 35)
  // =========================================================================
  painter.flushAndAddPage();
  drawContentPageChrome(
    doc,
    painter,
    4,
    ui.headerSectionPrefix,
    ui.page4Eyebrow,
    ui.headerBrand,
    report.firstNameUpper,
    ui.privateReportFooter,
    ui.page4Title,
    ui.page4Subtitle
  );

  const areaColW = isEnglish ? 114 : 124;
  const monthColW = (CW - areaColW) / 12;
  let y4 = 128;

  setFill(doc, COLORS.crimson);
  doc.rect(ML, y4, CW, 24, 'F');
  painter.setStyle('sans', 'bold', 7.8, COLORS.white);
  if (painter.measureWidth(ui.colLifeArea) > areaColW - 14) {
    painter.setSize(7);
  }
  painter.drawText(ui.colLifeArea, ML + 10, y4 + 15);

  report.monthlyReadings.forEach((m, i) => {
    painter.setStyle('sans', 'bold', isEnglish ? 8 : 6.8, COLORS.white);
    if (painter.measureWidth(m.shortName) > monthColW - 3) {
      painter.setSize(6);
    }
    painter.drawText(m.shortName, ML + areaColW + i * monthColW + monthColW / 2, y4 + 15, {
      align: 'center'
    });
  });
  y4 += 24;

  const domainRows: LifeDomainKey[] = [
    'Health',
    'Relationships',
    'Career',
    'Education',
    'Travel',
    'Vehicle Purchase'
  ];

  domainRows.forEach((domain, rIdx) => {
    const rowH = 33;
    setFill(doc, rIdx % 2 === 1 ? COLORS.cardWarm : COLORS.ivoryBg);
    doc.rect(ML, y4, areaColW, rowH, 'F');

    const dLabel = locale.domains[domain];
    painter.setStyle('sans', 'bold', 8.4, COLORS.textDark);
    if (painter.measureWidth(dLabel) > areaColW - 14) {
      painter.setSize(7.4);
    }
    painter.drawText(dLabel, ML + 10, y4 + 20);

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

      painter.setStyle('sans', 'bold', 8.5, rc.fg);
      painter.drawText(code, cx + cw / 2, y4 + 20, { align: 'center' });

      doc.link(cx, cy, cw, ch, { pageNumber: 6 + (m.monthIndex - 1) * 2 });
    });

    y4 += rowH;
  });

  painter.setStyle('sans', 'normal', 8.3, [92, 70, 56]);
  painter.drawText(ui.ratingLegend, ML, y4 + 20);

  let y4Cards = y4 + 38;
  for (const sCard of report.timingMapSummaries) {
    setFill(doc, COLORS.cardCream);
    setDraw(doc, COLORS.cardBorder);
    doc.setLineWidth(0.7);
    doc.roundedRect(ML, y4Cards, CW, 88, 7, 7, 'FD');

    painter.setStyle('serif', 'normal', 12.5, COLORS.textDark);
    painter.drawText(sCard.title, ML + 16, y4Cards + 24);

    painter.setStyle('sans', 'normal', isEnglish ? 9 : 8.5, COLORS.textBody);
    const lines = painter.splitLines(sCard.text, CW - 32);
    painter.drawText(lines, ML + 16, y4Cards + 42, { lineHeightPt: 11.4 });
    y4Cards += 98;
  }

  drawOfferStrip(
    doc,
    painter,
    732,
    ui.offerBadge,
    ui.offerPage4Text,
    ui.offerPage4Btn,
    whatsappUrl
  );

  // =========================================================================
  // PAGE 5: 2027 AT A GLANCE (05 / 35)
  // =========================================================================
  painter.flushAndAddPage();
  drawContentPageChrome(
    doc,
    painter,
    5,
    ui.headerSectionPrefix,
    ui.page5Eyebrow,
    ui.headerBrand,
    report.firstNameUpper,
    ui.privateReportFooter,
    ui.page5Title,
    templates.page5Subtitle(report.fullName)
  );

  painter.setStyle('sans', 'normal', 9.2, COLORS.textBody);
  const p5Intro = painter.splitLines(
    templates.page5Intro(report.moon.d1Rashi, report.nakshatraName),
    CW
  );
  painter.drawText(p5Intro, ML, 134, { lineHeightPt: 12 });

  let y5 = 166;
  setFill(doc, COLORS.crimson);
  doc.rect(ML, y5, CW, 24, 'F');
  painter.setStyle('sans', 'bold', 8.8, COLORS.white);
  painter.drawText(ui.colMonth, ML + 12, y5 + 15);
  painter.drawText(ui.colFavourableDates, ML + 126, y5 + 15);
  painter.drawText(ui.colCautionDates, ML + 356, y5 + 15);
  y5 += 24;

  report.monthlyReadings.forEach((m, idx) => {
    const rowH = 34;
    setFill(doc, idx % 2 === 1 ? COLORS.cardWarm : COLORS.ivoryBg);
    doc.rect(ML, y5, CW, rowH, 'F');

    painter.setStyle('sans', 'bold', 9, COLORS.textDark);
    painter.drawText(m.monthName, ML + 12, y5 + 20);
    doc.link(ML, y5, 118, rowH, { pageNumber: 6 + idx * 2 });

    painter.setStyle('sans', 'normal', 9, COLORS.textDark);
    painter.drawText(m.favourableDatesFormatted, ML + 126, y5 + 20);
    const cautionCombined = formatCombinedCautionDates(
      m.cautionAshtamaFormatted,
      m.cautionDualFormatted,
      ui.noneWord
    );
    painter.drawText(cautionCombined, ML + 356, y5 + 20);
    y5 += rowH;
  });

  painter.setStyle('sans', 'normal', 8.4, [92, 70, 56]);
  const p5Note = painter.splitLines(ui.page5Footnote, CW);
  painter.drawText(p5Note, ML, y5 + 22, { lineHeightPt: 11.2 });

  drawOfferStrip(
    doc,
    painter,
    732,
    ui.offerBadge,
    ui.offerPage5Text,
    ui.offerPage5Btn,
    whatsappUrl
  );

  // =========================================================================
  // PAGES 6–29: 12 MONTHLY PAIRS (EVEN = READING, ODD = DATES)
  // =========================================================================
  report.monthlyReadings.forEach((m, idx) => {
    const evenPageNum = 6 + idx * 2;
    const oddPageNum = evenPageNum + 1;

    // EVEN PAGE: MONTHLY READING
    painter.flushAndAddPage();
    drawContentPageChrome(
      doc,
      painter,
      evenPageNum,
      ui.headerSectionPrefix,
      ui.monthlyEyebrow,
      ui.headerBrand,
      report.firstNameUpper,
      ui.privateReportFooter,
      `${m.monthName} 2027`,
      m.subtitle
    );

    // Crimson summary banner
    setFill(doc, COLORS.crimson);
    doc.roundedRect(ML, 128, CW, 56, 7, 7, 'F');
    painter.setStyle('sans', 'normal', isEnglish ? 9.5 : 8.7, COLORS.white);
    const sumLines = painter.splitLines(m.highlightSummary, CW - 30);
    painter.drawText(sumLines, ML + 15, sumLines.length >= 3 ? 144 : 148, { lineHeightPt: 11.8 });

    // 6 Domain cards with Status Pills
    let ym = 196;
    for (const item of m.readings) {
      const cardH = 66;
      setFill(doc, COLORS.cardCream);
      setDraw(doc, COLORS.cardBorder);
      doc.setLineWidth(0.7);
      doc.roundedRect(ML, ym, CW, cardH, 7, 7, 'FD');

      painter.setStyle('serif', 'normal', 11.8, COLORS.textDark);
      painter.drawText(item.domainDisplay, ML + 14, ym + 21);

      // Right-aligned status pill
      const rc = RATING_COLORS[item.code] || RATING_COLORS.P;
      painter.setStyle('sans', 'bold', 7.8, rc.fg);
      const pillW = Math.max(52, painter.measureWidth(item.label) + 20);
      const pillX = PAGE_W - ML - 12 - pillW;
      const pillY = ym + 9;
      setFill(doc, rc.bg);
      doc.roundedRect(pillX, pillY, pillW, 17, 8.5, 8.5, 'F');
      painter.drawText(item.label, pillX + pillW / 2, pillY + 11.5, { align: 'center' });

      // Reading description
      painter.setStyle('sans', 'normal', isEnglish ? 9 : 8.4, COLORS.textBody);
      const descLines = painter.splitLines(item.text, CW - 28);
      painter.drawText(descLines, ML + 14, ym + 37, { lineHeightPt: 11.2 });

      ym += 74;
    }

    // Dark Espresso Guidance CTA Card
    const darkY = 648;
    const darkH = 68;
    setFill(doc, COLORS.coverBg);
    doc.roundedRect(ML, darkY, CW, darkH, 7, 7, 'F');
    setFill(doc, COLORS.amberBar);
    doc.rect(ML + 14, darkY + 12, 2.5, darkH - 24, 'F');

    const discussLabel = `${ui.discussMonthPrefix} ${m.monthName}`;
    painter.setStyle('sans', 'bold', 8.8, COLORS.textDark);
    const dBtnW = Math.min(188, Math.max(126, painter.measureWidth(discussLabel) + 44));
    const dBtnX = PAGE_W - ML - 14 - dBtnW;
    const dBtnY = darkY + 18;
    const dBtnH = 32;
    const ctaTextMaxW = dBtnX - (ML + 24) - 10;

    painter.setStyle('sans', 'bold', 7.5, COLORS.amberMuted);
    painter.drawText(ui.personalGuidanceTag, ML + 24, darkY + 20);

    painter.setStyle('sans', 'bold', 9.2, COLORS.white);
    if (painter.measureWidth(m.ctaPromptTitle) > ctaTextMaxW) {
      painter.setSize(8.2);
    }
    painter.drawText(m.ctaPromptTitle, ML + 24, darkY + 35);

    painter.setStyle('sans', 'normal', 8, [216, 197, 178]);
    if (painter.measureWidth(m.ctaPromptSub) > ctaTextMaxW) {
      painter.setSize(7.3);
    }
    painter.drawText(m.ctaPromptSub, ML + 24, darkY + 51);

    setFill(doc, COLORS.amberBtn);
    doc.roundedRect(dBtnX, dBtnY, dBtnW, dBtnH, 6, 6, 'F');
    painter.setStyle('sans', 'bold', 8.6, COLORS.textDark);
    if (painter.measureWidth(discussLabel) > dBtnW - 38) {
      painter.setSize(7.6);
    }
    painter.drawText(discussLabel, dBtnX + 12, dBtnY + 19);

    setFill(doc, COLORS.textDark);
    doc.circle(dBtnX + dBtnW - 15, dBtnY + dBtnH / 2, 7, 'F');
    painter.setStyle('sans', 'bold', 8.5, COLORS.amberBtn);
    painter.drawText('→', dBtnX + dBtnW - 15, dBtnY + dBtnH / 2 + 2.8, { align: 'center' });
    doc.link(dBtnX, dBtnY, dBtnW, dBtnH, { url: whatsappUrl });

    // Bottom jump button to facing Dates & Transits page
    const jmpLabel = ui.seeMonthDatesTemplate(m.monthName);
    painter.setStyle('sans', 'bold', 9.2, COLORS.textDark);
    const jmpW = Math.min(CW, Math.max(248, painter.measureWidth(jmpLabel) + 50));
    const jmpY = 728;
    const jmpH = 42;
    setFill(doc, COLORS.cardWarm);
    setDraw(doc, [223, 199, 165]);
    doc.setLineWidth(0.75);
    doc.roundedRect(ML, jmpY, jmpW, jmpH, 7, 7, 'FD');
    setFill(doc, COLORS.amberBar);
    doc.rect(ML + 2, jmpY + jmpH - 3, jmpW - 4, 3, 'F');

    painter.drawText(jmpLabel, ML + 14, jmpY + 24);

    setFill(doc, COLORS.coverBg);
    doc.circle(ML + jmpW - 18, jmpY + jmpH / 2, 8.5, 'F');
    painter.setStyle('sans', 'bold', 9, COLORS.white);
    painter.drawText('→', ML + jmpW - 18, jmpY + jmpH / 2 + 3, { align: 'center' });
    doc.link(ML, jmpY, jmpW, jmpH, { pageNumber: oddPageNum });

    // ODD PAGE: MONTHLY DATES & SIDEREAL PLANETARY TRANSITS
    painter.flushAndAddPage();
    drawContentPageChrome(
      doc,
      painter,
      oddPageNum,
      ui.headerSectionPrefix,
      ui.datesEyebrow,
      ui.headerBrand,
      report.firstNameUpper,
      ui.privateReportFooter,
      ui.datesTitleTemplate(m.monthName),
      ui.datesSubtitle
    );

    const boxW = (CW - 14) / 2;
    const boxH = 114;
    const boxY = 128;

    // Favourable dates card
    setFill(doc, COLORS.cardWarm);
    setDraw(doc, [229, 211, 184]);
    doc.setLineWidth(0.75);
    doc.roundedRect(ML, boxY, boxW, boxH, 7, 7, 'FD');
    painter.setStyle('sans', 'bold', 8, COLORS.eyebrowCrimson);
    painter.drawText(ui.favourableDatesHeading, ML + 16, boxY + 22);

    painter.setStyle('sans', 'bold', 13, COLORS.textDark);
    const favNumLines = painter.splitLines(m.favourableDatesFormatted, boxW - 32);
    painter.drawText(favNumLines, ML + 16, boxY + 46, { lineHeightPt: 15 });

    painter.setStyle('sans', 'normal', 8, [92, 70, 56]);
    const favDesc = painter.splitLines(ui.favourableDatesDesc, boxW - 32);
    painter.drawText(favDesc, ML + 16, boxY + 84, { lineHeightPt: 10.5 });

    // Caution dates card
    const cBoxX = ML + boxW + 14;
    setFill(doc, COLORS.cautionBg);
    setDraw(doc, COLORS.cautionBorder);
    doc.roundedRect(cBoxX, boxY, boxW, boxH, 7, 7, 'FD');
    painter.setStyle('sans', 'bold', 8, COLORS.eyebrowCrimson);
    painter.drawText(ui.cautionDatesHeading, cBoxX + 16, boxY + 22);

    painter.setStyle('sans', 'bold', 13, COLORS.textDark);
    painter.drawText(m.cautionAshtamaFormatted, cBoxX + 16, boxY + 42);

    painter.setStyle('sans', 'normal', 8, COLORS.textMuted);
    painter.drawText(ui.ashtamaChandraLabel, cBoxX + 16, boxY + 55);

    if (m.cautionDualFormatted) {
      painter.setStyle('sans', 'bold', 11.8, COLORS.textDark);
      painter.drawText(m.cautionDualFormatted, cBoxX + 16, boxY + 72);
      painter.setStyle('sans', 'normal', 7.8, COLORS.textMuted);
      painter.drawText(ui.dualCautionLabel, cBoxX + 16, boxY + 83);
    }

    painter.setStyle('sans', 'normal', 8, [92, 70, 56]);
    const cauDesc = painter.splitLines(ui.cautionDatesDesc, boxW - 32);
    painter.drawText(cauDesc, cBoxX + 16, m.cautionDualFormatted ? boxY + 96 : boxY + 84, {
      lineHeightPt: 10.2
    });

    // Sidereal planetary transits table
    painter.setStyle('serif', 'normal', 13.5, COLORS.textDark);
    painter.drawText(ui.siderealTransitsHeading, ML, 266);

    const tColX = [ML + 8, ML + 76, ML + 156, ML + 206, ML + 318, ML + 432];
    const tHeaders = [
      ui.colPlanet,
      ui.colRashi,
      ui.colHouse,
      ui.colEntered,
      ui.colExits,
      ui.colNextRashi
    ];
    let yt = 278;
    setFill(doc, COLORS.crimson);
    doc.rect(ML, yt, CW, 23, 'F');
    painter.setStyle('sans', 'bold', isEnglish ? 8.5 : 8, COLORS.white);
    tHeaders.forEach((h, i) => painter.drawText(h, tColX[i], yt + 15));
    yt += 23;

    const tRowH = m.transits.length >= 12 ? 22 : 24.5;
    m.transits.forEach((tr, tIdx) => {
      setFill(doc, tIdx % 2 === 1 ? COLORS.cardWarm : COLORS.ivoryBg);
      doc.rect(ML, yt, CW, tRowH, 'F');
      const rFontSize = isEnglish ? 8.5 : 8;
      painter.setStyle('sans', 'bold', rFontSize, COLORS.textDark);
      painter.drawText(tr.planet, tColX[0], yt + tRowH * 0.65);
      painter.setWeight('normal');
      painter.drawText(tr.rashi, tColX[1], yt + tRowH * 0.65);
      painter.drawText(tr.houseFormatted, tColX[2], yt + tRowH * 0.65);
      painter.drawText(tr.entered, tColX[3], yt + tRowH * 0.65);
      painter.drawText(tr.exits, tColX[4], yt + tRowH * 0.65);
      painter.drawText(tr.nextRashi, tColX[5], yt + tRowH * 0.65);
      yt += tRowH;
    });

    painter.setStyle('sans', 'normal', 8.3, [92, 70, 56]);
    painter.drawText(
      templates.rahuKetuInline(
        locale.ordinal(report.rahuTransitHouse),
        locale.ordinal(report.ketuTransitHouse)
      ),
      ML,
      yt + 20
    );
    painter.drawText(ui.muhurtaNote, ML, yt + 34);

    // WHAT THIS MEANS FOR YOU box
    const wmY = Math.max(yt + 56, 650);
    const wmH = 60;
    setFill(doc, COLORS.offerBg);
    setDraw(doc, [229, 211, 184]);
    doc.roundedRect(ML, wmY, CW, wmH, 7, 7, 'FD');

    painter.setStyle('sans', 'bold', 8, COLORS.eyebrowCrimson);
    painter.drawText(ui.whatThisMeansHeading, ML + 16, wmY + 20);

    painter.setStyle('sans', 'normal', isEnglish ? 9.5 : 8.9, COLORS.textDark);
    const wmLines = painter.splitLines(m.whatThisMeansForYou, CW - 32);
    painter.drawText(wmLines, ML + 16, wmY + 37, { lineHeightPt: 11.5 });
  });

  // =========================================================================
  // PAGE 30: THE MAJOR SHIFTS (30 / 35)
  // =========================================================================
  painter.flushAndAddPage();
  drawContentPageChrome(
    doc,
    painter,
    30,
    ui.headerSectionPrefix,
    ui.page30Eyebrow,
    ui.headerBrand,
    report.firstNameUpper,
    ui.privateReportFooter,
    ui.page30Title,
    templates.page30Subtitle(report.lagna.d1Rashi)
  );

  const msColX = [ML + 10, ML + 88, ML + 180, ML + 252, ML + 356];
  const msHeaders = [
    ui.colPlanet,
    ui.colRashiEntered,
    ui.colD1House,
    ui.colDateIst,
    ui.colFocus
  ];
  let y30 = 128;
  setFill(doc, COLORS.crimson);
  doc.rect(ML, y30, CW, 24, 'F');
  painter.setStyle('sans', 'bold', isEnglish ? 8.5 : 7.8, COLORS.white);
  msHeaders.forEach((h, i) => painter.drawText(h, msColX[i], y30 + 15));
  y30 += 24;

  report.majorShifts.forEach((sh, idx) => {
    const rH = 44;
    setFill(doc, idx % 2 === 1 ? COLORS.cardWarm : COLORS.ivoryBg);
    doc.rect(ML, y30, CW, rH, 'F');
    painter.setStyle('sans', 'bold', 8.8, COLORS.textDark);
    painter.drawText(sh.planet, msColX[0], y30 + 25);
    painter.setWeight('normal');
    painter.drawText(sh.rashiEntered, msColX[1], y30 + 25);
    painter.drawText(sh.d1HouseOrdinal, msColX[2], y30 + 25);
    painter.drawText(sh.dateIst, msColX[3], y30 + 25);

    painter.setSize(8.4);
    const focusLines = painter.splitLines(sh.focus, CW - 366);
    painter.drawText(focusLines, msColX[4], focusLines.length >= 2 ? y30 + 18 : y30 + 25, {
      lineHeightPt: 10.8
    });
    y30 += rH;
  });

  // MEAN RAHU & KETU box
  const rkY = 398;
  setFill(doc, COLORS.ivoryBg);
  setDraw(doc, COLORS.cardBorder);
  doc.setLineWidth(0.75);
  doc.roundedRect(ML, rkY, CW, 94, 7, 7, 'FD');
  painter.setStyle('sans', 'bold', 8, COLORS.eyebrowCrimson);
  painter.drawText(ui.meanRahuKetuHeading, ML + 16, rkY + 22);
  painter.setStyle('sans', 'normal', isEnglish ? 9.5 : 8.8, COLORS.textDark);
  const rkLines = painter.splitLines(
    templates.meanRahuKetuParagraph(
      locale.ordinal(report.rahuTransitHouse),
      locale.ordinal(report.ketuTransitHouse)
    ),
    CW - 32
  );
  painter.drawText(rkLines, ML + 16, rkY + 40, { lineHeightPt: 12 });

  // HOW TO READ THE MONTHLY TABLES box
  const hrY = 508;
  setFill(doc, COLORS.cardWarm);
  setDraw(doc, [229, 211, 184]);
  doc.roundedRect(ML, hrY, CW, 94, 7, 7, 'FD');
  painter.setStyle('sans', 'bold', 8, COLORS.eyebrowCrimson);
  painter.drawText(ui.howToReadHeading, ML + 16, hrY + 22);
  painter.setStyle('sans', 'normal', isEnglish ? 9.5 : 8.8, COLORS.textDark);
  const hrLines = painter.splitLines(
    templates.howToReadTablesParagraph(report.lagna.d1Rashi),
    CW - 32
  );
  painter.drawText(hrLines, ML + 16, hrY + 40, { lineHeightPt: 12 });

  drawOfferStrip(
    doc,
    painter,
    732,
    ui.offerBadge,
    ui.offerPage30Text,
    ui.offerPage30Btn,
    whatsappUrl
  );

  // =========================================================================
  // PAGES 31–34: CHANDRA GOCHAR (3 MONTHS PER PAGE)
  // =========================================================================
  [0, 3, 6, 9].forEach((startIdx, groupIdx) => {
    const pageNum = 31 + groupIdx;
    painter.flushAndAddPage();
    drawContentPageChrome(
      doc,
      painter,
      pageNum,
      ui.headerSectionPrefix,
      ui.chandraEyebrow,
      ui.headerBrand,
      report.firstNameUpper,
      ui.privateReportFooter,
      ui.chandraTitle,
      ui.chandraSubtitle
    );

    const colW = (CW - 24) / 3;
    const slice = CHANDRA_GOCHAR_2027.slice(startIdx, startIdx + 3);
    slice.forEach((cg, cIdx) => {
      const cx = ML + cIdx * (colW + 12);
      let cy = 142;

      const localizedMonthTitle = locale.months[cg.monthIndex - 1] || cg.monthName;
      const localizedStartRashi = locale.rashis[cg.startsInRashiIndex] || cg.startsInRashi;

      painter.setStyle('sans', 'bold', 8.5, COLORS.eyebrowCrimson);
      painter.drawText(
        isEnglish ? localizedMonthTitle.toUpperCase() : localizedMonthTitle,
        cx,
        cy
      );

      painter.setStyle('sans', 'normal', 8.3, [70, 49, 38]);
      painter.drawText(ui.startsInTemplate(localizedStartRashi), cx, cy + 16);

      cy += 28;
      setFill(doc, COLORS.crimson);
      doc.rect(cx, cy, colW, 24, 'F');
      painter.setStyle('sans', 'bold', isEnglish ? 8.5 : 7.8, COLORS.white);
      painter.drawText(ui.colEntersIst, cx + 8, cy + 15);
      painter.drawText(ui.colRashi, cx + colW * 0.56, cy + 15);
      cy += 24;

      cg.entries.forEach((entry, eIdx) => {
        const erH = 26;
        setFill(doc, eIdx % 2 === 1 ? COLORS.cardWarm : COLORS.ivoryBg);
        doc.rect(cx, cy, colW, erH, 'F');
        painter.setStyle('sans', 'bold', isEnglish ? 8.5 : 7.8, COLORS.textDark);
        painter.drawText(translateTransitDate(entry.entered, report.language), cx + 8, cy + 16);
        painter.setWeight('normal');
        painter.drawText(
          locale.rashis[entry.rashiIndex] || entry.rashi,
          cx + colW * 0.56,
          cy + 16
        );
        cy += erH;
      });
    });

    painter.setStyle('sans', 'normal', 8.5, [70, 49, 38]);
    const cgFootLines = painter.splitLines(
      templates.chandraGocharFootnote(
        report.nakshatraName,
        locale.rashis[report.moon.d1RashiIndex]
      ),
      CW
    );
    painter.drawText(cgFootLines, ML, 610, { lineHeightPt: 11.5 });
  });

  // =========================================================================
  // PAGE 35: PERSONAL CONSULTATION CLOSING PAGE (35 / 35)
  // =========================================================================
  painter.flushAndAddPage();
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

  painter.setStyle('sans', 'bold', 8.5, COLORS.amberLight);
  painter.drawText(ui.closingTopRight, PAGE_W - 42, 57, { align: 'right' });

  setDraw(doc, COLORS.coverRule);
  doc.setLineWidth(0.75);
  doc.line(42, 98, PAGE_W - 42, 98);

  drawChakra(doc, 512, 226, 82);

  painter.setStyle('sans', 'bold', 8.5, COLORS.amberMuted);
  painter.drawText(ui.closingEyebrow, 42, 138);

  painter.setStyle('serif', 'normal', isEnglish ? 31 : 27, COLORS.white);
  painter.drawText(ui.closingHeadline1, 42, 178);
  painter.drawText(ui.closingHeadline2, 42, 214);

  painter.setStyle('sans', 'normal', 9.6, [226, 211, 194]);
  const cSub = painter.splitLines(ui.closingSubtitle, 355);
  painter.drawText(cSub, 42, 248, { lineHeightPt: 13.5 });

  // 15% OFF Frosted Cream Card
  setFill(doc, COLORS.creamOfferHero);
  doc.roundedRect(42, 330, 511, 118, 9, 9, 'F');
  setFill(doc, COLORS.amberBar);
  doc.rect(42, 330, 4, 118, 'F');

  painter.setStyle('serif', 'normal', 34, COLORS.textDark);
  painter.drawText('15% OFF', 60, 400);

  setDraw(doc, [223, 201, 183]);
  doc.setLineWidth(0.75);
  doc.line(228, 355, 228, 424);

  painter.setStyle('sans', 'bold', 8.2, COLORS.eyebrowCrimson);
  painter.drawText(ui.closingOfferBadge, 244, 376);

  painter.setStyle('sans', 'bold', 9.6, COLORS.textDark);
  const offLines = painter.splitLines(ui.closingOfferSub, 296);
  painter.drawText(offLines, 244, 396, { lineHeightPt: 13 });

  // 3 Discussion rows
  let yr = 482;
  setDraw(doc, COLORS.coverRule);
  doc.line(42, yr, PAGE_W - 42, yr);
  ui.closingRows.forEach((cr) => {
    painter.setStyle('sans', 'bold', 9.5, COLORS.white);
    if (painter.measureWidth(cr[0]) > 144) {
      painter.setSize(8.5);
    }
    painter.drawText(cr[0], 42, yr + 23);

    painter.setStyle('sans', 'normal', 9.4, [216, 197, 178]);
    if (painter.measureWidth(cr[1]) > 345) {
      painter.setSize(8.5);
    }
    painter.drawText(cr[1], 196, yr + 23);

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
  painter.setStyle('sans', 'bold', 9.5, COLORS.textDark);
  if (painter.measureWidth(ui.closingWhatsappBtn) > wBtnW - 48) {
    painter.setSize(8.3);
  }
  painter.drawText(ui.closingWhatsappBtn, wBtnX + 14, wBtnY + 26);
  setFill(doc, COLORS.textDark);
  doc.circle(wBtnX + wBtnW - 20, wBtnY + wBtnH / 2, 8.5, 'F');
  painter.setStyle('sans', 'bold', 9, COLORS.amberBtn);
  painter.drawText('→', wBtnX + wBtnW - 20, wBtnY + wBtnH / 2 + 3, { align: 'center' });
  doc.link(wBtnX, wBtnY, wBtnW, wBtnH, { url: whatsappUrl });

  const oBtnX = 336;
  const oBtnY = 626;
  const oBtnW = 217;
  const oBtnH = 44;
  setFill(doc, COLORS.crimson);
  doc.roundedRect(oBtnX, oBtnY, oBtnW, oBtnH, 7, 7, 'F');
  painter.setStyle('sans', 'bold', 9.5, COLORS.white);
  if (painter.measureWidth(ui.closingOptionsBtn) > oBtnW - 46) {
    painter.setSize(8.3);
  }
  painter.drawText(ui.closingOptionsBtn, oBtnX + 14, oBtnY + 26);
  setFill(doc, COLORS.white);
  doc.circle(oBtnX + oBtnW - 19, oBtnY + oBtnH / 2, 8.5, 'F');
  painter.setStyle('sans', 'bold', 9, COLORS.crimson);
  painter.drawText('→', oBtnX + oBtnW - 19, oBtnY + oBtnH / 2 + 3, { align: 'center' });
  doc.link(oBtnX, oBtnY, oBtnW, oBtnH, { url: bookingUrl });

  painter.setStyle('sans', 'normal', 8.4, [203, 183, 163]);
  const note35 = painter.splitLines(templates.closingWhatsappNote(report.referenceCode), 511);
  painter.drawText(note35, 42, 692, { lineHeightPt: 11.5 });

  setDraw(doc, COLORS.coverRule);
  doc.line(42, 778, PAGE_W - 42, 778);
  painter.setStyle('sans', 'normal', 8.5, [203, 183, 163]);
  painter.drawText(ui.closingFooterBrand, 42, 799);
  painter.setColor(COLORS.amberMuted);
  painter.drawText('35 / 35', PAGE_W - 42, 799, { align: 'right' });

  // Flush Page 35 HarfBuzz text overlay before returning PDF blob
  painter.flushPageOverlay();

  return doc.output('blob');
}
