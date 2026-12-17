import { FeesShell } from "@/components/fees/FeesShell";
import { BlogIndex } from "@/components/blog/BlogIndex";
import { blogIndexMetadata } from "@/lib/blog/metadata";
import { getPublishedSummaries } from "@/lib/blog/articles";

export const metadata = blogIndexMetadata();

export default function BlogPage() {
  const articles = getPublishedSummaries();
  return (
    <FeesShell>
      <BlogIndex articles={articles} />
    </FeesShell>
  );
}
