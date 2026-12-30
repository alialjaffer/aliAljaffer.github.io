import type { Metadata } from "next";
import JsonLd from "@/app/components/JsonLd";
import PostList from "@/app/components/PostList";
import NotFound from "@/app/not-found";
import { CASE_STUDY_TAGS, tagFromSlug, tagToSlug } from "@/data/case-study-tags";
import { getCaseStudiesByTag } from "@/lib/case-studies";
import { getPostLinks } from "@/lib/posts";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return CASE_STUDY_TAGS.filter((tag) => getCaseStudiesByTag(tag).length > 0).map(
    (tag) => ({ tag: tagToSlug(tag) }),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tag: string }>;
}): Promise<Metadata> {
  const { tag: slug } = await params;
  const tag = tagFromSlug(slug);
  if (!tag) return {};

  return {
    ...pageMetadata({
      title: `${tag} articles`,
      description: `Articles and projects about ${tag} by Ali Aljaffer, platform engineer.`,
      path: `/tags/${slug}/`,
      keywords: [tag, "Ali Aljaffer"],
    }),
    // A list of one article says no more than the article.
    ...(getCaseStudiesByTag(tag).length < 2 && {
      robots: { index: false, follow: true },
    }),
  };
}

export default async function TagPage({ params }: { params: Promise<{ tag: string }> }) {
  const { tag: slug } = await params;
  const tag = tagFromSlug(slug);
  if (!tag) return NotFound({ message: `Unknown tag: ${slug}` });

  const posts = getPostLinks().filter((post) => post.tags.includes(tag));
  if (posts.length === 0) {
    return NotFound({ message: `No posts tagged "${tag}" yet` });
  }

  return (
    <>
      <JsonLd
        data={breadcrumbs(
          { name: "Tags", path: "/tags/" },
          { name: tag, path: `/tags/${slug}/` },
        )}
      />
      <PostList
        posts={posts}
        title={`#${tagToSlug(tag)}`}
        more={{ href: "/archive/", label: "All articles" }}
      />
    </>
  );
}
