"use client";

import { useId, useMemo, useState } from "react";
import { bucket, BUCKET_COUNT } from "@/lib/bucketing";

const VISITORS = Array.from({ length: 100 }, (_, i) => `visitor-${String(i + 1).padStart(3, "0")}`);
const FLAGS = ["new-checkout", "express-shipping", "tea-subscriptions"];

/**
 * Flaglane's rollout, live: each visitor's bucket is murmur3(salt + ":" + key) % 10000, exactly as
 * the SDK and the server compute it, and a visitor is in when their bucket is below the rollout.
 */
export function RolloutPlayground() {
  const [percent, setPercent] = useState(30);
  const [flag, setFlag] = useState(FLAGS[0]);
  const [focus, setFocus] = useState<string | null>(null);
  const [previous, setPrevious] = useState(percent);
  const sliderId = useId();

  const buckets = useMemo(() => new Map(VISITORS.map((v) => [v, bucket(flag, v)])), [flag]);
  const threshold = (percent / 100) * BUCKET_COUNT;
  const inCount = VISITORS.filter((v) => buckets.get(v)! < threshold).length;
  const previousThreshold = (previous / 100) * BUCKET_COUNT;
  const focused = focus ? { key: focus, bucket: buckets.get(focus)! } : null;

  return (
    <div className="flex flex-col gap-8 rounded-3xl border border-line bg-surface p-5 sm:p-8 lg:flex-row lg:items-center lg:gap-14 lg:p-10">
      <div className="flex min-w-0 flex-1 flex-col gap-6">
        <div className="flex flex-col gap-1">
          <p className="font-mono text-xs text-muted">
            flag <span className="text-text">{flag}</span> · rollout
          </p>
          <p className="tabular font-display text-6xl font-semibold tracking-[-0.04em]">{percent}%</p>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor={sliderId} className="text-sm text-muted">
            Drag the rollout
          </label>
          <input
            id={sliderId}
            type="range"
            min={0}
            max={100}
            value={percent}
            onChange={(e) => {
              setPrevious(percent);
              setPercent(Number(e.target.value));
            }}
            className="h-11 w-full cursor-pointer accent-[var(--accent-strong)]"
          />
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-sm text-muted">A different flag hashes everyone again</p>
          <div role="group" aria-label="Flag" className="flex flex-wrap gap-2">
            {FLAGS.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={flag === f}
                onClick={() => setFlag(f)}
                className={`h-10 rounded-xl px-3 font-mono text-[12.5px] transition-colors ${
                  flag === f ? "bg-text text-bg" : "border border-line text-muted hover:text-text"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <p aria-live="polite" className="border-t border-line pt-5 text-[15px] leading-relaxed">
          <span className="tabular font-semibold">{inCount} of 100</span>{" "}
          <span className="text-muted">visitors get the flag. Raise it and every lit square stays lit.</span>
        </p>
      </div>

      <div className="flex w-full flex-col gap-3 lg:w-[420px] lg:shrink-0">
        <div
          className="grid grid-cols-10 gap-1.5"
          role="img"
          aria-label={`${inCount} of 100 visitors get ${flag} at a ${percent}% rollout`}
          onMouseLeave={() => setFocus(null)}
        >
          {VISITORS.map((v) => {
            const b = buckets.get(v)!;
            const on = b < threshold;
            const fresh = on && b >= previousThreshold;
            return (
              <span
                key={v}
                onMouseEnter={() => setFocus(v)}
                className={`aspect-square rounded-[5px] transition-[background-color,transform] duration-300 ${
                  on ? "bg-accent-strong" : "bg-raised"
                } ${fresh ? "scale-110" : ""} ${focus === v ? "outline-2 outline-offset-1 outline-text" : ""}`}
              />
            );
          })}
        </div>
        <p className="tabular h-4 font-mono text-[12px] text-muted">
          {focused ? `${focused.key} → bucket ${focused.bucket}${focused.bucket < threshold ? " (in)" : ""}` : "Hover a square to see its bucket."}
        </p>
      </div>
    </div>
  );
}
