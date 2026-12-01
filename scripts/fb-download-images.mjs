#!/usr/bin/env node
/*
 * Download the Facebook images listed in data.json into public/ as webp.
 *
 *   node scripts/fb-download-images.mjs [content/raw_posts/data.json]
 *
 * For each post: picks a slug from the first line of its text (or reuses `slug`),
 * saves images to public/assets/img/blog/<slug>/<n>.webp, and writes `slug` and
 * `localImages` back into data.json. Files that already exist are skipped, so it
 * is safe to run again. Run it right after exporting: fbcdn links expire.
 *
 * Needs `cwebp` (brew install webp).
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dataPath = path.resolve(process.argv[2] || path.join(root, "content/raw_posts/data.json"));
const outRoot = path.join(root, "public/assets/img/blog");
const webRoot = "/assets/img/blog";
const MAX_WORDS = 8;

const slugify = (text) =>
  text
    .split("\n")
    .map((l) => l.trim())
    .find((l) => l.length > 0)
    ?.normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .slice(0, MAX_WORDS)
    .join("-") || "";

const posts = JSON.parse(readFileSync(dataPath, "utf8"));
const used = new Set(posts.map((p) => p.slug).filter(Boolean));
const tmp = path.join(tmpdir(), `fb-img-${process.pid}`);
mkdirSync(tmp, { recursive: true });

let saved = 0;
let skipped = 0;
let failed = 0;

for (const [i, post] of posts.entries()) {
  if (!post.images?.length) continue;

  if (!post.slug) {
    const base = slugify(post.content || "") || `post-${post.id || i + 1}`;
    let slug = base;
    for (let n = 2; used.has(slug); n++) slug = `${base}-${n}`;
    used.add(slug);
    post.slug = slug;
  }

  const dir = path.join(outRoot, post.slug);
  mkdirSync(dir, { recursive: true });
  const local = [];

  for (const [j, url] of post.images.entries()) {
    const name = `${j + 1}.webp`;
    const dest = path.join(dir, name);
    if (existsSync(dest)) {
      skipped++;
      local.push(`${webRoot}/${post.slug}/${name}`);
      continue;
    }
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const src = path.join(tmp, `${post.slug}-${j}`);
      writeFileSync(src, Buffer.from(await res.arrayBuffer()));
      try {
        execFileSync("cwebp", ["-quiet", "-q", "80", src, "-o", dest], { stdio: "pipe" });
      } catch {
        // cwebp reads only jpg/png/tiff/webp; some links serve avif/gif.
        execFileSync("magick", [src, "-quality", "80", dest], { stdio: "pipe" });
      }
      rmSync(src);
      local.push(`${webRoot}/${post.slug}/${name}`);
      saved++;
      console.log(`✓ ${post.slug}/${name}`);
    } catch (err) {
      failed++;
      console.warn(`✗ ${post.slug}/${name}: ${err.message}`);
    }
  }

  post.localImages = local;
}

rmSync(tmp, { recursive: true, force: true });
writeFileSync(dataPath, JSON.stringify(posts, null, 2) + "\n");
console.log(`\nDone: ${saved} saved, ${skipped} already there, ${failed} failed → ${dataPath}`);
if (failed) process.exitCode = 1;
