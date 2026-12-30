import type { CaseStudyTag } from "@/data/case-study-tags";

export interface ProjectImage {
  caption: string;
  "alt-text": string;
  url: string;
}

export interface CaseStudyBanner {
  url: string;
  "alt-text": string;
}

export interface CaseStudy {
  name: string;
  /** Compact title shown on narrow screens so list rows never ellipsize. */
  "short-title"?: string;
  caseStudyId: string;
  repo: string;
  url: string;
  description: string;
  banner?: CaseStudyBanner;
  images: ProjectImage[];
  show: boolean;
  date: string;
  /** When the text last changed in a way that matters to readers. */
  updated?: string;
  type: "blog" | "project";
  tags: CaseStudyTag[];
}
export type CaseStudyImage = ProjectImage;

export interface CaseStudies {
  [key: string]: CaseStudy;
}
