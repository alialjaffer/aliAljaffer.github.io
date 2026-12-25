import Link from "next/link";
import type { CaseStudy } from "@/app/types";
import { postIcons } from "@/data/post-icons";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export default function PostRow({
  item,
  showIcon = false,
}: {
  item: CaseStudy;
  showIcon?: boolean;
}) {
  const date = dateFormat.format(new Date(item.date));
  const Icon = postIcons[item.caseStudyId];
  return (
    <Link
      href={`/case-study/${item.caseStudyId}`}
      className="group flex min-h-11 items-center gap-2.5 text-base sm:min-h-8"
    >
      {showIcon && Icon && (
        <span className="flex w-6 shrink-0 items-center text-muted">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
      )}
      <span className="min-w-0 truncate group-hover:underline group-hover:underline-offset-4">
        <span className="md:hidden">{item["short-title"] ?? item.name}</span>
        <span className="hidden md:inline">{item.name}</span>
      </span>
      <span
        aria-hidden="true"
        className="min-w-4 flex-1 border-b border-dotted border-rule"
      />
      <time className="shrink-0 text-sm text-muted">{date}</time>
    </Link>
  );
}
