import { afterEach, describe, expect, it, vi } from "vitest";
import {
  buildLeadEmail,
  formatDubaiTimestamp,
  LeadDeliveryError,
  sendLeadEmail,
} from "@/lib/leads/email";
import type { NormalizedLead } from "@/lib/leads/types";

const sendMock = vi.hoisted(() => vi.fn());

vi.mock("resend", () => {
  return {
    Resend: class {
      emails = { send: sendMock };
    },
  };
});

const contactLead: NormalizedLead = {
  type: "contact",
  name: "Ada <script>",
  institution: "Al Noor\r\nUniversity",
  email: "ada@alnoor.edu.ae",
  website: "https://alnoor.edu.ae/",
  plan: "renewal-sprint",
  institutionType: "university",
  foundingInterest: true,
  message: "Line one\n<img src=x onerror=alert(1)>",
  language: "en",
  utm: { utm_source: "partner" },
  submittedAt: "2026-06-15T08:30:00.000Z",
  referenceId: "SJ-TEST",
};

const auditLead: NormalizedLead = {
  type: "audit",
  email: "dean@university.edu.ae",
  auditedUrl: "https://university.edu.ae/",
  language: "ar",
  utm: {},
  submittedAt: "2026-06-15T08:30:00.000Z",
  referenceId: "SJ-AUDIT",
};

describe("lead email", () => {
  afterEach(() => {
    sendMock.mockReset();
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("formats the submission time in Asia/Dubai", () => {
    const formatted = formatDubaiTimestamp("2026-06-15T08:30:00.000Z");
    expect(formatted).toContain("12:30:00");
    expect(formatted).toContain("2026");
  });

  it("escapes user content in HTML and keeps a plain-text alternative", () => {
    const message = buildLeadEmail(contactLead);
    expect(message.subject).toBe(
      "New Safha Jadida lead — Al Noor University (renewal-sprint)"
    );
    expect(message.subject).not.toContain("\n");
    expect(message.html).toContain("&lt;script&gt;");
    expect(message.html).toContain("&lt;img src=x onerror=alert(1)&gt;");
    expect(message.html).not.toContain("<script>");
    expect(message.html).not.toContain("<img src=x");
    expect(message.text).toContain("Ada <script>");
    expect(message.text).toContain("Submission type: contact");
    expect(message.text).toContain("utm_source: partner");
    expect(message.html).toContain("utm_source");
  });

  it("builds the audit notification without inventing UTM values", () => {
    const message = buildLeadEmail(auditLead);
    expect(message.subject).toBe(
      "New Safha Jadida audit request — https://university.edu.ae/"
    );
    expect(message.text).toContain("Submission type: audit");
    expect(message.text).toContain("Audited website URL: https://university.edu.ae/");
    expect(message.text).toContain("Page language: ar");
    expect(message.text).toContain("UTM: None provided");
    expect(message.text).not.toContain("utm_source:");
  });

  it("sends through Resend when delivery is configured", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_test_key");
    vi.stubEnv("LEAD_NOTIFY_EMAIL", "leads@example.com");
    vi.stubEnv("LEAD_FROM_EMAIL", "Safha Jadida <notify@example.com>");
    sendMock.mockResolvedValue({ data: { id: "email_1" }, error: null });

    await sendLeadEmail(auditLead);

    expect(sendMock).toHaveBeenCalledWith(
      expect.objectContaining({
        from: "Safha Jadida <notify@example.com>",
        to: "leads@example.com",
        subject: "New Safha Jadida audit request — https://university.edu.ae/",
        html: expect.stringContaining("dean@university.edu.ae"),
        text: expect.stringContaining("Submission type: audit"),
      })
    );
  });

  it("fails when Resend rejects the message and redacts secrets from logs", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_test_secret_key");
    vi.stubEnv("LEAD_NOTIFY_EMAIL", "leads@example.com");
    vi.stubEnv("LEAD_FROM_EMAIL", "notify@example.com");
    sendMock.mockResolvedValue({
      data: null,
      error: {
        name: "invalid_api_key",
        message: "API key re_test_secret_key was rejected",
      },
    });
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    await expect(sendLeadEmail(contactLead)).rejects.toBeInstanceOf(LeadDeliveryError);
    const logged = JSON.stringify(errorSpy.mock.calls);
    expect(logged).not.toContain("re_test_secret_key");
    expect(logged).not.toContain("Line one");
  });

  it("fails closed when email environment variables are missing", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    vi.stubEnv("LEAD_NOTIFY_EMAIL", "");
    vi.stubEnv("LEAD_FROM_EMAIL", "");
    vi.spyOn(console, "error").mockImplementation(() => {});

    await expect(sendLeadEmail(auditLead)).rejects.toMatchObject({
      code: "not_configured",
    });
    expect(sendMock).not.toHaveBeenCalled();
  });
});
