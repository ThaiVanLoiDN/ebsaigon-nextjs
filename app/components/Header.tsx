"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BsList, BsX } from "react-icons/bs";

const NAV = [
  { href: "#ebs", label: "EBS" },
  { href: "#dich-vu", label: "Dịch vụ" },
  { href: "#du-hoc-my-canada-uc", label: "Du học Mỹ - Canada - Úc" },
  { href: "#vi-sao-chon-ebs", label: "Vì sao chọn EBS" },
  { href: "#lien-he", label: "Liên hệ" },
];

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
              src="/assets/img/logo.png"
              alt="Logo EBS Sài Gòn - Tư vấn du học"
              width={42}
              height={42}
              priority
              className="mr-2.5 h-auto max-h-[42px] w-auto"
            />
          </Link>

          <nav aria-label="Menu chính">
            {/* Desktop */}
            <ul className="hidden items-center xl:flex">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    title={item.label}
                    className="group relative flex items-center px-[18px] py-3 font-nav text-[15px] whitespace-nowrap text-nav transition-all duration-300 hover:text-white"
                  >
                    {item.label}
                    <span className="absolute bottom-2 left-[18px] size-1.5 scale-0 rounded-full bg-accent opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>

            {/* Mobile toggle */}
            <button
              type="button"
              aria-label={open ? "Đóng menu" : "Mở menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className={`mr-2.5 cursor-pointer leading-none transition-all duration-300 hover:text-accent xl:hidden ${
                open
                  ? "fixed top-3.5 right-5 z-[9999] mr-0 text-[32px] text-white"
                  : "text-[28px] text-nav"
              }`}
            >
              {open ? <BsX /> : <BsList />}
            </button>

            {/* Mobile menu */}
            {open && (
              <div
                className="fixed inset-0 z-[9997] bg-black/90 xl:hidden"
                onClick={() => setOpen(false)}
              >
                <ul
                  className="absolute inset-[60px_0_0_0] overflow-y-auto bg-white px-6 py-[30px] shadow-[0_20px_50px_rgba(0,0,0,0.15)]"
                  onClick={(e) => e.stopPropagation()}
                >
                  {NAV.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        title={item.label}
                        onClick={() => setOpen(false)}
                        className="group relative flex items-center border-b border-default/8 py-4 font-nav text-lg text-default transition-all duration-300 hover:text-accent"
                      >
                        {item.label}
                        <span className="absolute -bottom-px left-0 h-0.5 w-0 bg-accent transition-all duration-300 group-hover:w-10" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
