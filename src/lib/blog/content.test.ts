import { parseArticleSource, getPublishedArticles, clearArticleCache, pairedArticle } from "@/lib/blog/articles";
import { articleJsonLd } from "@/lib/blog/schema";
import { articleMetadata } from "@/lib/blog/metadata";
import { extractToc } from "@/lib/blog/headings";
import { relatedArticles } from "@/lib/blog/related";
import { buildRss } from "@/lib/blog/rss";
import { buildShareLinks } from "@/lib/blog/share";
import { homeFaqJsonLd, siteJsonLd } from "@/lib/seo/site";
import { buildSitemap } from "@/lib/seo/sitemap";
import { en } from "@/i18n/en";
import { institutions } from "@/data/institutions";
import { describe, expect, it } from "vitest";

const draft = `---
title: "Draft essay"
description: "A draft that must stay out of the public site."
date: "2026-12-17"
author: "Safha Jadida"
tags:
  - University Websites
lang: "en"
slug: "draft-essay"
published: false
faqs: []
---

This draft is not for publication.
`;

describe("blog content", () => {
  it("keeps drafts out of the published set", () => {
    const article = parseArticleSource("draft-essay.mdx", draft);
    expect(article.published).toBe(false);
    expect(getPublishedArticles().some((item) => item.slug === "draft-essay")).toBe(false);
  });

  it("publishes three English essays and their Arabic pairs", () => {
    clearArticleCache();
    const articles = getPublishedArticles();
    expect(articles.map((article) => article.slug).sort()).toEqual([
      "ai-ready-university-websites",
      "ai-ready-university-websites-ar",
      "compare-university-tuition-fees-abu-dhabi-dubai",
      "compare-university-tuition-fees-abu-dhabi-dubai-ar",
      "why-gulf-universities-lose-applicants-on-mobile",
      "why-gulf-universities-lose-applicants-on-mobile-ar",
    ]);
    const english = articles.filter((article) => article.lang === "en");
    const arabic = articles.filter((article) => article.lang === "ar");
    expect(english).toHaveLength(3);
    expect(arabic).toHaveLength(3);
    for (const article of english) {
      expect(article.faqs).toHaveLength(3);
      expect(article.author).toBe("Safha Jadida");
      expect(article.wordCount, `${article.slug} ${article.wordCount}`).toBeGreaterThanOrEqual(800);
      expect(article.wordCount, `${article.slug} ${article.wordCount}`).toBeLessThanOrEqual(1200);
      expect(article.toc.length).toBeGreaterThanOrEqual(3);
      const pair = pairedArticle(article);
      expect(pair?.lang).toBe("ar");
      expect(pair?.translationOf).toBe(article.slug);
      expect(pair?.faqs).toHaveLength(3);
      expect(pair?.author).toBe("صفحة جديدة");
      expect(pair && pair.wordCount).toBeGreaterThanOrEqual(700);
      expect(pair?.toc.length).toBeGreaterThanOrEqual(3);
    }
    const tuition = arabic.find((article) => article.slug === "compare-university-tuition-fees-abu-dhabi-dubai-ar");
    expect(tuition?.body).toContain("1,230");
    expect(tuition?.body).toContain("56,250");
    expect(tuition?.body).toContain("126,000");
    expect(tuition?.body).toContain("89,250");
    const mobile = arabic.find((article) => article.slug === "why-gulf-universities-lose-applicants-on-mobile-ar");
    expect(mobile?.body).toContain("37");
    expect(mobile?.body).toContain("11");
    const ai = arabic.find((article) => article.slug === "ai-ready-university-websites-ar");
    expect(ai?.body).toContain("llms.txt");
    expect(ai?.body).toContain("robots.txt");
    expect(ai?.body).toContain("لا شيء هنا يضمن استشهادًا");
    for (const article of articles) {
      expect(article.body).not.toContain("/#top");
      expect(article.body).toContain("/#audit");
      expect(article.body).not.toMatch(/Renewal Sprint|مشروع تجديد الموقع/);
    }
  });

  it("rejects a slug that does not match the filename", () => {
    expect(() =>
      parseArticleSource(
        "wrong-file.mdx",
        draft.replace('slug: "draft-essay"', 'slug: "other-slug"').replace("published: false", "published: true"),
      ),
    ).toThrow(/slug/);
  });

  it("builds a stable table of contents, including Arabic", () => {
    const toc = extractToc("## Why mobile matters\n\n### The second leak\n\n## Why mobile matters\n\n## لماذا تخسر الجامعات");
    expect(toc.map((item) => item.id)).toEqual([
      "why-mobile-matters",
      "the-second-leak",
      "why-mobile-matters-1",
      "لماذا-تخسر-الجامعات",
    ]);
  });

  it("prefers shared tags and does not cross languages", () => {
    const articles = getPublishedArticles();
    const tuition = articles.find((article) => article.slug === "compare-university-tuition-fees-abu-dhabi-dubai");
    expect(tuition).toBeDefined();
    const related = relatedArticles(tuition!, articles);
    expect(related.map((article) => article.slug)).toEqual([
      "why-gulf-universities-lose-applicants-on-mobile",
      "ai-ready-university-websites",
    ]);
    expect(related.every((article) => article.lang === "en")).toBe(true);
  });
});

describe("feeds and sitemap", () => {
  it("builds separate English and Arabic RSS feeds", () => {
    const articles = getPublishedArticles();
    const english = buildRss(articles, "en");
    const arabic = buildRss(articles, "ar");
    expect(english).toContain('<?xml version="1.0" encoding="UTF-8"?>');
    expect(english).toContain("<language>en</language>");
    expect(english).toContain("https://www.safhajadida.com/blog/why-gulf-universities-lose-applicants-on-mobile");
    expect(english).toContain("<dc:language>en</dc:language>");
    expect(english).toContain("Abu Dhabi &amp; Dubai");
    expect(english).not.toContain("لماذا تخسر");
    expect(english).not.toMatch(/&(?!amp;|lt;|gt;|quot;|apos;|#)/);
    expect(arabic).toContain("<language>ar</language>");
    expect(arabic).toContain("<dc:language>ar</dc:language>");
    expect(arabic).toContain("https://www.safhajadida.com/blog/why-gulf-universities-lose-applicants-on-mobile-ar");
    expect(arabic).not.toContain("why-gulf-universities-lose-applicants-on-mobile</link>");
    expect(arabic).not.toMatch(/&(?!amp;|lt;|gt;|quot;|apos;|#)/);
    expect(arabic.match(/<item>/g)).toHaveLength(3);
    expect(english.match(/<item>/g)).toHaveLength(3);
  });

  it("shares the canonical production URL", () => {
    const links = buildShareLinks(
      "https://www.safhajadida.com/blog/ai-ready-university-websites",
      "AI-ready university websites",
    );
    expect(links.linkedin).toContain(encodeURIComponent("https://www.safhajadida.com/blog/ai-ready-university-websites"));
    expect(links.x).toContain(encodeURIComponent("AI-ready university websites"));
    expect(links.whatsapp).toContain(encodeURIComponent("https://www.safhajadida.com/blog/ai-ready-university-websites"));
  });

  it("lists the public routes once and leaves drafts and feeds out", () => {
    const urls = buildSitemap().map((entry) => entry.url);
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls[0]).toBe("https://www.safhajadida.com");
    expect(urls).toContain("https://www.safhajadida.com/fees");
    expect(urls).toContain("https://www.safhajadida.com/blog");
    for (const institution of institutions) {
      expect(urls).toContain(`https://www.safhajadida.com/fees/${institution.slug}`);
    }
    expect(urls).toContain("https://www.safhajadida.com/blog/ai-ready-university-websites");
    expect(urls).toContain("https://www.safhajadida.com/blog/ai-ready-university-websites-ar");
    expect(urls).toContain("https://www.safhajadida.com/blog/compare-university-tuition-fees-abu-dhabi-dubai-ar");
    expect(urls).toContain("https://www.safhajadida.com/blog/why-gulf-universities-lose-applicants-on-mobile-ar");
    expect(urls.some((url) => url.includes("draft"))).toBe(false);
    expect(urls.some((url) => url.endsWith(".xml"))).toBe(false);
    expect(urls.every((url) => url.startsWith("https://www.safhajadida.com"))).toBe(true);
  });

  it("publishes reciprocal hreflang and Arabic inLanguage", () => {
    clearArticleCache();
    const english = getPublishedArticles().find((article) => article.slug === "ai-ready-university-websites");
    const arabic = getPublishedArticles().find((article) => article.slug === "ai-ready-university-websites-ar");
    expect(english && arabic).toBeTruthy();
    if (!english || !arabic) return;
    const englishMeta = articleMetadata(english);
    const arabicMeta = articleMetadata(arabic);
    const languages = {
      en: "/blog/ai-ready-university-websites",
      ar: "/blog/ai-ready-university-websites-ar",
      "x-default": "/blog/ai-ready-university-websites",
    };
    expect(englishMeta.alternates?.canonical).toBe("/blog/ai-ready-university-websites");
    expect(arabicMeta.alternates?.canonical).toBe("/blog/ai-ready-university-websites-ar");
    expect(englishMeta.alternates?.languages).toEqual(languages);
    expect(arabicMeta.alternates?.languages).toEqual(languages);
    const graph = articleJsonLd(arabic)["@graph"] as Array<{ "@type": string; inLanguage?: string }>;
    expect(graph.find((node) => node["@type"] === "BlogPosting")?.inLanguage).toBe("ar");
    const sitemap = buildSitemap();
    const englishEntry = sitemap.find((entry) => entry.url.endsWith("/blog/ai-ready-university-websites"));
    const arabicEntry = sitemap.find((entry) => entry.url.endsWith("/blog/ai-ready-university-websites-ar"));
    expect(englishEntry?.alternates?.languages?.en).toBe("https://www.safhajadida.com/blog/ai-ready-university-websites");
    expect(englishEntry?.alternates?.languages?.ar).toBe("https://www.safhajadida.com/blog/ai-ready-university-websites-ar");
    expect(arabicEntry?.alternates?.languages?.en).toBe(englishEntry?.alternates?.languages?.en);
    expect(arabicEntry?.alternates?.languages?.["x-default"]).toBe(
      "https://www.safhajadida.com/blog/ai-ready-university-websites",
    );
  });
});

describe("site structured data", () => {
  it("publishes one organization and one website, and keeps FAQ on the homepage copy", () => {
    const graph = siteJsonLd()["@graph"] as Array<{ "@type": string }>;
    expect(graph.filter((node) => node["@type"] === "Organization")).toHaveLength(1);
    expect(graph.filter((node) => node["@type"] === "WebSite")).toHaveLength(1);
    expect(graph.filter((node) => node["@type"] === "SoftwareApplication")).toHaveLength(1);
    expect(graph.some((node) => node["@type"] === "FAQPage")).toBe(false);
    const software = graph.find((node) => node["@type"] === "SoftwareApplication") as unknown as {
      applicationCategory: string;
      offers: { itemListElement: Array<{ name: string; price?: string }> };
    };
    expect(software.applicationCategory).toBe("EducationalApplication");
    const launch = software.offers.itemListElement.find((offer) => offer.name === "Platform Launch");
    expect(launch).toBeTruthy();
    expect(launch?.price).toBeUndefined();
    const organization = graph.find((node) => node["@type"] === "Organization") as unknown as {
      name: string;
      email: string;
      sameAs: string[];
    };
    expect(organization.name).toBe("Safha Jadida - صفحة جديدة");
    expect(organization.email).toBe("hello@safhajadida.com");
    expect(organization.sameAs).toContain("https://www.linkedin.com/company/safhajadida/");
    const faq = homeFaqJsonLd();
    expect(faq.mainEntity).toHaveLength(en.faq.items.length);
    expect(faq.mainEntity.map((item) => item.name)).toEqual(en.faq.items.map((item) => item.question));
  });
});
