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
    let index = match.index ?? 0;
    let latin = match[0];
    if (index > lastIndex && spaced[index - 1] === "(") {
      index -= 1;
      latin = `(${latin}`;
    }
    let end = (match.index ?? 0) + match[0].length;
    while (/[.,;:!?)]/.test(spaced[end] ?? "")) {
      latin += spaced[end];
      end += 1;
    }
    if (index > lastIndex) parts.push(spaced.slice(lastIndex, index));
    parts.push({ latin, index });
    lastIndex = end;
  }
  if (lastIndex < spaced.length) parts.push(spaced.slice(lastIndex));
  if (parts.length === 0) return spaced;

  const nodes: Array<string | ReturnType<typeof latinNode>> = [];
  parts.forEach((part, partIndex) => {
    const prev = parts[partIndex - 1];
    let text = typeof part === "string" ? part : part.latin;
    if (prev) {
      const prevText = typeof prev === "string" ? prev : prev.latin;
      const prevChar = prevText.trimEnd().slice(-1);
      const nextChar = text.trimStart().slice(0, 1);
      const arabicLatinBoundary =
        (/[\u0600-\u06FF]/.test(prevChar) && /[A-Za-z0-9]/.test(nextChar)) ||
        (/[A-Za-z0-9]/.test(prevChar) && /[\u0600-\u06FF]/.test(nextChar));
      if (
        arabicLatinBoundary &&
        prevText &&
        text &&
        !/\s$/.test(prevText) &&
        !/^\s/.test(text)
      ) {
        if (typeof prev === "string") {
          const last = nodes.length - 1;
          if (typeof nodes[last] === "string") nodes[last] = `${nodes[last]} `;
        } else {
          text = ` ${text}`;
        }
      }
    }
    nodes.push(
      typeof part === "string"
        ? text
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
