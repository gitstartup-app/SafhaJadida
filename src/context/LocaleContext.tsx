"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { getDictionary, type Dictionary, type Locale } from "@/i18n";

export const LOCALE_STORAGE_KEY = "safha-jadida-locale";

interface LocaleContextValue {
  locale: Locale;
  dir: "ltr" | "rtl";
  dict: Dictionary;
  setLocale: (next: Locale, options?: { redirect?: boolean }) => void;
  toggleLocale: () => void;
  registerLocaleRedirect: (handler: (next: Locale) => string | null) => () => void;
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

function isHomePath(): boolean {
  if (typeof window === "undefined") return false;
  const path = window.location.pathname.replace(/\/$/, "") || "/";
  return path === "/";
}

function applyDocumentLocale(next: Locale, persist: boolean) {
  if (typeof document === "undefined") return;
  const html = document.documentElement;
  html.lang = next;
  html.dir = next === "ar" ? "rtl" : "ltr";

  if (isHomePath()) {
    const nextDict = getDictionary(next);
    document.title = nextDict.meta.title;
    const metaDesc = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]'
    );
    if (metaDesc) {
      metaDesc.content = nextDict.meta.description;
    }
  }

  if (!persist) return;
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
  } catch {
    // Ignore storage write errors
  }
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
  // Match the server render. Stored Arabic is applied in layout effect, before paint.
  const router = useRouter();
  const [locale, setLocaleState] = useState<Locale>("en");
  const localeRef = useRef<Locale>("en");
  const redirectRef = useRef<((next: Locale) => string | null) | null>(null);

  useLayoutEffect(() => {
    const stored = readStoredLocale();
    localeRef.current = stored;
    applyDocumentLocale(stored, false);
    setLocaleState(stored);
  }, []);

  // Next.js metadata can rewrite document.title after hydration. Re-assert the active locale.
  useEffect(() => {
    const active = localeRef.current;
    const title = getDictionary(active).meta.title;
    const apply = () => {
      document.documentElement.lang = active;
      document.documentElement.dir = active === "ar" ? "rtl" : "ltr";
      if (!isHomePath()) return;
      if (document.title !== title) document.title = title;
    };
    apply();
    let inner = 0;
    const outer = window.requestAnimationFrame(() => {
      apply();
      inner = window.requestAnimationFrame(apply);
    });
    const soon = window.setTimeout(apply, 0);
    const later = window.setTimeout(apply, 120);
    return () => {
      window.cancelAnimationFrame(outer);
      if (inner) window.cancelAnimationFrame(inner);
      window.clearTimeout(soon);
      window.clearTimeout(later);
    };
  }, [locale]);

  const registerLocaleRedirect = useCallback((handler: (next: Locale) => string | null) => {
    redirectRef.current = handler;
    return () => {
      if (redirectRef.current === handler) redirectRef.current = null;
    };
  }, []);

  const setLocale = useCallback((next: Locale, options?: { redirect?: boolean }) => {
    if (next === localeRef.current) return;
    const anchor = captureAnchorSection();
    localeRef.current = next;
    applyDocumentLocale(next, true);
    setLocaleState(next);

    const href = options?.redirect === false ? null : redirectRef.current?.(next) ?? null;
    if (href) {
      const path = window.location.pathname.replace(/\/$/, "") || "/";
      const target = href.replace(/\/$/, "") || "/";
      if (path !== target) router.push(href);
    }

    if (anchor && !href) {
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
  }, [router]);

  const toggleLocale = useCallback(() => {
    setLocale(localeRef.current === "en" ? "ar" : "en");
  }, [setLocale]);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      dir: locale === "ar" ? "rtl" : "ltr",
      dict: getDictionary(locale),
      setLocale,
      toggleLocale,
      registerLocaleRedirect,
    }),
    [locale, setLocale, toggleLocale, registerLocaleRedirect]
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
