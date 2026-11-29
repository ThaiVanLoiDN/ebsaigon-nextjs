"use client";

import { useEffect, useState } from "react";
import { BsArrowUpShort } from "react-icons/bs";

export default function ScrollTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 100);
    onScroll();
    document.addEventListener("scroll", onScroll, { passive: true });
    return () => document.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href="#"
      title="Cuộn lên đầu trang"
      aria-label="Cuộn lên đầu trang"
      onClick={(e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
      className={`fixed right-[15px] bottom-[15px] z-[99999] flex size-10 items-center justify-center rounded bg-accent text-2xl text-white transition-all duration-400 hover:bg-accent/80 ${
        visible ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <BsArrowUpShort />
    </a>
  );
}
