"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "@/context/LocaleContext";
import { BrandMark } from "@/components/ui/BrandMark";
import { Button } from "@/components/ui/Button";
import { CloseCross, MenuLines } from "@/components/ui/Icons";
import { goToHomeSection, homeSectionHref } from "@/components/sections/homeSection";

interface HeaderProps {
  onFocusAudit: () => void;
}

export function Header({ onFocusAudit }: HeaderProps) {
  const { locale, setLocale, dict } = useLocale();
  const pathname = usePathname();
  const onHome = pathname === "/";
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
    if (onHome) {
      onFocusAudit();
      return;
    }
    window.location.assign("/#audit");
  };

  return (
    <header
      className={`sticky top-0 z-30 h-[64px] border-b bg-[var(--color-paper)] lg:h-[var(--header-height)] ${
        scrolled
          ? "border-[var(--color-rule-strong)] shadow-[0_1px_0_rgba(20,32,43,0.06),0_12px_28px_-18px_rgba(20,32,43,0.45)]"
          : "border-[var(--color-rule-light)]"
      }`}
    >
      <div className="folio-container flex h-full items-center justify-between gap-2 sm:gap-4">
        <a
          href={onHome ? "#top" : "/"}
          className="inline-flex items-center focus-visible:outline-offset-4"
          aria-label={`${dict.brand.nameEn} — ${dict.brand.nameAr}`}
        >
          <BrandMark variant="light" compact />
        </a>

        {/* Desktop Editorial Navigation */}
        <nav
          aria-label={dict.nav.primaryNavLabel}
          className="hidden shrink-0 items-center gap-4 xl:flex xl:gap-5 2xl:gap-7"
        >
          {dict.nav.items.map((item) => (
            <a
              key={item.id}
              href={homeSectionHref(item.id, onHome)}
              onClick={(event) => goToHomeSection(event, item.id, onHome)}
              className="editorial-link whitespace-nowrap text-[0.8125rem] font-medium text-[var(--color-ink-secondary)] transition-colors hover:text-[var(--color-ink)] xl:text-[0.875rem]"
            >
              <span className="tabular-nums-strict hidden text-[0.6875rem] font-semibold text-[var(--color-gold)] 2xl:inline">
                {item.folio}
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        {/* Language Toggle & Primary CTA */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href="/fees"
            aria-current={pathname.startsWith("/fees") ? "page" : undefined}
            className={`hidden whitespace-nowrap text-[0.8125rem] font-medium underline decoration-[var(--color-rule-strong)] underline-offset-4 md:inline-flex ${
              pathname.startsWith("/fees")
                ? "text-[var(--color-teal)]"
                : "text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]"
            }`}
          >
            {dict.fees.navShort}
          </Link>
          <Link
            href="/blog"
            aria-current={pathname.startsWith("/blog") ? "page" : undefined}
            className={`hidden whitespace-nowrap text-[0.8125rem] font-medium underline decoration-[var(--color-rule-strong)] underline-offset-4 md:inline-flex ${
              pathname.startsWith("/blog")
                ? "text-[var(--color-teal)]"
                : "text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]"
            }`}
          >
            {dict.blog.navShort}
          </Link>
          <div
            dir="ltr"
            role="group"
            aria-label={dict.nav.languageSwitchLabel}
            className="inline-flex min-h-11 items-stretch rounded-[var(--radius-arch)] border border-[var(--color-rule-strong)] bg-[var(--color-paper-elevated)] p-0.5"
          >
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={`min-h-11 min-w-11 px-2.5 text-[0.78rem] font-semibold tracking-[0.04em] transition-colors cursor-pointer rounded-[1px] ${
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
              className={`min-h-11 min-w-11 px-2.5 text-[0.84rem] font-semibold transition-colors cursor-pointer rounded-[1px] ${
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
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-arch)] border border-[var(--color-rule-strong)] text-[var(--color-ink)] hover:bg-[var(--color-teal-tint)] xl:hidden"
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
            <Link
              href="/fees"
              onClick={() => setMobileOpen(false)}
              aria-current={pathname.startsWith("/fees") ? "page" : undefined}
              className="flex items-center justify-between border-b border-[var(--color-rule-light)] py-3.5 text-[1rem] font-medium text-[var(--color-ink)]"
            >
              <span>{dict.fees.navLabel}</span>
            </Link>
            <Link
              href="/blog"
              onClick={() => setMobileOpen(false)}
              aria-current={pathname.startsWith("/blog") ? "page" : undefined}
              className="flex items-center justify-between border-b border-[var(--color-rule-light)] py-3.5 text-[1rem] font-medium text-[var(--color-ink)]"
            >
              <span>{dict.blog.navLabel}</span>
            </Link>
            {dict.nav.items.map((item) => (
              <a
                key={item.id}
                href={homeSectionHref(item.id, onHome)}
                onClick={(event) => {
                  setMobileOpen(false);
                  goToHomeSection(event, item.id, onHome);
                }}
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
