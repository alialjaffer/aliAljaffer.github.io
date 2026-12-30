import Link from "next/link";
import { postIcons } from "@/data/post-icons";
import type { CaseStudy } from "@/app/types";
import styles from "@/app/lamp/lamp.module.css";

export default function RelatedPosts({ items }: { items: CaseStudy[] }) {
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="related-heading" className={styles.related}>
      <h2 id="related-heading">Related articles</h2>
      <ul>
        {items.map((item) => {
          const Icon = postIcons[item.caseStudyId];
          return (
            <li key={item.caseStudyId}>
              <Link href={`/case-study/${item.caseStudyId}/`}>
                {Icon && <Icon aria-hidden="true" />}
                <span>{item["short-title"] ?? item.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
