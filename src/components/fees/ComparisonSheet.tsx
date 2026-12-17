"use client";

import { useEffect, useRef } from "react";
import type { Institution } from "@/data/institutions";
import type { Locale } from "@/i18n";
import type { FeesDictionary } from "@/i18n/types";
import {
  FeeAmount,
  NoteText,
  SourceLink,
  StaleMark,
  feeNoteFor,
  institutionName,
  levelText,
  otherInstitutionName,
  programmeLabel,
  verifiedLabel,
  yearText,
} from "@/components/fees/feeDisplay";
import {
  buildComparison,
  filtersActive,
  programmeMatches,
  publishedAmount,
  type FeeFilters,
  type FeeSort,
} from "@/lib/fees/model";

interface ComparisonSheetProps {
  open: boolean;
  onClose: () => void;
  selected: Institution[];
  filters: FeeFilters;
  sort: FeeSort;
  locale: Locale;
  copy: FeesDictionary;
}

export function ComparisonSheet({
  open,
  onClose,
  selected,
  filters,
  sort,
  locale,
  copy,
}: ComparisonSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
    };
  }, []);

  if (!open) return null;

  const groups = buildComparison(selected, filters, sort);
  const unmatched = selected.filter(
    (institution) => !institution.programmes.some((programme) => programmeMatches(institution, programme, filters)),
  );

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="fee-comparison-title"
      className="fees-dialog"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <div className="flex h-full flex-col bg-[var(--color-paper)] text-[var(--color-ink)]">
        <div className="border-b border-[var(--color-rule-strong)] bg-[var(--color-paper-elevated)]">
          <div className="folio-container flex items-start justify-between gap-4 py-4 sm:py-5">
            <div className="max-w-[48rem]">
              <h2 id="fee-comparison-title" className="type-heading-md">
                {copy.compare.title}
              </h2>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-[var(--color-ink-secondary)]">
                {copy.compare.intro}
              </p>
              {filtersActive(filters) ? (
                <p className="mt-2 text-[0.84rem] text-[var(--color-teal)]">{copy.compare.filteredNote}</p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-11 shrink-0 items-center border border-[var(--color-rule-strong)] px-3 py-2 text-[0.84rem] font-semibold hover:border-[var(--color-teal)] hover:text-[var(--color-teal)]"
            >
              {copy.compare.close}
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="folio-container py-6 sm:py-8">
            {unmatched.length > 0 ? (
              <ul className="mb-6 flex flex-col gap-2 text-[0.9rem]">
                {unmatched.map((institution) => (
                  <li key={institution.slug}>
                    {copy.compare.noMatches.replaceAll("{name}", institutionName(institution, locale))}
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="flex flex-col gap-10">
              {groups.map((group) => (
                <section key={group.basis} aria-labelledby={`compare-${group.basis}`}>
                  <h3 id={`compare-${group.basis}`} className="type-heading-md text-[1.35rem]">
                    {copy.basis[group.basis]}
                  </h3>
                  <p className="mt-2 max-w-[62ch] text-[0.9rem] text-[var(--color-ink-secondary)]">
                    {copy.basisGroupNote[group.basis]}
                  </p>
                  <p className="mt-3 text-[0.8rem] text-[var(--color-ink-muted)] md:hidden">
                    {copy.compare.scrollHint}
                  </p>
                  <div
                    tabIndex={0}
                    role="region"
                    aria-label={copy.basis[group.basis]}
                    className="fees-scroll mt-4"
                  >
                    <div className="flex min-w-max items-stretch">
                      {group.columns.map((column, index) => {
                        const scaleMax = (() => {
                          const amounts = group.columns.flatMap((item) =>
                            item.programmes
                              .map((programme) => publishedAmount(programme))
                              .filter((amount): amount is number => amount != null),
                          );
                          return amounts.length > 0 ? Math.max(...amounts) : null;
                        })();
                        const name = institutionName(column.institution, locale);
                        const other = otherInstitutionName(column.institution, locale);
                        return (
                          <article
                            key={column.institution.slug}
                            aria-label={name}
                            className={`w-[19.5rem] shrink-0 border-e border-[var(--color-rule-light)] p-4 ${
                              index === 0 ? "fees-sticky-start" : "bg-[var(--color-paper)]"
                            }`}
                          >
                            <h4 className="text-[1.05rem] font-medium leading-snug">{name}</h4>
                            <p
                              lang={locale === "ar" ? "en" : "ar"}
                              dir={locale === "ar" ? "ltr" : "rtl"}
                              className="mt-1 text-[0.84rem] text-[var(--color-ink-secondary)]"
                              style={{
                                fontFamily: locale === "ar" ? "var(--font-en-sans)" : "var(--font-ar-sans)",
                              }}
                            >
                              {other}
                            </p>
                            {column.programmes.length === 0 ? (
                              <p className="mt-6 text-[0.9rem] text-[var(--color-ink-secondary)]">
                                {copy.compare.emptyColumn}
                              </p>
                            ) : (
                              <div className="mt-5 flex flex-col gap-6">
                                {column.programmes.map((programme) => {
                                  const labels = programmeLabel(programme, locale);
                                  return (
                                    <div
                                      key={`${programme.programme}-${programme.feeAmountAed ?? "x"}`}
                                      className="border-t border-[var(--color-rule-light)] pt-4"
                                    >
                                      <h5
                                        className="text-[0.98rem] font-medium leading-snug"
                                        {...(labels.secondary ? {} : { dir: "ltr" as const, lang: "en" })}
                                      >
                                        {labels.primary}
                                      </h5>
                                      {labels.secondary ? (
                                        <p
                                          lang="en"
                                          dir="ltr"
                                          className="mt-1 text-[0.8rem] text-[var(--color-ink-secondary)]"
                                          style={{ fontFamily: "var(--font-en-sans)" }}
                                        >
                                          {labels.secondary}
                                        </p>
                                      ) : null}
                                      <p className="mt-1 text-[0.78rem] font-semibold text-[var(--color-teal)]">
                                        {levelText(programme, copy)}
                                      </p>
                                      <dl className="mt-3 flex flex-col gap-3 text-[0.88rem]">
                                        <div>
                                          <dt className="type-micro text-[var(--color-teal)]">
                                            {copy.compare.fieldTuition}
                                          </dt>
                                          <dd className="mt-1">
                                            <FeeAmount programme={programme} copy={copy} scaleMax={scaleMax} />
                                          </dd>
                                        </div>
                                        <div>
                                          <dt className="type-micro text-[var(--color-teal)]">
                                            {copy.compare.fieldBasis}
                                          </dt>
                                          <dd className="mt-1">{copy.basis[programme.feeBasis]}</dd>
                                        </div>
                                        <div>
                                          <dt className="type-micro text-[var(--color-teal)]">
                                            {copy.compare.fieldVat}
                                          </dt>
                                          <dd className="mt-1">{copy.vat[programme.vat]}</dd>
                                        </div>
                                        <div>
                                          <dt className="type-micro text-[var(--color-teal)]">
                                            {copy.compare.fieldYear}
                                          </dt>
                                          <dd className="mt-1">
                                            <bdi dir="ltr" className="tabular-nums-strict">
                                              {yearText(programme.academicYear, copy)}
                                            </bdi>
                                            <StaleMark programme={programme} copy={copy} />
                                          </dd>
                                        </div>
                                        <div>
                                          <dt className="type-micro text-[var(--color-teal)]">
                                            {copy.compare.fieldCredits}
                                          </dt>
                                          <dd className="mt-1">
                                            {programme.totalCredits != null ? (
                                              <bdi dir="ltr" className="tabular-nums-strict">
                                                {programme.totalCredits}
                                              </bdi>
                                            ) : (
                                              copy.figure.creditsMissing
                                            )}
                                          </dd>
                                        </div>
                                        <div>
                                          <dt className="type-micro text-[var(--color-teal)]">
                                            {copy.compare.fieldNotes}
                                          </dt>
                                          <dd className="mt-1 leading-relaxed">
                                            {feeNoteFor(programme, locale) ? (
                                              <NoteText note={feeNoteFor(programme, locale) ?? ""} />
                                            ) : (
                                              copy.figure.notStated
                                            )}
                                          </dd>
                                        </div>
                                        <div>
                                          <dt className="type-micro text-[var(--color-teal)]">
                                            {copy.compare.fieldSource}
                                          </dt>
                                          <dd className="mt-1">
                                            <SourceLink url={programme.sourceUrl} copy={copy} />
                                          </dd>
                                        </div>
                                        <div>
                                          <dt className="type-micro text-[var(--color-teal)]">
                                            {copy.compare.fieldVerified}
                                          </dt>
                                          <dd className="mt-1">{verifiedLabel(programme, locale, copy)}</dd>
                                        </div>
                                      </dl>
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </article>
                        );
                      })}
                    </div>
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
