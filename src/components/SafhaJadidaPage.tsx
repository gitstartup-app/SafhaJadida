"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/context/LocaleContext";
import type { PlanId } from "@/lib/submitLead";
import { readUtmParams } from "@/lib/utm";
import { FolioSpine } from "@/components/ui/FolioSpine";
import { Header } from "@/components/sections/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import {
  HeroAuditSection,
  type AuditPhase,
} from "@/components/sections/HeroAuditSection";
import { AuditResultsSection } from "@/components/sections/AuditResultsSection";
import { DoorsSection } from "@/components/sections/DoorsSection";
import { AgentSection } from "@/components/sections/AgentSection";
import { ParitySection } from "@/components/sections/ParitySection";
import { ProofImpactSection } from "@/components/sections/ProofImpactSection";
import { FoundingSection } from "@/components/sections/FoundingSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";

function scrollToHashSection() {
  const id = window.location.hash.replace(/^#/, "");
  if (!id) return;
  document.getElementById(id)?.scrollIntoView({ block: "start" });
}

export function SafhaJadidaPage() {
  const { dict, locale } = useLocale();
  const auditInputRef = useRef<HTMLInputElement | null>(null);
  const scanTimerRef = useRef<number | null>(null);

  const [auditPhase, setAuditPhase] = useState<AuditPhase>("idle");
  const [submittedHostname, setSubmittedHostname] = useState<string>("");
  const [submittedAuditUrl, setSubmittedAuditUrl] = useState<string>("");
  const [selectedPlan, setSelectedPlan] = useState<PlanId>("homepage-preview");
  const [prefilledContactUrl, setPrefilledContactUrl] = useState<string>("");
  const [prefilledInstitution, setPrefilledInstitution] = useState("");
  const [prefilledMessage, setPrefilledMessage] = useState("");
  const [foundingInterest, setFoundingInterest] = useState(false);

  useEffect(() => {
    readUtmParams();
    const params = new URLSearchParams(window.location.search);
    const institution = params.get("institution")?.replaceAll("\0", "").trim() ?? "";
    const website = params.get("website")?.replaceAll("\0", "").trim() ?? "";
    const message = params.get("message")?.replaceAll("\0", "").trim() ?? "";
    if (institution) setPrefilledInstitution(institution.slice(0, 200));
    if (website) setPrefilledContactUrl(website.slice(0, 2048));
    if (message) setPrefilledMessage(message.slice(0, 4000));
    if ((institution || website || message) && window.location.hash === "#contact") {
      window.requestAnimationFrame(() => {
        document.getElementById("contact")?.scrollIntoView({ block: "start" });
      });
    }
    return () => {
      if (scanTimerRef.current !== null) {
        window.clearTimeout(scanTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!window.location.hash) return;
    scrollToHashSection();
    const frame = window.requestAnimationFrame(() => {
      scrollToHashSection();
    });
    const timer = window.setTimeout(() => {
      scrollToHashSection();
    }, 80);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [locale]);

  const handleFocusAudit = () => {
    const auditEl = document.getElementById("audit");
    auditEl?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => {
      auditInputRef.current?.focus();
    }, 350);
  };

  const handleStartAudit = (normalizedUrl: string, hostname: string) => {
    if (scanTimerRef.current !== null) {
      window.clearTimeout(scanTimerRef.current);
    }

    setSubmittedHostname(hostname);
    setSubmittedAuditUrl(normalizedUrl);
    setPrefilledContactUrl(hostname);
    setAuditPhase("scanning");

    scanTimerRef.current = window.setTimeout(() => {
      setAuditPhase("complete");
      window.requestAnimationFrame(() => {
        const resultsEl = document.getElementById("audit-results");
        resultsEl?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }, 3050);
  };

  const handleSelectPlan = (plan: PlanId, presetUrl?: string) => {
    setSelectedPlan(plan);
    if (presetUrl) {
      setPrefilledContactUrl(presetUrl);
    }
    const contactEl = document.getElementById("contact");
    contactEl?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleFoundingInterest = () => {
    setFoundingInterest(true);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-50 focus:rounded-[2px] focus:bg-[var(--color-teal)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--color-paper)]"
      >
        {dict.meta.skipToContent}
      </a>

      <FolioSpine />

      <div className="folio-canvas flex min-h-screen flex-col">
        <Header onFocusAudit={handleFocusAudit} />

        <main id="main-content" className="flex-1">
          <HeroSection onFocusAudit={handleFocusAudit} />
          <DoorsSection />
          <AgentSection />
          <ParitySection />

          <section
            id="audit-proof"
            data-folio={dict.proof.folio}
            data-surface="light"
            className="border-t border-[var(--color-rule-light)] bg-[var(--color-paper)] py-[var(--space-section-y)]"
          >
            <div className="folio-container grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="type-micro text-[var(--color-teal)]">{dict.proof.auditHeading}</p>
                <p className="mt-3 max-w-[42ch] text-[0.95rem] leading-relaxed text-[var(--color-ink-secondary)]">
                  {dict.proof.auditBody}
                </p>
              </div>
              <div className="lg:col-span-7">
                <HeroAuditSection
                  inputRef={auditInputRef}
                  auditPhase={auditPhase}
                  onStartAudit={handleStartAudit}
                />
              </div>
            </div>
          </section>

          <AuditResultsSection
            visible={auditPhase === "complete"}
            submittedHostname={submittedHostname}
            auditedUrl={submittedAuditUrl}
            onRerunAudit={handleFocusAudit}
            onRequestPlan={handleSelectPlan}
          />

          <ProofImpactSection />
          <FoundingSection onFoundingInterest={handleFoundingInterest} />
          <PricingSection onSelectPlan={handleSelectPlan} />
          <ProcessSection />
          <FaqSection />
          <ContactSection
            selectedPlan={selectedPlan}
            onPlanChange={setSelectedPlan}
            prefilledUrl={prefilledContactUrl}
            prefilledInstitution={prefilledInstitution}
            prefilledMessage={prefilledMessage}
            foundingInterest={foundingInterest}
            onFoundingInterestChange={setFoundingInterest}
          />
        </main>

        <Footer />
      </div>
    </>
  );
}
