#!/usr/bin/env node
/*
 * Merge one or more fresh exports into content/raw_posts/data.json, dropping duplicates.
 *
 *   node scripts/fb-merge-posts.mjs ~/Downloads/data-new.json ~/Downloads/data.json
 *   node scripts/fb-merge-posts.mjs --into other/data.json a.json b.json
 *
 * Two entries are the same post when they share an id (Facebook's post_id, stable across
 * runs), or a url, or — for entries without an id — the same text and day. New posts are
 * added; for posts already there the text, time and image links are refreshed, but `slug`
 * and `localImages` are kept. Result is sorted newest first.
 * Then run  node scripts/fb-download-images.mjs
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
let dataPath = path.join(root, "content/raw_posts/data.json");
const intoAt = args.indexOf("--into");
if (intoAt !== -1) {
  dataPath = path.resolve(args[intoAt + 1]);
  args.splice(intoAt, 2);
}
if (!args.length) {
  console.error("Usage: node scripts/fb-merge-posts.mjs [--into data.json] <new.json>...");
  process.exit(1);
}

// Exports can carry stories from other profiles; keep only this page's (and handle-less
// links such as /photo/?fbid=…, /reel/…).
let page = "dayielts";
const pageAt = args.indexOf("--page");
if (pageAt !== -1) {
  page = args[pageAt + 1].toLowerCase();
  args.splice(pageAt, 2);
}
const isThisPage = (p) => {
  // Entries without an id were read from the page's own rendered feed: always keep them.
  if (!p.url || !p.id) return true;
  try {
    const first = new URL(p.url).pathname.split("/")[1]?.toLowerCase();
    return first === page || ["photo", "photo.php", "watch", "reel", "permalink.php"].includes(first);
  } catch {
    return true;
  }
};

const current = existsSync(dataPath) ? JSON.parse(readFileSync(dataPath, "utf8")) : [];
const norm = (s) => (s || "").replace(/\s+/g, " ").trim();
const day = (t) => (Date.parse(t) ? new Date(t).toISOString().slice(0, 10) : "");

const find = (p) =>
  current.find((c) => {
    if (p.id && c.id) return p.id === c.id;
    if (p.url && c.url === p.url) return true;
    return norm(p.content).length >= 20 && norm(c.content) === norm(p.content) && day(c.time) === day(p.time);
  });

const before = current.length;
let added = 0;
let dupes = 0;
for (const file of args) {
  const incoming = JSON.parse(readFileSync(path.resolve(file), "utf8"));
  let fileAdded = 0;
  for (const p of incoming) {
    if (!p.id && !p.url) {
      // DOM entries without a post link are chat bubbles or widgets, not posts.
      console.log(`- skipped (no id/url): ${norm(p.content).slice(0, 50)}`);
      continue;
    }
    if (!isThisPage(p)) {
      console.log(`- skipped (other profile): ${p.url}`);
      continue;
    }
    const c = find(p);
    if (!c) {
      current.push(p);
      added++;
      fileAdded++;
      console.log(`+ ${p.time}  ${norm(p.content).slice(0, 60)}`);
      continue;
    }
    dupes++;
    // Keep the richer text; refresh image links (old fbcdn links expire).
    if (norm(p.content).length > norm(c.content).length) c.content = p.content;
    if (p.images?.length >= (c.images?.length || 0)) c.images = p.images;
    if (p.time && !Date.parse(c.time)) c.time = p.time;
    c.url ||= p.url;
    c.id ||= p.id;
  }
  console.log(`${file}: ${incoming.length} posts, ${fileAdded} new`);
}

current.sort((a, b) => (Date.parse(b.time) || 0) - (Date.parse(a.time) || 0));
writeFileSync(dataPath, JSON.stringify(current, null, 2) + "\n");
console.log(
  `\n${before} → ${current.length} posts (${added} added, ${dupes} duplicates skipped) in ${dataPath}`,
);
