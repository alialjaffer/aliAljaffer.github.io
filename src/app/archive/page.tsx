import type { Metadata } from "next";
import Layout from "@/app/components/Layout";
import BackLink from "@/app/components/BackLink";
import SectionLabel from "@/app/components/SectionLabel";
import PostRow from "@/app/components/PostRow";
import Footer from "@/app/components/Footer";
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

  const byYear = new Map<string, typeof items>();
  for (const item of items) {
    const year = new Date(item.date).getUTCFullYear().toString();
    byYear.set(year, [...(byYear.get(year) ?? []), item]);
  }
  const years = [...byYear.keys()].sort((a, b) => Number(b) - Number(a));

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

        <div className="mt-6 space-y-6">
          {years.map((year) => (
            <section key={year} aria-labelledby={`year-${year}`}>
              <SectionLabel id={`year-${year}`} note={`${byYear.get(year)!.length}`}>
                {year}
              </SectionLabel>
              <ul>
                {byYear.get(year)!.map((item) => (
                  <li key={item.caseStudyId}>
                    <PostRow item={item} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </Layout>
  );
}
