export const MAX_LEAD_BODY_BYTES = 32 * 1024;

export type BodyReadResult =
  | { ok: true; value: unknown }
  | {
      ok: false;
      status: 400 | 413 | 415;
      error: "malformed_json" | "payload_too_large" | "unsupported_media_type";
    };

function byteLength(text: string): number {
  return new TextEncoder().encode(text).byteLength;
}

async function readLimitedText(
  request: Request,
  maxBytes: number
): Promise<{ ok: true; text: string } | { ok: false }> {
  const reader = request.body?.getReader();
  if (!reader) {
    const text = await request.text();
    if (byteLength(text) > maxBytes) return { ok: false };
    return { ok: true, text };
  }

  const chunks: Uint8Array[] = [];
  let total = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (!value) continue;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel();
      return { ok: false };
    }
    chunks.push(value);
  }

  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return { ok: true, text: new TextDecoder().decode(merged) };
}

export async function readJsonBody(request: Request): Promise<BodyReadResult> {
  const contentType = request.headers.get("content-type");
  if (
    contentType &&
    !contentType.toLowerCase().includes("application/json")
  ) {
    return { ok: false, status: 415, error: "unsupported_media_type" };
  }

  const declared = request.headers.get("content-length");
  if (declared) {
    const length = Number(declared);
    if (!Number.isFinite(length) || length < 0) {
      return { ok: false, status: 400, error: "malformed_json" };
    }
    if (length > MAX_LEAD_BODY_BYTES) {
      return { ok: false, status: 413, error: "payload_too_large" };
    }
  }

  const limited = await readLimitedText(request, MAX_LEAD_BODY_BYTES);
  if (!limited.ok) {
    return { ok: false, status: 413, error: "payload_too_large" };
  }

  if (!limited.text.trim()) {
    return { ok: false, status: 400, error: "malformed_json" };
  }

  try {
    return { ok: true, value: JSON.parse(limited.text) as unknown };
  } catch {
    return { ok: false, status: 400, error: "malformed_json" };
  }
}
