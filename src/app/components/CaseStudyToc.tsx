interface CaseStudyTocProps {
  headings: { text: string; slug: string }[];
}

export default function CaseStudyToc({ headings }: CaseStudyTocProps) {
  if (headings.length < 2) return null;

  return (
    <nav
      aria-label="On this page"
      className="mt-8 border-y border-[#e5e5e5] py-4"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#52525b]">
        On this page
      </p>
      <ul className="mt-2 grid gap-x-6 gap-y-1 sm:grid-cols-2">
        {headings.map((heading) => (
          <li key={heading.slug}>
            <a
              href={`#${heading.slug}`}
              className="text-sm text-[#52525b] hover:text-[#171717] hover:underline hover:underline-offset-4"
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
