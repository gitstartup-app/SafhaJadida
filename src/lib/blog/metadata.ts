import type { Metadata } from "next";
import type { Article } from "@/lib/blog/articles";
import { pairedArticle } from "@/lib/blog/articles";
import { SITE_NAME, absoluteUrl } from "@/lib/site";

const indexTitle = "Insights on the future of education websites";
const indexDescription =
  "Practical perspectives on admissions, university websites, digital transformation, and AI-ready education experiences across the Gulf.";

export function blogIndexMetadata(): Metadata {
  const path = "/blog";
  return {
    title: indexTitle,
    description: indexDescription,
    alternates: {
      canonical: path,
      types: {
        "application/rss+xml": absoluteUrl("/blog/rss.xml"),
      },
    },
    openGraph: {
      type: "website",
      locale: "en_AE",
      url: path,
      siteName: `${SITE_NAME} (صفحة جديدة)`,
      title: `${indexTitle} | ${SITE_NAME}`,
      description: indexDescription,
    },
    twitter: {
      card: "summary",
      title: `${indexTitle} | ${SITE_NAME}`,
      description: indexDescription,
    },
    robots: { index: true, follow: true },
  };
}

export function articleLanguageAlternates(article: Article): Record<string, string> | undefined {
  const other = pairedArticle(article);
  if (!other) return undefined;
  const english = article.lang === "en" ? article : other;
  const arabic = article.lang === "ar" ? article : other;
  return {
    en: `/blog/${english.slug}`,
    ar: `/blog/${arabic.slug}`,
    "x-default": `/blog/${english.slug}`,
  };
}

export function articleMetadata(article: Article): Metadata {
  const path = `/blog/${article.slug}`;
  const fullTitle = `${article.title} | ${SITE_NAME}`;
  const image = article.cover
    ? [{ url: article.cover, alt: article.coverAlt ?? article.title, width: 1600, height: 900 }]
    : undefined;
  const languages = articleLanguageAlternates(article);

  return {
    title: article.title,
    description: article.description,
    authors: [{ name: article.author }],
    alternates: {
      canonical: path,
      ...(languages ? { languages } : {}),
    },
    openGraph: {
      type: "article",
      locale: article.lang === "ar" ? "ar_AE" : "en_AE",
      url: path,
      siteName: `${SITE_NAME} (صفحة جديدة)`,
      title: fullTitle,
      description: article.description,
      publishedTime: article.date,
      ...(article.updated ? { modifiedTime: article.updated } : {}),
      authors: [article.author],
      tags: article.tags,
      ...(image ? { images: image } : {}),
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: fullTitle,
      description: article.description,
      ...(image ? { images: image.map((item) => item.url) } : {}),
    },
    robots: { index: true, follow: true },
  };
}
