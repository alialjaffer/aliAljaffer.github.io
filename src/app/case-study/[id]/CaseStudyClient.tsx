import Link from "next/link";
import Layout from "@/app/components/Layout";
import BackLink from "@/app/components/BackLink";
import { tagToSlug } from "@/data/case-study-tags";
import TerminalImage from "@/app/components/TerminalImage";
import CaseStudyToc from "@/app/components/CaseStudyToc";
import CaseStudyHeader from "@/app/components/CaseStudyHeader";
import RelatedPosts from "@/app/components/RelatedPosts";
import GiscusComments from "@/app/components/GiscusComments";
import Footer from "@/app/components/Footer";
import dynamic from "next/dynamic";
import NotFound from "@/app/not-found";
import { CaseStudy } from "@/app/types";
import ArticleBody from "./ArticleBody";

// KaTeX and its stylesheet are ~290KB, so the math renderer loads only for the
// documents that need it. Server rendering stays on: the prerendered HTML has
// to carry the heading ids the table of contents links to.
const ArticleBodyMath = dynamic(() => import("./ArticleBodyMath"));

interface CaseStudyProps {
  caseStudy: CaseStudy & { content: string };
  relatedPosts?: CaseStudy[];
  hasMath?: boolean;
  headings: { text: string; slug: string; level: number }[];
  readingMinutes: number;
}

export default function CaseStudyClient({
  caseStudy,
  relatedPosts = [],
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
        className="mx-auto w-full max-w-[1000px] flex-1 px-7 pb-14 pt-6"
      >
        <BackLink href="/">← Home</BackLink>

        <div className="mt-6">
          <CaseStudyHeader
            caseStudy={caseStudy}
            readingMinutes={readingMinutes}
          />

          {/* The article column stays 680px; the TOC sticks beside it on wide screens. */}
          <div className="mt-8 grid gap-14 md:grid-cols-[minmax(0,680px)_minmax(0,1fr)] md:gap-14">
            <div>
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
            </div>

            <aside className="md:sticky md:top-24">
              <div className="border-t border-[#d9d4cb] py-4">
                <p className="mb-3 font-mono text-xs uppercase tracking-[0.12em] text-[#5f5b54]">
                  Topics
                </p>
                <div className="flex flex-wrap gap-2">
                  {caseStudy.tags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/tags/${tagToSlug(tag)}/`}
                      className="inline-flex items-center bg-[#efeae3] px-2.5 py-1 font-mono text-xs text-[#46423c] hover:text-[#a34e30]"
                    >
                      {tagToSlug(tag)}
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>

          <RelatedPosts items={relatedPosts} />
          <GiscusComments key={caseStudy.caseStudyId} />
        </div>
      </main>
      <Footer />
    </Layout>
  );
}