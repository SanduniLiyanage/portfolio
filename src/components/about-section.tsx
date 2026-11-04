import { education, leadership, toolbox } from "@/content/profile";
import { Container, SectionHeading } from "./section-heading";

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-line py-16 lg:py-24">
      <Container className="flex flex-col gap-16">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div className="reveal flex flex-col gap-8">
            <SectionHeading id="about-title" eyebrow="About" title="Across the stack, and" accent="careful at the edges" />
            <div className="flex max-w-[620px] flex-col gap-5 text-[17px] leading-[1.75] text-muted">
              <p>
                I’m a third-year Information Technology undergraduate at the University of Moratuwa. I work across the
                stack, from schemas and APIs to the screens people tap, and the part I care about most is what happens
                when something fails: the dropped connection, the server that is down, the number nobody can trace.
              </p>
              <p>
                I like building things all the way to the people who use them. Moneyora has been through three rounds of
                feedback from testers using it on their own phones, and each round shaped the release that followed.
              </p>
              <p>
                Outside my own projects I help run faculty events: the INTECS committee, the 2026 FIT Future Career Fair,
                and FIT To School sessions that bring ICT to A/L students.
              </p>
            </div>
          </div>

          <div className="reveal flex flex-col gap-10" style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
            <div className="flex flex-col gap-4">
              <h3 className="text-sm font-medium text-muted">Education</h3>
              <ul className="flex flex-col">
                {education.map((e) => (
                  <li key={e.school} className="flex flex-col gap-1 border-t border-line py-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <p className="text-[17px] font-semibold">{e.award}</p>
                      <p className="tabular text-sm text-muted">{e.period}</p>
                    </div>
                    <p className="text-[15px] text-soft">{e.school}</p>
                    <p className="text-[14px] text-muted">{e.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="text-sm font-medium text-muted">Leadership and volunteering</h3>
              <ul className="flex flex-col">
                {leadership.map((l) => (
                  <li key={l.org} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-line py-4">
                    <p className="text-[15px]">
                      <span className="font-semibold">{l.role}</span>
                      <span className="text-muted"> · {l.org}</span>
                    </p>
                    {l.period ? <p className="tabular text-sm text-muted">{l.period}</p> : null}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="reveal flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h3 className="font-display text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold tracking-[-0.03em]">Toolbox</h3>
            <p className="text-muted">
              What I have used, and where. <span className="quick-only">Switch to Deep dive above to see the projects behind each tool.</span>
            </p>
          </div>
          <div className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {toolbox.map((g) => (
              <div key={g.group} className="flex flex-col gap-4 rounded-3xl border border-line bg-surface p-5 sm:p-6">
                <p className="text-sm font-medium text-muted">{g.group}</p>
                <div className="grid">
                  <div className="depth-quick">
                    <ul className="flex flex-wrap gap-2">
                      {g.tools.map((t) => (
                        <li key={t.name} className="rounded-xl bg-raised px-3 py-1.5 text-[14.5px]">
                          {t.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="depth-deep">
                    <ul className="flex flex-col">
                      {g.tools.map((t) => (
                        <li key={t.name} className="flex flex-wrap items-baseline justify-between gap-x-3 border-t border-line py-2 first:border-t-0 first:pt-0">
                          <span className="text-[14.5px]">{t.name}</span>
                          <span className="font-mono text-[12px] text-muted">{t.in.join(" · ")}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
