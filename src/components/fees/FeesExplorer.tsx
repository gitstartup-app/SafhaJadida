"use client";

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { institutions, type EmirateName, type FeeBasis, type FeeLevel, type ProgrammeFee } from "@/data/institutions";
import { Button } from "@/components/ui/Button";
import { SplitHeading, splitHeadingName } from "@/components/ui/SplitHeading";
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
  formatVerifiedDate,
  groupMatchesByBasis,
  groupScaleMax,
  isRecordStale,
  levelHeadlines,
  orderHeadlines,
  registerCounts,
  selectedInstitutions,
  toggleSelection,
  type BasisFilter,
  type BasisInstitutionGroup,
  type EmirateFilter,
  type FeeFilters,
  type FeeSort,
  type LevelFilter,
  type LevelHeadline,
} from "@/lib/fees/model";
import type { FeesDictionary } from "@/i18n/types";
import type { Locale } from "@/i18n";
import {
  CorrectionLink,
  DisplayedFeeAmount,
  FeeBar,
  ProgrammeTable,
  SecondaryInstitutionName,
  SourceLink,
  StaleMark,
  institutionName,
  otherInstitutionName,
  programmeLabel,
  yearText,
} from "@/components/fees/feeDisplay";
import { ComparisonSheet } from "@/components/fees/ComparisonSheet";
import { FeesPlatformBanner } from "@/components/fees/FeesPlatformBanner";
import { usePageMeta } from "@/components/fees/usePageMeta";
import { IsolateLatin } from "@/components/blog/IsolateLatin";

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

function structureLine(programmes: readonly ProgrammeFee[], copy: FeesDictionary): string {
  const published = programmes.filter((programme) => programme.feeAmountAed != null && programme.feeBasis !== "not-published");
  const basis = programmes[0]?.feeBasis;
  if (!basis || published.length === 0) return "";
  const parts = [copy.basis[basis]];
  const vats = [...new Set(published.map((programme) => programme.vat))];
  const years = [...new Set(published.map((programme) => yearText(programme.academicYear, copy)))];
  if (vats.length === 1 && vats[0]) parts.push(copy.vat[vats[0]]);
  parts.push(years.length === 1 && years[0] ? years[0] : copy.figure.yearVaries);
  return parts.join(" · ");
}

function sharedVerified(programmes: readonly ProgrammeFee[], locale: Locale, copy: FeesDictionary): string | null {
  const dates = [...new Set(programmes.map((programme) => programme.lastVerified))];
  const date = dates.length === 1 ? dates[0] : null;
  if (!date) return null;
  return copy.hero.trustVerified.replaceAll("{date}", formatVerifiedDate(date, locale));
}

export function FeesExplorer() {
  const { locale, dict } = useLocale();
  const copy = dict.fees;
  const limitId = useId();
  const needTwoId = useId();
  const compareButtonWrapRef = useRef<HTMLDivElement>(null);
  const trayRef = useRef<HTMLDivElement>(null);
  const openedComparison = useRef(false);

  const [filters, setFilters] = useState<FeeFilters>(EMPTY_FILTERS);
  const [sort, setSort] = useState<FeeSort>("lowest");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [selected, setSelected] = useState<string[]>([]);
  const [limitNotice, setLimitNotice] = useState(0);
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
      const compareButton = compareButtonWrapRef.current?.querySelector("button");
      if (compareButton && !compareButton.disabled) compareButton.focus();
      else trayRef.current?.querySelector("button")?.focus();
    }
  }, [compareOpen]);

  useEffect(() => {
    if (compareOpen && selected.length < 2) setCompareOpen(false);
  }, [compareOpen, selected.length]);

  useEffect(() => {
    if (limitNotice === 0) return;
    const timer = window.setTimeout(() => setLimitNotice(0), 4500);
    return () => window.clearTimeout(timer);
  }, [limitNotice]);

  const matches = useMemo(() => collectMatches(institutions, filters), [filters]);
  const groups = useMemo(() => groupMatchesByBasis(matches, sort), [matches, sort]);
  const chosen = selectedInstitutions(selected);
  const register = registerCounts(institutions);
  const institutionTotal = countInstitutions(matches);
  const summary = fill(copy.counts.joiner, {
    institutions: formatCount(locale, institutionTotal, copy.counts.institutions),
    programmes: formatCount(locale, matches.length, copy.counts.programmes),
  });
  const verifiedLabel = register.verifiedOn
    ? copy.hero.trustVerified.replaceAll("{date}", formatVerifiedDate(register.verifiedOn, locale))
    : null;

  const updateFilter = <Key extends keyof FeeFilters>(key: Key, value: FeeFilters[Key]) => {
    setFilters((current) => ({ ...current, [key]: value }));
  };

  const toggle = (slug: string) => {
    const next = toggleSelection(selected, slug, COMPARISON_LIMIT);
    setSelected(next.selected);
    setLimitNotice(next.limited ? (notice) => notice + 1 : 0);
  };

  const removeSelected = (slug: string) => {
    setSelected((current) => current.filter((item) => item !== slug));
    setLimitNotice(0);
  };

  useLayoutEffect(() => {
    const root = document.documentElement;
    const tray = trayRef.current;
    if (!tray) {
      root.style.removeProperty("--compare-tray-height");
      return;
    }
    const apply = () => {
      root.style.setProperty("--compare-tray-height", `${Math.ceil(tray.getBoundingClientRect().height)}px`);
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(tray);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--compare-tray-height");
    };
  }, [chosen.length, limitNotice, locale]);

  const activeFilters = filtersActive(filters);

  return (
    <div>
      <header id="top" data-folio="FI" data-surface="light" className="border-b border-[var(--color-rule-light)]">
        <div className="folio-container py-8 sm:py-10">
          <p className="type-micro text-[var(--color-teal)]">{copy.hero.eyebrow}</p>
          <h1
            className="type-display-lg mt-3 max-w-[16em] text-balance"
            aria-label={splitHeadingName(
              copy.hero.headlineBefore,
              copy.hero.headlineAccent,
              copy.hero.headlineAfter,
            )}
          >
            <span aria-hidden="true">
              <SplitHeading
                before={copy.hero.headlineBefore}
                accent={copy.hero.headlineAccent}
                after={copy.hero.headlineAfter}
                accentClassName="editorial-emphasis"
                accentWrapper="em"
              />
            </span>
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
          <div className="mt-6 border-t border-[var(--color-rule-light)] pt-4">
            <ul className="flex flex-col gap-2 text-[0.95rem] font-medium sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-0 sm:gap-y-2">
              <li className="sm:pe-4">{formatCount(locale, register.institutionCount, copy.counts.institutions)}</li>
              <li className="sm:border-s sm:border-[var(--color-rule-light)] sm:px-4">
                {formatCount(locale, register.programmeCount, copy.counts.programmes)}
              </li>
              {verifiedLabel ? (
                <li className="sm:border-s sm:border-[var(--color-rule-light)] sm:ps-4">{verifiedLabel}</li>
              ) : null}
            </ul>
            <p className="mt-3 max-w-[42rem] text-[0.92rem] leading-relaxed text-[var(--color-ink-secondary)]">
              {copy.hero.trustSentence}
            </p>
          </div>
        </div>
      </header>

      <section
        id="fees-calculator"
        data-folio="FC"
        data-surface="light"
        aria-labelledby="fees-filters-heading"
        className="sticky top-16 z-20 border-b border-[var(--color-rule-light)] bg-[color-mix(in_srgb,var(--color-paper-recessed)_94%,transparent)] shadow-[0_12px_28px_-22px_rgba(20,32,43,0.55)] backdrop-blur-md lg:top-[var(--header-height)]"
      >
        <div className="folio-container py-1.5">
          <h2 id="fees-filters-heading" className="sr-only">
            {copy.filters.legend}
          </h2>
          <form onSubmit={(event) => event.preventDefault()} className="flex flex-col gap-1.5">
            <div className="flex flex-col gap-1.5 lg:flex-row lg:items-end">
              <div className="flex min-w-0 flex-col gap-1 lg:w-[22rem] lg:shrink-0">
                <label htmlFor="fees-search" className="text-[0.75rem] font-medium leading-none">
                  {copy.filters.search}
                </label>
                <input
                  id="fees-search"
                  type="search"
                  value={filters.query}
                  onChange={(event) => updateFilter("query", event.target.value)}
                  placeholder={copy.filters.searchPlaceholder}
                  className={`${archInputClasses} !h-11`}
                />
              </div>
              <div className="flex items-center gap-3 lg:hidden">
                <button
                  type="button"
                  aria-expanded={filtersOpen}
                  aria-controls="fee-filter-panel"
                  onClick={() => setFiltersOpen((open) => !open)}
                  className={`inline-flex min-h-11 items-center border px-4 text-[0.9rem] font-semibold ${
                    activeFilters || sort !== "lowest"
                      ? "border-[var(--color-teal)] bg-[var(--color-teal-tint)] text-[var(--color-teal)]"
                      : "border-[var(--color-rule-strong)]"
                  }`}
                >
                  {filtersOpen ? copy.filters.hide : copy.filters.show}
                </button>
              </div>
              <div
                id="fee-filter-panel"
                className={`${filtersOpen ? "grid" : "hidden"} min-w-0 flex-1 grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid lg:grid-cols-5 lg:items-end`}
              >
                <FilterSelect
                  id="fees-emirate"
                  label={copy.filters.emirate}
                  value={filters.emirate}
                  active={filters.emirate !== "all"}
                  onChange={(value) => updateFilter("emirate", value as EmirateFilter)}
                  options={EMIRATES.map((value) => ({
                    value,
                    label: value === "all" ? copy.filters.all : copy.emirates[value as EmirateName],
                  }))}
                />
                <FilterSelect
                  id="fees-level"
                  label={copy.filters.level}
                  value={filters.level}
                  active={filters.level !== "all"}
                  onChange={(value) => updateFilter("level", value as LevelFilter)}
                  options={LEVELS.map((value) => ({
                    value,
                    label: value === "all" ? copy.filters.all : copy.levels[value as FeeLevel],
                  }))}
                />
                <FilterSelect
                  id="fees-basis"
                  label={copy.filters.basis}
                  value={filters.basis}
                  active={filters.basis !== "all"}
                  onChange={(value) => updateFilter("basis", value as BasisFilter)}
                  options={BASES.map((value) => ({
                    value,
                    label: value === "all" ? copy.filters.all : copy.basis[value as FeeBasis],
                  }))}
                />
                <FilterSelect
                  id="fees-sort"
                  label={copy.filters.sort}
                  value={sort}
                  active={sort !== "lowest"}
                  onChange={(value) => setSort(value as FeeSort)}
                  options={[
                    { value: "lowest", label: copy.filters.sortLowest },
                    { value: "highest", label: copy.filters.sortHighest },
                  ]}
                />
                <div className="flex flex-col justify-end">
                  <Button
                    type="button"
                    variant="secondary"
                    size="md"
                    onClick={() => {
                      setFilters(EMPTY_FILTERS);
                      setSort("lowest");
                    }}
                    disabled={!activeFilters && sort === "lowest"}
                    className="!h-11"
                  >
                    {copy.filters.reset}
                  </Button>
                </div>
              </div>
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
              {groups.map((group, groupIndex) => {
                const scaleMax = groupScaleMax(group);
                return (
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
                    <div className="mt-4 flex flex-col gap-4">
                      {group.institutions.map((row) => (
                        <InstitutionCard
                          key={`${group.basis}-${row.institution.slug}`}
                          row={row}
                          basis={group.basis}
                          scaleMax={scaleMax}
                          sort={sort}
                          selected={selected.includes(row.institution.slug)}
                          selectionFull={chosen.length >= COMPARISON_LIMIT}
                          onBlocked={() => setLimitNotice((notice) => notice + 1)}
                          expanded={Boolean(expanded[`${group.basis}:${row.institution.slug}`])}
                          onToggle={() => toggle(row.institution.slug)}
                          onExpand={() =>
                            setExpanded((current) => ({
                              ...current,
                              [`${group.basis}:${row.institution.slug}`]: !current[`${group.basis}:${row.institution.slug}`],
                            }))
                          }
                          limitId={limitId}
                          locale={locale}
                          copy={copy}
                        />
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section aria-labelledby="fees-disclaimer-heading" className="border-t border-[var(--color-rule-light)] bg-[var(--color-paper-recessed)]">
        <div className="folio-container py-8 sm:py-10">
          <h2 id="fees-disclaimer-heading" className="sr-only">
            {copy.navLabel}
          </h2>
          <p className="max-w-[72ch] text-[0.98rem] leading-relaxed">{copy.disclaimer.body}</p>
        </div>
      </section>

      <FeesPlatformBanner />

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
            <Button href="/#audit" variant="onDarkPrimary" withArrow>
              {copy.cta.action}
            </Button>
          </div>
        </div>
      </section>

      {chosen.length > 0 ? (
        <div
          ref={trayRef}
          className="compare-tray fixed inset-x-0 bottom-0 z-30 border-t-2 border-[var(--color-gold)] bg-[var(--color-teal-dark)] text-[var(--color-paper)] shadow-[0_-16px_32px_-18px_rgba(8,20,18,0.85)] lg:ps-[var(--folio-spine-width)]"
        >
          <div className="folio-container flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-[0.84rem] font-semibold text-[var(--color-mint)]">
                {formatCount(locale, chosen.length, copy.counts.selected)}
              </p>
              {chosen.length === 1 ? (
                <p id={needTwoId} className="mt-1 text-[0.84rem] text-[var(--color-paper)]">
                  {copy.compare.needTwo}
                </p>
              ) : (
                <p id={needTwoId} className="sr-only">
                  {copy.compare.needTwo}
                </p>
              )}
              <p id={limitId} role="status" className={limitNotice > 0 ? "mt-1 text-[0.84rem] font-medium text-[var(--color-gold)]" : "sr-only"}>
                {limitNotice > 0 ? copy.institution.compareLimit : ""}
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
                        className="inline-flex min-h-11 min-w-11 max-w-[16rem] items-center gap-2 border border-[var(--color-rule-dark-strong)] px-3 py-2 text-[0.8rem]"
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
              <Button type="button" variant="onDarkSecondary" size="sm" className="!h-11" onClick={() => setSelected([])}>
                {copy.compare.clear}
              </Button>
              <div ref={compareButtonWrapRef}>
                <Button
                  type="button"
                  variant="onDarkPrimary"
                  size="sm"
                  className="!h-11"
                  aria-haspopup="dialog"
                  aria-describedby={needTwoId}
                  disabled={chosen.length < 2}
                  onClick={() => {
                    if (chosen.length >= 2) setCompareOpen(true);
                  }}
                >
                  {copy.compare.action}
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {compareOpen && chosen.length >= 2 ? (
        <ComparisonSheet
          open={compareOpen}
          onClose={() => setCompareOpen(false)}
          onRemove={removeSelected}
          selected={chosen}
          filters={filters}
          sort={sort}
          locale={locale}
          copy={copy}
        />
      ) : null}
    </div>
  );
}

function InstitutionCard({
  row,
  basis,
  scaleMax,
  sort,
  selected,
  selectionFull,
  expanded,
  onToggle,
  onBlocked,
  onExpand,
  limitId,
  locale,
  copy,
}: {
  row: BasisInstitutionGroup;
  basis: FeeBasis;
  scaleMax: number | null;
  sort: FeeSort;
  selected: boolean;
  selectionFull: boolean;
  expanded: boolean;
  onToggle: () => void;
  onBlocked: () => void;
  onExpand: () => void;
  limitId: string;
  locale: Locale;
  copy: FeesDictionary;
}) {
  const name = institutionName(row.institution, locale);
  const other = otherInstitutionName(row.institution, locale);
  const blocked = selectionFull && !selected;
  const inputId = `compare-${basis}-${row.institution.slug}`;
  const panelId = `programmes-${basis}-${row.institution.slug}`;
  const unpublished = basis === "not-published";
  const headlines = orderHeadlines(
    [levelHeadlines(row.programmes).bachelor, levelHeadlines(row.programmes).master].filter(
      (item): item is LevelHeadline => item != null,
    ),
    sort,
  );
  const context = structureLine(row.programmes, copy);
  const verified = sharedVerified(row.programmes, locale, copy);
  const stale = row.programmes.some((programme) => isRecordStale(programme));
  const checkedOn = formatVerifiedDate(row.programmes[0]?.lastVerified ?? "", locale);

  return (
    <article
      aria-labelledby={`${inputId}-name`}
      className={`scroll-mt-40 px-4 py-6 sm:px-5 ${
        unpublished
          ? "border border-dashed border-[var(--color-rule-strong)] bg-[var(--color-paper-elevated)]"
          : "border border-[var(--color-rule-light)] bg-[var(--color-paper-elevated)]"
      } ${selected ? "bg-[var(--color-teal-tint)]" : ""}`}
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 lg:max-w-[24rem]">
          <label
            htmlFor={inputId}
            onClick={(event) => {
              if (!blocked) return;
              event.preventDefault();
              onBlocked();
            }}
            className={`inline-flex min-h-11 items-center gap-2 py-1 text-[0.9rem] font-medium ${
              blocked ? "cursor-not-allowed text-[var(--color-ink-muted)]" : ""
            }`}
          >
            <input
              id={inputId}
              type="checkbox"
              checked={selected}
              disabled={blocked}
              onChange={onToggle}
              aria-describedby={limitId}
              className={`h-5 w-5 accent-[var(--color-teal)] ${blocked ? "cursor-not-allowed opacity-40" : ""}`}
            />
            <span>{copy.institution.compare}</span>
            <span className="sr-only">{name}</span>
          </label>
          <h4 id={`${inputId}-name`} className="mt-2 text-start text-[1.35rem] font-medium leading-snug">
            <Link href={`/fees/${row.institution.slug}`} className="inline-flex min-h-11 items-center hover:text-[var(--color-teal)]">
              {name}
            </Link>
          </h4>
          <SecondaryInstitutionName name={other} locale={locale} />
          <p className="mt-2 text-[0.84rem] font-semibold text-[var(--color-teal)]">
            {copy.emirates[row.institution.emirate]}
          </p>
          {verified ? <p className="mt-2 text-[0.84rem] text-[var(--color-ink-secondary)]">{verified}</p> : null}
          {stale ? <StaleMark programme={row.programmes.find((programme) => isRecordStale(programme))!} copy={copy} /> : null}
        </div>

        <div className="min-w-0 flex-1">
          {unpublished ? (
            <div>
              <p className="text-[1.15rem] font-medium leading-snug">{copy.figure.unpublishedTitle}</p>
              <p className="mt-2 max-w-[52ch] text-[0.95rem] leading-relaxed text-[var(--color-ink-secondary)]">
                {copy.figure.unpublishedChecked.replaceAll("{date}", checkedOn)}
              </p>
              <div aria-hidden="true" className="fee-bar-track fee-bar-unpublished mt-4 max-w-[16rem]" />
            </div>
          ) : (
            <div>
              {context ? (
                <p className="text-[0.92rem] font-medium text-[var(--color-ink)]">
                  <IsolateLatin text={context} enabled={locale === "ar"} />
                </p>
              ) : null}
              {headlines.length > 0 ? (
                <div className="mt-4 grid gap-5 sm:grid-cols-2">
                  {headlines.map((headline) => (
                    <HeadlineFigure
                      key={headline.level}
                      headline={headline}
                      scaleMax={scaleMax}
                      locale={locale}
                      copy={copy}
                    />
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-[0.95rem] text-[var(--color-ink-secondary)]">{copy.figure.headlineUnavailable}</p>
              )}
            </div>
          )}

          <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <SourceLink url={unpublished ? row.institution.website : row.institution.feesPageUrl} copy={copy} />
            <CorrectionLink institution={row.institution} locale={locale} copy={copy} />
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={panelId}
              onClick={onExpand}
              className="inline-flex min-h-11 items-center text-[0.9rem] font-semibold text-[var(--color-teal)] underline decoration-[var(--color-rule-strong)] underline-offset-4"
            >
              {expanded ? copy.institution.hideProgrammes : copy.institution.allProgrammes}
            </button>
          </div>
        </div>
      </div>

      {expanded ? (
        <div id={panelId} className="mt-6 border-t border-[var(--color-rule-light)] pt-5">
          <ProgrammeTable
            programmes={row.programmes}
            caption={copy.institution.tableCaption.replaceAll("{name}", name)}
            locale={locale}
            copy={copy}
            scaleMax={scaleMax}
            scrollHint={copy.filters.scrollHint}
          />
        </div>
      ) : null}
    </article>
  );
}

function HeadlineFigure({
  headline,
  scaleMax,
  locale,
  copy,
}: {
  headline: LevelHeadline;
  scaleMax: number | null;
  locale: Locale;
  copy: FeesDictionary;
}) {
  const labels = programmeLabel(headline.programme, locale);
  const title = headline.level === "bachelor" ? copy.figure.headlineBachelor : copy.figure.headlineMaster;
  return (
    <div className="min-w-0">
      <p className="type-micro text-[var(--color-teal)]">{title}</p>
      <p className="mt-2 text-[1.7rem] font-medium leading-none text-[var(--color-ink)]">
        <DisplayedFeeAmount amount={headline.amount} copy={copy} />
      </p>
      <p className="mt-2 text-[0.95rem] font-medium">{copy.basis[headline.programme.feeBasis]}</p>
      <p className="mt-1 text-[0.84rem] text-[var(--color-ink-secondary)]">{copy.vat[headline.programme.vat]}</p>
      <p className="mt-2 text-[0.9rem] leading-snug">
        <IsolateLatin text={labels.primary} enabled={locale === "ar"} />
      </p>
      {labels.secondary ? (
        <p lang="en" dir="ltr" className="mt-1 text-[0.78rem] text-[var(--color-ink-muted)]" style={{ fontFamily: "var(--font-en-sans)" }}>
          {labels.secondary}
        </p>
      ) : null}
      {headline.vatDiffers ? (
        <p className="mt-2 text-[0.8rem] font-medium text-[#6b4e12]">{copy.figure.vatDiffers}</p>
      ) : null}
      <FeeBar programme={headline.programme} scaleMax={scaleMax} />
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
  active = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
  className?: string;
  active?: boolean;
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="text-[0.75rem] font-medium leading-none">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={`${archInputClasses} !h-11 cursor-pointer appearance-none pe-10 ${
            active ? "border-[var(--color-teal)] bg-[var(--color-teal-tint)]" : ""
          }`}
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
