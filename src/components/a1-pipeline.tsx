/** FairReach's A1 intake, step by step, as built in agents/a1_intake (the order the code runs in). */
const steps = [
  { name: "Redact", body: "Phone, NIC and email removed before anything else; only counts are logged." },
  { name: "Translate", body: "Sinhala and Tamil to English; with no model available it detects the script and leaves the text as is." },
  { name: "Extract", body: "Incident type from a closed set, severity, households, needs and place." },
  { name: "Locate", body: "A gazetteer with Sinhala, Tamil and romanised names; unknown places are parked." },
  { name: "Merge", body: "pgvector similarity in the same village and type, inside 48 hours." },
  { name: "Cross-check", body: "Observed rainfall and river discharge against the source's trust." },
];

const verdicts = [
  { name: "Confirmed", body: "Supported, credibility ≥ 0.60", tone: "text-accent" },
  { name: "Escalated", body: "To a coordinator, with the evidence", tone: "text-text" },
  { name: "Refuted", body: "Contradicted, credibility < 0.35", tone: "text-muted" },
];

export function A1Pipeline() {
  return (
    <figure className="flex flex-col gap-4 rounded-3xl border border-line bg-surface p-5 sm:p-8">
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.name} className="flex flex-col gap-1.5 rounded-2xl bg-raised p-4">
            <p className="flex items-baseline gap-2">
              <span className="font-mono text-xs text-accent">{i}</span>
              <span className="font-semibold">{s.name}</span>
            </p>
            <p className="text-[14px] leading-relaxed text-muted">{s.body}</p>
          </li>
        ))}
      </ol>
      <div className="flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-stretch">
        <p className="shrink-0 self-center font-mono text-xs text-muted">verdict →</p>
        <ul className="grid flex-1 gap-3 sm:grid-cols-3">
          {verdicts.map((v) => (
            <li key={v.name} className="rounded-2xl border border-line p-4">
              <p className={`font-semibold ${v.tone}`}>{v.name}</p>
              <p className="text-[13.5px] text-muted">{v.body}</p>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="text-sm text-muted">
        Contact is recorded before the verdict, so even a refuted rumour shows the village is not silent.
      </figcaption>
    </figure>
  );
}
