/** A section's eyebrow and title. The eyebrow is plain text, the title carries one accent phrase. */
export function SectionHeading({
  eyebrow,
  title,
  accent,
  id,
  children,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  id?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex max-w-3xl flex-col gap-3">
        <p className="text-sm font-medium text-muted">{eyebrow}</p>
        <h2 id={id} className="font-display text-[clamp(2.1rem,4.4vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-balance">
          {title}
          {accent ? (
            <>
              {" "}
              <span className="text-accent">{accent}</span>
            </>
          ) : null}
        </h2>
      </div>
      {children}
    </div>
  );
}

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1280px] px-4 sm:px-8 lg:px-10 ${className}`}>{children}</div>;
}
