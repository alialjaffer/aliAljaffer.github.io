// src/app/case-study/[id]/page.tsx

import type { Metadata } from "next";
import {
  getCaseStudy,
  getAllCaseStudyIds,
  getAdjacentCaseStudies,
  getRelatedCaseStudies,
} from "@/lib/case-studies";
import { getMarkdownContent } from "@/lib/markdown-loader";
import { hasMath } from "@/lib/has-math";
import { extractHeadings } from "@/lib/heading";
import { videosIn } from "@/lib/videos";
import { estimateReadingMinutes } from "@/lib/reading-time";
import { SITE_URL } from "@/lib/site";
import { author, breadcrumbs, NAME, pageMetadata } from "@/lib/seo";
import JsonLd from "@/app/components/JsonLd";
import CaseStudyClient from "./CaseStudyClient";
import NotFound from "@/app/not-found";

export async function generateStaticParams() {
  return getAllCaseStudyIds().map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const caseStudy = getCaseStudy(id);
  if (!caseStudy) return {};

  return pageMetadata({
    title: caseStudy.name,
    description: caseStudy.description,
    path: `/case-study/${id}/`,
    keywords: [...caseStudy.tags, NAME],
    article: {
      publishedTime: caseStudy.date,
      modifiedTime: caseStudy.updated ?? caseStudy.date,
      tags: caseStudy.tags,
    },
  });
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!params) {
    return NotFound({ message: `No content found for this case study` });
  }
  const { id } = await params;
  const caseStudy = getCaseStudy(id);
  if (!caseStudy) {
    return NotFound({ message: `No content found for case study: ${id}` });
  }
  const content = await getMarkdownContent(id);
  if (!content) {
    return NotFound({ message: `No content found for case study: ${id}` });
  }
  const adjacent = getAdjacentCaseStudies(caseStudy);
  const headings = extractHeadings(content);
  if (caseStudy.images?.some((image) => image.url.length > 1))
    headings.push({ text: "Screenshots", slug: "screenshots", level: 2 });
  const url = `${SITE_URL}/case-study/${id}/`;
  const videos = videosIn(content, caseStudy.description);
  const jsonLd = {
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": url,
        mainEntityOfPage: url,
        url,
        headline: caseStudy.name,
        description: caseStudy.description,
        datePublished: caseStudy.date,
        dateModified: caseStudy.updated ?? caseStudy.date,
        keywords: caseStudy.tags.join(", "),
        wordCount: content.split(/\s+/).length,
        inLanguage: "en",
        image: `${url}opengraph-image`,
        author,
        publisher: author,
        ...(videos.length > 0 && { video: videos }),
        ...(caseStudy.repo && {
          about: { "@type": "SoftwareSourceCode", codeRepository: caseStudy.repo },
        }),
      },
      breadcrumbs(
        { name: "Articles", path: "/archive/" },
        { name: caseStudy.name, path: `/case-study/${id}/` },
      ),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <CaseStudyClient
        caseStudy={{
          ...caseStudy,
          content: content || "",
        }}
        adjacent={adjacent}
        relatedPosts={getRelatedCaseStudies(caseStudy, [adjacent.prev, adjacent.next])}
        hasMath={hasMath(content)}
        headings={headings}
        readingMinutes={estimateReadingMinutes(content)}
      />
    </>
  );
}
