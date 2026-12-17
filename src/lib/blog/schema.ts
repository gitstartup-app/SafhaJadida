import { getDictionary } from "@/i18n";
import type { Article } from "@/lib/blog/articles";
import { breadcrumbList, faqPage } from "@/lib/seo/jsonLd";
import { SITE_URL, absoluteUrl } from "@/lib/site";

export function articleJsonLd(article: Article) {
  const url = absoluteUrl(`/blog/${article.slug}`);
  const crumbs = getDictionary(article.lang).blog;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: article.title,
        description: article.description,
        datePublished: article.date,
        ...(article.updated ? { dateModified: article.updated } : {}),
        inLanguage: article.lang,
        author: { "@id": `${SITE_URL}/#organization` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        url,
        ...(article.cover ? { image: [absoluteUrl(article.cover)] } : {}),
      },
      breadcrumbList(`${url}#breadcrumb`, [
        { name: crumbs.crumbHome, url: absoluteUrl("/") },
        { name: crumbs.crumbBlog, url: absoluteUrl("/blog") },
        { name: article.title, url },
      ]),
      faqPage(`${url}#faq`, article.faqs),
    ],
  };
}
