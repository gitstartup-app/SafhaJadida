"use client";

import type { Institution, ProgrammeFee } from "@/data/institutions";
import type { FeesDictionary } from "@/i18n/types";
import type { Locale } from "@/i18n";
import { IsolateLatin } from "@/components/blog/IsolateLatin";
import {
  correctionHref,
  formatAed,
  formatVerifiedDate,
  isAcademicYearStated,
  isRecordStale,
  listingUrl,
  programmeEstimate,
  publishedAmount,
} from "@/lib/fees/model";

export function institutionName(institution: Institution, locale: Locale): string {
  return locale === "ar" ? institution.nameAr : institution.nameEn;
}

export function otherInstitutionName(institution: Institution, locale: Locale): string {
  return locale === "ar" ? institution.nameEn : institution.nameAr;
}

export function SecondaryInstitutionName({ name, locale }: { name: string; locale: Locale }) {
  const lang = locale === "ar" ? "en" : "ar";
  return (
    <p className="mt-1 text-start text-[0.84rem] font-normal leading-snug text-[var(--color-ink-muted)]">
      <bdi
        lang={lang}
        dir={lang === "ar" ? "rtl" : "ltr"}
        style={{ fontFamily: lang === "ar" ? "var(--font-ar-sans)" : "var(--font-en-sans)" }}
      >
        {name}
      </bdi>
    </p>
  );
}

export function programmeLabel(programme: ProgrammeFee, locale: Locale): {
  primary: string;
  secondary: string | null;
} {
  if (locale === "ar" && programme.programmeAr) {
    return { primary: programme.programmeAr, secondary: programme.programme };
  }
  return { primary: programme.programme, secondary: null };
}

export function campusLabel(programme: ProgrammeFee, locale: Locale): string | null {
  if (locale === "ar") return programme.campusAr ?? programme.campus ?? null;
  return programme.campus ?? null;
}

export function feeNoteFor(programme: ProgrammeFee, locale: Locale): string | null {
  if (locale === "ar") return programme.feeNoteAr ?? programme.feeNote ?? null;
  return programme.feeNote ?? null;
}

export function levelText(programme: ProgrammeFee, copy: FeesDictionary): string {
  const levels = [programme.level, ...(programme.additionalLevels ?? [])];
  return levels.map((level) => copy.levels[level]).join(" · ");
}

export function yearText(value: string, copy: FeesDictionary): string {
  return isAcademicYearStated(value) ? value.trim() : copy.figure.notStated;
}

export function sourceHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function FeeBar({
  programme,
  scaleMax,
}: {
  programme: ProgrammeFee;
  scaleMax: number | null;
}) {
  const amount = publishedAmount(programme);
  if (amount == null || scaleMax == null || scaleMax <= 0) {
    return <div aria-hidden="true" className="fee-bar-track fee-bar-unpublished mt-2 w-full max-w-[14rem]" />;
  }
  const width = Math.min(100, Math.max((amount / scaleMax) * 100, 3));
  return (
    <div aria-hidden="true" className="fee-bar-track mt-2 w-full max-w-[14rem]">
      <div className="fee-bar-fill fee-bar-fill-published" style={{ width: `${width}%` }} />
    </div>
  );
}

export function DisplayedFeeAmount({
  amount,
  copy,
  className = "",
}: {
  amount: number;
  copy: FeesDictionary;
  className?: string;
}) {
  const formatted = formatAed(amount);
  const template = copy.figure.amountDisplay;
  if (template.includes("AED")) {
    return (
      <bdi dir="ltr" className={`tabular-nums-strict ${className}`.trim()} style={{ fontFamily: "var(--font-en-sans)" }}>
        {template.replaceAll("{amount}", formatted)}
      </bdi>
    );
  }

  const [, suffix = ""] = template.split("{amount}");
  return (
    <span className={`inline-flex items-baseline gap-1.5 ${className}`.trim()}>
      <bdi dir="ltr" className="tabular-nums-strict" style={{ fontFamily: "var(--font-en-sans)" }}>
        {formatted}
      </bdi>
      <span>{suffix.trim()}</span>
    </span>
  );
}

export function FeeAmount({
  programme,
  copy,
  scaleMax = null,
}: {
  programme: ProgrammeFee;
  copy: FeesDictionary;
  scaleMax?: number | null;
}) {
  if (programme.feeAmountAed == null || programme.feeBasis === "not-published") {
    return (
      <div>
        <p className="max-w-[34ch] border-s-2 border-dashed border-[var(--color-ink)] ps-3 text-[0.98rem] font-medium leading-snug text-[var(--color-ink)]">
          {copy.figure.unpublished}
        </p>
        <FeeBar programme={programme} scaleMax={null} />
      </div>
    );
  }

  const estimate = programmeEstimate(programme);

  return (
    <div className="flex flex-col items-start gap-2">
      <p className="flex w-full justify-start">
        <span className="inline-flex items-baseline gap-1.5 text-[1.35rem] font-medium leading-none text-[var(--color-ink)]">
          <DisplayedFeeAmount amount={programme.feeAmountAed} copy={copy} />
          <span className="text-[0.92rem] font-normal text-[var(--color-ink-secondary)]">
            / {copy.basisShort[programme.feeBasis]}
          </span>
        </span>
      </p>
      <FeeBar programme={programme} scaleMax={scaleMax} />
      {estimate ? (
        <div className="fee-estimate max-w-[46ch] text-[0.84rem] leading-relaxed text-[var(--color-ink-secondary)]">
          <p>
            <IsolateLatin
              enabled={/[\u0600-\u06FF]/.test(copy.figure.estimate)}
              text={copy.figure.estimate
                .replaceAll("{total}", formatAed(estimate.total))
                .replaceAll("{rate}", formatAed(estimate.rate))
                .replaceAll("{credits}", String(estimate.credits))}
            />
          </p>
          <p className="mt-1">
            <IsolateLatin
              enabled={/[\u0600-\u06FF]/.test(copy.figure.estimateCaveat)}
              text={copy.figure.estimateCaveat.replaceAll("{vat}", copy.vat[programme.vat])}
            />
          </p>
        </div>
      ) : null}
    </div>
  );
}

export function StaleMark({
  programme,
  copy,
}: {
  programme: ProgrammeFee;
  copy: FeesDictionary;
}) {
  if (!isRecordStale(programme)) return null;
  return (
    <p className="mt-2 inline-flex max-w-full bg-[var(--color-signal-warning-tint)] px-2 py-1 text-[0.78rem] font-semibold leading-snug text-[#6b4e12]">
      {copy.figure.stale}
    </p>
  );
}

export function NoteText({ note }: { note: string }) {
  const arabic = /[\u0600-\u06FF]/.test(note);
  const latin = /[A-Za-z]/.test(note);
  if (latin && !arabic) {
    return (
      <bdi dir="ltr" lang="en">
        {note}
      </bdi>
    );
  }
  if (latin && arabic) {
    return <IsolateLatin text={note} enabled />;
  }
  return <bdi>{note}</bdi>;
}

export function FeeNote({
  programme,
  copy,
  locale,
}: {
  programme: ProgrammeFee;
  copy: FeesDictionary;
  locale: Locale;
}) {
  const note = feeNoteFor(programme, locale);
  if (!note) return null;
  return (
    <p className="mt-2 max-w-[42ch] border-s border-[var(--color-gold)] ps-2.5 text-[0.84rem] leading-relaxed text-[var(--color-ink-secondary)]">
      <span className="font-semibold text-[var(--color-ink)]">{copy.figure.note}. </span>
      <NoteText note={note} />
    </p>
  );
}

export function SourceLink({
  url,
  copy,
}: {
  url: string;
  copy: FeesDictionary;
}) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 max-w-full items-center text-[0.875rem] font-medium text-[var(--color-teal)] underline decoration-[var(--color-rule-strong)] underline-offset-4 hover:decoration-[var(--color-teal)]"
    >
      <span className="sr-only">{copy.figure.source}: </span>
      <bdi dir="ltr">{sourceHost(url)}</bdi>
      <span className="sr-only"> ({copy.figure.opensNewTab})</span>
    </a>
  );
}

export function CorrectionLink({
  institution,
  locale,
  copy,
}: {
  institution: Institution;
  locale: Locale;
  copy: FeesDictionary;
}) {
  const href = correctionHref({
    institutionName: institutionName(institution, locale),
    feesPageUrl: institution.feesPageUrl,
    listingUrl: listingUrl(institution.slug),
    messageTemplate: copy.institution.correctionMessage,
  });

  return (
    <a
      href={href}
      className="inline-flex min-h-11 items-center text-[0.875rem] font-medium text-[var(--color-ink)] underline decoration-[var(--color-gold)] decoration-1 underline-offset-[5px] hover:text-[var(--color-teal)]"
    >
      {copy.institution.correction}
    </a>
  );
}

export function verifiedLabel(programme: ProgrammeFee, locale: Locale, copy: FeesDictionary): string {
  return copy.figure.verified.replaceAll("{date}", formatVerifiedDate(programme.lastVerified, locale));
}

interface ProgrammeTableProps {
  programmes: ProgrammeFee[];
  caption: string;
  locale: Locale;
  copy: FeesDictionary;
  scrollHint?: string;
  scaleMax?: number | null;
}

export function ProgrammeTable({
  programmes,
  caption,
  locale,
  copy,
  scrollHint,
  scaleMax = null,
}: ProgrammeTableProps) {
  return (
    <div>
      {scrollHint ? (
        <p className="mb-2 text-[0.8rem] text-[var(--color-ink-muted)] md:hidden">{scrollHint}</p>
      ) : null}
      <div tabIndex={0} role="region" aria-label={caption} className="fees-scroll">
        <table className="w-full min-w-[760px] border-separate border-spacing-0 text-start">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="text-[0.75rem] font-semibold text-[var(--color-teal)]">
              <th scope="col" className="fees-sticky-start border-b border-[var(--color-rule-strong)] px-3 py-2 text-start">
                {copy.compare.fieldProgramme}
              </th>
              <th scope="col" className="border-b border-[var(--color-rule-strong)] px-3 py-2 text-start">
                {copy.compare.fieldTuition}
              </th>
              <th scope="col" className="border-b border-[var(--color-rule-strong)] px-3 py-2 text-start">
                {copy.compare.fieldVat}
              </th>
              <th scope="col" className="border-b border-[var(--color-rule-strong)] px-3 py-2 text-start">
                {copy.compare.fieldYear}
              </th>
              <th scope="col" className="border-b border-[var(--color-rule-strong)] px-3 py-2 text-start">
                {copy.compare.fieldCredits}
              </th>
              <th scope="col" className="border-b border-[var(--color-rule-strong)] px-3 py-2 text-start">
                {copy.compare.fieldSource}
              </th>
            </tr>
          </thead>
          <tbody>
            {programmes.map((programme, index) => {
              const names = programmeLabel(programme, locale);
              const campus = campusLabel(programme, locale);
              return (
                <tr key={`${programme.programme}-${programme.feeBasis}-${index}`} className="align-top">
                  <th scope="row" className="fees-sticky-start border-b border-[var(--color-rule-light)] px-3 py-4 text-start font-medium">
                    <span
                      className="block text-[0.98rem] text-[var(--color-ink)]"
                      {...(names.secondary ? {} : { dir: "ltr" as const, lang: "en" })}
                    >
                      <IsolateLatin text={names.primary} enabled={locale === "ar" && Boolean(names.secondary)} />
                    </span>
                    {names.secondary ? (
                      <span
                        lang="en"
                        dir="ltr"
                        className="mt-1 block text-[0.8rem] font-normal text-[var(--color-ink-secondary)]"
                        style={{ fontFamily: "var(--font-en-sans)" }}
                      >
                        {names.secondary}
                      </span>
                    ) : null}
                    <span className="mt-1 block text-[0.78rem] font-semibold text-[var(--color-teal)]">
                      {levelText(programme, copy)}
                    </span>
                    {campus ? (
                      <span className="mt-1 block text-[0.78rem] font-normal text-[var(--color-ink-muted)]">
                        {copy.figure.campus}: {campus}
                      </span>
                    ) : null}
                  </th>
                  <td className="border-b border-[var(--color-rule-light)] px-3 py-4">
                    <FeeAmount programme={programme} copy={copy} scaleMax={scaleMax} />
                    <p className="mt-2 text-[0.84rem] text-[var(--color-ink-secondary)]">
                      {copy.basis[programme.feeBasis]}
                    </p>
                    <FeeNote programme={programme} copy={copy} locale={locale} />
                  </td>
                  <td className="border-b border-[var(--color-rule-light)] px-3 py-4 text-[0.9rem]">
                    {copy.vat[programme.vat]}
                  </td>
                  <td className="border-b border-[var(--color-rule-light)] px-3 py-4 text-[0.9rem]">
                    <bdi dir="ltr" className="tabular-nums-strict">
                      {yearText(programme.academicYear, copy)}
                    </bdi>
                    <StaleMark programme={programme} copy={copy} />
                  </td>
                  <td className="border-b border-[var(--color-rule-light)] px-3 py-4 text-[0.9rem]">
                    {programme.totalCredits != null ? (
                      <bdi dir="ltr" className="tabular-nums-strict">
                        {programme.totalCredits}
                      </bdi>
                    ) : (
                      copy.figure.creditsMissing
                    )}
                  </td>
                  <td className="border-b border-[var(--color-rule-light)] px-3 py-4">
                    <SourceLink url={programme.sourceUrl} copy={copy} />
                    <p className="mt-2 text-[0.78rem] text-[var(--color-ink-muted)]">
                      {verifiedLabel(programme, locale, copy)}
                    </p>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
