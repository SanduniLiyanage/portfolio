"use client";

import { useSyncExternalStore } from "react";

/**
 * Theme and reading depth live as attributes on <html>, set before first paint by the boot script
 * in layout.tsx. Components read them here and write them through the setters below, so the
 * attribute stays the single source of truth and nothing re-renders the page to change them.
 */
type RootAttribute = "data-theme" | "data-depth";

function subscriber(attribute: RootAttribute) {
  return (onChange: () => void) => {
    const observer = new MutationObserver(onChange);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: [attribute] });
    return () => observer.disconnect();
  };
}

const subscribeTheme = subscriber("data-theme");
const subscribeDepth = subscriber("data-depth");

export type Theme = "dark" | "light";
export type Depth = "quick" | "deep";

export function useTheme(): Theme {
  return useSyncExternalStore(
    subscribeTheme,
    () => (document.documentElement.dataset.theme === "light" ? "light" : "dark"),
    () => "dark",
  );
}

export function useDepth(): Depth {
  return useSyncExternalStore(
    subscribeDepth,
    () => (document.documentElement.dataset.depth === "deep" ? "deep" : "quick"),
    () => "quick",
  );
}

function remember(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage blocked (a private window, say): the choice lasts for this page only.
  }
}

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#13110f" : "#f5f1eb");
  remember("theme", theme);
}

export function applyDepth(depth: Depth) {
  document.documentElement.dataset.depth = depth;
  remember("depth", depth);
}
