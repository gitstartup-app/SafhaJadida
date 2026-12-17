export function stripMarkdown(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]+`/g, " ")
    .replace(/!\[[^\]]*]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^[>*-]\s+/gm, "")
    .replace(/\|/g, " ")
    .replace(/[*_~]/g, "");
}

export function countWords(text: string): number {
  const plain = stripMarkdown(text).replace(/[^\p{L}\p{N}\s'-]/gu, " ");
  const words = plain.trim().split(/\s+/).filter(Boolean);
  return words.length;
}

export function readingTimeMinutes(text: string, lang: "en" | "ar"): number {
  const words = countWords(text);
  const wordsPerMinute = lang === "ar" ? 180 : 220;
  return Math.max(1, Math.round(words / wordsPerMinute));
}
