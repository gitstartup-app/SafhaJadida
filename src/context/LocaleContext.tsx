"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getDictionary, type Dictionary, type Locale } from "@/i18n";

export const LOCALE_STORAGE_KEY = "safha-jadida-locale";

interface LocaleContextValue {
  locale: Locale;
  dir: "ltr" | "rtl";
  dict: Dictionary;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

function readStoredLocale(): Locale {
  if (typeof window === "undefined") return "en";
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === "ar" || saved === "en") return saved;
  } catch {
    // Ignore storage access errors in restricted browsing contexts
  }
  const docLang = document.documentElement.lang;
  return docLang === "ar" ? "ar" : "en";
}

function captureAnchorSection(): { id: string; topOffset: number } | null {
  if (typeof window === "undefined" || window.scrollY < 48) return null;
  const sections = Array.from(
    document.querySelectorAll<HTMLElement>("section[id], footer[data-folio]")
  );
  const anchorLine = 100;
  let current: HTMLElement | null = null;
  for (const el of sections) {
    const rect = el.getBoundingClientRect();
    if (rect.top <= anchorLine) {
      current = el;
    } else {
      break;
    }
  }
  if (!current || !current.id) return null;
  return {
    id: current.id,
    topOffset: current.getBoundingClientRect().top,
  };
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  // Sync with pre-paint localStorage preference immediately on mount
  useEffect(() => {
    const initial = readStoredLocale();
    setLocaleState(initial);
  }, []);

  const applyDocumentLocale = useCallback((next: Locale) => {
    if (typeof document === "undefined") return;
    const html = document.documentElement;
    html.lang = next;
    html.dir = next === "ar" ? "rtl" : "ltr";

    const nextDict = getDictionary(next);
    document.title = nextDict.meta.title;
    const metaDesc = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]'
    );
    if (metaDesc) {
      metaDesc.content = nextDict.meta.description;
    }

    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors
    }
  }, []);

  useEffect(() => {
    applyDocumentLocale(locale);
  }, [locale, applyDocumentLocale]);

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return;
      const anchor = captureAnchorSection();
      applyDocumentLocale(next);
      setLocaleState(next);

      if (anchor) {
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            const target = document.getElementById(anchor.id);
            if (!target) return;
            const currentTop = target.getBoundingClientRect().top;
            const delta = currentTop - anchor.topOffset;
            if (Math.abs(delta) > 4) {
              window.scrollBy({ top: delta, behavior: "instant" });
            }
          });
        });
      }
    },
    [locale, applyDocumentLocale]
  );

  const toggleLocale = useCallback(() => {
    setLocale(locale === "en" ? "ar" : "en");
  }, [locale, setLocale]);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      dir: locale === "ar" ? "rtl" : "ltr",
      dict: getDictionary(locale),
      setLocale,
      toggleLocale,
    }),
    [locale, setLocale, toggleLocale]
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used inside LocaleProvider");
  }
  return ctx;
}
