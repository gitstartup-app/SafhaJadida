# Safha Jadida (صفحة جديدة)

**The AI-native education platform for Gulf universities, colleges and schools.**

Safha Jadida is a bilingual (English & Arabic RTL) digital flagship built in Next.js App Router, TypeScript (`strict: true`), and Tailwind CSS following the approved creative direction in [`docs/DESIGN_DIRECTION.md`](docs/DESIGN_DIRECTION.md) — **The Architectural Folio (`الورقة المعمارية`)**.

Arabic editorial rewrite rules and the Phase 1 content inventory live in [`docs/ARABIC_EDITORIAL.md`](docs/ARABIC_EDITORIAL.md) and [`docs/ARABIC_CONTENT_AUDIT.md`](docs/ARABIC_CONTENT_AUDIT.md). Do not rewrite Arabic copy without those two files.

---

## Creative & Design System Highlights

- **Direction:** *The Architectural Folio* — luminous archival Cream Paper (`#f8f3e6`) anchored by a persistent `56px` vertical **Folio Spine** (bound left in English LTR, right in Arabic RTL), `1px` architectural hairlines, Gold (`#c9a227`) registration accents, Mint (`#7fd8c2`) telemetry on dark bands, and monolithic Deep/Dark Teal (`#0b6655` / `#084f42`) chapters.
- **Bilingual Typography (`next/font/google`):**
  - English: `Public Sans` + `Newsreader` (*Italic* accents)
  - Arabic: `Amiri` (headings & bold editorial emphasis — zero faux italics) + `IBM Plex Sans Arabic` (body & UI)
- **Zero External Images:** All marks, paper grain, architectural schematics, readiness rings, and before/after transformation specimens are pure inline SVG, CSS, and live HTML.

## Implemented Architecture

- **Design Tokens & Styles:** `src/styles/tokens.css`, `src/app/globals.css`
- **UI Design System:** `src/components/ui/` (`BrandMark`, `Button`, `FolioSection`, `FolioPanel`, `FolioSpine`, `FormField`, `Icons`, `SectionHeader`)
- **Centralized i18n Dictionary:** `src/i18n/` (`types.ts`, `en.ts`, `ar.ts`, `index.ts`) + `src/context/LocaleContext.tsx`
- **Page Sections (`src/components/sections/`):**
  1. `Header.tsx` — Sticky Folio Masthead, bilingual BrandMark, folio-indexed anchors, `EN | عربي` toggle, primary CTA.
  2. `HeroAuditSection.tsx` — Asymmetric `7 / 5` spread with interactive **Institutional Diagnostic Slip (`FORM SJ-01`)**, URL validation, and 4-step scanning choreography.
  3. `AuditResultsSection.tsx` — Transparently labeled **Sample Report** (anonymized UAE university audit: `41/100` overall, 5 pillar gauges, 5 key findings, and email gate).
  4. `TransformationPreviewSection.tsx` — **The Scored Reveal**: interactive mouse/touch/keyboard/range before-and-after university website comparison with inline `EN | عربي` specimen switcher and live telemetry ledger.
  5. `ProofImpactSection.tsx` — Monolithic Dark Teal impact chapter with tabular KPI shifts, custom architectural SVG schematic, and Gulf institutional outcome dossiers.
  6. `PricingSection.tsx` — Asymmetric Engagement Ledger (`Free Instant Audit — AED 0`, recommended `Homepage Transformation Preview — AED 499`, `Platform Launch — Quoted by scope`, and horizontal `Care Plan — AED 999/month`).
  7. `ProcessSection.tsx` — Connected 4-stage blueprint (`Audit → Preview → Platform Launch → Care Plan`) with deliverables and IT load transparency.
  8. `FaqSection.tsx` — Accessible hairline-ruled accordion addressing leadership and IT concerns.
  9. `ContactSection.tsx` — Validated institutional inquiry dossier with automatic plan preselection from pricing CTAs and cleanly isolated `submitLead()` boundary.
  10. `Footer.tsx` — Dark Teal architectural colophon, navigation, Gulf presence, and language toggle.
- **SEO & AI-search readiness:** Metadata and Open Graph on each indexable route (`metadataBase` `https://www.safhajadida.com`), Organization, WebSite, and homepage FAQ JSON-LD, institution breadcrumbs, `app/sitemap.ts`, `app/robots.ts`, and `public/llms.txt`. English and Arabic share the marketing and tuition URLs. Paired essays are the exception and publish reciprocal hreflang. See [Language URLs](#language-urls).
- **Editorial journal:** MDX essays in `content/blog/`, rendered at `/blog` and `/blog/[slug]`. See [Publishing an essay](#publishing-an-essay).
- **University Tuition Intelligence:** `/fees` and `/fees/[slug]`, with the register in `src/data/institutions.ts`. See [University Tuition Intelligence](#university-tuition-intelligence).

---

## Lead capture

Contact inquiries and the audit email gate both post to `POST /api/lead` through `src/lib/submitLead.ts`. The route lives at `src/app/api/lead/route.ts` (this project uses the `src/` App Router root).

For every valid submission the server:

1. Validates the payload.
2. Sends a notification email with [Resend](https://resend.com). Email is the primary delivery path. The API returns success only after Resend accepts the message.
3. Appends a row to Google Sheets when `LEADS_SHEET_WEBHOOK_URL` is set. Sheets is a secondary record. A Sheets failure is logged and does not undo a successful email. If the variable is empty, Sheets is skipped.

Spam checks for v1:

- A hidden `company_website` field on both forms. A filled value receives a success-shaped response and is not emailed or recorded.
- An in-memory limit of 5 submissions per IP per 10 minutes. On Vercel the client address is taken from `x-vercel-forwarded-for`, which the platform overwrites. Other forwarding headers are not trusted. Off Vercel, callers share one bucket rather than a spoofable address.

That rate limit is process-local. On serverless hosts each instance has its own counters, and counters reset when the instance shuts down. It is a basic abuse brake, not globally consistent distributed protection.

Copy `.env.example` to `.env.local` for local development. `.env.local` is gitignored. Do not commit real keys.

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Verification Commands

```bash
npm test
npm run typecheck
npm run lint
npm run build
```

## Resend setup

These steps assume the sending domain is not verified yet. Use the domain you actually control.

1. Create a Resend account at [https://resend.com](https://resend.com).
2. Add the Safha Jadida sending domain in the Resend dashboard and complete the DNS records Resend shows (SPF, DKIM, and any return-path record). Wait until Resend marks the domain as verified. An unverified domain cannot send from your own address.
3. Create an API key and copy it into `RESEND_API_KEY`.
4. Choose a sender on that verified domain, such as `Safha Jadida <leads@your-domain.com>`, and set `LEAD_FROM_EMAIL` to that exact value.
5. Set `LEAD_NOTIFY_EMAIL` to the inbox that should receive lead notifications.
6. Put the same three variables in `.env.local` for local runs.
7. In the Vercel project, add `RESEND_API_KEY`, `LEAD_NOTIFY_EMAIL`, and `LEAD_FROM_EMAIL` as environment variables for Production (and Preview, if you want preview deployments to deliver mail).
8. Redeploy. Vercel only exposes newly added variables to a new deployment.

The footer address `hello@safhajadida.com` is the public contact address. It is not automatically a verified Resend sender.

## Google Sheets setup

Sheets recording is optional. Leave `LEADS_SHEET_WEBHOOK_URL` empty until this is deployed.

1. Create a Google Sheet. The first worksheet is the one the script writes to.
2. Open **Extensions → Apps Script**.
3. Replace the default script with the code below. Use the V8 runtime (the Apps Script default).
4. Deploy as a web app: **Deploy → New deployment → Select type → Web app**.
5. Set **Execute as** to **Me** (the account that owns the sheet). Set **Who has access** to **Anyone**.
6. Copy the web app URL. It ends in `/exec`. Put it in `LEADS_SHEET_WEBHOOK_URL`. Do not use the `/dev` URL.
7. Add that variable locally and in Vercel, then redeploy the site.

```javascript
var HEADERS = [
  "reference_id",
  "submitted_at",
  "type",
  "name",
  "institution",
  "email",
  "website",
  "audited_url",
  "plan",
  "message",
  "language",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
];

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: "missing_body" });
    }

    var body = JSON.parse(e.postData.contents);
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return jsonResponse({ ok: false, error: "invalid_body" });
    }

    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    ensureHeaders(sheet);
    var row = HEADERS.map(function (key) {
      return neutralize(body[key]);
    });
    sheet.appendRow(row);
    return jsonResponse({ ok: true });
  } catch (error) {
    return jsonResponse({ ok: false, error: "append_failed" });
  }
}

function ensureHeaders(sheet) {
  if (sheet.getLastRow() > 0) return;
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  sheet.setFrozenRows(1);
}

function neutralize(value) {
  if (value === null || value === undefined) return "";
  var text = String(value);
  if (/^[=+\-@\t\r]/.test(text)) return "'" + text;
  return text;
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}
```

The script creates the header row when the sheet is empty, then appends one row per POST. Contact and audit submissions share the same columns. Missing optional fields, including UTM parameters, are written as blank cells. Values that start with `=`, `+`, `-`, `@`, or a tab/carriage return are prefixed with an apostrophe so Sheets stores them as text instead of formulas.

### Access and authentication

The Next.js server is not a signed-in Google user. **Who has access: Anyone** is required for the server to call the web app without an interactive Google login. "Anyone with a Google account" will reject the server request.

That setting does not add an authentication check. Anyone who has the `/exec` URL can append a row. Treat the URL as a secret: keep it in environment variables, never in client code, and never in git. If it leaks, deploy a new web app version, point `LEADS_SHEET_WEBHOOK_URL` at the new URL, and disable the old deployment. Older deployment URLs keep working until you disable them.

Apps Script web apps also have Google quota limits. A failed or slow Sheets call does not reject the lead after the notification email has been sent.

## Deployment

Lead delivery needs the Node.js route. Deploy on Vercel (or another Node host that runs Next.js App Router). A static export, including Cloudflare Pages static export, will not serve `POST /api/lead`.

On Vercel, add the environment variables from `.env.example`, then redeploy so the new values are included in the build.

## Vercel Web Analytics and Speed Insights

The site uses Vercel’s own visitors and performance measurements. There is no cookie banner, Google Analytics, Meta Pixel, advertising tag, or custom event. Form contents and lead details are not sent as analytics events.

### What the code does

`@vercel/analytics` (`^2.0.1`) and `@vercel/speed-insights` (`^2.1.1`) are dependencies. The root layout, `src/app/layout.tsx`, renders each component once, after `LocaleProvider`:

```tsx
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

<Analytics />
<SpeedInsights />
```

They sit outside the language provider, so switching English and Arabic does not remount them. Page views are recorded automatically, including `/`, `/fees`, `/fees/[slug]`, `/blog`, and `/blog/[slug]`. No custom events are defined.

Installing these packages and deploying does not, by itself, mean the Vercel project is collecting data. Enable each product in the dashboard after the deployment that contains this layout.

### Enable Web Analytics

1. Open the [Vercel dashboard](https://vercel.com/dashboard) and select the Safha Jadida project.
2. Open the **Analytics** tab.
3. Enable **Web Analytics**.
4. Redeploy if the dashboard asks for a deployment that includes `@vercel/analytics`. The root layout already renders `<Analytics />`.

After events arrive, the Analytics tab shows visitors, page views, top pages, referrers, countries, and devices for the reporting window on the current plan. Use the page filter to read `/fees`, a single institution URL, `/blog`, and a single essay. This implementation does not send custom events, so button clicks and form submissions do not appear as separate events.

### Enable Speed Insights

1. In the same project, open **Speed Insights**.
2. Enable Speed Insights for the project.
3. Confirm the deployment includes `@vercel/speed-insights`. The root layout already renders `<SpeedInsights />`.

The included Speed Insights tier reports a Real Experience Score and route-level counts. It does not open the full Core Web Vitals breakdown. Largest Contentful Paint, Interaction to Next Paint, Cumulative Layout Shift, and the other individual vitals are part of **Speed Insights Plus**, a paid add-on. Do not enable Plus, Web Analytics Plus, or any other paid add-on without an explicit decision to pay for it.

### Plan and usage

Check the project’s current plan before enabling either product. Figures below are from Vercel’s pricing docs as of December 2026 ([Web Analytics](https://vercel.com/docs/analytics/limits-and-pricing), [Speed Insights](https://vercel.com/docs/speed-insights/limits-and-pricing)). Confirm them in the dashboard, because Vercel can change allowances.

- **Hobby — Web Analytics:** 50,000 events per month, included, shared across projects on the account. One event is one automatic page view. Extra events cannot be purchased. After the monthly limit and a short grace period, collection pauses. The site keeps serving. The reporting window is one month. Custom events and UTM breakdowns are not included.
- **Pro — Web Analytics:** no included events. Collected events are billed at $0.03 per 1,000, which can draw on the plan’s usage credit. Web Analytics Plus is a separate paid add-on. Do not add it for this launch.
- **Speed Insights, included tier:** free on Hobby and Pro, with 10,000 events over a rolling 30 days, shared across the team. Collection pauses at the limit. There is no overage charge on this tier. The site keeps serving.
- **Speed Insights Plus:** $10 per project per month on Pro, plus $0.65 per 10,000 events, and it is the tier that exposes LCP, INP, and CLS. Leave it off unless that spend is approved.

Do not upgrade the Vercel plan as part of this change. The included page-view allowance is enough for the current stage.

### Confirm it is collecting

Wait until a production deployment with this layout is live, and until both products are enabled in the dashboard. Then:

1. Open the production site in a browser and visit `/`, `/fees`, and one essay.
2. In the project’s **Analytics** tab, confirm a page view for those paths. Local `next dev` does not show production traffic.
3. In **Speed Insights**, confirm the project is receiving data points. On the included tier, expect the Real Experience Score rather than a full LCP / INP / CLS report.

Until those dashboard checks succeed, treat collection as not yet verified.

## Language URLs

English and Arabic use the same URL. The `EN | عربي` control switches copy in the browser and stores the choice in `localStorage`. The server renders English first.

Because those two languages are not separate URLs, the marketing and tuition pages do not emit `hreflang` or `x-default`. Pointing both language codes at one URL would describe a relationship that does not exist. Paired essays do have separate URLs, and only those pages emit reciprocal `en`, `ar`, and `x-default` alternates.

When the site is ready to rank the languages separately, give each language its own path and then add the alternates:

- English at `/` with `hreflang="en"` and `x-default`.
- Arabic at `/ar` with `hreflang="ar"`.
- A canonical tag on each URL that points at itself.

Do not add those tags to the shared marketing and tuition routes before the routes exist. The sitemap lists one URL for each of those pages. It also lists every published essay URL, including the Arabic pairs.

The homepage FAQ JSON-LD matches the English accordion, which is what the first HTML response contains. After a visitor switches to Arabic, the visible answers change and the script does not. That is a limit of client-side translation, not a second FAQ entity.

## Publishing an essay

Essays live in `content/blog/` as MDX. Adding one does not require a change to a page component. The blog index, the article route, the sitemap, and the RSS feeds read that directory at build time.

Arabic essays are separate MDX files with `lang: "ar"` and a reciprocal `translationOf`. Do not publish an empty file, a machine-translated placeholder, or an English essay labeled as Arabic. The three published English essays each have an Arabic pair.

### Publish a new essay

1. Create `content/blog/your-slug.mdx`. The filename, without `.mdx`, must match `slug`.
2. Add the frontmatter below.
3. Write the essay in Markdown, starting at `h2`. The page already renders the title as the only `h1`.
4. Add a cover only if you have a real image. Put a 1600×900 `.webp`, `.jpg`, or `.png` in `public/images/blog/` and set `cover` to that public path.
5. Link to a real Safha Jadida page when it helps the reader. Use the visible words as the anchor.
6. Add the FAQ entries. They are rendered at the end of the essay and used for FAQ structured data.
7. Set `published: true`.
8. Run `npm run build` and deploy. A draft (`published: false`, or a filename starting with `_`) is left out of the index, the sitemap, related essays, and both RSS feeds.

### Frontmatter

```yaml
---
title: "Article title"
description: "Article description"
date: "2026-12-17"
author: "Safha Jadida"
tags:
  - University Websites
lang: "en"
slug: "article-slug"
cover: "/images/blog/article-slug.webp"
coverAlt: "Descriptive image alternative text"
published: true
faqs:
  - question: "A question a reader of this essay would actually ask?"
    answer: >
      The answer, in the same words the page will show.
---
```

| Field | Required | Notes |
| --- | --- | --- |
| `title` | Yes | The essay title and the SEO title. |
| `description` | Yes | The standfirst and the meta description. |
| `date` | Yes | `YYYY-MM-DD`. Publication date. Do not invent one. |
| `updated` | No | `YYYY-MM-DD`. Set it only when the essay itself changes. If you omit it, the page does not claim a modified date. |
| `author` | Yes | Use `Safha Jadida` unless a real byline exists. Do not invent a person. |
| `tags` | Yes | Title-case topics you are willing to reuse, such as `Admissions` or `Tuition Fees`. A new tag appears in the filter as soon as a published essay uses it. No component edit. |
| `lang` | Yes | `en` or `ar`. |
| `slug` | Yes | Lowercase words separated by hyphens. Must match the filename. Arabic essays use the English slug plus `-ar` unless a pair already exists. |
| `translationOf` | For a pair | The other essay's slug. Both files must point at each other, and they must use different languages. |
| `cover` | No | Local file under `/images/blog/`. Remote URLs are rejected. |
| `coverAlt` | With `cover` | Required when `cover` is set. |
| `published` | Yes | `true` or `false`. Only `true` is public. |
| `faqs` | Yes for published essays | At least one question and answer. The visible FAQ and the FAQ schema are the same strings. |

### What you can write in the body

Markdown headings (`##` and `###`), paragraphs, lists, links, emphasis, and GitHub-flavoured tables. A blockquote is rendered as a pull quote: Newsreader italic in English, Amiri in Arabic. Use one pull quote in an essay.

The body must not contain a raw `{` or `}` or a raw `<`. Those characters are treated as MDX, not as prose. Internal links that start with `/` stay on this site. External links open in a new tab.

Heading ids are generated from the heading text, including Arabic. A table of contents appears when the essay has at least three `h2` or `h3` headings. The FAQ heading is added to that list.

### What changes for each kind of edit

| Task | Files |
| --- | --- |
| New English essay | `content/blog/<slug>.mdx` only. Add `public/images/blog/<slug>.webp` if there is a cover. |
| New Arabic essay | A separate `content/blog/<slug>.mdx` with `lang: "ar"`, `published: true`, and a real translation. Pair it with the English file by setting `translationOf` on both sides to the other slug. It appears on the Arabic toggle, in `/blog/rss-ar.xml`, and in the sitemap. It is not mixed into the English RSS feed. |
| Update a published essay | The same `.mdx` file. Change `updated` to the day you changed the text. Do not change `date`. |
| New topic tag | Add the tag to that essay's `tags` list. The filter picks it up. No dictionary or component change. |
| Hide an essay | Set `published: false`, or rename the file so it starts with `_`. |

### Metadata, RSS, and sitemap

The article route builds the title, description, canonical URL, Open Graph, Twitter card, and `BlogPosting` JSON-LD from the frontmatter. A cover becomes the share image. There is no share image when `cover` is absent.

Feeds stay separate so each item keeps one language. `/blog/rss.xml` lists published English essays. `/blog/rss-ar.xml` lists published Arabic essays. A feed does not repeat the other language. Each item uses that language's title, description, canonical URL, and publication date, and carries `dc:language`. If a language has no published essay, its feed stays valid and says so instead of copying the other language.

Paired essays set `translationOf` to each other's slug. The article page then emits reciprocal `hreflang` (`en`, `ar`, and `x-default` on the English URL). An essay with no pair does not invent an alternate. `/sitemap.xml` includes the homepage, `/fees`, every institution page, `/blog`, and every published essay in both languages, with the same alternates on paired essays. Drafts are omitted.

## University Tuition Intelligence

Public comparison of published private-university tuition in Abu Dhabi and Dubai.

- `/fees` — filter, scan, and compare.
- `/fees/[slug]` — one institution, generated with `generateStaticParams()`. Unknown slugs 404.

English and Arabic use the existing locale toggle. There is no second language routing system. Institution names, programme labels, amounts, and sources live in `src/data/institutions.ts`. Filters, grouping, estimates, and the six-month staleness rule live in `src/lib/fees/model.ts`.

### Add or update an institution

1. Open the official institution website. Do not take a fee from an aggregator, a planning blog, or an old PDF presented as if it were current.
2. Copy the official tuition source URL into `feesPageUrl` and into each programme's `sourceUrl`. A programme can point at a more specific official page.
3. Record the exact published amount. Do not round it.
4. Set `feeBasis` to the basis the institution actually uses: `per-credit-hour`, `per-3-credit-course`, `per-year`, `programme-total`, or `not-published`.
5. Set `vat` to `included`, `excluded`, or `not-stated`. Use `not-stated` when the page is silent. Do not guess.
6. Set `academicYear` to the published year, such as `2026/27`. If the page does not name a year, use `not stated`. Do not invent one.
7. Set `lastVerified` to the ISO date you checked the page (`YYYY-MM-DD`).
8. Put programme-specific caveats in `feeNote`: a different bachelor rate, a published programme total, a VAT-inclusive alternative, or a planning-guide warning. Put the same caveat in `feeNoteAr`. Do not replace the English note.

Also set `slug`, `nameEn`, `nameAr`, `emirate` (`Abu Dhabi` or `Dubai`), and `website`. Add `programmeAr` so the Arabic UI is not an English string in an Arabic page. Keep an official English programme name in `programme`, and the Arabic label in `programmeAr`. The Arabic view shows both.

`level` is only a filter: `bachelor`, `master`, `diploma`, or `phd`. When one published rate covers two qualifications, set `level` to the primary one and `additionalLevels` to the other. That is how Liwa's business diploma and bachelor share AED 1,230, and how the MHPE master/diploma share one yearly fee.

Liwa's engineering bachelor rate (AED 1,660 per credit hour) is stored as its own programme, next to the Engineering & Computing / IT rate of AED 1,320. Both numbers are published. Folding 1,660 into a note would make the comparison show the wrong engineering amount.

The Doctor of Medicine fee is tagged `bachelor` so it can be filtered. That tag is a catalogue classification for the register, not a claim about the degree's academic standing.

### Rules that must not be "cleaned up"

**Different fee bases cannot be ranked together.** AED 1,230 per credit hour is not cheaper than AED 56,250 per year. The UI groups by basis and sorts numbers only inside a group. Do not add a helper that converts credit-hour rates into annual or programme totals for sorting.

**A missing fee stays unpublished.** `feeAmountAed: null` and `feeBasis: "not-published"`. Never store `0`. An institution with no public price remains in the list. An old schedule must not be shown as the current fee.

**Staleness is a label, not an edit.** A row is marked "Previous year — being re-verified" when its academic year is a known past year (UAE year treated as starting in September, evaluated in UTC), or when `lastVerified` is more than six months before today. `not stated` is not treated as old. The stored amount does not change.

**Estimates are secondary.** They appear only for `per-credit-hour` rows that publish `totalCredits`, as published rate × published credits. They are labeled as estimates, excluded from sorting, and they do not replace a note such as "Programme total AED 110,000." Do not reconcile a small difference between that note and the multiplication.

### Correction leads

"Correct your listing" opens the existing homepage contact form with `institution`, `website` (the official fees URL), and `message` (including the Safha Jadida listing URL). It does not create a second form or inbox. The admissions audit link goes to `/#audit`.
