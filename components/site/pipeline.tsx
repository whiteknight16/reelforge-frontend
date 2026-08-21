/**
 * The six stages, as a literal filmstrip.
 *
 * This is the only place on the page allowed to use 01/02/03 numbering, because
 * this genuinely is an ordered sequence — stage 4 cannot run before stage 3.
 * See FRONTEND.md.
 */

const STAGES = [
  { n: "01", name: "Script", line: "A model writes the words, scene by scene." },
  { n: "02", name: "Stills", line: "One image per scene, all in one art direction." },
  { n: "03", name: "Voice", line: "Read aloud in your language. This is also the clock." },
  { n: "04", name: "Timeline", line: "Every cut, zoom and caption gets a timestamp." },
  { n: "05", name: "Captions", line: "Word-by-word timing, burned into the picture." },
  { n: "06", name: "Render", line: "FFmpeg assembles it. One MP4 comes out." },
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
      <h2 className="h2 m-0 max-w-[18ch]">Six stages, in this order.</h2>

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
                  style={{ color: i === 2 ? "var(--cyan)" : "var(--muted)" }}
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
        <span style={{ color: "var(--cyan)" }}>Voice runs before the timeline
        on purpose.</span>{" "}
        How long each scene lasts is measured from how long the audio actually
        turned out — never guessed ahead of time. Do it the other way round and
        the captions drift out of sync with the speaking by the end of the reel.
      </p>
    </section>
  );
}
