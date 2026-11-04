import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { A1Pipeline } from "@/components/a1-pipeline";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { DepthSwitch } from "@/components/depth-switch";
import { Framed, FramedFigure } from "@/components/frames";
import { Note } from "@/components/note";
import { RolloutPlayground } from "@/components/rollout-playground";
import { Container } from "@/components/section-heading";
import { figures } from "@/content/figures";
import { project, projects, type Section, type Shot } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = project((await params).slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.tagline,
    openGraph: { title: `${p.name} · Sanduni Liyanage`, description: p.tagline, images: [{ url: p.cover.src }] },
  };
}

const anchor = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default async function CaseStudy({ params }: Props) {
  const p = project((await params).slug);
  if (!p) notFound();

  const index = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(index + 1) % projects.length];
  const facts = (p.figures ?? []).map((key) => figures[key]);
  const deepTitles = p.sections.filter((s) => s.deep).map((s) => s.title);
  const header = p.hero ?? p.cover;
  const heroShots: Shot[] = header.frame === "phone" ? [header, ...(p.gallery ?? []).filter((g) => g.frame === "phone" && g.src !== header.src).slice(0, 2)] : [header];
  // An image shown in the header is not shown again further down the page.
  const shown = new Set(heroShots.map((s) => s.src));
  const sections = p.sections.map((s) => ({ ...s, shots: s.shots?.filter((shot) => !shown.has(shot.src)) }));
  const gallery = (p.gallery ?? []).filter((g) => !shown.has(g.src));

  return (
    <main id="top" className="pb-24">
      <Container className="flex flex-col gap-12 pt-8 sm:pt-12">
        <Link href="/#projects" className="link-underline self-start text-sm text-muted hover:text-text">
          ← All projects
        </Link>

        <header className="grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
          <div className="reveal flex flex-col gap-6">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-accent-soft px-3 py-1.5 text-[13px] font-medium text-accent">
                {p.kind === "solo" ? "Solo project" : p.team}
              </span>
              <span className="rounded-full border border-line px-3 py-1.5 text-[13px] text-muted">{p.status}</span>
              {p.award && p.award !== p.status ? (
                <span className="rounded-full border border-line px-3 py-1.5 text-[13px] text-muted">{p.award}</span>
              ) : null}
            </div>
            <h1 className="font-display text-[clamp(3rem,8vw,6rem)] font-semibold leading-[0.95] tracking-[-0.045em]">{p.name}</h1>
            <p className="max-w-[680px] text-xl leading-relaxed text-soft text-pretty">{p.tagline}</p>
          </div>

          <dl className="reveal flex flex-col self-end text-[15px]" style={{ "--reveal-delay": "100ms" } as React.CSSProperties}>
            <Meta term={p.kind === "team" ? "My part" : "Built"}>{p.myPart ?? "All of it: design, code, tests, releases and docs."}</Meta>
            <Meta term="When">{p.period}</Meta>
            {p.context ? <Meta term="Context">{p.context}</Meta> : null}
            <Meta term="Stack">
              <span className="flex flex-wrap gap-1.5 pt-0.5">
                {p.stack.map((s) => (
                  <span key={s} className="rounded-lg bg-raised px-2 py-1 font-mono text-[12px] text-soft">{s}</span>
                ))}
              </span>
            </Meta>
            {p.links.length > 0 ? (
              <Meta term="Links">
                <span className="flex flex-wrap gap-x-4 gap-y-1">
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href} className="link-underline font-medium text-accent">
                      {l.label} ↗
                    </a>
                  ))}
                </span>
              </Meta>
            ) : null}
          </dl>
        </header>

        <div className="reveal">
          {heroShots.length > 1 ? (
            <div className="grid h-[440px] grid-cols-1 items-start justify-items-center gap-6 overflow-hidden rounded-[36px] border border-line bg-surface px-6 pt-10 sm:h-[520px] sm:grid-cols-3 sm:px-10">
              {heroShots.map((s, i) => (
                <div key={s.src} className={`w-full max-w-[280px] ${i === 0 ? "" : "hidden sm:block"} ${i === 1 ? "" : "sm:translate-y-10"}`}>
                  <Framed shot={s} sizes="280px" priority={i === 0} />
                </div>
              ))}
            </div>
          ) : (
            <Framed
              shot={header}
              sizes="(min-width: 1280px) 1200px, 100vw"
              priority
              className={header.frame === "card" && header.height > header.width ? "mx-auto max-w-[560px]" : ""}
            />
          )}
        </div>

        {facts.length > 0 ? (
          <ul className="reveal grid grid-cols-2 gap-x-6 gap-y-8 border-y border-line py-8 lg:grid-cols-4">
            {facts.map((f, i) => (
              <li key={f.label} className="flex flex-col gap-2">
                <span className="tabular flex items-start font-display text-[clamp(2rem,3.6vw,2.9rem)] font-semibold leading-none tracking-[-0.04em]">
                  {f.value}
                  <Note mark={String.fromCharCode(97 + i)} figure={f} />
                </span>
                <span className="text-[14.5px] leading-snug text-muted">{f.label}</span>
              </li>
            ))}
          </ul>
        ) : null}

        <div className="reveal flex flex-col gap-6 rounded-3xl border border-line bg-surface p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div className="flex max-w-xl flex-col gap-1.5">
            <p className="font-medium">Reading depth</p>
            <p className="text-[14.5px] leading-relaxed text-muted">
              <span className="quick-only">
                {deepTitles.length > 0
                  ? `Quick read shows the story. Deep dive also opens: ${deepTitles.join(", ")}.`
                  : "Quick read shows the story; Deep dive adds the engineering detail on each card."}
              </span>
              <span className="deep-only">Deep dive is on: the engineering sections below are open.</span>
            </p>
          </div>
          <DepthSwitch />
        </div>

        <div className="flex flex-col">
          {sections.map((s, i) => (
            <Fragment key={s.title}>
              {s.deep ? <DeepSection section={s} /> : <CaseSection section={s} />}
              {/* Every project shows its architecture in the same place: after the opening section. */}
              {i === 0 ? (
                <section aria-labelledby="architecture" className="reveal flex flex-col gap-8 border-t border-line py-12 lg:py-16">
                  <h2 id="architecture" className="font-display text-[clamp(1.7rem,2.8vw,2.3rem)] font-semibold leading-tight tracking-[-0.035em]">
                    Architecture
                  </h2>
                  <ArchitectureDiagram architecture={p.architecture} />
                </section>
              ) : null}
            </Fragment>
          ))}
        </div>

        {p.credits ? (
          <aside className="reveal flex flex-col gap-3 rounded-3xl border border-line bg-surface p-6 sm:p-8">
            <p className="text-sm font-medium text-muted">Built with the team</p>
            <p className="max-w-3xl text-[16px] leading-relaxed text-soft">{p.credits}</p>
          </aside>
        ) : null}

        {gallery.length > 0 ? (
          <section aria-labelledby="gallery" className="reveal flex flex-col gap-6">
            <h2 id="gallery" className="font-display text-[clamp(1.8rem,3vw,2.4rem)] font-semibold tracking-[-0.035em]">
              {gallery[0].frame === "phone" ? "More screens" : "On the day"}
            </h2>
            {gallery[0].frame === "phone" ? (
              <div className="scrollbar-none -mx-4 flex snap-x gap-6 overflow-x-auto px-4 pb-6 sm:-mx-8 sm:px-8">
                {gallery.map((g) => (
                  <div key={g.src} className="w-[220px] shrink-0 snap-start sm:w-[250px]">
                    <Framed shot={g} sizes="250px" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-wrap gap-6">
                {gallery.map((g) =>
                  g.photo ? (
                    // Event photos are only 1280px wide: shown small, they stay sharp.
                    <FramedFigure key={g.src} shot={g} sizes="340px" className="w-full max-w-[340px]" />
                  ) : (
                    <FramedFigure key={g.src} shot={g} sizes="(min-width: 768px) 600px, 100vw" className="w-full md:w-[calc(50%-12px)]" />
                  ),
                )}
              </div>
            )}
          </section>
        ) : null}

        {p.limits && p.limits.length > 0 ? (
          <section aria-labelledby="limits" className="reveal flex flex-col gap-4 border-t border-line pt-10">
            <h2 id="limits" className="font-display text-[clamp(1.8rem,3vw,2.4rem)] font-semibold tracking-[-0.035em]">
              Honest limits
            </h2>
            <ul className="flex max-w-3xl flex-col gap-3">
              {p.limits.map((l) => (
                <li key={l} className="flex gap-3 text-[16px] leading-relaxed text-muted">
                  <span aria-hidden="true" className="text-accent">–</span>
                  <span>{l}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <Link
          href={`/projects/${next.slug}`}
          className="reveal group flex flex-col gap-2 rounded-[32px] border border-line bg-surface p-6 transition-colors hover:border-line-strong sm:flex-row sm:items-end sm:justify-between sm:p-10"
        >
          <span className="flex flex-col gap-2">
            <span className="text-sm text-muted">Next project</span>
            <span className="font-display text-[clamp(2.2rem,5vw,3.8rem)] font-semibold leading-none tracking-[-0.04em]">{next.name}</span>
          </span>
          <span className="text-[15px] text-muted sm:text-right">
            {next.kind === "solo" ? "Solo project" : next.team} · read the case study{" "}
            <span aria-hidden="true" className="inline-block text-accent transition-transform group-hover:translate-x-1">→</span>
          </span>
        </Link>
      </Container>
    </main>
  );
}

function Meta({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[96px_minmax(0,1fr)] gap-4 border-t border-line py-3.5">
      <dt className="text-muted">{term}</dt>
      <dd className="text-soft">{children}</dd>
    </div>
  );
}

function SectionBody({ section }: { section: Section }) {
  const shots = section.shots ?? [];
  const phones = shots.filter((s) => s.frame === "phone");
  const others = shots.filter((s) => s.frame !== "phone");
  return (
    <section aria-labelledby={anchor(section.title)} className="flex flex-col gap-8 border-t border-line py-12 lg:py-16">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
        <h2 id={anchor(section.title)} className="font-display text-[clamp(1.7rem,2.8vw,2.3rem)] font-semibold leading-tight tracking-[-0.035em] text-balance">
          {section.title}
        </h2>
        <div className="flex max-w-[700px] flex-col gap-5 text-[17px] leading-[1.75] text-muted">
          {section.body.map((para) => (
            <p key={para.slice(0, 40)}>{para}</p>
          ))}
          {section.list?.map((note) => (
            <p key={note} className="rounded-2xl border border-line px-4 py-3 text-[14.5px] leading-relaxed">
              <span className="font-medium text-soft">Note · </span>
              {note}
            </p>
          ))}
        </div>
      </div>

      {section.figure === "rollout" ? <RolloutPlayground /> : null}
      {section.figure === "a1-pipeline" ? <A1Pipeline /> : null}

      {others.length > 0 ? (
        <div className={`grid gap-6 ${others.length > 1 ? (others.every((o) => o.frame === "card") ? "sm:grid-cols-3" : "md:grid-cols-2") : others[0].frame === "card" ? "mx-auto w-full max-w-[720px]" : ""}`}>
          {others.map((s) => (
            <FramedFigure key={s.src} shot={s} sizes={others.length > 1 ? "(min-width: 768px) 600px, 100vw" : "(min-width: 1280px) 1200px, 100vw"} />
          ))}
        </div>
      ) : null}

      {phones.length > 0 ? (
        <div className="grid justify-items-center gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {phones.map((s) => (
            <FramedFigure key={s.src} shot={s} sizes="300px" className="w-full max-w-[300px]" />
          ))}
        </div>
      ) : null}
    </section>
  );
}

function CaseSection({ section }: { section: Section }) {
  return (
    <div className="reveal">
      <SectionBody section={section} />
    </div>
  );
}

function DeepSection({ section }: { section: Section }) {
  return (
    <div className="depth-deep">
      <div>
        <SectionBody section={section} />
      </div>
    </div>
  );
}
