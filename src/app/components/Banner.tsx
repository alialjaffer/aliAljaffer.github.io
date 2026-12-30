import { preload } from "react-dom";
import { postImage } from "@/lib/post-images";

const SIZES = "(max-width: 860px) 100vw, 812px";

/** The wide picture under the title. It is what the page waits for, so it loads first. */
export default function Banner({ src, alt }: { src: string; alt: string }) {
  const { width = 1200, height = 630, variants = [] } = postImage(src) ?? {};
  const srcSet = variants.map((v) => `${v.src} ${v.width}w`).join(", ") || undefined;
  preload(variants.at(-1)?.src ?? src, {
    as: "image",
    fetchPriority: "high",
    ...(srcSet && { type: "image/avif", imageSrcSet: srcSet, imageSizes: SIZES }),
  });

  return (
    <figure className="mt-2 mb-6 overflow-hidden rounded-[var(--brand-radius)] shadow-[var(--brand-shadow)]">
      <picture>
        {srcSet && <source srcSet={srcSet} sizes={SIZES} type="image/avif" />}
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          fetchPriority="high"
          className="block h-auto w-full object-cover"
        />
      </picture>
    </figure>
  );
}
