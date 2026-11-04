"use client";

import { useEffect, useId, useRef, useState } from "react";
import { emailOptions, site } from "@/content/site";

/**
 * "Email me" opens a short menu instead of a bare mailto: link, because a mailto: link does
 * nothing on a computer with no mail app set up. Gmail and Outlook open a new message to me in
 * the browser; the device's mail app and copying the address are there for everyone else.
 */
export function EmailMenu() {
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const pop = menu.current;
    const anchor = button.current;
    if (!pop || !anchor) return;
    const place = () => {
      const a = anchor.getBoundingClientRect();
      const width = 260;
      pop.style.width = `${width}px`;
      pop.style.left = `${Math.min(Math.max(16, a.left), window.innerWidth - width - 16)}px`;
      const below = a.bottom + 8;
      pop.style.top = `${below + pop.offsetHeight < window.innerHeight - 16 ? below : Math.max(16, a.top - pop.offsetHeight - 8)}px`;
    };
    const onToggle = (event: Event) => {
      if ((event as ToggleEvent).newState === "open") place();
    };
    const follow = () => pop.matches(":popover-open") && place();
    pop.addEventListener("toggle", onToggle);
    window.addEventListener("scroll", follow, { passive: true });
    window.addEventListener("resize", follow);
    return () => {
      pop.removeEventListener("toggle", onToggle);
      window.removeEventListener("scroll", follow);
      window.removeEventListener("resize", follow);
    };
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        menu.current?.hidePopover();
      }, 1200);
    } catch {
      // Clipboard blocked: the address is on the page to copy by hand.
    }
  }

  const item =
    "flex h-11 w-full items-center justify-between rounded-xl px-3 text-left text-[14.5px] transition-colors hover:bg-raised focus-visible:bg-raised";

  return (
    <>
      <button
        ref={button}
        type="button"
        popoverTarget={id}
        aria-haspopup="menu"
        className="inline-flex h-12 items-center gap-2 rounded-2xl bg-btn px-5 text-[15px] font-semibold text-btn-fg transition-transform hover:-translate-y-0.5"
      >
        Email me
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      <div
        ref={menu}
        id={id}
        popover="auto"
        role="menu"
        aria-label="Write to me with"
        className="note-popover rounded-2xl border border-line bg-surface p-1.5 text-text shadow-[var(--shadow-card)]"
      >
        <p className="px-3 pb-1 pt-2 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">New message to me in</p>
        {emailOptions.map((o) => (
          <a
            key={o.label}
            role="menuitem"
            href={o.href}
            {...(o.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            onClick={() => menu.current?.hidePopover()}
            className={item}
          >
            {o.label}
            <span aria-hidden="true" className="text-muted">{o.external ? "↗" : "→"}</span>
          </a>
        ))}
        <div className="my-1 h-px bg-line" />
        <button type="button" role="menuitem" onClick={copy} className={item}>
          {copied ? "Copied" : "Copy the address"}
          <span aria-hidden="true" className="text-muted">{copied ? "✓" : "⧉"}</span>
        </button>
      </div>
    </>
  );
}
