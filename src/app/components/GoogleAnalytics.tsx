"use client";

import { useEffect } from "react";

const HOST = "alialjaffer.com";
/** After the page has loaded, in milliseconds. */
const WAIT = 3000;

type Queue = Window & { dataLayer?: unknown[] };

/**
 * Google's tag is bigger than the rest of the page together, so it waits until
 * the page is ready. Only the real site counts, not copies or previews of it.
 */
export default function GoogleAnalytics({ id }: { id: string }) {
  useEffect(() => {
    if (location.hostname !== HOST) return;
    const layer = ((window as Queue).dataLayer ??= []);
    // Google reads the arguments object itself, not an array.
    const gtag: (...args: unknown[]) => void = function () {
      // eslint-disable-next-line prefer-rest-params
      layer.push(arguments);
    };

    function load() {
      gtag("js", new Date());
      gtag("config", id);
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
      document.head.append(script);
    }

    let timer = 0;
    const wait = () => (timer = window.setTimeout(load, WAIT));
    if (document.readyState === "complete") wait();
    else window.addEventListener("load", wait, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", wait);
    };
  }, [id]);

  return null;
}
