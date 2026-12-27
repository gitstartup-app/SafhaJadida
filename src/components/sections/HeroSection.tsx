"use client";

import { useLocale } from "@/context/LocaleContext";
import { IsolateLatin } from "@/components/blog/IsolateLatin";
import { Button } from "@/components/ui/Button";
import { TransformationPreviewSection } from "@/components/sections/TransformationPreviewSection";
import { goToHomeSection } from "@/components/sections/homeSection";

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
      data-folio="01"
      data-surface="light"
      className="paper-grain relative bg-[var(--color-paper)] pt-10 pb-10 text-[var(--color-ink)] sm:pt-12 lg:pt-14 lg:pb-16"
    >
      <div className="folio-container">
        <p className="type-micro flex items-center gap-3 text-[var(--color-teal)]">
          <span className="tabular-nums-strict">{dict.hero.folio}</span>
          {" "}
          <span aria-hidden="true" className="h-[1px] w-7 bg-[var(--color-gold)]" />
          {" "}
          <span>{isolated(dict.hero.eyebrow)}</span>
        </p>

        <h1
          className="type-display-xl mt-4 max-w-[16em] overflow-visible text-[var(--color-ink)]"
          aria-label={`${dict.hero.headlineBefore.trim()} ${dict.hero.headlineAccent.trim()}${dict.hero.headlineAfter}`}
        >
          <span className="block" aria-hidden="true">
            {isolated(`${dict.hero.headlineBefore.trim()} `)}
          </span>
          <span
            className="editorial-emphasis mt-[0.08em] block overflow-visible text-[var(--color-teal)]"
            aria-hidden="true"
          >
            {isolated(dict.hero.headlineAccent)}
            {dict.hero.headlineAfter ? (
              <span className="heading-stop">{dict.hero.headlineAfter}</span>
            ) : null}
          </span>
        </h1>

        <p className="type-lead mt-6 max-w-[58ch] text-[var(--color-ink-secondary)]">
          {isolated(dict.hero.description)}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button variant="primary" size="lg" withArrow onClick={onFocusAudit}>
            {dict.hero.primaryCta}
          </Button>
          <Button
            href="#platform"
            variant="secondary"
            size="lg"
            onClick={(event) => goToHomeSection(event, "platform", true)}
          >
            {dict.hero.secondaryCta}
          </Button>
        </div>

        <TransformationPreviewSection embedded />

        <p className="mt-4 text-[0.78rem] text-[var(--color-ink-muted)]">
          {isolated(dict.hero.specimenNote)}
        </p>
        <noscript>
          <p className="mt-3 text-[0.9rem] text-[var(--color-ink-secondary)]">
            {dict.transformation.beforeLabel}. {dict.transformation.afterLabel}.
          </p>
        </noscript>
      </div>
    </section>
  );
}
