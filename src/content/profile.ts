/** How I work: each principle points at the place in my repositories where it is visible. */
export const principles = [
  {
    title: "Measure, then claim",
    body: "Every number on this site has a source. Flaglane's benchmark doc records the hardware, commit and method behind each figure, including the target it still misses, and Moneyora keeps its counts in one file so they cannot drift apart.",
    evidence: [
      { label: "Flaglane benchmarks", href: "https://github.com/SanduniLiyanage/flaglane/blob/main/docs/BENCHMARKS.md" },
      { label: "Moneyora handoff", href: "https://github.com/SanduniLiyanage/Moneyora/blob/main/docs/HANDOFF.md" },
    ],
  },
  {
    title: "Let CI hold the line",
    body: "Rules nobody has to remember. Moneyora's CI fails a push that breaks the layering or drops domain coverage below 75%, and Flaglane's tests run against real PostgreSQL in Testcontainers rather than a mock of it.",
    evidence: [
      { label: "Moneyora's layer check", href: "https://github.com/SanduniLiyanage/Moneyora/blob/main/scripts/check_architecture.sh" },
      { label: "Flaglane's CI", href: "https://github.com/SanduniLiyanage/flaglane/blob/main/.github/workflows/ci.yml" },
    ],
  },
  {
    title: "Design for the bad day",
    body: "I start from what happens when the network, the server or the data lets you down: a finance app that never needs a connection, an outbox that replays on reconnect, an SDK that keeps the last ruleset, a verdict that escalates instead of guessing.",
    evidence: [
      { label: "Waypoint's offline outbox", href: "/projects/waypoint" },
      { label: "Flaglane, when it's down", href: "/projects/flaglane" },
    ],
  },
  {
    title: "Write decisions down",
    body: "Forty-one architecture decision records in Flaglane, an errata file in Moneyora for every place the code departs from its spec, and diagrams before code in SwiftDrop. The reasoning outlives my memory of it.",
    evidence: [
      { label: "Flaglane decisions", href: "https://github.com/SanduniLiyanage/flaglane/blob/main/docs/DECISIONS.md" },
      { label: "Moneyora errata", href: "https://github.com/SanduniLiyanage/Moneyora/blob/main/docs/SPEC_ERRATA.md" },
    ],
  },
] as const;

export type Achievement = {
  result: string;
  event: string;
  /** What the competition asked for. */
  challenge: string;
  organiser: string;
  year: string;
  team: string;
  /** What the team built or did. */
  summary: string;
  /** My part, where it is on record. */
  myPart?: string;
  tools: string[];
  project?: { name: string; slug: string };
  photo?: { src: string; width: number; height: number; alt: string };
};

export const achievements: Achievement[] = [
  {
    result: "2nd runner-up",
    event: "Aurora 2026 AI Ideathon",
    challenge: "University competition at the Aurora 2026 Conference on Computer Science",
    organiser: "University of Sri Jayewardenepura",
    year: "2026",
    team: "Mora Vortex",
    summary:
      "Sentrio: a Chrome extension that warns Sri Lankan bank customers about phishing pages, combining local checks, reasoning by a language model and a trust profile that learns from each user's feedback.",
    myPart: "I designed and built the whole interface: the popup, the warning overlay injected into pages, and the feedback actions.",
    tools: ["React", "Chrome Extensions (MV3)", "Groq · Llama 3.3 70B"],
    project: { name: "Sentrio", slug: "sentrio" },
    photo: { src: "/images/awards/aurora.webp", width: 1280, height: 1075, alt: "Team Mora Vortex on stage receiving the second runner-up award at Aurora 2026" },
  },
  {
    result: "Finalist",
    event: "CodeSplash 2026 AI Agent Hackathon",
    challenge: "AI Disaster Response Coordinator",
    organiser: "Computer Science Students' Association, University of Kelaniya",
    year: "2026",
    team: "Mora Vortex",
    summary:
      "FairReach: five AI agents that coordinate flood relief from one shared record, so the hardest-hit villages are served first rather than the easiest to reach.",
    myPart: "I built A1, the Listener: the agent that turns reports in Sinhala, Tamil and English into verified facts.",
    tools: ["Python", "LangGraph", "FastAPI", "PostgreSQL", "pgvector"],
    project: { name: "FairReach", slug: "fairreach" },
    photo: { src: "/images/awards/codesplash.webp", width: 1280, height: 853, alt: "Team Mora Vortex on stage at the CodeSplash 2026 grand finale" },
  },
  {
    result: "1st place, Round 1",
    event: "OctWave 3.0 Kaggle Hackathon",
    challenge: "Image classification on Kaggle",
    organiser: "IEEE Student Branch, University of Moratuwa",
    year: "2026",
    team: "Mora Vortex",
    summary:
      "The task was to classify frames from Tom & Jerry. Our team treated it as two binary detectors, one per character, built on EfficientNet-B3 and ConvNeXt, and scored 0.9444 on the public leaderboard, first in Round 1.",
    tools: ["EfficientNet-B3", "ConvNeXt"],
  },
];

export const education = [
  {
    school: "University of Moratuwa",
    award: "BSc (Hons) in Information Technology",
    period: "2024 – 2028 (expected)",
    detail: "Third year · CGPA 3.34 / 4.00",
  },
  {
    school: "Sujatha Vidyalaya, Matara",
    award: "G.C.E. Advanced Level, Physical Science",
    period: "2022",
    detail: "AAB in Combined Mathematics, Chemistry and Physics · Z-score 1.7495",
  },
] as const;

export const leadership = [
  { role: "Committee member", org: "INTECS, Faculty of Information Technology", period: "2025 – 2026" },
  { role: "Organising committee", org: "FIT Future Career Fair", period: "2026" },
  { role: "Organising committee", org: "FIT To School: ICT sessions for A/L students", period: "" },
] as const;

/** The toolbox, grouped, each tool with the projects where I used it. */
export const toolbox = [
  {
    group: "Languages",
    tools: [
      { name: "Java", in: ["Flaglane", "SwiftDrop"] },
      { name: "TypeScript", in: ["Flaglane", "Waypoint", "SwiftDrop"] },
      { name: "Dart", in: ["Moneyora"] },
      { name: "Python", in: ["FairReach", "CoreHR"] },
      { name: "JavaScript", in: ["Sentrio"] },
      { name: "SQL", in: ["Flaglane", "Moneyora", "SwiftDrop"] },
    ],
  },
  {
    group: "Backend",
    tools: [
      { name: "Spring Boot", in: ["Flaglane", "SwiftDrop"] },
      { name: "Spring Security", in: ["Flaglane"] },
      { name: "FastAPI", in: ["FairReach", "CoreHR"] },
      { name: "RabbitMQ", in: ["SwiftDrop"] },
      { name: "OpenAPI", in: ["Flaglane"] },
      { name: "JWT · TOTP 2FA", in: ["CoreHR"] },
    ],
  },
  {
    group: "Frontend and mobile",
    tools: [
      { name: "React", in: ["Flaglane", "SwiftDrop", "Sentrio"] },
      { name: "Next.js", in: ["Waypoint", "CoreHR", "this site"] },
      { name: "Flutter · Riverpod", in: ["Moneyora"] },
      { name: "PWA · IndexedDB", in: ["Waypoint"] },
      { name: "Tailwind CSS", in: ["CoreHR", "this site"] },
      { name: "Chrome extensions", in: ["Sentrio"] },
    ],
  },
  {
    group: "Data",
    tools: [
      { name: "PostgreSQL", in: ["Flaglane", "SwiftDrop", "CoreHR"] },
      { name: "pgvector", in: ["FairReach"] },
      { name: "SQLite · SQLCipher", in: ["Moneyora"] },
      { name: "Flyway", in: ["Flaglane", "SwiftDrop"] },
      { name: "SQLAlchemy · Alembic", in: ["CoreHR"] },
    ],
  },
  {
    group: "Testing and delivery",
    tools: [
      { name: "JUnit · Testcontainers", in: ["Flaglane", "SwiftDrop"] },
      { name: "flutter_test", in: ["Moneyora"] },
      { name: "pytest", in: ["FairReach"] },
      { name: "Vitest", in: ["Flaglane", "SwiftDrop", "this site"] },
      { name: "GitHub Actions", in: ["Moneyora", "Flaglane"] },
      { name: "Docker", in: ["Flaglane"] },
    ],
  },
  {
    group: "AI",
    tools: [
      { name: "LLM integration", in: ["FairReach", "Moneyora"] },
      { name: "Embeddings", in: ["FairReach"] },
      { name: "On-device OCR (ML Kit)", in: ["Moneyora"] },
    ],
  },
] as const;
