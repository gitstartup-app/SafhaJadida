import type { Article } from "@/lib/blog/articles";
import { SITE_EMAIL, SITE_URL } from "@/lib/site";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function rfc822(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00.000Z`).toUTCString();
}

/**
 * One language per feed. English and Arabic essays are not mixed.
 * An empty feed is valid: it means that language has no published essays yet.
 */
export function buildRss(articles: Article[], lang: "en" | "ar"): string {
  const items = articles
    .filter((article) => article.published && article.lang === lang)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));

  const channel =
    lang === "ar"
      ? {
          title: "صفحة جديدة — المقالات",
          description:
            items.length === 0
              ? "مقالات صفحة جديدة بالعربية. لا توجد مقالات عربية منشورة بعد."
              : "مقالات صفحة جديدة بالعربية عن الباب الأول للمؤسسة، والقبول، والرسوم المنشورة في الخليج.",
          link: `${SITE_URL}/blog`,
          self: `${SITE_URL}/blog/rss-ar.xml`,
          language: "ar",
        }
      : {
          title: "Safha Jadida — Insights",
          description:
            "Essays on admissions, bilingual institutional websites, published tuition, and structured facts for Gulf universities, colleges, and schools.",
          link: `${SITE_URL}/blog`,
          self: `${SITE_URL}/blog/rss.xml`,
          language: "en",
        };

  const newest = items[0]?.updated ?? items[0]?.date;
  const lastBuild = newest ? `<lastBuildDate>${rfc822(newest)}</lastBuildDate>` : "";

  const body = items
    .map((article) => {
      const url = `${SITE_URL}/blog/${article.slug}`;
      return `<item>
<title>${escapeXml(article.title)}</title>
<description>${escapeXml(article.description)}</description>
<link>${escapeXml(url)}</link>
<guid isPermaLink="true">${escapeXml(url)}</guid>
<pubDate>${rfc822(article.date)}</pubDate>
<author>${escapeXml(`${SITE_EMAIL} (${article.author})`)}</author>
<dc:language>${article.lang}</dc:language>
</item>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
<channel>
<title>${escapeXml(channel.title)}</title>
<description>${escapeXml(channel.description)}</description>
<link>${channel.link}</link>
<atom:link href="${channel.self}" rel="self" type="application/rss+xml"/>
<language>${channel.language}</language>
${lastBuild}
${body}
</channel>
</rss>
`;
}
