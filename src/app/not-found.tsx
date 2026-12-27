import type { Metadata } from "next";
import { FeesShell } from "@/components/fees/FeesShell";
import { SiteNotFound } from "@/components/SiteNotFound";
import { en } from "@/i18n/en";

export const metadata: Metadata = {
  title: en.siteNotFound.title,
  description: en.siteNotFound.body,
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <FeesShell>
      <SiteNotFound />
    </FeesShell>
  );
}
