"use client";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/content";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between px-5 transition-colors duration-300 sm:px-8 lg:px-16 ${
        scrolled ? "border-b border-line bg-base/70 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <a href="#top" className="font-display text-xl tracking-tight">
        Faraz<span className="text-acc">.</span>
      </a>
      <nav className="hidden items-center gap-7 md:flex">
        {NAV.map((n) => (
          <a key={n.href} href={n.href} className="label transition-colors hover:text-ink">
            {n.label}
          </a>
        ))}
      </nav>
      {/* mobile: a single quiet entry point */}
      <a href="#contact" className="label text-acc md:hidden">
        Contact →
      </a>
    </header>
  );
}
