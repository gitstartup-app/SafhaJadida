import type { Dictionary } from "./types";

export const en: Dictionary = {
  meta: {
    title:
      "Safha Jadida (صفحة جديدة) — Website Renewal for Gulf Universities & Schools",
    description:
      "Safha Jadida renews education websites across the Gulf to be fast, bilingual, AI-ready, and built for admissions — without disrupting IT operations or losing Google rankings.",
    editionLabel: "GULF HIGHER-EDUCATION EDITION",
    skipToContent: "Skip to main content",
  },
  brand: {
    nameEn: "Safha Jadida",
    nameAr: "صفحة جديدة",
    tagline: "A New Page for Gulf Education",
  },
  nav: {
    items: [
      { id: "transformation", label: "Transformation", folio: "02" },
      { id: "impact", label: "Impact", folio: "03" },
      { id: "pricing", label: "Services", folio: "04" },
      { id: "process", label: "Process", folio: "05" },
      { id: "faq", label: "FAQ", folio: "06" },
    ],
    cta: "Free Audit",
    primaryNavLabel: "Primary navigation",
    mobileNavLabel: "Mobile navigation",
    menuOpenLabel: "Open navigation menu",
    menuCloseLabel: "Close navigation menu",
    languageSwitchLabel: "Switch website language",
  },
  spine: {
    edition: "SAFHA JADIDA — GULF ED.",
    chapterPrefix: "FOLIO",
    totalChapters: "07",
  },
  hero: {
    folio: "01",
    eyebrow: "For universities, colleges & schools in the Gulf",
    headlineBefore: "Turn your website visitors into ",
    headlineAccent: "enrolled students",
    headlineAfter: ".",
    description:
      "Safha Jadida renews education websites to be fast, AI-ready, and built for admissions — without disrupting your operations or losing your Google rankings.",
    secondaryCta: "Explore the transformation",
    exploreCta: "View engagement plans",
    benchmarkStrip: [
      { value: "< 1.0s", label: "Target mobile load time" },
      { value: "100%", label: "Arabic & English parity" },
      { value: "0 min", label: "Cutover downtime" },
      { value: "AI-Ready", label: "Structured for LLM search" },
    ],
    auditSlip: {
      formCode: "DIAGNOSTIC // SJ-01",
      statusReady: "INSTANT SAMPLE DIAGNOSTIC",
      statusScanning: "CALIBRATING DIAGNOSTIC",
      statusComplete: "SAMPLE DOSSIER READY",
      title: "Evaluate your digital first impression.",
      subtitle:
        "Enter your institution's website to preview how we benchmark speed, admissions clarity, Arabic/English parity, and AI readiness.",
      inputLabel: "Institution website URL",
      inputPlaceholder: "e.g. university.edu.ae",
      ctaLabel: "Run Free Audit",
      ctaScanning: "Scanning institution...",
      sampleTriggerLabel: "Or preview with sample domain:",
      sampleDomain: "al-noor-university.edu.ae",
      checksNote:
        "Checks: Mobile speed · Admissions UX · Arabic/English parity · AI readiness",
      errorEmpty: "Please enter your institution's website URL to run the audit.",
      errorInvalid:
        "Enter a valid website domain (for example, university.edu.ae or https://school.edu.sa).",
      progressSteps: [
        "Checking mobile speed.",
        "Reviewing admissions pages.",
        "Testing Arabic/English parity.",
        "Checking AI-search readiness.",
      ],
    },
  },
  auditReport: {
    folio: "01B",
    sampleTag: "SAMPLE REPORT",
    sampleBannerTitle: "Sample Report — Anonymized UAE University Audit",
    sampleBannerBody:
      "Transparency note: In v1, your entered URL is not live-analyzed automatically. Below is an authentic sample diagnostic based on an anonymized UAE university audit showing the exact depth and structure of our institutional evaluation.",
    auditedReferenceLabel: "Target institution reference",
    defaultReferenceUrl: "al-noor-university.edu.ae",
    overallLabel: "Overall Readiness Score",
    overallOutOf: "/ 100",
    overallGradeNote:
      "Critical admissions friction detected across mobile speed, scholarship transparency, and AI-search discoverability.",
    metricsHeading: "Diagnostic Pillar Breakdown",
    metrics: [
      {
        id: "mobile",
        label: "Mobile Performance",
        score: 37,
        status: "critical",
        benchmark: "Target ≥ 90",
      },
      {
        id: "accessibility",
        label: "Accessibility",
        score: 67,
        status: "warning",
        benchmark: "Target ≥ 95",
      },
      {
        id: "best-practices",
        label: "Best Practices",
        score: 65,
        status: "warning",
        benchmark: "Target ≥ 95",
      },
      {
        id: "seo",
        label: "Technical SEO",
        score: 85,
        status: "good",
        benchmark: "Preserve on cutover",
      },
      {
        id: "ai-readiness",
        label: "AI Readiness",
        score: 32,
        status: "critical",
        benchmark: "Target ≥ 90",
      },
    ],
    issuesHeading: "Key Institutional Findings",
    issuesSubheading:
      "Five high-impact friction points directly affecting prospective student inquiries and enrollment conversion.",
    issuesCountLabel: "05 FINDINGS",
    issues: [
      {
        id: "weight",
        index: "01",
        category: "Performance",
        title: "Homepage weighs approximately 11 MB.",
        impact:
          "Uncompressed hero video and legacy scripts stall mobile loads past 6 seconds on 4G connections, causing prospective students to abandon before seeing programmes.",
        severity: "critical",
      },
      {
        id: "deadlines",
        index: "02",
        category: "Admissions UX",
        title: "Application deadlines are not clearly displayed.",
        impact:
          "Intake cut-off dates are buried inside downloadable academic calendars rather than surfaced at the point of programme discovery.",
        severity: "critical",
      },
      {
        id: "scholarships",
        index: "03",
        category: "Conversion Clarity",
        title: "Scholarship values are hidden.",
        impact:
          "Families comparing tuition across Gulf universities cannot determine merit tiers or fee waivers without emailing admissions first.",
        severity: "high",
      },
      {
        id: "parity",
        index: "04",
        category: "Bilingual Parity",
        title: "Arabic and English programme counts disagree.",
        impact:
          "The Arabic catalogue omits newly accredited degrees present on the English site, eroding trust with Arabic-first parents and regional scholarship sponsors.",
        severity: "high",
      },
      {
        id: "governance",
        index: "05",
        category: "Brand Governance",
        title: "Outdated institution name remains in legal pages.",
        impact:
          "Legacy naming inside privacy, accreditation, and terms pages weakens institutional authority and confuses AI search knowledge graphs.",
        severity: "medium",
      },
    ],
    gate: {
      eyebrow: "FULL DIAGNOSTIC DOSSIER",
      heading: "Request the complete report — or a live audit of your actual website.",
      description:
        "Enter your institutional work email to receive the annotated PDF dossier with remediation priorities, redirect safeguards, and a live evaluation of your submitted domain.",
      emailLabel: "Institutional work email",
      emailPlaceholder: "director@university.edu.ae",
      ctaLabel: "Unlock Full Report",
      ctaSubmitting: "Sending dossier request...",
      errorInvalidEmail: "Please enter a valid work email address.",
      errorInvalidUrl:
        "The audited website address is missing or invalid. Run the audit again, then submit your email.",
      errorGeneric: "We could not send this request. Please try again.",
      errorRateLimited:
        "Too many requests were sent from this connection. Please wait a few minutes and try again.",
      successTitle: "Full report request recorded.",
      successBody:
        "A senior partner will prepare the annotated sample dossier and follow up with a live evaluation for your institution within 48 hours.",
      referencePrefix: "Reference",
      bookCustomAuditCta: "Continue to engagement inquiry",
    },
    rerunPrompt: "Want to test another institutional domain?",
    rerunCta: "Return to audit input",
  },
  transformation: {
    folio: "02",
    eyebrow: "THE SCORED REVEAL",
    headlineBefore: "From legacy friction to ",
    headlineAccent: "admissions clarity",
    headlineAfter: ".",
    description:
      "Drag the architectural crease across the specimen below — or switch between English and Arabic — to see how Safha Jadida turns a crowded institutional portal into a focused admissions flagship.",
    beforeLabel: "Before — Legacy Portal",
    afterLabel: "After — Safha Jadida",
    dragHint: "Drag crease or use arrow keys",
    sliderAriaLabel: "Compare legacy university website before and Safha Jadida renewed website after",
    presets: {
      before: "Legacy View",
      split: "50 / 50 Split",
      after: "Renewed View",
    },
    specimenToggleLabel: "Specimen language",
    telemetry: [
      { label: "Homepage Weight", before: "11.2 MB", after: "0.9 MB" },
      { label: "Mobile Load (LCP)", before: "6.4 s", after: "0.8 s" },
      { label: "Clicks to Apply", before: "5 clicks", after: "1 click" },
      { label: "EN / AR Parity", before: "Mismatched", after: "100% Synced" },
      { label: "AI Readiness", before: "32 / 100", after: "96 / 100" },
    ],
    specimens: {
      en: {
        langLabel: "English",
        before: {
          badge: "LEGACY PORTAL · 11.2 MB · SLOW",
          institutionName: "GULF NATIONAL UNIVERSITY PORTAL",
          topUtility: ["Webmail", "LMS Login", "Staff Intranet", "Downloads", "Sitemap", "Old Site"],
          navRow1: ["Home", "About Us", "Governance", "Faculties", "Deanships", "Quality", "E-Services"],
          navRow2: ["Student Affairs", "Library", "Alumni", "Media Center", "Tenders", "Contact"],
          tickerLabel: "NEWS",
          tickerText: "Circular #442: Parking permit renewal PDF uploaded · Academic Calendar v3_FINAL.pdf...",
          headline: "Welcome to Our Esteemed University Official Portal",
          subtext:
            "Established to foster excellence and community service across diverse administrative units and academic departments. Please browse the menus above for forms and circulars.",
          sidebarTitle: "QUICK DOWNLOADS (PDF)",
          sidebarLinks: [
            "Admission_Guide_2023_old.pdf (8.4 MB)",
            "Fee_Structure_Scan.jpg",
            "Campus_Map_Print.pdf",
            "Student_Handbook_v2.docx",
          ],
          announcementTitle: "LATEST CIRCULARS",
          announcementBody:
            "Prospective applicants are kindly advised to contact the Registrar counter during working hours for deadline confirmation and scholarship eligibility inquiries.",
          buriedCta: "Click here for portal login »",
          footerNote: "Best viewed in Desktop 1024×768 · Last updated 14 months ago",
        },
        after: {
          badge: "SAFHA JADIDA · 0.9 MB · AI-READY",
          institutionName: "Al-Noor University",
          navLinks: ["Programmes", "Admissions", "Scholarships", "Campus Life"],
          navCta: "Apply Now",
          eyebrow: "FALL 2027 ADMISSIONS OPEN",
          headlineStart: "Accredited degrees built for ",
          headlineAccent: "Gulf leadership",
          subtext:
            "Explore 42 CAA-accredited undergraduate and postgraduate programmes in Engineering, AI, Business, and Health Sciences — with transparent tuition and 48-hour admissions feedback.",
          primaryCta: "Start Fall 2027 Application",
          secondaryCta: "Browse 42 Programmes",
          deadlineLabel: "NEXT APPLICATION DEADLINE",
          deadlineValue: "15 May 2027",
          deadlineSub: "Early decision · 100% online submission",
          scholarshipLabel: "MERIT SCHOLARSHIPS",
          scholarshipValue: "Up to 50% Tuition",
          scholarshipSub: "Automatic review upon application",
          programmesLabel: "FEATURED ACCREDITED PROGRAMMES",
          programmes: [
            { code: "BSc", title: "Artificial Intelligence & Data Systems", degree: "4 Years · Full-Time" },
            { code: "MBA", title: "Executive Finance & Digital Strategy", degree: "18 Months · Weekend" },
            { code: "BArch", title: "Sustainable Gulf Architecture", degree: "5 Years · Accredited" },
          ],
        },
      },
      ar: {
        langLabel: "عربي",
        before: {
          badge: "بوابة قديمة · 11.2 ميجابايت · بطيئة",
          institutionName: "البوابة الرسمية للجامعة الوطنية",
          topUtility: ["البريد", "نظام التعليم", "الموظفون", "نماذج", "خريطة الموقع"],
          navRow1: ["الرئيسية", "عن الجامعة", "الإدارة", "الكليات", "العمادات", "الجودة", "الخدمات"],
          navRow2: ["شؤون الطلاب", "المكتبة", "الخريجون", "المناقصات", "المركز الإعلامي", "اتصل بنا"],
          tickerLabel: "تعميم",
          tickerText: "تعميم رقم 442: تحديث نماذج PDF للتقويم الأكاديمي القديم · يرجى مراجعة عمادة القبول...",
          headline: "أهلاً بكم في البوابة الإلكترونية الرسمية لجامعتنا الموقرة",
          subtext:
            "تهدف الجامعة إلى تعزيز التميز وخدمة المجتمع عبر مختلف الوحدات الإدارية والأقسام. يرجى تصفح القوائم أعلاه للوصول إلى التعميمات والملفات.",
          sidebarTitle: "ملفات للتحميل (PDF)",
          sidebarLinks: [
            "دليل_القبول_2023.pdf (8.4 MB)",
            "الرسوم_الدراسية_صورة.jpg",
            "نموذج_التسجيل_القديم.docx",
            "خريطة_الحرم.pdf",
          ],
          announcementTitle: "آخر الإعلانات الإدارية",
          announcementBody:
            "يُرجى من الطلبة الراغبين بالتقديم مراجعة مكتب التسجيل خلال ساعات الدوام الرسمي للاستفسار عن مواعيد القبول والمنح الدراسية.",
          buriedCta: "اضغط هنا للدخول إلى البوابة «",
          footerNote: "آخر تحديث للصفحة العربية قبل 14 شهراً · عدد البرامج غير مطابق للنسخة الإنجليزية",
        },
        after: {
          badge: "صفحة جديدة · 0.9 ميجابايت · جاهزة للذكاء الاصطناعي",
          institutionName: "جامعة النور",
          navLinks: ["البرامج الأكاديمية", "القبول", "المنح الدراسية", "الحياة الجامعية"],
          navCta: "قدّم الآن",
          eyebrow: "القبول مفتوح لفصل خريف 2027",
          headlineStart: "برامج أكاديمية معتمدة تصنع ",
          headlineAccent: "قادة المستقبل في الخليج",
          subtext:
            "اكتشف 42 برنامجاً معتمداً في البكالوريوس والدراسات العليا في الهندسة والذكاء الاصطناعي والأعمال والعلوم الصحية، برسوم واضحة وردّ أولي خلال 48 ساعة.",
          primaryCta: "ابدأ طلب القبول لخريف 2027",
          secondaryCta: "استعرض 42 برنامجاً معتمداً",
          deadlineLabel: "الموعد النهائي للتقديم المبكر",
          deadlineValue: "15 مايو 2027",
          deadlineSub: "تقديم إلكتروني كامل خلال 10 دقائق",
          scholarshipLabel: "المنح الدراسية للتفوق",
          scholarshipValue: "تصل إلى 50% من الرسوم",
          scholarshipSub: "تقييم تلقائي للمنحة مع طلب القبول",
          programmesLabel: "أبرز البرامج المعتمدة (تطابق كامل عربي / إنجليزي)",
          programmes: [
            { code: "بكالوريوس", title: "الذكاء الاصطناعي وأنظمة البيانات", degree: "4 سنوات · دوام كامل" },
            { code: "ماجستير", title: "الإدارة المالية والتحول الرقمي", degree: "18 شهراً · نهاية الأسبوع" },
            { code: "بكالوريوس", title: "العمارة المستدامة في الخليج", degree: "5 سنوات · معتمد دولياً" },
          ],
        },
      },
    },
  },
  proof: {
    folio: "03",
    eyebrow: "INSTITUTIONAL PROOF & BUSINESS IMPACT",
    headlineBefore: "Prestigious campuses lose students in the ",
    headlineAccent: "first eight seconds",
    headlineAfter: ".",
    description:
      "Families and prospective students across the UAE, Saudi Arabia, and Qatar form their impression of academic rigor long before a campus tour. Increasingly, AI assistants like ChatGPT, Perplexity, and Google AI Overviews answer their questions before they ever click a link.",
    diagramTitle: "ARCHITECTURAL SHIFT — ADMISSIONS PATH & AI CITABILITY",
    diagramLegacyLabel: "Legacy Institutional Site",
    diagramLegacySteps: [
      "11 MB slow mobile load",
      "Dense 20-link portal menu",
      "Buried PDF deadlines",
      "Invisible to AI search",
    ],
    diagramRenewedLabel: "Safha Jadida Architecture",
    diagramRenewedSteps: [
      "< 1.0s edge-fast mobile load",
      "Clear programme & scholarship hub",
      "1-click bilingual application flow",
      "Structured JSON-LD & llms.txt",
    ],
    diagramAiBadge: "CITED BY SEARCH & AI ASSISTANTS",
    specimenLabel: "Specimen outcomes — illustrative",
    specimenNote:
      "Illustrative design targets for the kind of institution we renew. These are not results from completed Safha Jadida client projects.",
    metrics: [
      {
        before: "11 MB",
        after: "0.9 MB",
        label: "Homepage weight",
        detail: "Target: bring an approximately 11 MB homepage down to 0.9 MB.",
      },
      {
        before: "37",
        after: "94+",
        label: "Mobile Core Web Vitals",
        detail: "Target: lift a 37/100 mobile score above 94.",
      },
      {
        before: "44%",
        after: "100%",
        label: "Arabic / English parity",
        detail: "Target: full programme, fee, and deadline parity, from a 44% baseline.",
      },
      {
        before: "Risky",
        after: "0 min",
        label: "Migration downtime",
        detail: "Target: zero minutes of downtime, with a parallel build and a full redirect map.",
      },
    ],
    dossiersHeading: "Illustrative specimen dossiers",
    dossiers: [
      {
        folio: "01",
        archetype: "Specimen · Private research university",
        region: "United Arab Emirates",
        headline:
          "Illustrative target: 42 bilingual degrees in a sub-second admissions experience.",
        summary:
          "A specimen plan for replacing an 11 MB legacy CMS with a structured bilingual programme directory, placing scholarship tiers beside tuition, and keeping historic rankings through 380 mapped 301 redirects.",
        outcomes: [
          { value: "+38%", label: "Target: completed enquiries." },
          { value: "0.8s", label: "Target: mobile LCP." },
          { value: "380", label: "Target: preserved rankings." },
        ],
      },
      {
        folio: "02",
        archetype: "Specimen · Business and technology college",
        region: "Saudi Arabia",
        headline:
          "Illustrative target: Arabic-first parity and AI-search visibility before fall intake.",
        summary:
          "A specimen plan for aligning Arabic and English degree counts, setting native Amiri and IBM Plex Sans Arabic typography, and publishing accreditation and tuition schema for AI discovery.",
        outcomes: [
          { value: "100%", label: "Target: EN / AR catalogue parity." },
          { value: "95/100", label: "Target: AI-search readiness." },
          { value: "3.5 wks", label: "Target: kickoff to cutover." },
        ],
      },
      {
        folio: "03",
        archetype: "Specimen · International K–12 school group",
        region: "Qatar & Gulf Region",
        headline:
          "Illustrative target: parent discovery compressed from six clicks to one path.",
        summary:
          "A specimen plan for placing open-day booking, tuition tables, accreditation, and age-placement on a calm mobile page, with tour bookings as the outcome to aim for.",
        outcomes: [
          { value: "2.1×", label: "Target: tour bookings." },
          { value: "0.7s", label: "Target: mobile load time." },
          { value: "0", label: "Target: broken enquiry submissions." },
        ],
      },
    ],
  },
  pricing: {
    folio: "04",
    eyebrow: "SERVICES & TRANSPARENT PRICING",
    headlineBefore: "Start small, prove the value, then ",
    headlineAccent: "renew with confidence",
    headlineAfter: ".",
    description:
      "Every engagement is structured for institutional governance: low-risk proof first, fixed-scope sprint delivery, and calm ongoing stewardship.",
    currencyNote: "All prices in UAE Dirhams (AED). Custom multi-campus scopes available on request.",
    tiers: [
      {
        id: "free-audit",
        folio: "TIER 01",
        name: "Free Instant Audit",
        price: "AED 0",
        summary:
          "A clear executive baseline showing where your current website loses prospective students across speed, admissions UX, bilingual parity, and AI readiness.",
        turnaround: "Instant sample · 48h live manual review",
        features: [
          "Mobile Core Web Vitals & page weight benchmark",
          "Admissions funnel & deadline visibility check",
          "Arabic / English programme parity inspection",
          "AI-search structured data & citability score",
        ],
        ctaLabel: "Request Free Live Audit",
      },
      {
        id: "homepage-preview",
        folio: "TIER 02",
        name: "Homepage Transformation Preview",
        price: "AED 499",
        recommended: true,
        recommendedBadge: "Recommended First Step",
        summary:
          "See your own institution's homepage reimagined before committing to a full rebuild. Built to share directly with your President, Provost, or Admissions Board.",
        turnaround: "Delivered in 5 business days",
        features: [
          "Bespoke interactive renewal of your actual homepage",
          "Both English & Arabic RTL art direction demonstrated",
          "Admissions deadlines, scholarships & programme hierarchy restructured",
          "100% credited toward your Website Renewal Sprint",
        ],
        ctaLabel: "Order Homepage Preview",
      },
      {
        id: "renewal-sprint",
        folio: "TIER 03",
        name: "Website Renewal Sprint",
        price: "From AED 15,000",
        summary:
          "Complete architectural renewal of your institutional website — engineered for admissions conversion, bilingual excellence, and seamless zero-downtime launch.",
        turnaround: "3–4 weeks fixed delivery",
        features: [
          "3–4 weeks delivery from kickoff to launch",
          "Zero-disruption cutover alongside existing IT systems",
          "Complete 301 redirect mapping to protect Google rankings",
          "Full Arabic and English structural & content parity",
          "AI-ready structure (JSON-LD, semantic hierarchy, llms.txt)",
          "End-to-end admissions & inquiry form testing",
        ],
        ctaLabel: "Scope Your Renewal Sprint",
      },
    ],
    carePlan: {
      id: "care-plan",
      folio: "STEWARDSHIP",
      name: "Care Plan",
      price: "AED 999",
      cadence: "/ month",
      summary:
        "Ongoing performance stewardship, admissions cycle updates, bilingual content parity checks, and AI-search monitoring so your website never slides back into legacy clutter.",
      turnaround: "Cancel or adjust anytime",
      features: [
        "Seasonal intake deadline, tuition & scholarship updates",
        "Monthly mobile speed, uptime & Core Web Vitals audits",
        "Continuous EN / AR parity & broken-link verification",
        "Quarterly AI-search & structured schema refreshes",
      ],
      ctaLabel: "Add Care Plan",
    },
  },
  process: {
    folio: "05",
    eyebrow: "HOW IT WORKS",
    headlineBefore: "Four structured stages. ",
    headlineAccent: "Zero operational disruption",
    headlineAfter: ".",
    description:
      "Designed around academic calendars and lean university IT teams. Your existing portal, student systems, and email stay untouched until the exact moment of verified cutover.",
    deliverableLabel: "Key Deliverable",
    itLoadLabel: "IT Involvement",
    steps: [
      {
        number: "01",
        title: "Audit",
        duration: "48 Hours",
        summary:
          "We benchmark your live website across mobile speed, admissions friction, bilingual consistency, SEO equity, and AI-search visibility.",
        deliverable: "Executive Diagnostic Dossier",
        itLoad: "Zero IT access needed",
      },
      {
        number: "02",
        title: "Preview",
        duration: "5 Business Days",
        summary:
          "We craft a working bilingual Homepage Transformation Preview for your leadership team to review, refine, and approve with complete certainty.",
        deliverable: "Interactive Homepage Preview",
        itLoad: "Brand assets & admissions priorities",
      },
      {
        number: "03",
        title: "Renewal Sprint",
        duration: "3–4 Weeks",
        summary:
          "We build your renewed bilingual site in parallel, map every legacy URL redirect, test every inquiry form end-to-end, and execute a zero-downtime cutover.",
        deliverable: "Live Bilingual Flagship + Redirect Map",
        itLoad: "Single DNS cutover window with IT",
      },
      {
        number: "04",
        title: "Care Plan",
        duration: "Ongoing",
        summary:
          "We keep deadlines, scholarships, new programmes, performance scores, and AI-search markup continuously sharp across every admissions intake.",
        deliverable: "Monthly Stewardship & Intake Updates",
        itLoad: "Minimal — handled asynchronously",
      },
    ],
  },
  faq: {
    folio: "06",
    eyebrow: "FREQUENTLY ASKED QUESTIONS",
    headlineBefore: "Answers for ",
    headlineAccent: "leadership & IT",
    headlineAfter: ".",
    description:
      "Clear, candid answers to the questions university provosts, marketing directors, and CIOs ask before renewing an institutional website.",
    reassuranceTitle: "Need a technical briefing for your IT or Procurement committee?",
    reassuranceBody:
      "We gladly join a 20-minute architecture call with your internal IT and admissions stakeholders before any commitment.",
    reassuranceCta: "Schedule a briefing",
    items: [
      {
        id: "ai-builder",
        question: "Why not use an AI website builder?",
        answer:
          "Generic AI website builders produce cookie-cutter layouts that fail at the exact realities of Gulf education: true Arabic RTL typography and structural parity, multi-degree programme filtering, preserving years of legacy Google SEO URLs through 301 redirect maps, integrating institutional inquiry forms cleanly, and authoring verified JSON-LD schema for AI search engines. Safha Jadida combines bespoke editorial craft with disciplined web engineering built specifically for admissions conversion.",
      },
      {
        id: "downtime",
        question: "Will our current website go down?",
        answer:
          "No. We build and test your renewed website on an isolated staging environment in parallel with your existing site. Your live website, student portals, LMS, and email remain completely untouched throughout the 3–4 week sprint. Cutover happens cleanly at the DNS/edge layer with zero downtime and instant rollback readiness.",
      },
      {
        id: "google-rankings",
        question: "Will we lose Google rankings?",
        answer:
          "No — protecting and strengthening your organic search equity is built into every Renewal Sprint. Before launch, we crawl and inventory every indexed URL on your current site, preserve high-performing slugs, implement complete 301 redirect mapping for any reorganized paths, improve Core Web Vitals dramatically, and add clean semantic markup that boosts both Google Search and AI-search visibility.",
      },
      {
        id: "it-team",
        question: "Can you work with our IT team?",
        answer:
          "Yes — we are designed to lighten your IT team's workload, not add to it. We coordinate directly with your IT lead on DNS cutover, SSL, security headers, subdomain isolation (keeping student portals, ERP, and LMS untouched), and CRM/admissions form routing. We can deploy to your institution's preferred cloud infrastructure (Vercel, Cloudflare Pages, or institutional hosting) and provide clear handoff documentation.",
      },
      {
        id: "bilingual",
        question: "Do you support Arabic and English?",
        answer:
          "Yes — true Arabic and English parity is foundational to every Safha Jadida engagement, never an afterthought. We design native RTL layouts, pair authoritative Arabic typography (Amiri and IBM Plex Sans Arabic) with clean English editorial typography, verify that programme counts, deadlines, and scholarships match across both languages, and configure proper hreflang and language-aware structured data.",
      },
      {
        id: "what-you-need",
        question: "What do you need from us?",
        answer:
          "Very little to begin. For the Free Audit or Homepage Preview, we only need your current website URL and your top 2–3 admissions priorities. For a full Website Renewal Sprint, we need a designated point of contact from Marketing or Admissions, current brand guidelines/logos, confirmed programme and scholarship information, and brief coordination with IT at the final DNS cutover.",
      },
    ],
  },
  contact: {
    folio: "07",
    eyebrow: "BEGIN YOUR NEW PAGE",
    headlineBefore: "Ready to renew your institution's ",
    headlineAccent: "first impression",
    headlineAfter: "?",
    description:
      "Share your website and priorities below. A senior partner will respond within one business day with a clear, zero-pressure path forward.",
    regionsLabel: "SERVING INSTITUTIONS ACROSS",
    regions: "UAE · Saudi Arabia · Qatar · Kuwait · Bahrain · Oman",
    slaLabel: "RESPONSE STANDARD",
    slaValue: "Direct partner response within 1 business day",
    governanceLabel: "OPERATIONAL PROMISE",
    governanceValue: "Zero disruption to LMS, ERP, SIS, or campus email",
    form: {
      headerCode: "INQUIRY // SJ-02",
      headerTitle: "Institutional Engagement Request",
      nameLabel: "Full name",
      namePlaceholder: "Dr. Sara Al-Mansoori",
      institutionLabel: "University, college, or school",
      institutionPlaceholder: "Al-Noor University",
      emailLabel: "Work email",
      emailPlaceholder: "s.almansoori@university.edu.ae",
      urlLabel: "Current website URL",
      urlPlaceholder: "university.edu.ae",
      planLabel: "Engagement of interest",
      planOptions: {
        "free-audit": "Free Instant Audit — AED 0",
        "homepage-preview": "Homepage Transformation Preview — AED 499 (Recommended)",
        "renewal-sprint": "Website Renewal Sprint — From AED 15,000",
        "care-plan": "Care Plan — AED 999 / month",
      },
      messageLabel: "Admissions goals or context",
      messagePlaceholder:
        "Tell us about your upcoming intake, bilingual challenges, or timeline...",
      submitLabel: "Submit Institutional Inquiry",
      submittingLabel: "Recording inquiry...",
      privacyNote:
        "Handled in strict institutional confidence. No automated sales sequences.",
      errors: {
        nameRequired: "Please enter your name.",
        institutionRequired: "Please enter your university, college, or school name.",
        emailInvalid: "Please enter a valid work email address.",
        urlInvalid: "Please enter a valid institutional website URL (e.g. university.edu.ae).",
        messageTooShort: "Please share a brief note (at least 10 characters) about your goals.",
        messageTooLong: "Please keep your note under 4,000 characters.",
        planInvalid: "Please choose one of the listed engagements.",
        tooLong: "This entry is too long. Please shorten it and try again.",
        generic: "We could not send this request. Please try again.",
        rateLimited:
          "Too many requests were sent from this connection. Please wait a few minutes and try again.",
      },
      success: {
        title: "Your inquiry has been received.",
        body: "Thank you for contacting Safha Jadida. A senior partner will review your current website and reply within one business day.",
        referenceLabel: "Dossier Reference",
        planLabel: "Selected Engagement",
        resetCta: "Send another inquiry",
      },
    },
  },
  footer: {
    folio: "08",
    colophon:
      "Safha Jadida (صفحة جديدة) is a dedicated digital transformation practice helping universities, colleges, and schools across the Gulf turn outdated websites into fast, bilingual, AI-ready admissions flagships.",
    navigationHeading: "Navigation",
    presenceHeading: "Gulf Presence",
    cities: "Dubai · Abu Dhabi · Riyadh · Doha",
    standardsHeading: "Institutional Standards",
    standards: [
      "Zero-downtime migration architecture",
      "True Arabic RTL & English parity",
      "WCAG AA accessibility & Core Web Vitals",
      "Structured JSON-LD & llms.txt ready",
    ],
    contactHeading: "Contact",
    emailLabel: "Email Safha Jadida",
    email: "hello@safhajadida.com",
    socialHeading: "Social",
    social: [
      {
        id: "instagram",
        label: "Instagram",
        href: "https://www.instagram.com/safhajadida.site/",
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        href: "https://www.linkedin.com/company/safhajadida/",
      },
      {
        id: "tiktok",
        label: "TikTok",
        href: "https://www.tiktok.com/@safhajadida",
      },
    ],
    copyright: "© 2026 Safha Jadida (صفحة جديدة). All rights reserved.",
    backToTop: "Back to top",
  },
};
