import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container-bs py-24 text-center">
      <p className="font-heading text-6xl font-black text-accent">404</p>
      <h1 className="mt-4 font-heading text-2xl font-bold text-heading">
        Không tìm thấy trang
      </h1>
      <p className="mt-3 text-default/70">
        Trang bạn tìm có thể đã được đổi địa chỉ hoặc không còn tồn tại.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-lg bg-accent px-7 py-3 font-semibold text-white transition-colors hover:bg-[#a6303d]"
        >
          Về trang chủ
        </Link>
        <Link
          href="/bai-viet"
          className="rounded-lg border-2 border-accent px-7 py-2.5 font-semibold text-accent transition-colors hover:bg-accent hover:text-white"
        >
          Xem bài viết
        </Link>
      </div>
    </main>
  );
}
