import { institutions, type Institution } from "@/data/institutions";
import type { FeesDictionary } from "@/i18n/types";
import { ar } from "@/i18n/ar";
import { en } from "@/i18n/en";
import {
  formatCount,
  formatVerifiedDate,
  institutionTitleModel,
  publishedCount,
  type InstitutionTitleModel,
} from "@/lib/fees/model";
import { breadcrumbList } from "@/lib/seo/jsonLd";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";
import type { Metadata } from "next";

const feesMeta = en.fees.meta;

function basisPhrase(model: InstitutionTitleModel, meta: FeesDictionary["meta"]): string {
  if (!model.basis) return "";
  return meta.basisInTitle[model.basis];
}

function programmeCountLabel(template: string, count: number): string {
  if (/[\u0600-\u06FF]/.test(template)) {
    return formatCount("ar", count, ar.fees.counts.programmes);
  }
  return String(count);
}

export function localizedInstitutionTitle(
  institution: Institution,
  meta: FeesDictionary["meta"],
  displayName = institution.nameEn,
): string {
  const model = institutionTitleModel(institution);
  const name = displayName;
  if (model.kind === "unpublished") {
    return meta.institutionTitleUnpublished.replaceAll("{name}", name);
  }
  const basis = basisPhrase(model, meta);
  if (model.kind === "single" && model.year && model.basis) {
    return meta.institutionTitleSingleYear
      .replaceAll("{name}", name)
      .replaceAll("{year}", model.year)
      .replaceAll("{basis}", basis);
  }
  if (model.kind === "single") {
    return meta.institutionTitleSingle
      .replaceAll("{name}", name)
      .replaceAll("{basis}", basis);
  }
  if (model.year) {
    return meta.institutionTitleMixedYear
      .replaceAll("{name}", name)
      .replaceAll("{year}", model.year);
  }
  return meta.institutionTitleMixed.replaceAll("{name}", name);
}

export function localizedInstitutionDescription(
  institution: Institution,
  meta: FeesDictionary["meta"],
  emirateLabel: string,
  verifiedDate: string,
  basisSummary: string,
  displayName = institution.nameEn,
): string {
  const model = institutionTitleModel(institution);
  if (model.kind === "unpublished") {
    return meta.institutionDescriptionUnpublished
      .replaceAll("{name}", displayName)
      .replaceAll("{emirate}", emirateLabel)
      .replaceAll("{date}", verifiedDate);
  }
  return meta.institutionDescription
    .replaceAll("{name}", displayName)
    .replaceAll("{emirate}", emirateLabel)
    .replaceAll("{count}", programmeCountLabel(meta.institutionDescription, publishedCount(institution)))
    .replaceAll("{basis}", basisSummary)
    .replaceAll("{date}", verifiedDate);
}

function absolute(path: string): string {
  return absoluteUrl(path);
}

export function buildFeesIndexMetadata(): Metadata {
  const path = "/fees";
  const title = feesMeta.indexTitle;
  const description = feesMeta.indexDescription;
  const fullTitle = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_AE",
      url: path,
      siteName: `${SITE_NAME} (صفحة جديدة)`,
      title: fullTitle,
      description,
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description,
    },
  };
}

export function buildInstitutionMetadata(institution: Institution): Metadata {
  const path = `/fees/${institution.slug}`;
  const title = localizedInstitutionTitle(institution, feesMeta);
  const verified = formatVerifiedDate(institution.programmes[0]?.lastVerified ?? "", "en");
  const model = institutionTitleModel(institution);
  const basisSummary =
    model.kind === "single" && model.basis
      ? feesMeta.basisInTitle[model.basis]
      : feesMeta.mixedBasisSummary;
  const description = localizedInstitutionDescription(
    institution,
    feesMeta,
    institution.emirate,
    verified,
    basisSummary,
  );
  const fullTitle = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_AE",
      url: path,
      siteName: `${SITE_NAME} (صفحة جديدة)`,
      title: fullTitle,
      description,
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description,
    },
  };
}

export function feesItemListJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: feesMeta.indexTitle,
    description: feesMeta.indexDescription,
    numberOfItems: institutions.length,
    itemListElement: institutions.map((institution, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: institution.nameEn,
      url: absolute(`/fees/${institution.slug}`),
    })),
  };
}

export function institutionJsonLd(institution: Institution) {
  const path = `/fees/${institution.slug}`;
  const pageUrl = absolute(path);
  const collegeId = `${pageUrl}#college`;
  const metadata = buildInstitutionMetadata(institution);
  const description = typeof metadata.description === "string" ? metadata.description : "";
  const title = localizedInstitutionTitle(institution, feesMeta);
  const modified = institution.programmes[0]?.lastVerified;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollegeOrUniversity",
        "@id": collegeId,
        name: institution.nameEn,
        alternateName: institution.nameAr,
        url: institution.website,
        address: {
          "@type": "PostalAddress",
          addressLocality: institution.emirate,
          addressCountry: "AE",
        },
      },
      {
        "@type": "WebPage",
        "@id": pageUrl,
        url: pageUrl,
        name: `${title} | ${SITE_NAME}`,
        description,
        inLanguage: "en",
        ...(modified ? { dateModified: modified } : {}),
        about: { "@id": collegeId },
        isPartOf: { "@id": `${SITE_URL}/#organization` },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      breadcrumbList(`${pageUrl}#breadcrumb`, [
        { name: en.fees.institution.breadcrumbHome, url: absoluteUrl("/") },
        { name: en.fees.navLabel, url: absoluteUrl("/fees") },
        { name: institution.nameEn, url: pageUrl },
      ]),
    ],
  };
}
