/**
 * The six stages, as a literal filmstrip.
 *
 * This is the only place on the page allowed to use 01/02/03 numbering, because
 * this genuinely is an ordered sequence — stage 4 cannot run before stage 3.
 * See FRONTEND.md.
 */

const STAGES = [
  { n: "01", name: "Script", line: "Your one line becomes a script, split into scenes." },
  { n: "02", name: "Stills", line: "Every scene gets an image, all in one look." },
  { n: "03", name: "Voice", line: "The script gets read aloud, scene by scene." },
  { n: "04", name: "Timing", line: "Every cut, zoom and caption gets its moment." },
  { n: "05", name: "Captions", line: "Each word lights up as it's spoken." },
  { n: "06", name: "Export", line: "All of it becomes one video, ready to post." },
];

function Perforation() {
  return (
    <div
      aria-hidden="true"
      className="h-[13px] shrink-0"
      style={{
        background:
          "repeating-linear-gradient(90deg, var(--ink) 0 9px, transparent 9px 24px)",
      }}
    />
  );
}

export function Pipeline() {
  return (
    <section className="shell reveal py-24" id="how">
      <p className="label mb-5">What happens after you press go</p>
      <h2 className="h2 m-0 max-w-[20ch]">Six steps. One of them is yours.</h2>

      <div className="mt-12 overflow-x-auto pb-2">
        <div
          className="min-w-[860px]"
          style={{
            background: "var(--ink-2)",
            border: "1px solid var(--ink-3)",
            borderRadius: "6px",
          }}
        >
          <Perforation />
          <ol className="m-0 grid list-none grid-cols-6 p-0">
            {STAGES.map((s, i) => (
              <li
                key={s.n}
                className="px-5 py-7"
                style={{
                  borderLeft: i === 0 ? "none" : "1px solid var(--ink-3)",
                }}
              >
                <span
                  className="label block"
                  style={{ color: i === 0 ? "var(--cyan)" : "var(--muted)" }}
                >
                  {s.n}
                </span>
                <span className="h3 mt-3 block">{s.name}</span>
                <span
                  className="mt-2 block text-[0.85rem] leading-[1.5]"
                  style={{ color: "var(--muted)" }}
                >
                  {s.line}
                </span>
              </li>
            ))}
          </ol>
          <Perforation />
        </div>
      </div>

      <p
        className="mt-8 max-w-[62ch] text-[0.95rem] leading-[1.65]"
        style={{ color: "var(--muted)" }}
      >
        <span style={{ color: "var(--cyan)" }}>Say what it&rsquo;s about, and
        roughly how it should feel.</span>{" "}
        That&rsquo;s the whole input. The other five steps run without you, and
        a finished video turns up at the end.
      </p>
    </section>
  );
}
