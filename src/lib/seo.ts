export const SITE_URL = "https://phdautomations.com";
export const SITE_NAME = "PHD Automations";
export const SITE_TITLE = "PHD Automations | CNC, VMC & HMC Repair Across India";
export const SITE_DESCRIPTION =
  "CNC, VMC and HMC repair, maintenance, AMC, installation and spare parts across India, including Delhi NCR. Contact PHD Automations for service and parts.";

export const SERVICE_AREAS = [
  { "@type": "Country", name: "India" },
  { "@type": "Place", name: "Delhi NCR" },
  ...["Delhi", "Noida", "Faridabad", "Palwal", "Gurugram", "Manesar"].map(name => ({ "@type": "City", name })),
];

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#business`,
      name: SITE_NAME,
      alternateName: "PHD",
      description: SITE_DESCRIPTION,
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/phd-automations-gear.png`,
        width: 2172,
        height: 724,
      },
      image: `${SITE_URL}/phd-automations-gear.png`,
      telephone: "+91-9999502399",
      email: "contact@phdautomations.in",
      areaServed: SERVICE_AREAS,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Sector 121",
        addressLocality: "Greater Faridabad",
        addressRegion: "Haryana",
        postalCode: "121001",
        addressCountry: "IN",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Machine repair, maintenance and spare parts",
        itemListElement: [
          ["CNC, VMC and HMC machine repair", "services"],
          ["Preventive maintenance and AMC", "services"],
          ["Machine installation and commissioning", "services"],
          ["Machine tool spare parts", "parts"],
        ].map(([name, section]) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name,
            areaServed: SERVICE_AREAS,
            url: `${SITE_URL}/#${section}`,
            provider: { "@id": `${SITE_URL}/#business` },
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      alternateName: "PHD",
      publisher: { "@id": `${SITE_URL}/#business` },
      inLanguage: "en-IN",
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: SITE_TITLE,
      description: SITE_DESCRIPTION,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#business` },
      inLanguage: "en-IN",
    },
  ],
};
