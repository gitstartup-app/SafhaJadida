import type { Metadata, Viewport } from "next";
import {
  Amiri,
  IBM_Plex_Sans_Arabic,
  Newsreader,
  Public_Sans,
} from "next/font/google";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { JsonLd } from "@/components/seo/JsonLd";
import { LocaleProvider } from "@/context/LocaleContext";
import { siteJsonLd } from "@/lib/seo/site";
import { POSITIONING } from "@/content/platform";
import { SITE_URL } from "@/lib/site";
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
    "AI-native education platform Gulf",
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
    var saved = window.localStorage.getItem("safha-jadida-locale");
    var titles = {
      en: "Safha Jadida (صفحة جديدة) — The AI-native education platform for Gulf universities, colleges and schools",
      ar: "صفحة جديدة | منصة تعليمية وُلدت في عصر الذكاء الاصطناعي للجامعات والكليات والمدارس في الخليج"
    };
    var path = window.location.pathname;
    if (path.length > 1 && path.charAt(path.length - 1) === "/") path = path.slice(0, -1);
    var isHome = path === "/" || path === "";
    if (saved === "ar") {
      document.documentElement.lang = "ar";
      document.documentElement.dir = "rtl";
      if (isHome) document.title = titles.ar;
    } else if (saved === "en") {
      document.documentElement.lang = "en";
      document.documentElement.dir = "ltr";
      if (isHome) document.title = titles.en;
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  const fontClasses = `${publicSans.variable} ${newsreader.variable} ${amiri.variable} ${ibmPlexArabic.variable}`;

  return (
    <html
      lang="en"
      dir="ltr"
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
        <LocaleProvider>{children}</LocaleProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
