"use client";

import { useEffect, useRef, useState } from "react";
import brand from "@/brand/brand.json";

const REPO = "aliAljaffer/aliAljaffer.github.io";
const REPO_ID = "R_kgDOIZBWHA";
const CATEGORY = "Announcements";
const CATEGORY_ID = "DIC_kwDOIZBWHM4DBcZ5";

const c = brand.light;

// Inlined as a data URI so giscus.app never needs a cross-origin request.
const GISCUS_LIGHT_CSS = `
main {
  --color-fg-default: ${c.ink};
  --color-fg-muted: ${c.ink_soft};
  --color-fg-subtle: ${c.ink_faint};
  --color-canvas-default: ${c.paper};
  --color-canvas-overlay: ${c.paper};
  --color-canvas-inset: ${c.paper_2};
  --color-canvas-subtle: ${c.paper_2};
  --color-border-default: ${c.ink_faint};
  --color-border-muted: ${c.rule};
  --color-neutral-muted: ${c.rule}80;
  --color-accent-fg: ${c.accent_ink};
  --color-accent-emphasis: ${c.accent};
  --color-accent-muted: ${c.rule}66;
  --color-accent-subtle: ${c.paper_2};
  --color-btn-text: ${c.ink};
  --color-btn-bg: ${c.paper_2};
  --color-btn-border: ${c.ink_faint};
  --color-btn-hover-bg: ${c.paper_3};
  --color-btn-hover-border: ${c.ink_soft};
  --color-btn-active-bg: ${c.paper_3};
  --color-btn-active-border: ${c.ink_soft};
  --color-btn-selected-bg: ${c.paper_3};
  --color-btn-primary-text: ${c.paper_2};
  --color-btn-primary-bg: ${c.ink};
  --color-btn-primary-border: ${c.ink};
  --color-btn-primary-hover-bg: ${c.ink_soft};
  --color-btn-primary-hover-border: ${c.ink};
  --color-btn-primary-selected-bg: ${c.ink_soft};
  --color-success-fg: ${c.accent_ink};
  --color-attention-fg: ${c.ink_soft};
  --color-danger-fg: ${c.complement};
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
      className="mt-10 border-t border-rule pt-6"
    >
      <h2
        id="comments-heading"
        className="mb-4 text-xs font-semibold tracking-[0.12em] text-muted"
      >
        Comments
      </h2>
      <div ref={containerRef} />
    </section>
  );
}
