import { OFFER_COPY, OFFER_FACTS, POSITIONING } from "@/content/platform";
import { en } from "@/i18n/en";
import {
  SITE_EMAIL,
  SITE_LOGO_PATH,
  SITE_NAME_FULL,
  SITE_SOCIAL,
  SITE_URL,
  absoluteUrl,
} from "@/lib/site";

function offerNode(id: keyof typeof OFFER_FACTS) {
  const facts = OFFER_FACTS[id];
  const copy = OFFER_COPY.en[id];
  if (facts.quotedByScope || facts.priceAed == null) {
    return {
      "@type": "Offer",
      name: copy.name,
      description: copy.requiredDescription,
    };
  }
  return {
    "@type": "Offer",
    name: copy.name,
    price: String(facts.priceAed),
    priceCurrency: "AED",
    description: copy.requiredDescription,
  };
}

/**
 * Site-wide graph rendered once from the root layout.
 * FAQPage is intentionally absent: those questions are visible only on the homepage.
 * No ratings, reviews, client counts, or testimonials are declared.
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
        description: POSITIONING.en.organizationDescription,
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
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#software`,
        name: POSITIONING.en.softwareName,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        description: POSITIONING.en.softwareDescription,
        url: SITE_URL,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: ["en", "ar"],
        offers: {
          "@type": "OfferCatalog",
          name: "Safha Jadida engagement plans",
          itemListElement: [
            offerNode("free-audit"),
            offerNode("homepage-preview"),
            offerNode("renewal-sprint"),
            offerNode("care-plan"),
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
