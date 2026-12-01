import Image from "next/image";
import Link from "next/link";
import { BsArrowRight, BsCalendar3 } from "react-icons/bs";
import { formatDate, type Post } from "@/lib/posts";

export default function PostCard({ post }: { post: Post }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[14px] border border-default/10 bg-white transition-all duration-300 hover:-translate-y-2 hover:border-accent/40 hover:shadow-[0_12px_35px_rgb(57_71_87/0.12)]">
      <div className="relative h-[200px] overflow-hidden">
        <Image
          src={post.cover}
          alt={post.title}
          fill
          sizes="(min-width: 992px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.08]"
        />
      </div>
      <div className="flex flex-1 flex-col px-5 py-[22px]">
        <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.72rem] font-bold tracking-[1px] uppercase">
          {/* z-10 keeps the category link clickable above the card-wide link */}
          <Link
            href={`/chuyen-muc/${post.category.slug}`}
            className="relative z-10 text-accent hover:underline"
          >
            {post.category.name}
          </Link>
          <span className="flex items-center gap-1 font-medium tracking-normal text-default/55 normal-case">
            <BsCalendar3 aria-hidden="true" />
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </span>
        </div>
        <h3 className="mb-2.5 font-heading text-[1.05rem] leading-[1.35] font-bold text-heading">
          <Link
            href={`/bai-viet/${post.slug}`}
            className="after:absolute after:inset-0"
          >
            {post.title}
          </Link>
        </h3>
        <p className="mb-4 line-clamp-3 flex-1 text-[0.85rem] leading-[1.6] text-default/70">
          {post.description}
        </p>
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-heading transition-colors group-hover:text-accent">
          Đọc tiếp
          <BsArrowRight className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
