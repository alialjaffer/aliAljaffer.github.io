import { brandCard, ogSize } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "Articles by Ali Aljaffer";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  return brandCard({
    title: "Articles",
    subtitle: "Ali Aljaffer on platform engineering, cloud computing and side projects.",
  });
}
