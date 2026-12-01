"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { BsList, BsX } from "react-icons/bs";

type NavItem = { href: string; label: string; section: string[] };

// An item is active when the path equals one of its sections or sits below it.
const NAV: NavItem[] = [
  { href: "/", label: "Trang chủ", section: ["/"] },
  { href: "/lien-he", label: "Liên hệ", section: ["/lien-he"] },
  { href: "/bai-viet", label: "Bài viết", section: ["/bai-viet", "/chuyen-muc"] },
];

function isActive(pathname: string, section: string[]) {
  return section.some((p) =>
    p === "/" ? pathname === "/" : pathname === p || pathname.startsWith(`${p}/`),
  );
}

type Variant = "desktop" | "mobile";

const STYLES: Record<Variant, { link: string; marker: string }> = {
  desktop: {
    link: "group relative flex items-center px-[18px] py-3 font-nav text-[15px] whitespace-nowrap text-nav transition-all duration-300 hover:text-white aria-[current=page]:text-white",
    marker:
      "absolute bottom-2 left-[18px] size-1.5 scale-0 rounded-full bg-accent opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 group-aria-[current=page]:scale-100 group-aria-[current=page]:opacity-100",
  },
  mobile: {
    link: "group relative flex items-center border-b border-default/8 py-4 font-nav text-lg text-default transition-all duration-300 hover:text-accent aria-[current=page]:text-accent",
    marker:
      "absolute -bottom-px left-0 h-0.5 w-0 bg-accent transition-all duration-300 group-hover:w-10 group-aria-[current=page]:w-10",
  },
};

function NavLinks({
  variant,
  pathname,
  onNavigate,
}: {
  variant: Variant;
  pathname: string | null;
  onNavigate?: () => void;
}) {
  const s = STYLES[variant];
  return NAV.map((item) => {
    const active = pathname !== null && isActive(pathname, item.section);
    return (
      <li key={item.href}>
        <Link
          href={item.href}
          title={item.label}
          onClick={onNavigate}
          aria-current={active ? "page" : undefined}
          className={s.link}
        >
          {item.label}
          <span className={s.marker} />
        </Link>
      </li>
    );
  });
}

function ActiveNavLinks(props: { variant: Variant; onNavigate?: () => void }) {
  return <NavLinks {...props} pathname={usePathname()} />;
}

// usePathname suspends on routes whose params aren't known at build time,
// so the fallback renders the same links without the active marker.
function Nav(props: { variant: Variant; onNavigate?: () => void }) {
  return (
    <Suspense fallback={<NavLinks {...props} pathname={null} />}>
      <ActiveNavLinks {...props} />
    </Suspense>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header id="header" className="relative z-[997] bg-heading text-white">
      <div className="container-bs">
        <div className="flex items-center justify-between py-[18px]">
          <Link href="/" className="flex items-center" title="Trang chủ EBS">
            <Image
              src="/assets/img/logo-sm.png"
              alt="Logo EBS Sài Gòn - Tư vấn du học"
              width={42}
              height={42}
              loading="eager"
              className="mr-2.5 h-auto max-h-[42px] w-auto"
            />
          </Link>

          <nav aria-label="Menu chính">
            <ul className="hidden items-center md:flex">
              <Nav variant="desktop" />
            </ul>

            <button
              type="button"
              aria-label={open ? "Đóng menu" : "Mở menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className={`mr-2.5 cursor-pointer leading-none transition-all duration-300 hover:text-accent md:hidden ${
                open
                  ? "fixed top-3.5 right-5 z-[9999] mr-0 text-[32px] text-white"
                  : "text-[28px] text-nav"
              }`}
            >
              {open ? <BsX /> : <BsList />}
            </button>

            {open && (
              <div
                className="fixed inset-0 z-[9997] bg-black/90 md:hidden"
                onClick={() => setOpen(false)}
              >
                <ul
                  className="absolute inset-[60px_0_0_0] overflow-y-auto bg-white px-6 py-[30px] shadow-[0_20px_50px_rgba(0,0,0,0.15)]"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Nav variant="mobile" onNavigate={() => setOpen(false)} />
                </ul>
              </div>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
