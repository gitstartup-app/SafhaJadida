/**
 * University tuition register.
 *
 * Amounts are published figures, copied as supplied. Do not convert a
 * per-credit rate into a yearly fee, do not replace a missing fee with zero,
 * and do not reconcile a per-credit rate against a programme total.
 *
 * `programmeAr` and `additionalLevels` sit alongside the required fields so
 * Arabic labels and shared diploma/bachelor rates stay in this file.
 */

export type FeeLevel = "bachelor" | "master" | "diploma" | "phd";

export type FeeBasis =
  | "per-credit-hour"
  | "per-3-credit-course"
  | "per-year"
  | "programme-total"
  | "not-published";

export type VatTreatment = "included" | "excluded" | "not-stated";

export type EmirateName = "Abu Dhabi" | "Dubai";

export type ProgrammeFee = {
  programme: string;
  /** Arabic label. Official English names stay in `programme` and are shown beside this. */
  programmeAr?: string;
  level: FeeLevel;
  /** When one published rate covers a second qualification, e.g. diploma and bachelor. */
  additionalLevels?: FeeLevel[];
  campus?: string;
  campusAr?: string;
  feeAmountAed: number | null;
  feeBasis: FeeBasis;
  totalCredits?: number;
  vat: VatTreatment;
  feeNote?: string;
  /** Arabic note. The English wording stays in `feeNote`. */
  feeNoteAr?: string;
  sourceUrl: string;
  academicYear: string;
  lastVerified: string;
};

export type Institution = {
  slug: string;
  nameEn: string;
  nameAr: string;
  emirate: EmirateName;
  website: string;
  feesPageUrl: string;
  programmes: ProgrammeFee[];
};

/** Supplied with the starter dataset. Not a fresh verification performed in code. */
export const DATASET_LAST_VERIFIED = "2026-12-17";

export const ACADEMIC_YEAR_NOT_STATED = "not stated";

const verified = DATASET_LAST_VERIFIED;
const yearNotStated = ACADEMIC_YEAR_NOT_STATED;

function programme(entry: Omit<ProgrammeFee, "lastVerified">): ProgrammeFee {
  return { ...entry, lastVerified: verified };
}

export const institutions: Institution[] = [
  {
    slug: "liwa-university",
    nameEn: "Liwa University",
    nameAr: "جامعة ليوا",
    emirate: "Abu Dhabi",
    website: "https://lu.ac.ae",
    feesPageUrl: "https://lu.ac.ae/fees-payment/",
    programmes: [
      programme({
        programme: "Business Diploma & Bachelor",
        programmeAr: "دبلوم وبكالوريوس إدارة الأعمال",
        level: "bachelor",
        additionalLevels: ["diploma"],
        feeAmountAed: 1230,
        feeBasis: "per-credit-hour",
        vat: "excluded",
        sourceUrl: "https://lu.ac.ae/fees-payment/",
        academicYear: "2026/27",
      }),
      programme({
        programme: "Engineering & Computing / IT",
        programmeAr: "الهندسة والحوسبة / تقنية المعلومات",
        level: "bachelor",
        feeAmountAed: 1320,
        feeBasis: "per-credit-hour",
        vat: "excluded",
        feeNote: "Engineering bachelor rate differs: AED 1,660 per credit hour.",
        feeNoteAr: "يختلف سعر بكالوريوس الهندسة: 1,660 درهمًا إماراتيًا لكل ساعة معتمدة.",
        sourceUrl: "https://lu.ac.ae/fees-payment/",
        academicYear: "2026/27",
      }),
      programme({
        programme: "Engineering Bachelor",
        programmeAr: "بكالوريوس الهندسة",
        level: "bachelor",
        feeAmountAed: 1660,
        feeBasis: "per-credit-hour",
        vat: "excluded",
        feeNote: "Engineering bachelor rate differs: AED 1,660 per credit hour.",
        feeNoteAr: "يختلف سعر بكالوريوس الهندسة: 1,660 درهمًا إماراتيًا لكل ساعة معتمدة.",
        sourceUrl: "https://lu.ac.ae/fees-payment/",
        academicYear: "2026/27",
      }),
      programme({
        programme: "Business Master's",
        programmeAr: "ماجستير إدارة الأعمال",
        level: "master",
        feeAmountAed: 2500,
        feeBasis: "per-credit-hour",
        vat: "excluded",
        sourceUrl: "https://lu.ac.ae/fees-payment/",
        academicYear: "2026/27",
      }),
    ],
  },
  {
    slug: "abu-dhabi-university",
    nameEn: "Abu Dhabi University",
    nameAr: "جامعة أبوظبي",
    emirate: "Abu Dhabi",
    website: "https://www.adu.ac.ae",
    feesPageUrl:
      "https://cdn.adu.ac.ae/images-container/docs/default-source/admissions-financials/all-tuition-fees-english.pdf",
    programmes: [
      programme({
        programme: "Business Undergraduate",
        programmeAr: "بكالوريوس إدارة الأعمال",
        level: "bachelor",
        feeAmountAed: 1800,
        feeBasis: "per-credit-hour",
        vat: "excluded",
        sourceUrl:
          "https://cdn.adu.ac.ae/images-container/docs/default-source/admissions-financials/all-tuition-fees-english.pdf",
        academicYear: "2026/27",
      }),
      programme({
        programme: "Engineering & Computing Undergraduate",
        programmeAr: "بكالوريوس الهندسة والحوسبة",
        level: "bachelor",
        feeAmountAed: 2000,
        feeBasis: "per-credit-hour",
        vat: "excluded",
        sourceUrl:
          "https://cdn.adu.ac.ae/images-container/docs/default-source/admissions-financials/all-tuition-fees-english.pdf",
        academicYear: "2026/27",
      }),
      programme({
        programme: "MBA",
        programmeAr: "ماجستير إدارة الأعمال (MBA)",
        level: "master",
        feeAmountAed: 2940,
        feeBasis: "per-credit-hour",
        vat: "excluded",
        sourceUrl:
          "https://cdn.adu.ac.ae/images-container/docs/default-source/admissions-financials/all-tuition-fees-english.pdf",
        academicYear: "2026/27",
      }),
    ],
  },
  {
    slug: "al-ain-university",
    nameEn: "Al Ain University",
    nameAr: "جامعة العين",
    emirate: "Abu Dhabi",
    website: "https://www.aau.ac.ae",
    feesPageUrl: "https://www.aau.ac.ae/en/admission/financial-info/financial-information",
    programmes: [
      programme({
        programme: "College of Business Undergraduate",
        programmeAr: "بكالوريوس كلية إدارة الأعمال",
        level: "bachelor",
        campus: "Abu Dhabi campus",
        campusAr: "حرم أبوظبي",
        feeAmountAed: 1400,
        feeBasis: "per-credit-hour",
        vat: "not-stated",
        sourceUrl: "https://www.aau.ac.ae/en/admission/financial-info/financial-information",
        academicYear: yearNotStated,
      }),
      programme({
        programme: "BSc Computer Science",
        programmeAr: "بكالوريوس علوم الحاسوب",
        level: "bachelor",
        campus: "Abu Dhabi campus",
        campusAr: "حرم أبوظبي",
        feeAmountAed: 1500,
        feeBasis: "per-credit-hour",
        vat: "not-stated",
        sourceUrl: "https://www.aau.ac.ae/en/admission/financial-info/financial-information",
        academicYear: yearNotStated,
      }),
      programme({
        programme: "MBA",
        programmeAr: "ماجستير إدارة الأعمال (MBA)",
        level: "master",
        campus: "Abu Dhabi campus",
        campusAr: "حرم أبوظبي",
        feeAmountAed: 2500,
        feeBasis: "per-credit-hour",
        vat: "not-stated",
        sourceUrl: "https://www.aau.ac.ae/en/admission/financial-info/financial-information",
        academicYear: yearNotStated,
      }),
    ],
  },
  {
    slug: "abu-dhabi-school-of-management",
    nameEn: "Abu Dhabi School of Management",
    nameAr: "كلية أبوظبي للإدارة",
    emirate: "Abu Dhabi",
    website: "https://adsm.ac.ae",
    feesPageUrl:
      "https://adsm.ac.ae/wp-content/uploads/2026/10/ADSM_Catalog_AY-2026-2027_v7.0.pdf",
    programmes: [
      programme({
        programme: "BSc Management",
        programmeAr: "بكالوريوس العلوم في الإدارة",
        level: "bachelor",
        feeAmountAed: 1464,
        feeBasis: "per-credit-hour",
        vat: "not-stated",
        feeNote: "Published in the catalog PDF; no HTML fees page.",
        feeNoteAr: "منشور في ملف دليل الجامعة بصيغة PDF، ولا توجد صفحة رسوم بصيغة HTML.",
        sourceUrl:
          "https://adsm.ac.ae/wp-content/uploads/2026/10/ADSM_Catalog_AY-2026-2027_v7.0.pdf",
        academicYear: "2026/27",
      }),
      programme({
        programme: "MBA",
        programmeAr: "ماجستير إدارة الأعمال (MBA)",
        level: "master",
        feeAmountAed: 3667,
        feeBasis: "per-credit-hour",
        totalCredits: 30,
        vat: "not-stated",
        feeNote: "Programme total AED 110,000.",
        feeNoteAr: "إجمالي رسوم البرنامج 110,000 درهم إماراتي.",
        sourceUrl:
          "https://adsm.ac.ae/wp-content/uploads/2026/10/ADSM_Catalog_AY-2026-2027_v7.0.pdf",
        academicYear: "2026/27",
      }),
      programme({
        programme: "MSc Business Analytics",
        programmeAr: "ماجستير العلوم في تحليلات الأعمال",
        level: "master",
        feeAmountAed: 3056,
        feeBasis: "per-credit-hour",
        totalCredits: 36,
        vat: "not-stated",
        feeNote: "Programme total AED 110,000.",
        feeNoteAr: "إجمالي رسوم البرنامج 110,000 درهم إماراتي.",
        sourceUrl:
          "https://adsm.ac.ae/wp-content/uploads/2026/10/ADSM_Catalog_AY-2026-2027_v7.0.pdf",
        academicYear: "2026/27",
      }),
    ],
  },
  {
    slug: "university-of-dubai",
    nameEn: "University of Dubai",
    nameAr: "جامعة دبي",
    emirate: "Dubai",
    website: "https://www.ud.ac.ae",
    feesPageUrl: "https://www.ud.ac.ae",
    programmes: [
      programme({
        programme: "BBA / BS",
        programmeAr: "بكالوريوس إدارة الأعمال / بكالوريوس العلوم",
        level: "bachelor",
        feeAmountAed: null,
        feeBasis: "not-published",
        vat: "not-stated",
        feeNote: "Current fees not published on the university website.",
        feeNoteAr: "الرسوم الحالية غير منشورة على موقع الجامعة.",
        sourceUrl: "https://www.ud.ac.ae",
        academicYear: yearNotStated,
      }),
      programme({
        programme: "MBA",
        programmeAr: "ماجستير إدارة الأعمال (MBA)",
        level: "master",
        feeAmountAed: null,
        feeBasis: "not-published",
        vat: "not-stated",
        feeNote: "Current fees not published on the university website.",
        feeNoteAr: "الرسوم الحالية غير منشورة على موقع الجامعة.",
        sourceUrl: "https://www.ud.ac.ae",
        academicYear: yearNotStated,
      }),
    ],
  },
  {
    slug: "american-university-in-the-emirates",
    nameEn: "American University in the Emirates",
    nameAr: "الجامعة الأمريكية في الإمارات",
    emirate: "Dubai",
    website: "https://aue.ae",
    feesPageUrl: "https://aue.ae/tuition-fees/",
    programmes: [
      programme({
        programme: "Business core courses",
        programmeAr: "المقررات الأساسية لإدارة الأعمال",
        level: "bachelor",
        feeAmountAed: 1694,
        feeBasis: "per-credit-hour",
        vat: "included",
        feeNote: "General education courses cost AED 1,482 per credit hour.",
        feeNoteAr: "تبلغ تكلفة مقررات التعليم العام 1,482 درهمًا إماراتيًا لكل ساعة معتمدة.",
        sourceUrl: "https://aue.ae/tuition-fees/",
        academicYear: yearNotStated,
      }),
      programme({
        programme: "Engineering & Technology core courses",
        programmeAr: "المقررات الأساسية للهندسة والتقنية",
        level: "bachelor",
        feeAmountAed: 1906,
        feeBasis: "per-credit-hour",
        vat: "included",
        sourceUrl: "https://aue.ae/tuition-fees/",
        academicYear: yearNotStated,
      }),
      programme({
        programme: "BSc Computer Science – Digital Forensics",
        programmeAr: "بكالوريوس علوم الحاسوب — الأدلة الجنائية الرقمية",
        level: "bachelor",
        feeAmountAed: 57330,
        feeBasis: "per-year",
        vat: "included",
        sourceUrl: "https://aue.ae/bachelor-of-science-in-computer-science-digital-forensics/",
        academicYear: "2025/26",
      }),
    ],
  },
  {
    slug: "british-university-in-dubai",
    nameEn: "British University in Dubai",
    nameAr: "الجامعة البريطانية في دبي",
    emirate: "Dubai",
    website: "https://www.buid.ac.ae",
    feesPageUrl: "https://www.buid.ac.ae/programmes/ug-fees/",
    programmes: [
      programme({
        programme: "BSc Business Management",
        programmeAr: "بكالوريوس العلوم في إدارة الأعمال",
        level: "bachelor",
        feeAmountAed: 56250,
        feeBasis: "per-year",
        vat: "excluded",
        sourceUrl: "https://www.buid.ac.ae/programmes/ug-fees/",
        academicYear: yearNotStated,
      }),
      programme({
        programme: "BSc Computer Science (AI / Cybersecurity)",
        programmeAr: "بكالوريوس علوم الحاسوب (الذكاء الاصطناعي / الأمن السيبراني)",
        level: "bachelor",
        feeAmountAed: 56250,
        feeBasis: "per-year",
        vat: "excluded",
        sourceUrl: "https://www.buid.ac.ae/programmes/ug-fees/",
        academicYear: yearNotStated,
      }),
      programme({
        programme: "MBA",
        programmeAr: "ماجستير إدارة الأعمال (MBA)",
        level: "master",
        feeAmountAed: 85000,
        feeBasis: "programme-total",
        vat: "excluded",
        feeNote: "AED 89,250 including VAT.",
        feeNoteAr: "89,250 درهمًا إماراتيًا شاملة ضريبة القيمة المضافة.",
        sourceUrl: "https://www.buid.ac.ae/programmes/postgraduate-fees/",
        academicYear: yearNotStated,
      }),
    ],
  },
  {
    slug: "westford-university-college",
    nameEn: "Westford University College",
    nameAr: "كلية ويستفورد الجامعية",
    emirate: "Dubai",
    website: "https://westforduniversitycollege.com",
    feesPageUrl: "https://westforduniversitycollege.com",
    programmes: [
      programme({
        programme: "BA Business Management",
        programmeAr: "بكالوريوس الآداب في إدارة الأعمال",
        level: "bachelor",
        feeAmountAed: null,
        feeBasis: "not-published",
        vat: "not-stated",
        feeNote: "Fees not published — enquire with admissions.",
        feeNoteAr: "الرسوم غير منشورة — يُرجى الاستفسار من القبول والتسجيل.",
        sourceUrl: "https://westforduniversitycollege.com",
        academicYear: yearNotStated,
      }),
      programme({
        programme: "MBA",
        programmeAr: "ماجستير إدارة الأعمال (MBA)",
        level: "master",
        feeAmountAed: null,
        feeBasis: "not-published",
        vat: "not-stated",
        feeNote: "Fees not published — enquire with admissions.",
        feeNoteAr: "الرسوم غير منشورة — يُرجى الاستفسار من القبول والتسجيل.",
        sourceUrl: "https://westforduniversitycollege.com",
        academicYear: yearNotStated,
      }),
    ],
  },
  {
    slug: "jumeira-university",
    nameEn: "Jumeira University",
    nameAr: "جامعة جميرا",
    emirate: "Dubai",
    website: "https://ju.ac.ae",
    feesPageUrl: "https://ju.ac.ae/en/admissions/fees-scholarships/",
    programmes: [
      programme({
        programme: "BBA",
        programmeAr: "بكالوريوس إدارة الأعمال (BBA)",
        level: "bachelor",
        feeAmountAed: 1650,
        feeBasis: "per-credit-hour",
        totalCredits: 120,
        vat: "not-stated",
        feeNote: "The university describes these rates as a planning guide, not a fee quotation.",
        feeNoteAr: "تصف الجامعة هذه الأسعار بأنها دليل للتخطيط، وليست عرض سعر للرسوم.",
        sourceUrl: "https://ju.ac.ae/en/admissions/fees-scholarships/",
        academicYear: yearNotStated,
      }),
      programme({
        programme: "Computer Science",
        programmeAr: "علوم الحاسوب",
        level: "bachelor",
        feeAmountAed: 1800,
        feeBasis: "per-credit-hour",
        totalCredits: 120,
        vat: "not-stated",
        feeNote: "The university describes these rates as a planning guide, not a fee quotation.",
        feeNoteAr: "تصف الجامعة هذه الأسعار بأنها دليل للتخطيط، وليست عرض سعر للرسوم.",
        sourceUrl: "https://ju.ac.ae/en/admissions/fees-scholarships/",
        academicYear: yearNotStated,
      }),
    ],
  },
  {
    slug: "dubai-medical-university",
    nameEn: "Dubai Medical University",
    nameAr: "جامعة دبي الطبية",
    emirate: "Dubai",
    website: "https://dmu.ae",
    feesPageUrl: "https://dmu.ae/home/college-of-medicine/dmucom-tuition-fees/",
    programmes: [
      programme({
        programme: "Doctor of Medicine (MD)",
        programmeAr: "دكتور في الطب (MD)",
        level: "bachelor",
        feeAmountAed: 126000,
        feeBasis: "per-year",
        vat: "included",
        sourceUrl: "https://dmu.ae/home/college-of-medicine/dmucom-tuition-fees/",
        academicYear: "2026/27",
      }),
      programme({
        programme: "MHPE (Master/Diploma)",
        programmeAr: "ماجستير / دبلوم التعليم في المهن الصحية (MHPE)",
        level: "master",
        additionalLevels: ["diploma"],
        feeAmountAed: 52500,
        feeBasis: "per-year",
        vat: "included",
        sourceUrl: "https://dmu.ae/home/college-of-medicine/dmucom-tuition-fees/",
        academicYear: yearNotStated,
      }),
    ],
  },
];

const bySlug = new Map(institutions.map((institution) => [institution.slug, institution]));

export function getInstitution(slug: string): Institution | undefined {
  return bySlug.get(slug);
}
