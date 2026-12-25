import TerminalImage from "./TerminalImage";
import type { CaseStudyImage } from "@/app/types";
import { displayVariant, inDeadRegion } from "@/lib/post-images";

interface ScreenshotGalleryProps {
  images: CaseStudyImage[];
}

/**
 * Responsive gallery for case-study screenshots. The grid fits as many columns
 * as the container allows and collapses to one column on narrow screens, so
 * portrait phone shots and wide terminal captures share the same layout.
 */
export default function ScreenshotGallery({ images }: ScreenshotGalleryProps) {
  const shots = images.filter((image) => image.url.length > 0);
  if (shots.length === 0) return null;

  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),1fr))] items-start gap-5">
      {shots.map((image) => (
        <div key={image.url} className="min-w-0 [&_figure]:my-0">
          <TerminalImage
            src={image.url}
            displaySrc={displayVariant(image.url)}
            unavailable={inDeadRegion(image.url)}
            alt={image["alt-text"]}
            caption={image.caption}
            fill
          />
        </div>
      ))}
    </div>
  );
}
