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

## Lead Capture Integration (`submitLead`)

All lead submissions (Contact Form and Audit Full-Report Email Gate) route through a single typed boundary in:

```ts
src/lib/submitLead.ts
```

In v1 (frontend-only), `submitLead()` simulates submission latency and returns a reference ID (`SJ-XXXXX`). To connect a backend, CRM webhook, or email service in v2, replace the body of `submitLead()` with your `fetch()` call.

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Verification Commands

```bash
npm run typecheck
npm run lint
npm run build
```

## Deployment (Vercel & Cloudflare Pages)

- **Vercel:** Connect the repository directly; Next.js App Router is detected automatically (`npm run build`).
- **Cloudflare Pages:** Deploy with Next.js preset (`npm run build`) or static export if desired — zero server-only runtime dependencies are required for v1.
# SafhaJadida
