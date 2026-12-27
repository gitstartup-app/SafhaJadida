"use client";

import { useLocale } from "@/context/LocaleContext";
import { IsolateLatin } from "@/components/blog/IsolateLatin";
import { Button } from "@/components/ui/Button";
import { HeroExperience } from "@/experience/HeroExperience";

interface HeroSectionProps {
  onFocusAudit: () => void;
}

function isolated(text: string) {
  return <IsolateLatin text={text} enabled={/[\u0600-\u06FF]/.test(text)} />;
}

export function HeroSection({ onFocusAudit }: HeroSectionProps) {
  const { dict } = useLocale();

  return (
    <section
      id="top"
      data-folio={dict.hero.folio}
      data-surface="light"
      className="paper-grain relative bg-[var(--color-paper)] pt-6 pb-10 text-[var(--color-ink)] sm:pt-14 lg:pt-16 lg:pb-16"
    >
      <div className="folio-container">
        <div className="mb-5 flex items-center gap-3">
          <span className="tabular-nums-strict type-micro text-[var(--color-gold)]">
            {dict.hero.folio}
          </span>
          <span aria-hidden="true" className="h-[1px] w-8 bg-[var(--color-gold)]" />
          <span className="type-micro text-[var(--color-teal)]">{isolated(dict.hero.eyebrow)}</span>
        </div>

        <h1 className="type-display-xl max-w-[16em] overflow-visible text-[var(--color-ink)]">
          <span className="block">{isolated(dict.hero.headlineBefore.trim())}</span>
          <span className="editorial-emphasis mt-[0.08em] block overflow-visible text-[var(--color-teal)]">
            {isolated(dict.hero.headlineAccent)}
            {dict.hero.headlineAfter}
          </span>
        </h1>

        <p className="type-lead mt-6 max-w-[58ch] text-[var(--color-ink-secondary)]">
          {isolated(dict.hero.description)}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button variant="primary" size="lg" withArrow onClick={onFocusAudit}>
            {dict.hero.primaryCta}
          </Button>
          <Button href="/fees" variant="secondary" size="lg">
            {dict.hero.secondaryCta}
          </Button>
        </div>

        <dl className="mt-10 grid grid-cols-1 border-y border-[var(--color-rule-light)] sm:grid-cols-2 lg:grid-cols-4">
          {dict.hero.proofStrip.map((item) => (
            <div
              key={item.label}
              className="border-b border-[var(--color-rule-light)] px-0 py-4 last:border-b-0 sm:border-b-0 sm:border-e sm:px-5 sm:first:ps-0 lg:last:border-e-0"
            >
              <dt className="text-[0.78rem] text-[var(--color-ink-muted)]">{isolated(item.label)}</dt>
              <dd className="mt-1 text-[1.05rem] font-medium text-[var(--color-ink)]">
                {isolated(item.value)}
              </dd>
            </div>
          ))}
        </dl>

        <HeroExperience />

        <div className="mt-8 border border-[var(--color-rule-strong)] bg-[var(--color-paper-elevated)] p-5">
          <p className="type-micro text-[var(--color-gold)]">{dict.hero.specimenLabel}</p>
          <p className="mt-2 max-w-[68ch] text-[0.84rem] leading-relaxed text-[var(--color-ink-secondary)]">
            {isolated(dict.hero.specimenNote)}
          </p>
          <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {dict.hero.specimenMetrics.map((metric) => (
              <div key={metric.label} className="border-t border-[var(--color-rule-light)] pt-3">
                <dt className="text-[0.75rem] text-[var(--color-ink-muted)]">{isolated(metric.label)}</dt>
                <dd className="tabular-nums-strict mt-1 text-[0.95rem] font-medium">
                  <bdi>{metric.before}</bdi>
                  <span aria-hidden="true" className="mx-2 inline-block text-[var(--color-gold)] rtl:-scale-x-100">
                    →
                  </span>
                  <bdi>{metric.after}</bdi>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
