export const PLAN_IDS = [
  "free-audit",
  "homepage-preview",
  "renewal-sprint",
  "care-plan",
] as const;

export type PlanId = (typeof PLAN_IDS)[number];

export const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;

export type UtmKey = (typeof UTM_KEYS)[number];
export type UtmParams = Partial<Record<UtmKey, string>>;

export type LeadLanguage = "en" | "ar";

export interface ContactLeadInput {
  type: "contact";
  name: string;
  institution: string;
  email: string;
  website: string;
  website_url?: string;
  plan: PlanId;
  institution_type: string;
  founding_interest?: boolean;
  message: string;
  language: LeadLanguage;
  company_website?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
}

export interface AuditLeadInput {
  type: "audit";
  email: string;
  audited_url: string;
  language?: LeadLanguage;
  company_website?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
}

export type LeadInput = ContactLeadInput | AuditLeadInput;

interface LeadRecordBase {
  utm: UtmParams;
  submittedAt: string;
  referenceId: string;
}

export type NormalizedLead =
  | (LeadRecordBase & {
      type: "contact";
      name: string;
      institution: string;
      email: string;
      website: string;
      plan: PlanId;
      institutionType: "university" | "college" | "school";
      foundingInterest: boolean;
      message: string;
      language: LeadLanguage;
    })
  | (LeadRecordBase & {
      type: "audit";
      email: string;
      auditedUrl: string;
      language?: LeadLanguage;
    });

export type ValidatedLead = NormalizedLead extends infer T
  ? T extends unknown
    ? Omit<T, "submittedAt" | "referenceId">
    : never
  : never;

export type FieldErrorCode =
  | "required"
  | "invalid_email"
  | "invalid_url"
  | "invalid_plan"
  | "invalid_institution_type"
  | "invalid_language"
  | "too_short"
  | "too_long";

export type FieldErrors = Partial<Record<string, FieldErrorCode>>;

export interface LeadSuccessBody {
  ok: true;
  referenceId: string;
  receivedAt: string;
}

export function isPlanId(value: string): value is PlanId {
  return (PLAN_IDS as readonly string[]).includes(value);
}
