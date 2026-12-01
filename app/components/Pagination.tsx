import Link from "next/link";
import { BsChevronLeft, BsChevronRight } from "react-icons/bs";
import { pageHref } from "@/lib/posts";

// Page numbers to show: first, last, and two either side of the current one.
function pageItems(current: number, total: number): (number | "gap")[] {
  const pages = new Set([1, total]);
  for (let p = current - 2; p <= current + 2; p++) if (p >= 1 && p <= total) pages.add(p);
  const sorted = [...pages].sort((a, b) => a - b);
  const items: (number | "gap")[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) items.push("gap");
    items.push(p);
  });
  return items;
}

export default function Pagination({
  base,
  current,
  total,
}: {
  base: string;
  current: number;
  total: number;
}) {
  if (total <= 1) return null;

  const box =
    "inline-flex h-10 min-w-10 items-center justify-center rounded-lg border px-3 text-sm font-semibold transition-colors";
  const off = "border-default/15 bg-white text-default hover:border-accent hover:text-accent";
  const on = "border-accent bg-accent text-white";
  const disabled = "border-default/10 bg-light text-default/35";

  return (
    <nav aria-label="Phân trang" className="mt-12 flex flex-wrap items-center justify-center gap-2">
      {current > 1 ? (
        <Link href={pageHref(base, current - 1)} rel="prev" className={`${box} ${off}`}>
          <BsChevronLeft aria-hidden="true" />
          <span className="sr-only sm:not-sr-only sm:ml-1">Trước</span>
        </Link>
      ) : (
        <span className={`${box} ${disabled}`} aria-hidden="true">
          <BsChevronLeft />
          <span className="sr-only sm:not-sr-only sm:ml-1">Trước</span>
        </span>
      )}

      {pageItems(current, total).map((item, i) =>
        item === "gap" ? (
          <span key={`gap-${i}`} className="px-1 text-default/45" aria-hidden="true">
            …
          </span>
        ) : (
          <Link
            key={item}
            href={pageHref(base, item)}
            aria-current={item === current ? "page" : undefined}
            aria-label={`Trang ${item}`}
            className={`${box} ${item === current ? on : off}`}
          >
            {item}
          </Link>
        ),
      )}

      {current < total ? (
        <Link href={pageHref(base, current + 1)} rel="next" className={`${box} ${off}`}>
          <span className="sr-only sm:not-sr-only sm:mr-1">Sau</span>
          <BsChevronRight aria-hidden="true" />
        </Link>
      ) : (
        <span className={`${box} ${disabled}`} aria-hidden="true">
          <span className="sr-only sm:not-sr-only sm:mr-1">Sau</span>
          <BsChevronRight />
        </span>
      )}
    </nav>
  );
}
