"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { href: "#top", label: "TOP" },
  { href: "#concept", label: "こだわり" },
  { href: "#menu", label: "お品書き" },
  { href: "#info", label: "店舗情報" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-kuro/90 backdrop-blur-md border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        <a
          href="#top"
          className="font-oldmincho text-xl text-shiro tracking-wider hover:text-kin transition-colors"
        >
          はすや
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-noto text-sm text-shiro/60 hover:text-kin transition-colors tracking-wider"
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:0172336981"
            className="font-noto text-sm text-shu border border-shu/30 px-4 py-2 rounded-lg hover:bg-shu/10 transition-colors tracking-wider"
          >
            ご予約
          </a>
        </nav>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden w-11 h-11 flex flex-col items-center justify-center gap-1.5 text-shiro"
          aria-label="メニュー"
        >
          <span
            className={`block w-5 h-px bg-current transition-transform duration-300 ${
              menuOpen ? "rotate-45 translate-y-[3.5px]" : ""
            }`}
          />
          <span
            className={`block w-5 h-px bg-current transition-opacity duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-5 h-px bg-current transition-transform duration-300 ${
              menuOpen ? "-rotate-45 -translate-y-[3.5px]" : ""
            }`}
          />
        </button>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-80" : "max-h-0"
        }`}
      >
        <nav className="bg-kuro/95 backdrop-blur-md border-t border-white/5 px-6 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-noto text-base text-shiro/70 hover:text-kin transition-colors tracking-wider py-2"
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:0172336981"
            onClick={() => setMenuOpen(false)}
            className="font-noto text-base text-shu border border-shu/30 px-4 py-3 rounded-lg hover:bg-shu/10 transition-colors tracking-wider text-center mt-2"
          >
            電話でご予約
          </a>
        </nav>
      </div>
    </header>
  );
}
