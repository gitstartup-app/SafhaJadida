import { institutions, getInstitution, DATASET_LAST_VERIFIED, type Institution, type ProgrammeFee } from "@/data/institutions";
import { ar } from "@/i18n/ar";
import { en } from "@/i18n/en";
import {
  buildComparison,
  collectMatches,
  correctionHref,
  countInstitutions,
  EMPTY_FILTERS,
  formatAed,
  formatCount,
  groupMatchesByBasis,
  isRecordStale,
  levelHeadlines,
  listingUrl,
  programmeEstimate,
  registerCounts,
  toggleSelection,
} from "@/lib/fees/model";
import { feesItemListJsonLd, institutionJsonLd, localizedInstitutionTitle } from "@/lib/fees/seo";
import { SITE_URL } from "@/lib/site";
import { describe, expect, it } from "vitest";

const NOW = new Date("2026-12-17T12:00:00Z");

const expectedFigures: Array<[string, string, number | null, string, string, string]> = [
  ["liwa-university", "Business Diploma & Bachelor", 1230, "per-credit-hour", "excluded", "2026/27"],
  ["liwa-university", "Engineering & Computing / IT", 1320, "per-credit-hour", "excluded", "2026/27"],
  ["liwa-university", "Engineering Bachelor", 1660, "per-credit-hour", "excluded", "2026/27"],
  ["liwa-university", "Business Master's", 2500, "per-credit-hour", "excluded", "2026/27"],
  ["abu-dhabi-university", "Business Undergraduate", 1800, "per-credit-hour", "excluded", "2026/27"],
  ["abu-dhabi-university", "Engineering & Computing Undergraduate", 2000, "per-credit-hour", "excluded", "2026/27"],
  ["abu-dhabi-university", "MBA", 2940, "per-credit-hour", "excluded", "2026/27"],
  ["al-ain-university", "College of Business Undergraduate", 1400, "per-credit-hour", "not-stated", "not stated"],
  ["al-ain-university", "BSc Computer Science", 1500, "per-credit-hour", "not-stated", "not stated"],
  ["al-ain-university", "MBA", 2500, "per-credit-hour", "not-stated", "not stated"],
  ["abu-dhabi-school-of-management", "BSc Management", 1464, "per-credit-hour", "not-stated", "2026/27"],
  ["abu-dhabi-school-of-management", "MBA", 3667, "per-credit-hour", "not-stated", "2026/27"],
  ["abu-dhabi-school-of-management", "MSc Business Analytics", 3056, "per-credit-hour", "not-stated", "2026/27"],
  ["university-of-dubai", "BBA / BS", null, "not-published", "not-stated", "not stated"],
  ["university-of-dubai", "MBA", null, "not-published", "not-stated", "not stated"],
  ["american-university-in-the-emirates", "Business core courses", 1694, "per-credit-hour", "included", "not stated"],
  ["american-university-in-the-emirates", "Engineering & Technology core courses", 1906, "per-credit-hour", "included", "not stated"],
  ["american-university-in-the-emirates", "BSc Computer Science – Digital Forensics", 57330, "per-year", "included", "2025/26"],
  ["british-university-in-dubai", "BSc Business Management", 56250, "per-year", "excluded", "not stated"],
  ["british-university-in-dubai", "BSc Computer Science (AI / Cybersecurity)", 56250, "per-year", "excluded", "not stated"],
  ["british-university-in-dubai", "MBA", 85000, "programme-total", "excluded", "not stated"],
  ["westford-university-college", "BA Business Management", null, "not-published", "not-stated", "not stated"],
  ["westford-university-college", "MBA", null, "not-published", "not-stated", "not stated"],
  ["jumeira-university", "BBA", 1650, "per-credit-hour", "not-stated", "not stated"],
  ["jumeira-university", "Computer Science", 1800, "per-credit-hour", "not-stated", "not stated"],
  ["dubai-medical-university", "Doctor of Medicine (MD)", 126000, "per-year", "included", "2026/27"],
  ["dubai-medical-university", "MHPE (Master/Diploma)", 52500, "per-year", "included", "not stated"],
];

describe("tuition register", () => {
  it("keeps the ten supplied institutions and their published figures", () => {
    expect(institutions).toHaveLength(10);
    const actual = institutions.flatMap((institution) =>
      institution.programmes.map(
        (programme) =>
          [
            institution.slug,
            programme.programme,
            programme.feeAmountAed,
            programme.feeBasis,
            programme.vat,
            programme.academicYear,
          ] as const,
      ),
    );
    expect(actual).toEqual(expectedFigures);
  });

  it("never stores a missing fee as zero and keeps source dates", () => {
    for (const institution of institutions) {
      expect(institution.website.startsWith("https://")).toBe(true);
      expect(institution.feesPageUrl.startsWith("https://")).toBe(true);
      expect(institution.nameAr.trim().length).toBeGreaterThan(0);
      for (const programme of institution.programmes) {
        expect(programme.feeAmountAed).not.toBe(0);
        expect(programme.lastVerified).toBe(DATASET_LAST_VERIFIED);
        expect(programme.sourceUrl.startsWith("https://")).toBe(true);
        expect(programme.programmeAr?.trim().length).toBeGreaterThan(0);
        if (programme.feeNote) {
          expect(programme.feeNoteAr?.trim().length).toBeGreaterThan(0);
          expect(programme.feeNoteAr).not.toBe(programme.feeNote);
        }
        if (programme.feeAmountAed == null) {
          expect(programme.feeBasis).toBe("not-published");
        } else {
          expect(programme.feeBasis).not.toBe("not-published");
        }
      }
    }
  });

  it("preserves the official source URLs that differ inside an institution", () => {
    const aue = getInstitution("american-university-in-the-emirates");
    const buid = getInstitution("british-university-in-dubai");
    expect(aue?.programmes[2]?.sourceUrl).toBe(
      "https://aue.ae/bachelor-of-science-in-computer-science-digital-forensics/",
    );
    expect(buid?.programmes[2]?.sourceUrl).toBe("https://www.buid.ac.ae/programmes/postgraduate-fees/");
    expect(buid?.programmes[2]?.feeNote).toBe("AED 89,250 including VAT.");
    expect(getInstitution("abu-dhabi-school-of-management")?.programmes[1]?.totalCredits).toBe(30);
    expect(getInstitution("jumeira-university")?.programmes[0]?.totalCredits).toBe(120);
  });
});

describe("fee filters and comparison", () => {
  it("applies emirate, level, basis, and search together", () => {
    const matches = collectMatches(institutions, {
      emirate: "Dubai",
      level: "bachelor",
      basis: "all",
      query: "computer",
    });
    expect(matches.map((match) => match.programme.programme).sort()).toEqual([
      "BSc Computer Science (AI / Cybersecurity)",
      "BSc Computer Science – Digital Forensics",
      "Computer Science",
    ]);
    expect(countInstitutions(matches)).toBe(3);
  });

  it("keeps unpublished programmes visible and finds shared diploma rates", () => {
    const unpublished = collectMatches(institutions, {
      ...EMPTY_FILTERS,
      emirate: "Dubai",
      level: "master",
      basis: "not-published",
    });
    expect(unpublished.map((match) => `${match.institution.slug}:${match.programme.programme}`)).toEqual([
      "university-of-dubai:MBA",
      "westford-university-college:MBA",
    ]);
    expect(unpublished.every((match) => match.programme.feeAmountAed == null)).toBe(true);

    const diplomas = collectMatches(institutions, { ...EMPTY_FILTERS, level: "diploma" });
    expect(diplomas.map((match) => match.programme.programme)).toEqual([
      "Business Diploma & Bachelor",
      "MHPE (Master/Diploma)",
    ]);
    expect(collectMatches(institutions, { ...EMPTY_FILTERS, level: "phd" })).toHaveLength(0);
  });

  it("sorts amounts only inside one fee basis", () => {
    const groups = groupMatchesByBasis(collectMatches(institutions, EMPTY_FILTERS));
    const byBasis = Object.fromEntries(groups.map((group) => [group.basis, group.institutions.map((item) => item.institution.slug)]));
    expect(byBasis["per-credit-hour"]).toEqual([
      "liwa-university",
      "al-ain-university",
      "abu-dhabi-school-of-management",
      "jumeira-university",
      "american-university-in-the-emirates",
      "abu-dhabi-university",
    ]);
    expect(byBasis["per-year"]).toEqual([
      "dubai-medical-university",
      "british-university-in-dubai",
      "american-university-in-the-emirates",
    ]);
    const perYear = groups.find((group) => group.basis === "per-year");
    const medical = perYear?.institutions.find((row) => row.institution.slug === "dubai-medical-university");
    expect(medical?.programmes.map((programme) => programme.feeAmountAed)).toEqual([52500, 126000]);
    expect(byBasis["programme-total"]).toEqual(["british-university-in-dubai"]);
    expect(byBasis["not-published"]).toEqual(["university-of-dubai", "westford-university-college"]);
    expect(groups.map((group) => group.basis)).not.toContain("per-3-credit-course");
  });

  it("sorts highest first inside each basis and never treats a missing fee as zero", () => {
    const groups = groupMatchesByBasis(collectMatches(institutions, EMPTY_FILTERS), "highest");
    const byBasis = Object.fromEntries(
      groups.map((group) => [group.basis, group.institutions.map((item) => item.institution.slug)]),
    );
    expect(byBasis["per-credit-hour"]).toEqual([
      "abu-dhabi-school-of-management",
      "abu-dhabi-university",
      "liwa-university",
      "al-ain-university",
      "american-university-in-the-emirates",
      "jumeira-university",
    ]);
    expect(byBasis["per-year"]).toEqual([
      "dubai-medical-university",
      "american-university-in-the-emirates",
      "british-university-in-dubai",
    ]);
    const medical = groups
      .find((group) => group.basis === "per-year")
      ?.institutions.find((row) => row.institution.slug === "dubai-medical-university");
    expect(medical?.programmes.map((programme) => programme.feeAmountAed)).toEqual([126000, 52500]);
    expect(byBasis["not-published"]).toEqual(["university-of-dubai", "westford-university-college"]);

    const synthetic = collectMatches(
      [
        feeInstitution("low", 40, "per-year"),
        feeInstitution("missing", null, "per-year"),
        feeInstitution("high", 100, "per-year"),
      ],
      EMPTY_FILTERS,
    );
    const ordered = groupMatchesByBasis(synthetic, "lowest")[0]?.institutions.map((row) => row.institution.slug);
    expect(ordered).toEqual(["low", "high", "missing"]);
    const reversed = groupMatchesByBasis(synthetic, "highest")[0]?.institutions.map((row) => row.institution.slug);
    expect(reversed).toEqual(["high", "low", "missing"]);
  });

  it("picks headline rates inside one basis and ignores estimates and unpublished rows", () => {
    const groups = groupMatchesByBasis(collectMatches(institutions, EMPTY_FILTERS));
    const credit = groups.find((group) => group.basis === "per-credit-hour");
    const liwa = credit?.institutions.find((row) => row.institution.slug === "liwa-university");
    const headlines = levelHeadlines(liwa?.programmes ?? []);
    expect(headlines.bachelor?.amount).toBe(1230);
    expect(headlines.bachelor?.programme.programme).toBe("Business Diploma & Bachelor");
    expect(headlines.master?.amount).toBe(2500);
    expect(headlines.bachelor?.vatDiffers).toBe(false);

    const yearly = groups.find((group) => group.basis === "per-year");
    const medical = yearly?.institutions.find((row) => row.institution.slug === "dubai-medical-university");
    const medicalHeadlines = levelHeadlines(medical?.programmes ?? []);
    expect(medicalHeadlines.bachelor?.amount).toBe(126000);
    expect(medicalHeadlines.master?.amount).toBe(52500);

    const unpublished = levelHeadlines(getInstitution("university-of-dubai")?.programmes ?? []);
    expect(unpublished.bachelor).toBeNull();
    expect(unpublished.master).toBeNull();

    const jumeira = credit?.institutions.find((row) => row.institution.slug === "jumeira-university");
    expect(jumeira?.programmes[0]?.feeAmountAed).toBe(1650);
    expect(programmeEstimate(jumeira!.programmes[0]!)?.total).toBe(198000);
    expect(credit?.institutions.map((row) => row.institution.slug).indexOf("jumeira-university")).toBe(3);
  });

  it("counts the register from the dataset and keeps one shared verification date", () => {
    expect(registerCounts()).toEqual({
      institutionCount: 10,
      programmeCount: 27,
      verifiedOn: DATASET_LAST_VERIFIED,
    });
    expect(en.fees.disclaimer.body).toBe(
      "Fees are published figures collected from each institution's official website and verified on 17 December 2026, shown on the basis each institution publishes (per credit hour, per year, or whole programme). Fees change — always confirm the current fee, VAT treatment, and any additional charges with the institution before applying. Safha Jadida is not affiliated with the institutions listed. If you represent an institution and a figure here is wrong or out of date, tell us and we will correct it.",
    );
    expect(en.fees.disclaimer.body.match(/Fees are published/g)).toHaveLength(1);
    expect(ar.fees.disclaimer.body).toContain("17 ديسمبر 2026");
    expect(ar.fees.disclaimer.body).toContain("صفحة جديدة غير تابعة للمؤسسات المدرجة");
    expect(ar.fees.hero.trustSentence).toBe("يرتبط كل رقم بمصدره الرسمي على موقع المؤسسة التعليمية.");
    expect(en.fees.platformBanner.body).toBe(
      "This is what structured facts look like — the admissions agent answers from data like this.",
    );
    expect(ar.fees.platformBanner.body).toBe(
      "هكذا تبدو الحقائق المنظمة — ومن بيانات كهذه يجيب وكيل القبول.",
    );
  });

  it("does not treat a credit-hour fee and a yearly fee as one ranking", () => {
    const liwa = getInstitution("liwa-university");
    const buid = getInstitution("british-university-in-dubai");
    expect(liwa && buid).toBeTruthy();
    if (!liwa || !buid) return;
    const groups = buildComparison([liwa, buid], EMPTY_FILTERS);
    expect(groups.map((group) => group.basis)).toEqual(["per-credit-hour", "per-year", "programme-total"]);
    const credit = groups[0];
    expect(credit?.columns[1]?.programmes).toEqual([]);
    expect(credit?.columns[0]?.programmes.every((programme) => programme.feeBasis === "per-credit-hour")).toBe(true);
    expect(groups.every((group) => group.columns.every((column) => column.programmes.every((programme) => programme.feeBasis === group.basis)))).toBe(true);
  });

  it("limits comparison to four institutions", () => {
    let selected: string[] = [];
    for (const institution of institutions.slice(0, 4)) {
      selected = toggleSelection(selected, institution.slug).selected;
    }
    const blocked = toggleSelection(selected, institutions[4]?.slug ?? "");
    expect(blocked.limited).toBe(true);
    expect(blocked.selected).toHaveLength(4);
    expect(toggleSelection(blocked.selected, selected[0] ?? "").selected).toHaveLength(3);
  });

  it("estimates only a published per-credit rate times published credits", () => {
    const jumeira = getInstitution("jumeira-university");
    const adsm = getInstitution("abu-dhabi-school-of-management");
    const buid = getInstitution("british-university-in-dubai");
    const dubai = getInstitution("university-of-dubai");
    expect(programmeEstimate(jumeira!.programmes[0]!)).toEqual({ total: 198000, rate: 1650, credits: 120 });
    expect(programmeEstimate(adsm!.programmes[1]!)).toEqual({ total: 110010, rate: 3667, credits: 30 });
    expect(programmeEstimate(adsm!.programmes[0]!)).toBeNull();
    expect(programmeEstimate(buid!.programmes[0]!)).toBeNull();
    expect(programmeEstimate(dubai!.programmes[0]!)).toBeNull();
  });
});

function feeInstitution(slug: string, amount: number | null, basis: ProgrammeFee["feeBasis"]): Institution {
  return {
    slug,
    nameEn: slug,
    nameAr: slug,
    emirate: "Dubai",
    website: "https://example.edu",
    feesPageUrl: "https://example.edu/fees",
    programmes: [
      {
        programme: slug,
        level: "bachelor",
        feeAmountAed: amount,
        feeBasis: basis,
        vat: "excluded",
        sourceUrl: "https://example.edu/fees",
        academicYear: "2026/27",
        lastVerified: DATASET_LAST_VERIFIED,
      },
    ],
  };
}

describe("staleness, titles, and correction links", () => {
  it("marks a past academic year without treating an unstated year as stale", () => {
    const forensics = getInstitution("american-university-in-the-emirates")?.programmes[2];
    const liwa = getInstitution("liwa-university")?.programmes[0];
    const alAin = getInstitution("al-ain-university")?.programmes[0];
    expect(forensics && isRecordStale(forensics, NOW)).toBe(true);
    expect(liwa && isRecordStale(liwa, NOW)).toBe(false);
    expect(alAin && isRecordStale(alAin, NOW)).toBe(false);
    expect(
      isRecordStale({ academicYear: "not stated", lastVerified: "2026-06-16" }, new Date("2026-12-17T00:00:00Z")),
    ).toBe(true);
    expect(
      isRecordStale({ academicYear: "not stated", lastVerified: "2026-06-17" }, new Date("2026-12-17T00:00:00Z")),
    ).toBe(false);
  });

  it("builds titles from the published basis without inventing a shared year", () => {
    expect(localizedInstitutionTitle(getInstitution("liwa-university")!, en.fees.meta)).toBe(
      "Liwa University tuition fees 2026/27 — per credit hour, verified",
    );
    expect(localizedInstitutionTitle(getInstitution("al-ain-university")!, en.fees.meta)).toBe(
      "Al Ain University tuition fees — per credit hour, verified",
    );
    expect(localizedInstitutionTitle(getInstitution("american-university-in-the-emirates")!, en.fees.meta)).toBe(
      "American University in the Emirates tuition fees — published fees, verified",
    );
    expect(localizedInstitutionTitle(getInstitution("university-of-dubai")!, en.fees.meta)).toBe(
      "University of Dubai tuition fees — not published",
    );
    expect(localizedInstitutionTitle(getInstitution("dubai-medical-university")!, en.fees.meta)).toBe(
      "Dubai Medical University tuition fees — per year, verified",
    );
  });

  it("formats counts and currency without collapsing Arabic plurals", () => {
    expect(formatAed(1230)).toBe("1,230");
    expect(formatAed(56250)).toBe("56,250");
    expect(formatAed(110010)).toBe("110,010");
    expect(formatCount("ar", 1, ar.fees.counts.institutions)).toBe("جامعة واحدة");
    expect(formatCount("ar", 2, ar.fees.counts.institutions)).toBe("جامعتان");
    expect(formatCount("ar", 4, ar.fees.counts.programmes)).toBe("4 برامج");
    expect(formatCount("ar", 11, ar.fees.counts.institutions)).toBe("11 جامعة");
  });

  it("pre-fills the existing contact form for a correction", () => {
    const href = correctionHref({
      institutionName: "Liwa University",
      feesPageUrl: "https://lu.ac.ae/fees-payment/",
      listingUrl: listingUrl("liwa-university"),
      messageTemplate: en.fees.institution.correctionMessage,
    });
    const url = new URL(href, SITE_URL);
    expect(url.pathname).toBe("/");
    expect(url.hash).toBe("#contact");
    expect(url.searchParams.get("institution")).toBe("Liwa University");
    expect(url.searchParams.get("website")).toBe("https://lu.ac.ae/fees-payment/");
    expect(url.searchParams.get("message")).toContain(listingUrl("liwa-university"));
  });

  it("publishes a register list and a college record without a fabricated price", () => {
    const list = feesItemListJsonLd();
    expect(list["@type"]).toBe("ItemList");
    expect(list.numberOfItems).toBe(10);
    const graph = institutionJsonLd(getInstitution("liwa-university")!)["@graph"];
    expect(graph[0]?.["@type"]).toBe("CollegeOrUniversity");
    expect(JSON.stringify(graph)).not.toContain("priceRange");
    expect(JSON.stringify(graph)).not.toContain("aggregateRating");
  });
});
