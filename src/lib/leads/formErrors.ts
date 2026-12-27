import { LeadSubmitError } from "@/lib/leads/clientError";

export interface ContactFormErrorState {
  name?: string;
  institution?: string;
  email?: string;
  websiteUrl?: string;
  plan?: string;
  institutionType?: string;
  message?: string;
}

export interface ContactErrorCopy {
  nameRequired: string;
  institutionRequired: string;
  emailInvalid: string;
  urlInvalid: string;
  messageTooShort: string;
  messageTooLong: string;
  planInvalid: string;
  institutionTypeInvalid: string;
  tooLong: string;
}

export type LeadFailureKind = "validation" | "rate_limited" | "generic";

export function resolveLeadFormFailure(error: unknown): {
  kind: LeadFailureKind;
  fields: Record<string, string>;
} {
  if (error instanceof LeadSubmitError) {
    if (error.status === 429 || error.code === "rate_limited") {
      return { kind: "rate_limited", fields: {} };
    }
    if (error.code === "validation_error") {
      return { kind: "validation", fields: error.fields };
    }
  }
  return { kind: "generic", fields: {} };
}

export function mapContactFieldErrors(
  fields: Record<string, string>,
  copy: ContactErrorCopy
): ContactFormErrorState {
  const next: ContactFormErrorState = {};

  if (fields.name === "too_long") next.name = copy.tooLong;
  else if (fields.name) next.name = copy.nameRequired;

  if (fields.institution === "too_long") next.institution = copy.tooLong;
  else if (fields.institution) next.institution = copy.institutionRequired;

  if (fields.email) next.email = copy.emailInvalid;

  if (fields.website === "too_long") next.websiteUrl = copy.tooLong;
  else if (fields.website) next.websiteUrl = copy.urlInvalid;

  if (fields.plan) next.plan = copy.planInvalid;

  if (fields.institution_type) next.institutionType = copy.institutionTypeInvalid;

  if (fields.message === "too_long") next.message = copy.messageTooLong;
  else if (fields.message) next.message = copy.messageTooShort;

  return next;
}

export function mapAuditFieldError(
  fields: Record<string, string>
): "email" | "url" | "generic" {
  if (fields.email) return "email";
  if (fields.audited_url) return "url";
  return "generic";
}
