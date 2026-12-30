"use client";

import { useEffect, useRef, useState } from "react";
import { useLit } from "@/app/lamp/lit";

const REPO = "aliAljaffer/aliAljaffer.github.io";
const REPO_ID = "R_kgDOIZBWHA";
const CATEGORY = "Announcements";
const CATEGORY_ID = "DIC_kwDOIZBWHM4DBcZ5";

/**
 * The colors of the page around the comments, as a giscus theme. It is inlined
 * as a data URI, so giscus.app never needs a cross-origin request.
 */
function themeOf(element: Element) {
  const style = getComputedStyle(element);
  const c = (name: string) => style.getPropertyValue(`--brand-${name}`).trim();
  const css = `
main {
  --color-fg-default: ${c("ink")};
  --color-fg-muted: ${c("ink-soft")};
  --color-fg-subtle: ${c("ink-faint")};
  --color-canvas-default: ${c("paper")};
  --color-canvas-overlay: ${c("paper")};
  --color-canvas-inset: ${c("paper-2")};
  --color-canvas-subtle: ${c("paper-2")};
  --color-border-default: ${c("ink-faint")};
  --color-border-muted: ${c("rule")};
  --color-neutral-muted: ${c("rule")}80;
  --color-accent-fg: ${c("accent-ink")};
  --color-accent-emphasis: ${c("accent-ink")};
  --color-accent-muted: ${c("rule")}66;
  --color-accent-subtle: ${c("paper-2")};
  --color-btn-text: ${c("ink")};
  --color-btn-bg: ${c("paper-2")};
  --color-btn-border: ${c("ink-faint")};
  --color-btn-hover-bg: ${c("rule")};
  --color-btn-hover-border: ${c("ink-soft")};
  --color-btn-active-bg: ${c("rule")};
  --color-btn-active-border: ${c("ink-soft")};
  --color-btn-selected-bg: ${c("rule")};
  --color-btn-primary-text: ${c("paper-2")};
  --color-btn-primary-bg: ${c("ink")};
  --color-btn-primary-border: ${c("ink")};
  --color-btn-primary-hover-bg: ${c("ink-soft")};
  --color-btn-primary-hover-border: ${c("ink")};
  --color-btn-primary-selected-bg: ${c("ink-soft")};
  --color-success-fg: ${c("accent-ink")};
  --color-attention-fg: ${c("ink-soft")};
  --color-danger-fg: ${c("accent-ink")};
}
`;
  return `data:text/css;charset=UTF-8,${encodeURIComponent(css)}`;
}

export default function GiscusComments() {
  const containerRef = useRef<HTMLDivElement>(null);
  // Comments sit below the fold, so the giscus script only loads once the
  // section is near the viewport.
  const [visible, setVisible] = useState(false);
  const lit = useLit();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      // Load a little before the section scrolls into view.
      { rootMargin: "300px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !visible) return;

    const script = document.createElement("script");
    script.src = "https://giscus.app/client.js";
    script.async = true;
    script.crossOrigin = "anonymous";
    script.setAttribute("data-repo", REPO);
    script.setAttribute("data-repo-id", REPO_ID);
    script.setAttribute("data-category", CATEGORY);
    script.setAttribute("data-category-id", CATEGORY_ID);
    script.setAttribute("data-mapping", "pathname");
    script.setAttribute("data-strict", "0");
    script.setAttribute("data-reactions-enabled", "1");
    script.setAttribute("data-emit-metadata", "0");
    script.setAttribute("data-input-position", "top");
    script.setAttribute("data-theme", themeOf(container));
    script.setAttribute("data-lang", "en");
    container.appendChild(script);

    return () => {
      container.replaceChildren();
    };
  }, [visible]);

  // The lamp changes the colors of comments that are already there.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    // Before the comments are there, the script still has to read the theme.
    container.querySelector("script")?.setAttribute("data-theme", themeOf(container));
    const frame = container.querySelector<HTMLIFrameElement>("iframe.giscus-frame");
    if (!frame) return;
    const send = () =>
      frame.contentWindow?.postMessage(
        { giscus: { setConfig: { theme: themeOf(container) } } },
        "https://giscus.app",
      );
    send();
    // It cannot listen until it has loaded.
    frame.addEventListener("load", send);
    return () => frame.removeEventListener("load", send);
  }, [lit]);

  return (
    <section
      id="comments"
      aria-labelledby="comments-heading"
      className="mt-10 border-t border-rule pt-6"
    >
      <h2
        id="comments-heading"
        className="mb-4 text-center text-[1.35rem] leading-relaxed"
      >
        Comments
      </h2>
      <div ref={containerRef} />
    </section>
  );
}
