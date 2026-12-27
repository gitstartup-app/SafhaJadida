type Locale = "en" | "ar";

export const INSTITUTION_TYPES = ["university", "college", "school"] as const;
export type InstitutionType = (typeof INSTITUTION_TYPES)[number];

export function isInstitutionType(value: string): value is InstitutionType {
  return (INSTITUTION_TYPES as readonly string[]).includes(value);
}

export interface DoorCopy {
  id: "website" | "agent" | "assistance";
  title: string;
  description: string;
  bullets: [string, string, string];
}

export interface HomepageCopy {
  doors: {
    folio: string;
    eyebrow: string;
    headlineBefore: string;
    headlineAccent: string;
    headlineAfter: string;
    description: string;
    items: [DoorCopy, DoorCopy, DoorCopy];
  };
  agent: {
    folio: string;
    eyebrow: string;
    headlineBefore: string;
    headlineAccent: string;
    headlineAfter: string;
    description: string;
    specimenNote: string;
    phoneLabel: string;
    languageToggle: string;
    parentLabel: string;
    agentLabel: string;
    published: {
      question: string;
      answerLead: string;
      amount: string;
      basis: string;
      vat: string;
      year: string;
      source: string;
      verified: string;
    };
    unpublished: {
      question: string;
      refusal: string;
    };
    actions: {
      tour: string;
      apply: string;
      admissions: string;
      handoff: string;
    };
    differentiators: [string, string, string];
  };
  parity: {
    folio: string;
    eyebrow: string;
    headlineBefore: string;
    headlineAccent: string;
    headlineAfter: string;
    description: string;
    proofPoints: [string, string, string];
    englishSideLabel: string;
    arabicSideLabel: string;
    englishFeeTitle: string;
    arabicFeeTitle: string;
    englishAmount: string;
    arabicAmount: string;
    englishChips: [string, string, string];
    arabicChips: [string, string, string];
    englishSource: string;
    arabicSource: string;
    badge: string;
    footer: string;
    englishLabel: string;
    arabicLabel: string;
    amountLabel: string;
    basisLabel: string;
    vatLabel: string;
    yearLabel: string;
    publishedAmount: string;
    publishedBasis: string;
    publishedVat: string;
    publishedYear: string;
  };
  founding: {
    line: string;
  };
}

export const HOMEPAGE_COPY: Record<Locale, HomepageCopy> = {
  en: {
    doors: {
      folio: "02",
      eyebrow: "Platform",
      headlineBefore: "One platform. ",
      headlineAccent: "Three ways it works for you",
      headlineAfter: ".",
      description:
        "Website, admissions agent, and smart AI assistant for teachers and students — one bilingual system.",
      items: [
        {
          id: "website",
          title: "Website",
          description:
            "Programmes, fees, deadlines and scholarships — fast, bilingual, built to enrol.",
          bullets: [
            "Clear programme and scholarship pages",
            "Fees with basis, VAT and year",
            "Arabic and English from the same record",
          ],
        },
        {
          id: "agent",
          title: "Admissions agent",
          description:
            "Answers day and night from verified facts — amount, basis, VAT, year, source. It never invents a fee.",
          bullets: [
            "Verified facts with a source",
            "Refuses unpublished figures",
            "Books a tour or hands off to admissions",
          ],
        },
        {
          id: "assistance",
          title: "Smart AI assistant for teachers and students",
          description:
            "Works from your approved material. Teachers approve. Students understand.",
          bullets: [
            "Your approved material only",
            "Teacher review before use",
            "Arabic and English at full quality",
          ],
        },
      ],
    },
    agent: {
      folio: "03",
      eyebrow: "Admissions agent",
      headlineBefore: "Answers day and night, ",
      headlineAccent: "from verified facts",
      headlineAfter: ".",
      description:
        "The published fee, its source, and a clear next step — in Arabic or English.",
      specimenNote: "Figures verified 17 December 2026.",
      phoneLabel: "Admissions conversation",
      languageToggle: "Conversation language",
      parentLabel: "Parent",
      agentLabel: "Agent",
      published: {
        question: "What are the MBA fees, and is VAT included?",
        answerLead:
          "Abu Dhabi University publishes the MBA fee as AED 2,940 per credit hour. VAT is excluded. Academic year 2026/27.",
        amount: "AED 2,940",
        basis: "Per credit hour",
        vat: "VAT excluded",
        year: "2026/27",
        source: "Source: Abu Dhabi University fees PDF",
        verified: "Verified 17 December 2026",
      },
      unpublished: {
        question: "What is the University of Dubai MBA fee?",
        refusal:
          "The current MBA fee for the University of Dubai is not published. I will not invent a figure. I can connect you with admissions.",
      },
      actions: {
        tour: "Book a tour",
        apply: "Start application",
        admissions: "Talk to admissions",
        handoff: "Talk to admissions",
      },
      differentiators: [
        "Verified facts with a source",
        "Refuses unpublished figures",
        "Books a tour, hands off to people",
      ],
    },
    parity: {
      folio: "04",
      eyebrow: "Arabic and English",
      headlineBefore: "Arabic and English, ",
      headlineAccent: "equal in every detail",
      headlineAfter: ".",
      description:
        "One record publishes both languages — every programme, fee, deadline and scholarship, complete and identical in Arabic and English. Arabic written natively with true RTL design, English equally precise. Update once, both languages stay in step. No missing pages, no mismatched facts, no second-class version.",
      proofPoints: [
        "One record, two languages — update once, both publish",
        "Arabic written natively, RTL by design",
        "Nothing publishes in one language alone",
      ],
      englishSideLabel: "English",
      arabicSideLabel: "العربية",
      englishFeeTitle: "MBA fee",
      arabicFeeTitle: "رسوم الماجستير في إدارة الأعمال",
      englishAmount: "AED 2,940",
      arabicAmount: "2,940 درهمًا",
      englishChips: ["Per credit hour", "VAT excluded", "2026/27"],
      arabicChips: ["للساعة المعتمدة", "غير شاملة ضريبة القيمة المضافة", "2026/27"],
      englishSource: "Source verified 17 Dec 2026",
      arabicSource: "مصدر موثّق في 17 ديسمبر 2026",
      badge: "One record · سجل واحد",
      footer: "Update the fee once — both languages change together.",
      englishLabel: "English",
      arabicLabel: "العربية",
      amountLabel: "Fee amount",
      basisLabel: "Fee basis",
      vatLabel: "VAT status",
      yearLabel: "Academic year",
      publishedAmount: "AED 2,940",
      publishedBasis: "Per credit hour",
      publishedVat: "VAT excluded",
      publishedYear: "2026/27",
    },
    founding: {
      line: "Now onboarding founding institutions across the Gulf.",
    },
  },
  ar: {
    doors: {
      folio: "02",
      eyebrow: "المنصة",
      headlineBefore: "منصة واحدة، ",
      headlineAccent: "تعمل لصالحكم بثلاث طرق",
      headlineAfter: ".",
      description: "الموقع، ووكيل القبول، ومساعد ذكاء اصطناعي ذكي للمعلمين والطلاب — نظام واحد ثنائي اللغة.",
      items: [
        {
          id: "website",
          title: "الموقع",
          description:
            "البرامج والرسوم والمواعيد والمنح — سريع، ثنائي اللغة، ومصمم لزيادة الالتحاق.",
          bullets: [
            "صفحات واضحة للبرامج والمنح",
            "رسوم مع الأساس والضريبة والعام الدراسي",
            "العربية والإنجليزية من السجل نفسه",
          ],
        },
        {
          id: "agent",
          title: "وكيل القبول",
          description:
            "يجيب ليلًا ونهارًا من معلومات موثّقة: المبلغ والأساس والضريبة والعام والمصدر. ولا يخترع رسمًا أبدًا.",
          bullets: [
            "معلومات موثّقة مع مصدرها",
            "يرفض الأرقام غير المنشورة",
            "يحجز جولة أو يحوّل إلى فريق القبول",
          ],
        },
        {
          id: "assistance",
          title: "مساعد ذكاء اصطناعي ذكي للمعلمين والطلاب",
          description: "يعمل من موادكم المعتمدة. المعلم يعتمد، والطالب يفهم.",
          bullets: [
            "موادكم المعتمدة فقط",
            "مراجعة المعلم قبل الاستخدام",
            "العربية والإنجليزية بجودة كاملة",
          ],
        },
      ],
    },
    agent: {
      folio: "03",
      eyebrow: "وكيل القبول",
      headlineBefore: "إجابات ليلًا ونهارًا، ",
      headlineAccent: "من معلومات موثّقة",
      headlineAfter: ".",
      description:
        "الرسم المنشور ومصدره وخطوة تالية واضحة — بالعربية أو الإنجليزية.",
      specimenNote: "تم التحقق من الأرقام في 17 ديسمبر 2026.",
      phoneLabel: "محادثة قبول",
      languageToggle: "لغة المحادثة",
      parentLabel: "ولي الأمر",
      agentLabel: "وكيل القبول",
      published: {
        question: "كم رسوم الماجستير في إدارة الأعمال؟ وهل تشمل ضريبة القيمة المضافة؟",
        answerLead:
          "تنشر جامعة أبوظبي رسم الماجستير في إدارة الأعمال بواقع 2,940 درهمًا للساعة المعتمدة، غير شامل ضريبة القيمة المضافة، للعام الدراسي 2026/27.",
        amount: "2,940 درهمًا",
        basis: "للساعة المعتمدة",
        vat: "غير شاملة الضريبة",
        year: "2026/27",
        source: "المصدر: جدول رسوم جامعة أبوظبي",
        verified: "تم التحقق في 17 ديسمبر 2026",
      },
      unpublished: {
        question: "وكم رسوم البرنامج نفسه في جامعة دبي؟",
        refusal:
          "الرسم الحالي غير منشور على موقع الجامعة، ولن أخترع رقمًا. يمكنني تحويلكم إلى فريق القبول.",
      },
      actions: {
        tour: "احجز جولة",
        apply: "ابدأ التقديم",
        admissions: "تحدث إلى فريق القبول",
        handoff: "تحدث إلى فريق القبول",
      },
      differentiators: [
        "معلومات موثّقة مع مصدرها",
        "يرفض الأرقام غير المنشورة",
        "يحجز جولة ويحوّل إلى الفريق عند الحاجة",
      ],
    },
    parity: {
      folio: "04",
      eyebrow: "العربية والإنجليزية",
      headlineBefore: "العربية والإنجليزية، ",
      headlineAccent: "متساويتان في كل تفصيلة",
      headlineAfter: ".",
      description:
        "سجل واحد ينشر اللغتين معًا: كل برنامج ورسم وموعد ومنحة، كاملة ومتطابقة بالعربية والإنجليزية. عربية مكتوبة بأسلوب أصيل وتصميم يراعي اتجاهها، وإنجليزية بالدقة نفسها. حدّث مرة واحدة، وتبقى اللغتان متزامنتين. لا صفحات ناقصة، ولا معلومات متضاربة، ولا نسخة من الدرجة الثانية.",
      proofPoints: [
        "سجل واحد ولغتان — حدّث مرة واحدة وتنشر اللغتان",
        "عربية أصيلة وتصميم يراعي الاتجاه",
        "لا يُنشر شيء بلغة واحدة وحدها",
      ],
      englishSideLabel: "English",
      arabicSideLabel: "العربية",
      englishFeeTitle: "MBA fee",
      arabicFeeTitle: "رسوم الماجستير في إدارة الأعمال",
      englishAmount: "AED 2,940",
      arabicAmount: "2,940 درهمًا",
      englishChips: ["Per credit hour", "VAT excluded", "2026/27"],
      arabicChips: ["للساعة المعتمدة", "غير شاملة ضريبة القيمة المضافة", "2026/27"],
      englishSource: "Source verified 17 Dec 2026",
      arabicSource: "مصدر موثّق في 17 ديسمبر 2026",
      badge: "One record · سجل واحد",
      footer: "حدّث الرسم مرة واحدة، تتحدث اللغتان معًا.",
      englishLabel: "English",
      arabicLabel: "العربية",
      amountLabel: "مبلغ الرسم",
      basisLabel: "أساس احتساب الرسوم",
      vatLabel: "حالة الضريبة",
      yearLabel: "العام الدراسي",
      publishedAmount: "2,940 درهمًا",
      publishedBasis: "للساعة المعتمدة",
      publishedVat: "غير شاملة الضريبة",
      publishedYear: "2026/27",
    },
    founding: {
      line: "نستقبل الآن المؤسسات المؤسسة الأولى في الخليج.",
    },
  },
};
