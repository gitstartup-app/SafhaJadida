import { describe, expect, it } from "vitest";
import {
  clampDivider,
  dividerFromClientX,
  nearestSnapPoint,
  snapDivider,
} from "@/spike/three/divider";

describe("renovation divider state", () => {
  it("clamps to the 0..1 range", () => {
    expect(clampDivider(-0.2)).toBe(0);
    expect(clampDivider(1.4)).toBe(1);
    expect(clampDivider(0.42)).toBe(0.42);
  });

  it("snaps to 0, 50 and 100 percent", () => {
    expect(nearestSnapPoint(0.1)).toBe(0);
    expect(nearestSnapPoint(0.49)).toBe(0.5);
    expect(nearestSnapPoint(0.9)).toBe(1);
    expect(snapDivider(0.04)).toBe(0);
    expect(snapDivider(0.53)).toBe(0.5);
    expect(snapDivider(0.97)).toBe(1);
    expect(snapDivider(0.2)).toBe(0.2);
  });

  it("maps pointer position from a single stage rectangle", () => {
    expect(dividerFromClientX(150, { left: 100, width: 200 })).toBe(0.25);
  });
});
