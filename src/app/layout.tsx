import type { Metadata, Viewport } from "next";
import {
  Amiri,
  IBM_Plex_Sans_Arabic,
  Newsreader,
  Public_Sans,
} from "next/font/google";
import { cookies } from "next/headers";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { JsonLd } from "@/components/seo/JsonLd";
import { LocaleProvider } from "@/context/LocaleContext";
import { siteJsonLd } from "@/lib/seo/site";
import { POSITIONING } from "@/content/platform";
import { SITE_URL } from "@/lib/site";
import {
  LOCALE_STORAGE_KEY,
  localeDir,
  parseLocale,
} from "@/i18n/localePreference";
import "./globals.css";

const publicSans = Public_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-public-sans",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["italic"],
  weight: ["400", "500"],
  variable: "--font-newsreader",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: POSITIONING.en.title,
    template: "%s | Safha Jadida",
  },
  description: POSITIONING.en.description,
  keywords: [
    "AI platform for education in the Gulf",
    "Gulf university college school platform",
    "Arabic English institutional website",
    "verified admissions facts Gulf education",
    "Safha Jadida",
    "صفحة جديدة",
    "منصة تعليمية للجامعات في الخليج",
  ],
  authors: [{ name: "Safha Jadida" }],
  creator: "Safha Jadida",
  publisher: "Safha Jadida",
  alternates: {
    // English and Arabic share this URL and switch in the browser.
    // Do not add hreflang until each language has its own URL.
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: SITE_URL,
    siteName: "Safha Jadida (صفحة جديدة)",
    title: POSITIONING.en.ogTitle,
    description: POSITIONING.en.ogDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: POSITIONING.en.twitterTitle,
    description: POSITIONING.en.twitterDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#084f42",
  width: "device-width",
  initialScale: 1,
};

const localeInitScript = `
(function(){
  try {
    var key = "safha-jadida-locale";
    var stored = null;
    try { stored = window.localStorage.getItem(key); } catch (e) {}
    var cookieMatch = document.cookie.match(/(?:^|; )safha-jadida-locale=([^;]*)/);
    var cookie = cookieMatch ? decodeURIComponent(cookieMatch[1]) : null;
    var saved = (stored === "ar" || stored === "en") ? stored : ((cookie === "ar" || cookie === "en") ? cookie : null);
    var html = document.documentElement;
    var ssr = html.getAttribute("data-ssr-locale") || html.lang || "en";
    var titles = {
      en: "Safha Jadida (صفحة جديدة) — The AI platform for education in the Gulf.",
      ar: "صفحة جديدة | منصة الذكاء الاصطناعي للتعليم في الخليج"
    };
    var path = window.location.pathname;
    if (path.length > 1 && path.charAt(path.length - 1) === "/") path = path.slice(0, -1);
    var isHome = path === "/" || path === "";
    if (saved === "ar" || saved === "en") {
      html.lang = saved;
      html.dir = saved === "ar" ? "rtl" : "ltr";
      try { window.localStorage.setItem(key, saved); } catch (e) {}
      document.cookie = key + "=" + saved + ";path=/;max-age=31536000;samesite=lax";
      if (isHome) document.title = titles[saved];
      if (saved !== ssr) {
        var synced = false;
        try { synced = window.sessionStorage.getItem("safha-jadida-locale-sync") === saved; } catch (e) {}
        if (!synced) {
          try { window.sessionStorage.setItem("safha-jadida-locale-sync", saved); } catch (e) {}
          window.location.reload();
        }
      } else {
        try { window.sessionStorage.removeItem("safha-jadida-locale-sync"); } catch (e) {}
      }
    }
  } catch (e) {}
})();
`;

export default async function RootLayout({ children }: { children: ReactNode }) {
  const fontClasses = `${publicSans.variable} ${newsreader.variable} ${amiri.variable} ${ibmPlexArabic.variable}`;
  const cookieStore = await cookies();
  const locale = parseLocale(cookieStore.get(LOCALE_STORAGE_KEY)?.value) ?? "en";

  return (
    <html
      lang={locale}
      dir={localeDir(locale)}
      data-ssr-locale={locale}
      suppressHydrationWarning
      className={fontClasses}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: localeInitScript,
          }}
        />
        <JsonLd data={siteJsonLd()} />
      </head>
      <body>
        <LocaleProvider initialLocale={locale}>{children}</LocaleProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
