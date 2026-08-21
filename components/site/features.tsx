/**
 * Features as a credits roll, not a 3×2 card grid.
 *
 * A card grid is the default answer and says nothing about the subject. A
 * credits roll — mono label in the gutter, the claim set large — belongs to
 * film, which is what this product makes. See FRONTEND.md.
 */

const FEATURES = [
  {
    label: "Language",
    title: "Spoken, not subtitled.",
    line: "Hindi and the other Indian languages, in a real voice. Most tools give you English audio with translated text pasted on top. That isn't the same thing and viewers can tell.",
  },
  {
    label: "Captions",
    title: "Words light up as they're said.",
    line: "Timed to the audio at the level of individual words, then burned into the picture so they survive every re-upload and every platform's compression.",
  },
  {
    label: "Motion",
    title: "It moves like a video.",
    line: "Every still slowly pushes and drifts, and scenes cross-fade into each other. Without that you have a slideshow, and a slideshow gets scrolled past.",
  },
  {
    label: "Series",
    title: "Episode six matches episode one.",
    line: "Pin a look and a voice to a series and every episode inherits both. The point of a channel is that it feels like one channel.",
  },
  {
    label: "Price",
    title: "You see the number before you press go.",
    line: "The cost of a reel is quoted up front and charged once. No meter running in the background, no bill at the end of the month you have to work out backwards.",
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
