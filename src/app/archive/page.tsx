import type { Metadata } from "next";
import Layout from "@/app/components/Layout";
import BackLink from "@/app/components/BackLink";
import Footer from "@/app/components/Footer";
import ArchiveFilter from "@/app/components/ArchiveFilter";
import { getVisibleCaseStudies } from "@/lib/case-studies";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const title = "Archive - Ali Aljaffer";
const description = "All blog posts and projects, grouped by year.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/archive/` },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/archive/`,
    type: "website",
  },
  twitter: { card: "summary", title, description },
};

export default function ArchivePage() {
  const items = [
    ...(getVisibleCaseStudies("blog") ?? []),
    ...(getVisibleCaseStudies("project") ?? []),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <Layout>
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-[53.75rem] flex-1 px-5 pb-10 pt-6 sm:px-6"
      >
        <BackLink href="/">← Home</BackLink>

        <header className="mt-6 border-b border-[#e5e5e5] pb-4">
          <h1>Archive</h1>
          <p className="mt-2 text-sm text-[#52525b]">
            {items.length} {items.length === 1 ? "entry" : "entries"} ·
            everything, by year
          </p>
        </header>

        <ArchiveFilter items={items} />
      </main>
      <Footer />
    </Layout>
  );
}
