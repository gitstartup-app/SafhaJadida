"use client";

import { useLocale } from "@/context/LocaleContext";
import type { PlanId } from "@/lib/submitLead";
import { IsolateLatin } from "@/components/blog/IsolateLatin";
import { FolioSection } from "@/components/ui/FolioSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { CheckTick } from "@/components/ui/Icons";

function isolated(text: string) {
  return <IsolateLatin text={text} enabled={/[\u0600-\u06FF]/.test(text)} />;
}

interface PricingSectionProps {
  onSelectPlan: (plan: PlanId) => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const { dict } = useLocale();
  const [freeTier, previewTier, sprintTier] = dict.pricing.tiers;
  const carePlan = dict.pricing.carePlan;

  return (
    <FolioSection
      id="pricing"
      folio={dict.pricing.folio}
      surface="paper"
    >
      {/* Editorial Header + Currency Governance Note */}
      <p className="mb-6 text-[1.02rem] font-medium text-[var(--color-teal)]">
        {isolated(dict.founding.line)}
      </p>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeader
          folio={dict.pricing.folio}
          eyebrow={dict.pricing.eyebrow}
          headlineBefore={dict.pricing.headlineBefore}
          headlineAccent={dict.pricing.headlineAccent}
          headlineAfter={dict.pricing.headlineAfter}
          description={dict.pricing.description}
        />
        <p className="max-w-[34ch] text-[0.8125rem] text-[var(--color-ink-muted)] lg:text-end">
          {dict.pricing.currencyNote}
        </p>
      </div>
      <ol className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {dict.process.steps.map((step, index) => (
          <li
            key={step.title}
            className="flex min-h-11 items-center gap-3 text-[0.95rem] font-medium text-[var(--color-ink)]"
          >
            <span>{isolated(step.title)}</span>
            {index < dict.process.steps.length - 1 ? (
              <span aria-hidden="true" className="text-[var(--color-gold)] rtl:-scale-x-100">
                →
              </span>
            ) : null}
          </li>
        ))}
      </ol>

      {/* Primary Asymmetric Engagement Ledger (Not 3 Identical Floating SaaS Cards) */}
      <div className="mt-12 grid grid-cols-1 border-t border-[var(--color-rule-strong)] lg:grid-cols-12 lg:items-stretch">
        {/* Tier 01: Free Instant Audit — AED 0 */}
        <article className="lg:col-span-3 flex flex-col justify-between border-b border-[var(--color-rule-light)] py-8 lg:border-b-0 lg:border-e lg:pe-7 lg:py-2">
          <div>
            <div className="border-b border-[var(--color-rule-light)] pb-3" />

            <h3 className="mt-5 text-[1.25rem] font-medium text-[var(--color-ink)]">
              {isolated(freeTier.name)}
            </h3>

            <p className="tabular-nums-strict mt-3 text-[2rem] font-light tracking-[-0.03em] text-[var(--color-ink)]">
              {freeTier.price}
            </p>
            <p className="mt-1 text-[0.78rem] font-medium text-[var(--color-teal)]">
              {isolated(freeTier.turnaround)}
            </p>

            <p className="mt-4 text-[0.875rem] leading-relaxed text-[var(--color-ink-secondary)]">
              {isolated(freeTier.summary)}
            </p>

            <ul className="mt-6 flex flex-col gap-2.5 border-t border-[var(--color-rule-light)] pt-5 text-[0.84rem] text-[var(--color-ink)]">
              {freeTier.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <CheckTick
                    size={14}
                    className="mt-1 shrink-0 text-[var(--color-teal)]"
                  />
                  <span>{isolated(feat)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 pt-2">
            <Button
              variant="secondary"
              size="md"
              withArrow
              onClick={() => onSelectPlan(freeTier.id)}
              className="w-full"
            >
              {freeTier.ctaLabel}
            </Button>
          </div>
        </article>

        {/* Tier 02: Homepage Transformation Preview — AED 499 (RECOMMENDED FIRST STEP — 4 Cols, Elevated Architectural Plate) */}
        <article className="lg:col-span-4 relative my-6 flex flex-col justify-between rounded-[var(--radius-arch)] border-2 border-[var(--color-teal)] bg-[var(--color-paper-elevated)] shadow-[var(--shadow-sheet)] overflow-hidden lg:mx-5">
          <div className="h-1 w-full bg-[var(--color-gold)]" />

          <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-end gap-2 border-b border-[var(--color-rule-light)] pb-3.5">
                {previewTier.recommendedBadge ? (
                  <span className="rounded-[2px] bg-[var(--color-teal)] px-2.5 py-1 text-[0.6875rem] font-semibold tracking-[0.06em] text-[var(--color-paper)]">
                    {previewTier.recommendedBadge}
                  </span>
                ) : null}
              </div>

              <h3 className="mt-5 text-[1.45rem] font-medium leading-snug text-[var(--color-ink)]">
                {isolated(previewTier.name)}
              </h3>

              <p className="tabular-nums-strict mt-3 text-[2.5rem] font-light tracking-[-0.03em] text-[var(--color-teal-dark)]">
                {previewTier.price}
              </p>
              <p className="mt-1 text-[0.8125rem] font-semibold text-[var(--color-teal)]">
                {isolated(previewTier.turnaround)}
              </p>

              <p className="mt-4 text-[0.90625rem] leading-relaxed text-[var(--color-ink-secondary)]">
                {isolated(previewTier.summary)}
              </p>

              <ul className="mt-6 flex flex-col gap-3 border-t border-[var(--color-rule-light)] pt-5 text-[0.875rem] text-[var(--color-ink)]">
                {previewTier.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <CheckTick
                      size={15}
                      className="mt-1 shrink-0 text-[var(--color-teal)]"
                    />
                    <span>{isolated(feat)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-2">
              <Button
                variant="primary"
                size="lg"
                withArrow
                onClick={() => onSelectPlan(previewTier.id)}
                className="w-full"
              >
                {previewTier.ctaLabel}
              </Button>
            </div>
          </div>
        </article>

        {/* Tier 03: Platform Launch — Quoted by scope */}
        <article className="lg:col-span-5 flex flex-col justify-between border-t-2 border-[var(--color-gold)] py-8 lg:border-s lg:border-t-2 lg:ps-8 lg:py-2">
          <div>
            <div className="flex items-center justify-end border-b border-[var(--color-rule-light)] pb-3.5">
              <span className="text-[0.75rem] font-semibold text-[var(--color-ink-muted)]">
                {isolated(sprintTier.turnaround)}
              </span>
            </div>

            <h3 className="mt-5 text-[1.45rem] font-medium leading-snug text-[var(--color-ink)]">
              {isolated(sprintTier.name)}
            </h3>

            <p className="mt-3 text-[2.2rem] sm:text-[2.4rem] font-light tracking-[-0.03em] text-[var(--color-ink)]">
              {sprintTier.price}
            </p>
            {sprintTier.priceNote ? (
              <p className="mt-1 text-[0.8125rem] font-semibold text-[var(--color-teal)]">
                {isolated(sprintTier.priceNote)}
              </p>
            ) : null}

            <p className="mt-4 text-[0.90625rem] leading-relaxed text-[var(--color-ink-secondary)]">
              {isolated(sprintTier.summary)}
            </p>

            <ul className="mt-6 grid grid-cols-1 gap-x-5 gap-y-3 border-t border-[var(--color-rule-light)] pt-5 text-[0.875rem] text-[var(--color-ink)] sm:grid-cols-2">
              {sprintTier.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <CheckTick
                    size={15}
                    className="mt-1 shrink-0 text-[var(--color-teal)]"
                  />
                  <span>{isolated(feat)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 pt-2">
            <Button
              variant="secondary"
              size="lg"
              withArrow
              onClick={() => onSelectPlan(sprintTier.id)}
              className="w-full"
            >
              {sprintTier.ctaLabel}
            </Button>
          </div>
        </article>
      </div>

      {/* Ongoing Institutional Stewardship Band: Care Plan — AED 999/month */}
      <article className="mt-6 rounded-[var(--radius-arch)] border border-[var(--color-rule-dark)] bg-[var(--color-teal-dark)] p-6 sm:p-8 text-[var(--color-paper)]">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="h-[1px] w-6 bg-[var(--color-gold)]" />
            </div>

            <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="text-[1.45rem] font-medium text-[var(--color-paper)]">
                {isolated(carePlan.name)}
              </h3>
              <span className="tabular-nums-strict text-[1.65rem] font-light text-[var(--color-mint)]">
                {carePlan.price}
                {carePlan.cadence ? (
                  <span className="text-[0.875rem] text-[var(--color-paper-on-dark-muted)]">
                    {" "}
                    {carePlan.cadence}
                  </span>
                ) : null}
              </span>
            </div>

            <p className="mt-2.5 text-[0.9rem] leading-relaxed text-[var(--color-paper-on-dark-muted)]">
              {isolated(carePlan.summary)}
            </p>
          </div>

          <ul className="lg:col-span-5 grid grid-cols-1 gap-2.5 text-[0.875rem] text-[var(--color-paper)] sm:grid-cols-2 lg:border-s lg:border-[var(--color-rule-dark)] lg:ps-6">
            {carePlan.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5">
                <CheckTick
                  size={14}
                  className="mt-1 shrink-0 text-[var(--color-mint)]"
                />
                <span>{isolated(feat)}</span>
              </li>
            ))}
          </ul>

          <div className="lg:col-span-2 flex flex-col items-start lg:items-end gap-2">
            <Button
              variant="onDarkPrimary"
              size="md"
              withArrow
              onClick={() => onSelectPlan(carePlan.id)}
              className="w-full lg:w-auto"
            >
              {carePlan.ctaLabel}
            </Button>
            <span className="text-[0.75rem] text-[var(--color-paper-on-dark-subtle)]">
              {isolated(carePlan.turnaround)}
            </span>
          </div>
        </div>
      </article>
    </FolioSection>
  );
}
