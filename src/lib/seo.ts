export const SITE_URL = "https://phdautomations.com";
export const SITE_NAME = "PHD Automations";
export const SITE_TITLE = "PHD Automations | CNC, VMC & HMC Repair Across India";
export const WEBSITE_CREATOR = "Saffyre Intelligence Labs";
export const SITE_DESCRIPTION =
  "CNC, VMC & HMC repair, maintenance and spare parts across India and Delhi NCR. PHD Automations website powered by Saffyre Intelligence Labs.";
export const BUSINESS_DESCRIPTION =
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
      "@type": "Organization",
      "@id": `${SITE_URL}/#website-creator`,
      name: WEBSITE_CREATOR,
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#business`,
      name: SITE_NAME,
      alternateName: "PHD",
      description: BUSINESS_DESCRIPTION,
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/phd-automations-gear.png`,
        width: 2172,
        height: 724,
      },
      image: `${SITE_URL}/phd-automations-gear.png`,
      telephone: "+91-9999502399",
      email: "contact@phdautomations.com",
      areaServed: SERVICE_AREAS,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Plot No. 129, Nahar Singh Calony, Sector 3",

        addressRegion: "Haryana",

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
      creator: { "@id": `${SITE_URL}/#website-creator` },
      inLanguage: "en-IN",
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: SITE_TITLE,
      description: SITE_DESCRIPTION,
      creator: { "@id": `${SITE_URL}/#website-creator` },
      creditText: `Website powered by ${WEBSITE_CREATOR}.`,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#business` },
      inLanguage: "en-IN",
    },
  ],
};
