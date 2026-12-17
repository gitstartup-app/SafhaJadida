import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

const namedCrawlers = [
  "Googlebot",
  "Bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ClaudeBot",
  "PerplexityBot",
  "Google-Extended",
];

/**
 * Allowing a crawler lets it request pages. It does not guarantee inclusion,
 * ranking, or citation in an AI answer.
 * No Disallow rules: CSS, JavaScript, and images must stay fetchable.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...namedCrawlers.map((userAgent) => ({ userAgent, allow: "/" })),
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: absoluteUrl("/"),
  };
}
