import { isValidEmail, validateWebsiteUrl } from "@/lib/validation";
import { isInstitutionType } from "@/content/homepage";
import {
  UTM_KEYS,
  isPlanId,
  type FieldErrors,
  type LeadLanguage,
  type UtmParams,
  type ValidatedLead,
} from "@/lib/leads/types";

export const LIMITS = {
  name: 120,
  institution: 200,
  email: 254,
  url: 2048,
  message: 4000,
  messageMin: 10,
  utm: 200,
} as const;

export type LeadValidation =
  | { ok: true; lead: ValidatedLead }
  | { ok: false; error: "unsupported_type" | "invalid_body"; fields?: FieldErrors }
  | { ok: false; error: "validation_error"; fields: FieldErrors };

function clean(value: unknown): string | null {
  if (typeof value !== "string") return null;
  return value.replace(/\0/g, "").trim();
}

function singleLine(value: unknown): string | null {
  const cleaned = clean(value);
  if (cleaned == null) return null;
  return cleaned.replace(/[\r\n]+/g, " ").replace(/[ \t]{2,}/g, " ").trim();
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readLanguage(
  value: unknown
): LeadLanguage | "missing" | "invalid" {
  if (value == null || value === "") return "missing";
  if (value === "en" || value === "ar") return value;
  return "invalid";
}

function readUtm(input: Record<string, unknown>): UtmParams {
  const utm: UtmParams = {};
  for (const key of UTM_KEYS) {
    const value = singleLine(input[key]);
    if (!value) continue;
    utm[key] = value.slice(0, LIMITS.utm);
  }
  return utm;
}

function readHttpUrl(raw: string | null): "missing" | "too_long" | "invalid" | string {
  if (raw == null || raw === "") return "missing";
  if (raw.length > LIMITS.url) return "too_long";
  const checked = validateWebsiteUrl(raw);
  if (!checked.valid) return "invalid";
  return checked.normalizedUrl;
}

function validateContact(input: Record<string, unknown>): LeadValidation {
  const fields: FieldErrors = {};

  const name = singleLine(input.name);
  if (!name) fields.name = "required";
  else if (name.length > LIMITS.name) fields.name = "too_long";

  const institution = singleLine(input.institution);
  if (!institution) fields.institution = "required";
  else if (institution.length > LIMITS.institution) fields.institution = "too_long";

  const email = singleLine(input.email);
  if (!email) fields.email = "required";
  else if (email.length > LIMITS.email || !isValidEmail(email)) {
    fields.email = "invalid_email";
  }

  const websiteSource =
    typeof input.website === "string" ? input.website : input.website_url;
  const website = readHttpUrl(singleLine(websiteSource));
  if (website === "missing") fields.website = "required";
  else if (website === "too_long") fields.website = "too_long";
  else if (website === "invalid") fields.website = "invalid_url";

  const planRaw = singleLine(input.plan);
  if (!planRaw) fields.plan = "required";
  else if (!isPlanId(planRaw)) fields.plan = "invalid_plan";

  const institutionTypeRaw = singleLine(input.institution_type);
  if (!institutionTypeRaw) fields.institution_type = "required";
  else if (!isInstitutionType(institutionTypeRaw)) {
    fields.institution_type = "invalid_institution_type";
  }

  const foundingInterest =
    input.founding_interest === true ||
    input.founding_interest === "true" ||
    input.founding_interest === "on" ||
    input.founding_interest === "yes";

  const message = clean(input.message);
  if (!message) fields.message = "required";
  else if (message.length < LIMITS.messageMin) fields.message = "too_short";
  else if (message.length > LIMITS.message) fields.message = "too_long";

  const language = readLanguage(input.language);
  if (language === "missing") fields.language = "required";
  else if (language === "invalid") fields.language = "invalid_language";

  if (Object.keys(fields).length > 0) {
    return { ok: false, error: "validation_error", fields };
  }

  if (
    !name ||
    !institution ||
    !email ||
    typeof website !== "string" ||
    !planRaw ||
    !isPlanId(planRaw) ||
    !institutionTypeRaw ||
    !isInstitutionType(institutionTypeRaw) ||
    !message ||
    (language !== "en" && language !== "ar")
  ) {
    return { ok: false, error: "validation_error", fields };
  }

  return {
    ok: true,
    lead: {
      type: "contact",
      name,
      institution,
      email,
      website,
      plan: planRaw,
      institutionType: institutionTypeRaw,
      foundingInterest,
      message,
      language,
      utm: readUtm(input),
    },
  };
}

function validateAudit(input: Record<string, unknown>): LeadValidation {
  const fields: FieldErrors = {};

  const email = singleLine(input.email);
  if (!email) fields.email = "required";
  else if (email.length > LIMITS.email || !isValidEmail(email)) {
    fields.email = "invalid_email";
  }

  const audited = readHttpUrl(singleLine(input.audited_url));
  if (audited === "missing") fields.audited_url = "required";
  else if (audited === "too_long") fields.audited_url = "too_long";
  else if (audited === "invalid") fields.audited_url = "invalid_url";

  const language = readLanguage(input.language);
  if (language === "invalid") fields.language = "invalid_language";

  if (Object.keys(fields).length > 0) {
    return { ok: false, error: "validation_error", fields };
  }

  if (!email || typeof audited !== "string") {
    return { ok: false, error: "validation_error", fields };
  }

  return {
    ok: true,
    lead: {
      type: "audit",
      email,
      auditedUrl: audited,
      ...(language === "en" || language === "ar" ? { language } : {}),
      utm: readUtm(input),
    },
  };
}

export function validateLead(body: unknown): LeadValidation {
  if (!isRecord(body)) {
    return { ok: false, error: "invalid_body" };
  }

  if (body.type === "contact") return validateContact(body);
  if (body.type === "audit") return validateAudit(body);
  return { ok: false, error: "unsupported_type" };
}

export function isHoneypotTripped(body: unknown): boolean {
  if (!isRecord(body)) return false;
  const value = body.company_website;
  if (typeof value === "string") return value.trim().length > 0;
  return value != null;
}
