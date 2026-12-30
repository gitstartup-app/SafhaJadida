"use client";

import { usePathname } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

/** Site-wide measurement. Shared demo pages load none of it. */
export function SiteAnalytics() {
  const pathname = usePathname();
  if (pathname.startsWith("/demo/")) return null;
  return (
    <>
      <Analytics />
      <SpeedInsights />
    </>
  );
}
