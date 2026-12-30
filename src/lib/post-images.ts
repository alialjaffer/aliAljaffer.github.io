import "server-only";
import data from "@/data/post-images.json";

const DEAD_REGION = "me-south-1";
export const inDeadRegion = (src: string) => src.includes(DEAD_REGION);

export interface PostImage {
  /** Of the original. */
  width: number;
  height: number;
  /** Page-sized AVIFs, small to large. None if they would not be smaller. */
  variants: { src: string; width: number }[];
  /** When a video came out. */
  uploaded?: string;
}

/** What `npm run images` knows about the image, or undefined if it has not seen it. */
export function postImage(src: string): PostImage | undefined {
  return (data as Record<string, PostImage>)[src];
}

/** The same for the still of a YouTube video. */
export const videoStill = postImage;
