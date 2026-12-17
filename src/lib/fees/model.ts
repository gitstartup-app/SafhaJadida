import {
  ACADEMIC_YEAR_NOT_STATED,
  institutions,
  type EmirateName,
  type FeeBasis,
  type FeeLevel,
  type Institution,
  type ProgrammeFee,
} from "@/data/institutions";
import { SITE_URL } from "@/lib/site";

export const FEE_BASIS_ORDER: readonly FeeBasis[] = [
  "per-credit-hour",
  "per-3-credit-course",
  "per-year",
  "programme-total",
  "not-published",
];

export const COMPARISON_LIMIT = 4;

export type EmirateFilter = "all" | EmirateName;
export type LevelFilter = "all" | FeeLevel;
export type BasisFilter = "all" | FeeBasis;

export interface FeeFilters {
  emirate: EmirateFilter;
  level: LevelFilter;
  basis: BasisFilter;
  query: string;
}

export const EMPTY_FILTERS: FeeFilters = {
  emirate: "all",
  level: "all",
  basis: "all",
  query: "",
};

export interface CountForms {
  zero: string;
  one: string;
  two: string;
  few: string;
  many: string;
  other: string;
}

export interface ProgrammeMatch {
  institution: Institution;
  programme: ProgrammeFee;
  institutionIndex: number;
}

export interface BasisInstitutionGroup {
  institution: Institution;
  institutionIndex: number;
  programmes: ProgrammeFee[];
}

export interface BasisGroup {
  basis: FeeBasis;
  institutions: BasisInstitutionGroup[];
}

export interface ComparisonColumn {
  institution: Institution;
  programmes: ProgrammeFee[];
}

export interface ComparisonGroup {
  basis: FeeBasis;
  columns: ComparisonColumn[];
}

export interface ProgrammeEstimate {
  total: number;
  rate: number;
  credits: number;
}

export interface InstitutionTitleModel {
  kind: "unpublished" | "single" | "mixed";
  year: string | null;
  basis: Exclude<FeeBasis, "not-published"> | null;
}

const MONTHS_EN = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

const MONTHS_AR = [
  "يناير",
  "فبراير",
  "مارس",
  "أبريل",
  "مايو",
  "يونيو",
  "يوليو",
  "أغسطس",
  "سبتمبر",
  "أكتوبر",
  "نوفمبر",
  "ديسمبر",
] as const;

const YEAR_PATTERN = /^(\d{4})\s*\/\s*(\d{2}|\d{4})$/;

export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => {
    const value = values[key];
    return value == null ? "" : String(value);
  });
}

export function formatAed(amount: number): string {
  const negative = amount < 0;
  const absolute = Math.abs(amount);
  const [whole, fraction] = absolute.toFixed(Number.isInteger(absolute) ? 0 : 2).split(".");
  const grouped = (whole ?? "0").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const body = fraction ? `${grouped}.${fraction}` : grouped;
  return negative ? `-${body}` : body;
}

export function formatVerifiedDate(iso: string, locale: "en" | "ar"): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!match) return iso;
  const year = match[1] ?? "";
  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);
  const month = locale === "ar" ? MONTHS_AR[monthIndex] : MONTHS_EN[monthIndex];
  if (!month || !day) return iso;
  return `${day} ${month} ${year}`;
}

export function formatCount(locale: "en" | "ar", count: number, forms: CountForms): string {
  if (locale === "en") {
    return fill(count === 1 ? forms.one : forms.other, { n: count });
  }
  if (count === 0) return fill(forms.zero, { n: count });
  if (count === 1) return fill(forms.one, { n: count });
  if (count === 2) return fill(forms.two, { n: count });
  const mod = count % 100;
  if (mod >= 3 && mod <= 10) return fill(forms.few, { n: count });
  return fill(forms.many, { n: count });
}

export function isAcademicYearStated(value: string): boolean {
  return !/^not stated$/i.test(value.trim());
}

export function filtersActive(filters: FeeFilters): boolean {
  return (
    filters.emirate !== "all" ||
    filters.level !== "all" ||
    filters.basis !== "all" ||
    filters.query.trim().length > 0
  );
}

function normalizeSearch(value: string): string {
  return value.trim().toLocaleLowerCase().replace(/\s+/g, " ");
}

export function programmeMatches(
  institution: Institution,
  programme: ProgrammeFee,
  filters: FeeFilters,
): boolean {
  if (filters.emirate !== "all" && institution.emirate !== filters.emirate) return false;
  if (filters.basis !== "all" && programme.feeBasis !== filters.basis) return false;
  if (filters.level !== "all") {
    const levels = [programme.level, ...(programme.additionalLevels ?? [])];
    if (!levels.includes(filters.level)) return false;
  }
  const query = normalizeSearch(filters.query);
  if (!query) return true;
  const haystack = normalizeSearch(
    [
      programme.programme,
      programme.programmeAr ?? "",
      programme.feeNote ?? "",
      institution.nameEn,
      institution.nameAr,
    ].join(" "),
  );
  return haystack.includes(query);
}

export function collectMatches(source: readonly Institution[], filters: FeeFilters): ProgrammeMatch[] {
  const matches: ProgrammeMatch[] = [];
  source.forEach((institution, institutionIndex) => {
    institution.programmes.forEach((programme) => {
      if (!programmeMatches(institution, programme, filters)) return;
      matches.push({ institution, programme, institutionIndex });
    });
  });
  return matches;
}

export function countInstitutions(matches: readonly ProgrammeMatch[]): number {
  return new Set(matches.map((match) => match.institution.slug)).size;
}

function minimumPublishedAmount(programmes: readonly ProgrammeFee[]): number | null {
  const amounts = programmes
    .map((programme) => programme.feeAmountAed)
    .filter((amount): amount is number => amount != null);
  if (amounts.length === 0) return null;
  return Math.min(...amounts);
}

/**
 * Groups by fee basis and sorts institutions by the lowest published amount
 * inside that basis. Estimates are ignored. Missing amounts stay last.
 * Nothing is ranked across different bases.
 */
export function groupMatchesByBasis(matches: readonly ProgrammeMatch[]): BasisGroup[] {
  const grouped = new Map<FeeBasis, Map<string, ProgrammeMatch[]>>();

  for (const match of matches) {
    const byInstitution = grouped.get(match.programme.feeBasis) ?? new Map<string, ProgrammeMatch[]>();
    const rows = byInstitution.get(match.institution.slug) ?? [];
    rows.push(match);
    byInstitution.set(match.institution.slug, rows);
    grouped.set(match.programme.feeBasis, byInstitution);
  }

  return FEE_BASIS_ORDER.flatMap((basis) => {
    const byInstitution = grouped.get(basis);
    if (!byInstitution) return [];

    const rows = Array.from(byInstitution.values()).map((bucket) => {
      const first = bucket[0];
      if (!first) {
        throw new Error("Expected at least one programme in a fee-basis group.");
      }
      return {
        institution: first.institution,
        institutionIndex: first.institutionIndex,
        programmes: bucket.map((item) => item.programme),
      };
    });

    rows.sort((a, b) => {
      const aAmount = minimumPublishedAmount(a.programmes);
      const bAmount = minimumPublishedAmount(b.programmes);
      if (aAmount == null && bAmount == null) return a.institutionIndex - b.institutionIndex;
      if (aAmount == null) return 1;
      if (bAmount == null) return -1;
      if (aAmount !== bAmount) return aAmount - bAmount;
      return a.institutionIndex - b.institutionIndex;
    });

    return [{ basis, institutions: rows }];
  });
}

export function programmeEstimate(programme: ProgrammeFee): ProgrammeEstimate | null {
  if (programme.feeBasis !== "per-credit-hour") return null;
  if (programme.feeAmountAed == null) return null;
  if (programme.totalCredits == null) return null;
  if (!Number.isFinite(programme.totalCredits) || programme.totalCredits <= 0) return null;
  return {
    total: programme.feeAmountAed * programme.totalCredits,
    rate: programme.feeAmountAed,
    credits: programme.totalCredits,
  };
}

function currentAcademicStartYear(now: Date): number {
  const month = now.getUTCMonth();
  const year = now.getUTCFullYear();
  return month >= 8 ? year : year - 1;
}

export function isPastAcademicYear(academicYear: string, now: Date): boolean {
  if (!isAcademicYearStated(academicYear)) return false;
  const match = YEAR_PATTERN.exec(academicYear.trim());
  if (!match) return false;
  const start = Number(match[1]);
  if (!Number.isFinite(start)) return false;
  return start < currentAcademicStartYear(now);
}

export function isVerificationStale(lastVerified: string, now: Date, months = 6): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(lastVerified.trim());
  if (!match) return false;
  const verified = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  if (Number.isNaN(verified.getTime())) return false;
  const threshold = new Date(verified.getTime());
  threshold.setUTCMonth(threshold.getUTCMonth() + months);
  return now.getTime() > threshold.getTime();
}

export function isRecordStale(
  programme: Pick<ProgrammeFee, "academicYear" | "lastVerified">,
  now = new Date(),
): boolean {
  return isPastAcademicYear(programme.academicYear, now) || isVerificationStale(programme.lastVerified, now);
}

export function toggleSelection(
  selected: readonly string[],
  slug: string,
  max = COMPARISON_LIMIT,
): { selected: string[]; limited: boolean } {
  if (selected.includes(slug)) {
    return { selected: selected.filter((item) => item !== slug), limited: false };
  }
  if (selected.length >= max) {
    return { selected: [...selected], limited: true };
  }
  return { selected: [...selected, slug], limited: false };
}

export function selectedInstitutions(slugs: readonly string[]): Institution[] {
  return slugs.flatMap((slug) => {
    const institution = institutions.find((item) => item.slug === slug);
    return institution ? [institution] : [];
  });
}

/**
 * Side-by-side columns stay in the order the visitor selected.
 * A basis group is omitted when nobody in the selection has a matching programme.
 * Empty columns remain so a missing basis is visible rather than implied equivalent.
 */
export function buildComparison(
  selected: readonly Institution[],
  filters: FeeFilters,
): ComparisonGroup[] {
  return FEE_BASIS_ORDER.flatMap((basis) => {
    const columns = selected.map((institution) => ({
      institution,
      programmes: institution.programmes.filter(
        (programme) =>
          programme.feeBasis === basis && programmeMatches(institution, programme, filters),
      ),
    }));
    if (columns.every((column) => column.programmes.length === 0)) return [];
    return [{ basis, columns }];
  });
}

export function correctionHref(input: {
  institutionName: string;
  feesPageUrl: string;
  listingUrl: string;
  messageTemplate: string;
}): string {
  const message = input.messageTemplate.replaceAll("{listing}", input.listingUrl);
  const params = new URLSearchParams();
  params.set("institution", input.institutionName);
  params.set("website", input.feesPageUrl);
  params.set("message", message);
  return `/?${params.toString()}#contact`;
}

export function listingUrl(slug: string): string {
  return `${SITE_URL}/fees/${slug}`;
}

function publishedProgrammes(institution: Institution): ProgrammeFee[] {
  return institution.programmes.filter(
    (programme) => programme.feeBasis !== "not-published" && programme.feeAmountAed != null,
  );
}

export function institutionTitleModel(institution: Institution): InstitutionTitleModel {
  const published = publishedProgrammes(institution);
  if (published.length === 0) {
    return { kind: "unpublished", year: null, basis: null };
  }

  const bases = [...new Set(published.map((programme) => programme.feeBasis))].filter(
    (basis): basis is Exclude<FeeBasis, "not-published"> => basis !== "not-published",
  );
  const yearValues = published.map((programme) => programme.academicYear.trim());
  const uniqueYears = [...new Set(yearValues)];
  const year =
    yearValues.every((value) => isAcademicYearStated(value)) && uniqueYears.length === 1
      ? (uniqueYears[0] ?? null)
      : null;

  if (bases.length === 1 && bases[0]) {
    return { kind: "single", year, basis: bases[0] };
  }
  return { kind: "mixed", year, basis: null };
}

export function publishedCount(institution: Institution): number {
  return publishedProgrammes(institution).length;
}

export function displayAcademicYear(value: string): string {
  return isAcademicYearStated(value) ? value.trim() : ACADEMIC_YEAR_NOT_STATED;
}
