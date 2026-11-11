import { describe, expect, it } from "vitest";
import { activeSection } from "@/lib/active-section";

// A 900px window with the probe line at 320px, sections stacked 1,000px apart.
const at = (scrolled: number) =>
  ["projects", "approach", "achievements", "about", "contact"].map((id, i) => ({ id, top: 800 + i * 1000 - scrolled }));

describe("activeSection", () => {
  it("is none while the hero is on screen", () => {
    expect(activeSection(at(0), 320, 900, false)).toBeNull();
  });

  it("is a section once its top passes the line, before it reaches the header", () => {
    expect(activeSection(at(480), 320, 900, false)).toBe("projects");
    expect(activeSection(at(479), 320, 900, false)).toBeNull();
  });

  it("is the section a link jumped to, flush under the header", () => {
    expect(activeSection(at(2800 - 72), 320, 900, false)).toBe("achievements");
  });

  it("stays on a section all the way down it", () => {
    expect(activeSection(at(1400), 320, 900, false)).toBe("projects");
  });

  it("is the last section at the bottom of the page, even if its top cannot reach the line", () => {
    const sections = [
      { id: "about", top: 100 },
      { id: "contact", top: 600 },
    ];
    expect(activeSection(sections, 320, 900, false)).toBe("about");
    expect(activeSection(sections, 320, 900, true)).toBe("contact");
  });

  it("is none on a page without the sections", () => {
    expect(activeSection([], 320, 900, true)).toBeNull();
  });
});
