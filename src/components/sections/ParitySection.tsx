"use client";

import type { RefObject } from "react";
import { useLocale } from "@/context/LocaleContext";
import { IsolateLatin } from "@/components/blog/IsolateLatin";
import { FolioSection } from "@/components/ui/FolioSection";
import { SplitHeading, splitHeadingName } from "@/components/ui/SplitHeading";
import { CheckTick } from "@/components/ui/Icons";
import {
  HeroAuditSection,
  type AuditPhase,
} from "@/components/sections/HeroAuditSection";

function isolated(text: string) {
  return <IsolateLatin text={text} enabled={/[\u0600-\u06FF]/.test(text)} />;
}

interface ParitySectionProps {
  auditInputRef: RefObject<HTMLInputElement | null>;
  auditPhase: AuditPhase;
  onStartAudit: (normalizedUrl: string, hostname: string) => void;
}

function ProofHalf({
  lang,
  dir,
  label,
  title,
  amount,
  chips,
  source,
}: {
  lang: "en" | "ar";
  dir: "ltr" | "rtl";
  label: string;
  title: string;
  amount: string;
  chips: [string, string, string];
  source: string;
}) {
  return (
    <article
      lang={lang}
      dir={dir}
      className={`flex h-full flex-col px-6 py-7 sm:px-8 sm:py-9 ${
        dir === "rtl" ? "text-right" : "text-left"
      }`}
    >
      <p className="type-micro text-[var(--color-teal)]">{label}</p>
      <p className="mt-5 text-[1.02rem] text-[var(--color-ink-secondary)]">{title}</p>
      <p className="mt-2 text-[2rem] font-medium leading-none tracking-tight text-[var(--color-ink)] sm:text-[2.35rem]">
        <bdi>{amount}</bdi>
      </p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {chips.map((chip) => (
          <li
            key={chip}
            className="rounded-full border border-[var(--color-rule-light)] bg-[var(--color-paper)] px-3 py-1 text-[0.78rem] text-[var(--color-ink-secondary)]"
          >
            <bdi>{chip}</bdi>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-[0.8rem] text-[var(--color-ink-muted)]">{source}</p>
    </article>
  );
}

export function ParitySection({
  auditInputRef,
  auditPhase,
  onStartAudit,
}: ParitySectionProps) {
  const { dict, dir } = useLocale();
  const copy = dict.parity;
  const isRtl = dir === "rtl";

  const englishHalf = (
    <ProofHalf
      lang="en"
      dir="ltr"
      label={copy.englishSideLabel}
      title={copy.englishFeeTitle}
      amount={copy.englishAmount}
      chips={copy.englishChips}
      source={copy.englishSource}
    />
  );
  const arabicHalf = (
    <ProofHalf
      lang="ar"
      dir="rtl"
      label={copy.arabicSideLabel}
      title={copy.arabicFeeTitle}
      amount={copy.arabicAmount}
      chips={copy.arabicChips}
      source={copy.arabicSource}
    />
  );

  return (
    <FolioSection id="parity" folio={copy.folio} surface="recessed">
      <header>
        <div className="mb-4 flex items-center gap-3">
          <span className="type-micro tabular-nums-strict text-[var(--color-teal)]">{copy.folio}</span>
          {" "}
          <span aria-hidden="true" className="h-[1px] w-7 bg-[var(--color-gold)]" />
          {" "}
          <span className="type-micro text-[var(--color-teal)]">{isolated(copy.eyebrow)}</span>
        </div>
        <h2
          className="type-display-lg max-w-[18em] text-pretty"
          aria-label={splitHeadingName(copy.headlineBefore, copy.headlineAccent, copy.headlineAfter)}
        >
          <span aria-hidden="true">
            <SplitHeading
              before={copy.headlineBefore}
              accent={copy.headlineAccent}
              after={copy.headlineAfter}
              accentClassName="editorial-emphasis text-[var(--color-teal)]"
            />
          </span>
        </h2>
        <p className="type-lead mt-5 max-w-[62ch] text-[var(--color-ink-secondary)]">
          {isolated(copy.description)}
        </p>
        <ul className="mt-6 flex max-w-[62ch] flex-col gap-2 text-[0.9rem] text-[var(--color-ink-secondary)]">
          {copy.proofPoints.map((point) => (
            <li key={point} className="flex items-start gap-2">
              <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 bg-[var(--color-gold)]" />
              <span>{isolated(point)}</span>
            </li>
          ))}
        </ul>
      </header>

      <div className="mt-12 overflow-hidden rounded-[var(--radius-arch)] border border-[var(--color-rule-strong)] bg-[var(--color-paper-elevated)] shadow-[var(--shadow-sheet)]">
        <div
          dir={dir}
          className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]"
        >
          {isRtl ? arabicHalf : englishHalf}

          <div className="relative flex items-center justify-center px-4 py-3 md:px-0 md:py-0">
            <span
              aria-hidden="true"
              className="absolute inset-x-8 top-1/2 h-px bg-[var(--color-rule-light)] md:inset-x-auto md:inset-y-8 md:left-1/2 md:h-auto md:w-px md:-translate-x-1/2"
            />
            <span className="relative z-10 inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--color-rule-strong)] bg-[var(--color-paper)] px-3 py-1.5 text-[0.72rem] font-semibold text-[var(--color-teal)]">
              <CheckTick size={14} />
              <span>{copy.badge}</span>
            </span>
          </div>

          {isRtl ? englishHalf : arabicHalf}
        </div>

        <p className="border-t border-[var(--color-rule-light)] bg-[var(--color-paper-recessed)] px-6 py-4 text-center text-[0.82rem] text-[var(--color-ink-secondary)] sm:px-8">
          {copy.footer}
        </p>
      </div>

      <div
        id="audit"
        data-folio={dict.proof.folio}
        className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10"
      >
        <div className="lg:col-span-5">
          <div className="mb-4 flex items-center gap-3">
            <span className="type-micro tabular-nums-strict text-[var(--color-teal)]">{dict.proof.folio}</span>
            {" "}
            <span aria-hidden="true" className="h-[1px] w-7 bg-[var(--color-gold)]" />
            {" "}
            <span className="type-micro text-[var(--color-teal)]">{isolated(dict.proof.auditEyebrow)}</span>
          </div>
          <h2 className="type-display-lg max-w-[16em] text-pretty text-[var(--color-ink)]">
            {isolated(dict.proof.auditHeading)}
          </h2>
          <p className="type-lead mt-4 max-w-[42ch] text-[var(--color-ink-secondary)]">
            {isolated(dict.proof.auditBody)}
          </p>
        </div>
        <div className="lg:col-span-7">
          <HeroAuditSection
            inputRef={auditInputRef}
            auditPhase={auditPhase}
            onStartAudit={onStartAudit}
          />
        </div>
      </div>
    </FolioSection>
  );
}
