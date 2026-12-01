import type { Metadata } from "next";
import type { Category } from "@/lib/categories";
import { getPostsByCategory } from "@/lib/posts";
import PageTitle from "../../components/PageTitle";
import PostListing from "../../components/PostListing";

// Shared by /chuyen-muc/[slug] (page 1) and /chuyen-muc/[slug]/trang/[page].

const titleFor = (category: Category, page: number) =>
  page > 1 ? `${category.name} - Trang ${page}` : category.name;

export function categoryMetadata(category: Category, page: number): Metadata {
  const base = `/chuyen-muc/${category.slug}`;
  const url = page > 1 ? `${base}/trang/${page}` : base;
  return {
    title: titleFor(category, page),
    description: category.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "vi_VN",
      siteName: "EBS Sài Gòn",
      url,
      title: `${titleFor(category, page)} | EBS Sài Gòn`,
      description: category.description,
      images: ["/assets/img/thumbnail.png"],
    },
  };
}

export function CategoryListing({ category, page }: { category: Category; page: number }) {
  return (
    <main>
      <PageTitle
        title={titleFor(category, page)}
        description={category.description}
        crumbs={[
          { href: "/", label: "Trang chủ" },
          { href: "/bai-viet", label: "Bài viết" },
          { label: category.name },
        ]}
      />
      <PostListing
        posts={getPostsByCategory(category.slug)}
        page={page}
        base={`/chuyen-muc/${category.slug}`}
        activeCategory={category.slug}
      />
    </main>
  );
}
