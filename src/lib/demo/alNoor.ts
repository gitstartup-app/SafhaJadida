import type { Locale } from "@/i18n/types";

/**
 * Synthetic records and deterministic logic for /demo/al-noor.
 * Every output (website card, assistant answer, JSON-LD, llms.txt) is derived
 * from the same record, so an edit reaches all of them together.
 */

export const DEMO_PATH = "/demo/al-noor";
export const DEMO_ACADEMIC_YEAR = "2027/28";

export type Bilingual = Record<Locale, string>;
export type ProgrammeId = "early-years" | "primary" | "evening-arabic";
export type SourceKind = "programme" | "fee" | "deadline";

export interface ProgrammeRecord {
  id: ProgrammeId;
  name: Bilingual;
  summary: Bilingual;
  yearGroup: Bilingual;
  ages: readonly [number, number];
  /** Numbered grades covered. Null when the programme sits before Grade 1. */
  grades: readonly [number, number] | null;
  feeAed: number;
  basis: Bilingual;
  vat: Bilingual;
  academicYear: string;
  /** ISO date, YYYY-MM-DD. */
  deadline: string;
  source: Bilingual;
  /** ISO date, YYYY-MM-DD. */
  verified: string;
}

export const DEMO_SCHOOL: Bilingual = {
  en: "Al Noor Institute",
  ar: "معهد النور",
};

export const DEMO_LABEL: Bilingual = {
  en: "Specimen demo — synthetic data",
  ar: "نموذج تجريبي — بيانات افتراضية",
};

const SOURCE: Bilingual = {
  en: `Admissions schedule ${DEMO_ACADEMIC_YEAR}`,
  ar: `جدول القبول ${DEMO_ACADEMIC_YEAR}`,
};

export const DEMO_PROGRAMMES: readonly ProgrammeRecord[] = [
  {
    id: "early-years",
    name: { en: "Early Years", ar: "رياض الأطفال" },
    summary: {
      en: "Bilingual play-based learning before primary school.",
      ar: "تعلّم باللعب باللغتين قبل المرحلة الابتدائية.",
    },
    yearGroup: { en: "KG1–KG2", ar: "الروضة 1 والروضة 2" },
    ages: [4, 5],
    grades: null,
    feeAed: 21600,
    basis: { en: "per academic year", ar: "للعام الدراسي الكامل" },
    vat: { en: "zero-rated (0%)", ar: "بنسبة صفرية (0%)" },
    academicYear: DEMO_ACADEMIC_YEAR,
    deadline: "2027-03-31",
    source: SOURCE,
    verified: "2026-12-15",
  },
  {
    id: "primary",
    name: { en: "Primary", ar: "المرحلة الابتدائية" },
    summary: {
      en: "Core subjects taught in Arabic and English.",
      ar: "المواد الأساسية بالعربية والإنجليزية.",
    },
    yearGroup: { en: "Grades 1–5", ar: "الصفوف من 1 إلى 5" },
    ages: [6, 10],
    grades: [1, 5],
    feeAed: 9400,
    basis: {
      en: "per term, three terms a year",
      ar: "للفصل الدراسي الواحد، والعام ثلاثة فصول",
    },
    vat: { en: "zero-rated (0%)", ar: "بنسبة صفرية (0%)" },
    academicYear: DEMO_ACADEMIC_YEAR,
    deadline: "2027-04-30",
    source: SOURCE,
    verified: "2026-12-15",
  },
  {
    id: "evening-arabic",
    name: { en: "Evening Arabic Course", ar: "دورة اللغة العربية المسائية" },
    summary: {
      en: "Reading, writing and conversation, two evenings a week.",
      ar: "قراءة وكتابة ومحادثة، مساءين في الأسبوع.",
    },
    yearGroup: { en: "Grades 6–8", ar: "الصفوف من 6 إلى 8" },
    ages: [11, 13],
    grades: [6, 8],
    feeAed: 1850,
    basis: { en: "per 12-week course", ar: "للدورة الواحدة، ومدتها 12 أسبوعًا" },
    vat: { en: "5% added to the fee", ar: "تُضاف إلى الرسم بنسبة 5%" },
    academicYear: DEMO_ACADEMIC_YEAR,
    deadline: "2027-08-20",
    source: SOURCE,
    verified: "2026-12-15",
  },
];

/* ---------------------------------------------------------------- Formatting */

const MONTHS: Record<Locale, readonly string[]> = {
  en: [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ],
  ar: [
    "يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
    "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر",
  ],
};

export function formatDate(iso: string, locale: Locale): string {
  const [year, month, day] = iso.split("-");
  return `${Number(day)} ${MONTHS[locale][Number(month) - 1]} ${year}`;
}

function groupThousands(amount: number): string {
  return String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/** The Arabic counted noun follows the last two digits of the number. */
function dirham(amount: number): string {
  const tail = amount % 100;
  if (tail >= 3 && tail <= 10) return "دراهم";
  if (tail >= 11) return "درهمًا";
  return "درهم";
}

export function formatFee(amount: number, locale: Locale): string {
  const digits = groupThousands(amount);
  return locale === "ar" ? `${digits} ${dirham(amount)}` : `AED ${digits}`;
}

export function formatAges([min, max]: readonly [number, number], locale: Locale): string {
  if (locale === "en") return `Ages ${min}–${max}`;
  return `من ${min} إلى ${max} ${max <= 10 ? "سنوات" : "سنة"}`;
}

/* ------------------------------------------------------------------- Editing */

const ARABIC_DIGITS = /[\u0660-\u0669\u06F0-\u06F9]/g;

function latinDigits(text: string): string {
  return text.replace(ARABIC_DIGITS, (digit) => String(digit.charCodeAt(0) & 0xf));
}

/** Accepts 9400, 9,400 and ٩٬٤٠٠. Returns null for anything outside 1–999,999. */
export function parseFee(input: string): number | null {
  const digits = latinDigits(input.trim()).replace(/[,\u066C\s]/g, "");
  if (!/^\d{1,6}$/.test(digits)) return null;
  const amount = Number(digits);
  return amount > 0 ? amount : null;
}

export function isValidDeadline(iso: string): boolean {
  if (!/^20\d{2}-\d{2}-\d{2}$/.test(iso)) return false;
  const date = new Date(`${iso}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === iso;
}

export function getRecord(records: readonly ProgrammeRecord[], id: ProgrammeId): ProgrammeRecord {
  const record = records.find((item) => item.id === id);
  if (!record) throw new Error(`Unknown demo programme: ${id}`);
  return record;
}

export function updateRecord(
  records: readonly ProgrammeRecord[],
  id: ProgrammeId,
  change: Pick<ProgrammeRecord, "feeAed" | "deadline" | "verified">,
): ProgrammeRecord[] {
  return records.map((record) => (record.id === id ? { ...record, ...change } : record));
}

/* --------------------------------------------------------------- Fact strings */

export function feeSentence(record: ProgrammeRecord, locale: Locale): string {
  const fee = formatFee(record.feeAed, locale);
  return locale === "ar"
    ? `${record.name.ar}: ${fee} ${record.basis.ar}. ضريبة القيمة المضافة: ${record.vat.ar}. العام الدراسي ${record.academicYear}.`
    : `${record.name.en}: ${fee} ${record.basis.en}. VAT: ${record.vat.en}. Academic year ${record.academicYear}.`;
}

export function deadlineSentence(record: ProgrammeRecord, locale: Locale): string {
  const date = formatDate(record.deadline, locale);
  return locale === "ar"
    ? `${record.name.ar}: آخر موعد للتقديم ${date}.`
    : `${record.name.en}: applications close on ${date}.`;
}

function vatSentence(record: ProgrammeRecord, locale: Locale): string {
  const fee = formatFee(record.feeAed, locale);
  return locale === "ar"
    ? `${record.name.ar}: ضريبة القيمة المضافة ${record.vat.ar}. الرسم المنشور ${fee} ${record.basis.ar}.`
    : `${record.name.en}: VAT is ${record.vat.en}. The published fee is ${fee} ${record.basis.en}.`;
}

function eligibilitySentence(record: ProgrammeRecord, locale: Locale): string {
  return locale === "ar"
    ? `${record.name.ar}: ${record.yearGroup.ar}، للأعمار ${formatAges(record.ages, "ar")}.`
    : `${record.name.en}: ${record.yearGroup.en}, ages ${record.ages[0]}–${record.ages[1]}.`;
}

function sourceSentence(record: ProgrammeRecord, locale: Locale): string {
  const date = formatDate(record.verified, locale);
  return locale === "ar"
    ? `${record.name.ar}: المصدر ${record.source.ar}، وتاريخ التحقق ${date}.`
    : `${record.name.en}: source is ${record.source.en}, verified ${date}.`;
}

function yearSentence(record: ProgrammeRecord, locale: Locale): string {
  return locale === "ar"
    ? `${record.name.ar}: العام الدراسي ${record.academicYear}.`
    : `${record.name.en}: academic year ${record.academicYear}.`;
}

/* ----------------------------------------------------------------- Assistant */

export interface SourceChip {
  programmeId: ProgrammeId;
  kind: SourceKind;
}

export interface AssistantAnswer {
  status: "published" | "unpublished";
  lines: string[];
  chips: SourceChip[];
}

const NOT_PUBLISHED: Bilingual = {
  en: "Not published in this specimen.",
  ar: "غير منشور في هذا النموذج.",
};

const CONTACT_ADVICE: Bilingual = {
  en: "Please contact the admissions team for a confirmed answer.",
  ar: "يُرجى التواصل مع فريق القبول للحصول على إجابة مؤكدة.",
};

function normalise(text: string): string {
  return latinDigits(text.normalize("NFKC").toLowerCase())
    .replace(/[\u0640\u064B-\u0652\u0670]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/[’']/g, "")
    .replace(/[^\p{L}\p{N}/$-]+/gu, " ")
    .trim();
}

/** The token itself, plus the token without attached Arabic particles (و، بـ، لـ، الـ). */
function tokenVariants(token: string): string[] {
  const variants = new Set([token]);
  const bare = token.replace(/^[وف]?[بكل]?(?:ال|ل)?/, "");
  if (bare.length > 1) variants.add(bare);
  const noArticle = token.replace(/^ال/, "");
  if (noArticle.length > 1) variants.add(noArticle);
  return [...variants];
}

interface Matcher {
  en: RegExp;
  /** Normalised Arabic word beginnings. A leading "=" asks for the whole word. */
  ar: readonly string[];
}

function matches(matcher: Matcher, text: string, tokens: string[][]): boolean {
  if (matcher.en.test(text)) return true;
  return matcher.ar.some((stem) => {
    const exact = stem.startsWith("=");
    const target = normalise(exact ? stem.slice(1) : stem);
    return tokens.some((variants) =>
      variants.some((variant) => (exact ? variant === target : variant.startsWith(target))),
    );
  });
}

const TOPICS = {
  fee: {
    en: /\b(fees?|costs?|prices?|tuition|how much(?= (is|are|do|does|for|will|would)\b|$))\b/,
    ar: ["رسم", "رسوم", "سعر", "أسعار", "تكلف", "تكاليف", "يكلف", "مصاريف", "مصروفات", "=قسط", "=أقساط", "=بكم"],
  },
  deadline: {
    en: /\b(deadlines?|clos(e|es|ing)|last (day|date)|cut-?off|due date|apply by|when\b.*\b(apply|applications?|register|enrol|enroll))\b|متي .*(تسجيل|تقديم)/,
    ar: ["موعد", "مواعيد", "آخر يوم", "=آخر", "ينتهي", "تنتهي", "يغلق", "تغلق", "إغلاق"],
  },
  vat: { en: /\b(vat|tax|taxes)\b/, ar: ["ضريب", "ضرائب"] },
  age: {
    en: /\b(ages?|aged|how old|year groups?|grades?)\b/,
    ar: ["عمر", "أعمار", "=سن", "=صف", "صفوف"],
  },
  source: {
    en: /\b(sources?|verified|up to date|last checked)\b/,
    ar: ["مصدر", "مصادر", "=تحقق", "=التحقق", "محدث"],
  },
  year: { en: /\b(academic|school) year\b/, ar: ["=دراسي", "=الدراسي"] },
} satisfies Record<string, Matcher>;

interface UnpublishedTopic extends Matcher {
  label: Bilingual;
}

/** Checked before any published topic, so "bus fee" never returns a tuition fee. */
const UNPUBLISHED: readonly UnpublishedTopic[] = [
  {
    label: { en: "Scholarships", ar: "المنح الدراسية" },
    en: /\b(scholarships?|bursar(y|ies)|financial aid|grants?)\b/,
    ar: ["منح"],
  },
  {
    label: { en: "Transport", ar: "النقل المدرسي" },
    en: /\b(transport\w*|bus|buses|shuttle|pick-?up|drop-?off)\b/,
    ar: ["نقل", "مواصلات", "حافل", "باص"],
  },
  {
    label: { en: "Discounts", ar: "الخصومات" },
    en: /\b(discounts?|siblings?|waivers?|cheaper)\b/,
    ar: ["خصم", "خصوم", "تخفيض", "=إخوة", "أشقاء"],
  },
  {
    label: { en: "Payment terms and other charges", ar: "شروط الدفع والرسوم الأخرى" },
    en: /\b(instal?lments?|payment plans?|monthly|(per|a|each) month|refunds?|refundable|deposits?|(registration|application|admission|enrolment|exam) fees?)\b/,
    ar: ["تقسيط", "بالتقسيط", "استرداد", "استرجاع", "شهري", "عربون"],
  },
  {
    label: { en: "Uniforms, books and meals", ar: "الزي والكتب والوجبات" },
    en: /\b(uniforms?|books?|textbooks?|lunch|lunches|meals?|canteen|cafeteria)\b/,
    ar: ["=زي", "كتب", "=كتاب", "وجب", "مقصف", "غداء"],
  },
  {
    label: { en: "Activities", ar: "الأنشطة" },
    en: /\b(clubs?|sports?|swimming|trips?|activities)\b/,
    ar: ["أنشطة", "نشاط", "=رياضة", "سباحة", "رحلات", "=نادي", "=أندية"],
  },
  {
    label: { en: "Available places", ar: "المقاعد المتاحة" },
    en: /\b(seats?|vacanc(y|ies)|places|waiting list|waitlist|capacity|class sizes?)\b/,
    ar: ["شاغر", "مقاعد", "=مقعد", "انتظار"],
  },
  {
    label: { en: "Curriculum, results and accreditation", ar: "المنهج والنتائج والاعتماد" },
    en: /\b(rank\w*|results?|ratings?|accredit\w*|inspections?|reviews?|curriculum)\b/,
    ar: ["تصنيف", "نتائج", "اعتماد", "معتمد", "منهج", "مناهج"],
  },
  {
    label: { en: "Staff", ar: "الكادر التعليمي" },
    en: /\b(teachers?|staff|principal|head ?teacher)\b/,
    ar: ["معلم", "=مدرس", "=مدرسين", "=مدرسون", "=مدير"],
  },
  {
    label: { en: "Accommodation and visas", ar: "السكن والتأشيرات" },
    en: /\b(visas?|accommodation|hostel|boarding|dorm\w*)\b/,
    ar: ["تأشير", "سكن"],
  },
  {
    label: { en: "Other currencies", ar: "العملات الأخرى" },
    en: /\b(usd|dollars?|sar|riyals?|euros?|eur|gbp)\b|\$/,
    ar: ["دولار", "ريال", "يورو"],
  },
  {
    label: { en: "Late applications", ar: "التقديم المتأخر" },
    en: /\b(late|after the (deadline|closing)|exten(d|ded|sion))\b/,
    ar: ["متأخر", "تمديد"],
  },
  {
    label: { en: "Other academic years", ar: "الأعوام الدراسية الأخرى" },
    en: /\b((last|previous|next|following) (academic |school )?year)\b/,
    ar: ["الماضي", "السابق", "القادم", "المقبل"],
  },
  {
    label: { en: "Other school stages", ar: "المراحل الدراسية الأخرى" },
    en: /\b(nursery|pre-?school|secondary|high school|middle school|sixth form|university|college|diploma)\b/,
    ar: ["حضان", "ثانوي", "إعدادي", "متوسط", "جامع", "دبلوم"],
  },
  {
    label: { en: "Contact details and location", ar: "بيانات التواصل والموقع" },
    en: /\b(phone|email|address|location|located|where)\b/,
    ar: ["هاتف", "بريد", "عنوان", "=أين", "=موقع", "=موقعكم"],
  },
  {
    label: { en: "Term dates and opening hours", ar: "مواعيد الفصول وساعات العمل" },
    en: /\b(start dates?|term dates?|(terms?|school|classes|course) (start|starts|begin|begins)|holidays?|open days?|timings?|hours)\b/,
    ar: ["دوام", "إجاز", "عطل", "يبدأ", "تبدأ", "بداية", "ساعات"],
  },
];

const FEE_COVERAGE: UnpublishedTopic = {
  label: { en: "What the fee covers", ar: "ما يشمله الرسم" },
  en: /\b(includ\w+|cover\w*)\b/,
  ar: ["تشمل", "يشمل", "=شامل", "=شاملة", "تتضمن", "يتضمن"],
};

const OUT_OF_RANGE: Bilingual = {
  en: "A programme for that age, grade or year",
  ar: "برنامج لهذا العمر أو الصف أو العام",
};

const PROGRAMME_NAMES: Record<ProgrammeId, Matcher> = {
  "early-years": {
    en: /\b(early years|kg ?[12]?|kindergarten)\b/,
    ar: ["=رياض", "روضة", "=روضات"],
  },
  primary: { en: /\b(primary|elementary)\b/, ar: ["ابتدائي"] },
  "evening-arabic": { en: /\b(evening|arabic)\b/, ar: ["مسائي", "=دورة", "=العربية"] },
};

const GRADE_WORDS: ReadonlyArray<readonly [cardinal: string, ordinal: string, arabic: string]> = [
  ["one", "first", "الأول"],
  ["two", "second", "الثاني"],
  ["three", "third", "الثالث"],
  ["four", "fourth", "الرابع"],
  ["five", "fifth", "الخامس"],
  ["six", "sixth", "السادس"],
  ["seven", "seventh", "السابع"],
  ["eight", "eighth", "الثامن"],
  ["nine", "ninth", "التاسع"],
  ["ten", "tenth", "العاشر"],
];

function readGrade(text: string): number | null {
  const numeric = text.match(/(?:\bgrade|(?:^|\s)\S{0,2}صف)\s*(\d{1,2})/);
  if (numeric) return Number(numeric[1]);
  // "الحادي عشر" and "الثاني عشر" sit outside every published programme.
  if (/صف (?:ال)?\S+ عشر/.test(text)) return 12;
  for (const [index, [cardinal, ordinal, arabic]] of GRADE_WORDS.entries()) {
    if (
      new RegExp(`\\bgrade ${cardinal}\\b|\\b${ordinal} grade\\b`).test(text) ||
      text.includes(`صف ${normalise(arabic)}`)
    ) {
      return index + 1;
    }
  }
  return null;
}

function readAge(text: string): number | null {
  const match =
    text.match(/\bage[ds]?\s*(?:of |is )?(\d{1,2})\b/) ??
    text.match(/\b(\d{1,2})[\s-]*(?:years?|yrs?)[\s-]*olds?\b/) ??
    text.match(/\b(?:child|son|daughter|kid|he|she) is (\d{1,2})\b/) ??
    text.match(/(?:عمر\S{0,3}|سن\S{0,2})\s+(\d{1,2})(?!\d)/) ??
    text.match(/(?:^|\s)(\d{1,2})\s*(?:سنه|سنوات|اعوام|عاما)/);
  return match ? Number(match[1]) : null;
}

/** True when the question names a year other than the published one. */
function namesOtherYear(text: string): boolean {
  const [start, end] = [2027, 2028];
  return [...text.matchAll(/\b(20\d{2})(?:\s*[/-]\s*(\d{4}|\d{2}))?(?!\d)/g)].some((match) => {
    const first = Number(match[1]);
    if (!match[2]) return first !== start && first !== end;
    return first !== start || Number(match[2].slice(-2)) !== end % 100;
  });
}

/** Words that carry no extra request, so "Tell me about Primary" can be summarised. */
const FILLER = new Set(
  normalise(
    `a about all an and any are at available can courses course details do does for give have hello hi i
     in info information institute is list me more my of offer offered on please program programme programmes
     programs published school show tell the there to us want what whats which you your
     early years kg kg1 kg2 kindergarten primary elementary evening arabic language
     ما ماهي ماذا هي هو هل عن على في من أي كل جميع لديكم عندكم تقدمون تقدم المتاحة المتوفرة المنشورة
     أخبرني أخبروني أريد معلومات تفاصيل البرامج برامج البرنامج برنامج الدورات المعهد المدرسة لو سمحت مرحبا
     السلام عليكم رياض الأطفال الروضة روضة المرحلة الابتدائية الابتدائي دورة اللغة العربية المسائية`,
  ).split(/\s+/),
);

/** Everyday words around a fee, date or age question. They never change what is being asked. */
const CONTEXT = new Set(
  normalise(
    `added adding additional admission admissions after amount annual annually applicable applies apply applying
     application applications as aged by charge charged child children class confirm could current currently
     cut date dates daughter day due each enrol enroll enrolment excluding extra final fits from full girl boy
     grade he her his how if include included includes including inclusive it its join kid kids know last level
     like looking may much need new now old on open or our pay payable per register registration right she son
     stage student students study suit suitable suits teach term terms thank thanks that these this time top
     total tuition until up when will with would year yearly years yr yrs
     ابني ابنتي بنتي طفل طفلي طفلتي ولدي ابن بنت كم متى تبلغ يبلغ قيمة مبلغ الدفع دفع ندفع سنوي سنويا سنوية
     سنة سنوات عام أعوام عاما فصل دراسي دراسية مناسب مناسبة يناسب تناسب تضاف يضاف مضافة مضاف إضافية
     تقديم تسجيل قبول مقبولة يوم تاريخ نهائي حالي حالية مطلوب مطلوبة واحد واحدة الذي التي لي لنا إلى أو مع
     الآن هذا هذه كان تكون يكون شامل شاملة تشمل يشمل ينتهي طالب طلاب للطالب مرحلة`,
  ).split(/\s+/),
);

const GRADE_VOCABULARY = new Set(GRADE_WORDS.flat().map(normalise));

const LIST_REQUEST: Matcher = {
  en: /\b(programmes?|programs?|courses?)\b/,
  ar: ["برامج", "برنامج", "دورات"],
};

/**
 * "Robotics course price" contains a fee word but asks about something else.
 * Any unrecognised word means the question may exceed the records, so it is declined.
 */
function isRecognised(word: string): boolean {
  if (/^\d/.test(word)) return true;
  const variants = tokenVariants(word);
  if (variants.some((v) => FILLER.has(v) || CONTEXT.has(v) || GRADE_VOCABULARY.has(v))) return true;
  return [...Object.values(TOPICS), ...Object.values(PROGRAMME_NAMES), LIST_REQUEST].some(
    (matcher) => matches(matcher, word, [variants]),
  );
}

function unpublished(label: Bilingual | null, locale: Locale): AssistantAnswer {
  const lead = label ? `${label[locale]}: ` : "";
  const status = NOT_PUBLISHED[locale];
  return {
    status: "unpublished",
    lines: [
      lead
        ? `${lead}${locale === "en" ? status.charAt(0).toLowerCase() + status.slice(1) : status}`
        : status,
      CONTACT_ADVICE[locale],
    ],
    chips: [],
  };
}

/** Free text is answered in the language it was written in. */
export function questionLocale(question: string, fallback: Locale): Locale {
  if (/[\u0600-\u06FF]/.test(question)) return "ar";
  if (/[a-z]/i.test(question)) return "en";
  return fallback;
}

/**
 * Keyword matching only: no network and no generated text. Every published answer
 * is assembled from `records`; every other question is declined.
 */
export function answerQuestion(
  question: string,
  records: readonly ProgrammeRecord[],
  locale: Locale,
): AssistantAnswer {
  const text = normalise(question);
  if (!text) return unpublished(null, locale);
  const words = text.split(/\s+/);
  const tokens = words.map(tokenVariants);
  const has = (matcher: Matcher) => matches(matcher, text, tokens);

  const declined = UNPUBLISHED.find(has);
  if (declined) return unpublished(declined.label, locale);
  const asksVat = has(TOPICS.vat);
  if (!asksVat && has(FEE_COVERAGE)) return unpublished(FEE_COVERAGE.label, locale);
  // "Year 3" is a different scheme from the published grades, so it is not mapped by guesswork.
  if (namesOtherYear(text) || /\bkg ?[3-9]|\byear \d{1,2}\b/.test(text)) return unpublished(OUT_OF_RANGE, locale);

  const named = records.filter((record) => has(PROGRAMME_NAMES[record.id]));
  const grade = readGrade(text);
  const age = readAge(text);
  let selected = named.length > 0 ? named : [...records];
  if (grade !== null) {
    selected = selected.filter(({ grades }) => grades && grade >= grades[0] && grade <= grades[1]);
  }
  if (age !== null) {
    selected = selected.filter(({ ages }) => age >= ages[0] && age <= ages[1]);
  }
  if (selected.length === 0) return unpublished(OUT_OF_RANGE, locale);
  if (!words.every(isRecognised)) return unpublished(null, locale);

  const published = (
    parts: Array<{ kind: SourceKind; write: (record: ProgrammeRecord, locale: Locale) => string }>,
  ): AssistantAnswer => ({
    status: "published",
    lines: selected.flatMap((record) => parts.map((part) => part.write(record, locale))),
    chips: selected.flatMap((record) =>
      parts.map((part) => ({ programmeId: record.id, kind: part.kind })),
    ),
  });

  if (has(TOPICS.source)) return published([{ kind: "programme", write: sourceSentence }]);
  const asksFee = has(TOPICS.fee);
  const asksDeadline = has(TOPICS.deadline);
  if (asksFee || asksDeadline || asksVat) {
    return published([
      // The fee sentence already states VAT, so a separate VAT line would repeat it.
      ...(asksVat ? [{ kind: "fee" as const, write: vatSentence }] : []),
      ...(asksFee && !asksVat ? [{ kind: "fee" as const, write: feeSentence }] : []),
      ...(asksDeadline ? [{ kind: "deadline" as const, write: deadlineSentence }] : []),
    ]);
  }
  if (has(TOPICS.year)) return published([{ kind: "programme", write: yearSentence }]);
  if (grade !== null || age !== null || has(TOPICS.age)) {
    return published([{ kind: "programme", write: eligibilitySentence }]);
  }

  const onlyFiller = words.every((word) => FILLER.has(word));
  if (onlyFiller && named.length > 0) {
    return published([
      { kind: "programme", write: eligibilitySentence },
      { kind: "fee", write: feeSentence },
      { kind: "deadline", write: deadlineSentence },
    ]);
  }
  if (onlyFiller && has(LIST_REQUEST)) {
    return published([{ kind: "programme", write: eligibilitySentence }]);
  }
  return unpublished(null, locale);
}

/* ----------------------------------------------------------- AI-readable data */

function tagged(value: Bilingual) {
  return [
    { "@value": value.en, "@language": "en" },
    { "@value": value.ar, "@language": "ar" },
  ];
}

export function programmeJsonLd(record: ProgrammeRecord) {
  return {
    "@type": ["Course", "EducationalOccupationalProgram"],
    name: tagged(record.name),
    educationalLevel: tagged(record.yearGroup),
    typicalAgeRange: `${record.ages[0]}-${record.ages[1]}`,
    applicationDeadline: record.deadline,
    dateModified: record.verified,
    offers: {
      "@type": "Offer",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: record.feeAed,
        priceCurrency: "AED",
        unitText: record.basis.en,
        // Zero-rated or added on top: neither published amount contains VAT.
        valueAddedTaxIncluded: false,
      },
    },
  };
}

/** Shown on the page as a text preview. It is never emitted as live structured data. */
export function demoJsonLd(records: readonly ProgrammeRecord[]) {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: tagged(DEMO_SCHOOL),
    description: tagged(DEMO_LABEL),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Programmes ${DEMO_ACADEMIC_YEAR}`,
      itemListElement: records.map(programmeJsonLd),
    },
  };
}

export function demoLlmsTxt(records: readonly ProgrammeRecord[]): string {
  const lines = [
    `# ${DEMO_SCHOOL.en} — ${DEMO_SCHOOL.ar}`,
    "",
    `> ${DEMO_LABEL.en}`,
    `> ${DEMO_LABEL.ar}`,
  ];
  for (const record of records) {
    lines.push("", `## ${record.name.en} — ${record.name.ar}`, "");
    for (const locale of ["en", "ar"] as const) {
      lines.push(
        `- ${eligibilitySentence(record, locale)}`,
        `- ${feeSentence(record, locale)}`,
        `- ${deadlineSentence(record, locale)}`,
        `- ${sourceSentence(record, locale)}`,
      );
    }
  }
  return `${lines.join("\n")}\n`;
}
