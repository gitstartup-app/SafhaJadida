import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { extractToc, type TocItem } from "@/lib/blog/headings";
import { countWords, readingTimeMinutes } from "@/lib/blog/readingTime";

export type ArticleLang = "en" | "ar";

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface Article {
  title: string;
  description: string;
  date: string;
  updated?: string;
  author: string;
  tags: string[];
  lang: ArticleLang;
  slug: string;
  /** Slug of the essay in the other language. Both sides must point at each other. */
  translationOf?: string;
  cover?: string;
  coverAlt?: string;
  published: boolean;
  faqs: ArticleFaq[];
  body: string;
  readingMinutes: number;
  wordCount: number;
  toc: TocItem[];
  filename: string;
}

export type ArticleSummary = Omit<Article, "body" | "faqs" | "filename">;

export class ArticleContentError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ArticleContentError";
  }
}

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const COVER = /^\/images\/blog\/[a-z0-9-]+\.(?:webp|jpe?g|png)$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isoDate(value: unknown, field: string, filename: string): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === "string" && DATE.test(value) && !Number.isNaN(Date.parse(`${value}T00:00:00Z`))) {
    return value;
  }
  throw new ArticleContentError(`${filename}: ${field} must be a YYYY-MM-DD date`);
}

function requiredString(data: Record<string, unknown>, field: string, filename: string): string {
  const value = data[field];
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new ArticleContentError(`${filename}: ${field} is required`);
  }
  return value.trim();
}

export function parseArticleSource(filename: string, source: string): Article {
  const parsed = matter(source);
  if (!isRecord(parsed.data)) {
    throw new ArticleContentError(`${filename}: frontmatter must be a mapping`);
  }
  const data = parsed.data;
  const stem = filename.replace(/\.mdx$/, "");
  const title = requiredString(data, "title", filename);
  const description = requiredString(data, "description", filename);
  const author = requiredString(data, "author", filename);
  const slug = requiredString(data, "slug", filename);
  const date = isoDate(data.date, "date", filename);
  const lang = data.lang;

  if (lang !== "en" && lang !== "ar") {
    throw new ArticleContentError(`${filename}: lang must be "en" or "ar"`);
  }
  if (!SLUG.test(slug) || slug !== stem) {
    throw new ArticleContentError(`${filename}: slug must match the filename and use lowercase words separated by hyphens`);
  }
  if (typeof data.published !== "boolean") {
    throw new ArticleContentError(`${filename}: published must be true or false`);
  }
  if (!Array.isArray(data.tags) || data.tags.length === 0 || data.tags.some((tag) => typeof tag !== "string" || tag.trim() === "")) {
    throw new ArticleContentError(`${filename}: tags must be a non-empty list of strings`);
  }
  let translationOf: string | undefined;
  if (data.translationOf != null) {
    if (typeof data.translationOf !== "string" || !SLUG.test(data.translationOf.trim())) {
      throw new ArticleContentError(`${filename}: translationOf must be a slug`);
    }
    translationOf = data.translationOf.trim();
    if (translationOf === slug) {
      throw new ArticleContentError(`${filename}: translationOf cannot point at itself`);
    }
  }

  const tags = data.tags.map((tag) => tag.trim());
  if (new Set(tags).size !== tags.length) {
    throw new ArticleContentError(`${filename}: tags must be unique`);
  }
  if (!Array.isArray(data.faqs)) {
    throw new ArticleContentError(`${filename}: faqs must be a list`);
  }

  const faqs = data.faqs.map((faq, index) => {
    if (!isRecord(faq)) {
      throw new ArticleContentError(`${filename}: faqs[${index}] must have a question and an answer`);
    }
    const question = faq.question;
    const answer = faq.answer;
    if (typeof question !== "string" || question.trim() === "" || typeof answer !== "string" || answer.trim() === "") {
      throw new ArticleContentError(`${filename}: faqs[${index}] needs a question and an answer`);
    }
    return { question: question.trim(), answer: answer.trim() };
  });

  if (data.published && faqs.length === 0) {
    throw new ArticleContentError(`${filename}: a published essay needs at least one FAQ`);
  }

  let updated: string | undefined;
  if (data.updated != null) {
    updated = isoDate(data.updated, "updated", filename);
  }

  let cover: string | undefined;
  let coverAlt: string | undefined;
  if (data.cover != null) {
    if (typeof data.cover !== "string" || !COVER.test(data.cover)) {
      throw new ArticleContentError(`${filename}: cover must be a local /images/blog/ file ending in .webp, .jpg, .jpeg, or .png`);
    }
    cover = data.cover;
    if (typeof data.coverAlt !== "string" || data.coverAlt.trim() === "") {
      throw new ArticleContentError(`${filename}: coverAlt is required when cover is set`);
    }
    coverAlt = data.coverAlt.trim();
    const coverFile = path.join(process.cwd(), "public", cover.slice(1));
    if (!fs.existsSync(coverFile)) {
      throw new ArticleContentError(`${filename}: cover file public${cover} does not exist`);
    }
  }

  const body = parsed.content.trim();
  if (data.published && body.length === 0) {
    throw new ArticleContentError(`${filename}: a published essay needs a body`);
  }

  const faqText = faqs.map((faq) => `${faq.question} ${faq.answer}`).join("\n");
  const readingSource = `${body}\n${faqText}`;

  return {
    title,
    description,
    date,
    ...(updated ? { updated } : {}),
    author,
    tags,
    lang,
    slug,
    ...(translationOf ? { translationOf } : {}),
    ...(cover ? { cover, coverAlt } : {}),
    published: data.published,
    faqs,
    body,
    readingMinutes: readingTimeMinutes(readingSource, lang),
    wordCount: countWords(body),
    toc: extractToc(body),
    filename,
  };
}

const CONTENT_DIR = path.join(process.cwd(), "content", "blog");

let cached: Article[] | null = null;

export function loadArticles(): Article[] {
  if (cached) return cached;
  if (!fs.existsSync(CONTENT_DIR)) {
    cached = [];
    return cached;
  }

  const filenames = fs
    .readdirSync(CONTENT_DIR)
    .filter((name) => name.endsWith(".mdx") && !name.startsWith("_"))
    .sort();

  const articles = filenames.map((filename) => {
    const source = fs.readFileSync(path.join(CONTENT_DIR, filename), "utf8");
    return parseArticleSource(filename, source);
  });

  const slugs = new Set<string>();
  for (const article of articles) {
    if (slugs.has(article.slug)) {
      throw new ArticleContentError(`Duplicate blog slug: ${article.slug}`);
    }
    slugs.add(article.slug);
  }

  for (const article of articles) {
    if (!article.translationOf) continue;
    const other = articles.find((item) => item.slug === article.translationOf);
    if (!other) {
      throw new ArticleContentError(`${article.filename}: translationOf "${article.translationOf}" does not exist`);
    }
    if (other.translationOf !== article.slug) {
      throw new ArticleContentError(`${article.filename}: translationOf is not reciprocal with ${other.filename}`);
    }
    if (other.lang === article.lang) {
      throw new ArticleContentError(`${article.filename}: translationOf must use the other language`);
    }
  }

  cached = articles;
  return articles;
}

export function toSummary(article: Article): ArticleSummary {
  const summary: ArticleSummary = {
    title: article.title,
    description: article.description,
    date: article.date,
    author: article.author,
    tags: article.tags,
    lang: article.lang,
    slug: article.slug,
    ...(article.translationOf ? { translationOf: article.translationOf } : {}),
    published: article.published,
    readingMinutes: article.readingMinutes,
    wordCount: article.wordCount,
    toc: article.toc,
  };
  if (article.updated) summary.updated = article.updated;
  if (article.cover) {
    summary.cover = article.cover;
    summary.coverAlt = article.coverAlt;
  }
  return summary;
}

export function getPublishedArticles(): Article[] {
  return loadArticles()
    .filter((article) => article.published)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export function getPublishedSummaries(): ArticleSummary[] {
  return getPublishedArticles().map(toSummary);
}

export function getPublishedArticle(slug: string): Article | undefined {
  return getPublishedArticles().find((article) => article.slug === slug);
}

/** The published essay explicitly paired with this one, or undefined when there is no pair. */
export function pairedArticle(article: Pick<Article, "slug" | "lang" | "translationOf">): Article | undefined {
  if (!article.translationOf) return undefined;
  const other = getPublishedArticle(article.translationOf);
  if (!other || other.translationOf !== article.slug || other.lang === article.lang) return undefined;
  return other;
}

/** Test helper. Content is read once per process. */
export function clearArticleCache(): void {
  cached = null;
}
