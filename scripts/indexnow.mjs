// Tells Bing and the other IndexNow search engines which pages changed, so that
// they come sooner. Every deploy runs it for the articles in the push.
// Usage: node scripts/indexnow.mjs --all | [--dry-run] src/data/<article>.md …
import path from "node:path";

const SITE = "https://alialjaffer.com";
// Not a secret: search engines read it at /<key>.txt to see that the site sent this.
const KEY = "1f5634cc36bdfee0c0601f1d74e421d6";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const files = args.filter((arg) => !arg.startsWith("--"));

const request = async (url, options) => {
  const response = await fetch(url, { signal: AbortSignal.timeout(30_000), ...options });
  if (!response.ok) {
    throw new Error(`${url}: HTTP ${response.status} ${await response.text()}`);
  }
  return response;
};

async function allPages() {
  const sitemap = await (await request(`${SITE}/sitemap.xml`)).text();
  return [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
}

const changedPages = () => {
  const articles = files
    .filter((file) => file.endsWith(".md") && !file.endsWith("template.md"))
    .map((file) => `${SITE}/article/${path.basename(file, ".md")}/`);
  // The lists show the title and the date of each article.
  return articles.length ? [`${SITE}/`, `${SITE}/archive/`, ...articles] : [];
};

const urlList = args.includes("--all") ? await allPages() : changedPages();
if (!urlList.length) {
  console.log("No article changed, nothing to send.");
} else if (dryRun) {
  console.log(urlList.join("\n"));
} else {
  const response = await request("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(SITE).host, key: KEY, urlList }),
  });
  console.log(`Sent ${urlList.length} pages: HTTP ${response.status}`);
}
