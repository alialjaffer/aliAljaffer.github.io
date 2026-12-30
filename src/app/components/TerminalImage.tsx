"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { preload } from "react-dom";
import Modal from "./Modal";
import type { PostImage } from "@/lib/post-images";

interface TerminalImageProps {
  src?: string;
  /** Its size and the smaller AVIFs for the page. The enlarged view keeps `src`. */
  image?: PostImage;
  alt?: string;
  caption?: string;
  className?: string;
  /** Near the top of the page, so it loads first. */
  priority?: boolean;
  /** Crop to an even gallery tile and keep the caption for the enlarged view. */
  thumbnail?: boolean;
  /** Show the placeholder without requesting an image known to be gone. */
  unavailable?: boolean;
}

/** Phone shots and thin strips lose too much when cropped to a 4:3 tile. */
const fitsTile = (ratio: number) => ratio >= 0.75 && ratio <= 2;

export default function TerminalImage({
  src,
  image,
  alt,
  caption,
  className = "",
  priority = false,
  thumbnail = false,
  unavailable = false,
}: TerminalImageProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [failed, setFailed] = useState(unavailable);
  const imgRef = useRef<HTMLImageElement>(null);

  const imageSrc = src || "/placeholder.svg";
  const imageAlt = alt || caption || "Figure";
  const imageCaption = caption || alt;
  const { width = 600, height = 400, variants = [] } = image ?? {};
  const ratio = width / height;

  // As wide as the text allows and no higher than most of the screen. All of it
  // is known before the image arrives, so nothing moves when it does.
  const shown = Math.min(width, variants.at(-1)?.width ?? width);
  const sizes = thumbnail
    ? "(min-width: 768px) 270px, (min-width: 640px) 50vw, 100vw"
    : `min(100vw, ${shown}px, ${(60 * ratio).toFixed(1)}vh, 812px)`;
  const srcSet = variants.map((v) => `${v.src} ${v.width}w`).join(", ");

  if (priority && srcSet) {
    preload(variants.at(-1)!.src, {
      as: "image",
      type: "image/avif",
      imageSrcSet: srcSet,
      imageSizes: sizes,
      fetchPriority: "high",
    });
  }

  // An image that failed before hydration never fires onError, so read its state once mounted.
  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth === 0) setFailed(true);
  }, [imageSrc]);

  const figcaption = imageCaption && !thumbnail && (
    <figcaption className="mt-2 text-sm text-muted">{imageCaption}</figcaption>
  );

  if (failed) {
    return (
      <figure className={`my-6 max-w-full text-center ${className}`}>
        <div
          role="img"
          aria-label={imageAlt}
          className="img-placeholder w-full "
          style={{
            aspectRatio: thumbnail ? "4 / 3" : `${width} / ${height}`,
            maxHeight: "60dvh",
          }}
        >
          <span className="block">Image unavailable</span>
          <span className="block">{imageSrc.split("/").pop()}</span>
        </div>
        {figcaption}
      </figure>
    );
  }

  const box: CSSProperties | undefined = thumbnail
    ? undefined
    : { width: `min(100%, ${shown}px, ${(60 * ratio).toFixed(2)}dvh)` };

  return (
    <>
      <figure className={`my-6 max-w-full text-center ${className}`}>
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className={`max-w-full bg-transparent p-0 hover:opacity-90 motion-safe:transition-opacity ${thumbnail ? "block w-full" : "inline-block"}`}
          style={box}
          aria-label={`Enlarge image: ${imageAlt}`}
        >
          <picture className="contents">
            {srcSet && <source srcSet={srcSet} sizes={sizes} type="image/avif" />}
            <img
              ref={imgRef}
              src={imageSrc}
              alt={imageAlt}
              width={width}
              height={height}
              onError={() => setFailed(true)}
              className={
                thumbnail
                  ? `block aspect-4/3 w-full max-w-full bg-sunken ${fitsTile(ratio) ? "object-cover object-top" : "object-contain"}`
                  : "block h-auto w-full"
              }
              loading={priority ? "eager" : "lazy"}
              decoding="async"
              fetchPriority={priority ? "high" : undefined}
            />
          </picture>
        </button>
        {figcaption}
      </figure>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        {/* The original can be megabytes, so it only loads when it is asked for. */}
        {isModalOpen && (
          <div className="flex flex-col items-center gap-3 max-w-[92dvw] max-h-[90dvh]">
            <div className=" p-1 min-h-0">
              <a
                href={imageSrc}
                target="_blank"
                rel="noreferrer"
                title="Open full size in new tab"
                className="block"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  className="max-w-full w-auto h-auto object-contain"
                  style={{
                    maxWidth: "88dvw",
                    maxHeight: imageCaption ? "78dvh" : "86dvh",
                  }}
                />
              </a>
            </div>

            {imageCaption && (
              <p className="text-neutral-300 text-xs text-center max-w-[88dvw] break-words  pt-2">
                {imageCaption}
              </p>
            )}
          </div>
        )}
      </Modal>
    </>
  );
}
