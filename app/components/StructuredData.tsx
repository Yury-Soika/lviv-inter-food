import { BUSINESS, SCHEMA_HOURS } from "../lib/business";
import { en } from "../i18n/en";

/**
 * schema.org GroceryStore payload so Google, Apple Maps and AI answer engines
 * can read the hours, address and phone number directly. English is used as
 * the canonical machine-readable copy.
 */
export const StructuredData = () => {
  const graph = {
    "@context": "https://schema.org",
    "@type": "GroceryStore",
    "@id": `${BUSINESS.siteUrl}/#store`,
    name: BUSINESS.name,
    description: en.meta.description,
    url: BUSINESS.siteUrl,
    telephone: BUSINESS.phoneE164,
    image: `${BUSINESS.siteUrl}/images/store.jpg`,
    priceRange: "$$",
    currenciesAccepted: "USD",
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.street,
      addressLocality: BUSINESS.city,
      addressRegion: BUSINESS.region,
      postalCode: BUSINESS.postalCode,
      addressCountry: BUSINESS.country,
    },
    hasMap: BUSINESS.mapsUrl,
    openingHoursSpecification: SCHEMA_HOURS.map((slot) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: slot.days,
      opens: slot.opens,
      closes: slot.closes,
    })),
    knowsLanguage: ["en", "uk", "ru"],
  };

  return (
    <script
      type="application/ld+json"
      // Content is a build-time constant, not user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
};
