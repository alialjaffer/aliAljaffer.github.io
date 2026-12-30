"use client";

import { useState } from "react";
import type { PostImage } from "@/lib/post-images";

/**
 * The still of a video. The player is over a megabyte, so it only arrives when
 * someone presses play. Without scripts this is a link to YouTube.
 */
export default function YouTube({
  id,
  src,
  title,
  still,
}: {
  id: string;
  src: string;
  title: string;
  still?: PostImage;
}) {
  const [playing, setPlaying] = useState(false);
  const { width = 1280, height = 720, variants = [] } = still ?? {};
  const box = "relative mx-auto my-6 block aspect-video w-full max-w-[578px] overflow-hidden";

  if (playing) {
    const url = new URL(src);
    url.searchParams.set("autoplay", "1");
    return (
      <iframe
        className={box}
        src={url.href}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  }

  return (
    <a
      className={`${box} group bg-black`}
      href={`https://www.youtube.com/watch?v=${id}`}
      aria-label={`Play video: ${title}`}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        setPlaying(true);
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- made by `npm run images` */}
      <img
        src={variants.at(-1)?.src ?? `https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        srcSet={variants.map((v) => `${v.src} ${v.width}w`).join(", ") || undefined}
        sizes="min(100vw, 578px)"
        alt=""
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 68 48"
        className="absolute inset-0 m-auto w-17 fill-neutral-900/80 group-hover:fill-[#f00] motion-safe:transition-colors"
      >
        <rect width="68" height="48" rx="12" />
        <path className="fill-white" d="M27 14v20l18-10z" />
      </svg>
    </a>
  );
}
