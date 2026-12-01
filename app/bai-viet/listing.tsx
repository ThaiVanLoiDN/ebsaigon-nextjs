import type { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";
import PageTitle from "../components/PageTitle";
import PostListing from "../components/PostListing";

// Shared by /bai-viet (page 1) and /bai-viet/trang/[page].

const DESCRIPTION =
  "Kinh nghiệm du học Mỹ, Canada, Úc, săn học bổng, luyện thi IELTS - TOEFL - PTE và chuẩn bị visa từ đội ngũ EBS Sài Gòn.";

const titleFor = (page: number) => (page > 1 ? `Bài viết - Trang ${page}` : "Bài viết");

export function blogMetadata(page: number): Metadata {
  const url = page > 1 ? `/bai-viet/trang/${page}` : "/bai-viet";
  return {
    title: titleFor(page),
    description: DESCRIPTION,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "vi_VN",
      siteName: "EBS Sài Gòn",
      url,
      title: `${titleFor(page)} | EBS Sài Gòn`,
      description: DESCRIPTION,
      images: ["/assets/img/thumbnail.png"],
    },
  };
}

export function BlogListing({ page }: { page: number }) {
  return (
    <main>
      <PageTitle
        title={titleFor(page)}
        description={DESCRIPTION}
        crumbs={[{ href: "/", label: "Trang chủ" }, { label: "Bài viết" }]}
      />
      <PostListing posts={getAllPosts()} page={page} base="/bai-viet" />
    </main>
  );
}
