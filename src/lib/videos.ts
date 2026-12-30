import "server-only";
import { SITE_URL } from "./site";
import { videoStill } from "./post-images";

const EMBED = /<iframe[^>]*\ssrc="https:\/\/www\.youtube\.com\/embed\/([\w-]+)[^"]*"[^>]*\stitle="([^"]+)"/g;

/** The videos of an article, for search engines. */
export function videosIn(markdown: string, description: string) {
  return [...markdown.matchAll(EMBED)].flatMap(([, id, title]) => {
    const still = videoStill(id);
    if (!still?.uploaded || still.variants.length === 0) return [];
    return {
      "@type": "VideoObject",
      name: title.replaceAll("&amp;", "&"),
      description,
      thumbnailUrl: `${SITE_URL}${still.variants.at(-1)!.src}`,
      uploadDate: still.uploaded,
      embedUrl: `https://www.youtube.com/embed/${id}`,
    };
  });
}
