"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/context/LocaleContext";

/**
 * The Architectural Folio Spine
 * Persistent 56px vertical structural margin anchored to the reading-start edge
 * (left in English LTR, right in Arabic RTL — native manuscript binding).
 */
export function FolioSpine() {
  const { dict } = useLocale();
  const [activeFolio, setActiveFolio] = useState<string>("01");
  const [onDarkSurface, setOnDarkSurface] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const updateScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const progress =
        scrollable > 0
          ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100))
          : 0;
      setScrollProgress(progress);

      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("[data-folio]")
      );
      const viewportAnchor = window.innerHeight * 0.38;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = sections[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportAnchor) {
          const folio = el.getAttribute("data-folio") ?? "01";
          const surface = el.getAttribute("data-surface") === "dark";
          setActiveFolio(folio.slice(0, 2));
          setOnDarkSurface(surface);
          break;
        }
      }
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  return (
    <aside
      aria-hidden="true"
      className={`fixed top-0 bottom-0 start-0 z-40 hidden w-[var(--folio-spine-width)] flex-col items-center justify-between py-6 transition-colors duration-[var(--duration-base)] lg:flex ${
        onDarkSurface
          ? "bg-[var(--color-teal-dark)] text-[var(--color-paper)] border-e border-[var(--color-rule-dark)]"
          : "bg-[var(--color-paper)] text-[var(--color-ink)] border-e border-[var(--color-rule-light)]"
      }`}
    >
      {/* Top registration coordinate */}
      <div className="flex flex-col items-center gap-2 pt-1">
        <span className="block h-2 w-2 border border-[var(--color-gold)] rotate-45" />
        <span
          className={`tabular-nums-strict text-[11px] font-semibold tracking-[0.08em] ${
            onDarkSurface ? "text-[var(--color-mint)]" : "text-[var(--color-teal)]"
          }`}
        >
          {activeFolio}
        </span>
      </div>

      {/* Vertical Edition Mark & Gold Scroll Filament */}
      <div className="flex flex-col items-center gap-5">
        <div
          className={`relative h-28 w-[2px] overflow-hidden ${
            onDarkSurface
              ? "bg-[rgba(248,243,230,0.16)]"
              : "bg-[rgba(20,32,43,0.12)]"
          }`}
        >
          <div
            className="w-full bg-[var(--color-gold)] transition-[height] duration-150"
            style={{ height: `${Math.max(8, scrollProgress)}%` }}
          />
        </div>

        <span
          className={`text-[10px] rtl:text-[11px] font-medium ltr:tracking-[0.18em] rtl:tracking-normal whitespace-nowrap [writing-mode:vertical-rl] ltr:rotate-180 ${
            onDarkSurface
              ? "text-[var(--color-paper-on-dark-subtle)]"
              : "text-[var(--color-ink-muted)]"
          }`}
        >
          {dict.spine.edition}
        </span>
      </div>

      {/* Bottom folio denominator */}
      <div className="flex flex-col items-center gap-1.5">
        <span className="h-4 w-[1px] bg-[var(--color-gold)] opacity-70" />
        <span
          className={`tabular-nums-strict text-[10px] ${
            onDarkSurface
              ? "text-[var(--color-paper-on-dark-subtle)]"
              : "text-[var(--color-ink-muted)]"
          }`}
        >
          {dict.spine.totalChapters}
        </span>
      </div>
    </aside>
  );
}
