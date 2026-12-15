export interface UrlValidationResult {
  valid: boolean;
  normalizedUrl: string;
  hostname: string;
  errorCode?: "empty" | "invalid";
}

/**
 * Normalizes and validates an institutional website URL.
 * Accepts inputs with or without protocol (e.g. "university.edu.ae" or "https://www.university.edu.sa/en").
 */
export function validateWebsiteUrl(rawInput: string): UrlValidationResult {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return {
      valid: false,
      normalizedUrl: "",
      hostname: "",
      errorCode: "empty",
    };
  }

  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(withProtocol);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return {
        valid: false,
        normalizedUrl: "",
        hostname: "",
        errorCode: "invalid",
      };
    }

    const hostname = parsed.hostname.toLowerCase();
    // Require a valid domain structure with at least one dot and a 2+ letter TLD
    const domainPattern =
      /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/i;

    if (!domainPattern.test(hostname)) {
      return {
        valid: false,
        normalizedUrl: "",
        hostname: "",
        errorCode: "invalid",
      };
    }

    return {
      valid: true,
      normalizedUrl: parsed.href,
      hostname,
    };
  } catch {
    return {
      valid: false,
      normalizedUrl: "",
      hostname: "",
      errorCode: "invalid",
    };
  }
}

export function isValidEmail(rawEmail: string): boolean {
  const trimmed = rawEmail.trim();
  if (!trimmed) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}
