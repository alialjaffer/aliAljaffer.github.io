import type { Metadata } from "next";
import JsonLd from "@/app/components/JsonLd";
import PostList from "@/app/components/PostList";
import { getPostLinks } from "@/lib/posts";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata: Metadata = pageMetadata({
  title: "Articles",
  description:
    "Every article by Ali Aljaffer: Kubernetes, Terraform, CI/CD, cloud security, homelab and side projects, by year.",
  path: "/archive/",
});

export default function ArchivePage() {
  return (
    <>
      <JsonLd data={breadcrumbs({ name: "Articles", path: "/archive/" })} />
      <PostList posts={getPostLinks()} title="Articles" more={{ href: "/tags/", label: "All tags" }} />
    </>
  );
}
