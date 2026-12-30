import type { Locale } from "@/i18n/types";

interface SectionCopy {
  folio: string;
  eyebrow: string;
  headlineBefore: string;
  headlineAccent: string;
  headlineAfter: string;
  description: string;
}

export interface DemoCopy {
  meta: { title: string; description: string };
  homeLabel: string;
  hero: Omit<SectionCopy, "folio"> & {
    primaryCta: string;
    managerCta: string;
    recordLabel: string;
    outputsLabel: string;
    outputs: { website: string; assistant: string; data: string };
  };
  fields: {
    yearGroup: string;
    ages: string;
    fee: string;
    vat: string;
    academicYear: string;
    deadline: string;
    source: string;
    verified: string;
  };
  programmes: SectionCopy & { edited: string };
  view: { label: string; visitor: string; manager: string };
  manager: {
    title: string;
    intro: string;
    programme: string;
    fee: string;
    feeHint: string;
    feeError: string;
    deadline: string;
    deadlineError: string;
    publish: string;
    reset: string;
    published: string;
    resetDone: string;
    localNote: string;
    mirrorTitle: string;
  };
  assistant: SectionCopy & {
    presetsLabel: string;
    presets: string[];
    logLabel: string;
    visitor: string;
    name: string;
    inputLabel: string;
    inputPlaceholder: string;
    send: string;
    privacy: string;
    sources: string;
    chips: { programme: string; fee: string; deadline: string };
    contact: string;
  };
  data: SectionCopy & { formatLabel: string; previewLabel: string };
  enquiry: SectionCopy & {
    nameLabel: string;
    nameValue: string;
    programmeLabel: string;
    questionLabel: string;
    questionValue: string;
    submit: string;
    notice: string;
  };
  footer: { line: string; disclaimer: string; home: string; audit: string };
}

export const DEMO_COPY: Record<Locale, DemoCopy> = {
  en: {
    meta: {
      title: "Al Noor Institute — specimen admissions demo | Safha Jadida",
      description:
        "A specimen with synthetic data: one admissions record feeds a bilingual school website, an admissions assistant and AI-readable data.",
    },
    homeLabel: "Safha Jadida home",
    hero: {
      eyebrow: "Al Noor Institute",
      headlineBefore: "Publish it once. ",
      headlineAccent: "Every answer matches",
      headlineAfter: ".",
      description:
        "One admissions record feeds the school website, the admissions assistant and the data AI tools read. English and Arabic carry the same facts.",
      primaryCta: "See the demo",
      managerCta: "Edit a record",
      recordLabel: "One record",
      outputsLabel: "Three places, same facts",
      outputs: {
        website: "School website",
        assistant: "Admissions assistant",
        data: "AI-readable data",
      },
    },
    fields: {
      yearGroup: "Year group",
      ages: "Age",
      fee: "Fee",
      vat: "VAT",
      academicYear: "Academic year",
      deadline: "Apply by",
      source: "Source",
      verified: "Verified",
    },
    programmes: {
      folio: "01",
      eyebrow: "School website",
      headlineBefore: "Programmes, fees ",
      headlineAccent: "and deadlines",
      headlineAfter: ".",
      description:
        "Each fee shows its basis, VAT, academic year, source and verification date. Switch language and every number stays the same.",
      edited: "Updated in this demo",
    },
    view: { label: "View", visitor: "Family view", manager: "Manager view" },
    manager: {
      title: "Edit one record",
      intro: "Change a fee or a deadline, then publish. All three outputs update together.",
      programme: "Programme",
      fee: "Fee (AED)",
      feeHint: "A whole number from 1 to 999,999",
      feeError: "Enter a whole number from 1 to 999,999.",
      deadline: "Application deadline",
      deadlineError: "Choose a valid date.",
      publish: "Publish change",
      reset: "Reset demo",
      published: "Published. The website, assistant and AI-readable data now match.",
      resetDone: "The original specimen records are back.",
      localNote: "Edits stay in this tab and clear when you reload.",
      mirrorTitle: "What families and AI tools see now",
    },
    assistant: {
      folio: "02",
      eyebrow: "Admissions assistant",
      headlineBefore: "Answers from the record, ",
      headlineAccent: "with the source",
      headlineAfter: ".",
      description:
        "The assistant answers from the published records above. When a fact is unpublished, it says so and points to admissions.",
      presetsLabel: "Try a question",
      presets: [
        "How much is Primary?",
        "When do Early Years applications close?",
        "Is VAT added to the Evening Arabic Course?",
        "Which programme suits a 7-year-old?",
        "Do you offer scholarships?",
        "Is there school transport?",
      ],
      logLabel: "Conversation with the admissions assistant",
      visitor: "Parent",
      name: "Admissions assistant",
      inputLabel: "Ask your own question",
      inputPlaceholder: "e.g. What is the Grade 3 fee?",
      send: "Ask",
      privacy: "Keyword matching runs in this page. Please leave out personal details.",
      sources: "Sources",
      chips: { programme: "Programme", fee: "Fee", deadline: "Deadline" },
      contact: "Contact admissions",
    },
    data: {
      folio: "03",
      eyebrow: "AI-readable data",
      headlineBefore: "The same facts, ",
      headlineAccent: "ready for AI tools",
      headlineAfter: ".",
      description:
        "Search engines and AI tools read structured files. These previews are written from the same records.",
      formatLabel: "Format",
      previewLabel: "Preview",
    },
    enquiry: {
      folio: "04",
      eyebrow: "Contact admissions",
      headlineBefore: "When a person ",
      headlineAccent: "should answer",
      headlineAfter: ".",
      description:
        "On a school’s own site, this form would pass the question to the admissions team. Here it shows sample text.",
      nameLabel: "Parent name",
      nameValue: "Sample parent",
      programmeLabel: "Programme",
      questionLabel: "Question",
      questionValue: "Is there school transport for Grade 2?",
      submit: "Send enquiry",
      notice: "Demo only — nothing is sent",
    },
    footer: {
      line: "The AI platform for education in the Gulf",
      disclaimer:
        "Al Noor Institute is a fictional school. Its programmes, fees and dates were written for this demo.",
      home: "Safha Jadida home",
      audit: "Free Instant Audit",
    },
  },
  ar: {
    meta: {
      title: "معهد النور — نموذج تجريبي للقبول | صفحة جديدة",
      description:
        "نموذج ببيانات افتراضية: سجل قبول واحد يغذّي موقعًا مدرسيًا بلغتين ومساعدًا للقبول وبيانات تقرؤها أدوات الذكاء الاصطناعي.",
    },
    homeLabel: "الصفحة الرئيسية لصفحة جديدة",
    hero: {
      eyebrow: "معهد النور",
      headlineBefore: "انشروا المعلومة مرة، ",
      headlineAccent: "وتتطابق كل الإجابات",
      headlineAfter: "",
      description:
        "سجل قبول واحد يغذّي موقع المدرسة ومساعد القبول والبيانات التي تقرؤها أدوات الذكاء الاصطناعي، والمعلومات نفسها بالعربية والإنجليزية.",
      primaryCta: "شاهدوا النموذج",
      managerCta: "عدّلوا سجلًا",
      recordLabel: "سجل واحد",
      outputsLabel: "ثلاثة أماكن والمعلومات نفسها",
      outputs: {
        website: "موقع المدرسة",
        assistant: "مساعد القبول",
        data: "بيانات للذكاء الاصطناعي",
      },
    },
    fields: {
      yearGroup: "الصف",
      ages: "العمر",
      fee: "الرسم",
      vat: "ضريبة القيمة المضافة",
      academicYear: "العام الدراسي",
      deadline: "آخر موعد للتقديم",
      source: "المصدر",
      verified: "تاريخ التحقق",
    },
    programmes: {
      folio: "01",
      eyebrow: "موقع المدرسة",
      headlineBefore: "البرامج والرسوم ",
      headlineAccent: "ومواعيد التقديم",
      headlineAfter: "",
      description:
        "يظهر مع كل رسم أساس احتسابه وضريبته وعامه الدراسي ومصدره وتاريخ التحقق منه. بدّلوا اللغة وستبقى الأرقام كما هي.",
      edited: "عُدّل في هذا النموذج",
    },
    view: { label: "طريقة العرض", visitor: "عرض الأسرة", manager: "عرض الإدارة" },
    manager: {
      title: "عدّلوا سجلًا واحدًا",
      intro: "غيّروا رسمًا أو موعدًا ثم انشروا التعديل، فيظهر في الأماكن الثلاثة معًا.",
      programme: "البرنامج",
      fee: "الرسم (بالدرهم)",
      feeHint: "رقم صحيح من 1 إلى 999,999",
      feeError: "أدخلوا رقمًا صحيحًا من 1 إلى 999,999.",
      deadline: "آخر موعد للتقديم",
      deadlineError: "اختاروا تاريخًا صحيحًا.",
      publish: "نشر التعديل",
      reset: "إعادة ضبط النموذج",
      published: "نُشر التعديل، وتطابقت معلومات الموقع والمساعد وبيانات الذكاء الاصطناعي.",
      resetDone: "عادت سجلات النموذج الأصلية.",
      localNote: "تبقى التعديلات في هذه النافذة وتزول عند إعادة تحميل الصفحة.",
      mirrorTitle: "ما تراه الأسر وأدوات الذكاء الاصطناعي الآن",
    },
    assistant: {
      folio: "02",
      eyebrow: "مساعد القبول",
      headlineBefore: "إجابات من السجل، ",
      headlineAccent: "ومعها المصدر",
      headlineAfter: "",
      description:
        "يجيب المساعد من السجلات المنشورة أعلاه. وإذا كانت المعلومة غير منشورة، أوضح ذلك وأحالكم إلى فريق القبول.",
      presetsLabel: "جرّبوا سؤالًا",
      presets: [
        "كم رسوم المرحلة الابتدائية؟",
        "متى ينتهي التقديم لرياض الأطفال؟",
        "هل تُضاف الضريبة إلى دورة اللغة العربية المسائية؟",
        "ما البرنامج المناسب لطفل عمره 7 سنوات؟",
        "هل تقدمون منحًا دراسية؟",
        "هل يتوفر نقل مدرسي؟",
      ],
      logLabel: "محادثة مع مساعد القبول",
      visitor: "ولي الأمر",
      name: "مساعد القبول",
      inputLabel: "اكتبوا سؤالكم",
      inputPlaceholder: "مثال: كم رسوم الصف الثالث؟",
      send: "إرسال السؤال",
      privacy: "تجري مطابقة الكلمات داخل هذه الصفحة. نرجو عدم كتابة بيانات شخصية.",
      sources: "المصادر",
      chips: { programme: "البرنامج", fee: "الرسم", deadline: "الموعد" },
      contact: "تواصلوا مع فريق القبول",
    },
    data: {
      folio: "03",
      eyebrow: "بيانات للذكاء الاصطناعي",
      headlineBefore: "المعلومات نفسها، ",
      headlineAccent: "جاهزة لأدوات الذكاء الاصطناعي",
      headlineAfter: "",
      description:
        "تقرأ محركات البحث وأدوات الذكاء الاصطناعي ملفات منظمة. وهذه المعاينات مكتوبة من السجلات نفسها.",
      formatLabel: "الصيغة",
      previewLabel: "معاينة",
    },
    enquiry: {
      folio: "04",
      eyebrow: "التواصل مع فريق القبول",
      headlineBefore: "حين يحتاج السؤال ",
      headlineAccent: "إلى إجابة من الفريق",
      headlineAfter: "",
      description:
        "في موقع المدرسة الفعلي، يحيل هذا النموذج السؤال إلى فريق القبول. وهو هنا يعرض نصًا توضيحيًا.",
      nameLabel: "اسم ولي الأمر",
      nameValue: "ولي أمر (مثال)",
      programmeLabel: "البرنامج",
      questionLabel: "السؤال",
      questionValue: "هل يتوفر نقل مدرسي للصف الثاني؟",
      submit: "إرسال الاستفسار",
      notice: "للعرض فقط — لا يُرسل أي شيء",
    },
    footer: {
      line: "منصة الذكاء الاصطناعي للتعليم في الخليج",
      disclaimer: "معهد النور مدرسة افتراضية، وقد كُتبت برامجه ورسومه ومواعيده لهذا النموذج.",
      home: "الصفحة الرئيسية لصفحة جديدة",
      audit: "التشخيص الفوري المجاني",
    },
  },
};
