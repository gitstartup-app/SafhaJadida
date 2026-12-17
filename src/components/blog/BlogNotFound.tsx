"use client";

import { Button } from "@/components/ui/Button";
import { usePageMeta } from "@/components/fees/usePageMeta";
import { useLocale } from "@/context/LocaleContext";
import { SITE_NAME, SITE_NAME_AR } from "@/lib/site";

export function BlogNotFound() {
  const { locale, dict } = useLocale();
  const copy = dict.blog;
  usePageMeta(`${copy.notFoundTitle} | ${locale === "ar" ? SITE_NAME_AR : SITE_NAME}`, copy.notFoundBody);

  return (
    <div id="top" className="folio-container py-20 sm:py-28">
      <p className="type-micro text-[var(--color-teal)]">{copy.eyebrow}</p>
      <h1 className="type-display-lg mt-3 max-w-[14em]">{copy.notFoundTitle}</h1>
      <p className="mt-4 max-w-[36rem] text-[1.05rem] leading-relaxed text-[var(--color-ink-secondary)]">
        {copy.notFoundBody}
      </p>
      <div className="mt-8">
        <Button href="/blog" variant="primary" withArrow>
          {copy.notFoundAction}
        </Button>
      </div>
    </div>
  );
}
