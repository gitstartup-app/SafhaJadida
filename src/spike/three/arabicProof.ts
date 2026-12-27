import { drawText, drawUnshapedArabic } from "@/spike/three/canvasText";
import { FONT_AR_DISPLAY, FONT_AR_SANS, FONT_EN_SANS } from "@/spike/three/fonts";

export const ARABIC_PROOF_SAMPLES = {
  joining: "بسم الله الرحمن الرحيم، جامعة الخليج تفتح باب القبول.",
  lamAlef: "لا يوجد برنامج بلا رسوم معلنة، ولا موعد بلا مصدر.",
  punctuation: "هل الرسوم واضحة؟ نعم، مع المصدر؛ والضريبة للعام الحالي.",
  mixed: "Safha Jadida — صفحة جديدة | AI-native 2027 · 15 مايو",
  rtlSentence: "العربية بجودة كاملة. والإنجليزية لفريق العمل.",
} as const;

export function paintArabicProofCanvas(canvas: HTMLCanvasElement): void {
  const width = 1200;
  const height = 860;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = "#f8f3e6";
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "#0b6655";
  ctx.fillRect(0, 0, 8, height);

  drawText(ctx, {
    text: "Arabic canvas proof · IBM Plex Sans Arabic + Amiri",
    x: 36,
    y: 42,
    font: `600 16px ${FONT_EN_SANS}`,
    color: "#0b6655",
  });

  drawText(ctx, {
    text: "إثبات الرسم على اللوحة بخطوط الموقع الفعلية",
    x: width - 36,
    y: 78,
    font: `700 28px ${FONT_AR_DISPLAY}`,
    color: "#14202b",
    direction: "rtl",
  });

  const rows: Array<{ label: string; sample: string; display?: boolean }> = [
    { label: "Letter joining / shaping", sample: ARABIC_PROOF_SAMPLES.joining },
    { label: "Lam-alef and connected forms", sample: ARABIC_PROOF_SAMPLES.lamAlef },
    { label: "Punctuation ؟ ، ؛", sample: ARABIC_PROOF_SAMPLES.punctuation },
    { label: "Mixed Latin + Arabic", sample: ARABIC_PROOF_SAMPLES.mixed },
    { label: "RTL sentence, Amiri display", sample: ARABIC_PROOF_SAMPLES.rtlSentence, display: true },
  ];

  rows.forEach((row, index) => {
    const top = 118 + index * 108;
    ctx.fillStyle = "#fbf8f0";
    ctx.fillRect(36, top, width - 72, 92);
    ctx.strokeStyle = "rgba(20,32,43,0.14)";
    ctx.strokeRect(36.5, top + 0.5, width - 73, 91);

    drawText(ctx, {
      text: row.label,
      x: 52,
      y: top + 24,
      font: `500 13px ${FONT_EN_SANS}`,
      color: "rgba(20,32,43,0.54)",
    });

    drawText(ctx, {
      text: row.sample,
      x: width - 52,
      y: top + 62,
      font: row.display ? `700 28px ${FONT_AR_DISPLAY}` : `500 26px ${FONT_AR_SANS}`,
      color: "#14202b",
      direction: "rtl",
      maxWidth: width - 120,
    });
  });

  const compareTop = 668;
  drawText(ctx, {
    text: "Shaped browser canvas vs isolated unjoined letters",
    x: 36,
    y: compareTop,
    font: `500 13px ${FONT_EN_SANS}`,
    color: "rgba(20,32,43,0.54)",
  });

  ctx.fillStyle = "#084f42";
  ctx.fillRect(36, compareTop + 16, width - 72, 148);

  drawText(ctx, {
    text: "Shaped RTL",
    x: 52,
    y: compareTop + 44,
    font: `500 13px ${FONT_EN_SANS}`,
    color: "#7fd8c2",
  });
  drawText(ctx, {
    text: ARABIC_PROOF_SAMPLES.joining,
    x: width - 52,
    y: compareTop + 78,
    font: `500 26px ${FONT_AR_SANS}`,
    color: "#f8f3e6",
    direction: "rtl",
    maxWidth: width - 120,
  });

  drawText(ctx, {
    text: "Unshaped isolated letters, drawn left to right",
    x: 52,
    y: compareTop + 112,
    font: `500 13px ${FONT_EN_SANS}`,
    color: "#7fd8c2",
  });
  drawUnshapedArabic(
    ctx,
    "جامعة الخليج",
    52,
    compareTop + 142,
    `500 24px ${FONT_AR_SANS}`,
    "#f8f3e6",
  );
}
