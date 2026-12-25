import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { ArticleFaq } from "@/components/blog/ArticleFaq";
import { AuthorBox } from "@/components/blog/AuthorBox";
import { ArticleFrame } from "@/components/blog/ArticleFrame";
import { createMdxComponents } from "@/components/blog/mdx-components";
import { FeesShell } from "@/components/fees/FeesShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { getDictionary } from "@/i18n";
import { getPublishedArticle, getPublishedSummaries, pairedArticle, toSummary, type Article } from "@/lib/blog/articles";
import { rehypeHeadingIds, rehypeIsolateLatin } from "@/lib/blog/headings";
import { articleMetadata } from "@/lib/blog/metadata";
import { relatedArticles } from "@/lib/blog/related";
import { articleJsonLd } from "@/lib/blog/schema";
import { absoluteUrl } from "@/lib/site";

export function generateStaticParams() {
  return getPublishedSummaries().map((article) => ({ slug: article.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getPublishedArticle(slug);
  if (!article) return { title: "Essay not found", robots: { index: false, follow: false } };
  return articleMetadata(article);
}

async function renderBody(article: Article) {
  try {
    const { content } = await compileMDX({
      source: article.body,
      components: createMdxComponents(article.lang),
      options: {
        parseFrontmatter: false,
        blockJS: true,
        mdxOptions: {
          remarkPlugins: [remarkGfm],
          rehypePlugins:
            article.lang === "ar" ? [rehypeHeadingIds, rehypeIsolateLatin] : [rehypeHeadingIds],
        },
      },
    });
    return content;
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown MDX error";
    throw new Error(`Failed to compile content/blog/${article.filename}: ${message}`);
  }
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getPublishedArticle(slug);
  if (!article) notFound();

  const content = await renderBody(article);
  const summary = toSummary(article);
  const pair = pairedArticle(article);
  const related = relatedArticles(summary, getPublishedSummaries());
  const essay = getDictionary(article.lang).blog;
  const toc =
    article.toc.length >= 3
      ? [...article.toc, { depth: 2 as const, text: essay.faqHeading, id: "article-questions" }]
      : [];
  const dir = article.lang === "ar" ? "rtl" : "ltr";

  return (
    <FeesShell>
      <JsonLd data={articleJsonLd(article)} />
      <ArticleFrame
        article={summary}
        canonicalUrl={absoluteUrl(`/blog/${article.slug}`)}
        toc={toc}
        related={related}
        pair={pair ? toSummary(pair) : null}
      >
        <div className="editorial-prose" lang={article.lang} dir={dir}>
          {content}
        </div>
        <ArticleFaq article={article} />
        <AuthorBox lang={article.lang} />
      </ArticleFrame>
    </FeesShell>
  );
}
