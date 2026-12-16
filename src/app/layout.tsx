import type { Metadata, Viewport } from "next";
import {
  Amiri,
  IBM_Plex_Sans_Arabic,
  Newsreader,
  Public_Sans,
} from "next/font/google";
import type { ReactNode } from "react";
import { LocaleProvider } from "@/context/LocaleContext";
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

const SITE_URL = "https://safhajadida.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Safha Jadida (صفحة جديدة) — Website Renewal for Gulf Universities & Schools",
    template: "%s | Safha Jadida",
  },
  description:
    "Safha Jadida renews education websites across the Gulf to be fast, bilingual (Arabic & English), AI-ready, and built for admissions — without disrupting IT operations or losing Google rankings.",
  keywords: [
    "Gulf university website redesign",
    "UAE higher education web transformation",
    "Saudi Arabia university admissions UX",
    "bilingual Arabic English university website",
    "AI-search readiness higher education",
    "Safha Jadida",
    "صفحة جديدة",
    "تجديد مواقع الجامعات في الخليج",
  ],
  authors: [{ name: "Safha Jadida" }],
  creator: "Safha Jadida",
  publisher: "Safha Jadida",
  alternates: {
    canonical: "/",
    languages: {
      "en-AE": "/",
      "ar-AE": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_AE",
    alternateLocale: ["ar_AE", "ar_SA"],
    url: SITE_URL,
    siteName: "Safha Jadida (صفحة جديدة)",
    title: "Safha Jadida — Turn Your Website Visitors Into Enrolled Students",
    description:
      "Fast, bilingual, AI-ready website renewal for universities, colleges, and schools across the Gulf — zero downtime and full Google SEO preservation.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Safha Jadida (صفحة جديدة) — A New Page for Gulf Education Websites",
    description:
      "We renew education websites across the Gulf to be fast, bilingual, AI-ready, and built for admissions — without disrupting operations.",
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

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Safha Jadida",
      alternateName: "صفحة جديدة",
      url: SITE_URL,
      description:
        "Digital transformation and website renewal practice helping universities, colleges, and schools across the Gulf build fast, bilingual (Arabic & English), AI-ready admissions experiences without disrupting operations.",
      areaServed: [
        { "@type": "Country", name: "United Arab Emirates" },
        { "@type": "Country", name: "Saudi Arabia" },
        { "@type": "Country", name: "Qatar" },
        { "@type": "Country", name: "Kuwait" },
        { "@type": "Country", name: "Bahrain" },
        { "@type": "Country", name: "Oman" },
      ],
      knowsLanguage: ["en", "ar"],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: "Safha Jadida — Education Website Renewal",
      provider: { "@id": `${SITE_URL}/#organization` },
      serviceType: "Higher Education & School Website Digital Transformation",
      areaServed: "GCC / Gulf Region",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Safha Jadida Engagement Plans",
        itemListElement: [
          {
            "@type": "Offer",
            name: "Free Instant Audit",
            price: "0",
            priceCurrency: "AED",
          },
          {
            "@type": "Offer",
            name: "Homepage Transformation Preview",
            price: "499",
            priceCurrency: "AED",
          },
          {
            "@type": "Offer",
            name: "Website Renewal Sprint",
            price: "15000",
            priceCurrency: "AED",
          },
          {
            "@type": "Offer",
            name: "Care Plan",
            price: "999",
            priceCurrency: "AED",
          },
        ],
      },
    },
  ],
};

const localeInitScript = `
(function(){
  try {
    var saved = window.localStorage.getItem("safha-jadida-locale");
    var titles = {
      en: "Safha Jadida (صفحة جديدة) — Website Renewal for Gulf Universities & Schools",
      ar: "صفحة جديدة | تجديد مواقع الجامعات والمدارس في الخليج"
    };
    if (saved === "ar") {
      document.documentElement.lang = "ar";
      document.documentElement.dir = "rtl";
      document.title = titles.ar;
    } else if (saved === "en") {
      document.documentElement.lang = "en";
      document.documentElement.dir = "ltr";
      document.title = titles.en;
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
      </head>
      <body>
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
