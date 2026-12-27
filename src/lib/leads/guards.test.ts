import { afterEach, describe, expect, it, vi } from "vitest";
import { consumeRateLimit, resetRateLimitStore } from "@/lib/leads/rateLimit";
import { resolveClientIp } from "@/lib/leads/clientIp";
import { validateLead } from "@/lib/leads/validate";

describe("rate limiter", () => {
  it("allows 5 calls per key inside 10 minutes and then opens the window", () => {
    resetRateLimitStore();
    const start = 1_700_000_000_000;
    for (let attempt = 0; attempt < 5; attempt += 1) {
      expect(consumeRateLimit("lead:1", start + attempt).allowed).toBe(true);
    }
    const blocked = consumeRateLimit("lead:1", start + 6);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);

    const later = start + 10 * 60 * 1000;
    expect(consumeRateLimit("lead:1", later).allowed).toBe(true);
  });
});

describe("client IP", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("uses the Vercel platform header and ignores a spoofed forwarding header", () => {
    vi.stubEnv("VERCEL", "1");
    const ip = resolveClientIp(
      new Headers({
        "x-forwarded-for": "1.2.3.4",
        "x-vercel-forwarded-for": "203.0.113.8, 10.0.0.4",
      })
    );
    expect(ip).toBe("203.0.113.8");
  });

  it("does not trust client IP headers off Vercel", () => {
    vi.stubEnv("VERCEL", "");
    const ip = resolveClientIp(
      new Headers({
        "x-forwarded-for": "1.2.3.4",
        "x-real-ip": "5.6.7.8",
        "x-vercel-forwarded-for": "9.9.9.9",
      })
    );
    expect(ip).toBe("unattributed");
  });
});

describe("lead validation details", () => {
  it("trims contact fields and accepts website_url as an alias", () => {
    const result = validateLead({
      type: "contact",
      name: "  Sara  ",
      institution: " Al Noor ",
      email: " sara@alnoor.edu.ae ",
      website_url: "alnoor.edu.ae",
      plan: "free-audit",
      institution_type: "university",
      message: "1234567890",
      language: "ar",
    });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.lead).toMatchObject({
      type: "contact",
      name: "Sara",
      institution: "Al Noor",
      email: "sara@alnoor.edu.ae",
      website: "https://alnoor.edu.ae/",
      language: "ar",
    });
  });

  it("does not require contact fields on an audit submission", () => {
    const result = validateLead({
      type: "audit",
      email: "dean@university.edu.ae",
      audited_url: "https://university.edu.ae/en",
    });
    expect(result.ok).toBe(true);
  });

  it("rejects a message outside the length limits", () => {
    const tooShort = validateLead({
      type: "contact",
      name: "Sara",
      institution: "Al Noor",
      email: "sara@alnoor.edu.ae",
      website: "https://alnoor.edu.ae",
      plan: "care-plan",
      institution_type: "school",
      message: "short",
      language: "en",
    });
    expect(tooShort.ok).toBe(false);
    if (tooShort.ok || tooShort.error !== "validation_error") return;
    expect(tooShort.fields.message).toBe("too_short");
  });
});
