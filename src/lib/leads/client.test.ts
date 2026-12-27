import { describe, expect, it } from "vitest";
import { LeadSubmitError } from "@/lib/leads/clientError";
import {
  mapAuditFieldError,
  mapContactFieldErrors,
  resolveLeadFormFailure,
} from "@/lib/leads/formErrors";
import { createSubmissionLock } from "@/lib/leads/submissionLock";
import { captureUtm } from "@/lib/utm";

const copy = {
  nameRequired: "name",
  institutionRequired: "institution",
  emailInvalid: "email",
  urlInvalid: "url",
  messageTooShort: "short",
  messageTooLong: "long",
  planInvalid: "plan",
  institutionTypeInvalid: "institution type",
  tooLong: "too long",
};

describe("submission lock", () => {
  it("prevents a second submit until the first one finishes", () => {
    const lock = createSubmissionLock();
    expect(lock.acquire()).toBe(true);
    expect(lock.acquire()).toBe(false);
    lock.release();
    expect(lock.acquire()).toBe(true);
  });
});

describe("UTM capture", () => {
  it("keeps only parameters that are present and restores them later", () => {
    const stored = new Map<string, string>();
    const storage = {
      getItem: (key: string) => stored.get(key) ?? null,
      setItem: (key: string, value: string) => {
        stored.set(key, value);
      },
    };

    const captured = captureUtm(
      "?utm_source=newsletter&utm_medium=email&utm_campaign=",
      storage
    );
    expect(captured).toEqual({
      utm_source: "newsletter",
      utm_medium: "email",
    });
    expect(captured.utm_campaign).toBeUndefined();
    expect(captured.utm_term).toBeUndefined();
    expect(captured.utm_content).toBeUndefined();

    expect(captureUtm("", storage)).toEqual({
      utm_source: "newsletter",
      utm_medium: "email",
    });
  });

  it("does not invent values when nothing was captured", () => {
    expect(captureUtm("?q=admissions")).toEqual({});
  });
});

describe("form error mapping", () => {
  it("maps server field codes onto the contact form", () => {
    expect(
      mapContactFieldErrors(
        {
          email: "invalid_email",
          website: "invalid_url",
          plan: "invalid_plan",
          institution_type: "invalid_institution_type",
          message: "too_long",
        },
        copy
      )
    ).toEqual({
      email: "email",
      websiteUrl: "url",
      plan: "plan",
      institutionType: "institution type",
      message: "long",
    });
  });

  it("treats rate limiting and delivery failure as non-success states", () => {
    expect(
      resolveLeadFormFailure(new LeadSubmitError("rate_limited", 429))
    ).toEqual({ kind: "rate_limited", fields: {} });
    expect(
      resolveLeadFormFailure(new LeadSubmitError("delivery_failed", 502))
    ).toEqual({ kind: "generic", fields: {} });
    expect(mapAuditFieldError({ audited_url: "invalid_url" })).toBe("url");
    expect(mapAuditFieldError({ email: "invalid_email" })).toBe("email");
  });
});
