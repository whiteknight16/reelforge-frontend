/**
 * Features as a credits roll, not a 3×2 card grid.
 *
 * A card grid is the default answer and says nothing about the subject. A
 * credits roll — mono label in the gutter, the claim set large — belongs to
 * film, which is what this product makes. See FRONTEND.md.
 */

const FEATURES = [
  {
    label: "Motion",
    title: "It moves like a video.",
    line: "Every image slowly pushes in and drifts, and one scene fades into the next. Skip that and you've made a slideshow — and people scroll straight past slideshows.",
  },
  {
    label: "Series",
    title: "Episode six looks like episode one.",
    line: "Set a look and a voice once, and every episode after it inherits both. That's the difference between a channel and a pile of videos.",
  },
  {
    label: "Price",
    title: "The price is on the button.",
    line: "You see what a reel costs before you make it, and that's what it costs. Nothing quietly meters in the background while you're off doing something else.",
  },
];

export function Features() {
  return (
    <section className="shell reveal py-24">
      <p className="label mb-5">What you get</p>
      <h2 className="h2 m-0 max-w-[20ch]">
        The boring parts, already done.
      </h2>

      <ul className="m-0 mt-14 list-none p-0">
        {FEATURES.map((f) => (
          <li
            key={f.label}
            className="grid gap-x-10 gap-y-3 py-9 sm:grid-cols-[130px_1fr]"
            style={{ borderTop: "1px solid var(--ink-3)" }}
          >
            <span className="label pt-1.5">{f.label}</span>
            <div>
              <h3
                className="m-0 text-[1.42rem] font-semibold leading-[1.22] tracking-[-0.022em] sm:text-[1.62rem]"
                style={{ fontStretch: "92%" }}
              >
                {f.title}
              </h3>
              <p
                className="m-0 mt-2.5 max-w-[58ch] text-[0.97rem] leading-[1.62]"
                style={{ color: "var(--muted)" }}
              >
                {f.line}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
