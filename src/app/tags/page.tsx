import type { Metadata } from "next";
import Link from "next/link";
import { tagToSlug } from "@/data/case-study-tags";
import { getTagCounts } from "@/lib/case-studies";
import JsonLd from "@/app/components/JsonLd";
import styles from "@/app/lamp/lamp.module.css";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata: Metadata = pageMetadata({
  title: "Tags",
  description: "Articles by Ali Aljaffer by topic: Kubernetes, AWS, Azure, Terraform, security and more.",
  path: "/tags/",
});

export default function TagsIndexPage() {
  const tagCounts = getTagCounts();

  return (
    <main id="main-content" className={styles.list}>
      <JsonLd data={breadcrumbs({ name: "Tags", path: "/tags/" })} />
      <h1>Tags</h1>
      <ul className="mt-6">
        {tagCounts.map(({ tag, count }) => (
          <li key={tag}>
            <Link href={`/tags/${tagToSlug(tag)}/`}>
              #{tagToSlug(tag)}
              <span className={styles.count}>{count}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link className={styles.all} href="/archive/">
        All articles
      </Link>
    </main>
  );
}
