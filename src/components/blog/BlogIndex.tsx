"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useState } from "react";
import type { ArticleSummary } from "@/lib/blog/articles";
import { formatArticleDate, formatReadingTime } from "@/lib/blog/format";
import { usePageMeta } from "@/components/fees/usePageMeta";
import { useLocale } from "@/context/LocaleContext";
import { SITE_NAME, SITE_NAME_AR } from "@/lib/site";

function hasPair(article: ArticleSummary, articles: ArticleSummary[]): boolean {
  if (!article.translationOf) return false;
  const other = articles.find((item) => item.slug === article.translationOf);
  return Boolean(other && other.translationOf === article.slug && other.lang !== article.lang);
}

function TagList({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null;
  return (
    <ul className="mt-3 flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li
          key={tag}
          className="border border-[var(--color-rule-light)] px-2 py-1 text-[0.75rem] font-semibold leading-none text-[var(--color-teal)]"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

function LanguageBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center border border-dashed border-[var(--color-rule-strong)] px-2 py-1 text-[0.75rem] font-semibold leading-none">
      {label}
    </span>
  );
}

function EssayMeta({
  article,
  languageLabel,
  badge,
}: {
  article: ArticleSummary;
  languageLabel: string;
  badge: string | null;
}) {
  const { locale, dict } = useLocale();
  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.8125rem] text-[var(--color-ink-muted)]">
      <p className="flex flex-wrap gap-x-3 gap-y-1">
        <time dateTime={article.date}>{formatArticleDate(article.date, locale)}</time>
        <span aria-hidden="true">·</span>
        <span>{formatReadingTime(dict.blog.readingTime, article.readingMinutes, locale)}</span>
        <span aria-hidden="true">·</span>
        <span>{languageLabel}</span>
      </p>
      {badge ? <LanguageBadge label={badge} /> : null}
    </div>
  );
}

export function BlogIndex({ articles }: { articles: ArticleSummary[] }) {
  const { locale, dict } = useLocale();
  const copy = dict.blog;
  const [tag, setTag] = useState<string | null>(null);
  const [showEnglish, setShowEnglish] = useState(false);

  usePageMeta(`${copy.metaTitle} | ${locale === "ar" ? SITE_NAME_AR : SITE_NAME}`, copy.metaDescription);

  useLayoutEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("tag");
    if (requested) setTag(requested);
  }, []);

  const english = articles.filter((article) => article.lang === "en");
  const arabic = articles.filter((article) => article.lang === "ar");
  const arabicMissing = locale === "ar" && arabic.length === 0;
  const showingEnglishFallback = arabicMissing && showEnglish;
  const primary = locale === "en" ? english : arabic.length > 0 ? arabic : showingEnglishFallback ? english : [];
  const unpairedOther = (locale === "en" ? arabic : english).filter((article) => !hasPair(article, articles));
  const tags = [...new Set(primary.flatMap((article) => article.tags))];
  const tagApplies = Boolean(tag && primary.some((article) => article.tags.includes(tag)));
  const unknownTag = Boolean(tag && primary.length > 0 && !tagApplies);
  const visible = tagApplies && tag ? primary.filter((article) => article.tags.includes(tag)) : unknownTag ? [] : primary;
  const [featured, ...rest] = visible;

  const badgeFor = (article: ArticleSummary) => {
    if (hasPair(article, articles)) return null;
    return article.lang === "en" ? copy.englishOnly : copy.arabicOnly;
  };

  const chooseTag = (next: string | null) => {
    setTag(next);
    const url = new URL(window.location.href);
    if (next) url.searchParams.set("tag", next);
    else url.searchParams.delete("tag");
    window.history.replaceState(null, "", `${url.pathname}${url.search}`);
  };

  return (
    <div id="top" className="folio-container py-12 sm:py-16">
      <header className="max-w-[40rem] border-b border-[var(--color-rule-strong)] pb-10">
        <p className="type-micro text-[var(--color-teal)]">{copy.eyebrow}</p>
        <h1 className="type-display-lg mt-3 text-balance">{copy.headline}</h1>
        <p className="type-lead mt-4 text-[var(--color-ink-secondary)]">{copy.intro}</p>
      </header>

      {arabicMissing && !showEnglish ? (
        <div className="mt-10 max-w-[38rem] border-s-2 border-[var(--color-gold)] ps-5">
          <h2 className="text-[1.35rem] font-medium">{copy.emptyArabicTitle}</h2>
          <p className="mt-3 text-[1.02rem] leading-relaxed text-[var(--color-ink-secondary)]">{copy.emptyArabicBody}</p>
          <button
            type="button"
            onClick={() => setShowEnglish(true)}
            className="mt-5 inline-flex min-h-11 cursor-pointer items-center text-[0.95rem] font-semibold text-[var(--color-teal)] underline decoration-[var(--color-rule-strong)] underline-offset-4"
          >
            {copy.showEnglish}
          </button>
        </div>
      ) : (
        <>
          {showingEnglishFallback ? (
            <p className="mt-8 max-w-[40rem] border-s-2 border-[var(--color-gold)] ps-4 text-[0.98rem] leading-relaxed text-[var(--color-ink-secondary)]">
              {copy.englishListNote}{" "}
              <button
                type="button"
                onClick={() => setShowEnglish(false)}
                className="inline-flex min-h-11 cursor-pointer items-center font-semibold text-[var(--color-teal)] underline decoration-[var(--color-rule-strong)] underline-offset-4"
              >
                {copy.hideEnglish}
              </button>
            </p>
          ) : null}

          <div className="mt-8" role="group" aria-label={copy.filterLabel}>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              <button
                type="button"
                aria-pressed={!tagApplies}
                onClick={() => chooseTag(null)}
                className={`inline-flex min-h-11 cursor-pointer items-center text-[0.875rem] font-semibold underline-offset-4 ${
                  !tagApplies ? "text-[var(--color-teal)] underline" : "text-[var(--color-ink-secondary)]"
                }`}
              >
                {copy.allTopics}
              </button>
              {tags.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={tagApplies && tag === item}
                  onClick={() => chooseTag(item)}
                  className={`inline-flex min-h-11 cursor-pointer items-center text-[0.875rem] underline-offset-4 ${
                    tagApplies && tag === item
                      ? "font-semibold text-[var(--color-teal)] underline"
                      : "text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {featured ? (
            <div className="mt-12">
              <article className="grid gap-8 border-t border-[var(--color-rule-strong)] pt-8 lg:grid-cols-12">
                <div className={featured.cover ? "lg:col-span-7" : "lg:col-span-9"}>
                  <p className="type-micro text-[var(--color-gold)]">01 — {copy.featured}</p>
                  <h2 className="type-display-lg mt-3 max-w-[16em] text-balance">
                    <Link href={`/blog/${featured.slug}`} className="hover:text-[var(--color-teal)]">
                      {featured.title}
                    </Link>
                  </h2>
                  <p className="mt-4 max-w-[46rem] text-[1.05rem] leading-relaxed text-[var(--color-ink-secondary)]">
                    {featured.description}
                  </p>
                  <EssayMeta
                    article={featured}
                    languageLabel={copy.language[featured.lang]}
                    badge={badgeFor(featured)}
                  />
                  <TagList tags={featured.tags} />
                </div>
                {featured.cover ? (
                  <div className="lg:col-span-5">
                    <Image
                      src={featured.cover}
                      alt={featured.coverAlt ?? ""}
                      width={1600}
                      height={900}
                      priority
                      className="aspect-[16/9] w-full object-cover"
                    />
                  </div>
                ) : null}
              </article>

              {rest.length > 0 ? (
                <ol className="mt-4">
                  {rest.map((article, index) => (
                    <li key={article.slug} className="border-t border-[var(--color-rule-light)] py-7">
                      <article className="grid gap-4 sm:grid-cols-12">
                        <p className="type-micro text-[var(--color-gold)] sm:col-span-2">
                          {String(index + 2).padStart(2, "0")}
                        </p>
                        <div className="sm:col-span-10">
                          <h2 className="max-w-[28em] text-[1.55rem] font-medium leading-snug">
                            <Link href={`/blog/${article.slug}`} className="hover:text-[var(--color-teal)]">
                              {article.title}
                            </Link>
                          </h2>
                          <p className="mt-2 max-w-[52rem] text-[1rem] leading-relaxed text-[var(--color-ink-secondary)]">
                            {article.description}
                          </p>
                          <EssayMeta
                            article={article}
                            languageLabel={copy.language[article.lang]}
                            badge={badgeFor(article)}
                          />
                          <TagList tags={article.tags} />
                        </div>
                      </article>
                    </li>
                  ))}
                </ol>
              ) : null}
            </div>
          ) : (
            <div className="mt-12 max-w-[36rem] border-t border-[var(--color-rule-strong)] pt-6">
              <p className="text-[1.02rem] leading-relaxed text-[var(--color-ink-secondary)]">{copy.emptyTag}</p>
              <button
                type="button"
                onClick={() => chooseTag(null)}
                className="mt-4 inline-flex min-h-11 cursor-pointer items-center text-[0.95rem] font-semibold text-[var(--color-teal)] underline decoration-[var(--color-rule-strong)] underline-offset-4"
              >
                {copy.allTopics}
              </button>
            </div>
          )}
        </>
      )}

      {unpairedOther.length > 0 && !showingEnglishFallback ? (
        <section aria-labelledby="untranslated-essays" className="mt-16 border-t border-[var(--color-rule-strong)] pt-8">
          <h2 id="untranslated-essays" className="text-[1.25rem] font-medium">
            {copy.untranslatedHeading}
          </h2>
          <p className="mt-2 max-w-[46rem] text-[0.95rem] leading-relaxed text-[var(--color-ink-secondary)]">
            {copy.untranslatedBody}
          </p>
          <ul className="mt-4">
            {unpairedOther.map((article) => (
              <li key={article.slug} className="border-b border-[var(--color-rule-light)] py-5">
                <h3 className="max-w-[32em] text-[1.15rem] font-medium leading-snug">
                  <Link href={`/blog/${article.slug}`} className="hover:text-[var(--color-teal)]">
                    {article.title}
                  </Link>
                </h3>
                <EssayMeta article={article} languageLabel={copy.language[article.lang]} badge={badgeFor(article)} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
