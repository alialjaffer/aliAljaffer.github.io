import "server-only";
import { getAllCaseStudies } from "@/lib/case-studies";

export type PostLink = {
  id: string;
  title: string;
  /** A few words, for tight places. */
  short: string;
  /** As written in the post, year first. */
  date: string;
  year: number;
  tags: string[];
};

/** Newest first. */
export function getPostLinks(): PostLink[] {
  return (getAllCaseStudies() ?? [])
    .filter((post) => post.show)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .map((post) => ({
      id: post.caseStudyId,
      title: post.name,
      short: post["short-title"] ?? post.name.split(":")[0],
      date: post.date,
      year: new Date(post.date).getUTCFullYear(),
      tags: post.tags,
    }));
}
