import { company } from "@/lib/company";
import type { Metadata } from "next";
import { Source_Serif_4, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { headers } from "next/headers";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import LocaleHtmlSync from "@/components/LocaleHtmlSync";
import { defaultLocale, type Locale } from "@/lib/i18n";

const serif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Millecam: Govern with confidence.",
  description:
    "Onafhankelijke GRC-expertise voor KMO's die compliance niet zelf kunnen opbouwen, maar wel moeten aantonen. NIS2 · ISO 27001 · CyFun · GDPR.",
  metadataBase: new URL(company.website),
};

// Structured data (schema.org). Only confirmed, real values go in here —
// this now includes phone and LinkedIn since those were filled in.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Millecam",
  legalName: company.legalName,
  description:
    "Onafhankelijk GRC-adviesbureau voor KMO's: NIS2, ISO 27001, CyFun en GDPR.",
  url: company.website,
  email: company.contactEmail,
  telephone: company.phone,
  vatID: company.vatId,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.street,
    postalCode: company.postalCode,
    addressLocality: company.city,
    addressCountry: company.countryCode,
  },
  founder: {
    "@type": "Person",
    name: "Robin Millecam",
    jobTitle: "GRC Advisor & Data Protection Officer",
    sameAs: ["https://www.linkedin.com/in/robin-millecam-909156b2/"],
  },
  sameAs: ["https://www.linkedin.com/company/108526083"],
  areaServed: "BE",
  knowsAbout: ["NIS2", "ISO 27001", "CyFun", "GDPR"],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Initial SSR value only (first paint / hard reload). Client-side
  // navigation between locales is kept in sync by LocaleHtmlSync, since
  // this Server Component itself doesn't re-render on every navigation.
  const locale = ((await headers()).get("x-locale") as Locale) || defaultLocale;

  return (
    <html lang={locale} className={`${serif.variable} ${sans.variable}`}>
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LocaleHtmlSync />
        <Nav />
        <main>{children}</main>
        <Footer />
        <CookieBanner />
        <Analytics />
      </body>
    </html>
  );
}
