import Image from "next/image";

/**
 * Visual proof, using the actual gpt-image-2 output sitting in
 * backend/test_scripts. Real frames beat stock every time, and claiming a
 * consistent art direction while showing someone else's photos would be a lie
 * the page can't back up.
 */

const STILLS = [
  { src: "/stills/scene-1.jpg", alt: "A gold coin sinking through dark water." },
  { src: "/stills/scene-2.jpg", alt: "Steel drums on a wet shore at sunrise." },
  { src: "/stills/scene-3.jpg", alt: "A still from the same generated set." },
];

export function Series() {
  return (
    <section className="shell reveal py-24">
      <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
        <div>
          <p className="label mb-5">One look, every episode</p>
          <h2 className="h2 m-0 max-w-[16ch]">
            A channel should look like a channel.
          </h2>
          <p
            className="mt-7 max-w-[46ch] text-[1rem] leading-[1.65]"
            style={{ color: "var(--muted)" }}
          >
            A series pins its art direction and its voice once. Every episode
            after that inherits both, so the sixth one still reads as the same
            show as the first — same palette, same light, same person speaking.
          </p>
          <p
            className="mt-4 max-w-[46ch] text-[0.9rem] leading-[1.6]"
            style={{ color: "var(--muted)" }}
          >
            The frames on the right are real output from an early test run, not
            stock photography.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          {STILLS.map((s, i) => (
            <figure key={s.src} className="m-0">
              <div
                className="relative overflow-hidden rounded-[9px]"
                style={{
                  aspectRatio: "9 / 16",
                  border: "1px solid var(--frame-ring)",
                }}
              >
                <Image
                  src={s.src}
                  alt={s.alt}
                  width={253}
                  height={450}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <figcaption className="label mt-2.5">
                {String(i + 1).padStart(2, "0")}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
