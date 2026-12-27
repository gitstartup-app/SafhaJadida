import type { Locale } from "@/i18n";
import { en } from "@/i18n/en";
import { ar } from "@/i18n/ar";
import { drawText } from "@/spike/three/canvasText";
import { FONT_AR_DISPLAY, FONT_AR_SANS, FONT_EN_SANS } from "@/spike/three/fonts";

const WIDTH = 1280;
const HEIGHT = 800;

export function paintLegacyPortal(locale: Locale): HTMLCanvasElement {
  const canvas = createCanvas();
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  const copy = locale === "ar" ? ar.transformation.specimens.ar.before : en.transformation.specimens.en.before;
  const rtl = locale === "ar";
  const sans = rtl ? FONT_AR_SANS : "Arial, Helvetica, sans-serif";
  const dir = rtl ? "rtl" : "ltr";
  const startX = rtl ? WIDTH - 28 : 28;
  ctx.fillStyle = "#e7e6e1";
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  ctx.fillStyle = "#233142";
  ctx.fillRect(0, 0, WIDTH, 42);
  drawText(ctx, {
    text: copy.institutionName,
    x: startX,
    y: 27,
    font: `700 16px ${sans}`,
    color: "#c7d0d9",
    direction: dir,
  });

  ctx.fillStyle = "#d6d9dd";
  ctx.fillRect(0, 42, WIDTH, 64);
  drawText(ctx, {
    text: copy.navRow1.join("  ·  "),
    x: startX,
    y: 68,
    font: `700 13px ${sans}`,
    color: "#1f2933",
    direction: dir,
    maxWidth: WIDTH - 56,
  });
  drawText(ctx, {
    text: copy.navRow2.join("  ·  "),
    x: startX,
    y: 90,
    font: `400 12px ${sans}`,
    color: "#4a5562",
    direction: dir,
    maxWidth: WIDTH - 56,
  });

  ctx.fillStyle = "#f4f1c8";
  ctx.fillRect(0, 106, WIDTH, 32);
  ctx.fillStyle = "#9e2a2b";
  ctx.fillRect(rtl ? WIDTH - 86 : 12, 112, 74, 20);
  drawText(ctx, {
    text: copy.tickerLabel,
    x: rtl ? WIDTH - 24 : 22,
    y: 127,
    font: `700 11px ${sans}`,
    color: "#ffffff",
    direction: dir,
  });
  drawText(ctx, {
    text: copy.tickerText,
    x: rtl ? WIDTH - 100 : 98,
    y: 127,
    font: `400 12px ${sans}`,
    color: "#4c4213",
    direction: dir,
    maxWidth: WIDTH - 130,
  });

  ctx.fillStyle = "#36495c";
  ctx.fillRect(28, 156, 820, 210);
  drawText(ctx, {
    text: copy.badge,
    x: rtl ? 820 : 48,
    y: 184,
    font: `400 12px ${sans}`,
    color: "#b7c4d1",
    direction: dir,
  });
  drawText(ctx, {
    text: copy.headline,
    x: rtl ? 820 : 48,
    y: 222,
    font: `700 26px ${sans}`,
    color: "#ffffff",
    direction: dir,
    maxWidth: 760,
    lineHeight: 32,
    maxLines: 2,
  });
  drawText(ctx, {
    text: copy.subtext,
    x: rtl ? 820 : 48,
    y: 292,
    font: `400 14px ${sans}`,
    color: "#d7dfe7",
    direction: dir,
    maxWidth: 760,
    lineHeight: 20,
    maxLines: 3,
  });
  ctx.strokeStyle = "#8da0b3";
  ctx.strokeRect(rtl ? 620 : 48, 328, 200, 24);
  drawText(ctx, {
    text: copy.buriedCta,
    x: rtl ? 808 : 58,
    y: 345,
    font: `400 12px ${sans}`,
    color: "#e2e8ee",
    direction: dir,
  });

  ctx.fillStyle = "#f3f3f0";
  ctx.fillRect(28, 384, 820, 150);
  drawText(ctx, {
    text: copy.announcementTitle,
    x: rtl ? 820 : 48,
    y: 414,
    font: `700 13px ${sans}`,
    color: "#3a4654",
    direction: dir,
  });
  drawText(ctx, {
    text: copy.announcementBody,
    x: rtl ? 820 : 48,
    y: 446,
    font: `400 14px ${sans}`,
    color: "#4f5964",
    direction: dir,
    maxWidth: 760,
    lineHeight: 20,
    maxLines: 4,
  });

  ctx.fillStyle = "#efefe9";
  ctx.fillRect(868, 156, 384, 378);
  drawText(ctx, {
    text: copy.sidebarTitle,
    x: rtl ? 1224 : 888,
    y: 186,
    font: `700 13px ${sans}`,
    color: "#2b3947",
    direction: dir,
  });
  copy.sidebarLinks.forEach((link, index) => {
    drawText(ctx, {
      text: link,
      x: 888,
      y: 226 + index * 36,
      font: "400 13px Arial, Helvetica, sans-serif",
      color: "#28507a",
      direction: "ltr",
      maxWidth: 340,
    });
  });
  drawText(ctx, {
    text: copy.footerNote,
    x: rtl ? 1224 : 888,
    y: 500,
    font: `400 12px ${sans}`,
    color: "#6d7680",
    direction: dir,
    maxWidth: 340,
    lineHeight: 16,
    maxLines: 3,
  });

  ctx.fillStyle = "#d6d9dd";
  ctx.fillRect(0, 752, WIDTH, 48);
  drawText(ctx, {
    text: copy.topUtility.join("   "),
    x: startX,
    y: 782,
    font: `400 12px ${sans}`,
    color: "#4a5562",
    direction: dir,
  });
  return canvas;
}

export function paintRenovatedPlatform(locale: Locale): HTMLCanvasElement {
  const canvas = createCanvas();
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  const copy = locale === "ar" ? ar.transformation.specimens.ar.after : en.transformation.specimens.en.after;
  const rtl = locale === "ar";
  const sans = rtl ? FONT_AR_SANS : FONT_EN_SANS;
  const display = rtl ? FONT_AR_DISPLAY : FONT_EN_SANS;
  const dir = rtl ? "rtl" : "ltr";
  const startX = rtl ? WIDTH - 40 : 40;

  ctx.fillStyle = "#f8f3e6";
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  ctx.fillStyle = "#fbf8f0";
  ctx.fillRect(0, 0, WIDTH, 72);
  ctx.fillStyle = "#0b6655";
  ctx.fillRect(rtl ? WIDTH - 58 : 40, 26, 18, 18);
  ctx.fillStyle = "#c9a227";
  ctx.fillRect(rtl ? WIDTH - 50 : 48, 26, 2, 18);
  drawText(ctx, {
    text: copy.institutionName,
    x: rtl ? WIDTH - 72 : 70,
    y: 42,
    font: `600 20px ${display}`,
    color: "#14202b",
    direction: dir,
  });
  drawText(ctx, {
    text: copy.navLinks.join("    "),
    x: rtl ? 280 : WIDTH - 280,
    y: 42,
    font: `500 14px ${sans}`,
    color: "rgba(20,32,43,0.74)",
    direction: dir,
    align: rtl ? "left" : "right",
  });
  ctx.fillStyle = "#0b6655";
  roundRect(ctx, rtl ? 40 : WIDTH - 168, 20, 128, 32, 2);
  ctx.fill();
  drawText(ctx, {
    text: copy.navCta,
    x: rtl ? 104 : WIDTH - 104,
    y: 41,
    font: `600 13px ${sans}`,
    color: "#f8f3e6",
    align: "center",
    direction: dir,
  });

  ctx.fillStyle = "#c9a227";
  ctx.fillRect(rtl ? WIDTH - 68 : 40, 112, 28, 1);
  drawText(ctx, {
    text: copy.eyebrow,
    x: rtl ? WIDTH - 80 : 80,
    y: 118,
    font: `600 13px ${sans}`,
    color: "#0b6655",
    direction: dir,
  });

  drawText(ctx, {
    text: `${copy.headlineStart}${copy.headlineAccent}`,
    x: startX,
    y: 176,
    font: `500 40px ${display}`,
    color: "#14202b",
    direction: dir,
    maxWidth: 700,
    lineHeight: 48,
    maxLines: 2,
  });
  drawText(ctx, {
    text: copy.subtext,
    x: startX,
    y: 286,
    font: `400 16px ${sans}`,
    color: "rgba(20,32,43,0.74)",
    direction: dir,
    maxWidth: 680,
    lineHeight: 24,
    maxLines: 4,
  });

  ctx.fillStyle = "#0b6655";
  roundRect(ctx, rtl ? WIDTH - 280 : 40, 400, 240, 40, 2);
  ctx.fill();
  drawText(ctx, {
    text: copy.primaryCta,
    x: rtl ? WIDTH - 160 : 160,
    y: 426,
    font: `600 14px ${sans}`,
    color: "#f8f3e6",
    align: "center",
    direction: dir,
  });

  paintFactCard(ctx, {
    x: rtl ? 40 : 780,
    y: 112,
    w: 460,
    h: 118,
    label: copy.deadlineLabel,
    value: copy.deadlineValue,
    sub: copy.deadlineSub,
    dark: false,
    rtl,
    sans,
  });
  paintFactCard(ctx, {
    x: rtl ? 40 : 780,
    y: 246,
    w: 460,
    h: 118,
    label: copy.scholarshipLabel,
    value: copy.scholarshipValue,
    sub: copy.scholarshipSub,
    dark: true,
    rtl,
    sans,
  });

  ctx.fillStyle = "#fbf8f0";
  ctx.strokeStyle = "rgba(20,32,43,0.14)";
  ctx.fillRect(rtl ? 40 : 780, 380, 460, 280);
  ctx.strokeRect(rtl ? 40.5 : 780.5, 380.5, 459, 279);
  drawText(ctx, {
    text: copy.programmesLabel,
    x: rtl ? 476 : 804,
    y: 410,
    font: `600 12px ${sans}`,
    color: "#c9a227",
    direction: dir,
    maxWidth: 412,
  });
  copy.programmes.forEach((programme, index) => {
    const y = 448 + index * 64;
    drawText(ctx, {
      text: programme.title,
      x: rtl ? 476 : 804,
      y,
      font: `600 16px ${sans}`,
      color: "#14202b",
      direction: dir,
      maxWidth: 320,
    });
    drawText(ctx, {
      text: programme.degree,
      x: rtl ? 476 : 804,
      y: y + 22,
      font: `400 13px ${sans}`,
      color: "rgba(20,32,43,0.54)",
      direction: dir,
    });
    drawText(ctx, {
      text: programme.code,
      x: rtl ? 64 : 1208,
      y,
      font: `600 13px ${sans}`,
      color: "#0b6655",
      direction: "ltr",
      align: rtl ? "left" : "right",
    });
  });

  ctx.fillStyle = "#084f42";
  ctx.fillRect(0, 736, WIDTH, 64);
  drawText(ctx, {
    text:
      locale === "ar"
        ? "حقيقة منظّمة للوكيل: الموعد النهائي 15 مايو 2027 · المصدر ظاهر"
        : "Structured fact for the agent: deadline 15 May 2027 · source visible",
    x: startX,
    y: 774,
    font: `500 16px ${sans}`,
    color: "#f8f3e6",
    direction: dir,
  });

  return canvas;
}

function paintFactCard(
  ctx: CanvasRenderingContext2D,
  card: {
    x: number;
    y: number;
    w: number;
    h: number;
    label: string;
    value: string;
    sub: string;
    dark: boolean;
    rtl: boolean;
    sans: string;
  },
): void {
  ctx.fillStyle = card.dark ? "#084f42" : "#fbf8f0";
  ctx.fillRect(card.x, card.y, card.w, card.h);
  ctx.strokeStyle = card.dark ? "#0b6655" : "rgba(20,32,43,0.28)";
  ctx.strokeRect(card.x + 0.5, card.y + 0.5, card.w - 1, card.h - 1);
  const textX = card.rtl ? card.x + card.w - 20 : card.x + 20;
  drawText(ctx, {
    text: card.label,
    x: textX,
    y: card.y + 28,
    font: `600 12px ${card.sans}`,
    color: card.dark ? "#7fd8c2" : "rgba(20,32,43,0.54)",
    direction: card.rtl ? "rtl" : "ltr",
  });
  drawText(ctx, {
    text: card.value,
    x: textX,
    y: card.y + 62,
    font: `600 24px ${card.sans}`,
    color: card.dark ? "#f8f3e6" : "#084f42",
    direction: card.rtl ? "rtl" : "ltr",
  });
  drawText(ctx, {
    text: card.sub,
    x: textX,
    y: card.y + 92,
    font: `400 13px ${card.sans}`,
    color: card.dark ? "rgba(248,243,230,0.76)" : "rgba(20,32,43,0.74)",
    direction: card.rtl ? "rtl" : "ltr",
  });
}

function createCanvas(): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  return canvas;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
