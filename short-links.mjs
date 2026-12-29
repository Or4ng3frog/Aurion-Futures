import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const CODES = { facebook: "fb", linkedin: "li", x: "x", instagram: "ig", tiktok: "tiktok" };
/**
 * Every tracked link in our posts gets a short address on this site, for example /fb/start.
 * AION writes the short one into the post, the tracking happens here. New packages need no extra work.
 */
export function shortLinks(host, folder = "public/social") {
  const found = new Map();
  if (!existsSync(folder)) return [];
  for (const dir of readdirSync(folder)) {
    const file = join(folder, dir, "paket.json");
    if (!existsSync(file)) continue;
    for (const post of JSON.parse(readFileSync(file, "utf8")).posts) {
      for (const [raw] of Object.values(post.copy).join("\n").matchAll(/https:\/\/[^\s"<>]+/g)) {
        const url = new URL(raw), q = url.searchParams, code = CODES[q.get("utm_source")], slug = q.get("utm_content") || q.get("utm_campaign");
        if (url.hostname.replace(/^www\./, "") !== host || !code || !/^[a-z0-9-]+$/.test(slug ?? "")) continue;
        const source = `/${code}/${slug}`, destination = url.pathname + url.search + url.hash;
        if (found.has(source) && found.get(source) !== destination) throw new Error(`Kurzlink doppelt vergeben: ${source}`);
        found.set(source, destination);
      }
    }
  }
  return [...found].map(([source, destination]) => ({ source, destination, permanent: false }));
}
