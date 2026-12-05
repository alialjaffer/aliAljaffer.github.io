import type React from "react";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import localFont from "next/font/local";
import {
  DM_Serif_Display,
  Atkinson_Hyperlegible,
} from "next/font/google";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
config.autoAddCss = false;
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";
import UmamiEvents from "./components/UmamiEvents";
import { SITE_URL } from "@/lib/site";
import { contactData } from "@/data/profile";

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

const displayFont = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-serif",
  display: "swap",
});

const atkinsonFont = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-atkinson",
  display: "swap",
});

const monoFont = localFont({
  src: [
    {
      path: "../brand/fonts/SplineSansMono.woff2",
      style: "normal",
      weight: "400",
    },
  ],
  variable: "--font-mono",
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${textFont.variable} ${displayFont.variable} ${atkinsonFont.variable} ${monoFont.variable}`}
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
        {children}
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
