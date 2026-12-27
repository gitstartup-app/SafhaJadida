import { describe, expect, it } from "vitest";
import { institutions } from "@/data/institutions";
import { MBA_SPECIMEN } from "@/experience/facts";

describe("Three.js MBA specimen facts", () => {
  it("matches the verified Al Ain University MBA register row", () => {
    const institution = institutions.find((item) => item.slug === "al-ain-university");
    const mba = institution?.programmes.find((programme) => programme.programme === "MBA");

    expect(institution?.nameEn).toBe(MBA_SPECIMEN.institutionEn);
    expect(institution?.nameAr).toBe(MBA_SPECIMEN.institutionAr);
    expect(mba?.feeAmountAed).toBe(2500);
    expect(mba?.vat).toBe("not-stated");
    expect(mba?.academicYear).toBe("not stated");
    expect(MBA_SPECIMEN.amountEn).toContain("2,500");
    expect(MBA_SPECIMEN.vatEn).toBe("VAT not stated");
    expect(MBA_SPECIMEN.yearEn).toBe("Not stated");
    expect(MBA_SPECIMEN.yearAr).toBe("غير مذكور");
  });
});
