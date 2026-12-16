/**
 * Resolves a rate-limit key from hosting metadata.
 *
 * Vercel sets `VERCEL=1` in the server environment and overwrites
 * `x-vercel-forwarded-for`, so that header is trusted only in that environment.
 * Client-supplied `x-forwarded-for`, `x-real-ip`, and lookalike platform headers
 * are ignored everywhere else. Off Vercel, every caller shares one bucket
 * rather than a spoofable address.
 */
const UNATTRIBUTED = "unattributed";

function firstHop(header: string | null): string | null {
  if (!header) return null;
  const hop = header.split(",")[0]?.trim() ?? "";
  if (!hop || hop.length > 64) return null;
  if (!/^[0-9a-fA-F:.]+$/.test(hop)) return null;
  return hop;
}

export function resolveClientIp(headers: Headers): string {
  if (process.env.VERCEL === "1") {
    return firstHop(headers.get("x-vercel-forwarded-for")) ?? UNATTRIBUTED;
  }
  return UNATTRIBUTED;
}
