import type { MetadataRoute } from "next";
import { getPublishedArticles, type Article } from "@/lib/blog/articles";
import { contentLastModified } from "@/lib/blog/format";
import { DATASET_LAST_VERIFIED, institutions, type Institution } from "@/data/institutions";
import { HOME_CONTENT_UPDATED, absoluteUrl } from "@/lib/site";

function utcDate(isoDate: string): Date {
  return new Date(`${isoDate}T00:00:00.000Z`);
}

function articleAlternates(article: Article, bySlug: Map<string, Article>) {
  if (!article.translationOf) return undefined;
  const other = bySlug.get(article.translationOf);
  if (!other || other.translationOf !== article.slug || other.lang === article.lang) return undefined;
  const english = article.lang === "en" ? article : other;
  const arabic = article.lang === "ar" ? article : other;
  return {
    languages: {
      en: absoluteUrl(`/blog/${english.slug}`),
      ar: absoluteUrl(`/blog/${arabic.slug}`),
      "x-default": absoluteUrl(`/blog/${english.slug}`),
    },
  };
}

function institutionModified(institution: Institution): Date {
  const dates = institution.programmes.map((programme) => programme.lastVerified).sort();
  return utcDate(dates[dates.length - 1] ?? DATASET_LAST_VERIFIED);
}

/**
 * English and Arabic share these URLs and switch in the browser.
 * Sitemap alternates are omitted until each language has its own URL.
 */
export function buildSitemap(): MetadataRoute.Sitemap {
  const articles = getPublishedArticles();
  const bySlug = new Map(articles.map((article) => [article.slug, article]));
  const blogModified = articles.reduce<Date | null>((latest, article) => {
    const next = contentLastModified(article.date, article.updated);
    if (!latest || next > latest) return next;
    return latest;
  }, null);

  const entries: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified: utcDate(HOME_CONTENT_UPDATED) },
    { url: absoluteUrl("/fees"), lastModified: utcDate(DATASET_LAST_VERIFIED) },
    ...institutions.map((institution) => ({
      url: absoluteUrl(`/fees/${institution.slug}`),
      lastModified: institutionModified(institution),
    })),
    { url: absoluteUrl("/blog"), lastModified: blogModified ?? utcDate(HOME_CONTENT_UPDATED) },
    ...articles.map((article) => {
      const alternates = articleAlternates(article, bySlug);
      return {
        url: absoluteUrl(`/blog/${article.slug}`),
        lastModified: contentLastModified(article.date, article.updated),
        ...(alternates ? { alternates } : {}),
      };
    }),
  ];

  const seen = new Set<string>();
  return entries.filter((entry) => {
    if (seen.has(entry.url)) return false;
    seen.add(entry.url);
    return true;
  });
}
