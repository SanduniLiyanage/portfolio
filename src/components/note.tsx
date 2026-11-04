"use client";

import { useEffect, useId, useRef } from "react";
import type { Figure } from "@/content/figures";

/**
 * A footnote mark on a figure. It opens a small popover saying how the number was measured and
 * linking to the document that records it. Uses the Popover API, so Escape and clicking away
 * close it without extra code; this only places it under its mark.
 */
export function Note({ mark, figure, className = "" }: { mark: string; figure: Figure; className?: string }) {
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pop = panel.current;
    const anchor = button.current;
    if (!pop || !anchor) return;

    const place = () => {
      const a = anchor.getBoundingClientRect();
      const width = Math.min(320, window.innerWidth - 32);
      const left = Math.min(Math.max(16, a.left - 12), window.innerWidth - width - 16);
      const below = a.bottom + 10;
      const fitsBelow = below + pop.offsetHeight < window.innerHeight - 16;
      pop.style.width = `${width}px`;
      pop.style.left = `${left}px`;
      pop.style.top = `${fitsBelow ? below : Math.max(16, a.top - pop.offsetHeight - 10)}px`;
    };
    const onToggle = (event: Event) => {
      if ((event as ToggleEvent).newState === "open") place();
    };
    // While open, the popover follows its mark; it closes once the mark has left the screen.
    let frame = 0;
    const follow = () => {
      if (!pop.matches(":popover-open")) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const a = anchor.getBoundingClientRect();
        if (a.bottom < 0 || a.top > window.innerHeight) pop.hidePopover();
        else place();
      });
    };

    pop.addEventListener("toggle", onToggle);
    window.addEventListener("scroll", follow, { passive: true });
    window.addEventListener("resize", follow);
    return () => {
      cancelAnimationFrame(frame);
      pop.removeEventListener("toggle", onToggle);
      window.removeEventListener("scroll", follow);
      window.removeEventListener("resize", follow);
    };
  }, []);

  return (
    <>
      <button
        ref={button}
        type="button"
        popoverTarget={id}
        aria-label={`Source for ${figure.value} ${figure.label}`}
        className={`relative -top-[0.55em] ml-1 inline-flex min-h-6 min-w-6 items-center justify-center rounded-md font-mono text-[12px] font-medium text-accent transition-colors hover:bg-accent-soft ${className}`}
      >
        {mark}
      </button>
      <div
        ref={panel}
        id={id}
        popover="auto"
        role="note"
        className="note-popover rounded-2xl border border-line bg-surface p-4 text-left text-text shadow-[var(--shadow-card)]"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">How this was measured</p>
        <p className="mt-2 text-sm leading-relaxed">{figure.source}</p>
        {figure.href ? (
          <a href={figure.href} className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
            See the source <span aria-hidden="true">↗</span>
          </a>
        ) : null}
      </div>
    </>
  );
}
