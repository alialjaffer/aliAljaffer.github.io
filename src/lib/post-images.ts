import "server-only";
import variants from "@/data/post-images.json";

/** The page-sized AVIF made by `npm run images`, or undefined if the image has none. */
export function displayVariant(src: string): string | undefined {
  return (variants as Record<string, string>)[src];
}
