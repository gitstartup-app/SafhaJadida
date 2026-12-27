import type { PlanId } from "@/lib/leads/types";
import type { Locale } from "@/i18n/types";

/**
 * Shared commercial facts and locked public names.
 * Locale dictionaries read prices and offer names from here so they cannot drift.
 * The internal lead id `renewal-sprint` is preserved so existing form posts and
 * sheet rows keep working. The public name is Platform Launch.
 */

export const PLATFORM_LAUNCH_PLAN_ID = "renewal-sprint" satisfies PlanId;

export const OFFER_IDS = [
  "free-audit",
  "homepage-preview",
  "renewal-sprint",
  "care-plan",
] as const satisfies readonly PlanId[];

export type OfferId = (typeof OFFER_IDS)[number];

export interface OfferFacts {
  id: OfferId;
  /** Numeric AED amount. Null when the offer is quoted by scope. */
  priceAed: number | null;
  quotedByScope: boolean;
  monthly: boolean;
}

export const OFFER_FACTS: Record<OfferId, OfferFacts> = {
  "free-audit": {
    id: "free-audit",
    priceAed: 0,
    quotedByScope: false,
    monthly: false,
  },
  "homepage-preview": {
    id: "homepage-preview",
    priceAed: 499,
    quotedByScope: false,
    monthly: false,
  },
  "renewal-sprint": {
    id: "renewal-sprint",
    priceAed: null,
    quotedByScope: true,
    monthly: false,
  },
  "care-plan": {
    id: "care-plan",
    priceAed: 999,
    quotedByScope: false,
    monthly: true,
  },
};

export interface OfferCopy {
  name: string;
  pricePlate: string;
  cadence?: string;
  requiredDescription: string;
  planOption: string;
}

export const OFFER_COPY: Record<Locale, Record<OfferId, OfferCopy>> = {
  en: {
    "free-audit": {
      name: "Free Instant Audit",
      pricePlate: "AED 0",
      requiredDescription: "Instant sample and 48-hour live manual review",
      planOption: "Free Instant Audit — AED 0",
    },
    "homepage-preview": {
      name: "Homepage Preview",
      pricePlate: "AED 499",
      requiredDescription:
        "Delivered in 5 business days · 100% credited toward Platform Launch",
      planOption: "Homepage Preview — AED 499 (Recommended)",
    },
    "renewal-sprint": {
      name: "Platform Launch",
      pricePlate: "Quoted by scope",
      requiredDescription: "Price determined after audit",
      planOption: "Platform Launch — Quoted by scope",
    },
    "care-plan": {
      name: "Care Plan",
      pricePlate: "AED 999",
      cadence: "/ month",
      requiredDescription:
        "Deadlines, fees and parity kept current, every month.",
      planOption: "Care Plan — AED 999 / month",
    },
  },
  ar: {
    "free-audit": {
      name: "التشخيص الفوري المجاني",
      pricePlate: "0 درهم",
      requiredDescription: "عيّنة فورية ومراجعة يدوية مباشرة خلال 48 ساعة",
      planOption: "التشخيص الفوري المجاني — 0 درهم",
    },
    "homepage-preview": {
      name: "معاينة الصفحة الرئيسية",
      pricePlate: "499 درهم",
      requiredDescription:
        "التسليم خلال 5 أيام عمل · يُخصم كاملًا من إطلاق المنصة",
      planOption: "معاينة الصفحة الرئيسية — 499 درهم (موصى بها)",
    },
    "renewal-sprint": {
      name: "إطلاق المنصة",
      pricePlate: "السعر حسب النطاق",
      requiredDescription: "يُحدَّد السعر بعد التدقيق",
      planOption: "إطلاق المنصة — السعر حسب النطاق",
    },
    "care-plan": {
      name: "خطة الرعاية",
      pricePlate: "999 درهم",
      cadence: "شهريًا",
      requiredDescription:
        "المواعيد والرسوم والتطابق بين اللغتين، محدّثة كل شهر.",
      planOption: "خطة الرعاية — 999 درهم شهريًا",
    },
  },
};

export const POSITIONING = {
  en: {
    title:
      "Safha Jadida (صفحة جديدة) — The AI platform for education in the Gulf.",
    description:
      "A bilingual website that turns visitors into students, an admissions agent that answers from verified facts, and a smart AI assistant for teachers and students — Arabic and English, equal in every detail.",
    ogTitle: "Safha Jadida — The AI platform for education in the Gulf",
    ogDescription:
      "A bilingual website that turns visitors into students, an admissions agent that answers from verified facts, and a smart AI assistant for teachers and students — Arabic and English, equal in every detail.",
    twitterTitle:
      "Safha Jadida (صفحة جديدة) — The AI platform for education in the Gulf",
    twitterDescription:
      "The AI platform for education in the Gulf. Arabic and English, equal in every detail.",
    organizationDescription:
      "The AI platform for education in the Gulf. A bilingual website that turns visitors into students, an admissions agent that answers from verified facts, and a smart AI assistant for teachers and students.",
    softwareName: "Safha Jadida",
    softwareDescription:
      "The AI platform for education in the Gulf. Fast bilingual website, admissions agent, and smart AI assistant for teachers and students.",
  },
  ar: {
    title:
      "صفحة جديدة | منصة الذكاء الاصطناعي للتعليم في الخليج",
    description:
      "موقع ثنائي اللغة يحوّل الزوار إلى طلاب، ووكيل قبول يجيب من معلومات موثّقة، ومساعد ذكاء اصطناعي ذكي للمعلمين والطلاب — بالعربية والإنجليزية، متساويتان في كل تفصيلة.",
    ogTitle: "صفحة جديدة — منصة الذكاء الاصطناعي للتعليم في الخليج",
    ogDescription:
      "موقع ثنائي اللغة يحوّل الزوار إلى طلاب، ووكيل قبول يجيب من معلومات موثّقة، ومساعد ذكاء اصطناعي ذكي للمعلمين والطلاب — بالعربية والإنجليزية، متساويتان في كل تفصيلة.",
    twitterTitle: "صفحة جديدة | منصة الذكاء الاصطناعي للتعليم في الخليج",
    twitterDescription:
      "منصة الذكاء الاصطناعي للتعليم في الخليج. العربية والإنجليزية، متساويتان في كل تفصيلة.",
  },
} as const;

export const TERMINOLOGY = {
  en: {
    platformLaunch: "Platform Launch",
    freeInstantAudit: "Free Instant Audit",
    homepagePreview: "Homepage Preview",
    carePlan: "Care Plan",
    admissionsAgent: "Admissions Agent",
    teacherStudentAssistance: "Smart AI assistant for teachers and students",
    aiNativePlatform: "AI platform for education",
    structuredFacts: "structured facts",
    verifiedFacts: "verified facts",
    bilingualParity: "Arabic-English parity",
    fees: "Tuition fees",
    perCreditHour: "per credit hour",
    unpublished: "Not published",
  },
  ar: {
    platformLaunch: "إطلاق المنصة",
    freeInstantAudit: "التشخيص الفوري المجاني",
    homepagePreview: "معاينة الصفحة الرئيسية",
    carePlan: "خطة الرعاية",
    admissionsAgent: "وكيل القبول",
    teacherStudentAssistance: "مساعد ذكاء اصطناعي ذكي للمعلمين والطلاب",
    aiNativePlatform: "منصة الذكاء الاصطناعي للتعليم",
    structuredFacts: "حقائق منظّمة",
    verifiedFacts: "حقائق موثّقة",
    bilingualParity: "تطابق المحتوى العربي والإنجليزي",
    fees: "الرسوم الدراسية",
    perCreditHour: "للساعة المعتمدة الواحدة",
    unpublished: "غير منشور",
  },
} as const;

export function offerCopy(locale: Locale, id: OfferId): OfferCopy {
  return OFFER_COPY[locale][id];
}
