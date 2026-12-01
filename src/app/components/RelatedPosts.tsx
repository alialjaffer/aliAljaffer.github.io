import type { CaseStudy } from "@/app/types";
import SectionLabel from "@/app/components/SectionLabel";
import PostRow from "@/app/components/PostRow";

export default function RelatedPosts({ items }: { items: CaseStudy[] }) {
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="related-heading" className="mt-12">
      <SectionLabel id="related-heading" line="weak">
        Related
      </SectionLabel>
      <ul>
        {items.map((item) => (
          <li key={item.caseStudyId}>
            <PostRow item={item} />
          </li>
        ))}
      </ul>
    </section>
  );
}
