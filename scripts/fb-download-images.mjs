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
 * Images are stored at most MAX_SIDE px on their longest side (the post page shows them at
 * up to 800px, so this covers retina screens), plus thumb.webp of the first image for post
 * cards. Existing images larger than that are shrunk in place when the script runs again.
 * The site serves these files as-is from ImageKit (upload public/assets/img/blog/<slug>/ by
 * hand, keeping the layout), so their size is what visitors get. Posts already done whose
 * folder was removed after uploading are skipped.
 *
 * Needs ImageMagick (brew install imagemagick).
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
const MAX_SIDE = 1600;
const THUMB_SIDE = 720;
const QUALITY = "80";

const magick = (...args) => execFileSync("magick", args, { stdio: "pipe" });
// "1600x1600>" only shrinks; smaller images are left as they are.
const toWebp = (src, dest, side, quality = QUALITY) =>
  magick(src, "-auto-orient", "-resize", `${side}x${side}>`, "-strip", "-quality", quality, dest);
const longestSide = (file) =>
  Math.max(...String(magick("identify", "-format", "%w %h", file)).split(" ").map(Number));

let shrunk = 0;
let thumbs = 0;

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
  // Done earlier and its folder since moved to the image CDN (lib/site.ts IMAGE_CDN):
  // leave it alone; the Facebook links have expired anyway.
  if (post.localImages?.length === post.images.length && !existsSync(dir)) {
    skipped += post.images.length;
    continue;
  }
  mkdirSync(dir, { recursive: true });
  const local = [];

  for (const [j, url] of post.images.entries()) {
    const name = `${j + 1}.webp`;
    const dest = path.join(dir, name);
    if (existsSync(dest)) {
      if (longestSide(dest) > MAX_SIDE) {
        toWebp(dest, dest, MAX_SIDE);
        shrunk++;
      }
      skipped++;
      local.push(`${webRoot}/${post.slug}/${name}`);
      continue;
    }
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const src = path.join(tmp, `${post.slug}-${j}`);
      writeFileSync(src, Buffer.from(await res.arrayBuffer()));
      toWebp(src, dest, MAX_SIDE);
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

  // Small copy of the cover for post cards.
  const cover = path.join(dir, "1.webp");
  const thumb = path.join(dir, "thumb.webp");
  if (existsSync(cover) && !existsSync(thumb)) {
    toWebp(cover, thumb, THUMB_SIDE, "75");
    thumbs++;
  }
}

rmSync(tmp, { recursive: true, force: true });
writeFileSync(dataPath, JSON.stringify(posts, null, 2) + "\n");
console.log(
  `\nDone: ${saved} saved, ${skipped} already there (${shrunk} shrunk), ${thumbs} thumbs, ${failed} failed → ${dataPath}`,
);
if (failed) process.exitCode = 1;
