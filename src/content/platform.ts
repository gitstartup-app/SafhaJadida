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
      name: "Homepage Transformation Preview",
      pricePlate: "AED 499",
      requiredDescription:
        "Delivered in 5 business days; 100% credited toward Platform Launch",
      planOption: "Homepage Transformation Preview — AED 499 (Recommended)",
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
        "Ongoing performance, parity, deadline and agent-question review",
      planOption: "Care Plan — AED 999 / month",
    },
  },
  ar: {
    "free-audit": {
      name: "التدقيق المجاني الفوري",
      pricePlate: "0 درهم",
      requiredDescription: "عيّنة فورية ومراجعة يدوية مباشرة خلال 48 ساعة",
      planOption: "التدقيق المجاني الفوري — 0 درهم",
    },
    "homepage-preview": {
      name: "معاينة تحوّل الصفحة الرئيسية",
      pricePlate: "499 درهم",
      requiredDescription:
        "التسليم خلال 5 أيام عمل، وتُخصم القيمة كاملة عند إطلاق المنصة",
      planOption: "معاينة تحوّل الصفحة الرئيسية — 499 درهم (موصى بها)",
    },
    "renewal-sprint": {
      name: "إطلاق المنصة",
      pricePlate: "يُسعَّر حسب النطاق",
      requiredDescription: "يُحدَّد السعر بعد التدقيق",
      planOption: "إطلاق المنصة — يُسعَّر حسب النطاق",
    },
    "care-plan": {
      name: "خطة الرعاية",
      pricePlate: "999 درهم",
      cadence: "شهريًا",
      requiredDescription:
        "مراجعة مستمرة للأداء، وتطابق المحتوى، والمواعيد النهائية، وأسئلة الوكيل",
      planOption: "خطة الرعاية — 999 درهم شهريًا",
    },
  },
};

export const POSITIONING = {
  en: {
    title:
      "Safha Jadida (صفحة جديدة) — The AI-native education platform for Gulf universities, colleges and schools",
    description:
      "Safha Jadida is the AI-native education platform being built for Gulf universities, colleges and schools. Arabic at full quality. English for your team. The website, admissions agent, and teacher and student assistance share one verified factual foundation.",
    ogTitle: "Safha Jadida — The AI-native education platform for Gulf institutions",
    ogDescription:
      "Arabic at full quality. English for your team. A bilingual institutional website, with an admissions agent and teacher and student assistance as phased modules after launch.",
    twitterTitle:
      "Safha Jadida (صفحة جديدة) — AI-native education platform for the Gulf",
    twitterDescription:
      "The AI-native education platform being built for Gulf universities, colleges and schools. Arabic at full quality. English for your team.",
    organizationDescription:
      "AI-native education platform being built for universities, colleges, and schools across the Gulf. Arabic at full quality. English for staff. One verified factual foundation for the institutional website, with admissions answers and teacher and student assistance as phased modules after launch.",
    softwareName: "Safha Jadida",
    softwareDescription:
      "AI-native education platform being built for Gulf universities, colleges and schools. The institutional website is the first door. The admissions agent and teacher and student assistance are phased modules after launch and are not presented as already deployed for clients.",
  },
  ar: {
    title:
      "صفحة جديدة | منصة تعليمية وُلدت في عصر الذكاء الاصطناعي للجامعات والكليات والمدارس في الخليج",
    description:
      "صفحة جديدة منصة تعليمية وُلدت في عصر الذكاء الاصطناعي، ويجري بناؤها للجامعات والكليات والمدارس في الخليج. العربية بجودة كاملة. والإنجليزية لفريق العمل. الموقع ووكيل القبول ومساعدة المعلم والطالب يقومون على حقائق موثّقة واحدة.",
    ogTitle: "صفحة جديدة — منصة تعليمية وُلدت في عصر الذكاء الاصطناعي",
    ogDescription:
      "العربية بجودة كاملة. والإنجليزية لفريق العمل. موقع مؤسسي بالعربية والإنجليزية، مع وكيل القبول ومساعدة المعلم والطالب بوصفهما وحدتين مرحليتين بعد الإطلاق.",
    twitterTitle: "صفحة جديدة | منصة تعليمية وُلدت في عصر الذكاء الاصطناعي في الخليج",
    twitterDescription:
      "منصة تعليمية وُلدت في عصر الذكاء الاصطناعي، ويجري بناؤها للجامعات والكليات والمدارس في الخليج. العربية بجودة كاملة. والإنجليزية لفريق العمل.",
  },
} as const;

export const TERMINOLOGY = {
  en: {
    platformLaunch: "Platform Launch",
    freeInstantAudit: "Free Instant Audit",
    homepagePreview: "Homepage Transformation Preview",
    carePlan: "Care Plan",
    admissionsAgent: "Admissions Agent",
    teacherStudentAssistance: "Teacher and Student Assistance",
    aiNativePlatform: "AI-native education platform",
    structuredFacts: "structured facts",
    verifiedFacts: "verified facts",
    bilingualParity: "Arabic-English parity",
    fees: "Tuition fees",
    perCreditHour: "per credit hour",
    unpublished: "Not published",
  },
  ar: {
    platformLaunch: "إطلاق المنصة",
    freeInstantAudit: "التدقيق المجاني الفوري",
    homepagePreview: "معاينة تحوّل الصفحة الرئيسية",
    carePlan: "خطة الرعاية",
    admissionsAgent: "وكيل القبول",
    teacherStudentAssistance: "مساعدة المعلم والطالب",
    aiNativePlatform: "منصة تعليمية وُلدت في عصر الذكاء الاصطناعي",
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
