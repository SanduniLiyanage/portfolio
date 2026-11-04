import Image from "next/image";
import Link from "next/link";
import { achievements, type Achievement } from "@/content/profile";
import { Container, SectionHeading } from "./section-heading";

export function AchievementsSection() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="border-t border-line py-16 lg:py-24">
      <Container className="flex flex-col gap-12">
        <div className="reveal">
          <SectionHeading id="achievements-title" eyebrow="Achievements" title="Competitions, with" accent="team Mora Vortex" />
        </div>
        <div className="flex flex-col gap-6">
          {achievements.map((a) => (
            <AchievementCard key={a.event} achievement={a} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function AchievementCard({ achievement: a }: { achievement: Achievement }) {
  const facts = [
    ["Challenge", a.challenge],
    ["Organiser", a.organiser],
    ["Year", a.year],
    ["Team", a.team],
  ];
  return (
    <article
      aria-labelledby={`${a.event}-title`.replace(/\W+/g, "-")}
      className="reveal overflow-hidden rounded-[32px] border border-line bg-surface"
    >
      <div className={`grid ${a.photo ? "lg:grid-cols-[minmax(0,1fr)_340px]" : ""}`}>
        <div className="flex flex-col gap-6 p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-2">
            <p className="font-display text-[clamp(1.5rem,2.4vw,1.9rem)] font-semibold leading-tight tracking-[-0.03em] text-accent">{a.result}</p>
            <h3
              id={`${a.event}-title`.replace(/\W+/g, "-")}
              className="font-display text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-balance"
            >
              {a.event}
            </h3>
          </div>

          <dl className={`grid gap-x-8 ${a.photo ? "" : "sm:grid-cols-2"}`}>
            {facts.map(([term, value]) => (
              <div key={term} className="grid grid-cols-[96px_minmax(0,1fr)] gap-4 border-t border-line py-2.5 text-[15px]">
                <dt className="text-muted">{term}</dt>
                <dd className="text-soft">{value}</dd>
              </div>
            ))}
          </dl>

          <p className="text-[16px] leading-relaxed text-muted">{a.summary}</p>
          {a.myPart ? (
            <p className="text-[16px] leading-relaxed text-soft">
              <span className="font-medium text-accent">My part · </span>
              {a.myPart}
            </p>
          ) : null}

          <div className="flex flex-wrap items-center gap-2">
            {a.tools.map((t) => (
              <span key={t} className="rounded-lg bg-raised px-2.5 py-1 font-mono text-[12px] text-soft">
                {t}
              </span>
            ))}
          </div>

          {a.project ? (
            <Link href={`/projects/${a.project.slug}`} className="group mt-auto inline-flex items-center gap-2 self-start text-[15px] font-medium text-text">
              {a.project.name} case study
              <span aria-hidden="true" className="text-accent transition-transform group-hover:translate-x-1">→</span>
            </Link>
          ) : null}
        </div>

        {/* A small photo at its own aspect ratio: event photos are only 1280px wide, so larger looks soft. */}
        {a.photo ? (
          <div className="px-6 pb-6 sm:px-8 sm:pb-8 lg:py-10 lg:pl-0 lg:pr-10">
            <Image
              src={a.photo.src}
              alt={a.photo.alt}
              width={a.photo.width}
              height={a.photo.height}
              quality={90}
              sizes="300px"
              className="h-auto w-full max-w-[300px] rounded-2xl border border-line"
            />
          </div>
        ) : null}
      </div>
    </article>
  );
}
