import Layout from "@/app/components/Layout";
import BackLink from "@/app/components/BackLink";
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

          <RelatedPosts items={relatedPosts} />
          <GiscusComments key={caseStudy.caseStudyId} />
        </div>
      </main>
      <Footer />
    </Layout>
  );
}
