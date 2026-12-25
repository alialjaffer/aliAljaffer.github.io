import TerminalImage from "./TerminalImage";
import type { CaseStudyImage } from "@/app/types";
import { displayVariant, inDeadRegion } from "@/lib/post-images";

interface ScreenshotGalleryProps {
  images: CaseStudyImage[];
}

/**
 * Case-study screenshots as even tiles: two columns for two or four shots,
 * otherwise three, and one on narrow screens. Captions show when enlarged.
 */
export default function ScreenshotGallery({ images }: ScreenshotGalleryProps) {
  const shots = images.filter((image) => image.url.length > 0);
  if (shots.length === 0) return null;

  const columns =
    shots.length === 1
      ? ""
      : shots.length === 2 || shots.length === 4
        ? "sm:grid-cols-2"
        : "sm:grid-cols-2 md:grid-cols-3";

  return (
    <div className={`grid grid-cols-1 gap-3 ${columns}`}>
      {shots.map((image) => (
        <div key={image.url} className="min-w-0 [&_figure]:my-0">
          <TerminalImage
            src={image.url}
            displaySrc={displayVariant(image.url)}
            unavailable={inDeadRegion(image.url)}
            alt={image["alt-text"]}
            caption={image.caption}
            thumbnail
          />
        </div>
      ))}
    </div>
  );
}
