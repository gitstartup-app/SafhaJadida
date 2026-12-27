"use client";

import { Button } from "@/components/ui/Button";
import { usePageMeta } from "@/components/fees/usePageMeta";
import { useLocale } from "@/context/LocaleContext";
import { SITE_NAME, SITE_NAME_AR } from "@/lib/site";

export function SiteNotFound() {
  const { locale, dict } = useLocale();
  const copy = dict.siteNotFound;
  usePageMeta(`${copy.title} | ${locale === "ar" ? SITE_NAME_AR : SITE_NAME}`, copy.body);

  return (
    <div id="top" className="folio-container py-20 sm:py-28">
      <p className="type-micro text-[var(--color-teal)]">
        {locale === "ar" ? dict.brand.nameAr : dict.brand.nameEn}
      </p>
      <h1 className="type-display-lg mt-3 max-w-[16em]">{copy.title}</h1>
      <p className="mt-4 max-w-[38rem] text-[1.05rem] leading-relaxed text-[var(--color-ink-secondary)]">
        {copy.body}
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button href="/" variant="primary" withArrow>
          {copy.homeAction}
        </Button>
        <Button href="/fees" variant="secondary">
          {copy.feesAction}
        </Button>
      </div>
    </div>
  );
}
