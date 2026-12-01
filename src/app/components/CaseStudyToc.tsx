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
      return { ...heading, number: String(top).padStart(2, "0") };
    }
    if (heading.level === 3) {
      sub += 1;
      subsub = 0;
      return { ...heading, number: `${String(top).padStart(2, "0")}.${sub}` };
    }
    subsub += 1;
    return {
      ...heading,
      number: `${String(top).padStart(2, "0")}.${sub}.${subsub}`,
    };
  });
}

export default function CaseStudyToc({ headings }: CaseStudyTocProps) {
  if (headings.length < 2) return null;

  return (
    <nav
      aria-label="On this page"
      className="mt-4 border-y border-[#e5e5e5] py-3"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#52525b]">
        On this page
      </p>
      <ul className="mt-2 md:columns-2 md:gap-x-8">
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
              className="flex min-h-6 items-center gap-2 text-sm text-[#52525b] hover:text-[#171717] hover:underline hover:underline-offset-4"
            >
              <span
                aria-hidden="true"
                className="min-w-12 shrink-0 text-right text-xs tabular-nums text-[#71717a]"
              >
                {heading.number}
              </span>
              <span>{heading.text}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
