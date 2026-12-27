import type { Locale } from "@/i18n";
import { ar } from "@/i18n/ar";
import { en } from "@/i18n/en";
import { drawText } from "@/spike/three/canvasText";
import { FONT_AR_DISPLAY, FONT_AR_SANS, FONT_EN_SANS } from "@/spike/three/fonts";
import { MBA_SPECIMEN } from "@/experience/facts";

export function paintLegacyFace(locale: Locale): HTMLCanvasElement {
  const canvas = makeCanvas(1024, 680);
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  const copy = locale === "ar" ? ar.transformation.specimens.ar.before : en.transformation.specimens.en.before;
  const rtl = locale === "ar";
  const sans = rtl ? FONT_AR_SANS : "Arial, Helvetica, sans-serif";
  const dir = rtl ? "rtl" : "ltr";
  const x = rtl ? 996 : 28;

  ctx.fillStyle = "#d9d6cf";
  ctx.fillRect(0, 0, 1024, 680);
  ctx.fillStyle = "#233142";
  ctx.fillRect(0, 0, 1024, 46);
  drawText(ctx, { text: copy.institutionName, x, y: 30, font: `700 18px ${sans}`, color: "#d5dee6", direction: dir });
  ctx.fillStyle = "#c5c9ce";
  ctx.fillRect(0, 46, 1024, 70);
  drawText(ctx, {
    text: copy.navRow1.join(" · "),
    x,
    y: 74,
    font: `700 13px ${sans}`,
    color: "#1f2933",
    direction: dir,
    maxWidth: 960,
  });
  drawText(ctx, {
    text: copy.navRow2.join(" · "),
    x,
    y: 98,
    font: `400 12px ${sans}`,
    color: "#4a5562",
    direction: dir,
    maxWidth: 960,
  });
  ctx.fillStyle = "#efe7a8";
  ctx.fillRect(0, 116, 1024, 28);
  drawText(ctx, { text: copy.tickerText, x, y: 136, font: `400 12px ${sans}`, color: "#4c4213", direction: dir, maxWidth: 960 });
  ctx.fillStyle = "#36495c";
  ctx.fillRect(28, 164, 620, 210);
  drawText(ctx, { text: copy.headline, x: rtl ? 624 : 48, y: 214, font: `700 24px ${sans}`, color: "#fff", direction: dir, maxWidth: 560, lineHeight: 30, maxLines: 2 });
  drawText(ctx, { text: copy.subtext, x: rtl ? 624 : 48, y: 286, font: `400 14px ${sans}`, color: "#d7dfe7", direction: dir, maxWidth: 560, lineHeight: 20, maxLines: 3 });
  ctx.fillStyle = "#efefe9";
  ctx.fillRect(668, 164, 328, 210);
  drawText(ctx, { text: copy.sidebarTitle, x: rtl ? 972 : 688, y: 194, font: `700 13px ${sans}`, color: "#2b3947", direction: dir });
  copy.sidebarLinks.forEach((link, i) => {
    drawText(ctx, {
      text: `PDF  ${link}`,
      x: rtl ? 972 : 688,
      y: 230 + i * 28,
      font: `400 13px ${sans}`,
      color: "#28507a",
      direction: dir,
      maxWidth: 288,
    });
  });
  ctx.fillStyle = "#f3f3f0";
  ctx.fillRect(28, 394, 968, 150);
  drawText(ctx, { text: copy.announcementTitle, x, y: 426, font: `700 14px ${sans}`, color: "#3a4654", direction: dir });
  drawText(ctx, { text: copy.announcementBody, x, y: 458, font: `400 14px ${sans}`, color: "#4f5964", direction: dir, maxWidth: 920, lineHeight: 20, maxLines: 3 });
  drawText(ctx, { text: copy.footerNote, x, y: 640, font: `400 12px ${sans}`, color: "#6d7680", direction: dir });
  return canvas;
}

export function paintRenovatedFace(locale: Locale): HTMLCanvasElement {
  const canvas = makeCanvas(1024, 680);
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  const copy = locale === "ar" ? ar.transformation.specimens.ar.after : en.transformation.specimens.en.after;
  const rtl = locale === "ar";
  const sans = rtl ? FONT_AR_SANS : FONT_EN_SANS;
  const display = rtl ? FONT_AR_DISPLAY : FONT_EN_SANS;
  const dir = rtl ? "rtl" : "ltr";
  const x = rtl ? 984 : 40;

  ctx.fillStyle = "#f8f3e6";
  ctx.fillRect(0, 0, 1024, 680);
  ctx.fillStyle = "#fbf8f0";
  ctx.fillRect(0, 0, 1024, 64);
  drawText(ctx, { text: copy.institutionName, x, y: 40, font: `600 22px ${display}`, color: "#14202b", direction: dir });
  drawText(ctx, { text: copy.navCta, x: rtl ? 40 : 984, y: 40, font: `600 14px ${sans}`, color: "#0b6655", direction: dir, align: rtl ? "left" : "right" });
  drawText(ctx, { text: copy.eyebrow, x, y: 108, font: `600 13px ${sans}`, color: "#0b6655", direction: dir });
  drawText(ctx, {
    text: `${copy.headlineStart}${copy.headlineAccent}`,
    x,
    y: 158,
    font: `500 34px ${display}`,
    color: "#14202b",
    direction: dir,
    maxWidth: 560,
    lineHeight: 40,
    maxLines: 2,
  });
  drawText(ctx, { text: copy.subtext, x, y: 250, font: `400 15px ${sans}`, color: "rgba(20,32,43,0.74)", direction: dir, maxWidth: 540, lineHeight: 22, maxLines: 3 });
  paintCard(ctx, rtl ? 40 : 620, 108, 364, 120, copy.deadlineLabel, copy.deadlineValue, copy.deadlineSub, false, rtl, sans);
  paintCard(ctx, rtl ? 40 : 620, 244, 364, 120, copy.scholarshipLabel, copy.scholarshipValue, copy.scholarshipSub, true, rtl, sans);
  ctx.fillStyle = "#fbf8f0";
  ctx.fillRect(rtl ? 40 : 620, 380, 364, 200);
  copy.programmes.forEach((programme, i) => {
    drawText(ctx, {
      text: programme.title,
      x: rtl ? 380 : 640,
      y: 416 + i * 52,
      font: `600 15px ${sans}`,
      color: "#14202b",
      direction: dir,
      maxWidth: 300,
    });
  });
  ctx.fillStyle = "#084f42";
  ctx.fillRect(0, 616, 1024, 64);
  const fact = locale === "ar" ? MBA_SPECIMEN.amountAr : MBA_SPECIMEN.amountEn;
  drawText(ctx, { text: fact, x, y: 654, font: `500 16px ${sans}`, color: "#f8f3e6", direction: dir });
  return canvas;
}

export function paintPdfBadge(): HTMLCanvasElement {
  const canvas = makeCanvas(256, 320);
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  ctx.fillStyle = "#9e2a2b";
  ctx.fillRect(0, 0, 256, 320);
  ctx.fillStyle = "#f8f3e6";
  ctx.fillRect(28, 36, 200, 248);
  ctx.fillStyle = "#9e2a2b";
  ctx.font = "700 64px Arial, Helvetica, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("PDF", 128, 180);
  return canvas;
}

export function paintFactCard(locale: Locale): HTMLCanvasElement {
  const canvas = makeCanvas(640, 360);
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  const rtl = locale === "ar";
  const sans = rtl ? FONT_AR_SANS : FONT_EN_SANS;
  const dir = rtl ? "rtl" : "ltr";
  const x = rtl ? 600 : 36;
  ctx.fillStyle = "#fbf8f0";
  ctx.fillRect(0, 0, 640, 360);
  ctx.strokeStyle = "#0b6655";
  ctx.strokeRect(8, 8, 624, 344);
  const lines = rtl
    ? [MBA_SPECIMEN.institutionAr, MBA_SPECIMEN.programmeAr, MBA_SPECIMEN.amountAr, MBA_SPECIMEN.vatAr, MBA_SPECIMEN.yearAr, MBA_SPECIMEN.sourceAr]
    : [MBA_SPECIMEN.institutionEn, MBA_SPECIMEN.programmeEn, MBA_SPECIMEN.amountEn, MBA_SPECIMEN.vatEn, MBA_SPECIMEN.yearEn, MBA_SPECIMEN.sourceEn];
  lines.forEach((line, i) => {
    drawText(ctx, {
      text: line,
      x,
      y: 58 + i * 46,
      font: `${i === 2 ? 600 : 500} ${i === 2 ? 26 : 18}px ${sans}`,
      color: i === 2 ? "#084f42" : "#14202b",
      direction: dir,
    });
  });
  return canvas;
}

function paintCard(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  label: string,
  value: string,
  sub: string,
  dark: boolean,
  rtl: boolean,
  sans: string,
): void {
  ctx.fillStyle = dark ? "#084f42" : "#fbf8f0";
  ctx.fillRect(x, y, w, h);
  const tx = rtl ? x + w - 16 : x + 16;
  drawText(ctx, { text: label, x: tx, y: y + 28, font: `600 12px ${sans}`, color: dark ? "#7fd8c2" : "rgba(20,32,43,0.54)", direction: rtl ? "rtl" : "ltr" });
  drawText(ctx, { text: value, x: tx, y: y + 62, font: `600 22px ${sans}`, color: dark ? "#f8f3e6" : "#084f42", direction: rtl ? "rtl" : "ltr" });
  drawText(ctx, { text: sub, x: tx, y: y + 92, font: `400 13px ${sans}`, color: dark ? "rgba(248,243,230,0.76)" : "rgba(20,32,43,0.74)", direction: rtl ? "rtl" : "ltr" });
}

function makeCanvas(width: number, height: number): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
}
