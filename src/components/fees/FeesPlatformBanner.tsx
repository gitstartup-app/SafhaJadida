"use client";

import Link from "next/link";
import { IsolateLatin } from "@/components/blog/IsolateLatin";
import { useLocale } from "@/context/LocaleContext";

export function FeesPlatformBanner() {
  const { locale, dict } = useLocale();
  const copy = dict.fees.platformBanner;

  return (
    <aside
      aria-label={copy.linkLabel}
      className="border-t border-[var(--color-rule-light)] bg-[var(--color-paper)]"
    >
      <div className="folio-container flex flex-col gap-3 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
        <p className="max-w-[62ch] text-[0.98rem] leading-relaxed text-[var(--color-ink)]">
          <IsolateLatin text={copy.body} enabled={locale === "ar"} />
        </p>
        <Link
          href="/#agent"
          className="inline-flex min-h-11 shrink-0 items-center text-[0.95rem] font-semibold text-[var(--color-teal)] underline decoration-[var(--color-rule-strong)] underline-offset-4"
        >
          {copy.linkLabel}
        </Link>
      </div>
    </aside>
  );
}
