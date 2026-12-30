/// <reference types="react/canary" />
"use client";

import Link from "next/link";
import { usePathname, useSelectedLayoutSegment } from "next/navigation";
import { ViewTransition, type ReactNode } from "react";
import Gradient from "./Gradient";
import Lamp from "./Lamp";
import Links from "./Links";
import { useEnds } from "./useEnds";
import styles from "./lamp.module.css";

type Page = "home" | "post" | "list";

/**
 * Everything that stays while the pages change: the lamp, the name, the colors
 * and the links. Only what is inside is new, so the site feels like one place.
 */
export default function Shell({ children }: { children: ReactNode }) {
  const segment = useSelectedLayoutSegment();
  useEnds(usePathname());
  const page: Page =
    segment === null ? "home" : segment === "case-study" ? "post" : "list";

  return (
    <div className={styles.shell} data-page={page}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:text-sm focus:text-paper"
      >
        Skip to main content
      </a>
      <Gradient band={page === "post"} />
      <header className={styles.top}>
        <Lamp />
        {page === "home" ? (
          <h1 className={styles.name}>
            <span>Ali Aljaffer</span>
          </h1>
        ) : (
          <Link className={styles.name} href="/">
            <span>Ali Aljaffer</span>
          </Link>
        )}
      </header>
      <ViewTransition default="page">
        <div className={styles.content}>{children}</div>
      </ViewTransition>
      <Links />
    </div>
  );
}
