/**
 * Every number on the site, with where it comes from. A figure without a source does not go in:
 * each one names how it was measured and links to the document that records it.
 */
export type Figure = {
  value: string;
  label: string;
  /** How it was measured, in one line. */
  source: string;
  /** The document or page that records it. */
  href?: string;
};

const moneyora = "https://github.com/SanduniLiyanage/Moneyora";
const flaglane = "https://github.com/SanduniLiyanage/flaglane";

const figureData = {
  moneyoraReleases: {
    value: "5",
    label: "Moneyora releases, each built and signed in CI",
    source: "v1.0.0 to v1.3.0, tagged on GitHub Releases, Oct 2026",
    href: `${moneyora}/releases`,
  },
  moneyoraTests: {
    value: "2,888",
    label: "Moneyora tests passing, with 92.5% domain coverage",
    source: "flutter test on main @ e44409c, 21 Oct 2026; coverage from CI's lcov",
    href: `${moneyora}/blob/main/docs/HANDOFF.md`,
  },
  moneyoraCoverage: {
    value: "92.5%",
    label: "domain-layer line coverage",
    source: "3,778 of 4,084 lines, measured in CI, against a 75% floor",
    href: `${moneyora}/blob/main/docs/HANDOFF.md`,
  },
  moneyoraPRs: {
    value: "183",
    label: "merged pull requests",
    source: "PRs #2 to #185 (#178 closed unmerged), as of 21 Oct 2026",
    href: `${moneyora}/pulls?q=is%3Apr+is%3Amerged`,
  },
  moneyoraTestCount: {
    value: "2,888",
    label: "unit, widget and integration tests",
    source: "flutter test on main @ e44409c, 21 Oct 2026",
    href: `${moneyora}/blob/main/docs/HANDOFF.md`,
  },
  flaglaneP99: {
    value: "< 4 µs",
    label: "p99 flag evaluation in the Flaglane SDK",
    source: "9 rounds of 1M calls, 1,000 flags, 50 rules; p99 2.4 to 3.9 µs, 7 Oct 2026",
    href: `${flaglane}/blob/main/docs/BENCHMARKS.md`,
  },
  flaglanePropagation: {
    value: "30 ms",
    label: "median for a change to reach a running app, over its stream",
    source: "200 changes through the management API, 9 Nov 2026 @ 00eff07: median 27 to 30 ms, slowest 150 ms; by polling, within 4.92 s",
    href: `${flaglane}/blob/main/docs/BENCHMARKS.md`,
  },
  flaglaneTests: {
    value: "490",
    label: "JUnit tests, run against real PostgreSQL",
    source: "@Test and @ParameterizedTest methods in backend/ on main @ 68e7db6, 10 Nov 2026, via Testcontainers in CI",
    href: `${flaglane}/tree/main/backend/src/test`,
  },
  flaglaneDecisions: {
    value: "41",
    label: "architecture decisions written down",
    source: "ADR-001 to ADR-041 in docs/DECISIONS.md, as of 10 Nov 2026",
    href: `${flaglane}/blob/main/docs/DECISIONS.md`,
  },
  aurora: {
    value: "Top 3",
    label: "Aurora 2026 AI Ideathon, for Sentrio",
    source: "2nd runner-up, University of Sri Jayewardenepura, with team Mora Vortex",
  },
} satisfies Record<string, Figure>;

export type FigureKey = keyof typeof figureData;
export const figures: Record<FigureKey, Figure> = figureData;

/** The four in the hero, in order. Their footnote marks are their positions. */
export const heroFigures: FigureKey[] = ["moneyoraReleases", "moneyoraTests", "flaglaneP99", "aurora"];
