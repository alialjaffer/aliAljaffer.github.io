import { brandCard, ogSize } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "Ali Aljaffer - Platform Engineer";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  return brandCard({
    title: "Ali Aljaffer",
    subtitle: "Platform engineer. Articles and videos about platform engineering and cloud computing.",
  });
}
