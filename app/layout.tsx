import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Geist } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "./i18n/LanguageProvider";
import { SiteHeader } from "./components/SiteHeader";
import { SiteFooter } from "./components/SiteFooter";
import { MobileActionBar } from "./components/MobileActionBar";
import { StructuredData } from "./components/StructuredData";
import { SkipLink } from "./components/SkipLink";
import { BUSINESS } from "./lib/business";
import { en } from "./i18n/en";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.siteUrl),
  title: {
    default: en.meta.title,
    template: `%s — ${BUSINESS.name}`,
  },
  description: en.meta.description,
  applicationName: BUSINESS.name,
  keywords: [
    "Ukrainian grocery Cleveland",
    "international food store State Rd",
    "Eastern European deli Cleveland",
    "український магазин Клівленд",
    "украинский магазин Кливленд",
    "European deli Cleveland OH",
  ],
  alternates: { canonical: BUSINESS.siteUrl },
  openGraph: {
    type: "website",
    siteName: BUSINESS.name,
    title: en.meta.title,
    description: en.meta.description,
    url: BUSINESS.siteUrl,
    locale: "en_US",
    alternateLocale: ["uk_UA", "ru_RU"],
    images: [
      {
        url: `${BUSINESS.siteUrl}/images/store.jpg`,
        width: 1000,
        height: 750,
        alt: `Inside ${BUSINESS.name} on ${BUSINESS.street}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: en.meta.title,
    description: en.meta.description,
    images: [`${BUSINESS.siteUrl}/images/store.jpg`],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0d2f5e" },
    { media: "(prefers-color-scheme: dark)", color: "#0d2f5e" },
  ],
};

const RootLayout = ({ children }: Readonly<{ children: ReactNode }>) => (
  // Font variable lives on <html> so it is in scope for every element.
  <html lang="en" className={geistSans.variable}>
    <body suppressHydrationWarning className="bg-bg font-sans text-ink antialiased">
      <LanguageProvider>
        <SkipLink />
        <SiteHeader />
        {children}
        <SiteFooter />
        <MobileActionBar />
      </LanguageProvider>
      <StructuredData />
    </body>
  </html>
);

export default RootLayout;
