import type { ArticleLang } from "@/lib/blog/articles";

export function formatArticleDate(isoDate: string, lang: ArticleLang): string {
  return new Intl.DateTimeFormat(lang === "ar" ? "ar-AE" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00.000Z`));
}

export function formatReadingTime(template: string, minutes: number): string {
  return template.replaceAll("{minutes}", String(minutes));
}

export function contentLastModified(date: string, updated?: string): Date {
  return new Date(`${updated ?? date}T00:00:00.000Z`);
}
