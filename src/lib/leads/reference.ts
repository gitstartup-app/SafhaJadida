import { randomBytes } from "node:crypto";

export function createReferenceId(now = Date.now()): string {
  const stamp = now.toString(36).toUpperCase();
  const rand = randomBytes(3).toString("hex").toUpperCase();
  return `SJ-${stamp}${rand}`;
}
