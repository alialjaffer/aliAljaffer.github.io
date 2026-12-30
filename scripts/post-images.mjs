// Usage: npm run images. Every build runs it too, so new images need no extra step.
// Encodes page-sized AVIFs for the images of the posts and the stills of their
// videos, and writes down the size of each, so that the page keeps their place.
// It skips the ones it has. To make one again, delete its files first.
import { existsSync } from "node:fs";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ASSETS = "https://assets.alialjaffer.com/images/";
const IMAGE = /(?:https:\/\/(?:assets\.alialjaffer\.com|raw\.githubusercontent\.com)[\w./-]*)?\/[\w./-]+\.(?:png|jpe?g|webp|svg)/g;
const VIDEO = /youtube(?:-nocookie)?\.com\/embed\/([\w-]+)/g;
// Small tiles, phones and plain screens, and twice the 812px article column.
const WIDTHS = [540, 1080, 1624];
const MIN_SAVING_BYTES = 10_000;
const CONCURRENCY = 4;

const dataDir = "src/data";
const outDir = "public/post-images";
const manifestPath = "src/data/post-images.json";

async function readPosts() {
  const posts = (await readdir(dataDir)).filter(
    (file) => file.endsWith(".md") && file !== "template.md",
  );
  return Promise.all(posts.map((file) => readFile(path.join(dataDir, file), "utf8")));
}

const matches = (texts, pattern, group = 0) =>
  [...new Set(texts.flatMap((text) => [...text.matchAll(pattern)].map((m) => m[group])))].sort();

async function download(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  return Buffer.from(await response.arrayBuffer());
}

const readImage = (url) =>
  url.startsWith("https://") ? download(url) : readFile(path.join("public", url));

/** The large still is missing for some videos. */
const readStill = (id) =>
  download(`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`).catch(() =>
    download(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`),
  );

/** Search engines want to know when a video came out. */
const readUpload = async (id) =>
  String(
    await download(`https://www.youtube.com/watch?v=${id}`).catch(() => ""),
  ).match(/"uploadDate":"([^"]+)"/)?.[1];

/** Without an entry the page shows the original, so one bad image never stops a build. */
const orWarn = (key, job) => () =>
  job().catch((error) => {
    console.warn(`${key}: not converted, the page will use the original. ${error.message}`);
    return null;
  });

async function encode(key, name, original) {
  const { autoOrient, format, pages = 1 } = await sharp(original).metadata();
  const { width, height } = autoOrient;
  const entry = { width, height, variants: [] };
  if (format === "svg" || pages > 1) return [key, entry];

  const widths = WIDTHS.filter((w) => w < width);
  if (widths.length < WIDTHS.length) widths.push(width);
  for (const w of widths) {
    const encoded = await sharp(original)
      .rotate()
      .resize({ width: w })
      .avif({ quality: 60, effort: 4, chromaSubsampling: "4:4:4" })
      .toBuffer();
    if (original.length - encoded.length < MIN_SAVING_BYTES) continue;
    const file = `${name}${w === widths.at(-1) ? "" : `-${w}`}.avif`;
    const target = path.join(outDir, file);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, encoded);
    entry.variants.push({ src: `/post-images/${file}`, width: w });
    console.log(`${key} ${w}: ${original.length} -> ${encoded.length}`);
  }
  return [key, entry];
}

const nameOf = (url) =>
  url.replace(ASSETS, "").replace(/^https:\/\/[^/]+/, "").replace(/^\//, "").replace(/\.\w+$/, "");

const known = JSON.parse(await readFile(manifestPath, "utf8").catch(() => "{}"));
const isDone = (key) =>
  known[key]?.variants.every(({ src }) => existsSync(path.join("public", src)));

const texts = await readPosts();
const images = matches(texts, IMAGE).filter(
  (url) => url.startsWith("https://") || existsSync(path.join("public", url)),
);
const videos = matches(texts, VIDEO, 1);

const jobs = [
  ...images.map((url) =>
    orWarn(url, async () =>
      isDone(url) ? [url, known[url]] : encode(url, nameOf(url), await readImage(url)),
    ),
  ),
  ...videos.map((id) =>
    orWarn(id, async () => {
      if (isDone(id)) return [id, known[id]];
      const [, still] = await encode(id, `videos/${id}`, await readStill(id));
      return [id, { ...still, uploaded: await readUpload(id) }];
    }),
  ),
];
const entries = [];
for (let i = 0; i < jobs.length; i += CONCURRENCY) {
  entries.push(...(await Promise.all(jobs.slice(i, i + CONCURRENCY).map((job) => job()))));
}
await writeFile(manifestPath, JSON.stringify(Object.fromEntries(entries.filter(Boolean)), null, 2) + "\n");
