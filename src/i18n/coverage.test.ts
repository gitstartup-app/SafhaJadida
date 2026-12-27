import { describe, expect, it } from "vitest";
import { ar } from "./ar";
import { dictionaryCoverageIssues } from "./coverage";
import { en } from "./en";
import { OFFER_COPY, OFFER_FACTS, POSITIONING, TERMINOLOGY } from "@/content/platform";

const BANNED_PUBLIC = [
  "Renewal Sprint",
  "Website Renewal Sprint",
  "renewal sprint",
  "مشروع تجديد الموقع",
  "15,000",
  "15000",
  "١٥٬٠٠٠",
  "١٥,٠٠٠",
  "١٥٠٠٠",
  "being built",
  "phased modules",
  "Unfinished modules",
  "not presented as already deployed",
  "Specified to",
  "specified admissions agent",
  "not a live",
  "Not a live client deployment",
  "does not invent clients",
  "No founding partners are named",
  "illustrative specimen outcomes",
  "website door",
  "three doors",
  "fallback",
  "renovation scene",
  "No citation is promised",
];

function collectStrings(value: unknown, into: string[]): void {
  if (typeof value === "string") {
    into.push(value);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item) => collectStrings(item, into));
    return;
  }
  if (value && typeof value === "object") {
    Object.values(value).forEach((item) => collectStrings(item, into));
  }
}

describe("bilingual dictionary coverage", () => {
  it("keeps every English key in Arabic, with no empty strings", () => {
    expect(dictionaryCoverageIssues(en, ar)).toEqual([]);
  });

  it("uses the locked offer names and prices in both locales", () => {
    expect(en.pricing.tiers[0]?.name).toBe(OFFER_COPY.en["free-audit"].name);
    expect(en.pricing.tiers[1]?.name).toBe(OFFER_COPY.en["homepage-preview"].name);
    expect(en.pricing.tiers[2]?.name).toBe(OFFER_COPY.en["renewal-sprint"].name);
    expect(en.pricing.carePlan.name).toBe(OFFER_COPY.en["care-plan"].name);
    expect(en.pricing.tiers[0]?.price).toBe(OFFER_COPY.en["free-audit"].pricePlate);
    expect(en.pricing.tiers[1]?.price).toBe(OFFER_COPY.en["homepage-preview"].pricePlate);
    expect(en.pricing.tiers[2]?.price).toBe(OFFER_COPY.en["renewal-sprint"].pricePlate);
    expect(en.pricing.carePlan.price).toBe(OFFER_COPY.en["care-plan"].pricePlate);
    expect(ar.pricing.tiers[2]?.name).toBe(TERMINOLOGY.ar.platformLaunch);
    expect(ar.pricing.tiers[0]?.name).toBe(TERMINOLOGY.ar.freeInstantAudit);
    expect(ar.pricing.tiers[1]?.name).toBe(TERMINOLOGY.ar.homepagePreview);
    expect(OFFER_FACTS["renewal-sprint"].priceAed).toBeNull();
    expect(OFFER_FACTS["renewal-sprint"].quotedByScope).toBe(true);
  });

  it("keeps required offer descriptions on the pricing plates", () => {
    expect(en.pricing.tiers[0]?.turnaround).toBe(OFFER_COPY.en["free-audit"].requiredDescription);
    expect(en.pricing.tiers[1]?.turnaround).toBe(OFFER_COPY.en["homepage-preview"].requiredDescription);
    expect(en.pricing.tiers[1]?.features.join(" ")).toContain("Platform Launch");
    expect(en.pricing.tiers[2]?.priceNote).toBe(OFFER_COPY.en["renewal-sprint"].requiredDescription);
    expect(en.pricing.carePlan.summary).toBe(OFFER_COPY.en["care-plan"].requiredDescription);
    expect(ar.pricing.tiers[0]?.turnaround).toBe(OFFER_COPY.ar["free-audit"].requiredDescription);
    expect(ar.pricing.tiers[1]?.turnaround).toBe(OFFER_COPY.ar["homepage-preview"].requiredDescription);
    expect(ar.pricing.tiers[2]?.priceNote).toBe(OFFER_COPY.ar["renewal-sprint"].requiredDescription);
    expect(ar.pricing.carePlan.summary).toBe(OFFER_COPY.ar["care-plan"].requiredDescription);
  });

  it("does not publish the old product name or a 15,000 price", () => {
    const strings: string[] = [];
    collectStrings(en, strings);
    collectStrings(ar, strings);
    collectStrings(POSITIONING, strings);
    collectStrings(OFFER_COPY, strings);
    for (const banned of BANNED_PUBLIC) {
      expect(strings.some((value) => value.includes(banned))).toBe(false);
    }
    expect(en.pricing.tiers[2]?.price).not.toMatch(/\d/);
    expect(ar.pricing.tiers[2]?.price).not.toMatch(/[0-9٠-٩]/);
  });

  it("keeps Arabic blog chrome labels on the required mappings", () => {
    expect(ar.blog.faqHeading).toBe("الأسئلة الشائعة");
    expect(ar.blog.additionalDetails).toBe("تفاصيل إضافية");
    expect(ar.blog.faqQuestionLabel).toBe("س:");
    expect(ar.blog.faqAnswerLabel).toBe("ج:");
    expect(ar.blog.descriptionLabel).toBe("الوصف");
    expect(ar.blog.published).toBe("تاريخ النشر");
    expect(ar.blog.updated).toBe("آخر تحديث");
    expect(en.blog.faqHeading).toBe("Questions that follow");
    expect(en.blog.additionalDetails).toBe("Additional Details");
  });
});
