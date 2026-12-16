import { UTM_KEYS, type UtmKey, type UtmParams } from "@/lib/leads/types";

const STORAGE_KEY = "safha-jadida-utm";
const MAX_UTM_LENGTH = 200;

export interface UtmStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

function assignUtm(target: UtmParams, key: UtmKey, raw: string) {
  const value = raw.trim().slice(0, MAX_UTM_LENGTH);
  if (value) target[key] = value;
}

function sanitizeStoredUtm(value: unknown): UtmParams {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const record = value as Record<string, unknown>;
  const result: UtmParams = {};
  for (const key of UTM_KEYS) {
    const raw = record[key];
    if (typeof raw === "string") assignUtm(result, key, raw);
  }
  return result;
}

/**
 * Reads UTM parameters from a query string. Missing parameters are omitted.
 * When the query has none, a previously stored set is returned so in-page
 * navigation does not drop the campaign that landed the visitor.
 */
export function captureUtm(search: string, storage?: UtmStorage): UtmParams {
  const query = search.startsWith("?") ? search.slice(1) : search;
  const params = new URLSearchParams(query);
  const found: UtmParams = {};
  let any = false;

  for (const key of UTM_KEYS) {
    const raw = params.get(key);
    if (raw == null) continue;
    const before = found[key];
    assignUtm(found, key, raw);
    if (found[key] && found[key] !== before) any = true;
  }

  if (any) {
    try {
      storage?.setItem(STORAGE_KEY, JSON.stringify(found));
    } catch {
      // Ignore storage write failures and still return the live query values.
    }
    return found;
  }

  if (!storage) return {};

  try {
    const saved = storage.getItem(STORAGE_KEY);
    if (!saved) return {};
    return sanitizeStoredUtm(JSON.parse(saved) as unknown);
  } catch {
    return {};
  }
}

export function readUtmParams(): UtmParams {
  if (typeof window === "undefined") return {};
  try {
    return captureUtm(window.location.search, window.sessionStorage);
  } catch {
    return captureUtm(window.location.search);
  }
}
