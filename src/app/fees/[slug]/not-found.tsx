import type { Metadata } from "next";
import { FeesNotFound } from "@/components/fees/FeesNotFound";
import { FeesShell } from "@/components/fees/FeesShell";
import { en } from "@/i18n/en";

export const metadata: Metadata = {
  title: en.fees.meta.notFoundTitle,
  description: en.fees.meta.notFoundDescription,
  robots: { index: false, follow: false },
};

export default function InstitutionFeesNotFoundPage() {
  return (
    <FeesShell>
      <FeesNotFound />
    </FeesShell>
  );
}
