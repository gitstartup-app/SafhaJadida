"use client";

import Link from "next/link";
import type { Institution } from "@/data/institutions";
import { useLocale } from "@/context/LocaleContext";
import { ProgrammeTable, CorrectionLink, institutionName, otherInstitutionName, sourceHost } from "@/components/fees/feeDisplay";
import { usePageMeta } from "@/components/fees/usePageMeta";
import {
  collectMatches,
  EMPTY_FILTERS,
  formatVerifiedDate,
  groupMatchesByBasis,
  institutionTitleModel,
} from "@/lib/fees/model";
import { SITE_NAME, SITE_NAME_AR } from "@/lib/site";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import {
  localizedInstitutionDescription,
  localizedInstitutionTitle,
} from "@/lib/fees/seo";

export function InstitutionDetailView({ institution }: { institution: Institution }) {
  const { locale, dict } = useLocale();
  const copy = dict.fees;
  const name = institutionName(institution, locale);
  const other = otherInstitutionName(institution, locale);
  const emirate = copy.emirates[institution.emirate];
  const model = institutionTitleModel(institution);
  const basisSummary =
    model.kind === "single" && model.basis ? copy.meta.basisInTitle[model.basis] : copy.meta.mixedBasisSummary;
  const verified = formatVerifiedDate(institution.programmes[0]?.lastVerified ?? "", locale);
  const title = localizedInstitutionTitle(institution, copy.meta, name);
  const description = localizedInstitutionDescription(
    institution,
    copy.meta,
    emirate,
    verified,
    basisSummary,
    name,
  );

  usePageMeta(`${title} | ${locale === "ar" ? SITE_NAME_AR : SITE_NAME}`, description);

  const groups = groupMatchesByBasis(collectMatches([institution], EMPTY_FILTERS));
  const sameSource = institution.feesPageUrl === institution.website;
  const campuses = [
    ...new Set(
      institution.programmes
        .map((programme) => (locale === "ar" ? programme.campusAr ?? programme.campus : programme.campus))
        .filter((campus): campus is string => Boolean(campus)),
    ),
  ];

  return (
    <article>
      <header id="top" data-folio="FI" data-surface="light" className="border-b border-[var(--color-rule-light)]">
        <div className="folio-container py-8 sm:py-12">
          <Breadcrumbs
            label={copy.institution.breadcrumbLabel}
            items={[
              { name: copy.institution.breadcrumbHome, href: "/" },
              { name: copy.navLabel, href: "/fees" },
              { name },
            ]}
          />
          <p className="type-micro mt-5 text-[var(--color-teal)]">{copy.detail.eyebrow}</p>
          <h1 className="type-display-lg mt-3 max-w-[14em] text-balance">{name}</h1>
          <p className="mt-3 text-[0.84rem] font-semibold text-[var(--color-gold)]">
            {locale === "ar" ? copy.detail.englishName : copy.detail.arabicName}
          </p>
          <p
            lang={locale === "ar" ? "en" : "ar"}
            dir={locale === "ar" ? "ltr" : "rtl"}
            className="mt-1 max-w-[24em] text-[1.35rem] leading-snug text-[var(--color-ink-secondary)]"
            style={{ fontFamily: locale === "ar" ? "var(--font-en-sans)" : "var(--font-ar-display)" }}
          >
            {other}
          </p>
          <p className="mt-4 text-[0.95rem] font-medium">{emirate}</p>
          {campuses.length === 1 ? (
            <p className="mt-1 text-[0.9rem] text-[var(--color-ink-secondary)]">
              {copy.figure.campus}: {campuses[0]}
            </p>
          ) : null}
          <dl className="mt-6 flex flex-col gap-3 border-t border-[var(--color-rule-light)] pt-5 text-[0.95rem] sm:flex-row sm:flex-wrap sm:gap-x-8">
            <div>
              <dt className="type-micro text-[var(--color-teal)]">{copy.institution.website}</dt>
              <dd className="mt-1">
                <a
                  href={institution.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[var(--color-teal)] underline decoration-[var(--color-rule-strong)] underline-offset-4"
                >
                  <bdi dir="ltr">{sourceHost(institution.website)}</bdi>
                  <span className="sr-only"> ({copy.figure.opensNewTab})</span>
                </a>
              </dd>
            </div>
            {sameSource ? null : (
              <div>
                <dt className="type-micro text-[var(--color-teal)]">{copy.institution.feesPage}</dt>
                <dd className="mt-1">
                  <a
                    href={institution.feesPageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[var(--color-teal)] underline decoration-[var(--color-rule-strong)] underline-offset-4"
                  >
                    <bdi dir="ltr">{sourceHost(institution.feesPageUrl)}</bdi>
                    <span className="sr-only"> ({copy.figure.opensNewTab})</span>
                  </a>
                </dd>
              </div>
            )}
            <div>
              <dt className="type-micro text-[var(--color-teal)]">{copy.compare.fieldVerified}</dt>
              <dd className="mt-1">{copy.figure.verified.replaceAll("{date}", verified)}</dd>
            </div>
          </dl>
        </div>
      </header>

      <section aria-labelledby="institution-programmes" className="bg-[var(--color-paper)]">
        <div className="folio-container py-8 sm:py-10">
          <h2 id="institution-programmes" className="type-heading-md">
            {copy.institution.programmesHeading}
          </h2>
          <p className="mt-3 text-[0.8rem] text-[var(--color-ink-muted)] md:sr-only">{copy.filters.scrollHint}</p>
          <div className="mt-6 flex flex-col gap-10">
            {groups.map((group) => (
              <section key={group.basis} aria-labelledby={`detail-${group.basis}`}>
                <h3 id={`detail-${group.basis}`} className="text-[1.2rem] font-medium">
                  {copy.basis[group.basis]}
                </h3>
                <p className="mt-2 max-w-[68ch] text-[0.92rem] text-[var(--color-ink-secondary)]">
                  {copy.basisGroupNote[group.basis]}
                </p>
                <div className="mt-4">
                  {group.institutions[0] ? (
                    <ProgrammeTable
                      programmes={group.institutions[0].programmes}
                      caption={copy.institution.tableCaption.replaceAll("{name}", name)}
                      locale={locale}
                      copy={copy}
                    />
                  ) : null}
                </div>
              </section>
            ))}
          </div>
          <div className="mt-8">
            <CorrectionLink institution={institution} locale={locale} copy={copy} />
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--color-rule-light)] bg-[var(--color-paper-recessed)]">
        <div className="folio-container py-8 sm:py-10">
          <p className="max-w-[72ch] text-[0.98rem] leading-relaxed">{copy.disclaimer.lead}</p>
          <p className="mt-4">
            <Link
              href={copy.hero.guideHref}
              className="text-[0.95rem] font-medium text-[var(--color-teal)] underline decoration-[var(--color-rule-strong)] underline-offset-4"
            >
              {copy.disclaimer.guide}
            </Link>
          </p>
          <p className="mt-4 max-w-[72ch] text-[0.9rem] font-medium">{copy.disclaimer.affiliation}</p>
        </div>
      </section>
    </article>
  );
}
