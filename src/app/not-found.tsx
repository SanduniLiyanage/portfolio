import Link from "next/link";
import { Container } from "@/components/section-heading";

export default function NotFound() {
  return (
    <main id="top">
      <Container className="flex min-h-[60vh] flex-col items-start justify-center gap-6 py-24">
        <p className="font-mono text-sm text-muted">404</p>
        <h1 className="font-display text-[clamp(2.6rem,6vw,4.5rem)] font-semibold leading-none tracking-[-0.04em]">
          This page is <span className="text-accent">not here</span>.
        </h1>
        <p className="max-w-lg text-lg text-muted">The link may be old, or the page may have moved. Everything I have built is one click away.</p>
        <Link href="/#projects" className="inline-flex h-12 items-center rounded-2xl bg-btn px-5 font-semibold text-btn-fg">
          See my projects →
        </Link>
      </Container>
    </main>
  );
}
