import type { Metadata } from "next";
import { contactData } from "@/data/profile";
import { CERTIFICATIONS, SKILLS, TOPICS } from "@/data/resume";
import { SITE_URL } from "./site";

export const NAME = "Ali Aljaffer";
export const HOME_TITLE = `${NAME} - Platform Engineer, Kubernetes and Cloud`;
export const HOME_DESCRIPTION =
  "Platform engineer at AZM. Articles and videos on Kubernetes, Terraform, GitOps and cloud security across AWS, Google Cloud and Alibaba Cloud.";
export const KEYWORDS = [
  NAME,
  "Platform engineer",
  "DevOps engineer",
  "Cloud engineer",
  "Saudi Arabia",
  "Riyadh",
  ...TOPICS,
  ...SKILLS,
  ...CERTIFICATIONS.map((c) => c.name),
];

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/** Enough about the author for a page to stand on its own. */
export const author = { "@type": "Person", "@id": PERSON_ID, name: NAME, url: SITE_URL };

const person = {
  ...author,
  jobTitle: "Platform Engineer",
  description: HOME_DESCRIPTION,
  image: `${SITE_URL}/opengraph-image`,
  worksFor: { "@type": "Organization", name: "Saudi Azm", alternateName: "AZM", url: "https://azm.com" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Wright State University" },
  address: { "@type": "PostalAddress", addressLocality: "Riyadh", addressCountry: "SA" },
  knowsLanguage: ["en", "ar"],
  knowsAbout: [...TOPICS, ...SKILLS],
  hasCredential: CERTIFICATIONS.map(({ name, by }) => ({
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "certification",
    name,
    recognizedBy: { "@type": "Organization", name: by },
  })),
  sameAs: contactData.filter((c) => !["Resume", "Docs"].includes(c.label)).map((c) => c.value),
};

const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE_URL,
  name: NAME,
  description: HOME_DESCRIPTION,
  inLanguage: "en",
  publisher: { "@id": PERSON_ID },
};

export const profilePage = {
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/`,
      url: `${SITE_URL}/`,
      name: HOME_TITLE,
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: { "@id": PERSON_ID },
    },
    person,
    website,
  ],
};

/** The path from the home page, as search results show it. */
export function breadcrumbs(...steps: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: NAME, path: "/" }, ...steps].map(({ name, path }, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${SITE_URL}${path}`,
    })),
  };
}

/** Title, description and link preview of one page. */
export function pageMetadata({
  title,
  description,
  path,
  keywords,
  article,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  article?: { publishedTime: string; modifiedTime: string; tags: string[] };
}): Metadata {
  const url = `${SITE_URL}${path}`;
  const shared = { title, description };
  return {
    ...shared,
    keywords,
    alternates: {
      canonical: url,
      types: { "application/rss+xml": `${SITE_URL}/rss.xml` },
    },
    openGraph: {
      ...shared,
      url,
      siteName: NAME,
      locale: "en_US",
      ...(article ? { type: "article", authors: [SITE_URL], ...article } : { type: "website" }),
    },
    twitter: { card: "summary_large_image", ...shared },
  };
}
