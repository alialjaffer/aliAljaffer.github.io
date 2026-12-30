import Link from "next/link";
import type { CaseStudy } from "@/app/types";
import { tagToSlug } from "@/data/case-study-tags";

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

  return (
    <header className="pb-4 text-center">
      <h1>{caseStudy.name}</h1>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-muted">
        <time dateTime={caseStudy.date}>{formattedDate}</time>
        <span>{readingMinutes} min read</span>
        {caseStudy.tags.length > 0 && (
          <span className="flex flex-wrap justify-center gap-x-3 gap-y-1">
            {caseStudy.tags.map((tag) => (
              <Link
                key={tag}
                href={`/tags/${tagToSlug(tag)}/`}
                className="inline-flex min-h-6 items-center hover:text-ink hover:underline hover:underline-offset-4"
              >
                #{tagToSlug(tag)}
              </Link>
            ))}
          </span>
        )}
      </div>
    </header>
  );
}
