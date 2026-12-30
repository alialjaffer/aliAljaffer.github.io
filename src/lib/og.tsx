import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";

export const ogSize = { width: 1200, height: 630 };

const INK = "#e9e6f5";

const file = (name: string) => readFile(path.join(process.cwd(), "src/app/lamp/og", name));

/**
 * The picture that a shared link shows: the page under its lamp, at night.
 * Behind it is night.jpg, one frame of the home page's gradient at this size.
 */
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
  const [regular, bold, night] = await Promise.all([
    file("literata-400.ttf"),
    file("literata-600.ttf"),
    file("night.jpg"),
  ]);

  const card = new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "100%",
          height: "100%",
          padding: "0 90px 18px",
          backgroundImage: `url(data:image/jpeg;base64,${night.toString("base64")})`,
          color: INK,
          fontFamily: "Literata",
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", width: 3, height: 40, backgroundColor: INK }} />
        <svg width="136" height="106" viewBox="0 0 160 124">
          <circle cx="80" cy="62" r="17" fill="#45456b" />
          <path d="M72 0h16v10c30 4 50 24 52 52H20c2-28 22-48 52-52z" fill={INK} />
          <path d="M116 62v44" stroke={INK} strokeWidth="2" />
          <circle cx="116" cy="111" r="5" fill={INK} />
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
              color: "#bdbbdb",
            }}
          >
            {subtitle}
          </div>
        )}
        {meta && (
          <div style={{ display: "flex", marginTop: 18, fontSize: 24, color: "#bdbbdb" }}>
            {meta}
          </div>
        )}
        <div style={{ display: "flex", marginTop: "auto", fontSize: 24, color: "#22180a" }}>
          alialjaffer.com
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
  // With the grain, a PNG with all of its colors is almost twice as big.
  const small = await sharp(await card.arrayBuffer())
    .png({ palette: true, colors: 64, dither: 0, effort: 10 })
    .toBuffer();
  return new Response(new Uint8Array(small), { headers: { "Content-Type": "image/png" } });
}
