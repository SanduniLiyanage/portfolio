import { Fragment } from "react";
import type { ArchNode, Architecture } from "@/content/projects";

/**
 * A project's architecture, drawn the same way for every project: tiers from the user inwards,
 * labelled arrows between them, and on team projects my part highlighted. Real markup rather than
 * an image, so it reads in either theme, wraps on a phone, and is available to screen readers.
 */
/** Balanced rows on wide screens: up to five side by side, more split as evenly as possible. */
const columnsFor = (count: number) => (count <= 5 ? count : Math.ceil(count / Math.ceil(count / 4)));

export function ArchitectureDiagram({ architecture }: { architecture: Architecture }) {
  const nodes = architecture.tiers.flatMap((t) => t.nodes);
  const hasMine = nodes.some((n) => n.mine);
  const hasStore = nodes.some((n) => n.kind === "store");
  const hasExternal = nodes.some((n) => n.kind === "external");
  return (
    <figure className="flex flex-col gap-5">
      <div className="rounded-3xl border border-line bg-surface p-4 sm:p-7">
        {architecture.tiers.map((tier, i) => (
          <Fragment key={tier.label}>
            <div className="grid gap-3 lg:grid-cols-[170px_minmax(0,1fr)] lg:gap-6">
              <p className="font-mono text-[12px] leading-snug text-muted lg:pt-4">{tier.label}</p>
              <ul
                style={{ "--cols": columnsFor(tier.nodes.length) } as React.CSSProperties}
                className="grid gap-3 [grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr))] lg:[grid-template-columns:repeat(var(--cols),minmax(0,1fr))]"
              >
                {tier.nodes.map((node) => (
                  <Node key={node.name} node={node} />
                ))}
              </ul>
            </div>
            {i < architecture.tiers.length - 1 ? <Link label={architecture.links[i]} /> : null}
          </Fragment>
        ))}
      </div>
      <figcaption className="flex flex-col gap-2 text-[14.5px] leading-relaxed text-muted sm:flex-row sm:items-start sm:justify-between sm:gap-8">
        <span className="max-w-3xl">{architecture.caption}</span>
        <span className="flex shrink-0 flex-wrap gap-x-4 gap-y-1 font-mono text-[12px]">
          {hasMine ? (
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-sm border border-accent bg-accent-soft" /> my part
            </span>
          ) : null}
          {hasStore ? (
            <span className="inline-flex items-center gap-1.5">
              <StoreIcon /> data store
            </span>
          ) : null}
          {hasExternal ? (
            <span className="inline-flex items-center gap-1.5">
              <ExternalIcon /> outside service
            </span>
          ) : null}
        </span>
      </figcaption>
    </figure>
  );
}

function Node({ node }: { node: ArchNode }) {
  return (
    <li
      className={`flex flex-col gap-1.5 rounded-2xl border p-3.5 sm:p-4 ${
        node.mine ? "border-accent bg-accent-soft" : node.kind === "store" ? "border-line bg-raised" : "border-line bg-bg"
      }`}
    >
      <p className="flex items-start justify-between gap-2">
        <span className="flex items-center gap-2 text-[14.5px] font-semibold leading-snug">
          {node.kind === "store" ? <StoreIcon /> : node.kind === "external" ? <ExternalIcon /> : null}
          {node.name}
        </span>
        {node.mine ? (
          <span className="shrink-0 rounded-md bg-accent px-1.5 py-0.5 font-mono text-[10.5px] font-medium text-bg">mine</span>
        ) : null}
      </p>
      {node.lines?.map((line) => (
        <span key={line} className="font-mono text-[12px] leading-relaxed text-muted">
          {line}
        </span>
      ))}
    </li>
  );
}

function Link({ label }: { label: string | null }) {
  return (
    <div className="flex items-center gap-3 py-3 pl-6 lg:pl-[194px]" aria-hidden={label ? undefined : true}>
      <svg aria-hidden="true" width="14" height="26" viewBox="0 0 14 26" className="shrink-0 text-line-strong">
        <path d="M7 0v22M2 17l5 6 5-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {label ? <span className="font-mono text-[12px] leading-snug text-muted">{label}</span> : null}
    </div>
  );
}

function StoreIcon() {
  return (
    <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-muted">
      <ellipse cx="12" cy="5.5" rx="8" ry="3" />
      <path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-muted">
      <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </svg>
  );
}
