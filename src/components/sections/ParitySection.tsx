"use client";

import type { RefObject } from "react";
import { useLocale } from "@/context/LocaleContext";
import { IsolateLatin } from "@/components/blog/IsolateLatin";
import { FolioSection } from "@/components/ui/FolioSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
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

export function ParitySection({
  auditInputRef,
  auditPhase,
  onStartAudit,
}: ParitySectionProps) {
  const { dict } = useLocale();
  const copy = dict.parity;

  return (
    <FolioSection id="parity" folio={copy.folio} surface="recessed">
      <SectionHeader
        folio={copy.folio}
        eyebrow={copy.eyebrow}
        headlineBefore={copy.headlineBefore}
        headlineAccent={copy.headlineAccent}
        headlineAfter={copy.headlineAfter}
        description={copy.description}
      />

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
          <article lang="en" dir="ltr" className="bg-[var(--color-paper)] p-5">
            <p className="type-micro text-[var(--color-teal)]">{copy.englishLabel}</p>
            <p className="mt-4 text-[0.75rem] text-[var(--color-ink-muted)]">{copy.amountLabel}</p>
            <p className="mt-1 text-[1.35rem] font-medium">
              <bdi>{copy.publishedAmount}</bdi>
            </p>
            <p className="mt-2 text-[0.9rem] text-[var(--color-ink-secondary)]">
              {copy.publishedBasis} · {copy.publishedVat} · {copy.publishedYear}
            </p>
          </article>
          <article lang="ar" dir="rtl" className="bg-[var(--color-paper)] p-5">
            <p className="type-micro text-[var(--color-teal)]">{copy.arabicLabel}</p>
            <p className="mt-4 text-[0.75rem] text-[var(--color-ink-muted)]">مبلغ الرسم</p>
            <p className="mt-1 text-[1.35rem] font-medium">
              <bdi>2,940 درهمًا</bdi>
            </p>
            <p className="mt-2 text-[0.9rem] text-[var(--color-ink-secondary)]">
              للساعة المعتمدة الواحدة · غير شاملة ضريبة القيمة المضافة · 2026/27
            </p>
          </article>
        </div>

        <div id="audit" className="lg:col-span-6">
          <p className="text-[1.05rem] font-medium text-[var(--color-ink)]">
            {isolated(dict.proof.auditHeading)}
          </p>
          <p className="mt-2 max-w-[42ch] text-[0.95rem] leading-relaxed text-[var(--color-ink-secondary)]">
            {isolated(dict.proof.auditBody)}
          </p>
          <div className="mt-5">
            <HeroAuditSection
              inputRef={auditInputRef}
              auditPhase={auditPhase}
              onStartAudit={onStartAudit}
            />
          </div>
        </div>
      </div>
    </FolioSection>
  );
}
