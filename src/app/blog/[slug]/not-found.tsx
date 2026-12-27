import type { Metadata } from "next";
import { BlogNotFound } from "@/components/blog/BlogNotFound";
import { FeesShell } from "@/components/fees/FeesShell";
import { en } from "@/i18n/en";

export const metadata: Metadata = {
  title: en.blog.notFoundTitle,
  description: en.blog.notFoundBody,
  robots: { index: false, follow: false },
};

export default function BlogArticleNotFoundPage() {
  return (
    <FeesShell>
      <BlogNotFound />
    </FeesShell>
  );
}
