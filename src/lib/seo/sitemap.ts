import type { MetadataRoute } from "next";
import { getPublishedArticles } from "@/lib/blog/articles";
import { contentLastModified } from "@/lib/blog/format";
import { DATASET_LAST_VERIFIED, institutions, type Institution } from "@/data/institutions";
import { HOME_CONTENT_UPDATED, absoluteUrl } from "@/lib/site";

function utcDate(isoDate: string): Date {
  return new Date(`${isoDate}T00:00:00.000Z`);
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
    ...articles.map((article) => ({
      url: absoluteUrl(`/blog/${article.slug}`),
      lastModified: contentLastModified(article.date, article.updated),
    })),
  ];

  const seen = new Set<string>();
  return entries.filter((entry) => {
    if (seen.has(entry.url)) return false;
    seen.add(entry.url);
    return true;
  });
}
