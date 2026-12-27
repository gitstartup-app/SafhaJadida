export interface DrawTextOptions {
  text: string;
  x: number;
  y: number;
  font: string;
  color: string;
  align?: CanvasTextAlign;
  direction?: CanvasDirection;
  maxWidth?: number;
  lineHeight?: number;
  maxLines?: number;
}

export function applyCanvasDirection(
  ctx: CanvasRenderingContext2D,
  direction: CanvasDirection,
): void {
  ctx.direction = direction;
  ctx.textAlign = direction === "rtl" ? "right" : "left";
}

export function drawText(ctx: CanvasRenderingContext2D, options: DrawTextOptions): number {
  const direction = options.direction ?? "ltr";
  const align = options.align ?? (direction === "rtl" ? "right" : "left");
  ctx.save();
  ctx.font = options.font;
  ctx.fillStyle = options.color;
  ctx.direction = direction;
  ctx.textAlign = align;
  ctx.textBaseline = "alphabetic";

  if (!options.maxWidth) {
    ctx.fillText(options.text, options.x, options.y);
    ctx.restore();
    return options.y;
  }

  const lineHeight = options.lineHeight ?? 22;
  const maxLines = options.maxLines ?? 4;
  const lines = wrapText(ctx, options.text, options.maxWidth, direction);
  const visible = lines.slice(0, maxLines);
  visible.forEach((line, index) => {
    ctx.fillText(line, options.x, options.y + index * lineHeight);
  });
  ctx.restore();
  return options.y + Math.max(visible.length - 1, 0) * lineHeight;
}

export function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  direction: CanvasDirection,
): string[] {
  ctx.save();
  ctx.direction = direction;
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (ctx.measureText(next).width <= maxWidth || !current) {
      current = next;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  ctx.restore();
  return lines;
}

export function drawUnshapedArabic(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  font: string,
  color: string,
): void {
  ctx.save();
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.direction = "ltr";
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  let cursor = x;
  for (const char of Array.from(text)) {
    ctx.fillText(char, cursor, y);
    cursor += ctx.measureText(char).width + 1;
  }
  ctx.restore();
}
