"use client";

import { useLocale } from "@/context/LocaleContext";
import { IsolateLatin } from "@/components/blog/IsolateLatin";
import { FolioSection } from "@/components/ui/FolioSection";
import { SectionHeader } from "@/components/ui/SectionHeader";

function isolated(text: string) {
  return <IsolateLatin text={text} enabled={/[\u0600-\u06FF]/.test(text)} />;
}

export function ProcessSection() {
  const { dict } = useLocale();

  return (
    <FolioSection
      id="process"
      folio={dict.process.folio}
      surface="recessed"
    >
      <SectionHeader
        folio={dict.process.folio}
        eyebrow={dict.process.eyebrow}
        headlineBefore={dict.process.headlineBefore}
        headlineAccent={dict.process.headlineAccent}
        headlineAfter={dict.process.headlineAfter}
        description={dict.process.description}
      />

      {/* Connected 4-Stage Architectural Blueprint Timeline */}
      <div className="relative mt-12">
        {/* Continuous Desktop Architectural Connector Rail */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[21px] inset-x-0 hidden h-[1px] bg-[var(--color-rule-strong)] lg:block"
        >
          <div className="h-full w-full bg-gradient-to-r from-[var(--color-teal)] via-[var(--color-gold)] to-[var(--color-teal)] opacity-60" />
        </div>

        <ol className="grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-0 lg:border-b lg:border-[var(--color-rule-strong)]">
          {dict.process.steps.map((step, index) => (
            <li
              key={step.number}
              className={`relative flex flex-col justify-between pb-6 lg:pb-8 ${
                index > 0
                  ? "border-t border-[var(--color-rule-light)] pt-6 lg:border-t-0 lg:border-s lg:border-[var(--color-rule-light)] lg:pt-0 lg:ps-6"
                  : ""
              } ${index < dict.process.steps.length - 1 ? "lg:pe-6" : ""}`}
            >
              <div>
                {/* Connected Node & Duration Coordinate */}
                <div className="flex items-center justify-between gap-3">
                  <div className="relative z-10 inline-flex items-center bg-[var(--color-paper-recessed)] pe-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center border border-[var(--color-teal)] bg-[var(--color-paper-elevated)] tabular-nums-strict text-[0.95rem] font-semibold text-[var(--color-teal-dark)]">
                      {step.number}
                    </span>
                  </div>
                  <span className="type-micro text-[var(--color-teal)]">
                    {step.duration}
                  </span>
                </div>

                {/* Stage Title & Explanation */}
                <h3 className="mt-6 text-[1.35rem] font-medium text-[var(--color-ink)]">
                  {isolated(step.title)}
                </h3>
                <p className="mt-2.5 text-[0.9rem] leading-relaxed text-[var(--color-ink-secondary)]">
                  {isolated(step.summary)}
                </p>
              </div>

              {/* Technical Governance Metadata Footer */}
              <dl className="mt-6 flex flex-col gap-2.5 border-t border-[var(--color-rule-light)] pt-4 text-[0.8125rem]">
                <div>
                  <dt className="text-[0.6875rem] font-semibold tracking-[0.08em] text-[var(--color-ink-muted)] uppercase">
                    {dict.process.deliverableLabel}
                  </dt>
                  <dd className="mt-0.5 font-medium text-[var(--color-ink)]">
                    {isolated(step.deliverable)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.6875rem] font-semibold tracking-[0.08em] text-[var(--color-ink-muted)] uppercase">
                    {dict.process.itLoadLabel}
                  </dt>
                  <dd className="mt-0.5 font-medium text-[var(--color-teal-dark)]">
                    {isolated(step.itLoad)}
                  </dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
      </div>
    </FolioSection>
  );
}
