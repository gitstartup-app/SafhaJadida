import { getPublishedArticles } from "@/lib/blog/articles";
import { buildRss } from "@/lib/blog/rss";

export const dynamic = "force-static";

export function GET() {
  const xml = buildRss(getPublishedArticles(), "ar");
  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
