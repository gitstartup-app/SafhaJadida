type Locale = "en" | "ar";

export const INSTITUTION_TYPES = ["university", "college", "school"] as const;
export type InstitutionType = (typeof INSTITUTION_TYPES)[number];

export function isInstitutionType(value: string): value is InstitutionType {
  return (INSTITUTION_TYPES as readonly string[]).includes(value);
}

export interface DoorCopy {
  id: "website" | "agent" | "assistance";
  href: string;
  title: string;
  description: string;
  proof: string;
  linkLabel: string;
}

export interface ComparisonRow {
  label: string;
  chatbot: string;
  agent: string;
}

export interface HomepageCopy {
  doors: {
    folio: string;
    eyebrow: string;
    headlineBefore: string;
    headlineAccent: string;
    headlineAfter: string;
    description: string;
    foundationLabel: string;
    foundation: string;
    items: [DoorCopy, DoorCopy, DoorCopy];
  };
  agent: {
    folio: string;
    eyebrow: string;
    headlineBefore: string;
    headlineAccent: string;
    headlineAfter: string;
    description: string;
    specimenLabel: string;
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
      deadline: string;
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
    comparisonHeading: string;
    comparisonColumns: { topic: string; chatbot: string; agent: string };
    comparison: ComparisonRow[];
    guardrail: string;
  };
  parity: {
    folio: string;
    eyebrow: string;
    headlineBefore: string;
    headlineAccent: string;
    headlineAfter: string;
    description: string;
    staffNote: string;
    familyNote: string;
    factLabel: string;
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
    blockedTitle: string;
    blockedBody: string;
    blockedArabic: string;
  };
  founding: {
    folio: string;
    eyebrow: string;
    headlineBefore: string;
    headlineAccent: string;
    headlineAfter: string;
    description: string;
    capacityNote: string;
    points: string[];
    emptyNote: string;
    cta: string;
  };
}

export const HOMEPAGE_COPY: Record<Locale, HomepageCopy> = {
  en: {
    doors: {
      folio: "02",
      eyebrow: "ONE PLATFORM, THREE DOORS",
      headlineBefore: "One verified foundation. ",
      headlineAccent: "Three doors",
      headlineAfter: ".",
      description:
        "Safha Jadida is being built as one platform. The website, the admissions agent, and teacher and student assistance all read from the same verified facts.",
      foundationLabel: "Shared foundation",
      foundation: "Verified facts · Arabic = English · Your approved material",
      items: [
        {
          id: "website",
          href: "#hero-specimen",
          title: "Website",
          description:
            "The institutional front door: programmes, fees, deadlines and scholarships, published in Arabic and English from one record.",
          proof: "Arabic = English, enforced before publication.",
          linkLabel: "See the website specimen",
        },
        {
          id: "agent",
          href: "#agent",
          title: "Admissions agent",
          description:
            "Specified to answer parents and students from verified facts, cite the source, and refuse to invent unpublished information.",
          proof: "Phased module after Platform Launch. Not a live client deployment.",
          linkLabel: "See the admissions-agent specimen",
        },
        {
          id: "assistance",
          href: "#assistance",
          title: "Teacher and student assistance",
          description:
            "Specified to use institution-approved educational material, with teacher review before generated content is used.",
          proof: "Phased module after Platform Launch. Not a live client deployment.",
          linkLabel: "Read how approved material is used",
        },
      ],
    },
    agent: {
      folio: "03",
      eyebrow: "ADMISSIONS AGENT",
      headlineBefore: "Answers at 2am, ",
      headlineAccent: "from verified facts",
      headlineAfter: ".",
      description:
        "The admissions agent is being built to answer families from the same structured facts the website publishes. The conversation below is an illustrative specimen. It is not a live deployed agent.",
      specimenLabel: "Illustrative specimen — not a live agent",
      specimenNote:
        "Figures below are copied from the Safha Jadida tuition register, verified on 17 December 2026. They are not a custom quotation, and they are not a claim that this agent is already deployed for clients.",
      phoneLabel: "Illustrative admissions conversation",
      languageToggle: "Specimen language",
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
        deadline:
          "The specimen website door shows a next application deadline of 15 May 2027. Confirm the current deadline with admissions.",
      },
      unpublished: {
        question: "What is the University of Dubai MBA fee?",
        refusal:
          "The current MBA fee for the University of Dubai is not published on the university website. I will not invent a figure. I can connect you with admissions.",
      },
      actions: {
        tour: "Book a tour",
        apply: "Start application",
        admissions: "Talk to admissions",
        handoff: "Human handoff",
      },
      comparisonHeading: "Chatbot and admissions agent",
      comparisonColumns: {
        topic: "Question",
        chatbot: "Typical chatbot",
        agent: "Admissions agent",
      },
      comparison: [
        {
          label: "Source of truth",
          chatbot: "Scripts, PDFs, or an ungoverned knowledge dump.",
          agent: "Verified institutional facts, with a source and a date.",
        },
        {
          label: "Fee answers",
          chatbot: "May paraphrase a brochure or omit VAT and basis.",
          agent: "Amount, basis, VAT status, academic year, source and verification date.",
        },
        {
          label: "Unknown information",
          chatbot: "Often fills the gap with a plausible answer.",
          agent: "States that the fact is unpublished and refuses to invent it.",
        },
        {
          label: "Arabic quality",
          chatbot: "Often a secondary translation of an English script.",
          agent: "Arabic written as originally authored, from the same fact record.",
        },
        {
          label: "Actions",
          chatbot: "Usually ends at a message or a generic contact form.",
          agent: "Book a tour, start an application, or talk to admissions.",
        },
        {
          label: "Follow-up",
          chatbot: "Little record of what was asked or left unanswered.",
          agent: "Unanswered questions return to the institution for review.",
        },
        {
          label: "Intended outcome",
          chatbot: "Deflect routine questions.",
          agent: "Give a family a verified answer, then a clear next step.",
        },
      ],
      guardrail: "No admissions decisions. No invented fees. Judgement stays with your team.",
    },
    parity: {
      folio: "04",
      eyebrow: "ARABIC AT FULL QUALITY. ENGLISH FOR YOUR TEAM.",
      headlineBefore: "One fact. ",
      headlineAccent: "Two complete languages",
      headlineAfter: ".",
      description:
        "Staff work in English by default. Families receive Arabic that reads as originally written. Both languages are rendered from the same verified record.",
      staffNote: "Staff work in English by default.",
      familyNote: "Families receive full-quality Arabic.",
      factLabel: "Verified fact record",
      englishLabel: "English publication",
      arabicLabel: "Arabic publication",
      amountLabel: "Fee amount",
      basisLabel: "Fee basis",
      vatLabel: "VAT status",
      yearLabel: "Academic year",
      publishedAmount: "AED 2,940",
      publishedBasis: "Per credit hour",
      publishedVat: "VAT excluded",
      publishedYear: "2026/27",
      blockedTitle: "Publish-blocked",
      blockedBody:
        "If the Arabic rendering is missing, neither language is published. One language cannot go live before the other is ready.",
      blockedArabic: "Arabic rendering missing — publication held.",
    },
    founding: {
      folio: "06",
      eyebrow: "FOUNDING INSTITUTIONS",
      headlineBefore: "A founding cohort, ",
      headlineAccent: "limited by delivery capacity",
      headlineAfter: ".",
      description:
        "Safha Jadida is being built with a small founding cohort of Gulf universities, colleges and schools. Places are limited by the team’s delivery capacity, not by a countdown or a promotional quota.",
      capacityNote:
        "We do not publish a timer, a remaining-seat count, or a list of participating institutions. No founding partners are named here.",
      points: [
        "The website door is the first delivery.",
        "The admissions agent and teacher assistance follow as phased modules after launch.",
        "Founding intent is recorded on the inquiry form so the conversation starts with that context.",
      ],
      emptyNote: "This section does not invent clients, logos, or adoption claims.",
      cta: "Register founding interest",
    },
  },
  ar: {
    doors: {
      folio: "02",
      eyebrow: "منصة واحدة، وثلاثة أبواب",
      headlineBefore: "أساس موثّق واحد. ",
      headlineAccent: "وثلاثة أبواب",
      headlineAfter: ".",
      description:
        "تُبنى صفحة جديدة منصة واحدة. يقرأ الموقع ووكيل القبول ومساعدة المعلم والطالب من الحقائق الموثّقة نفسها.",
      foundationLabel: "الأساس المشترك",
      foundation: "حقائق موثّقة · العربية تطابق الإنجليزية · المادة التي تعتمدونها",
      items: [
        {
          id: "website",
          href: "#hero-specimen",
          title: "الموقع",
          description:
            "الباب الأول للمؤسسة: البرامج والرسوم والمواعيد والمنح، منشورة بالعربية والإنجليزية من سجل واحد.",
          proof: "العربية تطابق الإنجليزية، ويُفرَض ذلك قبل النشر.",
          linkLabel: "شاهدوا نموذج الموقع",
        },
        {
          id: "agent",
          href: "#agent",
          title: "وكيل القبول",
          description:
            "مواصفاته أن يجيب أولياء الأمور والطلبة من حقائق موثّقة، ويذكر المصدر، ويرفض اختلاق ما لم يُنشر.",
          proof: "وحدة مرحلية بعد إطلاق المنصة. ليست نشرًا قائمًا لدى العملاء.",
          linkLabel: "شاهدوا نموذج وكيل القبول",
        },
        {
          id: "assistance",
          href: "#assistance",
          title: "مساعدة المعلم والطالب",
          description:
            "مواصفاتها أن تعتمد على المادة التعليمية التي تعتمدها المؤسسة، مع مراجعة المعلم قبل استخدام أي محتوى مولَّد.",
          proof: "وحدة مرحلية بعد إطلاق المنصة. ليست نشرًا قائمًا لدى العملاء.",
          linkLabel: "اقرأوا كيف تُستخدم المادة المعتمدة",
        },
      ],
    },
    agent: {
      folio: "03",
      eyebrow: "وكيل القبول",
      headlineBefore: "إجابات في الثانية صباحًا، ",
      headlineAccent: "من حقائق موثّقة",
      headlineAfter: ".",
      description:
        "يُبنى وكيل القبول ليجيب الأسر من الحقائق المنظّمة نفسها التي ينشرها الموقع. المحادثة أدناه نموذج توضيحي. وهي ليست وكيلًا منشورًا يعمل الآن.",
      specimenLabel: "نموذج توضيحي — ليس وكيلًا حيًّا",
      specimenNote:
        "الأرقام أدناه منقولة من سجل الرسوم الدراسية في صفحة جديدة، وتم التحقق منها بتاريخ 17 ديسمبر 2026. ليست عرض سعر مخصصًا، وليست ادّعاءً بأن هذا الوكيل منشور لدى العملاء.",
      phoneLabel: "محادثة قبول توضيحية",
      languageToggle: "لغة النموذج",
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
        deadline:
          "يُظهر نموذج باب الموقع موعدًا تاليًا للتقديم في 15 مايو 2027. أكّدوا الموعد الحالي مع القبول.",
      },
      unpublished: {
        question: "كم رسم ماجستير إدارة الأعمال في جامعة دبي؟",
        refusal:
          "الرسم الحالي لماجستير إدارة الأعمال في جامعة دبي غير منشور على موقع الجامعة. لن أختلق رقمًا. يمكنني توصيلكم بالقبول.",
      },
      actions: {
        tour: "احجزوا جولة",
        apply: "ابدأوا التقديم",
        admissions: "تحدثوا إلى القبول",
        handoff: "التحويل إلى موظف",
      },
      comparisonHeading: "روبوت المحادثة ووكيل القبول",
      comparisonColumns: {
        topic: "السؤال",
        chatbot: "روبوت محادثة معتاد",
        agent: "وكيل القبول",
      },
      comparison: [
        {
          label: "مصدر الحقيقة",
          chatbot: "نصوص جاهزة، أو ملفات PDF، أو معرفة غير محكومة.",
          agent: "حقائق مؤسسية موثّقة، مع مصدر وتاريخ.",
        },
        {
          label: "إجابات الرسوم",
          chatbot: "قد يعيد صياغة كتيّب، أو يغفل الضريبة وأساس الاحتساب.",
          agent: "المبلغ، والأساس، وحالة الضريبة، والعام الأكاديمي، والمصدر، وتاريخ التحقق.",
        },
        {
          label: "المعلومة غير المعروفة",
          chatbot: "كثيرًا ما يملأ الفراغ بإجابة تبدو معقولة.",
          agent: "يذكر أن الحقيقة غير منشورة، ويرفض اختلاقها.",
        },
        {
          label: "جودة العربية",
          chatbot: "غالبًا ترجمة ثانوية لنص إنجليزي.",
          agent: "عربية مكتوبة أصلًا، من سجل الحقيقة نفسه.",
        },
        {
          label: "الإجراءات",
          chatbot: "يقف عادة عند رسالة أو نموذج تواصل عام.",
          agent: "حجز جولة، أو بدء التقديم، أو الحديث إلى القبول.",
        },
        {
          label: "المتابعة",
          chatbot: "سجل ضعيف لما سُئل عنه أو بقي بلا جواب.",
          agent: "تعود الأسئلة غير المجابة إلى المؤسسة للمراجعة.",
        },
        {
          label: "الغاية",
          chatbot: "صرف الأسئلة الروتينية.",
          agent: "إعطاء الأسرة جوابًا موثّقًا، ثم خطوة تالية واضحة.",
        },
      ],
      guardrail: "لا قرارات قبول. لا رسوم مختلقة. يبقى الحكم لفريقكم.",
    },
    parity: {
      folio: "04",
      eyebrow: "العربية بجودة كاملة. والإنجليزية لفريق العمل.",
      headlineBefore: "حقيقة واحدة. ",
      headlineAccent: "ولغتان مكتملتان",
      headlineAfter: ".",
      description:
        "يعمل الموظفون بالإنجليزية افتراضيًا. وتتلقى الأسر عربية تُقرأ كأنها كُتبت أصلًا. وتُعرض اللغتان من السجل الموثّق نفسه.",
      staffNote: "يعمل الموظفون بالإنجليزية افتراضيًا.",
      familyNote: "تتلقى الأسر عربية بجودة كاملة.",
      factLabel: "سجل الحقيقة الموثّقة",
      englishLabel: "النشر بالإنجليزية",
      arabicLabel: "النشر بالعربية",
      amountLabel: "مبلغ الرسم",
      basisLabel: "أساس احتساب الرسوم",
      vatLabel: "حالة الضريبة",
      yearLabel: "العام الأكاديمي",
      publishedAmount: "2,940 درهمًا",
      publishedBasis: "للساعة المعتمدة الواحدة",
      publishedVat: "غير شاملة ضريبة القيمة المضافة",
      publishedYear: "2026/27",
      blockedTitle: "النشر موقوف",
      blockedBody:
        "إذا غابت الصياغة العربية، لا تُنشر أي من اللغتين. لا يمكن نشر لغة قبل أن تجهز الأخرى.",
      blockedArabic: "الصياغة العربية غير جاهزة — النشر موقوف.",
    },
    founding: {
      folio: "06",
      eyebrow: "المؤسسات المؤسسة",
      headlineBefore: "مجموعة مؤسسة، ",
      headlineAccent: "يحدّها حجم قدرة التسليم",
      headlineAfter: ".",
      description:
        "تُبنى صفحة جديدة مع مجموعة مؤسسة صغيرة من الجامعات والكليات والمدارس في الخليج. العدد محدود بقدرة الفريق على التسليم، لا بعدّاد تنازلي ولا بحصة ترويجية.",
      capacityNote:
        "لا ننشر مؤقتًا، ولا عدد مقاعد متبقية، ولا قائمة بالمؤسسات المشاركة. لا تُسمّى هنا أي جهة مؤسسة شريكة.",
      points: [
        "باب الموقع هو التسليم الأول.",
        "يأتي وكيل القبول ومساعدة المعلم والطالب وحدتين مرحليتين بعد الإطلاق.",
        "يُسجَّل الاهتمام بالمجموعة المؤسسة في نموذج الاستفسار حتى تبدأ المحادثة بهذا السياق.",
      ],
      emptyNote: "لا يختلق هذا القسم عملاء أو شعارات أو ادّعاءات انتشار.",
      cta: "سجّلوا الاهتمام بالمجموعة المؤسسة",
    },
  },
};
