"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useLocale } from "@/context/LocaleContext";
import { isValidEmail, validateWebsiteUrl } from "@/lib/validation";
import { submitLead, type PlanId } from "@/lib/submitLead";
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
}

interface FormErrors {
  name?: string;
  institution?: string;
  email?: string;
  websiteUrl?: string;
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
}: ContactSectionProps) {
  const { locale, dict } = useLocale();
  const [name, setName] = useState("");
  const [institution, setInstitution] = useState("");
  const [email, setEmail] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState(prefilledUrl);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (prefilledUrl && !websiteUrl) {
      setWebsiteUrl(prefilledUrl);
    }
  }, [prefilledUrl, websiteUrl]);

  const validateForm = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = dict.contact.form.errors.nameRequired;
    }
    if (institution.trim().length < 2) {
      nextErrors.institution = dict.contact.form.errors.institutionRequired;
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

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    const normalized = validateWebsiteUrl(websiteUrl).normalizedUrl;
    const result = await submitLead({
      source: "contact-form",
      locale,
      name: name.trim(),
      institution: institution.trim(),
      email: email.trim(),
      websiteUrl: normalized,
      plan: selectedPlan,
      message: message.trim(),
      submittedAt: new Date().toISOString(),
    });

    setSubmitting(false);
    setSubmittedRef(result.referenceId);
  };

  const handleReset = () => {
    setName("");
    setInstitution("");
    setEmail("");
    setWebsiteUrl("");
    setMessage("");
    setErrors({});
    setSubmittedRef(null);
  };

  return (
    <FolioSection
      id="contact"
      folio={dict.contact.folio}
      surface="teal"
    >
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
              <dt className="type-micro text-[var(--color-mint)]">
                {dict.contact.regionsLabel}
              </dt>
              <dd className="mt-1.5 text-[0.95rem] text-[var(--color-paper)]">
                {dict.contact.regions}
              </dd>
            </div>
            <div className="py-4">
              <dt className="type-micro text-[var(--color-mint)]">
                {dict.contact.slaLabel}
              </dt>
              <dd className="mt-1.5 text-[0.95rem] text-[var(--color-paper)]">
                {dict.contact.slaValue}
              </dd>
            </div>
            <div className="py-4">
              <dt className="type-micro text-[var(--color-mint)]">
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
                className="p-6 sm:p-8 flex flex-col gap-5"
              >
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
                  required
                >
                  <div className="relative">
                    <select
                      id="contact-plan"
                      name="plan"
                      value={selectedPlan}
                      onChange={(e) => onPlanChange(e.target.value as PlanId)}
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

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    withArrow={!submitting}
                    disabled={submitting}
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
    </FolioSection>
  );
}
