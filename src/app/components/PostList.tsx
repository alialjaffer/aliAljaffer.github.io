import Link from "next/link";
import type { PostLink } from "@/lib/posts";
import { byYear } from "./byYear";
import styles from "@/app/lamp/lamp.module.css";

export default function PostList({
  posts,
  title,
  all = false,
}: {
  posts: PostLink[];
  title: string;
  /** Ends with a link to all articles. */
  all?: boolean;
}) {
  return (
    <main id="main-content" className={styles.list}>
      <h1>{title}</h1>
      {byYear(posts).map((group) => (
        <section key={group.year}>
          <h2>{group.year}</h2>
          <ul>
            {group.posts.map((post) => (
              <li key={post.id}>
                <Link href={`/case-study/${post.id}/`}>{post.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {all && (
        <Link className={styles.all} href="/archive/">
          All articles
        </Link>
      )}
    </main>
  );
}
