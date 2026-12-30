import { useEffect } from "react";

/**
 * A page has one color past both of its ends, but starts and ends in different
 * ones. This marks the page while its top is the end that a drag can reach.
 */
export function useEnds(path: string) {
  useEffect(() => {
    const page = document.documentElement;

    function mark() {
      const room = page.scrollHeight - innerHeight;
      // Below 0 is a drag past the top. A page that fits the screen is at its foot,
      // also when the bars of the browser hide a little of it.
      const top = scrollY < 0 || (room > 200 && scrollY * 2 < room);
      page.dataset.end = top ? "top" : "bottom";
    }

    mark();
    addEventListener("scroll", mark, { passive: true });
    addEventListener("resize", mark);
    return () => {
      removeEventListener("scroll", mark);
      removeEventListener("resize", mark);
    };
  }, [path]);
}
