"use client";

import { Button } from "@/components/ui/Button";
import { useLocale } from "@/context/LocaleContext";
import { usePageMeta } from "@/components/fees/usePageMeta";
import { SITE_NAME, SITE_NAME_AR } from "@/lib/site";

export function FeesNotFound() {
  const { locale, dict } = useLocale();
  const copy = dict.fees;
  usePageMeta(
    `${copy.meta.notFoundTitle} | ${locale === "ar" ? SITE_NAME_AR : SITE_NAME}`,
    copy.meta.notFoundDescription,
  );

  return (
    <div id="top" className="folio-container py-20 sm:py-28">
      <p className="type-micro text-[var(--color-teal)]">{copy.hero.eyebrow}</p>
      <h1 className="type-display-lg mt-3 max-w-[12em]">{copy.notFound.title}</h1>
      <p className="mt-4 max-w-[38rem] text-[1.05rem] leading-relaxed text-[var(--color-ink-secondary)]">
        {copy.notFound.body}
      </p>
      <div className="mt-8">
        <Button href="/fees" variant="primary" withArrow>
          {copy.notFound.action}
        </Button>
      </div>
    </div>
  );
}
