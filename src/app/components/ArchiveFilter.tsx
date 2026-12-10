"use client";

import { useMemo, useState } from "react";
import { CaseStudy } from "@/app/types";
import PostRow from "./PostRow";
import SectionLabel from "./SectionLabel";

interface ArchiveFilterProps {
  items: CaseStudy[];
}

export default function ArchiveFilter({ items }: ArchiveFilterProps) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<string | null>(null);

  const allTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of items) {
      for (const t of item.tags) {
        counts.set(t, (counts.get(t) ?? 0) + 1);
      }
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([t]) => t);
  }, [items]);

  const filtered = useMemo(() => {
    let result = items;

    if (query.trim()) {
      const q = query.trim().toLowerCase();
      result = result.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q),
      );
    }

    if (tag) {
      result = result.filter((item) => item.tags.includes(tag as any));
    }

    return result;
  }, [items, query, tag]);

  const byYear = new Map<string, typeof filtered>();
  for (const item of filtered) {
    const year = new Date(item.date).getUTCFullYear().toString();
    byYear.set(year, [...(byYear.get(year) ?? []), item]);
  }
  const years = [...byYear.keys()].sort((a, b) => Number(b) - Number(a));

  return (
    <>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <input
          type="search"
          placeholder="Search posts…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="min-h-11 flex-1 rounded border border-[#d4d4d8] bg-white px-3 text-sm text-[#171717] placeholder:text-[#71717a] focus:border-[#171717] focus:outline-none focus:ring-1 focus:ring-[#171717]"
          aria-label="Search posts"
        />
        {allTags.length > 0 && (
          <select
            value={tag ?? ""}
            onChange={(e) => setTag(e.target.value || null)}
            className="min-h-11 rounded border border-[#d4d4d8] bg-white px-3 text-sm text-[#171717] focus:border-[#171717] focus:outline-none focus:ring-1 focus:ring-[#171717]"
            aria-label="Filter by tag"
          >
            <option value="">All tags</option>
            {allTags.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        )}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-6 text-sm text-[#52525b]">
          No posts match your filters.
        </p>
      ) : (
        <div className="mt-6 space-y-6">
          {years.map((year) => (
            <section
              key={year}
              aria-labelledby={`year-${year}`}
              style={{ contentVisibility: "auto", containIntrinsicSize: "0 200px" }}
            >
              <SectionLabel
                id={`year-${year}`}
                note={`${byYear.get(year)!.length}`}
              >
                {year}
              </SectionLabel>
              <ul>
                {byYear.get(year)!.map((item) => (
                  <li key={item.caseStudyId}>
                    <PostRow item={item} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </>
  );
}
