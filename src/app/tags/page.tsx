import type { Metadata } from "next";
import Link from "next/link";
import Layout from "@/app/components/Layout";
import BackLink from "@/app/components/BackLink";
import Footer from "@/app/components/Footer";
import { tagToSlug } from "@/data/case-study-tags";
import { getTagCounts } from "@/lib/case-studies";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Tags - Ali Aljaffer",
  description: "Browse all blog posts and projects by tag.",
  alternates: { canonical: `${SITE_URL}/tags/` },
  openGraph: {
    title: "Tags - Ali Aljaffer",
    description: "Browse all blog posts and projects by tag.",
    url: `${SITE_URL}/tags/`,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Tags - Ali Aljaffer",
    description: "Browse all blog posts and projects by tag.",
  },
};

export default function TagsIndexPage() {
  const tagCounts = getTagCounts();

  return (
    <Layout>
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-[53.75rem] flex-1 px-5 pb-10 pt-6 sm:px-6"
      >
        <BackLink href="/">← Home</BackLink>

        <header className="mt-6 border-b border-[#e5e5e5] pb-4">
          <h1>Tags</h1>
          <p className="mt-2 text-sm text-[#52525b]">
            {tagCounts.length} {tagCounts.length === 1 ? "tag" : "tags"} in use
          </p>
        </header>

        <ul className="mt-4">
          {tagCounts.map(({ tag, count }) => (
            <li key={tag}>
              <Link
                href={`/tags/${tagToSlug(tag)}/`}
                className="group flex min-h-11 items-center gap-2.5 text-base sm:min-h-8"
              >
                <span className="min-w-0 truncate group-hover:underline group-hover:underline-offset-4">
                  #{tagToSlug(tag)}
                </span>
                <span
                  aria-hidden="true"
                  className="min-w-4 flex-1 border-b border-dotted border-[#d4d4d8]"
                />
                <span className="shrink-0 text-sm text-[#52525b]">{count}</span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </Layout>
  );
}
