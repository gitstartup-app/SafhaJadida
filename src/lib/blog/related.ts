import type { ArticleSummary } from "@/lib/blog/articles";

export function relatedArticles(current: ArticleSummary, all: ArticleSummary[], limit = 2): ArticleSummary[] {
  const pool = all.filter(
    (article) => article.published && article.slug !== current.slug && article.lang === current.lang,
  );
  const scored = pool
    .map((article) => ({
      article,
      score: article.tags.filter((tag) => current.tags.includes(tag)).length,
    }))
    .sort(
      (a, b) =>
        b.score - a.score ||
        b.article.date.localeCompare(a.article.date) ||
        a.article.slug.localeCompare(b.article.slug),
    );

  const matched = scored.filter((item) => item.score > 0).map((item) => item.article);
  if (matched.length >= limit) return matched.slice(0, limit);
  const used = new Set(matched.map((article) => article.slug));
  const rest = scored.map((item) => item.article).filter((article) => !used.has(article.slug));
  return [...matched, ...rest].slice(0, limit);
}
