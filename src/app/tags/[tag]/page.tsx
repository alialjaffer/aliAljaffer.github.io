import type { Metadata } from "next";
import Layout from "@/app/components/Layout";
import BackLink from "@/app/components/BackLink";
import PostRow from "@/app/components/PostRow";
import Footer from "@/app/components/Footer";
import NotFound from "@/app/not-found";
import {
  CASE_STUDY_TAGS,
  tagFromSlug,
  tagToSlug,
} from "@/data/case-study-tags";
import { getCaseStudiesByTag } from "@/lib/case-studies";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return CASE_STUDY_TAGS.filter(
    (tag) => getCaseStudiesByTag(tag).length > 0,
  ).map((tag) => ({ tag: tagToSlug(tag) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tag: string }>;
}): Promise<Metadata> {
  const { tag: slug } = await params;
  const tag = tagFromSlug(slug);
  if (!tag) return {};

  const url = `${SITE_URL}/tags/${slug}/`;
  const title = `${tag} - Ali Aljaffer`;
  const description = `Blog posts and projects tagged "${tag}".`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website" },
    twitter: { card: "summary", title, description },
  };
}

export default async function TagPage({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag: slug } = await params;
  const tag = tagFromSlug(slug);
  if (!tag) return NotFound({ message: `Unknown tag: ${slug}` });

  const items = getCaseStudiesByTag(tag);
  if (items.length === 0) {
    return NotFound({ message: `No posts tagged "${tag}" yet` });
  }

  return (
    <Layout>
      <main
        id="main-content"
        className="mx-auto w-full max-w-[760px] flex-1 px-5 pb-12 pt-8 sm:px-6"
      >
        <BackLink href="/">← Home</BackLink>

        <header className="mt-10 border-b border-[#e5e5e5] pb-5">
          <h1 className="text-[2.3rem]">#{tagToSlug(tag)}</h1>
          <p className="mt-2 text-sm text-[#52525b]">
            {items.length} {items.length === 1 ? "post" : "posts"}
          </p>
        </header>

        <ul className="mt-6">
          {items.map((item) => (
            <li key={item.caseStudyId}>
              <PostRow item={item} />
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </Layout>
  );
}
