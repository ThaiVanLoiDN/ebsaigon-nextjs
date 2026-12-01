import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIES, getCategory } from "@/lib/categories";
import { CategoryListing, categoryMetadata } from "./listing";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/chuyen-muc/[slug]">): Promise<Metadata> {
  const category = getCategory((await params).slug);
  return category ? categoryMetadata(category, 1) : {};
}

export default async function CategoryPage({ params }: PageProps<"/chuyen-muc/[slug]">) {
  const category = getCategory((await params).slug);
  if (!category) notFound();
  return <CategoryListing category={category} page={1} />;
}
