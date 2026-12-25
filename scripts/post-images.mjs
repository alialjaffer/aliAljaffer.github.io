// Usage: npm run images
// Encodes a page-sized AVIF for every post image that is served as a larger PNG or JPEG.
import { existsSync } from "node:fs";
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ASSETS = "https://assets.alialjaffer.com/images/";
const IMAGE = /(?:https:\/\/assets\.alialjaffer\.com\/images)?\/[\w./-]+\.(?:png|jpe?g)/g;
// Twice the 812px article column.
const MAX_WIDTH = 1624;
const MIN_SAVING_BYTES = 10_000;
const CONCURRENCY = 4;

const dataDir = "src/data";
const outDir = "public/post-images";
const manifestPath = "src/data/post-images.json";

async function findImages() {
  const posts = (await readdir(dataDir)).filter(
    (file) => file.endsWith(".md") && file !== "template.md",
  );
  const texts = await Promise.all(
    posts.map((file) => readFile(path.join(dataDir, file), "utf8")),
  );
  const urls = new Set(texts.flatMap((text) => text.match(IMAGE) ?? []));
  return [...urls]
    .filter((url) => url.startsWith(ASSETS) || existsSync(path.join("public", url)))
    .sort();
}

async function readImage(url) {
  if (!url.startsWith(ASSETS)) return readFile(path.join("public", url));
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  return Buffer.from(await response.arrayBuffer());
}

async function encode(url) {
  const original = await readImage(url);
  const encoded = await sharp(original)
    .rotate()
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .avif({ quality: 60, effort: 6, chromaSubsampling: "4:4:4" })
    .toBuffer();
  if (original.length - encoded.length < MIN_SAVING_BYTES) return null;
  const name = url.replace(ASSETS, "").replace(/^\//, "").replace(/\.\w+$/, ".avif");
  const target = path.join(outDir, name);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, encoded);
  console.log(`${url}: ${original.length} -> ${encoded.length}`);
  return [url, `/post-images/${name}`];
}

const images = await findImages();
await rm(outDir, { recursive: true, force: true });
const entries = [];
for (let i = 0; i < images.length; i += CONCURRENCY) {
  entries.push(...(await Promise.all(images.slice(i, i + CONCURRENCY).map(encode))));
}
const manifest = Object.fromEntries(entries.filter(Boolean));
await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
