import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/lead/route";
import { LeadDeliveryError } from "@/lib/leads/email";
import { resetRateLimitStore } from "@/lib/leads/rateLimit";

const sendLeadEmail = vi.hoisted(() => vi.fn());
const recordLeadInSheet = vi.hoisted(() => vi.fn());

vi.mock("@/lib/leads/email", async () => {
  const actual = await vi.importActual<typeof import("@/lib/leads/email")>(
    "@/lib/leads/email"
  );
  return { ...actual, sendLeadEmail };
});

vi.mock("@/lib/leads/sheets", async () => {
  const actual = await vi.importActual<typeof import("@/lib/leads/sheets")>(
    "@/lib/leads/sheets"
  );
  return { ...actual, recordLeadInSheet };
});

const validContact = {
  type: "contact",
  name: "  Dr. Sara Al-Mansoori  ",
  institution: "Al Noor University",
  email: "sara@alnoor.edu.ae",
  website: "https://alnoor.edu.ae/admissions",
  plan: "homepage-preview",
  institution_type: "university",
  founding_interest: false,
  message: "We need a bilingual admissions homepage before the next intake.",
  language: "en",
  company_website: "",
  utm_source: "newsletter",
  utm_medium: "email",
};

function post(
  body: unknown,
  ip = "203.0.113.10",
  init?: { raw?: string; headers?: Record<string, string> }
) {
  return POST(
    new Request("http://localhost/api/lead", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-vercel-forwarded-for": ip,
        "x-forwarded-for": "198.51.100.9",
        ...init?.headers,
      },
      body: init?.raw ?? JSON.stringify(body),
    })
  );
}

describe("POST /api/lead", () => {
  beforeEach(() => {
    resetRateLimitStore();
    sendLeadEmail.mockReset();
    recordLeadInSheet.mockReset();
    sendLeadEmail.mockResolvedValue(undefined);
    recordLeadInSheet.mockResolvedValue("skipped");
    vi.stubEnv("VERCEL", "1");
    vi.spyOn(console, "info").mockImplementation(() => {});
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("returns field errors when contact fields are missing", async () => {
    const response = await post({ type: "contact" });
    expect(response.status).toBe(400);
    const body = await response.json();
    expect(body).toEqual({
      ok: false,
      error: "validation_error",
      fields: {
        name: "required",
        institution: "required",
        email: "required",
        website: "required",
        plan: "required",
        institution_type: "required",
        message: "required",
        language: "required",
      },
    });
    expect(sendLeadEmail).not.toHaveBeenCalled();
    expect(recordLeadInSheet).not.toHaveBeenCalled();
  });

  it("rejects an invalid email", async () => {
    const response = await post({ ...validContact, email: "not-an-email" });
    expect(response.status).toBe(400);
    const body = await response.json();
    expect(body.fields.email).toBe("invalid_email");
    expect(sendLeadEmail).not.toHaveBeenCalled();
  });

  it("rejects an invalid website URL", async () => {
    const response = await post({ ...validContact, website: "ftp://files.example.com" });
    expect(response.status).toBe(400);
    const body = await response.json();
    expect(body.fields.website).toBe("invalid_url");
  });

  it("rejects an unsupported plan", async () => {
    const response = await post({ ...validContact, plan: "enterprise" });
    expect(response.status).toBe(400);
    const body = await response.json();
    expect(body.fields.plan).toBe("invalid_plan");
  });

  it("rejects an unsupported institution type", async () => {
    const response = await post({ ...validContact, institution_type: "academy" });
    expect(response.status).toBe(400);
    const body = await response.json();
    expect(body.fields.institution_type).toBe("invalid_institution_type");
  });

  it("rejects an audit submission without an email", async () => {
    const response = await post({
      type: "audit",
      audited_url: "https://university.edu.ae",
      language: "ar",
    });
    expect(response.status).toBe(400);
    const body = await response.json();
    expect(body.fields.email).toBe("required");
    expect(body.fields.audited_url).toBeUndefined();
  });

  it("rejects an invalid audited URL", async () => {
    const response = await post({
      type: "audit",
      email: "dean@university.edu.ae",
      audited_url: "not a url",
    });
    expect(response.status).toBe(400);
    const body = await response.json();
    expect(body.fields.audited_url).toBe("invalid_url");
  });

  it("rejects malformed JSON", async () => {
    const response = await post(null, "203.0.113.20", { raw: "{" });
    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({
      ok: false,
      error: "malformed_json",
    });
  });

  it("rejects an unsupported submission type", async () => {
    const response = await post({ type: "newsletter", email: "a@b.co" });
    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({
      ok: false,
      error: "unsupported_type",
    });
    expect(sendLeadEmail).not.toHaveBeenCalled();
  });

  it("rejects an oversized body", async () => {
    const response = await post(null, "203.0.113.21", {
      raw: `{"type":"contact","message":"${"a".repeat(40_000)}"}`,
    });
    expect(response.status).toBe(413);
    await expect(response.json()).resolves.toEqual({
      ok: false,
      error: "payload_too_large",
    });
  });

  it("returns a fake success for a filled honeypot and does not deliver", async () => {
    const response = await post({
      type: "contact",
      company_website: "https://spam.example",
    });
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.ok).toBe(true);
    expect(body.referenceId).toMatch(/^SJ-/);
    expect(sendLeadEmail).not.toHaveBeenCalled();
    expect(recordLeadInSheet).not.toHaveBeenCalled();
  });

  it("returns 429 after 5 submissions from the same IP", async () => {
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const response = await post(validContact, "203.0.113.50");
      expect(response.status).toBe(200);
    }
    const blocked = await post(validContact, "203.0.113.50");
    expect(blocked.status).toBe(429);
    expect(blocked.headers.get("retry-after")).toBeTruthy();
    await expect(blocked.json()).resolves.toMatchObject({
      ok: false,
      error: "rate_limited",
    });
    expect(sendLeadEmail).toHaveBeenCalledTimes(5);
  });

  it("does not trust a client-supplied IP when the request is not on Vercel", async () => {
    vi.stubEnv("VERCEL", "");
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const response = await post(validContact, `203.0.113.${attempt + 1}`);
      expect(response.status).toBe(200);
    }
    const blocked = await post(validContact, "203.0.113.99");
    expect(blocked.status).toBe(429);
  });

  it("sends email and records a trimmed contact lead", async () => {
    recordLeadInSheet.mockResolvedValue("sent");
    const response = await post({
      ...validContact,
      utm_campaign: "spring-intake",
    });
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.ok).toBe(true);
    expect(body.referenceId).toMatch(/^SJ-/);

    expect(sendLeadEmail).toHaveBeenCalledTimes(1);
    const lead = sendLeadEmail.mock.calls[0]?.[0];
    expect(lead).toMatchObject({
      type: "contact",
      name: "Dr. Sara Al-Mansoori",
      institution: "Al Noor University",
      email: "sara@alnoor.edu.ae",
      website: "https://alnoor.edu.ae/admissions",
      plan: "homepage-preview",
      language: "en",
      utm: {
        utm_source: "newsletter",
        utm_medium: "email",
        utm_campaign: "spring-intake",
      },
    });
    expect(lead.utm.utm_term).toBeUndefined();
    expect(recordLeadInSheet).toHaveBeenCalledWith(lead);
  });

  it("does not return success when email delivery fails", async () => {
    sendLeadEmail.mockRejectedValue(new LeadDeliveryError("provider_rejected"));
    const response = await post(validContact, "203.0.113.60");
    expect(response.status).toBe(502);
    const body = await response.json();
    expect(body.ok).not.toBe(true);
    expect(body.error).toBe("delivery_failed");
    expect(recordLeadInSheet).not.toHaveBeenCalled();
  });

  it("keeps a successful email when the sheet record fails", async () => {
    recordLeadInSheet.mockResolvedValue("failed");
    const response = await post(validContact, "203.0.113.61");
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.ok).toBe(true);
    expect(sendLeadEmail).toHaveBeenCalledTimes(1);
  });

  it("succeeds when Google Sheets is not configured", async () => {
    recordLeadInSheet.mockResolvedValue("skipped");
    const response = await post(
      {
        type: "audit",
        email: "dean@university.edu.ae",
        audited_url: "university.edu.ae",
        language: "ar",
        utm_source: "partner",
      },
      "203.0.113.62"
    );
    expect(response.status).toBe(200);
    const lead = sendLeadEmail.mock.calls[0]?.[0];
    expect(lead).toMatchObject({
      type: "audit",
      email: "dean@university.edu.ae",
      auditedUrl: "https://university.edu.ae/",
      language: "ar",
      utm: { utm_source: "partner" },
    });
    expect(recordLeadInSheet).toHaveBeenCalledTimes(1);
  });
});
