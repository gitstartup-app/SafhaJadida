import { createSlugger } from "@/lib/blog/slug";

export interface TocItem {
  depth: 2 | 3;
  text: string;
  id: string;
}

type HastNode = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
};

function plainHeading(value: string): string {
  return value
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`]/g, "")
    .trim();
}

export function extractToc(markdown: string): TocItem[] {
  const slugger = createSlugger();
  const items: TocItem[] = [];
  let inFence = false;

  for (const line of markdown.split("\n")) {
    if (line.trim().startsWith("```")) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const match = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match?.[1] || !match[2]) continue;
    const text = plainHeading(match[2]);
    if (!text) continue;
    items.push({
      depth: match[1].length === 2 ? 2 : 3,
      text,
      id: slugger.slug(text),
    });
  }

  return items;
}

function collectText(node: HastNode): string {
  if (node.type === "text") return node.value ?? "";
  return (node.children ?? []).map(collectText).join("");
}

/** Adds the same ids extractToc() produces. Only h2 and h3, so the sequences stay aligned. */
export function rehypeHeadingIds() {
  return (tree: HastNode) => {
    const slugger = createSlugger();
    const visit = (node: HastNode) => {
      if (node.type === "element" && (node.tagName === "h2" || node.tagName === "h3")) {
        const text = collectText(node).replace(/\s+/g, " ").trim();
        node.properties = { ...node.properties, id: slugger.slug(text) };
      }
      node.children?.forEach(visit);
    };
    visit(tree);
  };
}
