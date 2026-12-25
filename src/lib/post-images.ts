import "server-only";
import variants from "@/data/post-images.json";

const DEAD_REGION = "me-south-1";
export const inDeadRegion = (src: string) => src.includes(DEAD_REGION);

/** The page-sized AVIF made by `npm run images`, or undefined if the image has none. */
export function displayVariant(src: string): string | undefined {
  return (variants as Record<string, string>)[src];
}
