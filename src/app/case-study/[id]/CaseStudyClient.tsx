import Layout from "@/app/components/Layout";
import BackLink from "@/app/components/BackLink";
import TerminalImage from "@/app/components/TerminalImage";
import CaseStudyToc from "@/app/components/CaseStudyToc";
import CaseStudyHeader from "@/app/components/CaseStudyHeader";
import RelatedPosts from "@/app/components/RelatedPosts";
import GiscusComments from "@/app/components/GiscusComments";
import Footer from "@/app/components/Footer";
import Link from "next/link";
import dynamic from "next/dynamic";
import NotFound from "@/app/not-found";
import { CaseStudy } from "@/app/types";
import ArticleBody from "./ArticleBody";

const ArticleBodyMath = dynamic(() => import("./ArticleBodyMath"));

interface AdjacentPosts {
  prev: CaseStudy | null;
  next: CaseStudy | null;
}

interface CaseStudyProps {
  caseStudy: CaseStudy & { content: string };
  relatedPosts?: CaseStudy[];
  adjacent?: AdjacentPosts;
  hasMath?: boolean;
  headings: { text: string; slug: string; level: number }[];
  readingMinutes: number;
}

export default function CaseStudyClient({
  caseStudy,
  relatedPosts = [],
  adjacent = { prev: null, next: null },
  hasMath = false,
  headings,
  readingMinutes,
}: CaseStudyProps) {
  if (!caseStudy) return NotFound({ message: "Case Study not found" });
  return (
    <Layout>
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-[53.75rem] flex-1 px-5 pb-10 pt-6 sm:px-6"
      >
        <BackLink href="/">← Home</BackLink>

        <div className="mt-6">
          <CaseStudyHeader
            caseStudy={caseStudy}
            readingMinutes={readingMinutes}
          />
          <CaseStudyToc headings={headings} />

          <div className="mt-6">
            {hasMath ? (
              <ArticleBodyMath content={caseStudy.content} />
            ) : (
              <ArticleBody content={caseStudy.content} />
            )}
          </div>

          {caseStudy.images?.some(
            (project_image) => project_image.url.length > 1,
          ) && (
            <div className="markdown-content mt-8">
              <h2 id="screenshots">Screenshots</h2>
              {caseStudy.images.map((image) =>
                image.url.length > 0 ? (
                  <TerminalImage
                    key={image.url}
                    src={image.url}
                    alt={image["alt-text"]}
                    caption={image.caption}
                    width={600}
                    height={400}
                  />
                ) : null,
              )}
            </div>
          )}

          <AdjacentNav adjacent={adjacent} />
          <RelatedPosts items={relatedPosts} />
          <GiscusComments key={caseStudy.caseStudyId} />
        </div>
      </main>
      <Footer />
    </Layout>
  );
}

function AdjacentNav({ adjacent }: { adjacent: AdjacentPosts }) {
  const { prev, next } = adjacent;
  if (!prev && !next) return null;

  return (
    <nav
      aria-label="Post navigation"
      className="mt-10 flex items-center justify-between gap-4 border-t border-[#e5e5e5] pt-6"
    >
      {prev ? (
        <Link
          href={`/case-study/${prev.caseStudyId}`}
          className="group flex min-w-0 max-w-[45%] flex-col gap-1 text-sm text-[#52525b] hover:text-[#171717]"
        >
          <span className="text-xs uppercase tracking-wider text-[#71717a]">
            ← Previous
          </span>
          <span className="truncate group-hover:underline group-hover:underline-offset-4">
            {prev["short-title"] ?? prev.name}
          </span>
        </Link>
      ) : (
        <span aria-hidden="true" className="min-w-0" />
      )}
      {next ? (
        <Link
          href={`/case-study/${next.caseStudyId}`}
          className="group flex min-w-0 max-w-[45%] flex-col items-end gap-1 text-right text-sm text-[#52525b] hover:text-[#171717]"
        >
          <span className="text-xs uppercase tracking-wider text-[#71717a]">
            Next →
          </span>
          <span className="truncate group-hover:underline group-hover:underline-offset-4">
            {next["short-title"] ?? next.name}
          </span>
        </Link>
      ) : (
        <span aria-hidden="true" className="min-w-0" />
      )}
    </nav>
  );
}
