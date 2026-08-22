import type { Metadata } from "next";
import { Inter, Rajdhani } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const rajdhani = Rajdhani({ variable: "--font-rajdhani", subsets: ["latin"], weight: ["500", "600", "700"] });

const SITE_URL = "https://phdautomations.com";
const SITE_NAME = "PHD Automations";
const SITE_DESCRIPTION =
  "Repair, maintenance and OEM-grade spare parts for CNC, VMC and HMC machines across India — certified engineers, rapid breakdown response, pan-India service.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — CNC, VMC & HMC Repair Services`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "CNC repair", "VMC repair", "HMC repair", "machine tool spare parts",
    "AMC contract CNC", "spindle repair", "CNC breakdown service India",
  ],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — CNC, VMC & HMC Repair Services`,
    description: SITE_DESCRIPTION,
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: `${SITE_NAME} — CNC, VMC & HMC Repair Services`,
    description: SITE_DESCRIPTION,
  },
  alternates: { canonical: SITE_URL },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  areaServed: "IN",
  telephone: "+91-9999502399",
  email: "contact@phdautomations.in",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Sector 121",
    addressLocality: "Greater Faridabad",
    addressRegion: "Haryana",
    postalCode: "121001",
    addressCountry: "IN",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${rajdhani.variable} scroll-smooth`}>
      <body className="min-h-screen bg-background text-foreground antialiased font-sans">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </body>
    </html>
  );
}
