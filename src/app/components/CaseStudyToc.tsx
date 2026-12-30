interface TocHeading {
  text: string;
  slug: string;
  level: number;
}

interface CaseStudyTocProps {
  headings: TocHeading[];
}

function numberHeadings(headings: TocHeading[]) {
  let top = 0;
  let sub = 0;
  let subsub = 0;

  return headings.map((heading) => {
    if (heading.level === 2) {
      top += 1;
      sub = 0;
      subsub = 0;
      return { ...heading, number: String(top) };
    }
    if (heading.level === 3) {
      sub += 1;
      subsub = 0;
      return { ...heading, number: `${top}.${sub}` };
    }
    subsub += 1;
    return { ...heading, number: `${top}.${sub}.${subsub}` };
  });
}

export default function CaseStudyToc({ headings }: CaseStudyTocProps) {
  if (headings.length < 2) return null;

  return (
    <nav
      aria-label="On this page"
      className="mx-auto mt-4 max-w-[578px]"
    >
      <details>
        <summary className="min-h-11 cursor-pointer list-none content-center text-center text-sm text-muted hover:text-ink [&::-webkit-details-marker]:hidden">
          On this page +
        </summary>
        <ul className="pb-4">
        {numberHeadings(headings).map((heading) => (
          <li
            key={heading.slug}
            className={`break-inside-avoid py-0.5 ${
              heading.level === 3
                ? "pl-3"
                : heading.level === 4
                  ? "pl-6"
                  : ""
            }`}
          >
            <a
              href={`#${heading.slug}`}
              className="flex min-h-6 items-center gap-2 text-sm text-muted hover:text-ink hover:underline hover:underline-offset-4"
            >
              <span
                aria-hidden="true"
                className="min-w-12 shrink-0 text-right text-xs tabular-nums text-faint"
              >
                {heading.number}
              </span>
              <span>{heading.text}</span>
            </a>
          </li>
        ))}
        </ul>
      </details>
    </nav>
  );
}
