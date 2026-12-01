import { PAGE_SIZE, pageCount, paginate, type Post } from "@/lib/posts";
import CategoryNav from "./CategoryNav";
import Pagination from "./Pagination";
import PostCard from "./PostCard";

// One page of a post listing: category chips, a 12-post grid and page links.
// `base` is the listing URL for page 1, e.g. "/bai-viet" or "/chuyen-muc/visa".
export default function PostListing({
  posts,
  page,
  base,
  activeCategory,
}: {
  posts: Post[];
  page: number;
  base: string;
  activeCategory?: string;
}) {
  const total = pageCount(posts);
  const items = paginate(posts, page);
  const from = (page - 1) * PAGE_SIZE + 1;

  return (
    <section className="py-[60px]">
      <div className="container-bs">
        <CategoryNav active={activeCategory} />
        {items.length > 0 ? (
          <>
            {total > 1 && (
              <p className="mb-6 text-sm text-default/60">
                Bài {from}–{from + items.length - 1} trong {posts.length} bài · Trang {page}/{total}
              </p>
            )}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {items.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
            <Pagination base={base} current={page} total={total} />
          </>
        ) : (
          <p className="rounded-xl bg-light px-6 py-10 text-center text-default/70">
            Chuyên mục này chưa có bài viết. Quay lại sau nhé!
          </p>
        )}
      </div>
    </section>
  );
}
