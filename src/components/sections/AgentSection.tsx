"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/context/LocaleContext";
import { IsolateLatin } from "@/components/blog/IsolateLatin";
import { FolioSection } from "@/components/ui/FolioSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { HOMEPAGE_COPY } from "@/content/homepage";
import type { Locale } from "@/i18n/types";

function isolated(text: string) {
  return <IsolateLatin text={text} enabled={/[\u0600-\u06FF]/.test(text)} />;
}

export function AgentSection() {
  const { dict, locale } = useLocale();
  const [specimenLocale, setSpecimenLocale] = useState<Locale | null>(null);
  const active = specimenLocale ?? locale;

  useEffect(() => {
    setSpecimenLocale(null);
  }, [locale]);
  const copy = HOMEPAGE_COPY[active].agent;
  const specimenParity = HOMEPAGE_COPY[active].parity;
  const page = dict.agent;

  return (
    <FolioSection id="agent" folio={page.folio} surface="paper">
      <SectionHeader
        folio={page.folio}
        eyebrow={page.eyebrow}
        headlineBefore={page.headlineBefore}
        headlineAccent={page.headlineAccent}
        headlineAfter={page.headlineAfter}
        description={page.description}
      />

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="type-micro text-[var(--color-gold)]">{page.specimenLabel}</p>
          <p className="mt-2 text-[0.88rem] leading-relaxed text-[var(--color-ink-secondary)]">
            {isolated(page.specimenNote)}
          </p>
          <div className="mt-5 flex items-center gap-2">
            <span className="text-[0.75rem] text-[var(--color-ink-muted)]">{page.languageToggle}</span>
            <div dir="ltr" className="inline-flex min-h-11 items-stretch rounded-[var(--radius-arch)] border border-[var(--color-rule-strong)] p-0.5">
              <button
                type="button"
                aria-pressed={active === "en"}
                onClick={() => setSpecimenLocale("en")}
                className={`min-h-11 min-w-11 px-2.5 text-[0.75rem] font-semibold ${active === "en" ? "bg-[var(--color-teal)] text-[var(--color-paper)]" : ""}`}
              >
                EN
              </button>
              <button
                type="button"
                lang="ar"
                aria-pressed={active === "ar"}
                onClick={() => setSpecimenLocale("ar")}
                className={`min-h-11 min-w-11 px-2.5 text-[0.8rem] font-semibold ${active === "ar" ? "bg-[var(--color-teal)] text-[var(--color-paper)]" : ""}`}
              >
                عربي
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div
            lang={active}
            dir={active === "ar" ? "rtl" : "ltr"}
            className="mx-auto max-w-[26rem] rounded-[1.4rem] border border-[var(--color-rule-strong)] bg-[var(--color-paper-elevated)] p-4 shadow-[var(--shadow-sheet)]"
            aria-label={copy.phoneLabel}
          >
            <p className="text-center text-[0.72rem] font-semibold tracking-[0.08em] text-[var(--color-ink-muted)]">
              {copy.phoneLabel}
            </p>
            <div className="mt-4 flex flex-col gap-3 text-[0.88rem] leading-relaxed">
              <div className="ms-8 rounded-[var(--radius-arch)] bg-[var(--color-paper-recessed)] p-3">
                <p className="text-[0.7rem] font-semibold text-[var(--color-gold)]">{copy.parentLabel}</p>
                <p className="mt-1">{isolated(copy.published.question)}</p>
              </div>
              <div className="me-6 rounded-[var(--radius-arch)] border border-[var(--color-rule-light)] bg-[var(--color-paper)] p-3">
                <p className="text-[0.7rem] font-semibold text-[var(--color-teal)]">{copy.agentLabel}</p>
                <p className="mt-1">{isolated(copy.published.answerLead)}</p>
                <dl className="mt-3 grid grid-cols-2 gap-2 text-[0.78rem]">
                  <div>
                    <dt className="text-[var(--color-ink-muted)]">{specimenParity.amountLabel}</dt>
                    <dd className="font-medium">
                      <bdi>{copy.published.amount}</bdi>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[var(--color-ink-muted)]">{specimenParity.basisLabel}</dt>
                    <dd className="font-medium">{copy.published.basis}</dd>
                  </div>
                  <div>
                    <dt className="text-[var(--color-ink-muted)]">{specimenParity.vatLabel}</dt>
                    <dd className="font-medium">{copy.published.vat}</dd>
                  </div>
                  <div>
                    <dt className="text-[var(--color-ink-muted)]">{specimenParity.yearLabel}</dt>
                    <dd className="font-medium">
                      <bdi>{copy.published.year}</bdi>
                    </dd>
                  </div>
                </dl>
                <p className="mt-2 text-[0.78rem]">{isolated(copy.published.source)}</p>
                <p className="text-[0.78rem]">{isolated(copy.published.verified)}</p>
                <p className="mt-2 text-[0.78rem]">{isolated(copy.published.deadline)}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[copy.actions.tour, copy.actions.apply, copy.actions.admissions].map((label) => (
                    <span
                      key={label}
                      className="border border-[var(--color-rule-strong)] px-2 py-1 text-[0.72rem] font-semibold text-[var(--color-teal)]"
                    >
                      {label}
                    </span>
                  ))}
                </div>
              </div>
              <div className="ms-8 rounded-[var(--radius-arch)] bg-[var(--color-paper-recessed)] p-3">
                <p className="text-[0.7rem] font-semibold text-[var(--color-gold)]">{copy.parentLabel}</p>
                <p className="mt-1">{isolated(copy.unpublished.question)}</p>
              </div>
              <div className="me-6 rounded-[var(--radius-arch)] border border-[var(--color-rule-light)] bg-[var(--color-paper)] p-3">
                <p className="text-[0.7rem] font-semibold text-[var(--color-teal)]">{copy.agentLabel}</p>
                <p className="mt-1">{isolated(copy.unpublished.refusal)}</p>
                <p className="mt-3 text-[0.72rem] font-semibold text-[var(--color-teal)]">
                  {copy.actions.handoff}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 overflow-x-auto">
        <h3 className="text-[1.15rem] font-medium">{page.comparisonHeading}</h3>
        <table className="mt-4 w-full min-w-[36rem] border-collapse text-start text-[0.86rem]">
          <thead>
            <tr className="border-b border-[var(--color-rule-strong)]">
              <th className="py-3 pe-4 font-semibold">{page.comparisonColumns.topic}</th>
              <th className="py-3 pe-4 font-semibold">{page.comparisonColumns.chatbot}</th>
              <th className="py-3 font-semibold">{page.comparisonColumns.agent}</th>
            </tr>
          </thead>
          <tbody>
            {page.comparison.map((row) => (
              <tr key={row.label} className="border-b border-[var(--color-rule-light)] align-top">
                <th className="py-3 pe-4 font-medium">{isolated(row.label)}</th>
                <td className="py-3 pe-4 text-[var(--color-ink-secondary)]">{isolated(row.chatbot)}</td>
                <td className="py-3">{isolated(row.agent)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-8 border-s-2 border-[var(--color-gold)] ps-4 text-[1.02rem] font-medium">
        {isolated(page.guardrail)}
      </p>
    </FolioSection>
  );
}
