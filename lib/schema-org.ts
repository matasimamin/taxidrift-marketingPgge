export const taxidriftSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Taxidrift",
  operatingSystem: "Web, iOS, Android",
  applicationCategory: "BusinessApplication",
  description:
    "Taxidrift är ett svenskt verktyg som digitaliserar taxi- och åkeribolag med tidsrapportering, schemaläggning och fordonshantering.",
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "SEK",
    lowPrice: "0",
    highPrice: "999",
    availability: "https://schema.org/OnlineOnly",
  },
  publisher: {
    "@type": "Organization",
    name: "Taxidrift",
    url: "https://www.taxidrift.se",
  },
  url: "https://www.taxidrift.se",
  sameAs: [
    "https://www.linkedin.com/company/taxidrift",
    "https://www.facebook.com/taxidrift",
  ],
};
