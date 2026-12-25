import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import brand from "@/brand/brand.json";

export const ogSize = { width: 1200, height: 630 };

const load = (...parts: string[]) => readFile(path.join(process.cwd(), ...parts));

export async function brandCard({
  title,
  subtitle,
  meta,
  subtitleLines = 2,
}: {
  title: string;
  subtitle?: string;
  meta?: string;
  subtitleLines?: number;
}) {
  const [display, text, code] = await Promise.all([
    load("src/brand/og/display.ttf"),
    load("src/brand/og/text.ttf"),
    load("src/brand/og/code.ttf"),
  ]);
  const c = brand.light;

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: 64,
          backgroundColor: c.paper,
          color: c.ink,
          fontFamily: "Text",
        }}
      >
        <div style={{ display: "flex", fontFamily: "Code", fontSize: 24, color: c.accent_ink }}>
          alialjaffer.com
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontFamily: "Display", fontSize: title.length > 42 ? 58 : 76, lineHeight: 1.1, letterSpacing: "-0.02em", color: c.ink_strong }}>
            {title}
          </div>
          {subtitle && (
            <div
              style={{
                display: "-webkit-box",
                WebkitBoxOrient: "vertical",
                WebkitLineClamp: subtitleLines,
                overflow: "hidden",
                fontSize: 28,
                lineHeight: 1.4,
                color: c.ink_soft,
              }}
            >
              {subtitle}
            </div>
          )}
          {meta && (
            <div style={{ display: "flex", fontFamily: "Code", fontSize: 22, color: c.ink_soft }}>{meta}</div>
          )}
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Display", data: display, weight: brand.type.heading_weight as 700, style: "normal" },
        { name: "Text", data: text, weight: 400, style: "normal" },
        { name: "Code", data: code, weight: 400, style: "normal" },
      ],
    },
  );
}
