const LATIN_RUN =
  /(?:[A-Za-z][A-Za-z0-9+._:-]*(?:\s+[A-Za-z][A-Za-z0-9+._:-]*)*|\d{4}\/\d{2,4}|\/[A-Za-z0-9._/-]+)/g;

function withBoundarySpaces(text: string): string {
  return text.replace(
    /([\u0600-\u06FF])([A-Za-z0-9])/g,
    "$1 $2",
  ).replace(
    /([A-Za-z0-9._])([\u0600-\u06FF])/g,
    "$1 $2",
  );
}

export function IsolateLatin({ text, enabled }: { text: string; enabled: boolean }) {
  if (!enabled) return text;

  const spaced = withBoundarySpaces(text);
  const parts: Array<string | { latin: string; index: number }> = [];
  let lastIndex = 0;
  for (const match of spaced.matchAll(LATIN_RUN)) {
    const index = match.index ?? 0;
    if (index > lastIndex) parts.push(spaced.slice(lastIndex, index));
    parts.push({ latin: match[0], index });
    lastIndex = index + match[0].length;
  }
  if (lastIndex < spaced.length) parts.push(spaced.slice(lastIndex));
  if (parts.length === 0) return spaced;

  const nodes: Array<string | ReturnType<typeof latinNode>> = [];
  parts.forEach((part, partIndex) => {
    const prev = parts[partIndex - 1];
    if (prev) {
      const prevText = typeof prev === "string" ? prev : prev.latin;
      const nextText = typeof part === "string" ? part : part.latin;
      if (prevText && nextText && !/\s$/.test(prevText) && !/^\s/.test(nextText)) {
        nodes.push(" ");
      }
    }
    nodes.push(
      typeof part === "string"
        ? part
        : latinNode(part.latin, `${part.index}-${part.latin}-${partIndex}`),
    );
  });
  return nodes;
}

function latinNode(latin: string, key: string) {
  return (
    <bdi key={key} dir="ltr">
      {latin}
    </bdi>
  );
}
