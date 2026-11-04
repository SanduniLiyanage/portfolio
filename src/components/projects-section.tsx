import Image from "next/image";
import Link from "next/link";
import { figures } from "@/content/figures";
import { featured, project, projects, type Project } from "@/content/projects";
import { DepthSwitch } from "./depth-switch";
import { Framed } from "./frames";
import { Note } from "./note";
import { Container, SectionHeading } from "./section-heading";

export function ProjectsSection() {
  const team = projects.filter((p) => p.kind === "team");
  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-line py-16 lg:py-24">
      <Container className="flex flex-col gap-12 lg:gap-16">
        <div className="reveal">
          <SectionHeading id="projects-title" eyebrow="Projects" title="What I built, and" accent="what my part was">
            <DepthSwitch />
          </SectionHeading>
        </div>

        {featured.map((slug, i) => {
          const p = project(slug);
          return p ? <FeatureProject key={slug} project={p} flip={i % 2 === 1} /> : null;
        })}

        <div className="flex flex-col gap-8 pt-6">
          <div className="reveal flex flex-col gap-2">
            <h3 className="font-display text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold tracking-[-0.03em]">Team projects</h3>
            <p className="max-w-2xl text-muted">
              Built with others, at hackathons and in university. Each card says exactly which part was mine.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-6">
            {team.map((p, i) => (
              <ProjectCard key={p.slug} project={p} wide={i < 2} index={i} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function Chip({ children, tone = "plain" }: { children: React.ReactNode; tone?: "plain" | "accent" }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1.5 text-[13px] ${
        tone === "accent" ? "bg-accent-soft font-medium text-accent" : "border border-line text-muted"
      }`}
    >
      {children}
    </span>
  );
}

function FeatureProject({ project: p, flip }: { project: Project; flip: boolean }) {
  const isPhone = p.cover.frame === "phone";
  const facts = (p.figures ?? []).map((key) => figures[key]);
  return (
    <article
      aria-labelledby={`${p.slug}-title`}
      className="reveal rounded-[32px] border border-line bg-surface p-5 shadow-[var(--shadow-card)] sm:p-8 lg:p-10"
    >
      <div className={`flex flex-col gap-10 lg:items-center lg:gap-14 ${flip ? "lg:flex-row-reverse" : "lg:flex-row"}`}>
        <div className={`min-w-0 ${isPhone ? "lg:w-[300px] lg:shrink-0" : "lg:w-[46%] lg:shrink-0"}`}>
          <Link href={`/projects/${p.slug}`} tabIndex={-1} aria-hidden="true" className="block transition-transform duration-500 hover:-translate-y-1">
            <Framed shot={p.cover} sizes={isPhone ? "300px" : "(min-width: 1024px) 640px, 100vw"} />
          </Link>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-6">
          <div className="flex flex-wrap gap-2">
            <Chip tone="accent">{p.kind === "solo" ? "Solo" : p.team}</Chip>
            <Chip>{p.status}</Chip>
            <Chip>{p.period}</Chip>
          </div>

          <div className="flex flex-col gap-3">
            <h3 id={`${p.slug}-title`} className="font-display text-[clamp(2.4rem,4.6vw,3.6rem)] font-semibold leading-none tracking-[-0.04em]">
              {p.name}
            </h3>
            <p className="max-w-[640px] text-lg leading-relaxed text-soft">{p.tagline}</p>
          </div>

          <div className="grid">
            <div className="depth-quick">
              <ul className="flex flex-col gap-3.5 pb-1">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-[15.5px] leading-relaxed text-muted">
                    <span aria-hidden="true" className="pt-px text-accent">→</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="depth-deep">
              <div className="grid gap-3 sm:grid-cols-2">
                {p.deep.map((b) => (
                  <div key={b.title} className="flex flex-col gap-1.5 rounded-2xl bg-raised p-4 sm:p-5">
                    <p className="text-[14.5px] font-semibold">{b.title}</p>
                    <p className="text-[14px] leading-relaxed text-muted">{b.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {facts.length > 0 ? (
            <ul className={`grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 ${flip ? "" : "xl:grid-cols-4"}`}>
              {facts.map((f, i) => (
                <li key={f.label} className="flex flex-col gap-1.5">
                  <span className="tabular flex items-start font-display text-[30px] font-semibold leading-none tracking-[-0.03em]">
                    {f.value}
                    <Note mark={String.fromCharCode(97 + i)} figure={f} />
                  </span>
                  <span className="text-[13.5px] leading-snug text-muted">{f.label}</span>
                </li>
              ))}
            </ul>
          ) : null}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href={`/projects/${p.slug}`}
              className="group inline-flex h-12 items-center gap-2.5 rounded-2xl bg-btn px-5 text-[15px] font-semibold text-btn-fg transition-transform hover:-translate-y-0.5"
            >
              Read the case study
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
            </Link>
            {p.links.map((l) => (
              <a key={l.href} href={l.href} className="inline-flex h-12 items-center rounded-2xl border border-line px-4 text-[15px] transition-colors hover:border-line-strong">
                {l.label} <span aria-hidden="true" className="ml-1.5">↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ project: p, wide, index }: { project: Project; wide: boolean; index: number }) {
  return (
    <article
      className={`reveal group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-line-strong ${
        wide ? "xl:col-span-3" : "xl:col-span-2"
      }`}
      style={{ "--reveal-delay": `${(index % 3) * 80}ms` } as React.CSSProperties}
    >
      <div className={`relative overflow-hidden border-b border-line bg-raised ${wide ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
        <Image
          src={p.cover.src}
          alt={p.cover.alt}
          fill
          sizes={wide ? "(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw" : "(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"}
          style={{ objectPosition: p.cover.position ?? "50% 0%" }}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 text-[13px]">
          <span className="text-muted">{p.team}</span>
          {p.award ? <span className="rounded-full bg-accent-soft px-2.5 py-1 font-medium text-accent">{p.award}</span> : null}
        </div>
        <h4 className="font-display text-[26px] font-semibold leading-tight tracking-[-0.03em]">
          <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0">
            {p.name}
          </Link>
        </h4>
        <p className="text-[14.5px] leading-relaxed text-muted">{p.tagline}</p>
        <p className="text-[14.5px] leading-relaxed text-soft">
          <span className="font-medium text-accent">My part · </span>
          {p.myPart}
        </p>
        {p.how ? (
          <div className="depth-deep">
            <p className="font-mono text-[12px] leading-relaxed text-muted">{p.how}</p>
          </div>
        ) : null}
        <p className="mt-auto pt-2 text-[13.5px] font-medium text-text">
          Case study <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
        </p>
      </div>
    </article>
  );
}
