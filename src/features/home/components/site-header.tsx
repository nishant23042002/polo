"use client";

import { useEffect, useState } from "react";
import { primaryNavigation, utilityNavigation } from "@/constants/navigation";

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateHeaderState = () => {
      setIsScrolled(window.scrollY > 18);
    };

    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });

    return () => window.removeEventListener("scroll", updateHeaderState);
  }, []);

  return (
    <header
      className={`fixed left-0 top-0 z-40 w-full transition-all duration-500 ${
        isScrolled ? "pt-4 md:pt-5" : "pt-[34px]"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className={`header-shell mx-3 flex items-center justify-between px-3 py-3 text-[var(--ivory)] transition-all duration-500 md:mx-6 md:px-4 ${
          isScrolled ? "header-shell--scrolled" : "header-shell--floating"
        }`}
      >
        <div className="hidden flex-1 gap-8 text-[11px] font-medium uppercase tracking-[0.2em] md:flex">
          {primaryNavigation.map((item) => (
            <a key={item} href="#" className="header-link nav-link">
              {item}
            </a>
          ))}
        </div>
        <a
          href="#"
          aria-label="Aeterna home"
          className="header-brand font-editorial text-2xl italic tracking-tighter md:absolute md:left-1/2 md:-translate-x-1/2 md:text-3xl"
        >
          Aeterna
        </a>
        <div className="flex justify-end gap-4 text-[11px] font-medium uppercase tracking-[0.2em] sm:gap-6 md:flex-1 md:gap-8">
          {utilityNavigation.map((item) => (
            <a key={item} href="#" className="header-link nav-link">
              {item}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
