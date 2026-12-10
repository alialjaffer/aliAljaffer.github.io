"use client";

import { useEffect, useRef, useState } from "react";

const REPO = "aliAljaffer/aliAljaffer.github.io";
const REPO_ID = "R_kgDOIZBWHA";
const CATEGORY = "Announcements";
const CATEGORY_ID = "DIC_kwDOIZBWHM4DBcZ5";

// Inlined as a data URI so giscus.app never needs a cross-origin request.
const GISCUS_LIGHT_CSS = `
main {
  --color-fg-default: #111111;
  --color-fg-muted: #525252;
  --color-fg-subtle: #737373;
  --color-canvas-default: #ffffff;
  --color-canvas-overlay: #ffffff;
  --color-canvas-inset: #fafafa;
  --color-canvas-subtle: #f4f4f5;
  --color-border-default: #71717a;
  --color-border-muted: #e5e7eb;
  --color-neutral-muted: #e5e5e580;
  --color-accent-fg: #171717;
  --color-accent-emphasis: #171717;
  --color-accent-muted: #d4d4d466;
  --color-accent-subtle: #f5f5f5;
  --color-btn-text: #111111;
  --color-btn-bg: #fafafa;
  --color-btn-border: #71717a;
  --color-btn-hover-bg: #f0f0f0;
  --color-btn-hover-border: #52525b;
  --color-btn-active-bg: #e5e5e5;
  --color-btn-active-border: #52525b;
  --color-btn-selected-bg: #e5e5e5;
  --color-btn-primary-text: #fafafa;
  --color-btn-primary-bg: #171717;
  --color-btn-primary-border: #171717;
  --color-btn-primary-hover-bg: #262626;
  --color-btn-primary-hover-border: #171717;
  --color-btn-primary-selected-bg: #262626;
  --color-success-fg: #166534;
  --color-attention-fg: #854d0e;
  --color-danger-fg: #b91c1c;
}
`;

const GISCUS_THEME = `data:text/css;charset=UTF-8,${encodeURIComponent(GISCUS_LIGHT_CSS)}`;

export default function GiscusComments() {
  const containerRef = useRef<HTMLDivElement>(null);
  // Comments sit below the fold, so the giscus script only loads once the
  // section is near the viewport. Without IntersectionObserver it loads
  // immediately.
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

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
    script.setAttribute("data-theme", GISCUS_THEME);
    script.setAttribute("data-lang", "en");
    container.appendChild(script);

    return () => {
      container.replaceChildren();
    };
  }, [visible]);

  return (
    <section
      aria-labelledby="comments-heading"
      className="mt-10 border-t border-[#e5e5e5] pt-6"
    >
      <h2
        id="comments-heading"
        className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#52525b]"
      >
        Comments
      </h2>
      <div ref={containerRef} />
    </section>
  );
}
