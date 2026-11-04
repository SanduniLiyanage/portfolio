import Image from "next/image";
import Link from "next/link";
import { figures, heroFigures } from "@/content/figures";
import { site } from "@/content/site";
import { Note } from "./note";
import { Container } from "./section-heading";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pb-14 pt-6 sm:pt-10 lg:pb-16 lg:pt-14">
      <Container className="flex flex-col gap-14">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
          <div className="reveal order-2 flex min-w-0 flex-1 flex-col gap-7 lg:order-1">
            <p className="inline-flex items-center gap-2.5 self-start rounded-full border border-line bg-surface py-2 pl-3 pr-4 text-[13.5px] text-muted">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent-strong opacity-50 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-accent-strong" />
              </span>
              <span>
                {site.availability} <span className="text-text">· available now</span>
              </span>
            </p>

            <h1
              id="hero-title"
              className="font-display text-[clamp(2.8rem,6.4vw,4.9rem)] font-semibold leading-[1.0] tracking-[-0.04em] text-balance"
            >
              I build software that <span className="text-accent">keeps working</span> when things go wrong.
            </h1>

            <p className="max-w-[620px] text-[17px] leading-[1.7] text-muted sm:text-lg">
              I’m Sanduni, a third-year IT undergraduate at the University of Moratuwa. I shipped an offline-first
              finance app through five releases, built a feature-flag platform that answers in microseconds, and built
              the offline layer of a live logistics app.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/#projects"
                className="group inline-flex h-[52px] items-center gap-2.5 rounded-2xl bg-btn px-6 text-[15.5px] font-semibold text-btn-fg transition-transform hover:-translate-y-0.5"
              >
                See my projects
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-0.5">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <Link
                href="/#contact"
                className="inline-flex h-[52px] items-center rounded-2xl border border-line px-6 text-[15.5px] font-medium transition-colors hover:border-line-strong hover:bg-surface"
              >
                Get in touch
              </Link>
              <span className="mx-1 hidden h-7 w-px bg-line sm:block" aria-hidden="true" />
              <a href={site.github} className="link-underline px-1.5 py-3 text-[14.5px] text-muted hover:text-text">
                GitHub ↗
              </a>
              <a href={site.linkedin} className="link-underline px-1.5 py-3 text-[14.5px] text-muted hover:text-text">
                LinkedIn ↗
              </a>
            </div>
          </div>

          {/* Kept small: the original photo is 1249px wide, so it stays sharp at 2x on every screen. */}
          <figure className="reveal order-1 shrink-0 lg:order-2" style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
            <Image
              src="/images/portrait.webp"
              alt="Sanduni Liyanage, smiling, in a white shirt with a Faculty of IT coordinator lanyard"
              width={1249}
              height={1280}
              priority
              quality={90}
              sizes="(min-width: 1024px) 300px, 176px"
              className="h-[208px] w-[176px] rounded-[24px] object-cover object-[50%_22%] lg:h-[360px] lg:w-[300px] lg:rounded-[28px]"
            />
          </figure>
        </div>

        <ProofStrip />
      </Container>
    </section>
  );
}

function ProofStrip() {
  return (
    <section aria-label="In numbers" className="reveal flex flex-col gap-6 border-t border-line pt-8">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
        {heroFigures.map((key, i) => {
          const figure = figures[key];
          return (
            <div key={key} className="flex flex-col gap-2">
              <dt className="sr-only">{figure.label}</dt>
              <dd className="tabular flex items-start font-display text-[clamp(2.25rem,4vw,3.25rem)] font-semibold leading-none tracking-[-0.04em]">
                {figure.value}
                <Note mark={String(i + 1)} figure={figure} />
              </dd>
              <dd aria-hidden="true" className="max-w-[260px] text-[14.5px] leading-snug text-muted">
                {figure.label}
              </dd>
            </div>
          );
        })}
      </dl>
      <ol className="flex flex-col gap-1.5 font-mono text-[12px] leading-relaxed text-muted sm:flex-row sm:flex-wrap sm:gap-x-7">
        {heroFigures.map((key, i) => {
          const figure = figures[key];
          return (
            <li key={key}>
              <span className="text-accent">{i + 1}</span>{" "}
              {figure.href ? (
                <a href={figure.href} className="hover:text-text hover:underline">
                  {figure.source}
                </a>
              ) : (
                figure.source
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
