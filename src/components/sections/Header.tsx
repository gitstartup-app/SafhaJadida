"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/context/LocaleContext";
import { BrandMark } from "@/components/ui/BrandMark";
import { Button } from "@/components/ui/Button";
import { CloseCross, MenuLines } from "@/components/ui/Icons";

interface HeaderProps {
  onFocusAudit: () => void;
}

export function Header({ onFocusAudit }: HeaderProps) {
  const { locale, setLocale, dict } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleAuditClick = () => {
    setMobileOpen(false);
    onFocusAudit();
  };

  return (
    <header
      className={`sticky top-0 z-30 h-[64px] lg:h-[var(--header-height)] transition-colors duration-[var(--duration-fast)] border-b ${
        scrolled
          ? "bg-[rgba(248,243,230,0.94)] backdrop-blur-md border-[var(--color-rule-strong)]"
          : "bg-[var(--color-paper)] border-[var(--color-rule-light)]"
      }`}
    >
      <div className="folio-container flex h-full items-center justify-between gap-4">
        <a
          href="#top"
          className="inline-flex items-center focus-visible:outline-offset-4"
          aria-label={`${dict.brand.nameEn} — ${dict.brand.nameAr}`}
        >
          <BrandMark variant="light" compact />
        </a>

        {/* Desktop Editorial Navigation */}
        <nav
          aria-label={dict.nav.primaryNavLabel}
          className="hidden items-center gap-3.5 xl:gap-7 lg:flex"
        >
          {dict.nav.items.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="editorial-link text-[0.8125rem] xl:text-[0.875rem] font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors"
            >
              <span className="tabular-nums-strict hidden xl:inline text-[0.6875rem] text-[var(--color-gold)] font-semibold">
                {item.folio}
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        {/* Language Toggle & Primary CTA */}
        <div className="flex items-center gap-3">
          <div
            dir="ltr"
            role="group"
            aria-label={dict.nav.languageSwitchLabel}
            className="inline-flex h-9 items-center rounded-[var(--radius-arch)] border border-[var(--color-rule-strong)] bg-[var(--color-paper-elevated)] p-0.5"
          >
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={`h-full px-2.5 text-[0.78rem] font-semibold tracking-[0.04em] transition-colors cursor-pointer rounded-[1px] ${
                locale === "en"
                  ? "bg-[var(--color-teal)] text-[var(--color-paper)]"
                  : "text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]"
              }`}
              style={{ fontFamily: "var(--font-en-sans)" }}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale("ar")}
              aria-pressed={locale === "ar"}
              lang="ar"
              className={`h-full px-2.5 text-[0.84rem] font-semibold transition-colors cursor-pointer rounded-[1px] ${
                locale === "ar"
                  ? "bg-[var(--color-teal)] text-[var(--color-paper)]"
                  : "text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]"
              }`}
              style={{ fontFamily: "var(--font-ar-sans)" }}
            >
              عربي
            </button>
          </div>

          <div className="hidden sm:block">
            <Button
              variant="primary"
              size="sm"
              withArrow
              onClick={handleAuditClick}
            >
              {dict.nav.cta}
            </Button>
          </div>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-folio-nav"
            aria-label={
              mobileOpen ? dict.nav.menuCloseLabel : dict.nav.menuOpenLabel
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-arch)] border border-[var(--color-rule-strong)] text-[var(--color-ink)] hover:bg-[var(--color-teal-tint)] lg:hidden cursor-pointer"
          >
            {mobileOpen ? <CloseCross /> : <MenuLines />}
          </button>
        </div>
      </div>

      {/* Mobile Architectural Drawer */}
      {mobileOpen ? (
        <div
          id="mobile-folio-nav"
          className="border-b border-[var(--color-rule-strong)] bg-[var(--color-paper-elevated)] lg:hidden shadow-[var(--shadow-sheet)]"
        >
          <nav
            aria-label={dict.nav.mobileNavLabel}
            className="folio-container flex flex-col py-4"
          >
            {dict.nav.items.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between border-b border-[var(--color-rule-light)] py-3.5 text-[1rem] font-medium text-[var(--color-ink)]"
              >
                <span>{item.label}</span>
                <span className="tabular-nums-strict text-[0.75rem] font-semibold text-[var(--color-gold)]">
                  {item.folio}
                </span>
              </a>
            ))}
            <div className="pt-4">
              <Button
                variant="primary"
                size="md"
                withArrow
                onClick={handleAuditClick}
                className="w-full"
              >
                {dict.nav.cta}
              </Button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
