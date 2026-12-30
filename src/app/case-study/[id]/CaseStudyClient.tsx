import ScreenshotGallery from "@/app/components/ScreenshotGallery";
import CaseStudyToc from "@/app/components/CaseStudyToc";
import CaseStudyHeader from "@/app/components/CaseStudyHeader";
import RelatedPosts from "@/app/components/RelatedPosts";
import GiscusComments from "@/app/components/GiscusComments";
import Banner from "@/app/components/Banner";
import Link from "next/link";
import dynamic from "next/dynamic";
import NotFound from "@/app/not-found";
import { CaseStudy } from "@/app/types";
import ArticleBody from "./ArticleBody";
import styles from "@/app/lamp/lamp.module.css";

const ArticleBodyMath = dynamic(() => import("./ArticleBodyMath"));

interface AdjacentPosts {
  prev: CaseStudy | null;
  next: CaseStudy | null;
}

interface CaseStudyProps {
  caseStudy: CaseStudy & { content: string };
  adjacent?: AdjacentPosts;
  relatedPosts?: CaseStudy[];
  hasMath?: boolean;
  headings: { text: string; slug: string; level: number }[];
  readingMinutes: number;
}

export default function CaseStudyClient({
  caseStudy,
  adjacent = { prev: null, next: null },
  relatedPosts = [],
  hasMath = false,
  headings,
  readingMinutes,
}: CaseStudyProps) {
  if (!caseStudy) return NotFound({ message: "Case Study not found" });

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto w-full max-w-[53.75rem] flex-1 px-5 pb-10 pt-6 sm:px-6"
    >
      <div className="mt-6">
        <CaseStudyHeader
          caseStudy={caseStudy}
          readingMinutes={readingMinutes}
        />
        {caseStudy.banner?.url && (
          <Banner src={caseStudy.banner.url} alt={caseStudy.banner["alt-text"]} />
        )}
        <CaseStudyToc headings={headings} />

        <div className="mt-6">
          {hasMath ? (
            <ArticleBodyMath
              content={caseStudy.content}
              hasBanner={Boolean(caseStudy.banner?.url)}
            />
          ) : (
            <ArticleBody
              content={caseStudy.content}
              hasBanner={Boolean(caseStudy.banner?.url)}
            />
          )}
        </div>

        {caseStudy.images?.some(
          (project_image) => project_image.url.length > 1,
        ) && (
          <div className="markdown-content mt-8">
            {/* Nested so the heading escapes the centred reading measure and
                lines up with the full-width gallery. */}
            <div>
              <h2 id="screenshots">Screenshots</h2>
              <ScreenshotGallery images={caseStudy.images} />
            </div>
          </div>
        )}

        <RelatedPosts items={relatedPosts} />
        <AdjacentNav adjacent={adjacent} />
        <GiscusComments key={caseStudy.caseStudyId} />
      </div>
    </main>
  );
}

function AdjacentNav({ adjacent }: { adjacent: AdjacentPosts }) {
  const { prev, next } = adjacent;

  return (
    <nav
      aria-label="Post navigation"
      className="mt-10 grid grid-cols-3 items-center gap-4 border-t border-rule pt-6 text-sm"
    >
      {prev ? <Adjacent post={prev} label="← Previous" /> : <span />}
      <Link
        href="/archive/"
        className={`${styles.all} inline-flex min-h-11 items-center justify-self-center text-center`}
      >
        All articles
      </Link>
      {next && <Adjacent post={next} label="Next →" className="text-right" />}
    </nav>
  );
}

function Adjacent({
  post,
  label,
  className = "",
}: {
  post: CaseStudy;
  label: string;
  className?: string;
}) {
  return (
    <Link href={`/case-study/${post.caseStudyId}/`} className={`min-w-0 ${className}`}>
      <span className="block text-xs text-muted">{label}</span>
      <span className="inline-block text-balance">{post["short-title"] ?? post.name}</span>
    </Link>
  );
}
