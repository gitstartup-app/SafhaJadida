export const DIVIDER_SNAP_POINTS = [0, 0.5, 1] as const;

export function clampDivider(value: number): number {
  if (Number.isNaN(value)) return 0.5;
  return Math.min(1, Math.max(0, value));
}

export function nearestSnapPoint(value: number): number {
  const clamped = clampDivider(value);
  let nearest: number = DIVIDER_SNAP_POINTS[0];
  let best = Math.abs(clamped - nearest);
  for (const point of DIVIDER_SNAP_POINTS) {
    const distance = Math.abs(clamped - point);
    if (distance < best) {
      nearest = point;
      best = distance;
    }
  }
  return nearest;
}

export function snapDivider(value: number, threshold = 0.08): number {
  const clamped = clampDivider(value);
  const nearest = nearestSnapPoint(clamped);
  return Math.abs(clamped - nearest) <= threshold ? nearest : clamped;
}

export function dividerFromClientX(
  clientX: number,
  rect: Pick<DOMRect, "left" | "width">,
): number {
  if (rect.width <= 0) return 0.5;
  return clampDivider((clientX - rect.left) / rect.width);
}
