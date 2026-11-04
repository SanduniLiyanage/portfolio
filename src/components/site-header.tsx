"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";
import { Monogram } from "./monogram";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes the menu; following one of its links closes it too (see onClick below).
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || open ? "border-b border-line bg-bg/80 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-6 px-4 sm:px-8 lg:px-10">
        <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-xl" aria-label={`${site.name}, home`}>
          <Monogram />
          <span className="text-[15px] font-medium tracking-[-0.01em]">{site.name}</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 text-[14.5px] md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="link-underline text-muted transition-colors hover:text-text">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <a
            href={site.cv}
            download
            className="hidden h-11 items-center gap-2 rounded-xl border border-line bg-surface px-4 text-sm font-medium transition-colors hover:border-line-strong sm:inline-flex"
          >
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />
            </svg>
            CV
          </a>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-xl border border-line bg-surface md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>

      <div id="mobile-menu" hidden={!open} className="border-t border-line px-4 pb-6 pt-2 md:hidden">
        <nav aria-label="Mobile" className="flex flex-col">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex h-14 items-center border-b border-line font-display text-2xl font-semibold tracking-[-0.02em]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <a
          href={site.cv}
          download
          className="mt-5 flex h-12 items-center justify-center rounded-xl border border-line bg-surface text-[15px] font-medium"
        >
          Download CV
        </a>
      </div>
    </header>
  );
}
