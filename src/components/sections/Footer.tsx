"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "@/context/LocaleContext";
import { BrandMark } from "@/components/ui/BrandMark";
import {
  ArrowUp,
  InstagramMark,
  LinkedInMark,
  TikTokMark,
} from "@/components/ui/Icons";
import { IsolateLatin } from "@/components/blog/IsolateLatin";
import { goToHomeSection, homeSectionHref } from "@/components/sections/homeSection";

const socialIcons = {
  instagram: InstagramMark,
  linkedin: LinkedInMark,
  tiktok: TikTokMark,
} as const;

export function Footer() {
  const { locale, setLocale, dict } = useLocale();
  const pathname = usePathname();
  const onHome = pathname === "/";

  return (
    <footer
      data-folio={dict.footer.folio}
      data-surface="dark"
      className="border-t border-[var(--color-rule-dark)] bg-[var(--color-teal-dark)] text-[var(--color-paper)]"
    >
      <div className="folio-container py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Colophon & Bilingual Mark (5 Cols) */}
          <div className="md:col-span-5">
            <BrandMark variant="dark" />
            <p className="mt-5 max-w-[44ch] text-[0.9rem] leading-relaxed text-[var(--color-paper-on-dark-muted)]">
              <IsolateLatin text={dict.footer.colophon} enabled={locale === "ar"} />
            </p>
            <div className="mt-6">
              <p className="type-micro text-[var(--color-mint)]">
                {dict.footer.contactHeading}
              </p>
              <a
                href={`mailto:${dict.footer.email}`}
                aria-label={`${dict.footer.emailLabel}: ${dict.footer.email}`}
                className="mt-2.5 inline-flex text-[0.9375rem] text-[var(--color-paper)] hover:text-[var(--color-mint)]"
              >
                <bdi dir="ltr">{dict.footer.email}</bdi>
              </a>
            </div>

            <div className="mt-6">
              <p className="type-micro text-[var(--color-mint)]">
                {dict.footer.socialHeading}
              </p>
              <ul className="mt-2.5 flex flex-col gap-2">
                {dict.footer.social.map((item) => {
                  const Icon = socialIcons[item.id];
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.label}
                        className="inline-flex items-center gap-2 text-[0.9rem] text-[var(--color-paper-on-dark-muted)] hover:text-[var(--color-paper)]"
                      >
                        <Icon size={14} />
                        <span>{item.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <div
                dir="ltr"
                role="group"
                aria-label={dict.nav.languageSwitchLabel}
                className="inline-flex min-h-11 items-stretch rounded-[var(--radius-arch)] border border-[var(--color-rule-dark-strong)] p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setLocale("en")}
                  aria-pressed={locale === "en"}
                  className={`min-h-11 min-w-11 px-3 text-[0.78rem] font-semibold cursor-pointer rounded-[1px] transition-colors ${
                    locale === "en"
                      ? "bg-[var(--color-paper)] text-[var(--color-ink)]"
                      : "text-[var(--color-paper-on-dark-muted)] hover:text-[var(--color-paper)]"
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLocale("ar")}
                  aria-pressed={locale === "ar"}
                  lang="ar"
                  className={`min-h-11 min-w-11 px-3 text-[0.84rem] font-semibold cursor-pointer rounded-[1px] transition-colors ${
                    locale === "ar"
                      ? "bg-[var(--color-paper)] text-[var(--color-ink)]"
                      : "text-[var(--color-paper-on-dark-muted)] hover:text-[var(--color-paper)]"
                  }`}
                >
                  عربي
                </button>
              </div>
            </div>
          </div>

          {/* Navigation Anchors (3 Cols) */}
          <div className="md:col-span-3">
            <p className="type-micro text-[var(--color-mint)]">
              {dict.footer.navigationHeading}
            </p>
            <ul className="mt-4 flex flex-col gap-2.5 text-[0.9rem]">
              <li>
                <Link
                  href="/fees"
                  className="editorial-link text-[var(--color-paper-on-dark-muted)] hover:text-[var(--color-paper)]"
                  aria-current={pathname.startsWith("/fees") ? "page" : undefined}
                >
                  <span className="tabular-nums-strict text-[0.72rem] text-[var(--color-mint)]">
                    FI
                  </span>
                  <span>{dict.fees.navLabel}</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="editorial-link text-[var(--color-paper-on-dark-muted)] hover:text-[var(--color-paper)]"
                  aria-current={pathname.startsWith("/blog") ? "page" : undefined}
                >
                  <span className="tabular-nums-strict text-[0.72rem] text-[var(--color-mint)]">
                    ED
                  </span>
                  <span>{dict.blog.navLabel}</span>
                </Link>
              </li>
              {dict.nav.items.map((item) => (
                <li key={item.id}>
                  <a
                    href={homeSectionHref(item.id, onHome)}
                    onClick={(event) => goToHomeSection(event, item.id, onHome)}
                    className="editorial-link text-[var(--color-paper-on-dark-muted)] hover:text-[var(--color-paper)]"
                  >
                    <span className="tabular-nums-strict text-[0.72rem] text-[var(--color-mint)]">
                      {item.folio}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Presence & Standards (4 Cols) */}
          <div className="md:col-span-4 flex flex-col gap-6">
            <div>
              <p className="type-micro text-[var(--color-mint)]">
                {dict.footer.presenceHeading}
              </p>
              <p className="mt-2.5 text-[0.9375rem] text-[var(--color-paper)]">
                {dict.footer.cities}
              </p>
            </div>

            <div>
              <p className="type-micro text-[var(--color-mint)]">
                {dict.footer.standardsHeading}
              </p>
              <ul className="mt-2.5 flex flex-col gap-1.5 text-[0.84rem] text-[var(--color-paper-on-dark-muted)]">
                {dict.footer.standards.map((std) => (
                  <li key={std} className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 bg-[var(--color-mint)]"
                    />
                    <span>
                      <IsolateLatin text={std} enabled={locale === "ar"} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Return Rule */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--color-rule-dark)] pt-6 text-[0.8125rem] text-[var(--color-paper-on-dark-subtle)] sm:flex-row sm:items-center">
          <p>
            <IsolateLatin text={dict.footer.copyright} enabled={locale === "ar"} />
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href="/sitemap.xml"
              className="font-medium text-[var(--color-mint)] hover:text-[var(--color-paper)]"
            >
              {dict.footer.sitemapLabel}
            </a>
            <a
              href="#top"
              className="inline-flex items-center gap-2 font-medium text-[var(--color-mint)] hover:text-[var(--color-paper)] transition-colors"
            >
              <span>{dict.footer.backToTop}</span>
              <ArrowUp size={14} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
