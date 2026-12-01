import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { CATEGORIES, getCategory, type Category } from "./categories";

const POSTS_DIR = path.join(process.cwd(), "content/posts");

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  category: Category;
  cover: string;
  thumb: string; // small cover for post cards; falls back to cover
  html: string;
};

// …/blog/<slug>/1.webp -> …/blog/<slug>/thumb.webp. Every blog folder has a thumb.webp
// (scripts/fb-download-images.mjs makes it); other covers, like the site thumbnail, are
// used as they are.
function thumbFor(cover: string) {
  return /\/blog\/[^/]+\/[^/]+\.webp$/.test(cover)
    ? cover.replace(/\/[^/]+$/, "/thumb.webp")
    : cover;
}

function loadPosts(): Post[] {
  // Synchronous reads keep every page prerenderable with Cache Components.
  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md"));

  const posts = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const { data, content } = matter(
      fs.readFileSync(path.join(POSTS_DIR, file), "utf8"),
    );

    for (const key of ["title", "description", "date", "category", "cover"]) {
      if (!data[key]) throw new Error(`content/posts/${file}: missing "${key}"`);
    }
    const category = getCategory(data.category);
    if (!category) {
      throw new Error(
        `content/posts/${file}: unknown category "${data.category}" (see lib/categories.ts)`,
      );
    }

    return {
      slug,
      title: data.title,
      description: data.description,
      // gray-matter turns unquoted dates into Date objects
      date:
        data.date instanceof Date
          ? data.date.toISOString().slice(0, 10)
          : String(data.date),
      category,
      cover: data.cover,
      thumb: thumbFor(data.cover),
      html: marked.parse(content, { async: false }),
    };
  });

  return posts.sort((a, b) => b.date.localeCompare(a.date));
}

const ALL_POSTS = loadPosts();

export function getAllPosts() {
  return ALL_POSTS;
}

export function getLatestPosts(count: number) {
  return ALL_POSTS.slice(0, count);
}

export function getPost(slug: string) {
  return ALL_POSTS.find((p) => p.slug === slug);
}

// Categories that have at least one post; empty ones stay out of menus and the sitemap.
export function getUsedCategories() {
  return CATEGORIES.filter((c) => ALL_POSTS.some((p) => p.category.slug === c.slug));
}

export function getPostsByCategory(slug: string) {
  return ALL_POSTS.filter((p) => p.category.slug === slug);
}

export function getRelatedPosts(post: Post, count: number) {
  const sameCategory = ALL_POSTS.filter(
    (p) => p.slug !== post.slug && p.category.slug === post.category.slug,
  );
  const others = ALL_POSTS.filter(
    (p) => p.slug !== post.slug && p.category.slug !== post.category.slug,
  );
  return [...sameCategory, ...others].slice(0, count);
}

// ---------- pagination ----------
// Page 1 lives at the listing's own URL, page n at `${base}/trang/${n}`.

export const PAGE_SIZE = 12;

export function pageCount(posts: Post[]) {
  return Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
}

export function paginate(posts: Post[], page: number) {
  return posts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
}

export function pageHref(base: string, page: number) {
  return page <= 1 ? base : `${base}/trang/${page}`;
}

// "2" -> 2; anything else (0, "abc", "02", past the end) -> null so the page can 404.
export function parsePage(raw: string, total: number) {
  if (!/^[1-9]\d*$/.test(raw)) return null;
  const n = Number(raw);
  return n <= total ? n : null;
}

export function formatDate(date: string) {
  const [y, m, d] = date.split("-");
  return `${d}/${m}/${y}`;
}
