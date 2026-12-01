import type { MetadataRoute } from "next";
import {
  getAllPosts,
  getPostsByCategory,
  getUsedCategories,
  pageCount,
  pageHref,
} from "@/lib/posts";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  return [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/lien-he`, changeFrequency: "yearly", priority: 0.5 },
    {
      url: `${SITE_URL}/bai-viet`,
      lastModified: posts[0]?.date,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...getUsedCategories().map((c) => ({
      url: `${SITE_URL}/chuyen-muc/${c.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    // Listing pages 2..n (page 1 is the listing URL above).
    ...[
      { base: "/bai-viet", items: posts },
      ...getUsedCategories().map((c) => ({
        base: `/chuyen-muc/${c.slug}`,
        items: getPostsByCategory(c.slug),
      })),
    ].flatMap(({ base, items }) =>
      Array.from({ length: pageCount(items) - 1 }, (_, i) => ({
        url: `${SITE_URL}${pageHref(base, i + 2)}`,
        changeFrequency: "weekly" as const,
        priority: 0.4,
      })),
    ),
    ...posts.map((p) => ({
      url: `${SITE_URL}/bai-viet/${p.slug}`,
      lastModified: p.date,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
