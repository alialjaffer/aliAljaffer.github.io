"use client";

import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import Image from "next/image";
import Modal from "./Modal";

interface TerminalImageProps {
  src?: string;
  /** Smaller AVIF shown in the page. The enlarged view keeps `src`. */
  displaySrc?: string;
  alt?: string;
  caption?: string;
  width?: string | number;
  height?: string | number;
  className?: string;
  priority?: boolean;
  /** Crop to an even gallery tile and keep the caption for the enlarged view. */
  thumbnail?: boolean;
  /** Show the placeholder without requesting an image known to be gone. */
  unavailable?: boolean;
}

/** Phone shots and thin strips lose too much when cropped to a 4:3 tile. */
function fitsTile(img: HTMLImageElement): boolean {
  const ratio = img.naturalWidth / img.naturalHeight;
  return ratio >= 0.75 && ratio <= 2;
}

export default function TerminalImage({
  src,
  displaySrc,
  alt,
  caption,
  width = 600,
  height = 400,
  className = "",
  priority = false,
  thumbnail = false,
  unavailable = false,
}: TerminalImageProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(
    unavailable ? "error" : "loading",
  );
  const [cropped, setCropped] = useState(true);
  const imgRef = useRef<HTMLImageElement>(null);

  const imageSrc = src || "/placeholder.svg";
  const imageAlt = alt || caption || "Figure";

  const imageWidth =
    typeof width === "string" ? parseInt(width) || 600 : width || 600;
  const imageHeight =
    typeof height === "string" ? parseInt(height) || 400 : height || 400;

  if (!caption || caption.length === 0) caption = alt;

  if (priority && displaySrc) {
    preload(displaySrc, {
      as: "image",
      type: "image/avif",
      fetchPriority: "high",
    });
  }

  // An image that settled before hydration never fires onLoad or onError, so read its state once mounted.
  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete) {
      setStatus(img.naturalWidth > 0 ? "loaded" : "error");
      setCropped(fitsTile(img));
    }
  }, [imageSrc]);

  if (status === "error") {
    return (
      <figure
        className={`my-6 max-w-full text-center ${className}`}
      >
        <div
          role="img"
          aria-label={imageAlt}
          className="img-placeholder w-full "
          style={{
            aspectRatio: thumbnail ? "4 / 3" : `${imageWidth} / ${imageHeight}`,
            maxHeight: "60dvh",
          }}
        >
          <span className="block">Image unavailable</span>
          <span className="block">{imageSrc.split("/").pop()}</span>
        </div>
        {caption && !thumbnail && (
          <figcaption className="mt-2 text-sm text-[#52525b]">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <>
      <figure
        className={`my-6 max-w-full text-center ${className}`}
      >
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className={`max-w-full hover:opacity-90 motion-safe:transition-opacity p-0 ${status === "loading" ? "img-stripes block w-full" : `${thumbnail ? "block w-full" : "inline-block"} bg-transparent`}`}
          aria-label={imageAlt ? `Enlarge image: ${imageAlt}` : "Enlarge image"}
        >
          <picture className="contents">
            {displaySrc && <source srcSet={displaySrc} type="image/avif" />}
            <Image
              ref={imgRef}
              src={imageSrc}
              alt={imageAlt}
              width={imageWidth}
              height={imageHeight}
              onLoad={(e) => {
                setCropped(fitsTile(e.currentTarget));
                setStatus("loaded");
              }}
              onError={() => setStatus("error")}
              className={`block max-w-full ${thumbnail ? `aspect-4/3 w-full bg-[#f4f4f5] ${cropped ? "object-cover object-top" : "object-contain"}` : `object-contain h-auto ${status === "loading" ? "w-full" : "w-auto"}`}`}
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1024px) 75vw, 50vw"
              priority={priority && !displaySrc}
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : undefined}
              style={
                thumbnail
                  ? undefined
                  : {
                      maxHeight: "60dvh",
                      ...(status === "loading" && {
                        aspectRatio: `${imageWidth} / ${imageHeight}`,
                      }),
                    }
              }
            />
          </picture>
        </button>
        {caption && !thumbnail && (
          <figcaption className="mt-2 text-sm text-[#52525b]">
            {caption}
          </figcaption>
        )}
      </figure>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <div className="flex flex-col items-center gap-3 max-w-[92dvw] max-h-[90dvh]">
          <div className=" p-1 min-h-0">
            <a
              href={imageSrc}
              target="_blank"
              rel="noreferrer"
              title="Open full size in new tab"
              className="block"
            >
              <Image
                src={imageSrc}
                alt={imageAlt}
                width={0}
                height={0}
                sizes="92vw"
                className="max-w-full w-auto h-auto object-contain"
                style={{
                  width: "auto",
                  height: "auto",
                  maxWidth: "88dvw",
                  maxHeight: caption ? "78dvh" : "86dvh",
                }}
              />
            </a>
          </div>

          {caption && (
            <p className="text-neutral-300 text-xs text-center max-w-[88dvw] break-words  pt-2">
              {caption}
            </p>
          )}
        </div>
      </Modal>
    </>
  );
}
