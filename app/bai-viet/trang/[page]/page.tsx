import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { getAllPosts, pageCount, parsePage } from "@/lib/posts";
import { BlogListing, blogMetadata } from "../../listing";

// Every page from 2 on is prerendered; page 1 is /bai-viet itself.
export function generateStaticParams() {
  const total = pageCount(getAllPosts());
  // Cache Components needs at least one param; "2" 404s when there is only one page.
  return Array.from({ length: Math.max(1, total - 1) }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({
  params,
}: PageProps<"/bai-viet/trang/[page]">): Promise<Metadata> {
  const page = parsePage((await params).page, pageCount(getAllPosts()));
  return page ? blogMetadata(page) : {};
}

export default async function BlogPagedPage({ params }: PageProps<"/bai-viet/trang/[page]">) {
  const page = parsePage((await params).page, pageCount(getAllPosts()));
  if (!page) notFound();
  if (page === 1) permanentRedirect("/bai-viet");
  return <BlogListing page={page} />;
}
