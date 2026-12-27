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
      description: "Website, admissions agent, and teacher and student assistance — one bilingual system.",
      items: [
        {
          id: "website",
          title: "Website",
          description:
            "Programmes, fees, deadlines and scholarships — fast, bilingual, built to enrol.",
          bullets: [
            "Clear programme and scholarship pages",
            "Fees published with basis, VAT and year",
            "Arabic and English from the same record",
          ],
        },
        {
          id: "agent",
          title: "Admissions agent",
          description:
            "Answers parents and students day and night from verified facts — amount, basis, VAT, year, source. Never invents a fee.",
          bullets: [
            "Verified facts with a source",
            "Refuses unpublished figures",
            "Books a tour or hands off to admissions",
          ],
        },
        {
          id: "assistance",
          title: "Teacher and student assistance",
          description:
            "Works from your approved material. Teachers approve; students understand.",
          bullets: [
            "Uses institution-approved material",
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
        "Parents and students get the published fee, the source, and a clear next step.",
      specimenNote: "Illustrative conversation. Figures verified 17 December 2026.",
      phoneLabel: "Admissions conversation",
      languageToggle: "Conversation language",
      parentLabel: "Parent",
      agentLabel: "Admissions agent",
      published: {
        question: "What are the MBA fees, and is VAT included?",
        answerLead:
          "Abu Dhabi University publishes the MBA fee as AED 2,940 per credit hour. VAT is excluded. Academic year 2026/27.",
        amount: "AED 2,940",
        basis: "Per credit hour",
        vat: "VAT excluded",
        year: "2026/27",
        source: "Source: Abu Dhabi University fees PDF",
        verified: "Verified on 17 December 2026",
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
        handoff: "Human handoff",
      },
      differentiators: [
        "Verified facts with a source",
        "Refuses unpublished figures",
        "Books a tour and hands off to people",
      ],
    },
    parity: {
      folio: "04",
      eyebrow: "Arabic and English",
      headlineBefore: "Your team works in English. ",
      headlineAccent: "Your families read perfect Arabic",
      headlineAfter: ".",
      description:
        "Most Gulf institutions run on English-speaking teams — but parents and students decide in Arabic. Safha Jadida publishes both from one record, so the fee, deadline and scholarship a family reads in Arabic is exactly what your team approved in English. No second-class translation. No mismatched pages.",
      proofPoints: [
        "One record, two languages — update once, both publish",
        "Arabic written natively, RTL by design — never machine-translated leftovers",
        "Nothing publishes in one language alone",
      ],
      englishSideLabel: "English — what your team publishes",
      arabicSideLabel: "العربية — ما تقرأه العائلة",
      englishFeeTitle: "MBA fee",
      arabicFeeTitle: "رسوم الماجستير في إدارة الأعمال",
      englishAmount: "AED 2,940",
      arabicAmount: "2,940 درهمًا",
      englishChips: ["per credit hour", "VAT excluded", "2026/27"],
      arabicChips: ["للساعة المعتمدة", "غير شاملة ضريبة القيمة المضافة", "2026/27"],
      englishSource: "Source verified 17 Dec 2026",
      arabicSource: "مصدر موثّق في 17 ديسمبر 2026",
      badge: "One record · سجل واحد",
      footer: "Update the fee once — both languages change together. / حدّث الرسم مرة واحدة، تتحدث اللغتان معًا.",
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
      headlineBefore: "منصة واحدة. ",
      headlineAccent: "ثلاث طرق تخدم مؤسستك",
      headlineAfter: ".",
      description: "الموقع ووكيل القبول ومساندة المعلمين والطلاب — نظام واحد بالعربية والإنجليزية.",
      items: [
        {
          id: "website",
          title: "الموقع",
          description:
            "البرامج والرسوم والمواعيد والمنح — سريعة، بالعربية والإنجليزية، ومبنية لجذب المتقدمين.",
          bullets: [
            "صفحات واضحة للبرامج والمنح",
            "رسوم منشورة مع الأساس والضريبة والعام",
            "العربية والإنجليزية من السجل نفسه",
          ],
        },
        {
          id: "agent",
          title: "وكيل القبول",
          description:
            "يجيب أولياء الأمور والطلبة ليلًا ونهارًا من حقائق موثّقة — المبلغ والأساس والضريبة والعام والمصدر. ولا يختلق رسمًا.",
          bullets: [
            "حقائق موثّقة مع المصدر",
            "يرفض الأرقام غير المنشورة",
            "يحجز جولة أو يحوّل إلى القبول",
          ],
        },
        {
          id: "assistance",
          title: "مساندة المعلمين والطلاب",
          description:
            "يعمل من المادة التي تعتمدونها. يراجع المعلم، ويفهم الطالب.",
          bullets: [
            "يعتمد على مادة المؤسسة المعتمدة",
            "مراجعة المعلم قبل الاستخدام",
            "العربية والإنجليزية بجودة كاملة",
          ],
        },
      ],
    },
    agent: {
      folio: "03",
      eyebrow: "وكيل القبول",
      headlineBefore: "يجيب ليلًا ونهارًا، ",
      headlineAccent: "من حقائق موثّقة",
      headlineAfter: ".",
      description:
        "يحصل أولياء الأمور والطلبة على الرسم المنشور ومصدره وخطوة تالية واضحة.",
      specimenNote: "محادثة توضيحية. الأرقام موثّقة في 17 ديسمبر 2026.",
      phoneLabel: "محادثة قبول",
      languageToggle: "لغة المحادثة",
      parentLabel: "ولي الأمر",
      agentLabel: "وكيل القبول",
      published: {
        question: "كم رسوم ماجستير إدارة الأعمال، وهل تشمل ضريبة القيمة المضافة؟",
        answerLead:
          "تنشر جامعة أبوظبي رسم ماجستير إدارة الأعمال: 2,940 درهمًا للساعة المعتمدة الواحدة. الضريبة غير مشمولة. العام الأكاديمي 2026/27.",
        amount: "2,940 درهمًا",
        basis: "للساعة المعتمدة الواحدة",
        vat: "غير شاملة ضريبة القيمة المضافة",
        year: "2026/27",
        source: "المصدر: ملف رسوم جامعة أبوظبي",
        verified: "تم التحقق بتاريخ 17 ديسمبر 2026",
      },
      unpublished: {
        question: "كم رسم ماجستير إدارة الأعمال في جامعة دبي؟",
        refusal:
          "الرسم الحالي لماجستير إدارة الأعمال في جامعة دبي غير منشور. لن أختلق رقمًا. يمكنني توصيلكم بالقبول.",
      },
      actions: {
        tour: "احجزوا جولة",
        apply: "ابدأوا التقديم",
        admissions: "تحدثوا إلى القبول",
        handoff: "التحويل إلى موظف",
      },
      differentiators: [
        "حقائق موثّقة مع المصدر",
        "يرفض الأرقام غير المنشورة",
        "يحجز جولة ويحوّل إلى الفريق",
      ],
    },
    parity: {
      folio: "04",
      eyebrow: "العربية والإنجليزية",
      headlineBefore: "فريقكم يعمل بالإنجليزية. ",
      headlineAccent: "وعائلات طلابكم تقرأ عربية متقنة",
      headlineAfter: ".",
      description:
        "أغلب مؤسسات الخليج تعمل بفرق ناطقة بالإنجليزية، لكن قرار الالتحاق يُتخذ غالبًا بالعربية. صفحة جديدة تنشر اللغتين من سجل واحد، فيكون الرسم والموعد والمنحة التي تقرأها العائلة بالعربية هي نفسها ما اعتمده فريقكم بالإنجليزية. لا ترجمة من الدرجة الثانية، ولا صفحات غير متطابقة.",
      proofPoints: [
        "سجل واحد ولغتان — حدّثوا مرة واحدة، وتُنشر الصفحتان معًا",
        "عربية مكتوبة أصلًا، واتجاهها من اليمين مصمَّم معها — بلا بقايا ترجمة آلية",
        "لا يُنشر شيء بلغة واحدة دون الأخرى",
      ],
      englishSideLabel: "English — what your team publishes",
      arabicSideLabel: "العربية — ما تقرأه العائلة",
      englishFeeTitle: "MBA fee",
      arabicFeeTitle: "رسوم الماجستير في إدارة الأعمال",
      englishAmount: "AED 2,940",
      arabicAmount: "2,940 درهمًا",
      englishChips: ["per credit hour", "VAT excluded", "2026/27"],
      arabicChips: ["للساعة المعتمدة", "غير شاملة ضريبة القيمة المضافة", "2026/27"],
      englishSource: "Source verified 17 Dec 2026",
      arabicSource: "مصدر موثّق في 17 ديسمبر 2026",
      badge: "One record · سجل واحد",
      footer: "Update the fee once — both languages change together. / حدّث الرسم مرة واحدة، تتحدث اللغتان معًا.",
      englishLabel: "English",
      arabicLabel: "العربية",
      amountLabel: "مبلغ الرسم",
      basisLabel: "أساس احتساب الرسوم",
      vatLabel: "حالة الضريبة",
      yearLabel: "العام الأكاديمي",
      publishedAmount: "2,940 درهمًا",
      publishedBasis: "للساعة المعتمدة الواحدة",
      publishedVat: "غير شاملة ضريبة القيمة المضافة",
      publishedYear: "2026/27",
    },
    founding: {
      line: "نستقبل الآن المؤسسات المؤسسة في أنحاء الخليج.",
    },
  },
};
