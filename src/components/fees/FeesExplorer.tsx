"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { institutions, type EmirateName, type FeeBasis, type FeeLevel } from "@/data/institutions";
import { Button } from "@/components/ui/Button";
import { ChevronDown } from "@/components/ui/Icons";
import { archInputClasses } from "@/components/ui/FormField";
import { useLocale } from "@/context/LocaleContext";
import { SITE_NAME, SITE_NAME_AR } from "@/lib/site";
import {
  COMPARISON_LIMIT,
  collectMatches,
  countInstitutions,
  EMPTY_FILTERS,
  fill,
  filtersActive,
  formatCount,
  groupMatchesByBasis,
  selectedInstitutions,
  toggleSelection,
  type BasisFilter,
  type EmirateFilter,
  type FeeFilters,
  type LevelFilter,
} from "@/lib/fees/model";
import {
  CorrectionLink,
  ProgrammeTable,
  institutionName,
  otherInstitutionName,
} from "@/components/fees/feeDisplay";
import { ComparisonSheet } from "@/components/fees/ComparisonSheet";
import { usePageMeta } from "@/components/fees/usePageMeta";

const EMIRATES: Array<EmirateFilter> = ["all", "Abu Dhabi", "Dubai"];
const LEVELS: Array<LevelFilter> = ["all", "bachelor", "master", "diploma", "phd"];
const BASES: Array<BasisFilter> = [
  "all",
  "per-credit-hour",
  "per-3-credit-course",
  "per-year",
  "programme-total",
  "not-published",
];

export function FeesExplorer() {
  const { locale, dict } = useLocale();
  const copy = dict.fees;
  const limitId = useId();
  const compareButtonWrapRef = useRef<HTMLDivElement>(null);
  const openedComparison = useRef(false);

  const [filters, setFilters] = useState<FeeFilters>(EMPTY_FILTERS);
  const [selected, setSelected] = useState<string[]>([]);
  const [limitNotice, setLimitNotice] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);

  usePageMeta(
    `${copy.meta.indexTitle} | ${locale === "ar" ? SITE_NAME_AR : SITE_NAME}`,
    copy.meta.indexDescription,
  );

  useEffect(() => {
    if (compareOpen) {
      openedComparison.current = true;
      return;
    }
    if (openedComparison.current) {
      compareButtonWrapRef.current?.querySelector("button")?.focus();
    }
  }, [compareOpen]);

  const matches = useMemo(() => collectMatches(institutions, filters), [filters]);
  const groups = useMemo(() => groupMatchesByBasis(matches), [matches]);
  const chosen = selectedInstitutions(selected);
  const institutionTotal = countInstitutions(matches);
  const summary = fill(copy.counts.joiner, {
    institutions: formatCount(locale, institutionTotal, copy.counts.institutions),
    programmes: formatCount(locale, matches.length, copy.counts.programmes),
  });

  const updateFilter = <Key extends keyof FeeFilters>(key: Key, value: FeeFilters[Key]) => {
    setFilters((current) => ({ ...current, [key]: value }));
  };

  const toggle = (slug: string) => {
    const next = toggleSelection(selected, slug, COMPARISON_LIMIT);
    setSelected(next.selected);
    setLimitNotice(next.limited);
  };

  return (
    <div>
      <header id="top" data-folio="FI" data-surface="light" className="border-b border-[var(--color-rule-light)]">
        <div className="folio-container py-8 sm:py-10">
          <p className="type-micro text-[var(--color-teal)]">{copy.hero.eyebrow}</p>
          <h1 className="type-display-lg mt-3 max-w-[16em] text-balance">
            {copy.hero.headlineBefore}
            <em className="editorial-emphasis">{copy.hero.headlineAccent}</em>
            {copy.hero.headlineAfter}
          </h1>
          <p className="type-lead mt-4 max-w-[46rem] text-[var(--color-ink-secondary)]">{copy.hero.intro}</p>
          <p className="mt-4">
            <Link
              href={copy.hero.guideHref}
              className="editorial-link text-[0.95rem] font-medium text-[var(--color-teal)]"
            >
              {copy.hero.guideLabel}
            </Link>
          </p>
          <ul className="mt-6 grid gap-3 border-t border-[var(--color-rule-light)] pt-4 sm:grid-cols-3 sm:gap-0">
            {copy.hero.facts.map((fact, index) => (
              <li
                key={fact}
                className={`text-[0.92rem] font-medium sm:px-4 ${
                  index === 0 ? "sm:ps-0" : "sm:border-s sm:border-[var(--color-rule-light)]"
                }`}
              >
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </header>

      <section
        id="fees-calculator"
        data-folio="FC"
        data-surface="light"
        aria-labelledby="fees-filters-heading"
        className="border-b border-[var(--color-rule-light)] bg-[var(--color-paper-recessed)]"
      >
        <div className="folio-container py-6 sm:py-8">
          <h2 id="fees-filters-heading" className="sr-only">
            {copy.filters.legend}
          </h2>
          <form
            onSubmit={(event) => event.preventDefault()}
            className="grid gap-4 md:grid-cols-2 xl:grid-cols-12 xl:items-end"
          >
            <FilterSelect
              id="fees-emirate"
              label={copy.filters.emirate}
              value={filters.emirate}
              onChange={(value) => updateFilter("emirate", value as EmirateFilter)}
              options={EMIRATES.map((value) => ({
                value,
                label: value === "all" ? copy.filters.all : copy.emirates[value as EmirateName],
              }))}
              className="xl:col-span-2"
            />
            <FilterSelect
              id="fees-level"
              label={copy.filters.level}
              value={filters.level}
              onChange={(value) => updateFilter("level", value as LevelFilter)}
              options={LEVELS.map((value) => ({
                value,
                label: value === "all" ? copy.filters.all : copy.levels[value as FeeLevel],
              }))}
              className="xl:col-span-2"
            />
            <FilterSelect
              id="fees-basis"
              label={copy.filters.basis}
              value={filters.basis}
              onChange={(value) => updateFilter("basis", value as BasisFilter)}
              options={BASES.map((value) => ({
                value,
                label: value === "all" ? copy.filters.all : copy.basis[value as FeeBasis],
              }))}
              className="xl:col-span-3"
            />
            <div className="flex flex-col gap-1.5 xl:col-span-3">
              <label htmlFor="fees-search" className="text-[0.875rem] font-medium">
                {copy.filters.search}
              </label>
              <input
                id="fees-search"
                type="search"
                value={filters.query}
                onChange={(event) => updateFilter("query", event.target.value)}
                placeholder={copy.filters.searchPlaceholder}
                className={archInputClasses}
              />
            </div>
            <div className="xl:col-span-2">
              <Button
                type="button"
                variant="secondary"
                size="md"
                onClick={() => setFilters(EMPTY_FILTERS)}
                className="w-full"
                disabled={!filtersActive(filters)}
              >
                {copy.filters.reset}
              </Button>
            </div>
          </form>
        </div>
      </section>

      <section aria-labelledby="fees-results-heading" className="bg-[var(--color-paper)]">
        <div className="folio-container py-8 sm:py-10">
          <div className="flex flex-col gap-3 border-b border-[var(--color-rule-strong)] pb-5">
            <h2 id="fees-results-heading" aria-live="polite" className="type-heading-md">
              {summary}
            </h2>
            <p className="max-w-[68ch] text-[0.92rem] leading-relaxed text-[var(--color-ink-secondary)]">
              {copy.filters.groupingNote}
            </p>
            <p className="text-[0.8rem] text-[var(--color-ink-muted)] md:sr-only">{copy.filters.scrollHint}</p>
            <p id={limitId} aria-live="polite" className={limitNotice ? "text-[0.9rem] font-medium text-[#6b4e12]" : "sr-only"}>
              {limitNotice ? copy.institution.compareLimit : ""}
            </p>
          </div>

          {groups.length === 0 ? (
            <div role="status" className="mx-auto max-w-[38rem] py-16 text-center">
              <h3 className="type-heading-md">{copy.empty.title}</h3>
              <p className="mt-3 text-[1rem] leading-relaxed text-[var(--color-ink-secondary)]">{copy.empty.body}</p>
              <div className="mt-6 flex justify-center">
                <Button type="button" variant="secondary" onClick={() => setFilters(EMPTY_FILTERS)}>
                  {copy.filters.reset}
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col">
              {groups.map((group, groupIndex) => (
                <section key={group.basis} aria-labelledby={`basis-${group.basis}`} className="pt-8">
                  <div className="flex items-baseline gap-3">
                    <span className="tabular-nums-strict text-[0.8rem] font-semibold text-[var(--color-gold)]">
                      {String(groupIndex + 1).padStart(2, "0")}
                    </span>
                    <h3 id={`basis-${group.basis}`} className="type-heading-md">
                      {copy.basis[group.basis]}
                    </h3>
                  </div>
                  <p className="mt-2 max-w-[68ch] text-[0.92rem] text-[var(--color-ink-secondary)]">
                    {copy.basisGroupNote[group.basis]}
                  </p>
                  <div className="mt-2 flex flex-col">
                    {group.institutions.map((row) => {
                      const name = institutionName(row.institution, locale);
                      const other = otherInstitutionName(row.institution, locale);
                      const checked = selected.includes(row.institution.slug);
                      const inputId = `compare-${group.basis}-${row.institution.slug}`;
                      return (
                        <article
                          key={row.institution.slug}
                          aria-labelledby={`${inputId}-name`}
                          className={`border-b border-[var(--color-rule-light)] py-7 ${
                            checked ? "bg-[var(--color-teal-tint)]" : ""
                          } ${group.basis === "not-published" ? "border-dashed" : ""}`}
                        >
                          <div className="grid gap-5 lg:grid-cols-12">
                            <div className="lg:col-span-4">
                              <div className="flex items-start justify-between gap-3">
                                <label htmlFor={inputId} className="inline-flex scroll-mb-36 items-center gap-2 text-[0.9rem] font-medium">
                                  <input
                                    id={inputId}
                                    type="checkbox"
                                    checked={checked}
                                    onChange={() => toggle(row.institution.slug)}
                                    aria-describedby={limitId}
                                    className="h-4 w-4 accent-[var(--color-teal)]"
                                  />
                                  <span>{copy.institution.compare}</span>
                                  <span className="sr-only">{name}</span>
                                </label>
                              </div>
                              <h4 id={`${inputId}-name`} className="mt-3 text-[1.35rem] font-medium leading-snug">
                                {name}
                              </h4>
                              <p
                                lang={locale === "ar" ? "en" : "ar"}
                                dir={locale === "ar" ? "ltr" : "rtl"}
                                className="mt-1 text-[0.95rem] text-[var(--color-ink-secondary)]"
                                style={{
                                  fontFamily: locale === "ar" ? "var(--font-en-sans)" : "var(--font-ar-sans)",
                                }}
                              >
                                {other}
                              </p>
                              <p className="mt-3 text-[0.84rem] font-semibold text-[var(--color-teal)]">
                                {copy.emirates[row.institution.emirate]}
                              </p>
                              <div className="mt-4 flex flex-col items-start gap-3">
                                <Link
                                  href={`/fees/${row.institution.slug}`}
                                  className="text-[0.9rem] font-medium text-[var(--color-ink)] underline decoration-[var(--color-rule-strong)] underline-offset-4 hover:text-[var(--color-teal)]"
                                >
                                  {copy.institution.view}
                                </Link>
                                <CorrectionLink institution={row.institution} locale={locale} copy={copy} />
                              </div>
                            </div>
                            <div className="lg:col-span-8">
                              <ProgrammeTable
                                programmes={row.programmes}
                                caption={copy.institution.tableCaption.replaceAll("{name}", name)}
                                locale={locale}
                                copy={copy}
                              />
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </section>

      <section aria-labelledby="fees-disclaimer-heading" className="border-t border-[var(--color-rule-light)] bg-[var(--color-paper-recessed)]">
        <div className="folio-container py-8 sm:py-10">
          <h2 id="fees-disclaimer-heading" className="sr-only">
            {copy.disclaimer.lead}
          </h2>
          <p className="max-w-[72ch] text-[0.98rem] leading-relaxed">{copy.disclaimer.lead}</p>
          <ul className="mt-4 flex max-w-[72ch] flex-col gap-2 text-[0.9rem] leading-relaxed text-[var(--color-ink-secondary)]">
            {copy.disclaimer.points.map((point) => (
              <li key={point} className="border-s border-[var(--color-rule-strong)] ps-3">
                {point}
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-[72ch] text-[0.9rem] font-medium">{copy.disclaimer.affiliation}</p>
        </div>
      </section>

      <section
        data-folio="FA"
        data-surface="dark"
        aria-labelledby="fees-admissions-heading"
        className="bg-[var(--color-teal-dark)] text-[var(--color-paper)]"
      >
        <div className="folio-container grid gap-6 py-10 sm:py-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="type-micro text-[var(--color-mint)]">{copy.cta.eyebrow}</p>
            <h2 id="fees-admissions-heading" className="type-heading-md mt-3 max-w-[24em] text-[var(--color-paper)]">
              {copy.cta.heading}
            </h2>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <Button href="/#top" variant="onDarkPrimary" withArrow>
              {copy.cta.action}
            </Button>
          </div>
        </div>
      </section>

      {chosen.length > 0 ? (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--color-rule-dark)] bg-[var(--color-teal-dark)] text-[var(--color-paper)] lg:ps-[var(--folio-spine-width)]">
          <div className="folio-container flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-[0.84rem] font-semibold text-[var(--color-mint)]">
                {formatCount(locale, chosen.length, copy.counts.selected)}
              </p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {chosen.map((institution) => {
                  const name = institutionName(institution, locale);
                  return (
                    <li key={institution.slug}>
                      <button
                        type="button"
                        onClick={() => toggle(institution.slug)}
                        aria-label={copy.compare.remove.replaceAll("{name}", name)}
                        className="inline-flex max-w-[14rem] items-center gap-2 border border-[var(--color-rule-dark-strong)] px-2.5 py-1 text-[0.8rem]"
                      >
                        <span className="truncate">{name}</span>
                        <span aria-hidden="true">×</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="flex shrink-0 gap-2">
              <Button type="button" variant="onDarkSecondary" size="sm" onClick={() => setSelected([])}>
                {copy.compare.clear}
              </Button>
              <div ref={compareButtonWrapRef}>
                <Button
                  type="button"
                  variant="onDarkPrimary"
                  size="sm"
                  aria-haspopup="dialog"
                  onClick={() => setCompareOpen(true)}
                >
                  {copy.compare.action}
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {chosen.length > 0 ? <div className="h-28" aria-hidden="true" /> : null}

      {compareOpen ? (
        <ComparisonSheet
          open={compareOpen}
          onClose={() => setCompareOpen(false)}
          selected={chosen}
          filters={filters}
          locale={locale}
          copy={copy}
        />
      ) : null}
    </div>
  );
}

function FilterSelect({
  id,
  label,
  value,
  onChange,
  options,
  className = "",
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="text-[0.875rem] font-medium">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={`${archInputClasses} cursor-pointer appearance-none pe-10`}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={16}
          className="pointer-events-none absolute top-1/2 end-3.5 -translate-y-1/2 text-[var(--color-teal)]"
        />
      </div>
    </div>
  );
}
