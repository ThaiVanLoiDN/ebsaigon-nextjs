import Link from "next/link";
import { getPostsByCategory, getUsedCategories } from "@/lib/posts";

// Category chips shown above post listings; `active` is the current category slug
export default function CategoryNav({ active }: { active?: string }) {
  const chip =
    "inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors";
  const on = "border-accent bg-accent text-white";
  const off =
    "border-default/15 bg-white text-default hover:border-accent hover:text-accent";

  return (
    <nav aria-label="Chuyên mục" className="mb-10 flex flex-wrap gap-2.5">
      <Link
        href="/bai-viet"
        className={`${chip} ${active ? off : on}`}
        aria-current={active ? undefined : "page"}
      >
        Tất cả
      </Link>
      {getUsedCategories().map((c) => {
        const count = getPostsByCategory(c.slug).length;
        const isActive = c.slug === active;
        return (
          <Link
            key={c.slug}
            href={`/chuyen-muc/${c.slug}`}
            className={`${chip} ${isActive ? on : off}`}
            aria-current={isActive ? "page" : undefined}
          >
            {c.name}
            <span className={isActive ? "text-white/75" : "text-default/45"}>
              {count}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
