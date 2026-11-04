/** The SL mark: the initials set in the display face, the L in the accent. */
export function Monogram({ size = 40 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size }}
      className="inline-flex items-center justify-center rounded-xl border border-line bg-raised font-display text-[17px] font-bold tracking-[-0.04em]"
    >
      S<span className="text-accent">L</span>
    </span>
  );
}
