import type { EmirateName, FeeBasis, FeeLevel, VatTreatment } from "@/data/institutions";
import type { CountForms } from "@/lib/fees/model";
import type { HomepageCopy, InstitutionType } from "@/content/homepage";
import type { PlanId } from "@/lib/submitLead";

export type Locale = "en" | "ar";

export interface NavItem {
  id: string;
  label: string;
  folio: string;
}

export interface AuditMetricItem {
  id: string;
  label: string;
  score: number;
  status: "critical" | "warning" | "good";
  benchmark: string;
}

export interface AuditIssueItem {
  id: string;
  index: string;
  category: string;
  title: string;
  impact: string;
  severity: "critical" | "high" | "medium";
}

export interface SpecimenCopy {
  langLabel: string;
  before: {
    badge: string;
    institutionName: string;
    topUtility: string[];
    navRow1: string[];
    navRow2: string[];
    tickerLabel: string;
    tickerText: string;
    headline: string;
    subtext: string;
    sidebarTitle: string;
    sidebarLinks: string[];
    announcementTitle: string;
    announcementBody: string;
    buriedCta: string;
    footerNote: string;
  };
  after: {
    badge: string;
    institutionName: string;
    navLinks: string[];
    navCta: string;
    eyebrow: string;
    headlineStart: string;
    headlineAccent: string;
    subtext: string;
    primaryCta: string;
    secondaryCta: string;
    deadlineLabel: string;
    deadlineValue: string;
    deadlineSub: string;
    scholarshipLabel: string;
    scholarshipValue: string;
    scholarshipSub: string;
    programmesLabel: string;
    programmes: Array<{
      code: string;
      title: string;
      degree: string;
    }>;
  };
}

export interface ImpactMetric {
  before: string;
  after: string;
  label: string;
  detail: string;
}

export interface InstitutionalDossier {
  folio: string;
  archetype: string;
  region: string;
  headline: string;
  summary: string;
  outcomes: Array<{
    value: string;
    label: string;
  }>;
}

export interface PricingTier {
  id: PlanId;
  folio: string;
  name: string;
  price: string;
  priceNote?: string;
  cadence?: string;
  recommended?: boolean;
  recommendedBadge?: string;
  summary: string;
  features: string[];
  ctaLabel: string;
  turnaround: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  summary: string;
  deliverable: string;
  itLoad: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FeesDictionary {
  navShort: string;
  navLabel: string;
  meta: {
    indexTitle: string;
    indexDescription: string;
    notFoundTitle: string;
    notFoundDescription: string;
    institutionTitleSingleYear: string;
    institutionTitleSingle: string;
    institutionTitleMixedYear: string;
    institutionTitleMixed: string;
    institutionTitleUnpublished: string;
    institutionDescription: string;
    institutionDescriptionUnpublished: string;
    mixedBasisSummary: string;
    basisInTitle: Record<Exclude<FeeBasis, "not-published">, string>;
  };
  hero: {
    eyebrow: string;
    headlineBefore: string;
    headlineAccent: string;
    headlineAfter: string;
    intro: string;
    facts: [string, string, string];
    guideLabel: string;
    guideHref: string;
    trustVerified: string;
    trustSentence: string;
  };
  filters: {
    legend: string;
    emirate: string;
    level: string;
    search: string;
    searchPlaceholder: string;
    basis: string;
    sort: string;
    sortLowest: string;
    sortHighest: string;
    show: string;
    hide: string;
    all: string;
    reset: string;
    groupingNote: string;
    scrollHint: string;
  };
  emirates: Record<EmirateName, string>;
  levels: Record<FeeLevel, string>;
  basis: Record<FeeBasis, string>;
  basisShort: Record<FeeBasis, string>;
  basisGroupNote: Record<FeeBasis, string>;
  vat: Record<VatTreatment, string>;
  counts: {
    institutions: CountForms;
    programmes: CountForms;
    selected: CountForms;
    joiner: string;
  };
  figure: {
    unpublished: string;
    academicYear: string;
    notStated: string;
    credits: string;
    creditsMissing: string;
    note: string;
    source: string;
    verified: string;
    stale: string;
    estimate: string;
    estimateCaveat: string;
    opensNewTab: string;
    campus: string;
    headlineBachelor: string;
    headlineMaster: string;
    headlineUnavailable: string;
    vatDiffers: string;
    yearVaries: string;
    unpublishedTitle: string;
    unpublishedChecked: string;
    amountDisplay: string;
  };
  institution: {
    view: string;
    compare: string;
    compareLimit: string;
    website: string;
    feesPage: string;
    back: string;
    breadcrumbLabel: string;
    breadcrumbHome: string;
    programmesHeading: string;
    correction: string;
    correctionMessage: string;
    tableCaption: string;
    allProgrammes: string;
    hideProgrammes: string;
  };
  compare: {
    action: string;
    clear: string;
    remove: string;
    title: string;
    intro: string;
    close: string;
    scrollHint: string;
    needTwo: string;
    switchHint: string;
    emptyColumn: string;
    filteredNote: string;
      noMatches: string;
      fieldProgramme: string;
      fieldTuition: string;
    fieldBasis: string;
    fieldVat: string;
    fieldYear: string;
    fieldCredits: string;
    fieldNotes: string;
    fieldSource: string;
    fieldVerified: string;
  };
  empty: {
    title: string;
    body: string;
  };
  disclaimer: {
    body: string;
    guide: string;
  };
  platformBanner: {
    body: string;
    linkLabel: string;
  };
  cta: {
    eyebrow: string;
    heading: string;
    action: string;
  };
  notFound: {
    title: string;
    body: string;
    action: string;
  };
  detail: {
    eyebrow: string;
    englishName: string;
    arabicName: string;
  };
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
    editionLabel: string;
    skipToContent: string;
  };
  siteNotFound: {
    title: string;
    body: string;
    homeAction: string;
    feesAction: string;
  };
  brand: {
    nameEn: string;
    nameAr: string;
    tagline: string;
  };
  nav: {
    items: NavItem[];
    cta: string;
    primaryNavLabel: string;
    mobileNavLabel: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
    languageSwitchLabel: string;
  };
  spine: {
    edition: string;
    chapterPrefix: string;
    totalChapters: string;
  };
  hero: {
    folio: string;
    eyebrow: string;
    headlineBefore: string;
    headlineAccent: string;
    headlineAfter: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    exploreCta: string;
    proofStrip: Array<{
      value: string;
      label: string;
    }>;
    specimenLabel: string;
    specimenNote: string;
    specimenMetrics: Array<{
      label: string;
      before: string;
      after: string;
    }>;
    benchmarkStrip: Array<{
      value: string;
      label: string;
    }>;
    auditSlip: {
      formCode: string;
      statusReady: string;
      statusScanning: string;
      statusComplete: string;
      title: string;
      subtitle: string;
      inputLabel: string;
      inputPlaceholder: string;
      ctaLabel: string;
      ctaScanning: string;
      sampleTriggerLabel: string;
      sampleDomain: string;
      checksNote: string;
      errorEmpty: string;
      errorInvalid: string;
      progressSteps: string[];
    };
  };
  auditReport: {
    folio: string;
    sampleTag: string;
    sampleBannerTitle: string;
    sampleBannerBody: string;
    auditedReferenceLabel: string;
    defaultReferenceUrl: string;
    overallLabel: string;
    overallOutOf: string;
    overallGradeNote: string;
    metricsHeading: string;
    metrics: AuditMetricItem[];
    issuesHeading: string;
    issuesSubheading: string;
    issuesCountLabel: string;
    issues: AuditIssueItem[];
    gate: {
      eyebrow: string;
      heading: string;
      description: string;
      emailLabel: string;
      emailPlaceholder: string;
      ctaLabel: string;
      ctaSubmitting: string;
      errorInvalidEmail: string;
      errorInvalidUrl: string;
      errorGeneric: string;
      errorRateLimited: string;
      successTitle: string;
      successBody: string;
      referencePrefix: string;
      bookCustomAuditCta: string;
    };
    rerunPrompt: string;
    rerunCta: string;
  };
  transformation: {
    folio: string;
    eyebrow: string;
    headlineBefore: string;
    headlineAccent: string;
    headlineAfter: string;
    description: string;
    beforeLabel: string;
    afterLabel: string;
    dragHint: string;
    sliderAriaLabel: string;
    presets: {
      before: string;
      split: string;
      after: string;
    };
    specimenToggleLabel: string;
    telemetry: Array<{
      label: string;
      before: string;
      after: string;
    }>;
    specimens: {
      en: SpecimenCopy;
      ar: SpecimenCopy;
    };
  };
  experience: {
    overlayHeadline: string;
    watchAgents: string;
    replay: string;
    pause: string;
    resume: string;
    dragHint: string;
    reducedMotion: string;
    sceneLanguage: string;
    sliderFallback: string;
    loading: string;
    fallbackTitle: string;
    fallbackBody: string;
    specimenNote: string;
    parityBadge: string;
    parityCaption: string;
    inventLine: string;
    factsCaption: string;
    tourCta: string;
    tourCaption: string;
    teacherCaption: string;
    studentQuestion: string;
    calendarTitle: string;
    slotAvailable: string;
    confirmation: string;
    approvedFolder: string;
    draftLine: string;
    editedLine: string;
    approve: string;
    sliderAria: string;
    metrics: Array<{ label: string; before: string; after: string }>;
  };
  proof: {
    folio: string;
    eyebrow: string;
    headlineBefore: string;
    headlineAccent: string;
    headlineAfter: string;
    description: string;
    diagramTitle: string;
    diagramLegacyLabel: string;
    diagramLegacySteps: string[];
    diagramRenewedLabel: string;
    diagramRenewedSteps: string[];
    diagramAiBadge: string;
    specimenLabel: string;
    specimenNote: string;
    metrics: ImpactMetric[];
    dossiersHeading: string;
    dossiers: InstitutionalDossier[];
    feesTeaser: string;
    feesLink: string;
    blogHeading: string;
    blogLinks: Array<{ href: string; label: string }>;
    auditEyebrow: string;
    auditHeading: string;
    auditBody: string;
  };
  pricing: {
    folio: string;
    eyebrow: string;
    headlineBefore: string;
    headlineAccent: string;
    headlineAfter: string;
    description: string;
    tiers: [PricingTier, PricingTier, PricingTier];
    carePlan: PricingTier;
  };
  process: {
    folio: string;
    eyebrow: string;
    headlineBefore: string;
    headlineAccent: string;
    headlineAfter: string;
    description: string;
    deliverableLabel: string;
    itLoadLabel: string;
    steps: ProcessStep[];
  };
  faq: {
    folio: string;
    eyebrow: string;
    headlineBefore: string;
    headlineAccent: string;
    headlineAfter: string;
    description: string;
    reassuranceTitle: string;
    reassuranceBody: string;
    reassuranceCta: string;
    items: FaqItem[];
  };
  contact: {
    folio: string;
    eyebrow: string;
    headlineBefore: string;
    headlineAccent: string;
    headlineAfter: string;
    description: string;
    regionsLabel: string;
    regions: string;
    slaLabel: string;
    slaValue: string;
    governanceLabel: string;
    governanceValue: string;
    form: {
      headerCode: string;
      headerTitle: string;
      nameLabel: string;
      namePlaceholder: string;
      institutionLabel: string;
      institutionPlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      urlLabel: string;
      urlPlaceholder: string;
      planLabel: string;
      planOptions: Record<PlanId, string>;
      institutionTypeLabel: string;
      institutionTypePlaceholder: string;
      institutionTypeOptions: Record<InstitutionType, string>;
      foundingLabel: string;
      foundingHint: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitLabel: string;
      submittingLabel: string;
      privacyNote: string;
      errors: {
        nameRequired: string;
        institutionRequired: string;
        emailInvalid: string;
        urlInvalid: string;
        messageTooShort: string;
        messageTooLong: string;
        planInvalid: string;
        institutionTypeInvalid: string;
        tooLong: string;
        generic: string;
        rateLimited: string;
      };
      success: {
        title: string;
        body: string;
        referenceLabel: string;
        planLabel: string;
        resetCta: string;
      };
    };
  };
  footer: {
    folio: string;
    colophon: string;
    navigationHeading: string;
    presenceHeading: string;
    cities: string;
    standardsHeading: string;
    standards: string[];
    contactHeading: string;
    emailLabel: string;
    email: string;
    socialHeading: string;
    social: Array<{
      id: "instagram" | "linkedin" | "tiktok";
      label: string;
      href: string;
    }>;
    copyright: string;
    backToTop: string;
    sitemapLabel: string;
  };
  doors: HomepageCopy["doors"];
  agent: HomepageCopy["agent"];
  parity: HomepageCopy["parity"];
  founding: HomepageCopy["founding"];
  fees: FeesDictionary;
  blog: BlogDictionary;
}

export interface BlogDictionary {
  navShort: string;
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  headline: string;
  intro: string;
  featured: string;
  readingTime: string;
  filterLabel: string;
  allTopics: string;
  emptyTag: string;
  emptyArabicTitle: string;
  emptyArabicBody: string;
  showEnglish: string;
  hideEnglish: string;
  englishListNote: string;
  language: { en: string; ar: string };
  share: string;
  shareLinkedIn: string;
  shareX: string;
  shareWhatsApp: string;
  newTab: string;
  toc: string;
  related: string;
  authorLine: string;
  ctaHeading: string;
  ctaBody: string;
  ctaLabel: string;
  englishEssayNotice: string;
  arabicEssayNotice: string;
  englishOnly: string;
  arabicOnly: string;
  readInArabic: string;
  readInEnglish: string;
  authorLabel: string;
  authorName: string;
  authorBio: string;
  untranslatedHeading: string;
  untranslatedBody: string;
  tagsLabel: string;
  faqHeading: string;
  published: string;
  updated: string;
  descriptionLabel: string;
  additionalDetails: string;
  faqQuestionLabel: string;
  faqAnswerLabel: string;
  crumbsLabel: string;
  crumbHome: string;
  crumbBlog: string;
  notFoundTitle: string;
  notFoundBody: string;
  notFoundAction: string;
}
