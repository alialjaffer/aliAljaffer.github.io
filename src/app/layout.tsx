import type React from "react";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import Script from "next/script";
import GoogleAnalytics from "./components/GoogleAnalytics";
import UmamiEvents from "./components/UmamiEvents";
import { CLEAN_ADDRESS } from "@/lib/address";
import { SITE_URL } from "@/lib/site";
import { HOME_DESCRIPTION, HOME_TITLE, KEYWORDS, NAME, pageMetadata } from "@/lib/seo";
import { Literata } from "next/font/google";
import { BEFORE_PAINT } from "./lamp/beforePaint";
import Shell from "./lamp/Shell";

const literata = Literata({
  subsets: ["latin"],
  variable: "--font-literata",
});

// Only a few words are slanted, so it does not hold up the page.
const literataItalic = Literata({
  subsets: ["latin"],
  style: "italic",
  variable: "--font-literata-italic",
  preload: false,
});

export const metadata: Metadata = {
  ...pageMetadata({
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    path: "/",
    keywords: KEYWORDS,
  }),
  metadataBase: new URL(SITE_URL),
  title: { default: HOME_TITLE, template: `%s - ${NAME}` },
  applicationName: NAME,
  authors: [{ name: NAME, url: SITE_URL }],
  creator: NAME,
  publisher: NAME,
  manifest: "/site.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  icons: {
    apple: "/icons/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${literata.variable} ${literataItalic.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://umami.alialjaffer.com" />
        <link rel="preconnect" href="https://assets.alialjaffer.com" />
        <link rel="dns-prefetch" href="https://giscus.app" />
        <script dangerouslySetInnerHTML={{ __html: CLEAN_ADDRESS + BEFORE_PAINT }} />
      </head>
      <body>
        <Shell>{children}</Shell>
        <UmamiEvents />
        <Script
          strategy="afterInteractive"
          src="https://umami.alialjaffer.com/assets/web.js"
          data-host-url="https://umami.alialjaffer.com"
          data-website-id="ea36b581-4b7d-4c81-9691-3182bfd8dfc8"
          data-performance="true"
          data-tag="portfolio"
          data-domains="alialjaffer.com"
          data-exclude-hash="true"
        />
        <GoogleAnalytics id="G-CWKB4GRTEB" />
      </body>
    </html>
  );
}
