import type React from "react";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import localFont from "next/font/local";
import {
  DM_Sans,
  DM_Serif_Display,
  Geist,
  Inter,
  IBM_Plex_Sans,
  Source_Sans_3,
  Manrope,
  Public_Sans,
  Instrument_Sans,
  Figtree,
  Onest,
  Atkinson_Hyperlegible,
  Lexend,
  Source_Serif_4,
} from "next/font/google";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
config.autoAddCss = false;
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";
import UmamiEvents from "./components/UmamiEvents";
import { SITE_URL } from "@/lib/site";
import { contactData } from "@/data/profile";
import FontSwitcher from "./components/FontSwitcher";

const title = "Ali Aljaffer - Platform Engineer";
const description =
  "Portfolio of Ali Aljaffer, a platform engineer writing about Kubernetes, cloud infrastructure, and self-hosted systems.";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Ali Aljaffer",
      jobTitle: "Platform Engineer",
      url: SITE_URL,
      sameAs: contactData
        .filter((c) => c.label !== "Resume" && c.label !== "Docs")
        .map((c) => c.value),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: title,
      description,
      author: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  manifest: "/site.webmanifest",
  alternates: {
    canonical: SITE_URL,
    types: { "application/rss+xml": `${SITE_URL}/rss.xml` },
  },
  openGraph: {
    title,
    description,
    url: SITE_URL,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  icons: {
    apple: "/icons/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#ffffff",
};

const textFont = localFont({
  src: [
    { path: "../brand/fonts/Karla.woff2", style: "normal", weight: "200 800" },
    { path: "../brand/fonts/Karla-Italic.woff2", style: "italic", weight: "200 800" },
  ],
  variable: "--font-text",
  display: "swap",
});

const bodyFont = DM_Sans({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-dm-sans",
  display: "swap",
});

const displayFont = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-serif",
  display: "swap",
});

const geistFont = Geist({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-geist",
  display: "swap",
  preload: false,
});

const interFont = Inter({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-inter",
  display: "swap",
  preload: false,
});

const ibmPlexFont = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-ibm-plex",
  display: "swap",
  preload: false,
});

const sourceSansFont = Source_Sans_3({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-source-sans",
  display: "swap",
  preload: false,
});

const manropeFont = Manrope({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-manrope",
  display: "swap",
  preload: false,
});

const publicSansFont = Public_Sans({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-public-sans",
  display: "swap",
  preload: false,
});

const instrumentFont = Instrument_Sans({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-instrument",
  display: "swap",
  preload: false,
});

const figtreeFont = Figtree({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-figtree",
  display: "swap",
  preload: false,
});

const onestFont = Onest({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-onest",
  display: "swap",
  preload: false,
});

const atkinsonFont = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-atkinson",
  display: "swap",
  preload: false,
});

const lexendFont = Lexend({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-lexend",
  display: "swap",
  preload: false,
});

const sourceSerifFont = Source_Serif_4({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-source-serif",
  display: "swap",
  preload: false,
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${textFont.variable} ${bodyFont.variable} ${displayFont.variable} ${geistFont.variable} ${interFont.variable} ${ibmPlexFont.variable} ${sourceSansFont.variable} ${manropeFont.variable} ${publicSansFont.variable} ${instrumentFont.variable} ${figtreeFont.variable} ${onestFont.variable} ${atkinsonFont.variable} ${lexendFont.variable} ${sourceSerifFont.variable}`}
      data-scroll-behavior="smooth"
    >
      <head>
        <link rel="preconnect" href="https://umami.alialjaffer.com" />
        <link rel="preconnect" href="https://assets.alialjaffer.com" />
        <link rel="dns-prefetch" href="https://giscus.app" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <div className="relative min-h-dvh">
          <div className="absolute right-4 top-3 z-40">
            <FontSwitcher />
          </div>
          {children}
        </div>
        <UmamiEvents />
        <Script
          strategy="afterInteractive"
          src="https://umami.alialjaffer.com/assets/web.js"
          data-host-url="https://umami.alialjaffer.com"
          data-website-id="ea36b581-4b7d-4c81-9691-3182bfd8dfc8"
          data-performance="true"
          data-tag="portfolio"
        />
      </body>
      <GoogleAnalytics gaId="G-CWKB4GRTEB" />
    </html>
  );
}
