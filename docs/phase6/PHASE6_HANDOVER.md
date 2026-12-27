# Safha Jadida — Phase 6 handover

Independent QA, performance validation, and preview preparation.

**Production deployment was not performed.**  
**This is not a production launch.**  
**Only the owner may approve production.**

Local QA target: `http://127.0.0.1:3030`  
Working tree: uncommitted Phases 1–6 on `main` at `e11a608`  
Production host checked live: `https://www.safhajadida.com/` still serves the previous “Website Renewal for Gulf Universities & Schools” site.

---

## A. Preview details

| Item | Result |
|---|---|
| Preview URL | **None.** Preview deployment did not complete. |
| Branch | `main` (uncommitted working tree; not merged) |
| Commit | HEAD `e11a60887029c27bd0112a1e241f213122e68708` (`content fixes`). Phase 1–6 work is uncommitted. |
| Production untouched | **Yes.** Live production title remains `Safha Jadida (صفحة جديدة) — Website Renewal for Gulf Universities & Schools`. Production HTML contains `Website Renewal` and does not contain `AI-native`. |
| DNS / email / analytics / social | Unchanged. |

### Why preview is blocked

The project’s normal workflow is Vercel. The CLI is installed (`npx vercel` 69.10.0) and **logged out**. No Vercel auth file is present.

`npx vercel deploy --temporary --yes --environment preview` failed with:

> Anonymous deployments always target production, so "preview" is not available. Remove the "--environment" option, or run `vercel login` to deploy to other environments.

Anonymous / temporary deploy was **not** retried without `--environment preview`, because that path targets production.

**Needed before a preview URL can exist:**

1. `vercel login` (or equivalent Vercel credentials for this project).
2. A preview-only deploy, without `--prod`.
3. Owner review of that preview. Production remains prohibited until the owner approves.

Local production server used for QA: `npx next start --hostname 127.0.0.1 --port 3030`.

---

## B. Screenshots

Evidence lives in `docs/phase6/`. CDP captures often duplicate the sticky header at the bottom of the frame. Live DOM measurements, not those duplicate strips, were used for overflow and clipping.

### Required homepage captures

| Capture | File |
|---|---|
| Homepage EN desktop | `docs/phase6/home-en-desktop-final.png` |
| Homepage AR desktop | `docs/phase6/home-ar-desktop-final.png` |
| Homepage EN mobile 375 | `docs/phase6/home-en-mobile-375-final.png` |
| Homepage AR mobile 375 | `docs/phase6/home-ar-mobile-375-final.png` |

Arabic screenshots show connected glyphs and RTL layout. Native-editor approval is **not** claimed.

### Homepage sections

| Section | File |
|---|---|
| Hero | `home-en-desktop-final.png`, `home-ar-desktop-final.png` |
| Three doors | `section-platform.png` |
| Admissions agent | `section-agent.png` |
| Arabic-English parity | `section-parity.png` |
| Proof | `section-proof.png` |
| Founding institutions | `section-founding.png` |
| Pricing | `section-pricing.png`, `section-pricing-desktop-final.png` |
| How it works | visible above FAQ in `section-faq-final.png` |
| FAQ | `section-faq-final.png` |
| Inquiry | `section-inquiry-final.png`, success `inquiry-success.png` |

### Three.js / fallback / fees / Arabic blog

| Capture | File |
|---|---|
| Act 0 | `three-act0.png` |
| Divider 50% | `three-divider-50.png` |
| Divider 100% | `three-divider-100.png` |
| Act 2 beat 1 | `three-act2-beat1.png` |
| Act 2 beat 2, post-fix Al Ain facts | `three-act2-beat2-postfix.png` |
| Act 2 beat 3 | `three-act2-beat3.png` |
| Act 2 beat 4 | `three-act2-beat4.png` |
| Arabic-English flip | `three-act3-flip.png`, `three-act3-arabic-after-flip.png` |
| Admissions phone specimen AR | `three-arabic-scene.png` |
| Parity visual | `section-parity.png` |
| Pricing | `section-pricing-desktop-final.png` |
| FAQ | `section-faq-final.png` |
| Inquiry | `section-inquiry-final.png` |
| Fees page | `fees-page.png` |
| Fees comparison | `fees-comparison.png` |
| Arabic blog template labels | `blog-ar-article-chrome.png`, `blog-ar-faq.png` |
| Reduced motion, post-fix | `three-reduced-motion-postfix.png` |
| WebGL-off fallback | `webgl-off-fallback.png` |
| Context-loss fallback | `three-context-loss-fallback.png` (captured before the proof-strip copy correction) |

Older beat-2 / reduced-motion files (`three-act2-beat2.png`, `three-reduced-motion.png`) still show the pre-fix `2026/27` specimen year. Use the postfix files.

---

## C. Three.js evidence

A recording or GIF was **not** produced. `ffmpeg` and a GIF encoder were not available in this environment.

Screenshot sequence used instead:

1. Act 0 arrival: `three-act0.png`
2. Divider at 50%: `three-divider-50.png`
3. Divider at 100%: `three-divider-100.png`
4. Beat 1 question: `three-act2-beat1.png`
5. Beat 2 verified facts, post-fix: `three-act2-beat2-postfix.png`
6. Beat 3 specimen tour: `three-act2-beat3.png`
7. Beat 4 teacher approval: `three-act2-beat4.png`
8. Arabic after flip: `three-act3-arabic-after-flip.png`

### Storyboard verification

| Beat / interaction | Result |
|---|---|
| Act 0 legacy portal arrival | Verified |
| Act 1 divider-driven renovation | Verified at 50% and 100% |
| Act 2 beat 1 student asks | Verified |
| Act 2 beat 2 agent retrieves verified facts | Verified after Phase 6 fact correction. Overlay now reads Al Ain University, AED 2,500, VAT not stated, year Not stated, source Al Ain University fees page, verified 17 Dec 2026 |
| Act 2 beat 3 parent books specimen tour | Verified |
| Act 2 beat 4 teacher edits and approves | Verified |
| Act 3 Arabic-English page flip | Verified |
| Act 4 idle | Implemented; idle rendering measured as paused when off-screen |
| Drag | Verified with pointer events |
| Snap points 0 / 0.5 / 1 | Verified |
| Keyboard Home / arrows / End | Verified |
| Touch | **Not separately verified on a physical touch device.** Pointer/emulation only |
| Replay | Verified |
| Pause by dragging | Verified |
| Language switch during interaction | Verified; scene language is independent of site locale |
| Reduced-motion mode | Verified; Watch steps beats |
| Off-screen pause | Verified |
| Tab-hidden pause | **Implemented in code** (`visibilitychange` / `document.hidden`). **Not fully verified** in the automation tab, because `document.hidden` could not be flipped |
| WebGL failure | Verified with `--disable-webgl`: canvas absent, fallback copy present, H1 and CTA present |
| WebGL context loss | Verified via debug `loseContext` |
| Existing slider fallback | Present (`Comparison slider fallback` / website-door slider) |

No required storyboard beat was omitted.

---

## D. Performance results

All figures below are **measured** unless marked otherwise. No comparable pre-Phase homepage LCP baseline exists in this repo, so before/after LCP against the old production site was **not measured**.

### Lighthouse 13.9.1, mobile, local production homepage

Report: `docs/phase6/evidence/lighthouse-home-mobile-final.report.json`

| Metric | Measured |
|---|---|
| Performance | 0.99 |
| Accessibility | 1.0 |
| Best Practices | 0.96 |
| SEO | 1.0 |
| LCP | 0.9 s (908.7 ms) |
| FCP | 0.9 s |
| CLS | 0 |
| TBT | 130 ms |
| TTI | 4.9 s |
| Speed Index | 1.0 s |
| Total byte weight | 659 KiB |
| Runtime hosts | `127.0.0.1:3030` only |

Pre-fix Lighthouse in this Phase 6 pass: Performance 0.99, Accessibility 0.95, LCP 0.9 s, CLS 0. After contrast/touch-target fixes, Accessibility became 1.0. LCP did not change.

Best Practices 0.96 is consistent with local 404s for `/_vercel/insights/script.js` and `/_vercel/speed-insights/script.js`. Those scripts are Vercel-hosted and are absent on the local `next start` server.

### JavaScript, Three.js, fonts

| Item | Measured |
|---|---|
| Next build First Load JS for `/` | 175 kB |
| Homepage `<script>` tags, gzip-9, including polyfills | 217,626 B |
| Same, excluding `polyfills-*.js` | 178,253 B |
| Three.js chunk `bd904a5c.102c2b5c48a5bddd.js` gzip-9 | 52,987 B |
| Three.js chunk `b536a0f1.cc632698c06b53ab.js` gzip-9 | 85,762 B |
| Combined Three.js gzip-9 | **138,749 B**, within the 180 KB target |
| `.next/static/media` fonts | 24 files, 601,504 B |
| `public/spike` leftovers | 8 files, 341,160 B |

### Runtime rendering

| Item | Measured / observed |
|---|---|
| Draw calls while scene active | 26 |
| FPS while scene active in the QA browser | 120 on this machine’s browser; **not a physical-device measurement** |
| Idle / off-screen | rendering paused when the stage was off-screen |
| Headline and CTA without waiting for Three.js | Verified on WebGL-off and `?three=0` |
| Stage reserves dimensions | Verified; CLS 0 |
| Runtime external assets | Lighthouse network hosts were local only |

Untested targets: physical-device FPS, field LCP, production Vercel Insights.

---

## E. Search verification

### Prohibited 15,000 variants

Working-tree grep, excluding `node_modules`, `.next`, `docs/phase6`, `package-lock.json`:

```
./src/i18n/coverage.test.ts:12:  "15,000",
./src/i18n/coverage.test.ts:13:  "15000",
./src/i18n/coverage.test.ts:14:  "١٥٬٠٠٠",
./src/i18n/coverage.test.ts:15:  "١٥,٠٠٠",
./src/i18n/coverage.test.ts:16:  "١٥٠٠٠",
./src/i18n/coverage.test.ts:66:  it("does not publish the old product name or a 15,000 price", () => {
```

These hits are prohibition tests only. Full output: `docs/phase6/evidence/search-15000-final.txt`.

Rendered local pages `/`, `/fees`, `/blog`, `/llms.txt`, the three Arabic articles, Al Ain and ADU fee pages, and `/spike/three` all returned **0** for `15,000`, `15000`, and `١٥٬٠٠٠`. See `docs/phase6/evidence/search-rendered-final.txt`.

### Renewal Sprint

```
./src/i18n/coverage.test.ts:8:  "Renewal Sprint",
./src/i18n/coverage.test.ts:9:  "Website Renewal Sprint",
./src/i18n/coverage.test.ts:10:  "renewal sprint",
./src/i18n/coverage.test.ts:11:  "مشروع تجديد الموقع",
./src/lib/blog/content.test.ts:81:      expect(article.body).not.toMatch(/Renewal Sprint|مشروع تجديد الموقع/);
./docs/ARABIC_EDITORIAL.md:151:| Platform Launch | إطلاق المنصة | Replaces the old Renewal Sprint name. Quoted by scope. No numeric price. |
```

Historical / intentional:

- Internal lead id `renewal-sprint` remains so existing form posts keep working. Public name is Platform Launch.
- `docs/ARABIC_EDITORIAL.md` retains the old name as an editorial note, not public copy.

Rendered public pages: `Renewal Sprint` count **0**.

### English template labels on Arabic pages

Source grep found English chrome only in the English dictionary and its test:

```
src/i18n/en.ts:1093:    additionalDetails: "Additional Details",
src/i18n/coverage.test.ts:88:    expect(en.blog.additionalDetails).toBe("Additional Details");
```

Rendered Arabic articles:

- `Frequently Asked Questions`, `Additional Details`, `Q:`, `A:`, `Description`, `Updated`: **0**
- Visible `>Published<`: **0**
- Substring `Published`: **2**, both inside JSON-LD `datePublished`
- Arabic chrome present: `الأسئلة الشائعة`, `تفاصيل إضافية`, `س:`, `ج:`, `الوصف`, `تاريخ النشر`, `آخر تحديث`

### Approved pricing

Public copy and `llms.txt`:

- Audit: AED 0 / 0 درهم
- Preview: AED 499 / 499 درهم
- Platform Launch: Quoted by scope / يُسعَّر حسب النطاق / quoted by scope
- Care Plan: AED 999/month / 999 درهم شهريًا

Rendered homepage counts: `AED 0` 2, `AED 499` 2, `AED 999` 2, `Quoted by scope` 2.  
`llms.txt`: each of those four once.

Schema omits a numeric price when `quotedByScope` is true (`src/lib/seo/site.ts`).

---

## F. Functional test results

Local production server, browser emulation. Not physical-device testing.

| Workflow | Result |
|---|---|
| EN/AR language toggle | Pass. Arabic sets `lang=ar` and `dir=rtl` |
| Navigation and anchors | Pass for Platform, Agent, Fees, Blog, and homepage section anchors |
| Free audit CTA | Pass. Sample/invalid path previously exercised |
| Preview CTA | Pass. Scrolls to inquiry and selects Homepage Transformation Preview |
| Fees calculator | Pass. ADSM MBA 3,667 × 30 = 110,010; MSc 3,056 × 36 = 110,016 |
| Fees filters | Pass. MBA search reduced the register to 6 institutions · 6 programmes |
| Fees comparison | Pass. Al Ain MBA AED 2,500, VAT not stated, year Not stated vs ADU MBA AED 2,940, VAT excluded, 2026/27 |
| Blog links | Pass. Index, English article, Read in Arabic, Arabic article |
| Inquiry form | Pass |
| Founding cohort field | Pass. Checkbox toggled |
| Institution type selector | Pass. University / College / School present |
| Validation | Pass. Required-field errors previously confirmed |
| Success state | Pass. Labelled test submission showed “Your inquiry has been received.” Reference `SJ-MY620K4A3D7744` |
| Error state | Previously confirmed on invalid submission |
| Email delivery | **Succeeded** for the labelled test submission. `/api/lead` success means the mail provider accepted the message |
| Sheet delivery | **Skipped.** Local `LEADS_SHEET_WEBHOOK_URL` is empty. No sheet row was written |

Internal recipient and endpoint details are omitted.

---

## G. Copy handover

Phase 6 changed or newly confirmed public-facing copy is listed here. The wider platform rewrite from Phases 1–5 remains in the uncommitted dictionaries and homepage content.

### Phase 6 English copy changes

Hero proof strip:

- `Answers from verified facts.` / `Specified admissions agent`
- `Structured facts, ready to read.` / `No citation is promised`

Three.js MBA specimen, now matching the Al Ain University register row:

- `Al Ain University`
- `AED 2,500 per credit hour`
- `VAT not stated`
- `Not stated`
- `Source: Al Ain University fees page`
- `Verified 17 Dec 2026`

### Phase 6 Arabic copy changes

Hero proof strip:

- `إجابات من حقائق موثّقة.` / `وكيل قبول وفق المواصفات`
- `حقائق منظّمة، جاهزة للقراءة.` / `لا وعد بالاستشهاد`

Three.js MBA specimen:

- `جامعة العين`
- `2,500 درهم إماراتي لكل ساعة معتمدة`
- `الضريبة غير مذكورة`
- `غير مذكور`
- `المصدر: صفحة رسوم جامعة العين`
- `تم التحقق في 17 ديسمبر 2026`

### Arabic transcreation that needs owner review

Native-editor approval was **not** performed.

Please review:

1. `عربية سليمة` as the rendering of “flawless Arabic”.
2. Agent headline `إجابات في الثانية صباحًا` / `Answers at 2am`. The body copy says the agent is not live; the headline still sounds present-tense.
3. Proof-strip line `لا وعد بالاستشهاد` against other copy that still says the agent is specified to cite sources.
4. Shared-URL behaviour: chrome follows the stored locale, while Arabic article bodies stay Arabic.

---

## H. Phase completion

| Requirement | Status |
|---|---|
| 1. Strategic and positioning audit | Implemented and verified on local public pages, metadata, schema, `llms.txt` |
| 2. Homepage visual QA, 10 sections | Implemented and verified on desktop and 375px emulation. Not a physical-device review |
| 3. Three.js storyboard | Implemented and verified, except tab-hidden pause and physical touch |
| 4. Arabic quality audit | Implemented and verified visually. Native-editor approval not done |
| 5. Pricing and prohibited-content audit | Implemented and verified with grep and rendered-page scans |
| 6. Financial data integrity | Implemented and verified. `src/data/institutions.ts` and `src/lib/fees/model.ts` hashes match HEAD |
| 7. Functional testing | Implemented and verified locally. Sheet delivery skipped because webhook empty |
| 8. Responsive and accessibility | Implemented and verified by browser emulation at 320 / 360 / 375 / 390 / 414 / desktop. Physical devices not used |
| 9. Performance testing | Implemented and verified with Lighthouse and local measurements. No pre-Phase LCP baseline |
| 10. Technical quality gate | Implemented and verified. Commands below |
| 11. Preview deployment | **Not implemented.** Blocked on Vercel login. Production not deployed |
| 12. Handover report | This document |
| Production launch | Intentionally excluded |
| Merge | Intentionally excluded |
| DNS / email / analytics / social changes | Intentionally excluded |
| Verified fees modification | Intentionally excluded. Fees files unchanged vs HEAD |

### Quality-gate commands

```
npm run typecheck   # tsc --noEmit                         exit 0
npm run lint        # next lint                            exit 0, no ESLint warnings or errors
                    # note: next lint is deprecated in Next 16
npm test            # vitest run                           12 files, 84 tests passed
npm run build       # next build                           exit 0, 28 static pages
```

There is **no** `format` script in `package.json`. Formatting was not run as a project command.

Build First Load JS for `/`: 175 kB. `/spike/three` is in the production build and returns 200; the page is noindex and is not in the sitemap.

Fees integrity hashes:

- `src/data/institutions.ts` working tree and HEAD: `3204c245f5a401060ec730a8025b451a95da2166`
- `src/lib/fees/model.ts` working tree and HEAD: `3f100a641417140d8dad964817c6457ba399032c`

Live `/fees`: 10 institutions, 27 programmes, verified 17 December 2026.

### Defects fixed during this QA

- Three.js MBA specimen used ADU year/source against a 2,500 amount. Corrected to the Al Ain register row.
- Public draw-call overlay removed from the hero.
- Header, footer, scene, and small buttons raised to 44px targets.
- Contrast tokens and dark-section labels corrected; final Lighthouse accessibility 1.0.
- Specimen headings that broke heading order changed from `h3` to `p`.
- Footer email accessible name aligned with visible text.
- Proof-strip overclaims about 2am answers and citation removed.

---

## I. Remaining risks

- Preview URL does not exist until Vercel login and a preview-only deploy.
- All Phase 1–6 work is uncommitted on `main`.
- Production still serves the old renewal site.
- `/spike/three` and `/spike/fonts` remain in the tree. Spike is noindex; fonts are same-origin leftovers.
- Three.js stage sits below the fold on a 1440×900 first view because hero copy and the proof strip occupy the first screen.
- Shared EN/AR URLs: first HTML/chrome follows stored locale.
- Agent headline still says “Answers at 2am” while the module is described as not live.
- Citation language is inconsistent: some copy says the agent cites sources; the proof strip says no citation is promised.
- Inline text links remain under 44px.
- TTI measured 4.9 s on Lighthouse mobile.
- Sheet webhook is empty, so sheet delivery is unproven.
- Tab-hidden pause is coded, not fully verified.
- Touch interaction was not tested on a physical device.
- No GIF/recording of the storyboard.
- No qualified Arabic editor signed off the Arabic.
- CDP screenshots duplicate sticky headers; live layout was used for overflow checks.
- Local console 404s for Vercel Insights scripts.

---

## J. Owner next steps

Review the local QA build, then a Vercel preview after login. Do not treat this handover as production approval.

1. **Desktop visual quality.** Open the homepage in English and Arabic. Check hero, three doors, agent, parity, proof, founding, pricing, process, FAQ, inquiry.
2. **Mobile experience.** Repeat at a phone width. Confirm the header, CTAs, Arabic wrapping, and inquiry form.
3. **Arabic quality.** Read the Arabic homepage and the three Arabic articles. Confirm template labels are Arabic. Flag any wording that does not sound originally written.
4. **Three.js experience.** Drag the divider, use Watch / Replay / Pause, switch scene language, enable Reduce motion, and try `?three=0`.
5. **Pricing and fees integrity.** Confirm AED 0, AED 499, Platform Launch quoted by scope, AED 999/month. Open `/fees`, filter MBA, compare Al Ain and ADU, and run the calculator.
6. **Form delivery.** Submit a labelled test inquiry and confirm the email arrives. Sheet delivery needs `LEADS_SHEET_WEBHOOK_URL` if that path is required.

To unblock preview:

1. Run `vercel login`.
2. Deploy preview only. Do not use `--prod`.
3. Review the preview URL.
4. Only the owner may approve production deployment.

Local QA URL while preview is blocked: `http://127.0.0.1:3030`
