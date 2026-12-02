"use client";

import { useEffect, useState } from "react";

const FONTS = [
  {
    value: "dm-sans",
    label: "DM Sans",
    stack: "var(--font-dm-sans), Arial, Helvetica, sans-serif",
  },
  {
    value: "geist",
    label: "Geist",
    stack: "var(--font-geist), Arial, Helvetica, sans-serif",
  },
  {
    value: "inter",
    label: "Inter",
    stack: "var(--font-inter), Arial, Helvetica, sans-serif",
  },
  {
    value: "ibm-plex",
    label: "IBM Plex Sans",
    stack: "var(--font-ibm-plex), Arial, Helvetica, sans-serif",
  },
  {
    value: "source-sans",
    label: "Source Sans 3",
    stack: "var(--font-source-sans), Arial, Helvetica, sans-serif",
  },
  {
    value: "manrope",
    label: "Manrope",
    stack: "var(--font-manrope), Arial, Helvetica, sans-serif",
  },
  {
    value: "public-sans",
    label: "Public Sans",
    stack: "var(--font-public-sans), Arial, Helvetica, sans-serif",
  },
  {
    value: "instrument",
    label: "Instrument Sans",
    stack: "var(--font-instrument), Arial, Helvetica, sans-serif",
  },
  {
    value: "figtree",
    label: "Figtree",
    stack: "var(--font-figtree), Arial, Helvetica, sans-serif",
  },
  {
    value: "onest",
    label: "Onest",
    stack: "var(--font-onest), Arial, Helvetica, sans-serif",
  },
  {
    value: "atkinson",
    label: "Atkinson Hyperlegible",
    stack: "var(--font-atkinson), Arial, Helvetica, sans-serif",
  },
  {
    value: "lexend",
    label: "Lexend",
    stack: "var(--font-lexend), Arial, Helvetica, sans-serif",
  },
  {
    value: "source-serif",
    label: "Source Serif 4",
    stack: "var(--font-source-serif), Georgia, serif",
  },
  {
    value: "system",
    label: "System UI",
    stack: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
];

const STORAGE_KEY = "body-font-atkinson";
const DEFAULT_FONT = FONTS.find((font) => font.value === "atkinson") ?? FONTS[0];

function applyFont(stack: string) {
  document.documentElement.style.setProperty("--font-body", stack);
}

export default function FontSwitcher() {
  const [value, setValue] = useState(DEFAULT_FONT.value);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch {
      return;
    }
    const font = FONTS.find((option) => option.value === saved);
    if (font) {
      setValue(font.value);
      applyFont(font.stack);
    }
  }, []);

  return (
    <label className="flex items-center gap-2 text-xs text-[#52525b]">
      <span>Font</span>
      <select
        value={value}
        onChange={(event) => {
          const font =
            FONTS.find((option) => option.value === event.target.value) ??
            DEFAULT_FONT;
          setValue(font.value);
          applyFont(font.stack);
          try {
            localStorage.setItem(STORAGE_KEY, font.value);
          } catch {}
        }}
        className="min-h-8 rounded border border-[#d4d4d8] bg-white px-2 py-1 text-xs text-[#171717]"
      >
        {FONTS.map((font) => (
          <option key={font.value} value={font.value}>
            {font.label}
          </option>
        ))}
      </select>
    </label>
  );
}
