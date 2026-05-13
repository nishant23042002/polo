"use client";

import { useSyncExternalStore } from "react";
import { primaryNavigation, utilityNavigation } from "@/constants/navigation";

const isHeaderScrolled = () =>
  typeof window !== "undefined" && window.scrollY > 18;

const getServerHeaderSnapshot = () => false;

const subscribeToHeaderScroll = (onStoreChange: () => void) => {
  const syncRestoredHeaderState = () => {
    onStoreChange();
    window.requestAnimationFrame(onStoreChange);

    [60, 140, 320, 640, 1000].forEach((delay) => {
      window.setTimeout(onStoreChange, delay);
    });
  };

  window.addEventListener("scroll", onStoreChange, { passive: true });
  window.addEventListener("pageshow", syncRestoredHeaderState);
  window.addEventListener("popstate", syncRestoredHeaderState);
  window.addEventListener("focus", syncRestoredHeaderState);
  window.visualViewport?.addEventListener("scroll", onStoreChange, { passive: true });
  document.addEventListener("visibilitychange", syncRestoredHeaderState);

  syncRestoredHeaderState();

  return () => {
    window.removeEventListener("scroll", onStoreChange);
    window.removeEventListener("pageshow", syncRestoredHeaderState);
    window.removeEventListener("popstate", syncRestoredHeaderState);
    window.removeEventListener("focus", syncRestoredHeaderState);
    window.visualViewport?.removeEventListener("scroll", onStoreChange);
    document.removeEventListener("visibilitychange", syncRestoredHeaderState);
  };
};

export function SiteHeader() {
  const isScrolled = useSyncExternalStore(
    subscribeToHeaderScroll,
    isHeaderScrolled,
    getServerHeaderSnapshot,
  );

  return (
    <header
      className={`fixed left-0 top-0 z-40 w-full transition-all duration-500 ${
        isScrolled ? "pt-0" : "pt-[34px]"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className={`header-shell flex items-center justify-between px-3 py-5 text-[var(--ivory)] transition-all duration-500 md:px-4 ${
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
