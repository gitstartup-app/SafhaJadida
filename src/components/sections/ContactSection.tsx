"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useLocale } from "@/context/LocaleContext";
import {
  mapContactFieldErrors,
  resolveLeadFormFailure,
} from "@/lib/leads/formErrors";
import { createSubmissionLock } from "@/lib/leads/submissionLock";
import { isValidEmail, validateWebsiteUrl } from "@/lib/validation";
import { INSTITUTION_TYPES, type InstitutionType } from "@/content/homepage";
import { submitLead, type PlanId } from "@/lib/submitLead";
import { readUtmParams } from "@/lib/utm";
import { FolioSection } from "@/components/ui/FolioSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import {
  archInputClasses,
  archInputErrorClasses,
  FormField,
} from "@/components/ui/FormField";
import { CheckTick, ChevronDown } from "@/components/ui/Icons";

interface ContactSectionProps {
  selectedPlan: PlanId;
  onPlanChange: (plan: PlanId) => void;
  prefilledUrl?: string;
  prefilledInstitution?: string;
  prefilledMessage?: string;
  foundingInterest?: boolean;
  onFoundingInterestChange?: (next: boolean) => void;
  embedded?: boolean;
}

interface FormErrors {
  name?: string;
  institution?: string;
  email?: string;
  websiteUrl?: string;
  plan?: string;
  institutionType?: string;
  message?: string;
}

const PLAN_ORDER: PlanId[] = [
  "free-audit",
  "homepage-preview",
  "renewal-sprint",
  "care-plan",
];

export function ContactSection({
  selectedPlan,
  onPlanChange,
  prefilledUrl = "",
  prefilledInstitution = "",
  prefilledMessage = "",
  foundingInterest = false,
  onFoundingInterestChange,
  embedded = false,
}: ContactSectionProps) {
  const { locale, dict } = useLocale();
  const [name, setName] = useState("");
  const [institution, setInstitution] = useState("");
  const [institutionType, setInstitutionType] = useState<InstitutionType | "">("");
  const [email, setEmail] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState(prefilledUrl);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [generalError, setGeneralError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const lockRef = useRef(createSubmissionLock());
  const institutionSeeded = useRef(false);
  const messageSeeded = useRef(false);

  useEffect(() => {
    if (prefilledUrl && !websiteUrl) {
      setWebsiteUrl(prefilledUrl);
    }
  }, [prefilledUrl, websiteUrl]);

  useEffect(() => {
    if (institutionSeeded.current || !prefilledInstitution) return;
    institutionSeeded.current = true;
    setInstitution(prefilledInstitution);
  }, [prefilledInstitution]);

  useEffect(() => {
    if (messageSeeded.current || !prefilledMessage) return;
    messageSeeded.current = true;
    setMessage(prefilledMessage);
  }, [prefilledMessage]);

  const validateForm = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = dict.contact.form.errors.nameRequired;
    }
    if (institution.trim().length < 2) {
      nextErrors.institution = dict.contact.form.errors.institutionRequired;
    }
    if (!institutionType) {
      nextErrors.institutionType = dict.contact.form.errors.institutionTypeInvalid;
    }
    if (!isValidEmail(email)) {
      nextErrors.email = dict.contact.form.errors.emailInvalid;
    }
    if (websiteUrl.trim()) {
      const urlCheck = validateWebsiteUrl(websiteUrl);
      if (!urlCheck.valid) {
        nextErrors.websiteUrl = dict.contact.form.errors.urlInvalid;
      }
    } else {
      nextErrors.websiteUrl = dict.contact.form.errors.urlInvalid;
    }
    if (message.trim().length < 10) {
      nextErrors.message = dict.contact.form.errors.messageTooShort;
    }
    return nextErrors;
  };

  const focusFirstError = (validationErrors: FormErrors) => {
    const order: Array<[keyof FormErrors, string]> = [
      ["name", "contact-name"],
      ["institution", "contact-institution"],
      ["institutionType", "contact-institution-type"],
      ["email", "contact-email"],
      ["websiteUrl", "contact-url"],
      ["plan", "contact-plan"],
      ["message", "contact-message"],
    ];
    const match = order.find(([key]) => validationErrors[key]);
    if (!match) return;
    document.getElementById(match[1])?.focus();
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!lockRef.current.acquire()) return;

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setGeneralError("");
      focusFirstError(validationErrors);
      lockRef.current.release();
      return;
    }

    setErrors({});
    setGeneralError("");
    setSubmitting(true);

    const normalized = validateWebsiteUrl(websiteUrl).normalizedUrl;
    const honeypot = new FormData(e.currentTarget).get("company_website");
    if (!institutionType) {
      setSubmitting(false);
      lockRef.current.release();
      return;
    }

    try {
      const result = await submitLead({
        type: "contact",
        name: name.trim(),
        institution: institution.trim(),
        email: email.trim(),
        website: normalized,
        website_url: normalized,
        plan: selectedPlan,
        institution_type: institutionType,
        founding_interest: foundingInterest,
        message: message.trim(),
        language: locale,
        company_website: typeof honeypot === "string" ? honeypot : "",
        ...readUtmParams(),
      });
      setSubmittedRef(result.referenceId);
    } catch (error) {
      const failure = resolveLeadFormFailure(error);
      if (failure.kind === "rate_limited") {
        setGeneralError(dict.contact.form.errors.rateLimited);
      } else if (failure.kind === "validation") {
        const fieldErrors = mapContactFieldErrors(
          failure.fields,
          dict.contact.form.errors
        );
        if (Object.keys(fieldErrors).length > 0) {
          setErrors(fieldErrors);
          focusFirstError(fieldErrors);
        }
        if (Object.keys(fieldErrors).length === 0 || failure.fields.language) {
          setGeneralError(dict.contact.form.errors.generic);
        }
      } else {
        setGeneralError(dict.contact.form.errors.generic);
      }
    } finally {
      setSubmitting(false);
      lockRef.current.release();
    }
  };

  const handleReset = () => {
    setName("");
    setInstitution("");
    setEmail("");
    setWebsiteUrl("");
    setMessage("");
    setErrors({});
    setGeneralError("");
    setSubmittedRef(null);
  };

  const body = (
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
        {/* Left Executive Invitation & Institutional Commitments (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col gap-10">
          <SectionHeader
            folio={dict.contact.folio}
            eyebrow={dict.contact.eyebrow}
            headlineBefore={dict.contact.headlineBefore}
            headlineAccent={dict.contact.headlineAccent}
            headlineAfter={dict.contact.headlineAfter}
            description={dict.contact.description}
            dark
          />

          <dl className="divide-y divide-[var(--color-rule-dark)] border-y border-[var(--color-rule-dark)]">
            <div className="py-4">
              <dt className="type-micro text-[var(--color-paper)]">
                {dict.contact.regionsLabel}
              </dt>
              <dd className="mt-1.5 text-[0.95rem] text-[var(--color-paper)]">
                {dict.contact.regions}
              </dd>
            </div>
            <div className="py-4">
              <dt className="type-micro text-[var(--color-paper)]">
                {dict.contact.slaLabel}
              </dt>
              <dd className="mt-1.5 text-[0.95rem] text-[var(--color-paper)]">
                {dict.contact.slaValue}
              </dd>
            </div>
            <div className="py-4">
              <dt className="type-micro text-[var(--color-paper)]">
                {dict.contact.governanceLabel}
              </dt>
              <dd className="mt-1.5 text-[0.95rem] text-[var(--color-paper)]">
                {dict.contact.governanceValue}
              </dd>
            </div>
          </dl>
        </div>

        {/* Right Elevated Cream Paper Inquiry Dossier (7 Cols) */}
        <div className="lg:col-span-7">
          <div className="rounded-[var(--radius-arch)] border border-[var(--color-rule-strong)] bg-[var(--color-paper-elevated)] text-[var(--color-ink)] shadow-[var(--shadow-sheet)] overflow-hidden">
            <div className="h-1 w-full bg-[var(--color-gold)]" />

            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-rule-light)] bg-[rgba(240,233,214,0.5)] px-6 py-3.5 sm:px-8">
              <span className="tabular-nums-strict text-[0.72rem] font-semibold tracking-[0.1em] text-[var(--color-ink-secondary)]">
                {dict.contact.form.headerCode}
              </span>
              <span className="text-[0.78rem] font-semibold text-[var(--color-teal)]">
                {dict.contact.form.headerTitle}
              </span>
            </div>

            {submittedRef ? (
              <div
                role="status"
                aria-live="polite"
                className="p-6 sm:p-8 animate-folio-unfold"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] bg-[var(--color-teal)] text-[var(--color-paper)]">
                  <CheckTick size={18} />
                </div>

                <h3 className="mt-5 type-heading-md text-[var(--color-ink)]">
                  {dict.contact.form.success.title}
                </h3>
                <p className="mt-2.5 max-w-[52ch] text-[0.95rem] leading-relaxed text-[var(--color-ink-secondary)]">
                  {dict.contact.form.success.body}
                </p>

                <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-[var(--color-rule-light)] py-4 sm:grid-cols-2">
                  <div>
                    <dt className="text-[0.72rem] font-semibold tracking-[0.08em] text-[var(--color-ink-muted)] uppercase">
                      {dict.contact.form.success.referenceLabel}
                    </dt>
                    <dd className="tabular-nums-strict mt-1 text-[1rem] font-semibold text-[var(--color-teal-dark)]">
                      <bdi dir="ltr">{submittedRef}</bdi>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[0.72rem] font-semibold tracking-[0.08em] text-[var(--color-ink-muted)] uppercase">
                      {dict.contact.form.success.planLabel}
                    </dt>
                    <dd className="mt-1 text-[0.95rem] font-medium text-[var(--color-ink)]">
                      {dict.contact.form.planOptions[selectedPlan]}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6">
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={handleReset}
                  >
                    {dict.contact.form.success.resetCta}
                  </Button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-busy={submitting}
                className="relative p-6 sm:p-8 flex flex-col gap-5"
              >
                <div
                  aria-hidden="true"
                  className="absolute h-px w-px overflow-hidden"
                  style={{ clip: "rect(0 0 0 0)", clipPath: "inset(50%)", left: "-10000px" }}
                >
                  <label htmlFor="contact-company-website">Company website</label>
                  <input
                    id="contact-company-website"
                    name="company_website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    defaultValue=""
                  />
                </div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <FormField
                    id="contact-name"
                    label={dict.contact.form.nameLabel}
                    error={errors.name}
                    required
                  >
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder={dict.contact.form.namePlaceholder}
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (generalError) setGeneralError("");
                        if (errors.name) {
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      aria-invalid={errors.name ? "true" : "false"}
                      aria-describedby={
                        errors.name ? "contact-name-error" : undefined
                      }
                      className={`${archInputClasses} ${
                        errors.name ? archInputErrorClasses : ""
                      }`}
                    />
                  </FormField>

                  <FormField
                    id="contact-institution"
                    label={dict.contact.form.institutionLabel}
                    error={errors.institution}
                    required
                  >
                    <input
                      id="contact-institution"
                      name="institution"
                      type="text"
                      autoComplete="organization"
                      placeholder={dict.contact.form.institutionPlaceholder}
                      value={institution}
                      onChange={(e) => {
                        setInstitution(e.target.value);
                        if (generalError) setGeneralError("");
                        if (errors.institution) {
                          setErrors((prev) => ({
                            ...prev,
                            institution: undefined,
                          }));
                        }
                      }}
                      aria-invalid={errors.institution ? "true" : "false"}
                      aria-describedby={
                        errors.institution
                          ? "contact-institution-error"
                          : undefined
                      }
                      className={`${archInputClasses} ${
                        errors.institution ? archInputErrorClasses : ""
                      }`}
                    />
                  </FormField>
                </div>

                <FormField
                  id="contact-institution-type"
                  label={dict.contact.form.institutionTypeLabel}
                  error={errors.institutionType}
                  required
                >
                  <div className="relative">
                    <select
                      id="contact-institution-type"
                      name="institution_type"
                      value={institutionType}
                      onChange={(e) => {
                        setInstitutionType(e.target.value as InstitutionType | "");
                        if (generalError) setGeneralError("");
                        if (errors.institutionType) {
                          setErrors((prev) => ({ ...prev, institutionType: undefined }));
                        }
                      }}
                      aria-invalid={errors.institutionType ? "true" : "false"}
                      className={`${archInputClasses} appearance-none pe-10 cursor-pointer`}
                    >
                      <option value="">{dict.contact.form.institutionTypePlaceholder}</option>
                      {INSTITUTION_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {dict.contact.form.institutionTypeOptions[type]}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={16}
                      className="pointer-events-none absolute top-1/2 end-3.5 -translate-y-1/2 text-[var(--color-teal)]"
                    />
                  </div>
                </FormField>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <FormField
                    id="contact-email"
                    label={dict.contact.form.emailLabel}
                    error={errors.email}
                    required
                  >
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      dir="ltr"
                      autoComplete="email"
                      placeholder={dict.contact.form.emailPlaceholder}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (generalError) setGeneralError("");
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      aria-invalid={errors.email ? "true" : "false"}
                      aria-describedby={
                        errors.email ? "contact-email-error" : undefined
                      }
                      className={`${archInputClasses} text-left rtl:text-right ${
                        errors.email ? archInputErrorClasses : ""
                      }`}
                    />
                  </FormField>

                  <FormField
                    id="contact-url"
                    label={dict.contact.form.urlLabel}
                    error={errors.websiteUrl}
                    required
                  >
                    <input
                      id="contact-url"
                      name="websiteUrl"
                      type="url"
                      inputMode="url"
                      dir="ltr"
                      autoComplete="url"
                      placeholder={dict.contact.form.urlPlaceholder}
                      value={websiteUrl}
                      onChange={(e) => {
                        setWebsiteUrl(e.target.value);
                        if (generalError) setGeneralError("");
                        if (errors.websiteUrl) {
                          setErrors((prev) => ({
                            ...prev,
                            websiteUrl: undefined,
                          }));
                        }
                      }}
                      aria-invalid={errors.websiteUrl ? "true" : "false"}
                      aria-describedby={
                        errors.websiteUrl ? "contact-url-error" : undefined
                      }
                      className={`${archInputClasses} text-left rtl:text-right ${
                        errors.websiteUrl ? archInputErrorClasses : ""
                      }`}
                    />
                  </FormField>
                </div>

                <FormField
                  id="contact-plan"
                  label={dict.contact.form.planLabel}
                  error={errors.plan}
                  required
                >
                  <div className="relative">
                    <select
                      id="contact-plan"
                      name="plan"
                      value={selectedPlan}
                      onChange={(e) => {
                        onPlanChange(e.target.value as PlanId);
                        if (generalError) setGeneralError("");
                        if (errors.plan) {
                          setErrors((prev) => ({ ...prev, plan: undefined }));
                        }
                      }}
                      aria-invalid={errors.plan ? "true" : "false"}
                      aria-describedby={
                        errors.plan ? "contact-plan-error" : undefined
                      }
                      className={`${archInputClasses} appearance-none pe-10 cursor-pointer`}
                    >
                      {PLAN_ORDER.map((planKey) => (
                        <option key={planKey} value={planKey}>
                          {dict.contact.form.planOptions[planKey]}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={16}
                      className="pointer-events-none absolute top-1/2 end-3.5 -translate-y-1/2 text-[var(--color-teal)]"
                    />
                  </div>
                </FormField>

                <label className="flex items-start gap-3 text-[0.9rem] text-[var(--color-ink)]">
                  <input
                    id="contact-founding"
                    name="founding_interest"
                    type="checkbox"
                    checked={foundingInterest}
                    onChange={(e) => onFoundingInterestChange?.(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-[var(--color-teal)]"
                  />
                  <span>
                    <span className="font-medium">{dict.contact.form.foundingLabel}</span>
                    <span className="mt-1 block text-[0.8rem] text-[var(--color-ink-muted)]">
                      {dict.contact.form.foundingHint}
                    </span>
                  </span>
                </label>

                <FormField
                  id="contact-message"
                  label={dict.contact.form.messageLabel}
                  error={errors.message}
                  required
                >
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder={dict.contact.form.messagePlaceholder}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (generalError) setGeneralError("");
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    aria-invalid={errors.message ? "true" : "false"}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                    className={`w-full rounded-[var(--radius-arch)] bg-[var(--color-paper)] border border-[var(--color-rule-strong)] px-3.5 py-3 text-[0.95rem] text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] transition-colors focus:border-[var(--color-teal)] focus:bg-[var(--color-paper-elevated)] focus:outline-none ${
                      errors.message ? archInputErrorClasses : ""
                    }`}
                  />
                </FormField>

                {generalError ? (
                  <p
                    role="alert"
                    className="text-[0.8125rem] font-medium leading-snug text-[var(--color-signal-critical)]"
                  >
                    {generalError}
                  </p>
                ) : null}

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    withArrow={!submitting}
                    disabled={submitting}
                    aria-busy={submitting}
                  >
                    {submitting
                      ? dict.contact.form.submittingLabel
                      : dict.contact.form.submitLabel}
                  </Button>
                  <p className="text-[0.78rem] text-[var(--color-ink-muted)]">
                    {dict.contact.form.privacyNote}
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
  );

  if (embedded) {
    return (
      <div
        id="contact"
        className="rounded-[var(--radius-arch)] bg-[var(--color-teal)] p-6 text-[var(--color-paper)] sm:p-8"
      >
        {body}
      </div>
    );
  }

  return (
    <FolioSection
      id="contact"
      folio={dict.contact.folio}
      surface="teal"
    >
      {body}
    </FolioSection>
  );
}
