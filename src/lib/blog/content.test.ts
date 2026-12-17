import { parseArticleSource, getPublishedArticles, clearArticleCache } from "@/lib/blog/articles";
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

  it("publishes the three English essays and no placeholder Arabic", () => {
    clearArticleCache();
    const articles = getPublishedArticles();
    expect(articles.map((article) => article.slug).sort()).toEqual([
      "ai-ready-university-websites",
      "compare-university-tuition-fees-abu-dhabi-dubai",
      "why-gulf-universities-lose-applicants-on-mobile",
    ]);
    expect(articles.every((article) => article.lang === "en")).toBe(true);
    for (const article of articles) {
      expect(article.faqs).toHaveLength(3);
      expect(article.author).toBe("Safha Jadida");
      expect(article.wordCount, `${article.slug} ${article.wordCount}`).toBeGreaterThanOrEqual(800);
      expect(article.wordCount, `${article.slug} ${article.wordCount}`).toBeLessThanOrEqual(1200);
      expect(article.toc.length).toBeGreaterThanOrEqual(3);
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
  it("builds an English RSS feed and an empty Arabic feed", () => {
    const articles = getPublishedArticles();
    const english = buildRss(articles, "en");
    const arabic = buildRss(articles, "ar");
    expect(english).toContain('<?xml version="1.0" encoding="UTF-8"?>');
    expect(english).toContain("<language>en</language>");
    expect(english).toContain("https://www.safhajadida.com/blog/why-gulf-universities-lose-applicants-on-mobile");
    expect(english).toContain("Abu Dhabi &amp; Dubai");
    expect(english).not.toMatch(/&(?!amp;|lt;|gt;|quot;|apos;|#)/);
    expect(arabic).toContain("<language>ar</language>");
    expect(arabic).not.toContain("<item>");
    expect(arabic).toContain("لا توجد مقالات عربية منشورة بعد");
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
    expect(urls.some((url) => url.includes("draft"))).toBe(false);
    expect(urls.some((url) => url.endsWith(".xml"))).toBe(false);
    expect(urls.every((url) => url.startsWith("https://www.safhajadida.com"))).toBe(true);
  });
});

describe("site structured data", () => {
  it("publishes one organization and one website, and keeps FAQ on the homepage copy", () => {
    const graph = siteJsonLd()["@graph"] as Array<{ "@type": string }>;
    expect(graph.filter((node) => node["@type"] === "Organization")).toHaveLength(1);
    expect(graph.filter((node) => node["@type"] === "WebSite")).toHaveLength(1);
    expect(graph.some((node) => node["@type"] === "FAQPage")).toBe(false);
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
