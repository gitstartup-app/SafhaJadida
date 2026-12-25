"use client";

import { useEffect, useRef, useState } from "react";
import type { Institution, ProgrammeFee } from "@/data/institutions";
import type { Locale } from "@/i18n";
import type { FeesDictionary } from "@/i18n/types";
import { IsolateLatin } from "@/components/blog/IsolateLatin";
import {
  FeeAmount,
  NoteText,
  SecondaryInstitutionName,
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
  onRemove: (slug: string) => void;
  selected: Institution[];
  filters: FeeFilters;
  sort: FeeSort;
  locale: Locale;
  copy: FeesDictionary;
}

const FIELD_ROWS = [
  "programme",
  "level",
  "tuition",
  "basis",
  "vat",
  "year",
  "credits",
  "notes",
  "source",
  "verified",
] as const;

type FieldRow = (typeof FIELD_ROWS)[number];

export function ComparisonSheet({
  open,
  onClose,
  onRemove,
  selected,
  filters,
  sort,
  locale,
  copy,
}: ComparisonSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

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

  useEffect(() => {
    setActiveIndex((current) => Math.min(current, Math.max(selected.length - 1, 0)));
  }, [selected.length]);

  if (!open || selected.length < 2) return null;

  const groups = buildComparison(selected, filters, sort);
  const unmatched = selected.filter(
    (institution) => !institution.programmes.some((programme) => programmeMatches(institution, programme, filters)),
  );
  const active = selected[Math.min(activeIndex, selected.length - 1)] ?? selected[0];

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
      <div className="flex h-full min-h-0 flex-col bg-[var(--color-paper)] text-[var(--color-ink)]">
        <div className="shrink-0 border-b border-[var(--color-rule-strong)] bg-[var(--color-paper-elevated)]">
          <div className="folio-container flex items-start justify-between gap-4 py-4 sm:py-5">
            <div className="min-w-0 max-w-[48rem]">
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

        <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden">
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

            <div className="md:hidden">
              <div className="sticky top-0 z-20 -mx-[var(--container-gutter)] border-b border-[var(--color-rule-light)] bg-[var(--color-paper-elevated)] px-[var(--container-gutter)] py-3">
                <p className="text-[0.84rem] leading-relaxed text-[var(--color-ink-secondary)]">{copy.compare.switchHint}</p>
                <div role="tablist" aria-label={copy.compare.title} className="mt-2 flex gap-2 overflow-x-auto pb-1">
                  {selected.map((institution, index) => {
                    const name = institutionName(institution, locale);
                    const current = institution.slug === active?.slug;
                    return (
                      <button
                        key={institution.slug}
                        type="button"
                        role="tab"
                        id={`compare-tab-${institution.slug}`}
                        aria-selected={current}
                        aria-controls="compare-mobile-panel"
                        onClick={() => setActiveIndex(index)}
                        className={`inline-flex min-h-11 max-w-[14rem] shrink-0 items-center border px-3 text-start text-[0.84rem] font-semibold leading-snug ${
                          current
                            ? "border-[var(--color-teal)] bg-[var(--color-teal-tint)] text-[var(--color-teal)]"
                            : "border-[var(--color-rule-strong)] text-[var(--color-ink)]"
                        }`}
                      >
                        <span className="truncate">{name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {active ? (
                <div
                  id="compare-mobile-panel"
                  role="tabpanel"
                  aria-labelledby={`compare-tab-${active.slug}`}
                  className="pt-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="text-[1.15rem] font-medium leading-snug">{institutionName(active, locale)}</h3>
                      <SecondaryInstitutionName name={otherInstitutionName(active, locale)} locale={locale} />
                    </div>
                    <RemoveButton
                      label={copy.compare.remove.replaceAll("{name}", institutionName(active, locale))}
                      onClick={() => onRemove(active.slug)}
                    />
                  </div>
                  <MobileGroups groups={groups} institution={active} locale={locale} copy={copy} />
                </div>
              ) : null}
            </div>

            <div className="hidden flex-col gap-10 md:flex">
              {groups.map((group) => {
                const scaleMax = scaleFor(group.columns);
                const slots = Math.max(...group.columns.map((column) => column.programmes.length), 0);
                return (
                  <section key={group.basis} aria-labelledby={`compare-${group.basis}`}>
                    <h3 id={`compare-${group.basis}`} className="type-heading-md text-[1.35rem]">
                      {copy.basis[group.basis]}
                    </h3>
                    <p className="mt-2 max-w-[62ch] text-[0.9rem] text-[var(--color-ink-secondary)]">
                      {copy.basisGroupNote[group.basis]}
                    </p>
                    <div className="mt-4">
                      <table className="compare-table w-full">
                        <thead>
                          <tr>
                            {group.columns.map((column) => {
                              const name = institutionName(column.institution, locale);
                              return (
                                <th key={column.institution.slug} scope="col" className="compare-head">
                                  <div className="flex items-start justify-between gap-2">
                                    <div className="min-w-0 text-start">
                                      <span className="block text-[1.02rem] font-medium leading-snug text-[var(--color-ink)]">
                                        {name}
                                      </span>
                                      <SecondaryInstitutionName
                                        name={otherInstitutionName(column.institution, locale)}
                                        locale={locale}
                                      />
                                    </div>
                                    <RemoveButton
                                      label={copy.compare.remove.replaceAll("{name}", name)}
                                      onClick={() => onRemove(column.institution.slug)}
                                    />
                                  </div>
                                </th>
                              );
                            })}
                          </tr>
                        </thead>
                        <tbody>
                          {Array.from({ length: slots }, (_, slot) =>
                            FIELD_ROWS.map((field) => (
                              <tr key={`${group.basis}-${slot}-${field}`}>
                                {group.columns.map((column) => {
                                  const programme = column.programmes[slot] ?? null;
                                  return (
                                    <td
                                      key={column.institution.slug}
                                      className={field === "programme" ? "compare-slot-start" : undefined}
                                    >
                                      <FieldCell
                                        field={field}
                                        programme={programme}
                                        scaleMax={scaleMax}
                                        locale={locale}
                                        copy={copy}
                                        showEmpty={field === "programme"}
                                      />
                                    </td>
                                  );
                                })}
                              </tr>
                            )),
                          )}
                        </tbody>
                      </table>
                    </div>
                  </section>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}

function RemoveButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[var(--color-rule-strong)] text-[1.1rem] leading-none hover:border-[var(--color-teal)] hover:text-[var(--color-teal)]"
    >
      <span aria-hidden="true">×</span>
    </button>
  );
}

function MobileGroups({
  groups,
  institution,
  locale,
  copy,
}: {
  groups: ReturnType<typeof buildComparison>;
  institution: Institution;
  locale: Locale;
  copy: FeesDictionary;
}) {
  return (
    <div className="mt-6 flex flex-col gap-8">
      {groups.map((group) => {
        const column = group.columns.find((item) => item.institution.slug === institution.slug);
        const programmes = column?.programmes ?? [];
        const scaleMax = scaleFor(group.columns);
        return (
          <section key={group.basis} aria-labelledby={`compare-mobile-${group.basis}`}>
            <h4 id={`compare-mobile-${group.basis}`} className="text-[1.05rem] font-medium">
              {copy.basis[group.basis]}
            </h4>
            {programmes.length === 0 ? (
              <p className="mt-3 text-[0.9rem] text-[var(--color-ink-secondary)]">{copy.compare.emptyColumn}</p>
            ) : (
              <div className="mt-3 flex flex-col gap-4">
                {programmes.map((programme, index) => (
                  <article
                    key={`${programme.programme}-${programme.feeAmountAed ?? "x"}-${index}`}
                    className="border border-[var(--color-rule-light)] bg-[var(--color-paper-elevated)] p-3"
                  >
                    {FIELD_ROWS.map((field) => (
                      <div
                        key={field}
                        className={field === "programme" ? undefined : "mt-3 border-t border-[var(--color-rule-light)] pt-3"}
                      >
                        <FieldCell
                          field={field}
                          programme={programme}
                          scaleMax={scaleMax}
                          locale={locale}
                          copy={copy}
                          showEmpty={false}
                        />
                      </div>
                    ))}
                  </article>
                ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}

function FieldCell({
  field,
  programme,
  scaleMax,
  locale,
  copy,
  showEmpty,
}: {
  field: FieldRow;
  programme: ProgrammeFee | null;
  scaleMax: number | null;
  locale: Locale;
  copy: FeesDictionary;
  showEmpty: boolean;
}) {
  if (!programme) {
    return showEmpty ? (
      <p className="text-[0.88rem] text-[var(--color-ink-muted)]">{copy.compare.emptyColumn}</p>
    ) : null;
  }

  const labels = programmeLabel(programme, locale);
  const label = fieldLabel(field, copy);

  return (
    <div className="min-w-0">
      <p className="type-micro text-[var(--color-teal)]">{label}</p>
      <div className="mt-1 min-w-0 break-words text-[0.9rem] leading-snug">
        {field === "programme" ? (
          <>
            <p className="text-[0.98rem] font-medium leading-snug text-[var(--color-ink)]">
              <IsolateLatin text={labels.primary} enabled={locale === "ar"} />
            </p>
            {labels.secondary ? (
              <p className="mt-1 text-start text-[0.8rem] text-[var(--color-ink-muted)]">
                <bdi lang="en" dir="ltr" style={{ fontFamily: "var(--font-en-sans)" }}>
                  {labels.secondary}
                </bdi>
              </p>
            ) : null}
          </>
        ) : null}
        {field === "level" ? <p>{levelText(programme, copy)}</p> : null}
        {field === "tuition" ? <FeeAmount programme={programme} copy={copy} scaleMax={scaleMax} /> : null}
        {field === "basis" ? <p>{copy.basis[programme.feeBasis]}</p> : null}
        {field === "vat" ? <p>{copy.vat[programme.vat]}</p> : null}
        {field === "year" ? (
          <p>
            <bdi dir="ltr" className="tabular-nums-strict">
              {yearText(programme.academicYear, copy)}
            </bdi>
            <StaleMark programme={programme} copy={copy} />
          </p>
        ) : null}
        {field === "credits" ? (
          <p>
            {programme.totalCredits != null ? (
              <bdi dir="ltr" className="tabular-nums-strict">
                {programme.totalCredits}
              </bdi>
            ) : (
              copy.figure.creditsMissing
            )}
          </p>
        ) : null}
        {field === "notes" ? (
          <p className="leading-relaxed">
            {feeNoteFor(programme, locale) ? (
              <NoteText note={feeNoteFor(programme, locale) ?? ""} />
            ) : (
              copy.figure.notStated
            )}
          </p>
        ) : null}
        {field === "source" ? <SourceLink url={programme.sourceUrl} copy={copy} /> : null}
        {field === "verified" ? <p>{verifiedLabel(programme, locale, copy)}</p> : null}
      </div>
    </div>
  );
}

function fieldLabel(field: FieldRow, copy: FeesDictionary): string {
  switch (field) {
    case "programme":
      return copy.compare.fieldProgramme;
    case "level":
      return copy.filters.level;
    case "tuition":
      return copy.compare.fieldTuition;
    case "basis":
      return copy.compare.fieldBasis;
    case "vat":
      return copy.compare.fieldVat;
    case "year":
      return copy.compare.fieldYear;
    case "credits":
      return copy.compare.fieldCredits;
    case "notes":
      return copy.compare.fieldNotes;
    case "source":
      return copy.compare.fieldSource;
    case "verified":
      return copy.compare.fieldVerified;
  }
}

function scaleFor(columns: { programmes: ProgrammeFee[] }[]): number | null {
  const amounts = columns.flatMap((column) =>
    column.programmes.map((programme) => publishedAmount(programme)).filter((amount): amount is number => amount != null),
  );
  return amounts.length > 0 ? Math.max(...amounts) : null;
}
