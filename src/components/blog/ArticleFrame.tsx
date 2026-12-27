"use client";

import Link from "next/link";
import { useLayoutEffect, type ReactNode } from "react";
import type { ArticleSummary } from "@/lib/blog/articles";
import type { TocItem } from "@/lib/blog/headings";
import { formatArticleDate, formatReadingTime } from "@/lib/blog/format";
import { buildShareLinks } from "@/lib/blog/share";
import { getDictionary } from "@/i18n";
import { IsolateLatin } from "@/components/blog/IsolateLatin";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { usePageMeta } from "@/components/fees/usePageMeta";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { useLocale } from "@/context/LocaleContext";
import { SITE_NAME, SITE_NAME_AR } from "@/lib/site";

export function ArticleFrame({
  article,
  canonicalUrl,
  toc,
  related,
  pair,
  children,
}: {
  article: ArticleSummary;
  canonicalUrl: string;
  toc: TocItem[];
  related: ArticleSummary[];
  pair: ArticleSummary | null;
  children: ReactNode;
}) {
  const { locale, setLocale, registerLocaleRedirect } = useLocale();
  const essay = getDictionary(article.lang).blog;
  const dir = article.lang === "ar" ? "rtl" : "ltr";
  const site = locale === "ar" ? SITE_NAME_AR : SITE_NAME;
  usePageMeta(`${article.title} | ${site}`, article.description);

  const shares = buildShareLinks(canonicalUrl, article.title);
  const shareItems = [
    { href: shares.linkedin, label: essay.shareLinkedIn },
    { href: shares.x, label: essay.shareX },
    { href: shares.whatsapp, label: essay.shareWhatsApp },
  ];
  const notice =
    locale === article.lang || pair
      ? null
      : article.lang === "en"
        ? essay.englishEssayNotice
        : essay.arabicEssayNotice;
  const switchLabel = article.lang === "en" ? essay.readInArabic : essay.readInEnglish;

  useLayoutEffect(() => {
    return registerLocaleRedirect((next) => {
      if (!pair || pair.lang !== next) return null;
      return `/blog/${pair.slug}`;
    });
  }, [pair, registerLocaleRedirect]);

  return (
    <>
      <div id="top" className="folio-container py-10 sm:py-14">
        <div lang={article.lang} dir={dir}>
          <Breadcrumbs
            label={essay.crumbsLabel}
            items={[
              { name: essay.crumbHome, href: "/" },
              { name: essay.crumbBlog, href: "/blog" },
              { name: article.title },
            ]}
          />
        </div>

        <header lang={article.lang} dir={article.lang === "ar" ? "rtl" : "ltr"} className="mt-8 max-w-[44rem]">
          <p className="type-micro text-[var(--color-teal)]">{essay.language[article.lang]}</p>
          <h1 lang={article.lang} className="essay-title type-display-lg mt-3 text-balance">
            <IsolateLatin text={article.title} enabled={article.lang === "ar"} />
          </h1>
          {article.lang === "ar" ? (
            <p className="type-micro mt-4 text-[var(--color-gold)]">{essay.descriptionLabel}</p>
          ) : null}
          <p className={`type-lead text-[var(--color-ink-secondary)] ${article.lang === "ar" ? "mt-2" : "mt-4"}`}>
            <IsolateLatin text={article.description} enabled={article.lang === "ar"} />
          </p>
          {article.lang === "ar" ? (
            <p className="type-micro mt-6 border-t border-[var(--color-rule-light)] pt-4 text-[var(--color-gold)]">
              {essay.additionalDetails}
            </p>
          ) : null}
          <p className={`flex flex-wrap gap-x-3 gap-y-1 text-[0.875rem] ${article.lang === "ar" ? "mt-2" : "mt-6 border-t border-[var(--color-rule-light)] pt-4"}`}>
            <span>
              <span className="type-micro text-[var(--color-gold)]">{essay.published}</span>{" "}
              <time dateTime={article.date}>{formatArticleDate(article.date, article.lang)}</time>
            </span>
            {article.updated ? (
              <>
                <span aria-hidden="true" className="text-[var(--color-gold)]">
                  ·
                </span>
                <span>
                  <span className="type-micro text-[var(--color-gold)]">{essay.updated}</span>{" "}
                  <time dateTime={article.updated}>{formatArticleDate(article.updated, article.lang)}</time>
                </span>
              </>
            ) : null}
            <span aria-hidden="true" className="text-[var(--color-gold)]">
              ·
            </span>
            <span>{formatReadingTime(essay.readingTime, article.readingMinutes, article.lang)}</span>
            <span aria-hidden="true" className="text-[var(--color-gold)]">
              ·
            </span>
            <span>{article.author}</span>
          </p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label={essay.tagsLabel}>
            {article.tags.map((tag) => (
              <li key={tag}>
                <Link
                  href={`/blog?tag=${encodeURIComponent(tag)}`}
                  className="inline-flex min-h-11 items-center border border-[var(--color-rule-strong)] px-2.5 text-[0.75rem] font-semibold text-[var(--color-teal)]"
                >
                  {tag}
                </Link>
              </li>
            ))}
          </ul>
          {pair ? (
            <p className="mt-4">
              <Link
                href={`/blog/${pair.slug}`}
                hrefLang={pair.lang}
                lang={article.lang}
                onClick={() => setLocale(pair.lang, { redirect: false })}
                className="inline-flex min-h-11 items-center text-[0.95rem] font-medium text-[var(--color-teal)] underline decoration-[var(--color-rule-strong)] underline-offset-4"
              >
                {switchLabel}
              </Link>
            </p>
          ) : null}
        </header>

        <div lang={article.lang} dir={dir} className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.875rem]" role="group" aria-label={essay.share}>
          <p className="type-micro text-[var(--color-gold)]">{essay.share}</p>
          {shareItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[var(--color-teal)] underline decoration-[var(--color-rule-strong)] underline-offset-4"
            >
              {item.label}
              <span className="sr-only"> ({essay.newTab})</span>
            </a>
          ))}
        </div>

        {notice ? (
          <p className="mt-6 max-w-[42rem] border-s-2 border-[var(--color-gold)] ps-4 text-[0.98rem] leading-relaxed">
            {notice}
          </p>
        ) : null}

        <div className={`mt-10 grid gap-10 ${toc.length > 0 ? "lg:grid-cols-12" : ""}`}>
          {toc.length > 0 ? (
            <div className="lg:col-span-3">
              <TableOfContents items={toc} label={essay.toc} lang={article.lang} />
            </div>
          ) : null}
          <div className={toc.length > 0 ? "min-w-0 lg:col-span-8 lg:col-start-5" : "min-w-0 max-w-[44rem]"}>{children}</div>
        </div>

        {related.length > 0 ? (
          <section aria-labelledby="related-essays" lang={article.lang} dir={dir} className="mt-16 border-t border-[var(--color-rule-strong)] pt-8">
            <h2 id="related-essays" className="type-micro text-[var(--color-gold)]">
              {essay.related}
            </h2>
            <ul className="mt-4">
              {related.map((item) => (
                <li key={item.slug} className="border-b border-[var(--color-rule-light)] py-5">
                  <p className="text-[0.75rem] font-semibold text-[var(--color-teal)]">{essay.language[item.lang]}</p>
                  <h3 className="mt-1 max-w-[32em] text-[1.25rem] font-medium leading-snug">
                    <Link
                      href={`/blog/${item.slug}`}
                      className="text-[var(--color-teal)] underline decoration-[var(--color-rule-strong)] decoration-1 underline-offset-[5px] hover:decoration-[var(--color-teal)]"
                    >
                      <IsolateLatin text={item.title} enabled={item.lang === "ar"} />
                    </Link>
                  </h3>
                  <p className="mt-2 max-w-[48rem] text-[0.95rem] leading-relaxed text-[var(--color-ink-secondary)]">
                    <IsolateLatin text={item.description} enabled={item.lang === "ar"} />
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>

      <section aria-labelledby="audit-cta" lang={article.lang} dir={dir} className="bg-[var(--color-teal-dark)] text-[var(--color-paper)]">
        <div className="folio-container py-14 sm:py-16">
          <div className="max-w-[36rem] border-s-2 border-[var(--color-gold)] ps-5">
            <h2 id="audit-cta" className="text-[1.7rem] font-medium leading-snug text-balance">
              {essay.ctaHeading}
            </h2>
            <p className="mt-4 text-[1.02rem] leading-relaxed text-[var(--color-paper-on-dark-muted)]">{essay.ctaBody}</p>
            <div className="mt-6">
              <Button href="/#audit" variant="onDarkPrimary" withArrow>
                {essay.ctaLabel}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
