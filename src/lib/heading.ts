import { slugify } from "@/lib/slug";

const MATH_SYMBOLS: Record<string, string> = {
  forall: "∀",
  exists: "∃",
  nexists: "∄",
  neg: "¬",
  lnot: "¬",
  implies: "⟹",
  impliedby: "⟸",
  iff: "⟺",
  to: "→",
  rightarrow: "→",
  leftrightarrow: "↔",
  land: "∧",
  wedge: "∧",
  lor: "∨",
  vee: "∨",
  oplus: "⊕",
  in: "∈",
  notin: "∉",
  subset: "⊂",
  subseteq: "⊆",
  cup: "∪",
  cap: "∩",
  emptyset: "∅",
  varnothing: "∅",
  leq: "≤",
  geq: "≥",
  neq: "≠",
  equiv: "≡",
  approx: "≈",
  times: "×",
  cdot: "·",
  therefore: "∴",
  because: "∵",
  top: "⊤",
  bot: "⊥",
};

const MATH_SPAN = /\$([^$\n]+)\$/g;
const MARKDOWN_LINK = /\[([^\]]+)\]\([^)]+\)/g;

/** Markdown heading line to its text, with `##` markers removed. */
export function headingSource(line: string): string {
  return line
    .replace(/^#+\s*/, "")
    .replace(/\s*#+\s*$/, "")
    .trim();
}

/** Human-readable label: markdown links keep their text, inline math becomes unicode symbols. */
export function headingLabel(raw: string): string {
  return raw
    .replace(MARKDOWN_LINK, "$1")
    .replace(MATH_SPAN, (_, tex: string) =>
      tex
        .replace(
          /\\([a-zA-Z]+)/g,
          (cmd: string, name: string) => MATH_SYMBOLS[name.toLowerCase()] ?? name,
        )
        .replace(/[{}]/g, "")
        .replace(/\s+/g, " ")
        .trim(),
    );
}

/** Anchor id. Math commands keep their names so slugs stay readable. */
export function headingSlug(raw: string): string {
  return slugify(
    raw
      .replace(MARKDOWN_LINK, "$1")
      .replace(MATH_SPAN, (_, tex: string) => tex.replace(/\\/g, " ")),
  );
}

export function uniqueHeadingSlug(
  base: string,
  counts: Map<string, number>,
): string {
  const count = (counts.get(base) ?? 0) + 1;
  counts.set(base, count);
  return count === 1 ? base : `${base}-${count}`;
}

/** `##`, `###`, and `####` headings outside code fences, for the table of contents. */
export function extractHeadings(
  markdown: string,
): { text: string; slug: string; level: number }[] {
  const headings: { text: string; slug: string; level: number }[] = [];
  const slugCounts = new Map<string, number>();
  let inFence = false;
  for (const line of markdown.split("\n")) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const m = line.match(/^(#{2,4})\s+(.+)$/);
    if (m) {
      const raw = headingSource(m[0]);
      if (raw)
        headings.push({
          text: headingLabel(raw),
          slug: uniqueHeadingSlug(headingSlug(raw), slugCounts),
          level: m[1].length,
        });
    }
  }
  return headings;
}
