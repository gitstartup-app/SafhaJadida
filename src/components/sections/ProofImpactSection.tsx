"use client";

import Link from "next/link";
import { useLocale } from "@/context/LocaleContext";
import { IsolateLatin } from "@/components/blog/IsolateLatin";
import { FolioSection } from "@/components/ui/FolioSection";
import { SectionHeader } from "@/components/ui/SectionHeader";

function isPureLtrToken(value: string): boolean {
  return !/[\u0600-\u06FF]/.test(value);
}

export function ProofImpactSection() {
  const { dict } = useLocale();

  return (
    <FolioSection
      id="proof"
      folio={dict.proof.folio}
      surface="teal-dark"
    >
      {/* Asymmetric 4 / 8 Architectural Split */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
        {/* Left Sticky Editorial Thesis (4 Cols) */}
        <div className="lg:col-span-4 lg:sticky lg:top-[calc(var(--header-height)+2rem)] lg:self-start">
          <SectionHeader
            folio={dict.proof.folio}
            eyebrow={dict.proof.eyebrow}
            headlineBefore={dict.proof.headlineBefore}
            headlineAccent={dict.proof.headlineAccent}
            headlineAfter={dict.proof.headlineAfter}
            description={dict.proof.description}
            dark
          />
        </div>

        {/* Right Evidence Column (8 Cols) */}
        <div className="lg:col-span-8 flex flex-col gap-12">
          <div className="border border-[var(--color-gold)] bg-[rgba(201,162,39,0.08)] px-4 py-3">
            <p className="type-micro text-[var(--color-mint)]">
              {dict.proof.specimenLabel}
            </p>
            <p className="mt-1.5 max-w-[68ch] text-[0.84rem] leading-relaxed text-[var(--color-paper-on-dark-muted)]">
              {dict.proof.specimenNote}
            </p>
          </div>

          {/* Tabular Before -> After Metrics Strip */}
          <div className="grid grid-cols-1 gap-px bg-[var(--color-rule-dark)] border border-[var(--color-rule-dark)] sm:grid-cols-2">
            {dict.proof.metrics.map((metric) => (
              <div
                key={metric.label}
                className="bg-[var(--color-teal-dark)] p-6 flex flex-col justify-between gap-4"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="tabular-nums-strict text-[0.875rem] line-through text-[var(--color-paper-on-dark-subtle)]">
                    <bdi dir={isPureLtrToken(metric.before) ? "ltr" : "auto"}>
                      {metric.before}
                    </bdi>
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-[1px] flex-1 bg-[var(--color-rule-dark)]"
                  />
                  <span className="type-metric text-[var(--color-mint)]">
                    <bdi dir={isPureLtrToken(metric.after) ? "ltr" : "auto"}>
                      {metric.after}
                    </bdi>
                  </span>
                </div>
                <div>
                  <p className="text-[0.95rem] font-semibold text-[var(--color-paper)]">
                    {metric.label}
                  </p>
                  <p className="mt-1 text-[0.84rem] leading-relaxed text-[var(--color-paper-on-dark-muted)]">
                    {metric.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bespoke Architectural Schematic: Legacy Friction Maze vs. Safha Jadida Funnel + AI Layer */}
          <div className="rounded-[var(--radius-arch)] border border-[var(--color-rule-dark)] bg-[rgba(11,102,85,0.42)] p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-rule-dark)] pb-4">
              <p className="type-micro text-[var(--color-mint)]">
                {dict.proof.diagramTitle}
              </p>
              <span className="rounded-[2px] border border-[rgba(127,216,194,0.35)] px-2.5 py-0.5 text-[0.6875rem] font-semibold tracking-[0.06em] text-[var(--color-mint)]">
                {dict.proof.diagramAiBadge}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Legacy Column */}
              <div className="border border-[var(--color-rule-dark)] bg-[rgba(8,79,66,0.6)] p-4">
                <p className="text-[0.8125rem] font-semibold text-[var(--color-paper-on-dark-subtle)]">
                  {dict.proof.diagramLegacyLabel}
                </p>
                <ol className="mt-3.5 flex flex-col gap-2.5">
                  {dict.proof.diagramLegacySteps.map((step, i) => (
                    <li
                      key={step}
                      className="flex items-center gap-3 text-[0.84rem] text-[var(--color-paper-on-dark-muted)]"
                    >
                      <span className="tabular-nums-strict inline-flex h-5 w-5 shrink-0 items-center justify-center border border-[rgba(248,243,230,0.22)] text-[0.7rem] text-[var(--color-paper-on-dark-subtle)]">
                        {i + 1}
                      </span>
                      <span>
                        <IsolateLatin text={step} enabled={!isPureLtrToken(step)} />
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Renewed Safha Jadida Column */}
              <div className="border border-[var(--color-mint)] bg-[rgba(11,102,85,0.55)] p-4">
                <p className="text-[0.8125rem] font-semibold text-[var(--color-paper)]">
                  {dict.proof.diagramRenewedLabel}
                </p>
                <ol className="mt-3.5 flex flex-col gap-2.5">
                  {dict.proof.diagramRenewedSteps.map((step, i) => (
                    <li
                      key={step}
                      className="flex items-center gap-3 text-[0.84rem] font-medium text-[var(--color-paper)]"
                    >
                      <span className="tabular-nums-strict inline-flex h-5 w-5 shrink-0 items-center justify-center bg-[var(--color-gold)] text-[0.7rem] font-bold text-[var(--color-ink)]">
                        {i + 1}
                      </span>
                      <span>
                        <IsolateLatin text={step} enabled={!isPureLtrToken(step)} />
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Subtle Architectural Vector Signal Rule */}
            <svg
              viewBox="0 0 640 24"
              className="mt-5 h-5 w-full rtl:-scale-x-100"
              fill="none"
              aria-hidden="true"
            >
              <line
                x1="0"
                y1="12"
                x2="640"
                y2="12"
                stroke="rgba(248,243,230,0.18)"
                strokeWidth="1"
              />
              <line
                x1="320"
                y1="12"
                x2="640"
                y2="12"
                stroke="#7fd8c2"
                strokeWidth="1.5"
              />
              <rect x="316" y="8" width="8" height="8" fill="#c9a227" />
              <circle cx="634" cy="12" r="3" fill="#7fd8c2" />
            </svg>
          </div>

          {/* Horizontal Layered Institutional Outcome Dossiers */}
          <div>
            <h3 className="type-micro text-[var(--color-mint)] mb-4">
              {dict.proof.dossiersHeading}
            </h3>

            <div className="divide-y divide-[var(--color-rule-dark)] border-y border-[var(--color-rule-dark)]">
              {dict.proof.dossiers.map((dossier) => (
                <article
                  key={dossier.folio}
                  className="py-6 grid grid-cols-1 gap-5 md:grid-cols-12"
                >
                  <div className="md:col-span-7">
                    <div className="flex items-center gap-2.5 text-[0.75rem]">
                      <span className="tabular-nums-strict font-semibold text-[var(--color-mint)]">
                        {dossier.folio}
                      </span>
                      <span className="text-[var(--color-mint)] font-medium">
                        {dossier.archetype}
                      </span>
                      <span className="text-[var(--color-paper-on-dark-subtle)]">
                        · {dossier.region}
                      </span>
                    </div>
                    <h4 className="mt-2 text-[1.15rem] font-medium leading-snug text-[var(--color-paper)]">
                      {dossier.headline}
                    </h4>
                    <p className="mt-2 text-[0.875rem] leading-relaxed text-[var(--color-paper-on-dark-muted)]">
                      {dossier.summary}
                    </p>
                  </div>

                  <dl className="md:col-span-5 grid grid-cols-3 gap-3 md:items-center md:border-s md:border-[var(--color-rule-dark)] md:ps-5">
                    {dossier.outcomes.map((outcome) => (
                      <div key={outcome.label}>
                        <dt className="text-[0.72rem] leading-snug text-[var(--color-paper-on-dark-subtle)]">
                          {outcome.label}
                        </dt>
                        <dd className="tabular-nums-strict mt-1 text-[1.2rem] font-semibold text-[var(--color-mint)]">
                          <bdi dir="ltr">{outcome.value}</bdi>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </article>
              ))}
            </div>
          </div>

          <div className="border border-[var(--color-rule-dark)] p-5">
            <p className="text-[1.05rem] leading-relaxed text-[var(--color-paper)]">
              {dict.proof.feesTeaser}
            </p>
            <Link
              href="/fees"
              className="mt-4 inline-flex text-[0.92rem] font-medium text-[var(--color-mint)] underline decoration-[var(--color-gold)] underline-offset-4"
            >
              {dict.proof.feesLink}
            </Link>
          </div>

          <div>
            <h3 className="type-micro text-[var(--color-mint)]">{dict.proof.blogHeading}</h3>
            <ul className="mt-4 flex flex-col gap-2">
              {dict.proof.blogLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[0.95rem] text-[var(--color-paper)] underline decoration-[var(--color-rule-dark)] underline-offset-4 hover:text-[var(--color-mint)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </FolioSection>
  );
}
