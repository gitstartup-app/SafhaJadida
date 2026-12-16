"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useLocale } from "@/context/LocaleContext";
import {
  mapAuditFieldError,
  resolveLeadFormFailure,
} from "@/lib/leads/formErrors";
import { createSubmissionLock } from "@/lib/leads/submissionLock";
import { isValidEmail } from "@/lib/validation";
import { submitLead, type PlanId } from "@/lib/submitLead";
import { readUtmParams } from "@/lib/utm";
import { Button } from "@/components/ui/Button";
import { AlertMarker, CheckTick } from "@/components/ui/Icons";
import type { AuditIssueItem, AuditMetricItem } from "@/i18n/types";

interface AuditResultsSectionProps {
  visible: boolean;
  submittedHostname: string;
  auditedUrl: string;
  onRerunAudit: () => void;
  onRequestPlan: (plan: PlanId, presetUrl?: string) => void;
}

const statusBarColors: Record<AuditMetricItem["status"], string> = {
  critical: "bg-[var(--color-signal-critical)]",
  warning: "bg-[var(--color-signal-warning)]",
  good: "bg-[var(--color-teal)]",
};

const statusTextColors: Record<AuditMetricItem["status"], string> = {
  critical: "text-[var(--color-signal-critical)]",
  warning: "text-[var(--color-signal-warning)]",
  good: "text-[var(--color-teal)]",
};

const severityRuleColors: Record<AuditIssueItem["severity"], string> = {
  critical: "bg-[var(--color-signal-critical)]",
  high: "bg-[var(--color-gold)]",
  medium: "bg-[var(--color-ink-muted)]",
};

export function AuditResultsSection({
  visible,
  submittedHostname,
  auditedUrl,
  onRerunAudit,
  onRequestPlan,
}: AuditResultsSectionProps) {
  const { locale, dict } = useLocale();
  const [gateEmail, setGateEmail] = useState("");
  const [gateError, setGateError] = useState("");
  const [emailInvalid, setEmailInvalid] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [referenceId, setReferenceId] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const lockRef = useRef(createSubmissionLock());

  useEffect(() => {
    if (!visible) {
      setRevealed(false);
      return;
    }
    const frame = requestAnimationFrame(() => setRevealed(true));
    return () => cancelAnimationFrame(frame);
  }, [visible]);

  useEffect(() => {
    setReferenceId(null);
    setGateError("");
    setEmailInvalid(false);
  }, [auditedUrl]);

  if (!visible) return null;

  const targetDomain =
    submittedHostname || dict.auditReport.defaultReferenceUrl;

  const handleGateSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!lockRef.current.acquire()) return;

    if (!isValidEmail(gateEmail)) {
      setEmailInvalid(true);
      setGateError(dict.auditReport.gate.errorInvalidEmail);
      lockRef.current.release();
      return;
    }

    if (!auditedUrl) {
      setEmailInvalid(false);
      setGateError(dict.auditReport.gate.errorInvalidUrl);
      lockRef.current.release();
      return;
    }

    setGateError("");
    setEmailInvalid(false);
    setSubmitting(true);

    const honeypot = new FormData(e.currentTarget).get("company_website");

    try {
      const result = await submitLead({
        type: "audit",
        email: gateEmail.trim(),
        audited_url: auditedUrl,
        language: locale,
        company_website: typeof honeypot === "string" ? honeypot : "",
        ...readUtmParams(),
      });
      setReferenceId(result.referenceId);
    } catch (error) {
      const failure = resolveLeadFormFailure(error);
      if (failure.kind === "rate_limited") {
        setEmailInvalid(false);
        setGateError(dict.auditReport.gate.errorRateLimited);
      } else if (failure.kind === "validation") {
        const field = mapAuditFieldError(failure.fields);
        if (field === "email") {
          setEmailInvalid(true);
          setGateError(dict.auditReport.gate.errorInvalidEmail);
        } else if (field === "url") {
          setEmailInvalid(false);
          setGateError(dict.auditReport.gate.errorInvalidUrl);
        } else {
          setEmailInvalid(false);
          setGateError(dict.auditReport.gate.errorGeneric);
        }
      } else {
        setEmailInvalid(false);
        setGateError(dict.auditReport.gate.errorGeneric);
      }
    } finally {
      setSubmitting(false);
      lockRef.current.release();
    }
  };

  // Architectural circular gauge calculations for Overall 41 / 100
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const scorePercent = 41 / 100;
  const dashOffset = revealed
    ? circumference * (1 - scorePercent)
    : circumference;

  return (
    <section
      id="audit-results"
      data-folio={dict.auditReport.folio}
      data-surface="light"
      aria-labelledby="audit-dossier-heading"
      className="animate-folio-unfold border-t border-[var(--color-rule-strong)] bg-[var(--color-paper-recessed)] py-12 sm:py-16 paper-grain"
    >
      <div className="folio-container">
        {/* Main Unfolded Institutional Dossier Sheet */}
        <div className="rounded-[var(--radius-arch)] border border-[var(--color-rule-strong)] bg-[var(--color-paper-elevated)] shadow-[var(--shadow-sheet)] overflow-hidden">
          {/* Mandatory Honesty & Sample Report Notice Banner */}
          <div className="border-b border-[var(--color-rule-strong)] bg-[rgba(201,162,39,0.14)] px-5 py-4 sm:px-8">
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex shrink-0 text-[var(--color-signal-warning)]">
                  <AlertMarker size={18} />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="type-micro border-b border-[var(--color-gold)] pb-px text-[var(--color-signal-warning)]">
                      {dict.auditReport.sampleTag}
                    </span>
                    <h2
                      id="audit-dossier-heading"
                      className="text-[0.95rem] font-semibold text-[var(--color-ink)]"
                    >
                      {dict.auditReport.sampleBannerTitle}
                    </h2>
                  </div>
                  <p className="mt-1.5 max-w-[78ch] text-[0.84rem] leading-relaxed text-[var(--color-ink-secondary)]">
                    {dict.auditReport.sampleBannerBody}
                  </p>
                </div>
              </div>

              <div className="shrink-0 border-t border-[var(--color-rule-light)] pt-2.5 md:border-t-0 md:border-s md:ps-5 md:pt-0">
                <p className="text-[0.6875rem] font-semibold tracking-[0.08em] text-[var(--color-ink-muted)] uppercase">
                  {dict.auditReport.auditedReferenceLabel}
                </p>
                <p
                  dir="ltr"
                  className="mt-0.5 font-mono text-[0.84rem] font-medium text-[var(--color-teal-dark)]"
                >
                  {targetDomain}
                </p>
              </div>
            </div>
          </div>

          {/* Score Architecture: Left Monumental Overall 41/100 + Right Tabular Pillar Breakdown */}
          <div className="grid grid-cols-1 divide-y divide-[var(--color-rule-light)] lg:grid-cols-12 lg:divide-y-0 lg:divide-x rtl:lg:divide-x-reverse">
            {/* Overall Readiness Plate (5 Cols) */}
            <div className="p-6 sm:p-8 lg:col-span-5 flex flex-col justify-between bg-[var(--color-paper)]">
              <div>
                <p className="type-micro text-[var(--color-ink-muted)]">
                  {dict.auditReport.overallLabel}
                </p>

                <div className="mt-6 flex items-center gap-6">
                  {/* Bespoke Inline SVG Architectural Readiness Ring */}
                  <div className="relative h-[132px] w-[132px] shrink-0">
                    <svg
                      viewBox="0 0 132 132"
                      className="h-full w-full -rotate-90"
                      aria-hidden="true"
                    >
                      <circle
                        cx="66"
                        cy="66"
                        r={radius}
                        fill="none"
                        stroke="rgba(20, 32, 43, 0.12)"
                        strokeWidth="6"
                      />
                      <circle
                        cx="66"
                        cy="66"
                        r={radius}
                        fill="none"
                        stroke="#9e2a2b"
                        strokeWidth="6"
                        className="score-arc"
                        strokeDasharray={circumference}
                        strokeDashoffset={dashOffset}
                        strokeLinecap="butt"
                      />
                      {/* Precision tick marks */}
                      <circle
                        cx="66"
                        cy="66"
                        r={radius - 10}
                        fill="none"
                        stroke="rgba(201, 162, 39, 0.45)"
                        strokeWidth="1"
                        strokeDasharray="2 6"
                      />
                    </svg>
                    <div
                      dir="ltr"
                      className="absolute inset-0 flex flex-col items-center justify-center"
                    >
                      <span className="tabular-nums-strict text-[2.25rem] font-light leading-none text-[var(--color-signal-critical)]">
                        41
                      </span>
                      <span className="tabular-nums-strict mt-1 text-[0.75rem] font-medium text-[var(--color-ink-muted)]">
                        {dict.auditReport.overallOutOf}
                      </span>
                    </div>
                  </div>

                  <p className="text-[0.9rem] leading-relaxed text-[var(--color-ink-secondary)]">
                    {dict.auditReport.overallGradeNote}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-rule-light)] pt-4 text-[0.8125rem]">
                <span className="text-[var(--color-ink-muted)]">
                  {dict.auditReport.rerunPrompt}
                </span>
                <button
                  type="button"
                  onClick={onRerunAudit}
                  className="font-semibold text-[var(--color-teal)] underline decoration-[var(--color-gold)] underline-offset-4 hover:text-[var(--color-teal-dark)] cursor-pointer"
                >
                  {dict.auditReport.rerunCta}
                </button>
              </div>
            </div>

            {/* 5-Pillar Calibration Ledger (7 Cols) */}
            <div className="p-6 sm:p-8 lg:col-span-7">
              <h3 className="type-micro text-[var(--color-teal)]">
                {dict.auditReport.metricsHeading}
              </h3>

              <div className="mt-5 divide-y divide-[var(--color-rule-light)]">
                {dict.auditReport.metrics.map((metric) => (
                  <div
                    key={metric.id}
                    className="grid grid-cols-12 items-center gap-3 py-3.5 first:pt-0 last:pb-0"
                  >
                    <div className="col-span-6 sm:col-span-4">
                      <p className="text-[0.9rem] font-medium text-[var(--color-ink)]">
                        {metric.label}
                      </p>
                      <p className="text-[0.75rem] text-[var(--color-ink-muted)]">
                        {metric.benchmark}
                      </p>
                    </div>

                    <div className="col-span-4 sm:col-span-6">
                      <div
                        className="h-2 w-full bg-[rgba(20,32,43,0.09)] overflow-hidden"
                        role="progressbar"
                        aria-label={metric.label}
                        aria-valuenow={metric.score}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      >
                        <div
                          className={`score-bar h-full ${statusBarColors[metric.status]}`}
                          style={{ width: revealed ? `${metric.score}%` : "0%" }}
                        />
                      </div>
                    </div>

                    <div className="col-span-2 text-end">
                      <span
                        className={`tabular-nums-strict text-[1.15rem] font-semibold ${statusTextColors[metric.status]}`}
                      >
                        {metric.score}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Diagnostic Findings Ledger (All 5 Exact Institutional Issues) */}
          <div className="border-t border-[var(--color-rule-strong)] p-6 sm:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="type-heading-md text-[var(--color-ink)]">
                  {dict.auditReport.issuesHeading}
                </h3>
                <p className="mt-1 text-[0.9rem] text-[var(--color-ink-secondary)]">
                  {dict.auditReport.issuesSubheading}
                </p>
              </div>
              <span className="tabular-nums-strict type-micro text-[var(--color-ink-muted)]">
                {dict.auditReport.issuesCountLabel}
              </span>
            </div>

            <ol className="mt-6 divide-y divide-[var(--color-rule-light)] border-t border-[var(--color-rule-light)]">
              {dict.auditReport.issues.map((issue) => (
                <li
                  key={issue.id}
                  className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-5"
                >
                  <div className="flex items-center gap-3 sm:col-span-3">
                    <span
                      aria-hidden="true"
                      className={`h-2.5 w-1 shrink-0 ${severityRuleColors[issue.severity]}`}
                    />
                    <span className="tabular-nums-strict text-[0.78rem] font-semibold text-[var(--color-gold)]">
                      {issue.index}
                    </span>
                    <span className="text-[0.78rem] font-semibold text-[var(--color-ink-muted)]">
                      {issue.category}
                    </span>
                  </div>
                  <div className="sm:col-span-9">
                    <p className="text-[0.96875rem] font-semibold text-[var(--color-ink)]">
                      {issue.title}
                    </p>
                    <p className="mt-1 text-[0.875rem] leading-relaxed text-[var(--color-ink-secondary)]">
                      {issue.impact}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Email Gate Band for Full Report (Monolithic Dark Teal Footer of Dossier) */}
          <div className="border-t border-[var(--color-rule-dark)] bg-[var(--color-teal-dark)] px-6 py-7 sm:px-8 sm:py-8 text-[var(--color-paper)]">
            {referenceId ? (
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[2px] bg-[var(--color-mint)] text-[var(--color-teal-dark)]">
                    <CheckTick size={15} />
                  </span>
                  <div>
                    <h3 className="text-[1.0625rem] font-semibold text-[var(--color-paper)]">
                      {dict.auditReport.gate.successTitle}
                    </h3>
                    <p className="mt-1 max-w-[60ch] text-[0.875rem] text-[var(--color-paper-on-dark-muted)]">
                      {dict.auditReport.gate.successBody}
                    </p>
                    <p className="mt-2 tabular-nums-strict text-[0.78rem] font-semibold text-[var(--color-mint)]">
                      {dict.auditReport.gate.referencePrefix}:{" "}
                      <bdi dir="ltr">{referenceId}</bdi>
                    </p>
                  </div>
                </div>

                <Button
                  variant="onDarkPrimary"
                  size="md"
                  withArrow
                  onClick={() => onRequestPlan("homepage-preview", targetDomain)}
                >
                  {dict.auditReport.gate.bookCustomAuditCta}
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <p className="type-micro text-[var(--color-mint)]">
                    {dict.auditReport.gate.eyebrow}
                  </p>
                  <h3 className="mt-1.5 text-[1.2rem] font-medium leading-snug text-[var(--color-paper)]">
                    {dict.auditReport.gate.heading}
                  </h3>
                  <p className="mt-2 text-[0.875rem] leading-relaxed text-[var(--color-paper-on-dark-muted)]">
                    {dict.auditReport.gate.description}
                  </p>
                </div>

                <form
                  onSubmit={handleGateSubmit}
                  noValidate
                  aria-busy={submitting}
                  className="relative lg:col-span-6"
                >
                  <div
                    aria-hidden="true"
                    className="absolute h-px w-px overflow-hidden"
                    style={{ clip: "rect(0 0 0 0)", clipPath: "inset(50%)", left: "-10000px" }}
                  >
                    <label htmlFor="audit-company-website">Company website</label>
                    <input
                      id="audit-company-website"
                      name="company_website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      defaultValue=""
                    />
                  </div>
                  <label
                    htmlFor="audit-gate-email"
                    className="block text-[0.8125rem] font-medium text-[var(--color-paper)]"
                  >
                    {dict.auditReport.gate.emailLabel}
                  </label>
                  <div className="mt-2 flex flex-col gap-2.5 sm:flex-row">
                    <input
                      id="audit-gate-email"
                      type="email"
                      dir="ltr"
                      autoComplete="email"
                      placeholder={dict.auditReport.gate.emailPlaceholder}
                      value={gateEmail}
                      onChange={(e) => {
                        setGateEmail(e.target.value);
                        if (gateError) setGateError("");
                        if (emailInvalid) setEmailInvalid(false);
                      }}
                      aria-invalid={emailInvalid ? "true" : "false"}
                      aria-describedby={
                        gateError ? "audit-gate-email-error" : undefined
                      }
                      className="h-12 flex-1 rounded-[var(--radius-arch)] border border-[var(--color-rule-dark-strong)] bg-[rgba(248,243,230,0.08)] px-3.5 text-[0.9375rem] text-[var(--color-paper)] placeholder:text-[var(--color-paper-on-dark-subtle)] focus:border-[var(--color-mint)] focus:outline-none text-left rtl:text-right"
                    />
                    <Button
                      type="submit"
                      variant="onDarkPrimary"
                      size="md"
                      withArrow={!submitting}
                      disabled={submitting}
                      aria-busy={submitting}
                    >
                      {submitting
                        ? dict.auditReport.gate.ctaSubmitting
                        : dict.auditReport.gate.ctaLabel}
                    </Button>
                  </div>
                  {gateError ? (
                    <p
                      id="audit-gate-email-error"
                      role="alert"
                      className="mt-2 text-[0.8125rem] font-medium text-[#ffd2cc]"
                    >
                      {gateError}
                    </p>
                  ) : null}
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
