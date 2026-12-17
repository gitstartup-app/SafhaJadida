"use client";

import { useEffect, type ReactNode } from "react";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { FolioSpine } from "@/components/ui/FolioSpine";
import { useLocale } from "@/context/LocaleContext";

export function FeesShell({ children }: { children: ReactNode }) {
  const { dict } = useLocale();

  useEffect(() => {
    const root = document.documentElement;
    const previous = root.style.overflowX;
    // A wide RTL table is scrollable inside its own region, but WebKit still
    // stretches the page. Keep that scroll on the table, not the document.
    root.style.overflowX = "hidden";
    return () => {
      root.style.overflowX = previous;
    };
  }, []);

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
        <Header onFocusAudit={() => undefined} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </div>
    </>
  );
}
