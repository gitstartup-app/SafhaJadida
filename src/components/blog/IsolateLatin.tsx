const LATIN_RUN =
  /(?:[A-Za-z][A-Za-z0-9+._:-]*(?:\s+[A-Za-z][A-Za-z0-9+._:-]*)*|\d{4}\/\d{2,4}|\/[A-Za-z0-9._/-]+)/g;

export function IsolateLatin({ text, enabled }: { text: string; enabled: boolean }) {
  if (!enabled) return text;

  const parts: Array<string | { latin: string; index: number }> = [];
  let lastIndex = 0;
  for (const match of text.matchAll(LATIN_RUN)) {
    const index = match.index ?? 0;
    if (index > lastIndex) parts.push(text.slice(lastIndex, index));
    parts.push({ latin: match[0], index });
    lastIndex = index + match[0].length;
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  if (parts.length === 0) return text;

  return parts.map((part) =>
    typeof part === "string" ? (
      part
    ) : (
      <bdi key={`${part.index}-${part.latin}`} dir="ltr">
        {part.latin}
      </bdi>
    ),
  );
}
