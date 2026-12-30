"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { usePageMeta } from "@/components/fees/usePageMeta";
import { BrandMark } from "@/components/ui/BrandMark";
import { Button } from "@/components/ui/Button";
import { FolioSection } from "@/components/ui/FolioSection";
import { FormField } from "@/components/ui/FormField";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { splitHeadingName } from "@/components/ui/SplitHeading";
import { DEMO_COPY } from "@/content/demoAlNoor";
import { useLocale } from "@/context/LocaleContext";
import {
  DEMO_LABEL,
  DEMO_PROGRAMMES,
  feeSentence,
  formatDate,
  formatFee,
  getRecord,
  updateRecord,
  type ProgrammeId,
  type ProgrammeRecord,
} from "@/lib/demo/alNoor";
import { AiDataPreview } from "./AiDataPreview";
import { DemoAssistant } from "./DemoAssistant";
import { ManagerPanel } from "./ManagerPanel";
import { ProgrammeCards } from "./ProgrammeCards";
import { Segmented, demoInputClasses } from "./shared";

/** Masthead plus the specimen strip. Anchored sections scroll clear of both. */
const layoutVars = { "--header-height": "104px" } as CSSProperties;

function localToday(): string {
  const now = new Date();
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export function AlNoorDemo() {
  const { locale, setLocale, dict } = useLocale();
  const copy = DEMO_COPY[locale];
  const [records, setRecords] = useState<readonly ProgrammeRecord[]>(DEMO_PROGRAMMES);
  const [editedIds, setEditedIds] = useState<ProgrammeId[]>([]);
  const [view, setView] = useState<"visitor" | "manager">("visitor");
  usePageMeta(copy.meta.title, copy.meta.description);

  const featured = getRecord(records, "primary");

  const publish = (id: ProgrammeId, feeAed: number, deadline: string) => {
    setRecords((current) => updateRecord(current, id, { feeAed, deadline, verified: localToday() }));
    setEditedIds((current) => (current.includes(id) ? current : [...current, id]));
  };

  const reset = () => {
    setRecords(DEMO_PROGRAMMES);
    setEditedIds([]);
    return DEMO_PROGRAMMES;
  };

  const openManager = () => {
    setView("manager");
    requestAnimationFrame(() => document.getElementById("manager")?.scrollIntoView());
  };

  return (
    <div style={layoutVars}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-50 focus:rounded-[2px] focus:bg-[var(--color-teal)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--color-paper)]"
      >
        {dict.meta.skipToContent}
      </a>

      <header className="sticky top-0 z-30 bg-[var(--color-paper)] shadow-[0_12px_28px_-18px_rgba(20,32,43,0.45)]">
        <div className="folio-container flex h-16 items-center justify-between gap-3">
          <Link
            href="/"
            prefetch={false}
            aria-label={copy.homeLabel}
            className="inline-flex min-h-11 items-center"
          >
            <BrandMark compact aria-hidden />
          </Link>
          <Segmented
            label={dict.nav.languageSwitchLabel}
            value={locale}
            options={[
              { value: "en", label: "EN", lang: "en" },
              { value: "ar", label: "عربي", lang: "ar" },
            ]}
            onChange={(next) => setLocale(next)}
            dir="ltr"
          />
        </div>
        <p
          data-specimen-label
          className="bg-[var(--color-teal-dark)] px-4 py-1 text-center text-[0.84rem] font-semibold text-[var(--color-paper)]"
        >
          {DEMO_LABEL[locale]}
        </p>
      </header>

      <main id="main-content">
        <section
          id="top"
          className="paper-grain bg-[var(--color-paper)] pb-12 pt-9 sm:pt-12 lg:pb-16"
        >
          <div className="folio-container">
            <p className="type-micro text-[var(--color-teal)]">{copy.hero.eyebrow}</p>
            <h1
              className="type-display-xl mt-3 max-w-[16em] text-balance"
              aria-label={splitHeadingName(
                copy.hero.headlineBefore,
                copy.hero.headlineAccent,
                copy.hero.headlineAfter,
              )}
            >
              <span aria-hidden="true" className="block">
                {copy.hero.headlineBefore}
              </span>
              <span
                aria-hidden="true"
                className="editorial-emphasis block text-[var(--color-teal)]"
              >
                {copy.hero.headlineAccent}
                <span className="heading-stop">{copy.hero.headlineAfter}</span>
              </span>
            </h1>
            <p className="type-lead mt-5 max-w-[58ch] text-[var(--color-ink-secondary)]">
              {copy.hero.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="#programmes" size="lg" withArrow>
                {copy.hero.primaryCta}
              </Button>
              <Button variant="secondary" size="lg" onClick={openManager}>
                {copy.hero.managerCta}
              </Button>
            </div>

            <div className="mt-10 overflow-hidden rounded-[var(--radius-arch)] border border-[var(--color-rule-strong)] bg-[var(--color-paper-elevated)] shadow-[var(--shadow-sheet)]">
              <div className="grid grid-cols-1 gap-x-10 gap-y-4 p-5 sm:p-7 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-5">
                  <p className="text-[0.875rem] font-semibold text-[var(--color-teal)]">
                    {copy.hero.recordLabel}
                  </p>
                  <p className="type-heading-md mt-1">
                    {featured.name[locale]}
                    {locale === "ar" ? "، " : ", "}
                    {featured.yearGroup[locale]}
                  </p>
                </div>
                <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-7">
                  {[
                    [copy.fields.fee, formatFee(featured.feeAed, locale)],
                    [copy.fields.deadline, formatDate(featured.deadline, locale)],
                    [copy.fields.verified, formatDate(featured.verified, locale)],
                  ].map(([label, value]) => (
                    <div key={label} className="border-s-2 border-[var(--color-gold)] ps-3">
                      <dt className="text-[0.8125rem] text-[var(--color-ink-muted)]">{label}</dt>
                      <dd className="tabular-nums-strict font-semibold">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="border-t-2 border-[var(--color-gold)] bg-[var(--color-teal-dark)] p-5 text-[var(--color-paper)] sm:p-7">
                <p className="text-[0.875rem] font-semibold">{copy.hero.outputsLabel}</p>
                <dl className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-8">
                  <div>
                    <dt className="text-[0.8125rem] font-semibold text-[var(--color-mint)]">
                      {copy.hero.outputs.website}
                    </dt>
                    <dd className="tabular-nums-strict mt-1 text-[1.5rem] font-medium leading-tight">
                      {formatFee(featured.feeAed, locale)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[0.8125rem] font-semibold text-[var(--color-mint)]">
                      {copy.hero.outputs.assistant}
                    </dt>
                    <dd className="mt-1 text-[0.9375rem] leading-relaxed">
                      {feeSentence(featured, locale)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[0.8125rem] font-semibold text-[var(--color-mint)]">
                      {copy.hero.outputs.data}
                    </dt>
                    <dd className="mt-1 font-mono text-[0.875rem] leading-relaxed">
                      <bdi dir="ltr">{`"price": ${featured.feeAed}`}</bdi>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        <FolioSection id="programmes" folio={copy.programmes.folio} surface="recessed">
          <SectionHeader {...copy.programmes} />
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Segmented
              label={copy.view.label}
              value={view}
              options={[
                { value: "visitor", label: copy.view.visitor },
                { value: "manager", label: copy.view.manager },
              ]}
              onChange={setView}
            />
          </div>
          {view === "manager" ? (
            <ManagerPanel records={records} locale={locale} onPublish={publish} onReset={reset} />
          ) : null}
          <ProgrammeCards records={records} editedIds={editedIds} locale={locale} />
        </FolioSection>

        <FolioSection id="assistant" folio={copy.assistant.folio}>
          <SectionHeader {...copy.assistant} />
          <DemoAssistant records={records} locale={locale} />
        </FolioSection>

        <FolioSection id="ai-data" folio={copy.data.folio} surface="recessed">
          <SectionHeader {...copy.data} />
          <AiDataPreview records={records} locale={locale} />
        </FolioSection>

        <FolioSection id="enquiry" folio={copy.enquiry.folio}>
          <SectionHeader {...copy.enquiry} />
          {/* Read-only samples and a disabled button: nothing can be typed, stored or sent. */}
          <form
            onSubmit={(event) => event.preventDefault()}
            className="mt-8 grid max-w-[46rem] grid-cols-1 gap-5 rounded-[var(--radius-arch)] border border-[var(--color-rule-strong)] bg-[var(--color-paper-elevated)] p-5 shadow-[var(--shadow-sheet)] sm:grid-cols-2 sm:p-7"
          >
            <FormField id="demo-enquiry-name" label={copy.enquiry.nameLabel}>
              <input
                id="demo-enquiry-name"
                readOnly
                value={copy.enquiry.nameValue}
                autoComplete="off"
                aria-describedby="demo-enquiry-notice"
                className={demoInputClasses}
              />
            </FormField>
            <FormField id="demo-enquiry-programme" label={copy.enquiry.programmeLabel}>
              <input
                id="demo-enquiry-programme"
                readOnly
                value={featured.name[locale]}
                autoComplete="off"
                aria-describedby="demo-enquiry-notice"
                className={demoInputClasses}
              />
            </FormField>
            <div className="sm:col-span-2">
              <FormField id="demo-enquiry-question" label={copy.enquiry.questionLabel}>
                <textarea
                  id="demo-enquiry-question"
                  readOnly
                  rows={2}
                  value={copy.enquiry.questionValue}
                  autoComplete="off"
                  aria-describedby="demo-enquiry-notice"
                  className={`${demoInputClasses} h-auto resize-none py-3`}
                />
              </FormField>
            </div>
            <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
              <Button type="submit" disabled aria-describedby="demo-enquiry-notice">
                {copy.enquiry.submit}
              </Button>
              <p id="demo-enquiry-notice" className="font-semibold">
                {copy.enquiry.notice}
              </p>
            </div>
          </form>
        </FolioSection>
      </main>

      <footer className="bg-[var(--color-teal-dark)] py-10 text-[var(--color-paper)]">
        <div className="folio-container flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <BrandMark variant="dark" />
            <p className="mt-3">{copy.footer.line}</p>
            <p className="mt-2 max-w-[56ch] text-[0.875rem] text-[var(--color-paper-on-dark-subtle)]">
              {copy.footer.disclaimer}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/#audit" variant="onDarkPrimary">
              {copy.footer.audit}
            </Button>
            <Button href="/" variant="onDarkSecondary">
              {copy.footer.home}
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
}
