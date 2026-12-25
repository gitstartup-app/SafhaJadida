"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/blog/headings";
import { IsolateLatin } from "@/components/blog/IsolateLatin";

export function TableOfContents({
  items,
  label,
  lang,
}: {
  items: TocItem[];
  label: string;
  lang: "en" | "ar";
}) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => node !== null);
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const id = visible[0]?.target.id;
        if (id) setActive(id);
      },
      { rootMargin: "-80px 0px -55% 0px", threshold: [0, 1] },
    );

    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, [items]);

  const list = (
    <ol className="mt-3 flex flex-col gap-2.5">
      {items.map((item) => {
        const current = item.id === active;
        return (
          <li key={item.id} className={item.depth === 3 ? "ps-3" : undefined}>
            <a
              href={`#${item.id}`}
              aria-current={current ? "location" : undefined}
              className={`block text-[0.9rem] leading-snug underline-offset-4 hover:underline ${
                current ? "font-semibold text-[var(--color-teal)]" : "text-[var(--color-ink-secondary)]"
              }`}
            >
              <IsolateLatin text={item.text} enabled={lang === "ar"} />
            </a>
          </li>
        );
      })}
    </ol>
  );

  return (
    <div lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
      <details className="border border-[var(--color-rule-light)] bg-[var(--color-paper-elevated)] px-4 py-3 lg:hidden">
        <summary className="cursor-pointer text-[0.8125rem] font-semibold text-[var(--color-teal)]">{label}</summary>
        {list}
      </details>
      <nav aria-label={label} className="sticky top-24 hidden lg:block">
        <p className="type-micro text-[var(--color-gold)]">{label}</p>
        <ol className="mt-3 flex flex-col gap-2.5">
          {items.map((item) => {
            const current = item.id === active;
            return (
              <li key={item.id} className={item.depth === 3 ? "ps-3" : undefined}>
                <a
                  href={`#${item.id}`}
                  aria-current={current ? "location" : undefined}
                  className={`block text-[0.9rem] leading-snug underline-offset-4 hover:underline ${
                    current ? "font-semibold text-[var(--color-teal)]" : "text-[var(--color-ink-secondary)]"
                  }`}
                >
                  <IsolateLatin text={item.text} enabled={lang === "ar"} />
                </a>
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}
