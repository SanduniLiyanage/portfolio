"use client";

import { applyDepth, useDepth, type Depth } from "./preferences";

const options: { value: Depth; label: string }[] = [
  { value: "quick", label: "Quick read" },
  { value: "deep", label: "Deep dive" },
];

/**
 * How much detail the project write-ups show, styled after a feature flag (a nod to Flaglane).
 * A recruiter gets the short version; an engineer flips it for architecture and trade-offs.
 */
export function DepthSwitch({ className = "" }: { className?: string }) {
  const depth = useDepth();
  return (
    <div className={`flex flex-col items-start gap-2 sm:items-end ${className}`}>
      <div role="group" aria-label="Level of detail" className="inline-flex rounded-2xl border border-line bg-surface p-1">
        {options.map((option) => {
          const on = depth === option.value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={on}
              onClick={() => applyDepth(option.value)}
              className={`h-11 rounded-xl px-4 text-sm font-medium transition-colors duration-300 sm:px-5 ${
                on ? "bg-text text-bg" : "text-muted hover:text-text"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
      <p className="font-mono text-xs text-muted" aria-hidden="true">
        flag <span className="text-text">depth</span> = {depth === "deep" ? '"deep-dive"' : '"quick-read"'}
      </p>
    </div>
  );
}
