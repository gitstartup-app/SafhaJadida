# Safha Jadida — Arabic content audit (Phase 1)

**Date:** 25 December 2026  
**Rulebook:** [`ARABIC_EDITORIAL.md`](ARABIC_EDITORIAL.md)  
**Scope of this file:** inventory, source map, strings that need transcreation, uncertainties, and the Phase 2 execution plan.  
**Not in this phase:** rewriting articles or website copy.

English is the source of meaning. Paths below were read in the repository; none are invented.

---

## 1. How Arabic reaches the page

Arabic is not stored only in MDX.

| Layer | Role |
| --- | --- |
| `content/blog/*-ar.mdx` | Arabic essays: frontmatter, body, FAQ. Article metadata, Open Graph, Twitter, BlogPosting JSON-LD, and FAQ JSON-LD are generated from this frontmatter. |
| `src/i18n/ar.ts` | Almost all marketing, fees, blog-chrome, form, footer, and accessibility strings for the Arabic locale. |
| `src/i18n/en.ts` | English UI, **plus** a second copy of the Arabic transformation specimen (`transformation.specimens.ar`). The specimen toggle reads `dict.transformation.specimens[specimenLocale]`, so English-locale visitors who switch the specimen to Arabic see the `en.ts` Arabic strings. |
| `src/data/institutions.ts` | `nameAr`, `programmeAr`, `campusAr`, `feeNoteAr`. |
| `src/lib/fees/model.ts` | Arabic month names used by `formatVerifiedDate`. |
| `src/lib/blog/format.ts` | Article dates via `Intl.DateTimeFormat("ar-AE")`. |
| `src/lib/blog/rss.ts` | Arabic RSS channel title and description. |
| `src/components/blog/mdx-components.tsx` | Hard-coded Arabic new-tab label: `يفتح في علامة تبويب جديدة`. |
| `src/components/ui/BrandMark.tsx` | Hard-coded wordmark `صفحة جديدة`. |
| `src/lib/site.ts` | `SITE_NAME_AR = "صفحة جديدة"`. |
| `src/app/layout.tsx` | Server metadata is English. A small script swaps `lang`/`dir` and, on `/` only, the document title, from `localStorage`. Arabic homepage title is duplicated here. |
| `src/context/LocaleContext.tsx` | Client locale. Homepage title and description follow `ar.meta` after toggle. |
| `src/components/fees/usePageMeta.ts` | Client title and description for fees, blog, articles, and 404s. |
| `public/llms.txt` | Brand line includes `صفحة جديدة`. Body copy is English. |
| Server SEO (`src/lib/seo/site.ts`, `src/lib/fees/seo.ts`, `src/lib/blog/metadata.ts` index branch, `src/app/layout.tsx`) | First HTML response is English. Arabic metadata for shared URLs is a client update, not a second URL. |

There is no separate Arabic routing system for `/`, `/fees`, or `/blog`. Arabic essays have their own URLs and reciprocal hreflang.

The site-wide 404 is `src/app/not-found.tsx`, which renders the **fees** not-found copy. Blog 404 is `src/app/blog/not-found.tsx`.

---

## 2. Required inventory

| Surface | Source file | Arabic content present | Requires changes | Notes |
| --- | --- | --- | --- | --- |
| Article 1 | `content/blog/ai-ready-university-websites-ar.mdx` | Yes | Yes | Full transcreation. Calques include يعيش, التكافؤ, العملية التحريرية, تراكم ترجمة, أصرم. FAQ uses `?`. Caveats about no citation guarantee and the anonymised audit are present and must survive. Internal links currently point at Arabic slugs. |
| Article 2 | `content/blog/compare-university-tuition-fees-abu-dhabi-dubai-ar.mdx` | Yes | Yes | Full transcreation. Banned headings: ماذا يعدّ الرقم, خارج العنوان. FAQ: الغياب معلومة and ماذا إذا. Currency alternates درهمًا / درهم. Address slips to هل أستطيع. Figures and caveats match the English essay and must stay. |
| Article 3 | `content/blog/why-gulf-universities-lose-applicants-on-mobile-ar.mdx` | Yes | Yes | Full transcreation. Title and body use ثغرات / إغلاق الثغرات. Also يختبئ, يقبع, يظهر صمتًا, قراءة هذا الصمت, يملأ دفعة. Mixes الجوال and الهاتف. 37 and 11 MB remain tied to one anonymised site. Fifth point is correctly marked as recommendation. |
| Homepage | `src/i18n/ar.ts` (`meta`, `hero`, `auditReport`, `transformation`, `proof`, `pricing`, `process`, `faq`, `contact`); rendered by `src/components/SafhaJadidaPage.tsx` and section components | Yes | Yes | Singular address. طلاب مسجّلين. ثغرات, رحلة القبول, احتكاك, سباق, التكافؤ, بسلاسة. Sample-report caveats exist and must stay. FAQ claims hreflang configuration; keep the English claim’s meaning, rewrite the Arabic. Server JSON-LD FAQ stays English. |
| Fees | `src/i18n/ar.ts` (`fees`); `src/data/institutions.ts`; rendered by `src/components/fees/*` | Yes | Yes | Fees dictionary is closer to original Arabic than the essays, but still needs glossary alignment, `؟`, currency display, and تم التحقق بتاريخ. Institution Arabic fields need a terminology pass, not new figures. Amount UI currently prints `AED`. |
| Blog index | `src/i18n/ar.ts` (`blog`); `src/components/blog/BlogIndex.tsx`; titles from Arabic MDX | Yes | Yes | Index chrome, empty states, reading time `{minutes} دقائق قراءة` (no plural rules), tags taken from Arabic frontmatter. Server `/blog` metadata is English until the client updates it. |
| 404 | Site: `src/app/not-found.tsx` → `src/components/fees/FeesNotFound.tsx` using `ar.fees.notFound` and `ar.fees.meta.notFound*`. Blog: `src/app/blog/not-found.tsx` → `src/components/blog/BlogNotFound.tsx` using `ar.blog.notFound*` | Yes | Yes | Unknown URLs currently show the fees 404, not a general missing-page message. Rewrite the Arabic strings; do not change that routing behaviour in this editorial project unless separately asked. |
| Shared UI | `src/i18n/ar.ts` (`nav`, `brand`, `spine`, `footer`, form errors); `src/components/sections/Header.tsx`; `src/components/sections/Footer.tsx`; `src/components/ui/BrandMark.tsx`; `src/components/fees/FeesShell.tsx` | Yes | Yes | Nav, skip link, language switch, footer, social labels. Specimen Arabic also lives in `src/i18n/en.ts`. |

---

## 3. Source-file map

### Essays and essay chrome

| File | Arabic strings |
| --- | --- |
| `content/blog/ai-ready-university-websites-ar.mdx` | Title, description, tags, body, 3 FAQs |
| `content/blog/compare-university-tuition-fees-abu-dhabi-dubai-ar.mdx` | Title, description, tags, body, table, 3 FAQs |
| `content/blog/why-gulf-universities-lose-applicants-on-mobile-ar.mdx` | Title, description, tags, body, 3 FAQs |
| `src/lib/blog/schema.ts` | No copy of its own. Uses article frontmatter and `ar.blog` crumbs. |
| `src/lib/blog/metadata.ts` | Article OG/Twitter from Arabic frontmatter. Blog **index** metadata is hard-coded English. |
| `src/components/blog/ArticleFrame.tsx` | Renders dictionary + article fields |
| `src/components/blog/ArticleFaq.tsx` | Renders MDX FAQs + `faqHeading` |
| `src/components/blog/AuthorBox.tsx` | `authorLabel`, `authorName`, `authorBio` |
| `src/components/blog/mdx-components.tsx` | New-tab label |
| `src/lib/blog/rss.ts` | Arabic channel title/description; item title/description from MDX |

### Dictionaries and data

| File | Arabic strings |
| --- | --- |
| `src/i18n/ar.ts` | Full Arabic dictionary |
| `src/i18n/en.ts` | Arabic specimen under `transformation.specimens.ar` only. Do not edit English sentences. |
| `src/i18n/types.ts` | Types only |
| `src/data/institutions.ts` | Institution, programme, campus, and note Arabic fields |
| `src/lib/fees/model.ts` | `MONTHS_AR` |
| `src/lib/blog/format.ts` | Locale `ar-AE` for dates |

### Pages, SEO, tests

| File | Notes |
| --- | --- |
| `src/app/layout.tsx` | Duplicate Arabic homepage title in the locale script. Keywords include Arabic phrases. |
| `src/app/page.tsx` | Homepage FAQ JSON-LD from English dictionary |
| `src/lib/seo/site.ts` | Organization/WebSite JSON-LD in English; `alternateName` includes صفحة جديدة |
| `src/lib/fees/seo.ts` | Server fees metadata and JSON-LD in English; client later swaps visible title |
| `src/lib/seo/sitemap.ts` | URLs only; no Arabic descriptions |
| `public/llms.txt` | English body; Arabic brand name in the H1 |
| `src/lib/blog/content.test.ts` | Asserts Arabic author `صفحة جديدة`, figures, `llms.txt` / `robots.txt`, and the sentence `لا شيء هنا يضمن استشهادًا`. Also asserts the English RSS does not contain `لماذا تخسر`. |
| `src/lib/fees/model.test.ts` | Asserts every programme has `programmeAr`, and every English `feeNote` has a different `feeNoteAr`. Does not lock Arabic wording. |

### Components that only render dictionary strings

`Header.tsx`, `Footer.tsx`, `HeroAuditSection.tsx`, `AuditResultsSection.tsx`, `TransformationPreviewSection.tsx`, `ProofImpactSection.tsx`, `PricingSection.tsx`, `ProcessSection.tsx`, `FaqSection.tsx`, `ContactSection.tsx`, `FeesExplorer.tsx`, `ComparisonSheet.tsx`, `InstitutionDetailView.tsx`, `feeDisplay.tsx`, `FeesShell.tsx`, `BlogIndex.tsx`, `TableOfContents.tsx`, `Breadcrumbs.tsx`, `FaqSection.tsx`.

Phase 2 should not need to edit those components unless a rendering bug appears (Latin isolation, overflow, FAQ). Copy lives in the dictionaries and MDX.

---

## 4. Arabic strings that require transcreation

Every Arabic user-facing string is in scope. The lists below are the work packages, not a suggestion to skip unlisted keys.

### 4.1 Essays — rewrite in full

All frontmatter titles, descriptions, tags, body copy, tables, pull quotes, and FAQs in the three `*-ar.mdx` files.

Keep: `date`, `slug`, `lang`, `translationOf`, `published`, link destinations, figures, source facts.

If a title changes, update `src/lib/blog/content.test.ts` where it searches for the old Arabic title fragment `لماذا تخسر`.

If the AI essay’s no-guarantee sentence changes, update the assertion `لا شيء هنا يضمن استشهادًا` to the new sentence that carries the same meaning.

Set `updated` only when the essay text actually changes, per the publishing rules in `README.md`. Do not change `date`.

### 4.2 Homepage dictionary (`src/i18n/ar.ts`)

Rewrite:

- `meta.title`, `meta.description`
- Hero headline, description, CTAs, audit slip, errors, progress steps
- Sample audit report, including the anonymity banner and every finding
- Transformation chrome and **both** Arabic specimens (`ar.ts` and the copy in `en.ts`)
- Proof chapter, including the illustrative-target labels
- Pricing names, summaries, features, CTAs, currency note — prices themselves stay
- Process steps
- FAQ questions and answers
- Contact form, validation, success
- Footer colophon and standards

Leave scores and telemetry numbers unchanged: 37, 67, 65, 85, 32, 11 MB / 11.2 MB, 6.4 s, 44%, prices 0 / 499 / quoted by scope / 999.

### 4.3 Fees

Rewrite `ar.fees` in full, including templates with `{name}`, `{year}`, `{basis}`, `{date}`, `{count}`.

Review, and rewrite where the Arabic is stiff or inconsistent:

- all `nameAr`
- all `programmeAr`
- `campusAr`
- all `feeNoteAr`

Do not change amounts, bases, VAT flags, years, credits, URLs, or `lastVerified`.

### 4.4 Blog chrome, 404, forms, a11y

Rewrite `ar.blog`, `ar.nav`, `ar.footer`, skip link, menu labels, slider `aria-label`, compare `aria-label`s, reading-time template, share labels, 404 strings.

`BrandMark` wordmark `صفحة جديدة` stays.

### 4.5 Generated / secondary

- `src/lib/blog/rss.ts` Arabic channel description, if the blog positioning sentence changes
- `src/app/layout.tsx` Arabic homepage title, kept identical to `ar.meta.title`
- `public/llms.txt` only if Arabic descriptions are added; none exist now beyond the brand name
- `src/components/blog/mdx-components.tsx` new-tab label, if the glossary form changes

### 4.6 Strings that may stay if they already meet the rules

After a line-by-line check, some short labels may survive (`الرئيسية`, `دبي`, `إغلاق`). Phase 2 still has to read them in context. Survival is a decision, not an assumption.

---

## 5. Findings by surface

### Article 1 — AI-ready university websites

English meaning: a university cannot force ChatGPT or Perplexity to cite it; it can make programme, fee basis, deadline, and language clear in HTML, with matching structured data, a maintained `llms.txt`, and a written crawler policy. Arabic and English must agree. The anonymised audit is one site.

Current Arabic problems:

- Reads as translated English: يعيش الرسم, النسختان المختلفتان, نوعًا يناسب, أصرم, تعيش على صفحة.
- التكافؤ عملية تحريرية and تراكم ترجمة.
- FAQ questions end with `?`.
- Description uses an em dash.
- Internal anchor لماذا يُخسر المتقدمون على الهاتف is unnatural.
- `رسم` used where الرسوم الدراسية or the fee basis should be named.
- Test locks `لا شيء هنا يضمن استشهادًا`.

Must keep: no citation guarantee; robots.txt limits; JSON-LD must match the page; one anonymised site; 37 من 100 and ~11 MB belong to that site; 15 August 2026 is an illustration; Safha Jadida is not the listed universities; free audit does not place the university in an AI answer.

### Article 2 — tuition comparison

English meaning: published prices count different things; compare only after basis, credits, and VAT are known. Figures come from the register, verified 17 December 2026. Confirm with the university before applying.

Current Arabic problems:

- ماذا يعدّ الرقم, الغياب معلومة, خارج العنوان, ماذا إذا.
- انقسام ثانٍ for “a second split”.
- Currency inconsistency in prose and table.
- FAQ address هل أستطيع beside plural قارنوا.
- دكتور الطب for Doctor of Medicine — keep MD until an official Arabic programme title is confirmed.
- Table and body otherwise carry the correct figures.

Must keep every amount, VAT flag, year, credit count, Liwa 1,660 vs 1,320 distinction, AUE two-rate note, Jumeira planning-guide caveat, BUiD 89,250 VAT-inclusive note, ADSM 110,000 total, unpublished University of Dubai and Westford rows, and the anonymised scholarship-click observation as a separate audit.

### Article 3 — mobile applicants

English meaning: one anonymised UAE university audit shows how a heavy mobile homepage, hidden scholarships, unclear deadlines, and mismatched catalogues can lose applicants before an enquiry. Four findings were measured; the fifth point is a recommendation.

Current Arabic problems:

- Title: كيف تُغلق هذه الثغرات.
- Leak/silence/hide/sit calques throughout.
- الهاتف and الجوال mixed.
- طلاب / الطلبة / الطالب المحتمل mixed.
- FAQ uses `?`.

Must keep: anonymised single-site limit; 37 من 100; ~11 MB; four recorded findings vs fifth recommendation; free audit does not guarantee ranking or application volume; closing these gaps does not fill a cohort.

### Homepage

The sample report is labelled as an anonymised UAE university audit. Keep that label.

Problems beyond style:

- Singular address throughout.
- `طلاب مسجّلين` instead of الطلبة الملتحقون.
- Untranslated `0 min`, `AI-Ready`, `11.2 MB`, `3.5 wks`.
- `ضمانات الحفاظ على ترتيب جوجل` in the report gate — rewrite the Arabic; do not add a stronger guarantee than the English.
- FAQ bilingual answer mentions hreflang. English says the same. Shared marketing URLs on this site do **not** emit hreflang. Phase 2 must not invent a new capability; it must not silently drop a published English claim either. Flag for a business decision if the Arabic rewrite would make the mismatch more visible. Until that decision, keep the claim’s meaning and do not add hreflang.
- Proof dossiers are labelled illustrative. Keep that.
- English FAQ “top 2–3 admissions priorities” vs Arabic أهم أولويتين. Restore the English range.

### Fees

The fees Arabic is more usable than the essays, but:

- `AED` remains in the Arabic amount component (`feeDisplay.tsx`) and in the estimate template.
- Verified-on wording is inconsistent.
- `غير مذكورة` vs locked لم تُذكر الضريبة.
- Count forms already exist; keep Arabic plural logic.
- Institution notes must stay factually identical to the English notes.

### Shared UI and specimens

The Arabic “before” specimen is intentionally a weak university page. Do not make it sound like Safha Jadida. Do make the “after” specimen and the surrounding UI sound like Safha Jadida.

`en.ts` and `ar.ts` Arabic specimens already differ (`بطيئة` vs `تحميل بطيء`; English filenames vs Arabic filenames; منح التفوق الأكاديمي vs المنح الدراسية للتفوق). Phase 2 should make the two Arabic specimen copies match, without editing English specimen sentences.

### SEO and structured data

- Arabic articles: title, description, OG, Twitter, and FAQ JSON-LD already follow Arabic frontmatter. Rewriting MDX updates them.
- Shared URLs: crawlers that do not execute the locale script still see English metadata. Out of scope unless a later language-URL project starts.
- `layout.tsx` keywords include Arabic phrases; they are not a substitute for Arabic titles.
- Sitemap has no descriptions.

---

## 6. Banned-pattern hits in the current tree

These are confirmed matches, not a complete list of weak Arabic.

| Pattern | Where |
| --- | --- |
| يعيش / تعيش | `ai-ready-university-websites-ar.mdx` |
| التكافؤ / العملية التحريرية / تراكم ترجمة / أصرم | same essay; also `ar.ts` pricing and FAQ |
| ماذا يعدّ الرقم / الغياب معلومة / خارج العنوان | `compare-university-tuition-fees-abu-dhabi-dubai-ar.mdx` |
| ثغرات / إغلاق الثغرات / يختبئ / يقبع / صمتًا / يملأ دفعة | mobile essay; `ثغرات` also in `ar.ts` audit report |
| English `?` | all three Arabic essays’ FAQ questions |
| يتم / بشكل / على مستوى | `ar.ts` sample banner and downtime FAQ |
| رحلة القبول / احتكاك / سباق / بسلاسة | `ar.ts` homepage |
| `...` | several `ar.ts` status and placeholder strings |

Phase 2 exit search: the banned list in the rulebook, plus `?` inside Arabic MDX and `ar.ts`, plus `التكافؤ`, plus `طلاب مسجّلين`.

---

## 7. Known uncertainties

Do not resolve these by guessing during the rewrite.

| Item | What is known | What is not confirmed | Phase 2 handling |
| --- | --- | --- | --- |
| Westford University College Arabic name | Register uses كلية ويستفورد الجامعية. Third-party Arabic directories also use كلية جامعة ويستفورد. | No CAA Arabic name found. Institution site is English. | Keep a clear rendering; flag in the rewrite notes. Do not invent a more official form. |
| Westford location | Register `emirate: "Dubai"`. BAC inspection report and public directories place campuses in Sharjah. | Whether the register emirate was intentional. | Do **not** change the stored emirate in this editorial project. Flag for a data owner. |
| Doctor of Medicine Arabic title | University English pages say Doctor of Medicine (MD). CAA still lists an older بكالوريوس في الطب والجراحة in teach-out. | Official Arabic title of the current MD programme on DMU’s own Arabic pages. | Keep MD in Latin. Do not write بكالوريوس الطب والجراحة. |
| MHPE Arabic title | Register: ماجستير / دبلوم التعليم في المهن الصحية (MHPE). DMU English fees page: Health Profession Education (MHPE). | Official Arabic programme title. | Keep MHPE in Latin; descriptive Arabic may be edited for clarity, not replaced with an unverified official title. |
| Other `programmeAr` values | Clear Arabic descriptions; English official names remain visible in the UI. | Whether each Arabic label matches the institution’s own Arabic catalogue. | Do not present them as official titles. Prefer descriptive labels plus the English name. |
| ADSM MSc note | Both MBA and MSc Business Analytics rows carry `Programme total AED 110,000`. English essay applies the 110,000 total to the MBA and warns not to borrow the MBA **rate** for the MSc. | Whether the catalogue also publishes 110,000 as the MSc programme total. | Do not change the stored note in Phase 2. Do not add 110,000 to the Arabic MSc sentence unless the English essay says it. |
| Homepage hreflang claim | English and Arabic FAQs say Safha Jadida configures hreflang. This site’s shared URLs do not. Essays do. | Whether the sales claim refers only to client sites. | Do not add hreflang here. Do not silently delete the published claim. Escalate if the rewritten Arabic would over-claim. |
| Sample “6 seconds” / 11.2 MB / 44% | Present in the English sample report and transformation specimen. Essays use 37/100 and approximately 11 MB. | Whether 6 seconds and 11.2 MB are the same anonymised measurement as 11 MB. | Keep the sample labels. Do not merge 11.2 MB into the essay figure, or 11 MB into the specimen, unless a later fact-check says they are the same measurement. |
| CAA spelling فى / أبوظبى | Register copy uses modern في / أبوظبي. | None for editorial use. | Keep في and أبوظبي. |
| `formatArticleDate` numerals | Node `ar-AE` in this environment returned Western digits. | Other runtimes. | After rewrite, confirm rendered article dates still use Western numerals. |

No client names, testimonials, or extra statistics were found that the rewrite could “restore”. Do not add any.

---

## 8. Files Phase 2 is expected to modify

Copy and Arabic data:

1. `content/blog/ai-ready-university-websites-ar.mdx`
2. `content/blog/compare-university-tuition-fees-abu-dhabi-dubai-ar.mdx`
3. `content/blog/why-gulf-universities-lose-applicants-on-mobile-ar.mdx`
4. `src/i18n/ar.ts`
5. `src/i18n/en.ts` — **only** `transformation.specimens.ar`
6. `src/data/institutions.ts` — **only** `nameAr`, `programmeAr`, `campusAr`, `feeNoteAr`
7. `src/lib/blog/rss.ts` — Arabic channel strings, if needed
8. `src/app/layout.tsx` — Arabic homepage title string, kept in sync with `ar.meta.title`
9. `src/components/blog/mdx-components.tsx` — new-tab label, if needed
10. `src/lib/blog/content.test.ts` — only assertions that quote rewritten Arabic
11. `src/components/fees/feeDisplay.tsx` — Arabic currency label, if the Arabic view should stop showing `AED`
12. `src/lib/blog/format.ts` — only if rendered dates fail the Western-numeral rule
13. MDX/Latin isolation: a small component or rehype helper, plus `src/app/blog/[slug]/page.tsx` registration, only if needed for RTL rendering

Do not modify:

- `content/blog/ai-ready-university-websites.mdx`
- `content/blog/compare-university-tuition-fees-abu-dhabi-dubai.mdx`
- `content/blog/why-gulf-universities-lose-applicants-on-mobile.mdx`
- English sentences in `src/i18n/en.ts`
- Fee amounts, bases, VAT, years, credits, URLs, verification dates
- Slugs, canonicals, hreflang, redirects, sitemap URLs
- Design tokens, layout, or visual system, except a minimal RTL/Latin rendering fix

`public/llms.txt` stays unchanged unless Arabic descriptions are added to match the new copy.

---

## 9. Recommended Phase 2 execution plan

Work in this order so glossary decisions land before the pages that reuse them.

1. **Lock glossary in the dictionaries’ short labels first.** Fees basis/VAT/verified-on strings, nav, buttons, 404, reading time. These strings repeat across the site.
2. **Rewrite the three essays**, Article 2 first (figures), then Article 3 (audit caveats), then Article 1 (AI limits). Update FAQ schema automatically by rewriting MDX FAQs. Keep visible FAQ and schema identical.
3. **Rewrite `programmeAr` / `feeNoteAr` / `nameAr`** against the glossary and the English notes. No figure edits.
4. **Rewrite homepage `ar.ts`**, converting manager address to the plural, restoring every sample/illustrative caveat, and aligning product names.
5. **Sync the Arabic specimen in `en.ts`** with the Arabic specimen in `ar.ts`.
6. **Rewrite blog chrome, forms, footer, accessibility labels.**
7. **Sweep** banned patterns, `?`, mixed address, currency, ميغابايت vs ميجابايت, الجوال vs الهاتف.
8. **Update tests** that quote old Arabic sentences or titles.
9. **Render and read** `/`, `/fees`, one `/fees/[slug]`, `/blog`, each Arabic essay, and both 404s, in Arabic, desktop and a narrow mobile width. Confirm tables, FAQ, Latin isolation, and that English pages are unchanged.
10. **Run** `npm test`, `npm run typecheck`, `npm run lint`, and `npm run build`.

Stop conditions for Phase 2: a Gulf professional can read the Arabic without reconstructing an English sentence, every protected fact is unchanged, and the anonymised audit is still anonymous.

---

## 10. Phase 1 completion

The inventory, source map, glossary, style rules, banned-pattern list, uncertainties, and file-by-file plan are now written down. Phase 2 can start from these two documents without guessing where Arabic lives or which facts are locked.
