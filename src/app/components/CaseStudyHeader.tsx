import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLinkedin, faXTwitter } from "@fortawesome/free-brands-svg-icons";
import type { CaseStudy } from "@/app/types";
import { tagToSlug } from "@/data/case-study-tags";
import { SITE_URL } from "@/lib/site";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export default function CaseStudyHeader({
  caseStudy,
  readingMinutes,
}: {
  caseStudy: CaseStudy;
  readingMinutes: number;
}) {
  const formattedDate = dateFormat.format(new Date(caseStudy.date));

  const postUrl = `${SITE_URL}/case-study/${caseStudy.caseStudyId}/`;
  const shareText = `"${caseStudy.name}" - ${caseStudy.description} (${readingMinutes} min read)`;
  const xShareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(postUrl)}&text=${encodeURIComponent(shareText)}`;
  const linkedInShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(postUrl)}`;

  return (
    <header className="max-w-[680px] border-b border-[#d9d4cb] pb-8 pt-7">
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-[#a34e30]">
        {caseStudy.type === "blog" ? "Case study" : "Project"}
      </p>
      <h1 className="leading-[1.12]">{caseStudy.name}</h1>
      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#5f5b54]">
        <time dateTime={caseStudy.date}>{formattedDate}</time>
        <span aria-hidden="true">·</span>
        <span>{readingMinutes} min read</span>
        {caseStudy.tags.length > 0 && (
          <>
            <span aria-hidden="true">·</span>
            <span className="flex flex-wrap gap-x-3 gap-y-1">
              {caseStudy.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/tags/${tagToSlug(tag)}/`}
                  className="inline-flex min-h-6 items-center hover:text-[#a34e30] hover:underline hover:underline-offset-4"
                >
                  #{tagToSlug(tag)}
                </Link>
              ))}
            </span>
          </>
        )}
        <span className="flex items-center gap-1 sm:ml-auto">
          <span className="mr-1">Share</span>
          <a
            href={xShareUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Share on X"
            className="inline-flex size-11 items-center justify-center hover:bg-[#f0e6e1] hover:text-[#a34e30] sm:size-8"
          >
            <FontAwesomeIcon icon={faXTwitter} className="size-4" />
          </a>
          <a
            href={linkedInShareUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Share on LinkedIn"
            className="inline-flex size-11 items-center justify-center hover:bg-[#f0e6e1] hover:text-[#a34e30] sm:size-8"
          >
            <FontAwesomeIcon icon={faLinkedin} className="size-4" />
          </a>
        </span>
      </div>
    </header>
  );
}