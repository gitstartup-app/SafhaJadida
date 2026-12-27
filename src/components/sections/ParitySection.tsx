"use client";

import { useLocale } from "@/context/LocaleContext";
import { IsolateLatin } from "@/components/blog/IsolateLatin";
import { FolioSection } from "@/components/ui/FolioSection";
import { SectionHeader } from "@/components/ui/SectionHeader";

function isolated(text: string) {
  return <IsolateLatin text={text} enabled={/[\u0600-\u06FF]/.test(text)} />;
}

export function ParitySection() {
  const { dict } = useLocale();
  const copy = dict.parity;
  const rows = [
    [copy.amountLabel, copy.publishedAmount],
    [copy.basisLabel, copy.publishedBasis],
    [copy.vatLabel, copy.publishedVat],
    [copy.yearLabel, copy.publishedYear],
  ] as const;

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

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <p className="border border-[var(--color-rule-strong)] bg-[var(--color-paper)] p-4 text-[0.95rem]">
          {isolated(copy.staffNote)}
        </p>
        <p className="border border-[var(--color-rule-strong)] bg-[var(--color-paper)] p-4 text-[0.95rem]">
          {isolated(copy.familyNote)}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
        <article className="border border-[var(--color-rule-strong)] bg-[var(--color-teal-dark)] p-5 text-[var(--color-paper)]">
          <p className="type-micro text-[var(--color-gold)]">{copy.factLabel}</p>
          <dl className="mt-4 flex flex-col gap-3">
            {rows.map(([label, value]) => (
              <div key={label}>
                <dt className="text-[0.75rem] text-[var(--color-paper-on-dark-muted)]">{label}</dt>
                <dd className="mt-1 font-medium">
                  <bdi>{value}</bdi>
                </dd>
              </div>
            ))}
          </dl>
        </article>
        <article lang="en" dir="ltr" className="border border-[var(--color-rule-strong)] bg-[var(--color-paper)] p-5">
          <p className="type-micro text-[var(--color-teal)]">{copy.englishLabel}</p>
          <dl className="mt-4 flex flex-col gap-3">
            <div>
              <dt className="text-[0.75rem] text-[var(--color-ink-muted)]">Fee amount</dt>
              <dd className="mt-1 font-medium">AED 2,940</dd>
            </div>
            <div>
              <dt className="text-[0.75rem] text-[var(--color-ink-muted)]">Fee basis</dt>
              <dd className="mt-1 font-medium">Per credit hour</dd>
            </div>
            <div>
              <dt className="text-[0.75rem] text-[var(--color-ink-muted)]">VAT status</dt>
              <dd className="mt-1 font-medium">VAT excluded</dd>
            </div>
            <div>
              <dt className="text-[0.75rem] text-[var(--color-ink-muted)]">Academic year</dt>
              <dd className="mt-1 font-medium">2026/27</dd>
            </div>
          </dl>
        </article>
        <article lang="ar" dir="rtl" className="border border-[var(--color-rule-strong)] bg-[var(--color-paper)] p-5">
          <p className="type-micro text-[var(--color-teal)]">{copy.arabicLabel}</p>
          <dl className="mt-4 flex flex-col gap-3">
            <div>
              <dt className="text-[0.75rem] text-[var(--color-ink-muted)]">مبلغ الرسم</dt>
              <dd className="mt-1 font-medium">2,940 درهمًا</dd>
            </div>
            <div>
              <dt className="text-[0.75rem] text-[var(--color-ink-muted)]">أساس احتساب الرسوم</dt>
              <dd className="mt-1 font-medium">للساعة المعتمدة الواحدة</dd>
            </div>
            <div>
              <dt className="text-[0.75rem] text-[var(--color-ink-muted)]">حالة الضريبة</dt>
              <dd className="mt-1 font-medium">غير شاملة ضريبة القيمة المضافة</dd>
            </div>
            <div>
              <dt className="text-[0.75rem] text-[var(--color-ink-muted)]">العام الأكاديمي</dt>
              <dd className="mt-1 font-medium">2026/27</dd>
            </div>
          </dl>
        </article>
      </div>

      <div className="mt-6 border border-[var(--color-gold)] bg-[var(--color-paper-elevated)] p-5">
        <p className="type-micro text-[var(--color-gold)]">{copy.blockedTitle}</p>
        <p className="mt-2 max-w-[68ch] text-[0.92rem] leading-relaxed">{isolated(copy.blockedBody)}</p>
        <p className="mt-3 text-[0.88rem] font-medium text-[var(--color-teal)]">{copy.blockedArabic}</p>
      </div>
    </FolioSection>
  );
}
