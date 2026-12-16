# Safha Jadida (صفحة جديدة)

**A New Page for Gulf Education Websites.**

Safha Jadida is a bilingual (English & Arabic RTL) digital flagship built in Next.js App Router, TypeScript (`strict: true`), and Tailwind CSS following the approved creative direction in [`docs/DESIGN_DIRECTION.md`](docs/DESIGN_DIRECTION.md) — **The Architectural Folio (`الورقة المعمارية`)**.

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
  6. `PricingSection.tsx` — Asymmetric Engagement Ledger (`Free Instant Audit — AED 0`, recommended `Homepage Transformation Preview — AED 499`, `Website Renewal Sprint — From AED 15,000`, and horizontal `Care Plan — AED 999/month`).
  7. `ProcessSection.tsx` — Connected 4-stage blueprint (`Audit → Preview → Renewal Sprint → Care Plan`) with deliverables and IT load transparency.
  8. `FaqSection.tsx` — Accessible hairline-ruled accordion addressing leadership and IT concerns.
  9. `ContactSection.tsx` — Validated institutional inquiry dossier with automatic plan preselection from pricing CTAs and cleanly isolated `submitLead()` boundary.
  10. `Footer.tsx` — Dark Teal architectural colophon, navigation, Gulf presence, and language toggle.
- **SEO & AI-Search Readiness:** Next.js Metadata + Open Graph, inline Organization & Service JSON-LD (`src/app/layout.tsx`), `public/robots.txt`, and `public/llms.txt`.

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
