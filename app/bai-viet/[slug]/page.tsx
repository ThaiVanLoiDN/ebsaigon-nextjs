import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BsCalendar3, BsTelephone } from "react-icons/bs";
import { formatDate, getAllPosts, getPost, getRelatedPosts } from "@/lib/posts";
import { CONTACT, SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";
import PageTitle from "../../components/PageTitle";
import PostCard from "../../components/PostCard";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/bai-viet/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const url = `/bai-viet/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: "vi_VN",
      siteName: SITE_NAME,
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      section: post.category.name,
      images: [{ url: post.cover, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [post.cover],
    },
  };
}

export default async function PostPage({ params }: PageProps<"/bai-viet/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const related = getRelatedPosts(post, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    image: absoluteUrl(post.cover),
    articleSection: post.category.name,
    inLanguage: "vi",
    mainEntityOfPage: `${SITE_URL}/bai-viet/${post.slug}`,
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageTitle
        narrow
        title={post.title}
        crumbs={[
          { href: "/", label: "Trang chủ" },
          { href: "/bai-viet", label: "Bài viết" },
          { href: `/chuyen-muc/${post.category.slug}`, label: post.category.name },
        ]}
      />

      <article className="py-[60px]">
        <div className="container-bs">
          <div className="mx-auto max-w-[800px]">
            <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
              <Link
                href={`/chuyen-muc/${post.category.slug}`}
                className="rounded-full bg-accent/12 px-3.5 py-1 font-semibold text-accent transition-colors hover:bg-accent hover:text-white"
              >
                {post.category.name}
              </Link>
              <span className="flex items-center gap-1.5 text-default/60">
                <BsCalendar3 aria-hidden="true" />
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </span>
            </div>

            <div className="relative mb-10 aspect-[3/2] overflow-hidden rounded-2xl shadow-[0_15px_40px_rgb(57_71_87/0.15)]">
              <Image
                src={post.cover}
                alt={post.title}
                fill
                preload
                sizes="(min-width: 840px) 800px, 100vw"
                className="object-cover"
              />
            </div>

            <div
              className="prose max-w-none prose-lg text-default prose-headings:font-heading prose-headings:text-heading prose-h2:mt-10 prose-h2:text-[1.6rem] prose-a:text-accent prose-blockquote:rounded-r-lg prose-blockquote:border-accent prose-blockquote:bg-light prose-blockquote:py-1 prose-blockquote:font-normal prose-blockquote:not-italic [&_blockquote_p]:before:content-none [&_blockquote_p]:after:content-none prose-strong:text-heading prose-li:marker:text-accent prose-hr:border-default/15"
              dangerouslySetInnerHTML={{ __html: post.html }}
            />

            <aside className="mt-12 flex flex-col items-start gap-5 rounded-2xl bg-heading p-7 text-white sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-heading text-xl font-bold">
                  Cần tư vấn cho hồ sơ của bạn?
                </p>
                <p className="mt-1 text-white/75">
                  Đội ngũ EBS sẵn sàng lên lộ trình 1:1 cho riêng bạn.
                </p>
              </div>
              <a
                href={CONTACT.phoneHref}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-accent px-6 py-3 font-semibold transition-colors hover:bg-[#a6303d]"
              >
                <BsTelephone aria-hidden="true" /> {CONTACT.phone}
              </a>
            </aside>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-light py-[60px]">
          <div className="container-bs">
            <h2 className="mb-8 font-heading text-[1.75rem] font-bold text-heading">
              Bài viết liên quan
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
