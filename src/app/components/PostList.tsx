import Link from "next/link";
import type { PostLink } from "@/lib/posts";
import { byYear } from "./byYear";
import styles from "@/app/lamp/lamp.module.css";

export default function PostList({
  posts,
  title,
  more,
}: {
  posts: PostLink[];
  title: string;
  /** Where the link at the end goes. */
  more: { href: string; label: string };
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
      <Link className={styles.all} href={more.href}>
        {more.label}
      </Link>
    </main>
  );
}
