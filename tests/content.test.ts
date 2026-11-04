import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { figures } from "@/content/figures";
import { projects, type Shot } from "@/content/projects";
import { achievements } from "@/content/profile";

const publicFile = (src: string) => join(process.cwd(), "public", src);

const shotsOf = (p: (typeof projects)[number]): Shot[] => [
  p.cover,
  ...(p.hero ? [p.hero] : []),
  ...p.sections.flatMap((s) => s.shots ?? []),
  ...(p.gallery ?? []),
];

describe("projects", () => {
  it("have unique slugs", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it.each(projects.map((p) => [p.slug, p] as const))("%s: every image exists and is described", (_, p) => {
    for (const shot of shotsOf(p)) {
      expect(existsSync(publicFile(shot.src)), shot.src).toBe(true);
      if (shot.srcDark) expect(existsSync(publicFile(shot.srcDark)), shot.srcDark).toBe(true);
      expect(shot.alt.length, `${shot.src} needs alt text`).toBeGreaterThan(10);
    }
  });

  it("each have an architecture, with my part marked on team projects", () => {
    for (const p of projects) {
      const { tiers, links } = p.architecture;
      expect(tiers.length, p.slug).toBeGreaterThanOrEqual(2);
      expect(links.length, `${p.slug}: one arrow label per gap between tiers`).toBe(tiers.length - 1);
      const mine = tiers.some((t) => t.nodes.some((n) => n.mine));
      expect(mine, p.slug).toBe(p.kind === "team");
    }
  });

  it("say exactly what was mine on every team project, and who built the rest", () => {
    for (const p of projects.filter((x) => x.kind === "team")) {
      expect(p.myPart, p.slug).toBeTruthy();
      expect(p.credits, p.slug).toBeTruthy();
    }
  });
});

describe("figures", () => {
  it("each say how they were measured", () => {
    for (const [key, figure] of Object.entries(figures)) {
      expect(figure.source.length, key).toBeGreaterThan(10);
    }
  });
});

describe("achievements", () => {
  it("photos exist", () => {
    for (const a of achievements) {
      if (a.photo) expect(existsSync(publicFile(a.photo.src)), a.photo.src).toBe(true);
    }
  });
});

describe("downloads", () => {
  it("the CV is in place", () => {
    expect(existsSync(publicFile("cv/Sanduni-Liyanage-CV.pdf"))).toBe(true);
  });
});
