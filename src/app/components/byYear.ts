import type { PostLink } from "@/lib/posts";

/** Posts in groups of one year, in the order given. */
export function byYear(posts: PostLink[]) {
  const years = [...new Set(posts.map((post) => post.year))];
  return years.map((year) => ({
    year,
    posts: posts.filter((post) => post.year === year),
  }));
}
