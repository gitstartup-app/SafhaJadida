import { afterEach, describe, expect, it, vi } from "vitest";
import { recordLeadInSheet, toSheetPayload } from "@/lib/leads/sheets";
import type { NormalizedLead } from "@/lib/leads/types";

const contactLead: NormalizedLead = {
  type: "contact",
  name: "Sara",
  institution: "Al Noor University",
  email: "sara@alnoor.edu.ae",
  website: "https://alnoor.edu.ae/",
  plan: "care-plan",
  institutionType: "college",
  foundingInterest: false,
  message: "Hello",
  language: "en",
  utm: { utm_source: "site" },
  submittedAt: "2026-06-15T08:30:00.000Z",
  referenceId: "SJ-1",
};

const auditLead: NormalizedLead = {
  type: "audit",
  email: "dean@university.edu.ae",
  auditedUrl: "https://university.edu.ae/",
  utm: {},
  submittedAt: "2026-06-15T08:30:00.000Z",
  referenceId: "SJ-2",
};

describe("Google Sheets webhook", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("maps both lead types and leaves missing UTM values empty", () => {
    expect(toSheetPayload(contactLead)).toMatchObject({
      type: "contact",
      submitted_at: "2026-06-15T08:30:00.000Z",
      email: "sara@alnoor.edu.ae",
      website: "https://alnoor.edu.ae/",
      audited_url: "",
      utm_source: "site",
      utm_medium: "",
      utm_campaign: "",
    });
    expect(toSheetPayload(auditLead)).toMatchObject({
      type: "audit",
      audited_url: "https://university.edu.ae/",
      name: "",
      plan: "",
      utm_source: "",
    });
  });

  it("skips the webhook when it is not configured", async () => {
    vi.stubEnv("LEADS_SHEET_WEBHOOK_URL", "");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    await expect(recordLeadInSheet(contactLead)).resolves.toBe("skipped");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("posts JSON again after the Apps Script redirect", async () => {
    vi.stubEnv(
      "LEADS_SHEET_WEBHOOK_URL",
      "https://script.google.com/macros/s/example/exec"
    );
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        new Response("", {
          status: 302,
          headers: { location: "https://script.googleusercontent.com/macros/echo" },
        })
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ ok: true }), { status: 200 })
      );
    vi.stubGlobal("fetch", fetchMock);

    await expect(recordLeadInSheet(auditLead)).resolves.toBe("sent");
    expect(fetchMock).toHaveBeenCalledTimes(2);
    const second = fetchMock.mock.calls[1];
    expect(second?.[0]).toBe("https://script.googleusercontent.com/macros/echo");
    expect(second?.[1]).toMatchObject({ method: "POST" });
    expect(JSON.parse(String(second?.[1].body)).type).toBe("audit");
  });

  it("reports failure without throwing when the webhook rejects the row", async () => {
    vi.stubEnv("LEADS_SHEET_WEBHOOK_URL", "https://script.google.com/macros/s/example/exec");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ ok: false }), { status: 200 })
      )
    );
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    await expect(recordLeadInSheet(contactLead)).resolves.toBe("failed");
    expect(JSON.stringify(errorSpy.mock.calls)).not.toContain("script.google.com");
    expect(JSON.stringify(errorSpy.mock.calls)).not.toContain("sara@alnoor.edu.ae");
  });

  it("reports failure when the webhook request throws", async () => {
    vi.stubEnv("LEADS_SHEET_WEBHOOK_URL", "https://script.google.com/macros/s/example/exec");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("network down")));
    vi.spyOn(console, "error").mockImplementation(() => {});
    await expect(recordLeadInSheet(auditLead)).resolves.toBe("failed");
  });
});
