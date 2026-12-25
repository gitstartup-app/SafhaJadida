"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type RefObject,
} from "react";
import { useLocale } from "@/context/LocaleContext";
import { validateWebsiteUrl } from "@/lib/validation";
import { Button } from "@/components/ui/Button";
import { ArrowDown, CheckTick } from "@/components/ui/Icons";
import {
  archInputClasses,
  archInputErrorClasses,
} from "@/components/ui/FormField";

export type AuditPhase = "idle" | "scanning" | "complete";

interface HeroAuditSectionProps {
  inputRef: RefObject<HTMLInputElement | null>;
  auditPhase: AuditPhase;
  onStartAudit: (normalizedUrl: string, hostname: string) => void;
}

export function HeroAuditSection({
  inputRef,
  auditPhase,
  onStartAudit,
}: HeroAuditSectionProps) {
  const { locale, dict } = useLocale();
  const [urlValue, setUrlValue] = useState("");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  useEffect(() => {
    if (auditPhase === "scanning") {
      clearTimers();
      setActiveStepIndex(0);
      const t1 = window.setTimeout(() => setActiveStepIndex(1), 750);
      const t2 = window.setTimeout(() => setActiveStepIndex(2), 1500);
      const t3 = window.setTimeout(() => setActiveStepIndex(3), 2250);
      timersRef.current = [t1, t2, t3];
    } else if (auditPhase === "complete") {
      setActiveStepIndex(dict.hero.auditSlip.progressSteps.length);
    }
  }, [auditPhase, dict.hero.auditSlip.progressSteps.length]);

  const triggerAudit = (rawUrl: string) => {
    const result = validateWebsiteUrl(rawUrl);
    if (!result.valid) {
      setErrorMessage(
        result.errorCode === "empty"
          ? dict.hero.auditSlip.errorEmpty
          : dict.hero.auditSlip.errorInvalid
      );
      inputRef.current?.focus();
      return;
    }

    setErrorMessage("");
    setUrlValue(result.hostname);
    onStartAudit(result.normalizedUrl, result.hostname);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (auditPhase === "scanning") return;
    triggerAudit(urlValue);
  };

  const handleSampleClick = () => {
    if (auditPhase === "scanning") return;
    const sample = dict.hero.auditSlip.sampleDomain;
    setUrlValue(sample);
    triggerAudit(sample);
  };

  const statusText =
    auditPhase === "scanning"
      ? dict.hero.auditSlip.statusScanning
      : auditPhase === "complete"
        ? dict.hero.auditSlip.statusComplete
        : dict.hero.auditSlip.statusReady;

  return (
    <section
      id="top"
      data-folio="01"
      data-surface="light"
      className="paper-grain relative bg-[var(--color-paper)] text-[var(--color-ink)] pt-6 pb-10 sm:pt-14 lg:pt-16 lg:pb-16"
    >
      <div className="folio-container">
        {/* Asymmetric 7 / 5 Architectural Hero Spread */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-14">
          {/* Left Editorial Thesis Column (7 Cols) */}
          <div className="lg:col-span-7 lg:pt-3">
            <div className="mb-5 flex items-center gap-3">
              <span className="tabular-nums-strict type-micro text-[var(--color-gold)]">
                {dict.hero.folio}
              </span>
              <span
                aria-hidden="true"
                className="h-[1px] w-8 bg-[var(--color-gold)]"
              />
              <span className="type-micro text-[var(--color-teal)]">
                {dict.hero.eyebrow}
              </span>
            </div>

            <h1 className="type-display-xl max-w-[14em] overflow-visible text-[var(--color-ink)] folio-rise">
              <span className="block">{dict.hero.headlineBefore.trim()}</span>
              <span className="editorial-emphasis mt-[0.08em] block overflow-visible text-[var(--color-teal)]">
                {dict.hero.headlineAccent}
                {dict.hero.headlineAfter}
              </span>
            </h1>

            <p className="type-lead mt-6 max-w-[52ch] text-[var(--color-ink-secondary)]">
              {dict.hero.description}
            </p>

            {/* Restrained Executive Secondary Links (Never Competing With Audit Slip) */}
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
              <a
                href="#transformation"
                className="editorial-link text-[0.9375rem] font-medium text-[var(--color-teal)] hover:text-[var(--color-teal-dark)]"
              >
                <span>{dict.hero.secondaryCta}</span>
                <ArrowDown size={14} />
              </a>
              <a
                href="#pricing"
                className="editorial-link text-[0.9375rem] font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]"
              >
                <span>{dict.hero.exploreCta}</span>
              </a>
            </div>
          </div>

          {/* Right Interactive Focal Point (5 Cols) — Institutional Diagnostic Slip */}
          <div className="lg:col-span-5 relative">
            {/* Peeking Dark Teal Architectural Underside Sheet (Visual Metaphor: A Fresh Page Lifting Over Engineered Foundation) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3.5 -end-3.5 top-4 start-4 rounded-[var(--radius-arch)] bg-[var(--color-teal-dark)] hidden sm:block"
            >
              {/* Subtle Mint Architectural Corner Registration Ticks */}
              <svg
                className="absolute bottom-2.5 end-2.5 opacity-45"
                width="28"
                height="28"
                viewBox="0 0 28 28"
                fill="none"
              >
                <path
                  d="M27 12V27H12"
                  stroke="#7fd8c2"
                  strokeWidth="1.2"
                />
                <circle cx="22" cy="22" r="1.5" fill="#c9a227" />
              </svg>
            </div>

            {/* Foreground Elevated Cream Diagnostic Slip */}
            <div
              id="audit-tool"
              className="folio-rise-late relative rounded-[var(--radius-arch)] border border-[var(--color-rule-strong)] bg-[var(--color-paper-elevated)] shadow-[var(--shadow-slip)] overflow-hidden"
            >
              {/* Top Scored Deep Teal Bar + Live Mint Scan Filament */}
              <div className="relative h-1 w-full bg-[var(--color-teal)] overflow-hidden">
                {auditPhase === "scanning" ? (
                  <div className="animate-scan-filament h-full w-1/2 bg-[var(--color-mint)]" />
                ) : null}
              </div>

              {/* Slip Metadata Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-rule-light)] px-5 py-3 bg-[rgba(240,233,214,0.45)]">
                <span className="tabular-nums-strict text-[0.6875rem] font-semibold tracking-[0.1em] text-[var(--color-ink-secondary)]">
                  {dict.hero.auditSlip.formCode}
                </span>
                <span className="inline-flex items-center gap-2 text-[0.6875rem] font-semibold tracking-[0.08em] text-[var(--color-teal)]">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      auditPhase === "scanning"
                        ? "bg-[var(--color-gold)] animate-pulse"
                        : "bg-[var(--color-teal)]"
                    }`}
                  />
                  <span>{statusText}</span>
                </span>
              </div>

              {/* Slip Body */}
              <div className="p-5 sm:p-6">
                <h2 className="type-heading-md text-[var(--color-ink)]">
                  {dict.hero.auditSlip.title}
                </h2>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-[var(--color-ink-secondary)]">
                  {dict.hero.auditSlip.subtitle}
                </p>

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-5 flex flex-col gap-3.5"
                >
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="hero-audit-url"
                      className="text-[0.8125rem] font-semibold text-[var(--color-ink)]"
                    >
                      {dict.hero.auditSlip.inputLabel}
                    </label>
                    <input
                      ref={inputRef}
                      id="hero-audit-url"
                      name="websiteUrl"
                      type="url"
                      inputMode="url"
                      dir={urlValue.length > 0 || locale === "en" ? "ltr" : "rtl"}
                      autoComplete="url"
                      placeholder={dict.hero.auditSlip.inputPlaceholder}
                      value={urlValue}
                      disabled={auditPhase === "scanning"}
                      onChange={(e) => {
                        setUrlValue(e.target.value);
                        if (errorMessage) setErrorMessage("");
                      }}
                      aria-invalid={errorMessage ? "true" : "false"}
                      aria-describedby={
                        errorMessage
                          ? "hero-audit-url-error"
                          : "hero-audit-url-checks"
                      }
                      className={`${archInputClasses} text-left rtl:text-right ${
                        errorMessage ? archInputErrorClasses : ""
                      }`}
                    />
                    {errorMessage ? (
                      <p
                        id="hero-audit-url-error"
                        role="alert"
                        className="text-[0.8125rem] font-medium text-[var(--color-signal-critical)]"
                      >
                        {errorMessage}
                      </p>
                    ) : null}
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    withArrow={auditPhase !== "scanning"}
                    disabled={auditPhase === "scanning"}
                    className="w-full"
                  >
                    {auditPhase === "scanning"
                      ? dict.hero.auditSlip.ctaScanning
                      : dict.hero.auditSlip.ctaLabel}
                  </Button>
                </form>

                {/* Live Scanning Progress Sequence */}
                {auditPhase === "scanning" ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-5 border-t border-[var(--color-rule-light)] pt-4"
                  >
                    <ol className="flex flex-col gap-2.5">
                      {dict.hero.auditSlip.progressSteps.map((step, idx) => {
                        const isDone = idx < activeStepIndex;
                        const isActive = idx === activeStepIndex;
                        return (
                          <li
                            key={step}
                            className={`flex items-center gap-2.5 text-[0.84rem] transition-opacity duration-200 ${
                              isDone
                                ? "text-[var(--color-teal)] font-medium"
                                : isActive
                                  ? "text-[var(--color-ink)] font-semibold"
                                  : "text-[var(--color-ink-muted)] opacity-60"
                            }`}
                          >
                            <span
                              className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[1px] border ${
                                isDone
                                  ? "border-[var(--color-teal)] bg-[var(--color-teal)] text-[var(--color-paper)]"
                                  : isActive
                                    ? "border-[var(--color-gold)] bg-[var(--color-gold-tint)]"
                                    : "border-[var(--color-rule-light)]"
                              }`}
                            >
                              {isDone ? (
                                <CheckTick size={11} />
                              ) : isActive ? (
                                <span className="h-1.5 w-1.5 bg-[var(--color-gold)] animate-pulse" />
                              ) : null}
                            </span>
                            <span>{step}</span>
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                ) : (
                  <div className="mt-4 flex flex-col gap-2.5 border-t border-[var(--color-rule-light)] pt-3.5">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.8125rem] text-[var(--color-ink-secondary)]">
                      <span>{dict.hero.auditSlip.sampleTriggerLabel}</span>
                      <button
                        type="button"
                        onClick={handleSampleClick}
                        dir="ltr"
                        className="font-semibold text-[var(--color-teal)] underline decoration-[var(--color-gold)] underline-offset-4 hover:text-[var(--color-teal-dark)] cursor-pointer"
                      >
                        {dict.hero.auditSlip.sampleDomain}
                      </button>
                    </div>
                    <p
                      id="hero-audit-url-checks"
                      className="text-[0.75rem] text-[var(--color-ink-muted)]"
                    >
                      {dict.hero.auditSlip.checksNote}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Benchmark Strip */}
        <div className="mt-12 lg:mt-16 border-y border-[var(--color-rule-light)]">
          <dl className="grid grid-cols-2 divide-y divide-[var(--color-rule-light)] sm:grid-cols-4 sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse">
            {dict.hero.benchmarkStrip.map((item) => (
              <div
                key={item.label}
                className="px-4 py-4 sm:px-5 sm:py-5 first:ps-0 last:pe-0"
              >
                <dt className="text-[0.78rem] text-[var(--color-ink-muted)]">
                  {item.label}
                </dt>
                <dd className="tabular-nums-strict mt-1 text-[1.25rem] sm:text-[1.4rem] font-medium ltr:tracking-[-0.02em] text-[var(--color-ink)]">
                  <bdi dir={/[\u0600-\u06FF]/.test(item.value) ? "rtl" : "ltr"}>{item.value}</bdi>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
