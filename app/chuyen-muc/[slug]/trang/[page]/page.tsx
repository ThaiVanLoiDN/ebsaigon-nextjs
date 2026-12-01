import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { CATEGORIES, getCategory } from "@/lib/categories";
import { getPostsByCategory, pageCount, parsePage } from "@/lib/posts";
import { CategoryListing, categoryMetadata } from "../../listing";

// Pages 2..n of every category; page 1 is /chuyen-muc/[slug] itself.
export function generateStaticParams() {
  const params = CATEGORIES.flatMap((c) => {
    const total = pageCount(getPostsByCategory(c.slug));
    return Array.from({ length: total - 1 }, (_, i) => ({ slug: c.slug, page: String(i + 2) }));
  });
  // Cache Components needs at least one param; that one 404s if no category has page 2.
  return params.length ? params : [{ slug: CATEGORIES[0].slug, page: "2" }];
}

async function resolve(params: PageProps<"/chuyen-muc/[slug]/trang/[page]">["params"]) {
  const { slug, page: raw } = await params;
  const category = getCategory(slug);
  if (!category) return null;
  const page = parsePage(raw, pageCount(getPostsByCategory(category.slug)));
  return page ? { category, page } : null;
}

export async function generateMetadata({
  params,
}: PageProps<"/chuyen-muc/[slug]/trang/[page]">): Promise<Metadata> {
  const found = await resolve(params);
  return found ? categoryMetadata(found.category, found.page) : {};
}

export default async function CategoryPagedPage({
  params,
}: PageProps<"/chuyen-muc/[slug]/trang/[page]">) {
  const found = await resolve(params);
  if (!found) notFound();
  if (found.page === 1) permanentRedirect(`/chuyen-muc/${found.category.slug}`);
  return <CategoryListing category={found.category} page={found.page} />;
}
