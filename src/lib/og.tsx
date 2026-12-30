import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

const font = (weight: number) =>
  readFile(path.join(process.cwd(), "src/app/lamp/og", `literata-${weight}.ttf`));

/** The picture that a shared link shows: the page under its lamp. */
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
  const [regular, bold] = await Promise.all([font(400), font(600)]);

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "100%",
          height: "100%",
          padding: "0 90px 40px",
          background:
            "linear-gradient(#ffeeb5, #ffe08a 52%, #f8a653 76%, #c5667a 88%, #5f5593)",
          color: "#2e2608",
          fontFamily: "Literata",
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", width: 3, height: 56, backgroundColor: "#2e2608" }} />
        <svg width="136" height="106" viewBox="0 0 160 124">
          <circle cx="80" cy="62" r="17" fill="#fffdf4" />
          <path d="M72 0h16v10c30 4 50 24 52 52H20c2-28 22-48 52-52z" fill="#2e2608" />
          <path d="M116 62v44" stroke="#2e2608" strokeWidth="2" />
          <circle cx="116" cy="111" r="5" fill="#2e2608" />
        </svg>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: 18,
            fontWeight: 600,
            fontSize: title.length > 42 ? 50 : 72,
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            // On one line, this moves the text off the center.
            textWrap: title.length > 20 ? "balance" : "wrap",
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              display: "-webkit-box",
              WebkitBoxOrient: "vertical",
              WebkitLineClamp: subtitleLines,
              overflow: "hidden",
              marginTop: 18,
              fontSize: 28,
              lineHeight: 1.4,
              color: "#57461a",
            }}
          >
            {subtitle}
          </div>
        )}
        <div style={{ display: "flex", marginTop: "auto", fontSize: 24, color: "#fff8df" }}>
          {meta ?? "alialjaffer.com"}
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Literata", data: regular, weight: 400, style: "normal" },
        { name: "Literata", data: bold, weight: 600, style: "normal" },
      ],
    },
  );
}
