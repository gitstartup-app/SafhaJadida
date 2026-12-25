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

const LATIN_RUN = /(?:[A-Za-z][A-Za-z0-9+._:-]*|\d{4}\/\d{2,4}|\/[A-Za-z0-9._/-]+)/g;

function isolateLatinInText(value: string): HastNode[] {
  const nodes: HastNode[] = [];
  let lastIndex = 0;
  for (const match of value.matchAll(LATIN_RUN)) {
    const index = match.index ?? 0;
    if (index > lastIndex) {
      nodes.push({ type: "text", value: value.slice(lastIndex, index) });
    }
    nodes.push({
      type: "element",
      tagName: "bdi",
      properties: { dir: "ltr" },
      children: [{ type: "text", value: match[0] }],
    });
    lastIndex = index + match[0].length;
  }
  if (lastIndex < value.length) {
    nodes.push({ type: "text", value: value.slice(lastIndex) });
  }
  return nodes.length > 0 ? nodes : [{ type: "text", value }];
}

/** Wraps Latin identifiers and slash years so Arabic punctuation does not scramble around them. */
export function rehypeIsolateLatin() {
  return (tree: HastNode) => {
    const visit = (node: HastNode) => {
      if (!node.children) return;
      if (node.tagName === "code" || node.tagName === "bdi" || node.tagName === "script") return;
      const next: HastNode[] = [];
      for (const child of node.children) {
        if (child.type === "text" && child.value) {
          next.push(...isolateLatinInText(child.value));
        } else {
          visit(child);
          next.push(child);
        }
      }
      node.children = next;
    };
    visit(tree);
  };
}
