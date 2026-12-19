import type { FigureKey } from "./figures";

export type Shot = {
  src: string;
  /** The same screen in the dark theme, shown when the site is dark. */
  srcDark?: string;
  alt: string;
  width: number;
  height: number;
  frame: "phone" | "screen" | "card" | "plain";
  caption?: string;
  /** A photograph rather than a screenshot: shown small and at higher quality. */
  photo?: boolean;
  /** Where to anchor the image when it is cropped into a card (CSS object-position). */
  position?: string;
};

export type Block = { title: string; body: string };

/** One box in an architecture diagram. `mine` marks what I built, on team projects. */
export type ArchNode = { name: string; lines?: string[]; mine?: boolean; kind?: "store" | "external" };

/**
 * A system drawn as tiers from the user inwards. `links[i]` labels the arrow from tier i to
 * tier i + 1 (null for none). Taken from each repository's own architecture docs and code.
 */
export type Architecture = {
  tiers: { label: string; nodes: ArchNode[] }[];
  links: (string | null)[];
  caption: string;
};

export type Section = {
  title: string;
  body: string[];
  /** Engineering detail, open only in deep-dive mode. */
  deep?: boolean;
  shots?: Shot[];
  /** An interactive or drawn figure rendered by the case-study page. */
  figure?: "rollout" | "a1-pipeline";
  list?: string[];
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  kind: "solo" | "team";
  team?: string;
  period: string;
  status: string;
  /** The competition or course, where there was one. */
  context?: string;
  award?: string;
  /** For team projects: exactly what was mine. */
  myPart?: string;
  /** Who built the parts around mine. */
  credits?: string;
  stack: string[];
  links: { label: string; href: string }[];
  architecture: Architecture;
  /** The image on the home page card. */
  cover: Shot;
  /** The case study's header image, when it should differ from the card's. */
  hero?: Shot;
  highlights: string[];
  deep: Block[];
  how?: string;
  figures?: FigureKey[];
  sections: Section[];
  gallery?: Shot[];
  limits?: string[];
};

const gh = (path: string) => `https://github.com/${path}`;

export const projects: Project[] = [
  {
    slug: "moneyora",
    name: "Moneyora",
    tagline:
      "A personal finance app that builds your budget from your own spending, and reads receipts with the camera. Both on the phone, with no connection needed.",
    kind: "solo",
    period: "Jun – Oct 2026",
    status: "Released on Android",
    stack: ["Flutter", "Dart", "Riverpod", "SQLite", "SQLCipher", "Google ML Kit", "GitHub Actions"],
    links: [
      { label: "Code", href: gh("SanduniLiyanage/Moneyora") },
      { label: "Get the APK", href: gh("SanduniLiyanage/Moneyora/releases/latest") },
    ],
    architecture: {
      tiers: [
        {
          label: "Presentation",
          nodes: [{ name: "Flutter UI", lines: ["12 feature modules", "Riverpod providers · go_router"] }],
        },
        {
          label: "Domain · pure Dart",
          nodes: [
            { name: "Use cases", lines: ["plan engine: fixed, variable, seasonal", "receipt parser and reconciler", "categoriser that learns"] },
            { name: "Entities and contracts", lines: ["no Flutter, no database imports", "tested without a device"] },
          ],
        },
        {
          label: "Data",
          nodes: [
            { name: "SQLite + SQLCipher", lines: ["AES-256 · 15 tables · schema v9", "key in the Android Keystore"], kind: "store" },
            { name: "Google ML Kit", lines: ["text recognition, on the phone"] },
            { name: "Gemini (optional)", lines: ["Ask Moneyora, your own key", "category totals only"], kind: "external" },
          ],
        },
        {
          label: "Delivery",
          nodes: [
            { name: "GitHub Actions CI", lines: ["format · analyze · 2,888 tests", "layer, citation and R8 checks"] },
            { name: "Release workflow", lines: ["signed APK per ABI, under 80 MB", "published to GitHub Releases"] },
          ],
        },
      ],
      links: ["calls use cases", "implements the domain's contracts", "every push and release"],
      caption:
        "Dependencies point inward: the UI and the data layer both depend on the domain, never the reverse, and a CI script fails any push that breaks that.",
    },
    cover: {
      src: "/images/moneyora/home.webp",
      alt: "Moneyora's home screen: a ring of September's spending by category, the balance, and large minus and plus buttons",
      width: 720,
      height: 1280,
      frame: "phone",
    },
    highlights: [
      "Shipped through five releases, each built, signed and published by a GitHub Actions pipeline.",
      "Suggests a budget from your own history: each category fixed, variable or seasonal, with an honest confidence on every figure.",
      "Reads receipts on the phone and checks the items add up to the printed total before anything is saved.",
    ],
    deep: [
      {
        title: "Architecture, enforced",
        body: "Feature-first Clean Architecture. Domain code imports no Flutter and no database, and a CI script fails any push that breaks the layering.",
      },
      {
        title: "The plan engine",
        body: "Classifies each category by its coefficient of variation (under 0.15 is fixed), adjusts for trend, and marks thin history as Low confidence.",
      },
      {
        title: "A receipt parser that checks itself",
        body: "Reads in stages (header, priced lines, money) and tries other readings until the items reconcile with the total. Categories learn from corrections.",
      },
      {
        title: "Private by construction",
        body: "AES-256 database (SQLCipher) keyed from the Android Keystore, encrypted receipt photos, biometric unlock, and no analytics at all.",
      },
    ],
    figures: ["moneyoraTestCount", "moneyoraCoverage", "moneyoraPRs", "moneyoraReleases"],
    sections: [
      {
        title: "Why it exists",
        body: [
          "Most budgeting apps ask you to invent a number for each category. Moneyora proposes one from what you have actually spent, or lets you build the plan yourself, and tracks your spending against it either way.",
          "It works with the radio off: no account, no server, no ads. Everything except one optional feature runs on the phone.",
        ],
      },
      {
        title: "A plan from your own history",
        body: [
          "A suggested plan classifies every category from its own history: fixed costs like rent (a coefficient of variation under 0.15), variable ones like food, and seasonal ones that spike in particular months. A rising or falling trend adjusts the figure, and the total can come from your history, from a figure you set, or from your income less your fixed costs and savings.",
          "Every category says how far to trust it. A figure with little history behind it is labelled Low confidence rather than dressed up as a forecast, and the app only suggests from real spending: at least one whole month and ten expenses, never made-up examples. Until then, you build the plan by hand.",
        ],
        shots: [
          {
            src: "/images/moneyora/plan.webp",
            alt: "Create Money Plan: not enough history for a suggested plan yet, with a button to build it yourself",
            width: 720,
            height: 1280,
            frame: "phone",
            caption: "With too little history, it says so and offers the plan by hand.",
          },
        ],
      },
      {
        title: "A receipt scanner that checks its own maths",
        body: [
          "Photograph a receipt, or pick one from the gallery, and Google ML Kit reads it on the phone. The parser works in stages: the shop's header, then what each priced line is (an item, a discount, the total, a payment), then the money.",
          "It checks the items against the printed total and tries other readings until they add up. A discount comes off the item it belongs to, and the review shows the sum. Each line gets a suggested category from a keyword dictionary, your own history and the merchant, and it learns from your corrections. Nothing is saved until you have checked it.",
        ],
        shots: [
          {
            src: "/images/moneyora/scan-review-light.webp",
            srcDark: "/images/moneyora/scan-review-dark.webp",
            alt: "Review receipt: Hilltop Grocers, total 3,910.00, dated 2026-11-02, bill 1187, and the note that the items add up to the total",
            width: 720,
            height: 1600,
            frame: "phone",
            caption: "The receipt, read on the phone, reconciled with its own total.",
          },
          {
            src: "/images/moneyora/scan-items-light.webp",
            srcDark: "/images/moneyora/scan-items-dark.webp",
            alt: "The review's items, with the dhal line showing Rs420.00 minus 40.00 off equals Rs380.00",
            width: 720,
            height: 1600,
            frame: "phone",
            caption: "A discount comes off the item it belongs to.",
          },
          {
            src: "/images/moneyora/scan-saved-dark.webp",
            alt: "Transactions for 2 November: five expenses from Hilltop Grocers, one per line of the receipt",
            width: 720,
            height: 1600,
            frame: "phone",
            caption: "Confirmed: one expense per line.",
          },
        ],
        list: [
          "Scanned with the released v1.3.0 build on an Android emulator, using a sample receipt from a made-up shop. ML Kit read “TEA 400G” as “TEA 40G”: the amounts still reconcile, and the review is where a name gets fixed.",
        ],
      },
      {
        title: "Private by construction",
        body: [
          "The database is encrypted with AES-256 (SQLCipher), and its key is held in the Android Keystore, never in source. Receipt photos are encrypted before they are written. There are no analytics and no crash reporting.",
          "Ask Moneyora, the one feature that uses the network, answers questions about your spending with Google's Gemini and your own free API key. It sends only your question and the category totals it needs, never a transaction.",
        ],
      },
      {
        title: "Architecture the CI enforces",
        deep: true,
        body: [
          "Feature-first Clean Architecture: every feature has domain, data and presentation layers, and dependencies point inward. Domain code imports no Flutter and no database, which is what lets the plan engine be tested without a device.",
          "Nobody has to remember the rules. A script in CI fails any push that breaks the layering, others check every requirement ID the code cites and the shrinker's keep rules, and every pull request runs formatting, analysis, the full suite with a 75% floor on domain coverage, and a release build that must stay under 80 MB per ABI.",
        ],
      },
      {
        title: "Auditing the spec before building it",
        deep: true,
        body: [
          "The app was built from approved specifications: an SRS, a design document, a database design and an ERD. Auditing them before writing the schema turned up twenty defects, four of which blocked the first sprint, including a transactions table in which no transfer could be inserted, and a plan generator built on STDDEV(), which SQLite does not provide.",
          "Rather than silently editing the specs, every deviation is recorded with its reasoning in an errata file, and one finding was later withdrawn on evidence, which is recorded there too.",
        ],
      },
      {
        title: "Shipping it",
        body: [
          "Version 1.0.0 went out on 5 October 2026, after a walk through the release build fixed what only that build could show. Four more releases followed from testers' feedback: debts and split bills, credit cards' terms, a rewritten receipt parser, and two ways an update could lose data, closed.",
        ],
      },
    ],
    gallery: [
      { src: "/images/moneyora/home.webp", alt: "Home: the period's spending as a ring of categories", width: 720, height: 1280, frame: "phone" },
      { src: "/images/moneyora/by-category.webp", alt: "Reports: spending by category for September", width: 720, height: 1280, frame: "phone" },
      { src: "/images/moneyora/transactions.webp", alt: "Transactions grouped by day", width: 720, height: 1280, frame: "phone" },
      { src: "/images/moneyora/new-expense.webp", alt: "New expense: the amount on a calculator keypad", width: 720, height: 1280, frame: "phone" },
      { src: "/images/moneyora/transfer.webp", alt: "A transfer between two accounts", width: 720, height: 1280, frame: "phone" },
    ],
    limits: [
      "iOS is compile-verified only: CI builds it on macOS for every pull request, but it has never run on a device. “Builds on iOS” and “works on iOS” are different claims.",
      "It is distributed as an APK on GitHub Releases, not through the Play Store.",
      "Ask Moneyora needs your own free Gemini API key.",
    ],
  },
  {
    slug: "flaglane",
    name: "Flaglane",
    tagline:
      "Feature flags and remote configuration: ship code turned off, then decide at runtime who sees it, without redeploying.",
    kind: "solo",
    period: "Sep 2026 – now",
    status: "v0.1.0 released · v0.2 on main",
    stack: ["Java 25", "Spring Boot", "Spring Security", "PostgreSQL", "Flyway", "React", "TypeScript", "Docker", "Testcontainers"],
    links: [
      { label: "Code", href: gh("SanduniLiyanage/flaglane") },
      { label: "SDK on npm", href: "https://www.npmjs.com/package/@flaglane/sdk" },
    ],
    architecture: {
      tiers: [
        {
          label: "Clients",
          nodes: [
            { name: "Dashboard", lines: ["React + TypeScript", "served by the API, same origin"] },
            { name: "Your application", lines: ["TypeScript SDK, in process", "p99 under 4 µs per evaluation"] },
            { name: "Thin clients", lines: ["POST /sdk/evaluate"] },
          ],
        },
        {
          label: "Spring Boot API · one or more instances",
          nodes: [
            { name: "Management API · /api/**", lines: ["JWT, Spring Security", "flags, rules, keys, audit"] },
            { name: "Serving API · /sdk/**", lines: ["hashed API keys, rate limits", "ETag + gzip, 304 when unchanged", "SSE stream of ruleset versions"] },
            { name: "Ruleset cache", lines: ["in process, on each instance", "rebuilt after every write"] },
          ],
        },
        {
          label: "Data",
          nodes: [
            { name: "PostgreSQL", lines: ["Flyway migrations, two roles", "append-only audit log", "NOTIFY keeps instances in step"], kind: "store" },
          ],
        },
      ],
      links: ["JWT → /api/** · API key → /sdk/** · the SDK streams, or polls every 5 s", "one service layer"],
      caption:
        "Two API surfaces, deliberately separate: the dashboard may show an error, the SDK must degrade silently. If the API is down, the SDK keeps serving its last ruleset. Each write announces itself through PostgreSQL, so every instance rebuilds its cache and tells its streams.",
    },
    cover: {
      src: "/images/flaglane/flag-light.webp",
      srcDark: "/images/flaglane/flag-dark.webp",
      alt: "Flaglane's dashboard: a flag's targeting rules in production",
      width: 1600,
      height: 992,
      frame: "screen",
    },
    highlights: [
      "A Spring Boot API and a React dashboard for flags, targeting rules, user overrides, percentage rollouts and a kill switch.",
      "A TypeScript SDK that evaluates in memory, p99 under 4 µs, and hears of a change over a live stream in about 30 ms.",
      "If Flaglane goes down, applications keep running on the last ruleset they had. Released as v0.1.0: an image for x86-64 and Arm, and the SDK on npm.",
    ],
    deep: [
      {
        title: "The same bucket everywhere",
        body: "MurmurHash3 of salt and user key, mod 10,000, identical in Java and TypeScript and checked against vectors from the C reference. Raising a rollout never takes a feature away.",
      },
      {
        title: "Told, not asking",
        body: "A Server-Sent Events stream names each new ruleset version; without one, an ETag makes an unchanged poll an empty 304. Gzipped once when built: 506 KiB sent as 8 KiB.",
      },
      {
        title: "Locked down by default",
        body: "Hashed, scoped API keys, rate limits, an audit log the database itself keeps append-only, and an application role with no DDL rights.",
      },
      {
        title: "Measured, with the method",
        body: "A benchmark doc that records the hardware, the commit and the method behind every number, including the one target it still misses.",
      },
    ],
    how: "p99 under 4 µs in memory · changes over SSE in ~30 ms, 5 s polling without · keeps serving the last ruleset if the API is down",
    figures: ["flaglaneP99", "flaglanePropagation", "flaglaneTests", "flaglaneDecisions"],
    sections: [
      {
        title: "Shipping and releasing are different events",
        body: [
          "Most teams are forced to do them at the same time, which makes every release a risk and every rollback a deploy. With Flaglane, code ships with the feature behind a flag, and who sees it becomes a runtime decision: turn it on for a few users, roll it out to a percentage of traffic, and turn it off again within seconds.",
        ],
      },
      {
        title: "How a flag decides",
        body: [
          "A user gets the value of the first of these that applies: a user override, the first targeting rule that matches, the percentage rollout, then the fallthrough value. The kill switch sits above all of them: one confirmed action turns a flag off in an environment, whatever its rules say.",
          "A rollout puts each user in one of 10,000 buckets by hashing the flag's salt and the user's key. The bucket is stable across servers, restarts and redeploys, and because a user is in when their bucket is below the rollout, raising the percentage only ever adds people. Try it below: this is Flaglane's bucketing, running in your browser.",
        ],
        figure: "rollout",
      },
      {
        title: "When Flaglane is down",
        body: [
          "The SDK downloads its environment's full ruleset once and evaluates every flag in memory. It holds a stream to Flaglane that names each new version of the ruleset, so a change, the kill switch included, is in use within moments; whenever it has no stream, it polls every five seconds, which costs an empty response while nothing has changed. If Flaglane cannot be reached, the application keeps running on the last ruleset it had, and failing that, on the default written in code. Flaglane being down must never take an application down.",
          "The demo shop below shows it end to end: a rollout raised from 30% to 60% lights more of the 100 visitors and turns none off, and with the API stopped, the shop carries on. CI runs the shop on every push and fails unless a change reaches it within a second over its stream, within the poll interval without one, and it keeps working with the API stopped.",
        ],
        shots: [
          {
            src: "/images/flaglane/shop-30.webp",
            alt: "The demo shop: new-checkout across 100 visitors, 29 of them lit at a 30% rollout",
            width: 1600,
            height: 898,
            frame: "screen",
            caption: "30% rollout: 29 of 100 visitors get the new checkout.",
          },
          {
            src: "/images/flaglane/shop-api-down.webp",
            alt: "The demo shop at a 60% rollout with 53 of 100 lit, and the SDK reporting that Flaglane could not be reached and it is serving the last ruleset",
            width: 1600,
            height: 898,
            frame: "screen",
            caption: "60%, with the API stopped: 53 lit, every earlier one still lit, and “serving the last ruleset and retrying”.",
          },
        ],
      },
      {
        title: "The dashboard",
        body: [
          "A React and TypeScript dashboard served by the API from its own origin: flags per environment, a rules editor, user overrides, the rollout and its fallthrough, the kill switch, API keys and the audit trail. Each control is explained in plain words where it sits, such as what a rollout does to the users who already have a flag.",
        ],
        shots: [
          {
            src: "/images/flaglane/flags-light.webp",
            srcDark: "/images/flaglane/flags-dark.webp",
            alt: "The flags in production, each with its state and rollout",
            width: 1600,
            height: 800,
            frame: "screen",
          },
          {
            src: "/images/flaglane/audit-light.webp",
            srcDark: "/images/flaglane/audit-dark.webp",
            alt: "The audit trail: every change, who made it and what it changed",
            width: 1600,
            height: 992,
            frame: "screen",
          },
        ],
      },
      {
        title: "Releasing it",
        body: [
          "Version 0.1.0 went out on 9 November 2026: a container image on GitHub's registry, built for x86-64 and Arm with a provenance attestation and an SBOM, and the SDK on npm, published through npm's staged publishing and approved with two-factor authentication. After publishing, the release workflow pulls the image and runs it on an x86-64 and an Arm machine, as anyone would.",
          "Version 0.2 is built and passing CI on main, with its release notes written: changes reach applications over a stream, and several instances can run behind one address. It is not tagged yet, so the published image and SDK are still 0.1.0.",
        ],
      },
      {
        title: "Several instances, one truth",
        deep: true,
        body: [
          "Each write's own transaction calls pg_notify before it commits, naming the environment or API key it changed. Every instance listens on a connection of its own: it rebuilds an announced environment, which tells its streams, and reloads its keys on an announced key, so a key revoked through one instance is refused by all of them. Each time it reconnects it catches up on what it missed, and a reconciliation every minute stays as the backstop.",
          "One test runs two instances side by side: a key, a change and a stream event cross between them within a second, a revoke through one is refused by the other, and an instance cut off from the database catches up.",
        ],
      },
      {
        title: "Security decisions",
        deep: true,
        body: [
          "The stack runs PostgreSQL with two roles: one owns the schema and runs migrations, the other runs the application with no DDL rights, and the API never sees the superuser. API keys are hashed and scoped to an environment, and server and client keys are separate, so a browser key cannot read a backend-only flag, and user overrides never reach a browser, because user keys identify real people.",
          "Sign-in and registration are rate-limited per address, serving is rate-limited per key, and the audit log is append-only in the database itself, not just in the code. The dashboard keeps its session token in memory only: a reload asks for the password again, because the token is stored nowhere a script or another tab could read it.",
        ],
        shots: [
          {
            src: "/images/flaglane/keys-light.webp",
            srcDark: "/images/flaglane/keys-dark.webp",
            alt: "API keys for production: a server key and a client key, shown by prefix only",
            width: 1600,
            height: 992,
            frame: "screen",
          },
        ],
      },
      {
        title: "Measured, with the method",
        deep: true,
        body: [
          "Every figure in the benchmark doc records how it was produced, on what hardware and against which commit. In-process evaluation meets its 25 µs budget with room to spare: p99 about 1 µs in the server's engine and 2.4 to 3.9 µs in the SDK. Over 200 changes, a streaming SDK held the new ruleset 27 to 30 ms after the change was sent at the median and 150 ms at worst, most of it the server's own write; a polling one, within five seconds.",
          "Serving the full ruleset meets its 50 ms target for one client, but not yet for sixteen at once: p99 43 to 65 ms after compression, above target in three runs of four. That row stays in the table.",
        ],
      },
      {
        title: "What I chose not to build",
        deep: true,
        body: [
          "No regular-expression targeting: neither Java nor JavaScript can put a timeout on a regex match, so a bad pattern would stall the thread evaluating it, which with in-process evaluation is the application's thread. CONTAINS, STARTS_WITH and ENDS_WITH cover the cases instead.",
          "Version 0.x also leaves out multivariate flags, experiment statistics and rate limits shared between instances. Streaming and running several instances were cut from 0.1 to ship it on time, then built for 0.2. Each of these is a recorded decision, not an oversight.",
        ],
      },
    ],
    limits: [
      "Streaming and several instances are on main and pass CI, but v0.2.0 is not tagged yet: the published image and the SDK on npm are 0.1.0.",
      "Rate limits are per instance: across n instances, a key may spend up to n allowances.",
      "Signing out discards the dashboard's token in the browser; there is no server-side revocation list yet.",
    ],
  },
  {
    slug: "waypoint",
    name: "Waypoint Logistics",
    tagline: "A live operations platform that follows an order from a store's request, through the depot and the dock, to its delivery.",
    kind: "team",
    team: "Team SynapX · 9 people",
    period: "Sep – Oct 2026",
    status: "Live",
    context: "Tech-Triathlon 2026",
    myPart: "Most of the Loader workspace, and the offline layer under it.",
    credits:
      "In the Loader, teammate Sachintha Dilshan built the loading checklist, the plan-change takeover, the activity log and the Keycloak sign-in. The other four workspaces, the FastAPI backend and the deployment were built by the rest of team SynapX.",
    stack: ["Next.js", "TypeScript", "React", "IndexedDB", "Service Worker", "PWA"],
    links: [
      { label: "Live site", href: "https://synap-x-waypoint-logistics-8thu.vercel.app" },
      { label: "Code", href: gh("n1s1th/SynapX_WaypointLogistics") },
    ],
    architecture: {
      tiers: [
        {
          label: "Next.js app on Vercel · five role areas",
          nodes: [
            { name: "Store manager", lines: ["/store · orders, receipts"] },
            { name: "Dispatcher", lines: ["/dispatcher · allocation, routing"] },
            { name: "Loader", lines: ["/loader · shared dock tablet", "offline-first PWA"], mine: true },
            { name: "Driver", lines: ["/driver · PWA, live map"] },
            { name: "Admin", lines: ["/admin · users, fleet"] },
          ],
        },
        {
          label: "On the dock tablet",
          nodes: [
            { name: "IndexedDB outbox", lines: ["every write queued first", "carries plan_version + session"], mine: true },
            { name: "Service worker", lines: ["run pages kept offline", "cleared on sign-out"], mine: true },
            { name: "Sync", lines: ["replays in order on reconnect", "catches stale-plan conflicts"], mine: true },
          ],
        },
        {
          label: "Platform",
          nodes: [
            { name: "Keycloak", lines: ["sign-in (OIDC + PKCE), roles"], kind: "external" },
            { name: "FastAPI backend", lines: ["23 route groups", "business rules, SQLAlchemy"] },
            { name: "Neon PostgreSQL", lines: ["47 tables · 31 migrations"], kind: "store" },
            { name: "Cloudflare R2", lines: ["delivery and issue photos"], kind: "external" },
          ],
        },
      ],
      links: ["the Loader's actions", "REST / JSON with a bearer token"],
      caption:
        "One web app, one API, one database. Highlighted: what I built. The rest is team SynapX's, as drawn in the architecture doc in the repository.",
    },
    cover: {
      src: "/images/waypoint/queue.webp",
      alt: "Waypoint's Loader workspace on a tablet: the loading queue at Peliyagoda DC, with runs by dock",
      width: 1200,
      height: 1200,
      frame: "screen",
    },
    highlights: [
      "Built the Loader's component kit, live loading queue, issue flagging and confirm-and-release, against the API contract with a mock server.",
      "Made it work offline: actions queue in IndexedDB and replay on reconnect, and a service worker keeps the screens available.",
      "Caught the hard case: a write made against an old version of the dispatcher's plan comes back as a conflict, not a silent overwrite.",
    ],
    deep: [
      {
        title: "An outbox, not a hope",
        body: "Every write carries the plan version and the loader's session, waits in an IndexedDB outbox, and syncs in order on reconnect.",
      },
      {
        title: "Stale plans, caught",
        body: "A write against a plan the dispatcher has since changed is detected as a stale-plan conflict and shown to the loader.",
      },
      {
        title: "Release you can take back",
        body: "Releasing a truck opens a 10-second undo. Release and undo are never queued offline, because they need the server's answer.",
      },
      {
        title: "Ready before the backend",
        body: "Built against the API contract with a mock server that refuses the same requests the API does.",
      },
    ],
    how: "IndexedDB outbox + service worker · stale-plan conflicts caught on sync · 10 s undo on release",
    sections: [
      {
        title: "The platform",
        body: [
          "Waypoint follows an order through five roles: a store manager requests goods, a dispatcher allocates a vehicle and a dock, loaders load it, a driver delivers it, and the store confirms receipt. It runs live with 120 outlets, 63 vehicles and two depots. Team SynapX built it for Tech-Triathlon 2026.",
        ],
      },
      {
        title: "My part: the Loader workspace",
        body: [
          "Loaders work from a shared tablet at the dock, where the connection comes and goes. I built most of their workspace, about 70% of its commits: the component kit, the live loading queue, issue flagging, and confirm-and-release with a 10-second undo, plus a 10-minute idle sign-out for a shared tablet.",
          "I built it against the API contract with a mock server that refuses the same requests the real API does, so the screens were ready, and honest about errors, before the backend was.",
        ],
        shots: [
          {
            src: "/images/waypoint/queue.webp",
            alt: "The loading queue on a tablet: summary tiles, then each dock's trucks with departure time, load progress and flags",
            width: 1200,
            height: 1200,
            frame: "screen",
            caption: "The live loading queue on a dock tablet.",
          },
          {
            src: "/images/waypoint/issues.webp",
            alt: "Issues: one order missing and waiting on the dispatcher, one damaged and answered",
            width: 720,
            height: 1599,
            frame: "phone",
            caption: "Flags waiting on the dispatcher, and the answers.",
          },
          {
            src: "/images/waypoint/ready.webp",
            alt: "Confirm and release: RUN-022 ready to depart, released by Nimal S.",
            width: 720,
            height: 1599,
            frame: "phone",
            caption: "A released run, ready to depart.",
          },
        ],
      },
      {
        title: "Working offline",
        body: [
          "Every write goes into an IndexedDB outbox first, carrying the plan version and the loader's session. When the tablet reconnects, the outbox syncs in order. If the dispatcher has changed the plan in the meantime, the write is detected as a stale-plan conflict and shown to the loader instead of being silently applied.",
          "A service worker keeps each run's pages and scripts available offline and clears them on sign-out. A release or an undo is never queued while offline, because the loader needs the server's answer before the truck leaves.",
        ],
        shots: [
          {
            src: "/images/waypoint/offline-harness.webp",
            alt: "The component kit's offline test panel: online, pending, stale, failed and syncing counts for RUN-021, above its orders",
            width: 1200,
            height: 744,
            frame: "screen",
            caption: "The offline test panel I used to watch the outbox: pending, stale, failed, syncing.",
          },
        ],
      },
    ],
    limits: [
      "The live site's Loader needs a judge account. These screenshots come from the Loader running locally against its mock transport.",
    ],
  },
  {
    slug: "fairreach",
    name: "FairReach",
    tagline: "Five AI agents that coordinate flood relief, so the hardest-hit villages are served first, not the easiest to reach.",
    kind: "team",
    team: "Team Mora Vortex · 4 people",
    period: "Sep 2026",
    status: "Finalist",
    context: "CodeSplash 2026 AI Agent Hackathon, University of Kelaniya",
    award: "Finalist",
    myPart: "Agent A1, the Listener: every report enters the system through it.",
    credits:
      "Devmith Amarasekara led the team and built the shared Coverage Ledger, the orchestration and A2, the Analyst. Thisaru Ramanayaka built A3, the Forecaster, and A4, the Navigator. Sachintha Dilshan built A5, the Dispatcher, the dashboard and the deployment.",
    stack: ["Python", "FastAPI", "Pydantic", "pgvector", "LLMs on Groq", "Open-Meteo"],
    links: [],
    architecture: {
      tiers: [
        {
          label: "Reports in",
          nodes: [
            { name: "Voice notes and social posts", lines: ["Sinhala, Tamil, English"] },
            { name: "Bulletins and officers", lines: ["DMC, village officers"] },
            { name: "Live disaster feeds", lines: ["GDACS, ReliefWeb"], kind: "external" },
          ],
        },
        {
          label: "Agents · LangGraph",
          nodes: [
            { name: "A1 Listener", lines: ["redact, translate, merge", "verify against rain and river"], mine: true },
            { name: "A2 Analyst", lines: ["silence reasoning", "fair ranking"] },
            { name: "A3 Forecaster", lines: ["cut off in 24 to 72 h?"] },
            { name: "A4 Navigator", lines: ["open roads on OpenStreetMap"] },
            { name: "A5 Dispatcher", lines: ["teams, human approvals", "WhatsApp / SMS"] },
          ],
        },
        {
          label: "Shared record",
          nodes: [
            { name: "Coverage Ledger API", lines: ["the only way in or out", "every write audited"] },
            { name: "PostgreSQL", lines: ["PostGIS for villages", "pgvector for duplicates"], kind: "store" },
            { name: "Open-Meteo · GloFAS", lines: ["observed rain, river flow"], kind: "external" },
          ],
        },
      ],
      links: ["everything enters through A1", "agents never message each other: they read and write the ledger"],
      caption:
        "A blackboard design: the agents share state only through the ledger, so one can fail without stopping the others. Highlighted: A1, my part.",
    },
    cover: {
      src: "/images/fairreach/dashboard.webp",
      alt: "FairReach's coordinator dashboard: villages ranked by unmet need, decisions waiting on a coordinator, and reports A1 could not settle",
      width: 1600,
      height: 1111,
      frame: "screen",
    },
    highlights: [
      "Reads reports from voice notes, social posts, officials and bulletins, in Sinhala, Tamil and English.",
      "Removes phone numbers, NIC numbers and emails before anything else happens.",
      "Merges duplicates and checks claims against observed rainfall and river data: confirmed, escalated to a human, or refuted.",
    ],
    deep: [
      {
        title: "A rule decides, not the model",
        body: "Supported and credible (≥ 0.60) is confirmed; contradicted and low-trust (< 0.35) is refuted; anything else goes to a human. The LLM may only make a verdict more cautious.",
      },
      {
        title: "Trust that learns",
        body: "Sources combine by noisy-OR across distinct sources, so twenty reposts count once. Being wrong costs trust 1.5 times faster than being right earns it.",
      },
      {
        title: "Duplicates, by meaning",
        body: "Embeddings in pgvector match reports about the same village and incident within 48 hours, whatever language they came in.",
      },
      {
        title: "Nothing silently dropped",
        body: "Unknown places are parked and retried. Missing weather data escalates, never refutes. A refuted rumour still counts as contact from that village.",
      },
    ],
    how: "PII removed first · pgvector duplicates · rule-based verdicts the LLM can only make more cautious",
    sections: [
      {
        title: "The problem",
        body: [
          "When Cyclone Ditwah flooded all 25 districts of Sri Lanka in November 2025, aid was not short; coordination was. Many groups delivered at once with no shared record, so roadside towns were served again and again while cut-off villages, often unable even to call for help, got nothing.",
          "FairReach keeps one shared record of need for every village. Five agents read reports, notice villages that have gone silent, forecast which roads will close, and decide which relief team should go where, by which open road, and why. Humans approve the risky decisions.",
        ],
      },
      {
        title: "My part: A1, the Listener",
        body: [
          "Nothing enters the shared record except through A1. It turns messy reports, from voice notes, social media, district bulletins, village officers and live disaster feeds, into facts the other agents can rely on.",
        ],
        figure: "a1-pipeline",
      },
      {
        title: "Rumour, fact, or a human's call",
        body: [
          "A material claim (a flood, landslide or road cut affecting many households) needs physical evidence. Observed rainfall of 20 mm or more, or river discharge of 50 m³/s, supports it. Supported and credible means confirmed; contradicted and low-trust means refuted; anything else is escalated to a coordinator. The LLM explains the verdict and may only downgrade a confirmation to an escalation, never the other way.",
          "In the demo, a Sinhala voice note, a Tamil Facebook post and an English bulletin about Gilimale merge into one confirmed incident (combined credibility 0.96). A viral post claiming 500 families trapped in Pelmadulla is refuted: one low-trust source, and the rain gauges disagree. A village officer's claim about Elapatha is too trusted to refute but unsupported by the data, so it goes to a human.",
        ],
        shots: [
          {
            src: "/images/fairreach/dashboard.webp",
            alt: "The coordinator dashboard after a cycle, with the Elapatha report A1 escalated shown on the right with its rainfall and river evidence",
            width: 1600,
            height: 1111,
            frame: "screen",
            caption: "The team's coordinator dashboard (built by Sachintha) after one cycle. Right: the Elapatha report A1 escalated, with its evidence.",
          },
        ],
      },
      {
        title: "Trust that learns",
        deep: true,
        body: [
          "Each source type starts with a trust weight: the Disaster Management Centre 0.90, a village officer 0.80, a hotline or voice note 0.50, social media 0.20. A confirmation moves a weight up by a fifth of the remaining distance; a refutation moves it down 1.5 times as fast. An incident's credibility combines its distinct sources by noisy-OR, so twenty reposts from one account count once.",
          "A delivery confirmed by a relief team is independent proof that the need was real: it confirms the escalated incidents in that village and raises their sources' trust.",
        ],
      },
      {
        title: "Nothing silently dropped",
        deep: true,
        body: [
          "A report whose place matches no village is parked and retried each cycle; an ambiguous one is resolved to the wider division and flagged, so it never counts as contact from a specific village. If weather data is missing, a claim is escalated rather than refuted, so a source is never penalised for our failed lookup.",
          "Contact is recorded before the verdict: even a refuted rumour proves someone in that village has a working phone, which keeps the Analyst's silence reasoning correct.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/awards/codesplash.webp",
        photo: true,
        alt: "Team Mora Vortex on stage at the CodeSplash 2026 grand finale",
        width: 1280,
        height: 853,
        frame: "plain",
        caption: "The grand finale, CodeSplash 2026, University of Kelaniya.",
      },
    ],
    limits: [
      "The villages and needs are a realistic synthetic scenario; the road network is real OpenStreetMap data. For a repeatable demo, translation and rainfall are scripted, while every decision runs for real.",
      "The code is in a private competition repository.",
    ],
  },
  {
    slug: "sentrio",
    name: "Sentrio",
    tagline: "A Chrome extension that warns Sri Lankan bank customers when a page is phishing for their login.",
    kind: "team",
    team: "Team Mora Vortex · 4 people",
    period: "May – Jun 2026",
    status: "Top 3",
    context: "Aurora 2026 AI Ideathon, University of Sri Jayewardenepura",
    award: "2nd runner-up",
    myPart: "The whole interface: the popup, the warning overlay injected into pages, and the feedback actions.",
    credits:
      "Devmith Amarasekara built the extension shell, the local checks and the integration. Sachintha Dilshan built the LLM reasoning layer. Thisaru Ramanayaka built the personal trust profile that learns from feedback.",
    stack: ["React", "JavaScript", "Chrome Extensions (MV3)", "Parcel"],
    links: [{ label: "Code", href: gh("Devmith0702/sentrio") }],
    architecture: {
      tiers: [
        {
          label: "In the page",
          nodes: [
            { name: "Content script", lines: ["DOM and URL analysis", "homoglyph and subdomain checks"] },
            { name: "Warning overlay", lines: ["React, injected once", "isolated from the page's styles"], mine: true },
          ],
        },
        {
          label: "Extension · Manifest V3",
          nodes: [
            { name: "Background service worker", lines: ["builds the prompt, grounding", "falls back on API errors"] },
            { name: "Popup", lines: ["React, reads the active tab"], mine: true },
            { name: "Trust profile", lines: ["IndexedDB", "learns from feedback"], kind: "store" },
          ],
        },
        {
          label: "Reasoning",
          nodes: [{ name: "Groq · Llama 3.3 70B", lines: ["layer 2: LLM reasoning"], kind: "external" }],
        },
      ],
      links: ["page signals out, verdicts back", "signals sent for reasoning"],
      caption:
        "Three layers of checking (local signals, an LLM, a profile that learns), and one interface over them. Highlighted: the interface, my part.",
    },
    cover: {
      src: "/images/sentrio/high.webp",
      alt: "Sentrio's high-risk warning: a lookalike bank domain registered three days ago, with a button to leave the page",
      width: 700,
      height: 812,
      frame: "card",
      position: "50% 38%",
    },
    highlights: [
      "Five risk levels, from Safe to Critical, each with its own action: proceed, proceed with caution, or leave the page.",
      "A React overlay injected into any page, isolated from the page's own styles.",
      "Mark as Safe and Confirm Threat feed the trust profile that teaches the extension what each user trusts.",
    ],
    deep: [
      {
        title: "One overlay, any page",
        body: "Injected once, into a fixed root reset with all: initial at the highest z-index, whose wrapper lets clicks pass through to the page.",
      },
      {
        title: "Popup that knows the tab",
        body: "Reads the active tab through the Chrome Tabs API, so the popup always names the site being checked.",
      },
      {
        title: "Testable without the extension",
        body: "A test page renders every risk level and fires mock runtime messages, so the UI could be checked in any browser.",
      },
      {
        title: "Separate bundles",
        body: "Parcel builds for the popup, the overlay and the trust profile, so each part loads only what it needs.",
      },
    ],
    how: "React overlay injected into any page, isolated from its styles · popup reads the active tab",
    sections: [
      {
        title: "The idea",
        body: [
          "Phishing aimed at Sri Lankan bank customers tends to look right: a lookalike domain, a cloned login form, a certificate issued days ago. Sentrio checks a page in three layers, local signals, reasoning by a language model (Llama 3.3 70B on Groq) and a personal trust profile that learns, and tells the user what it found in plain words.",
        ],
      },
      {
        title: "My part: everything the user sees",
        body: [
          "I designed and built the interface: the popup that reads the active tab, the warning overlay injected into web pages, and the risk-based actions with Mark as Safe and Confirm Threat feedback. Each of the five risk levels has its own colour, wording and action, from Proceed anyway to Leave this page.",
          "I also built a test page that renders every risk level and fires mock runtime messages, so the whole interface could be checked in an ordinary browser tab, and set up the Parcel build.",
        ],
        shots: [
          { src: "/images/sentrio/safe.webp", alt: "Safe: a verified banking domain", width: 700, height: 785, frame: "card" },
          { src: "/images/sentrio/medium.webp", alt: "Medium risk: a suspicious SSL certificate", width: 700, height: 823, frame: "card" },
          { src: "/images/sentrio/critical.webp", alt: "Critical: typosquatting and impersonation of a bank", width: 700, height: 812, frame: "card" },
        ],
      },
    ],
    gallery: [
      {
        src: "/images/awards/aurora.webp",
        photo: true,
        alt: "Team Mora Vortex receiving the second runner-up award at Aurora 2026",
        width: 1280,
        height: 1075,
        frame: "plain",
        caption: "Second runner-up, Aurora 2026 AI Ideathon.",
      },
    ],
  },
  {
    slug: "swiftdrop",
    name: "SwiftDrop",
    tagline: "An island-wide courier platform: live tracking, a merchant API with webhooks, dispatch and courier apps, as Spring Boot microservices.",
    kind: "team",
    team: "Team of 9",
    period: "Oct – Dec 2026",
    status: "Live",
    context: "Enterprise Application Development, University of Moratuwa",
    myPart: "The parcel service (bookings, merchant orders, tracking numbers, the status state machine, a reliable event outbox and live tracking) with its design diagrams, and the customer screens: booking, My deliveries and the public tracking page.",
    credits: "The gateway, the other six services, the dispatcher, courier, merchant and admin screens, and the Kubernetes deployment were built by the rest of the team.",
    stack: ["Java 21", "Spring Boot", "PostgreSQL", "Flyway", "RabbitMQ", "JUnit", "Testcontainers", "React", "TypeScript", "Vitest"],
    links: [
      { label: "Live site", href: "https://swiftdrop.space" },
      { label: "Code", href: gh("Sachintha-dilshan49/SwiftDrop") },
    ],
    architecture: {
      tiers: [
        {
          label: "Clients · one React app",
          nodes: [
            { name: "Customer screens", lines: ["booking, My deliveries", "live tracking page (SSE)"], mine: true },
            { name: "Staff screens", lines: ["dispatchers, couriers", "merchants, admins"] },
            { name: "Partner stores", lines: ["merchant API, webhooks"], kind: "external" },
          ],
        },
        {
          label: "Spring Boot services",
          nodes: [
            { name: "auth", lines: ["JWT"] },
            { name: "pricing", lines: ["fees, routes"] },
            { name: "parcel", lines: ["bookings, tracking numbers", "state machine, outbox", "live tracking, PDF receipts"], mine: true },
            { name: "dispatch", lines: ["couriers, proofs"] },
            { name: "merchant", lines: ["partner API"] },
            { name: "notification", lines: ["email, SMS, webhooks"] },
            { name: "ai-assistant", lines: ["MCP tools: my parcels, tracking"] },
          ],
        },
        {
          label: "Integration and data",
          nodes: [
            { name: "RabbitMQ", lines: ["parcel.events exchange", "notification, webhook and tracking queues"] },
            { name: "PostgreSQL", lines: ["one database per service"], kind: "store" },
            { name: "Redis · MinIO", lines: ["MinIO holds delivery proofs"], kind: "store" },
          ],
        },
      ],
      links: ["api-gateway: JWT check, routing, rate limits", "ParcelStatusChanged events"],
      caption:
        "Seven services behind one gateway, talking through events. Highlighted: my parts, the parcel service and the customer screens. My own component diagram of the service is at the top of the page.",
    },
    cover: {
      src: "/images/swiftdrop/state.webp",
      alt: "The parcel status state diagram: created, picked up, in transit, out for delivery, then delivered or failed",
      width: 1200,
      height: 1777,
      frame: "card",
    },
    hero: {
      src: "/images/swiftdrop/architecture.webp",
      alt: "Architecture of the parcel service: gateway, internal API, pricing client, database and RabbitMQ outbox publisher",
      width: 1800,
      height: 1255,
      frame: "card",
    },
    highlights: [
      "Customers book parcels and partner stores create orders through an API; each parcel gets a tracking number and a price from the pricing service.",
      "A state machine decides which status changes are allowed and who may make them, and every change writes its history and an outbox event in one transaction, so notifications, webhooks and live tracking never miss one.",
      "Anyone with a tracking number can follow a parcel live on a phone-first page, which shows its progress and no personal data.",
    ],
    deep: [
      {
        title: "A transactional outbox",
        body: "Status, history row and ParcelStatusChanged event commit together; the event is published to RabbitMQ afterwards, so none is lost.",
      },
      {
        title: "Live, and public-safe",
        body: "Server-Sent Events: a snapshot, then one event per change, read once per event from its queue. No names, phones, addresses or notes.",
      },
      {
        title: "Designed first",
        body: "State, sequence, ER and architecture diagrams came before the code, one for each flow the service owns.",
      },
      {
        title: "Tested as it grows",
        body: "229 tests: 166 for the service, on real PostgreSQL and RabbitMQ via Testcontainers among them, and 63 for the screens.",
      },
    ],
    how: "Outbox event per status change · live tracking over SSE · state machine with RFC 7807 refusals · 229 tests",
    sections: [
      {
        title: "The platform",
        body: [
          "SwiftDrop is a courier platform for the whole island: customers book and track parcels live, partner stores create orders through an API and receive webhooks, and dispatchers assign parcels to couriers. Seven Spring Boot services sit behind one gateway and talk through RabbitMQ events. Nine of us built it for Enterprise Application Development, and it runs live at swiftdrop.space: GitHub Actions builds an image for each service and Helm deploys them to a Kubernetes (k3s) server on AWS Lightsail.",
        ],
      },
      {
        title: "My part: the parcel service",
        body: [
          "I own the parcel service. It takes customer bookings and merchant orders, issues tracking numbers, asks the pricing service for the fee with its route, speed and breakdown, stores recipients, lists and shows parcels, builds a PDF receipt with the fee breakdown, and moves parcels through their statuses.",
          "A state machine decides which transitions are allowed and who may make them, and a refused one explains itself as an RFC 7807 problem: wrong token 401, wrong role 403, unknown parcel 404, a skipped or reversed status 409. Every transition happens in one database transaction: the parcel's status, a history row (who, in what role, when, with what note or proof) and an outbox event. The event later drives email and SMS, the merchant's webhook, report counters and the live tracking page, and because it was written in the same transaction, none of them can miss a change.",
        ],
        shots: [
          {
            src: "/images/swiftdrop/state.webp",
            alt: "State diagram of the parcel status lifecycle, with notes on transactions, permissions and rejected requests",
            width: 1200,
            height: 1777,
            frame: "card",
            caption: "The status lifecycle I designed before writing the state machine.",
          },
        ],
      },
      {
        title: "Live tracking, end to end",
        body: [
          "Each status change reaches the tracking queue as an event, and the parcel service pushes it to every browser following that parcel over Server-Sent Events. A stream opens with a snapshot of the parcel, then gets one event per change, and closes once the parcel is delivered or failed. Anyone with the tracking number may watch, so what it carries is deliberately thin: the status and its history, size and weight, and no IDs, names, phone numbers, addresses or notes.",
          "The consumer stores each event's ID before pushing it, so a message delivered twice reaches no browser twice. A heartbeat keeps idle streams open through proxies, streams are capped per parcel and per instance, and a browser that reconnects gets a fresh snapshot rather than a replay.",
        ],
      },
      {
        title: "The customer screens",
        body: [
          "I also built the screens customers use, in the team's React and TypeScript app: a booking form with its zones and validation rules, which never sends a fee because the service asks the pricing service for it; My deliveries, with each parcel's details and history; and the public tracking page, phone-first, which says when it is live and updates itself as the status changes.",
        ],
      },
      {
        title: "Inside the parcel service",
        deep: true,
        body: [
          "The service has one database of its own, receives requests through the gateway (customers) and an internal API with a shared token (other services), and publishes to the parcel.events topic exchange.",
        ],
        shots: [
          {
            src: "/images/swiftdrop/architecture.webp",
            alt: "Architecture of the parcel service: gateway, internal API, pricing client, database and RabbitMQ outbox publisher",
            width: 1800,
            height: 1255,
            frame: "card",
          },
        ],
      },
    ],
    limits: [
      "Live tracking streams are held in memory on one instance; running several would need a queue per instance, which Compose's single instance does not.",
      "The receipt PDF can be downloaded through the API, but no screen offers it yet.",
    ],
  },
  {
    slug: "corehr",
    name: "CoreHR",
    tagline: "An HR management system: recruitment with AI CV screening, leave, documents and role-based access.",
    kind: "team",
    team: "Team of 5",
    period: "Jan – Aug 2026",
    status: "Team project",
    myPart: "Authentication and two-factor sign-in, the role-based dashboard, messaging, notifications and time tracking.",
    credits: "Recruitment and AI screening, documents, employees and leave were built by the rest of the team.",
    stack: ["FastAPI", "Python", "SQLAlchemy", "Alembic", "PostgreSQL", "Next.js", "TypeScript", "TOTP"],
    links: [{ label: "Code", href: gh("Sachintha-dilshan49/hrm-system") }],
    architecture: {
      tiers: [
        {
          label: "Next.js app",
          nodes: [
            { name: "Sign-in, 2FA and recovery", lines: ["login, verify OTP, reset"], mine: true },
            { name: "Dashboard and inbox", lines: ["role-based widgets, search", "messages, notifications"], mine: true },
            { name: "HR screens", lines: ["recruitment, documents", "leave, employees"] },
          ],
        },
        {
          label: "FastAPI modular monolith",
          nodes: [
            { name: "Auth", lines: ["JWT + refresh tokens", "TOTP 2FA, rate limits"], mine: true },
            { name: "Messages · notifications", lines: ["inbox, archive, retention"], mine: true },
            { name: "Time tracking", lines: ["UTC, local day boundaries"], mine: true },
            { name: "Recruitment · documents · leave · RBAC", lines: ["the rest of the team"] },
          ],
        },
        {
          label: "Data and services",
          nodes: [
            { name: "PostgreSQL", lines: ["SQLAlchemy, Alembic"], kind: "store" },
            { name: "AI screening service", lines: ["FastAPI, PyMuPDF", "LLM providers"] },
            { name: "Scheduled jobs", lines: ["APScheduler behind", "PostgreSQL advisory locks"] },
          ],
        },
      ],
      links: ["REST with JWT access and refresh tokens", null],
      caption: "One FastAPI backend split into modules, with CV screening as its own service. Highlighted: the modules I built.",
    },
    cover: {
      src: "/images/corehr/dashboard.webp",
      alt: "CoreHR's dashboard for an admin: a running time tracker, the month's calendar, notifications, attendance, events and approvals",
      width: 1600,
      height: 1000,
      frame: "screen",
    },
    highlights: [
      "Sign-in with access and refresh tokens, TOTP two-factor authentication and OTP password recovery.",
      "Rate limits on sensitive endpoints and hardened cookies.",
      "A role-based dashboard, an internal inbox, a notification centre and a time tracker.",
    ],
    deep: [
      {
        title: "Two factors, recoverable",
        body: "TOTP set up from a QR code, with OTP-by-email recovery, both rate-limited.",
      },
      {
        title: "Time that survives midnight",
        body: "Stored in UTC with day boundaries kept local; an abandoned work day ends itself at midnight and the next starts with a notice.",
      },
      {
        title: "Notifications people control",
        body: "Archive, trash and retention settings, per category.",
      },
      {
        title: "One dashboard, many roles",
        body: "Widgets chosen by role, over the same API the rest of the system uses.",
      },
    ],
    how: "JWT + refresh tokens · TOTP 2FA · UTC time tracking with local day boundaries",
    sections: [
      {
        title: "The system",
        body: [
          "CoreHR covers an organisation's HR lifecycle: recruitment with AI-assisted CV screening, employee records, documents, leave and role-based access, in a FastAPI and Next.js modular monolith. Five of us built it.",
        ],
      },
      {
        title: "My part: getting in, safely",
        body: [
          "I built authentication: short-lived access tokens with refresh tokens, TOTP two-factor authentication, OTP password recovery, rate limits on the sensitive endpoints and hardened cookie settings, plus the security settings page where people change their password and set up 2FA.",
        ],
        shots: [
          {
            src: "/images/corehr/security.webp",
            alt: "Security settings: change password, and two-factor authentication with an authenticator app",
            width: 1600,
            height: 1000,
            frame: "screen",
            caption: "Security settings: password changes and two-factor setup.",
          },
        ],
      },
      {
        title: "My part: the everyday surface",
        body: [
          "I also built what people use every day: the role-based dashboard and its widgets, global search, the internal inbox, the notification centre with archiving and retention, and time tracking that stores times in UTC, keeps day boundaries local, and closes an abandoned work day at midnight on its own.",
        ],
        shots: [
          {
            src: "/images/corehr/dashboard.webp",
            alt: "The dashboard with the time tracker running, clocked in at 10:16 PM",
            width: 1600,
            height: 1000,
            frame: "screen",
            caption: "The dashboard, with the time tracker running. Run locally with seeded data.",
          },
        ],
      },
    ],
  },
];

export const featured = ["moneyora", "flaglane"] as const;

export function project(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
