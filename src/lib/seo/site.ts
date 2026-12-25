import { en } from "@/i18n/en";
import {
  SITE_EMAIL,
  SITE_LOGO_PATH,
  SITE_NAME_FULL,
  SITE_SOCIAL,
  SITE_URL,
  absoluteUrl,
} from "@/lib/site";

/**
 * Site-wide graph rendered once from the root layout.
 * FAQPage is intentionally absent: those questions are visible only on the homepage.
 */
export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME_FULL,
        alternateName: ["Safha Jadida", "صفحة جديدة"],
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl(SITE_LOGO_PATH),
          width: 512,
          height: 512,
        },
        email: SITE_EMAIL,
        sameAs: [...SITE_SOCIAL],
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
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME_FULL,
        url: SITE_URL,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: ["en", "ar"],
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
              description:
                "Quoted by scope. Priced after your free audit — by programme count, languages, and migration scope.",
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
}

/** Matches the English FAQ accordion, which is what the server renders before the locale toggle. */
export function homeFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    url: absoluteUrl("/"),
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntity: en.faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
