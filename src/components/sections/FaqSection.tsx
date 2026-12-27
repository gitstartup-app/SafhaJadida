"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/context/LocaleContext";
import { FolioSection } from "@/components/ui/FolioSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { IsolateLatin } from "@/components/blog/IsolateLatin";

export function FaqSection() {
  const { dict } = useLocale();
  const [openId, setOpenId] = useState<string | null>(
    dict.faq.items[0]?.id ?? null
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash === "#assistance") {
        setOpenId("lms-replacement");
      }
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  return (
    <FolioSection id="faq" folio={dict.faq.folio} surface="paper">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left Editorial Framing & IT Reassurance Note (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-8">
          <SectionHeader
            folio={dict.faq.folio}
            eyebrow={dict.faq.eyebrow}
            headlineBefore={dict.faq.headlineBefore}
            headlineAccent={dict.faq.headlineAccent}
            headlineAfter={dict.faq.headlineAfter}
            description={dict.faq.description}
          />

          <div className="rounded-[var(--radius-arch)] border border-[var(--color-rule-strong)] bg-[var(--color-paper-elevated)] p-6">
            <span
              aria-hidden="true"
              className="mb-3 block h-[2px] w-8 bg-[var(--color-gold)]"
            />
            <h3 className="text-[1.02rem] font-semibold leading-snug text-[var(--color-ink)]">
              {dict.faq.reassuranceTitle}
            </h3>
            <p className="mt-2 text-[0.875rem] leading-relaxed text-[var(--color-ink-secondary)]">
              {dict.faq.reassuranceBody}
            </p>
            <div className="mt-5">
              <Button href="#contact" variant="secondary" size="sm" withArrow>
                {dict.faq.reassuranceCta}
              </Button>
            </div>
          </div>
        </div>

        {/* Right Accessible Hairline Accordion (7 Cols) */}
        <div className="lg:col-span-7">
          <div className="border-t border-[var(--color-rule-strong)]">
            {dict.faq.items.map((item, idx) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;
              const num = String(idx + 1).padStart(2, "0");

              return (
                <div
                  key={item.id}
                  id={item.id === "lms-replacement" ? "assistance" : undefined}
                  className="border-b border-[var(--color-rule-light)]"
                >
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="group flex w-full items-start justify-between gap-4 py-5 text-start cursor-pointer transition-colors hover:text-[var(--color-teal)]"
                    >
                      <span className="flex items-baseline gap-3.5">
                        <span className="tabular-nums-strict text-[0.75rem] font-semibold text-[var(--color-gold)]">
                          {num}
                        </span>
                        <span className="text-[1.0625rem] font-medium leading-snug text-[var(--color-ink)] group-hover:text-[var(--color-teal)]">
                          <IsolateLatin text={item.question} enabled={/[\u0600-\u06FF]/.test(item.question)} />
                        </span>
                      </span>

                      <span
                        aria-hidden="true"
                        className="relative mt-1.5 flex h-5 w-5 shrink-0 items-center justify-center text-[var(--color-teal)]"
                      >
                        <span className="block h-[1.5px] w-3.5 bg-current" />
                        <span
                          className={`absolute block h-3.5 w-[1.5px] bg-current transition-transform duration-[var(--duration-fast)] ${
                            isOpen ? "scale-y-0" : "scale-y-100"
                          }`}
                        />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    data-open={isOpen ? "true" : "false"}
                    aria-hidden={isOpen ? undefined : true}
                    className="accordion-grid"
                  >
                    <div>
                      <p className="pb-6 ps-8 pe-4 text-[0.9375rem] leading-[1.75] text-[var(--color-ink-secondary)]">
                        <IsolateLatin text={item.answer} enabled={/[\u0600-\u06FF]/.test(item.answer)} />
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </FolioSection>
  );
}
