/** Where a section starts on screen: its top edge, in pixels from the top of the viewport. */
export type SectionTop = { id: string; top: number };

/**
 * Which home-page section the reader is in, for the top bar to underline: the last section whose
 * top has scrolled past `probe`, a line a little below the header. Above the first section (the
 * hero) it is none. At the very bottom of the page it is the last section that has come into view,
 * since a short last section can never scroll up as far as the line.
 *
 * `sections` are in page order; `viewport` is the window's height.
 */
export function activeSection(sections: SectionTop[], probe: number, viewport: number, atBottom: boolean): string | null {
  let current: string | null = null;
  for (const s of sections) {
    if (s.top <= probe || (atBottom && s.top < viewport)) current = s.id;
  }
  return current;
}
