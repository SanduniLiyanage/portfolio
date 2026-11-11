"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";
import { activeSection } from "@/lib/active-section";
import { Monogram } from "./monogram";
import { ThemeToggle } from "./theme-toggle";

/** The sticky header's height; sections start flush under it (scroll-padding-top in globals.css). */
const HEADER = 72;
const sectionOf = (href: string) => href.slice(href.indexOf("#") + 1);
const sectionIds = nav.map((item) => sectionOf(item.href));

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // The section the reader is in, underlined in the nav. A case study sits under Projects.
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
      if (pathname !== "/") {
        setCurrent(pathname.startsWith("/projects/") ? "projects" : null);
        return;
      }
      // The phone menu opens inside the sticky header and pushes the page down beneath it, so
      // while it is open, keep the section it was opened on.
      if (open) return;
      const sections = sectionIds.flatMap((id) => {
        const el = document.getElementById(id);
        return el ? [{ id, top: el.getBoundingClientRect().top }] : [];
      });
      const viewport = window.innerHeight;
      const atBottom = viewport + window.scrollY >= document.documentElement.scrollHeight - 2;
      // The line sits a third of the way down the space below the header, so a section lights up
      // as its heading arrives, not only once it touches the header.
      setCurrent(activeSection(sections, HEADER + (viewport - HEADER) / 3, viewport, atBottom));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    // Opening deep-dive mode, or an image arriving, moves sections without any scrolling.
    const resized = new ResizeObserver(schedule);
    resized.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      resized.disconnect();
    };
  }, [pathname, open]);

  // On the home page the link marks where the reader is; on a case study, the section it belongs to.
  const currentFor = (href: string) =>
    current === sectionOf(href) ? (pathname === "/" ? ("location" as const) : true) : undefined;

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
            <Link
              key={item.href}
              href={item.href}
              aria-current={currentFor(item.href)}
              className="nav-link text-muted transition-colors hover:text-text [&[aria-current]]:text-text"
            >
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
              aria-current={currentFor(item.href)}
              className="flex h-14 items-center border-b border-line font-display text-2xl font-semibold tracking-[-0.02em] [&[aria-current]]:text-accent"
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
