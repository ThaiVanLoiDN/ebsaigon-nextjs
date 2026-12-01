#!/usr/bin/env node
/*
 * Turn content/raw_posts/data.json (Facebook export) into content/posts/<slug>.md.
 *
 *   node scripts/fb-to-posts.mjs            # write posts that don't exist yet
 *   node scripts/fb-to-posts.mjs --force    # also overwrite existing generated posts
 *
 * Run scripts/fb-download-images.mjs first: it sets each post's `slug` and `localImages`.
 * The first image becomes `cover`; the rest go in the body. Posts without images use
 * the site thumbnail. Title, description and category are derived from the text; edit
 * the .md afterwards if needed (without --force your edits are never overwritten).
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dataPath = path.join(root, "content/raw_posts/data.json");
const outDir = path.join(root, "content/posts");
const FALLBACK_COVER = "/assets/img/thumbnail.webp";
// Same value as IMAGE_CDN in lib/site.ts. Images are downloaded to public/assets/img/blog/
// and uploaded there by hand (same folder layout) before the posts are deployed.
const IMAGE_CDN = "https://ik.imagekit.io/thaivanloidn";
const toCdn = (src) => src.replace(/^\/assets\/img\/blog\//, `${IMAGE_CDN}/blog/`);
const force = process.argv.includes("--force");

// Topics (visa, học bổng, luyện thi) win in that order when mentioned at all; otherwise
// the most-mentioned country; otherwise tin-tuc. Hashtag-only lines are not counted.
// `(?<!\p{L})…(?!\p{L})` is a word boundary that understands Vietnamese letters
// (\b would match "úc" inside "lúc").
const w = (s) => `(?<!\\p{L})(?:${s})(?!\\p{L})`;
const CATEGORY_RULES = [
  ["visa", new RegExp(`${w("vi\\.?\\s?sa")}|ds-?160|lãnh sự|phỏng vấn`, "giu")],
  ["hoc-bong", /học bổng|scholarship/giu],
  ["luyen-thi", new RegExp(`ielts|toefl|duolingo|${w("pte|sat")}`, "giu")],
  ["du-hoc-canada", /canada|🇨🇦|vancouver|toronto|alberta|ontario|brunswick/giu],
  ["du-hoc-uc", new RegExp(`${w("úc")}|australia|🇦🇺|melbourne|sydney|adelaide|brisbane`, "giu")],
  ["du-hoc-my", new RegExp(`${w("mỹ|usa?|u\\.s")}|🇺🇸|🇺🇲|hoa kỳ|summer ?camp`, "giu")],
];

const EMOJI = /[\p{Extended_Pictographic}\p{Regional_Indicator}\u{FE0F}\u{200D}\u{20E3}]/gu;
const HASHTAG_LINE = /^(\s*#[\p{L}\p{N}_]+\s*)+$/u;

const cleanLines = (text) =>
  (text || "")
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !HASHTAG_LINE.test(l));

const plain = (s) =>
  s
    .replace(EMOJI, " ")
    .replace(/[☆★♡♦️⭕✴❎👉]+/gu, " ")
    .replace(/#([\p{L}\p{N}_]+)/gu, "$1")
    .replace(/_/g, " ")
    .replace(/\s+/g, " ")
    .replace(/\s+([.,!?;:])/g, "$1")
    .trim();

const cut = (s, max) => {
  if (s.length <= max) return s;
  const short = s.slice(0, max);
  const at = short.lastIndexOf(" ");
  return `${(at > max * 0.6 ? short.slice(0, at) : short).replace(/[\s,.;:–-]+$/, "")}…`;
};

const vnDate = (iso) => {
  const t = Date.parse(iso);
  if (!t) return "";
  return new Date(t + 7 * 3600 * 1000).toISOString().slice(0, 10); // Asia/Ho_Chi_Minh
};

const makeTitle = (lines, date) => {
  const text = plain(lines.join(" "));
  if (!text) return `Hình ảnh hoạt động EBS ngày ${date.split("-").reverse().join("/")}`;
  // Facebook posts often open with a headline line.
  const first = plain(lines[0]).replace(/[.:]$/, "");
  if (first.length >= 15 && first.length <= 100) return first;
  // First sentence, if it is a reasonable length.
  const m = text.match(/^(.{20,110}?[.!?])(\s|$)/);
  return cut(m ? m[1].replace(/[.]$/, "") : text, 90);
};

const makeDescription = (lines, title) => {
  const text = plain(lines.join(" "));
  return cut(text || title, 160);
};

const TOPICS = new Set(["visa", "hoc-bong", "luyen-thi"]);
const category = (text) => {
  let best = "tin-tuc";
  let max = 0;
  for (const [slug, re] of CATEGORY_RULES) {
    const n = (text.match(re) || []).length;
    if (TOPICS.has(slug) && n) return slug;
    if (n > max) [best, max] = [slug, n];
  }
  return best;
};

// Markdown-safe paragraph: Facebook text is plain, so escape what marked would interpret.
const mdEscape = (line) =>
  line
    .replace(/([\\`*_[\]<>])/g, "\\$1")
    .replace(/^(#+)/, "\\$1")
    .replace(/^(\d+)\.(\s)/, "$1\\.$2")
    .replace(/^([-+])(\s)/, "\\$1$2");

const yaml = (s) => JSON.stringify(s); // JSON strings are valid YAML double-quoted strings

const posts = JSON.parse(readFileSync(dataPath, "utf8"));
mkdirSync(outDir, { recursive: true });

let written = 0;
let skipped = 0;
const counts = {};
for (const p of posts) {
  const date = vnDate(p.time);
  if (!date) {
    console.warn(`! no date, skipped: ${p.id} ${p.url}`);
    continue;
  }
  const slug = p.slug || `bai-viet-${p.id}`;
  const file = path.join(outDir, `${slug}.md`);
  if (existsSync(file) && !force) {
    skipped++;
    continue;
  }

  const lines = cleanLines(p.content);
  const images = (p.localImages || []).map(toCdn);
  const title = makeTitle(lines, date);
  const cat = category(lines.join("\n"));
  counts[cat] = (counts[cat] || 0) + 1;

  const body = [
    ...lines.map(mdEscape),
    ...images.slice(1).map((src, i) => `![${title.replace(/[[\]]/g, "")} - ảnh ${i + 2}](${src})`),
  ].join("\n\n");

  const front = [
    "---",
    `title: ${yaml(title)}`,
    `description: ${yaml(makeDescription(lines, title))}`,
    `date: ${date}`,
    `category: ${cat}`,
    `cover: ${images[0] || FALLBACK_COVER}`,
    `source: ${yaml(p.url || "")}`,
    `fbId: ${yaml(p.id || "")}`,
    "---",
  ].join("\n");

  writeFileSync(file, `${front}\n\n${body}\n`);
  written++;
}

console.log(`${written} written, ${skipped} already there → ${outDir}`);
console.log("categories:", counts);
