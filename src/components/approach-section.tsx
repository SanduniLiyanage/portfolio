import { principles } from "@/content/profile";
import { Container, SectionHeading } from "./section-heading";

export function ApproachSection() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="border-t border-line py-16 lg:py-24">
      <Container className="flex flex-col gap-12">
        <div className="reveal">
          <SectionHeading id="approach-title" eyebrow="Approach" title="How I work, with" accent="the receipts" />
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {principles.map((p, i) => (
            <article
              key={p.title}
              className="reveal flex flex-col gap-4 rounded-3xl border border-line bg-surface p-6 sm:p-8"
              style={{ "--reveal-delay": `${(i % 2) * 90}ms` } as React.CSSProperties}
            >
              <h3 className="font-display text-[26px] font-semibold leading-tight tracking-[-0.03em]">{p.title}</h3>
              <p className="text-[15.5px] leading-relaxed text-muted">{p.body}</p>
              <ul className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-2">
                {p.evidence.map((e) => (
                  <li key={e.href}>
                    <a href={e.href} className="link-underline text-[14px] font-medium text-accent">
                      {e.label} <span aria-hidden="true">{e.href.startsWith("/") ? "→" : "↗"}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
