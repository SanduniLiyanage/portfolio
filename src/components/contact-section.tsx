import { site } from "@/content/site";
import { CopyButton } from "./copy-button";
import { EmailMenu } from "./email-menu";
import { Container } from "./section-heading";

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line py-16 lg:py-24">
      <Container>
        <div className="reveal flex flex-col gap-10 rounded-[36px] border border-line bg-surface p-6 sm:p-10 lg:p-16">
          <div className="flex flex-col gap-5">
            <p className="text-sm font-medium text-muted">Contact</p>
            <h2 id="contact-title" className="max-w-4xl font-display text-[clamp(2.4rem,6vw,4.6rem)] font-semibold leading-[1.0] tracking-[-0.04em] text-balance">
              Looking for an intern who ships <span className="text-accent">and writes it down?</span>
            </h2>
            <p className="max-w-2xl text-[17px] leading-relaxed text-muted">
              I’m open to software engineering internships and can start now. Email is the quickest way to reach me.
            </p>
          </div>

          <div className="flex flex-col gap-6 border-t border-line pt-8">
            <div className="flex min-w-0 flex-wrap items-center gap-3">
              <p className="min-w-0 break-all font-display text-[clamp(1.25rem,2.6vw,2rem)] font-semibold tracking-[-0.02em] select-all">
                {site.email}
              </p>
              <CopyButton value={site.email} label="Copy email address" />
            </div>
            <div className="flex flex-wrap gap-3">
              <EmailMenu />
              <a href={site.linkedin} className="inline-flex h-12 items-center rounded-2xl border border-line px-5 text-[15px] transition-colors hover:border-line-strong">
                LinkedIn <span aria-hidden="true" className="ml-1.5">↗</span>
              </a>
              <a href={site.github} className="inline-flex h-12 items-center rounded-2xl border border-line px-5 text-[15px] transition-colors hover:border-line-strong">
                GitHub <span aria-hidden="true" className="ml-1.5">↗</span>
              </a>
              <a href={site.cv} download className="inline-flex h-12 items-center rounded-2xl border border-line px-5 text-[15px] transition-colors hover:border-line-strong">
                Download CV
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
