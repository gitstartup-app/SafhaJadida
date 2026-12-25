import type { ArticleLang } from "@/lib/blog/articles";

export function formatArticleDate(isoDate: string, lang: ArticleLang): string {
  return new Intl.DateTimeFormat(lang === "ar" ? "ar-AE-u-nu-latn" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00.000Z`));
}

export function formatReadingTime(template: string, minutes: number, lang: ArticleLang = "en"): string {
  if (lang === "ar") {
    if (minutes === 1) return "دقيقة واحدة للقراءة";
    if (minutes === 2) return "دقيقتان للقراءة";
    if (minutes >= 3 && minutes <= 10) return `${minutes} دقائق للقراءة`;
    return `${minutes} دقيقة للقراءة`;
  }
  return template.replaceAll("{minutes}", String(minutes));
}

export function contentLastModified(date: string, updated?: string): Date {
  return new Date(`${updated ?? date}T00:00:00.000Z`);
}
