import Image from "next/image";

/**
 * The signature element (FRONTEND.md).
 *
 * A real 9:16 frame, showing a real gpt-image-2 still from backend/test_scripts,
 * drifting under Ken Burns, with Hindi karaoke captions lighting word by word.
 *
 * The magenta on the active word is the ONLY neon allowed inside a reel frame,
 * because it's the one place the app genuinely draws on the footage.
 */

// "Save a little every day — over years it makes a big difference."
const WORDS = [
  "हर",
  "रोज़",
  "थोड़ा",
  "बचाओ",
  "सालों",
  "में",
  "बड़ा",
  "फ़र्क़",
  "पड़ता",
  "है",
];

const SENTENCE = WORDS.join(" ");

export function ReelFrame() {
  return (
    <figure className="relative m-0 w-[min(100%,380px)]">
      {/* the bloom behind the frame — one of the two glowing things on the page */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 z-0 hidden sm:-inset-8 dark:block"
        style={{
          background:
            "radial-gradient(58% 42% at 50% 46%, color-mix(in oklab, var(--halo) 26%, transparent), transparent 72%)",
          filter: "blur(38px)",
        }}
      />

      <div
        className="relative z-10 overflow-hidden rounded-[14px]"
        style={{
          aspectRatio: "9 / 16",
          border: "1px solid var(--frame-ring)",
          boxShadow: "0 30px 80px -30px rgb(0 0 0 / 0.75)",
        }}
      >
        <Image
          src="/stills/scene-1.jpg"
          alt="A gold coin sinking through dark water, lit by a shaft of light from the surface."
          width={506}
          height={900}
          priority
          className="kenburns absolute inset-0 h-full w-full object-cover"
        />

        {/* language badge — the wedge, stated inside the product, not in marketing copy */}
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span
            className="label rounded-full px-2.5 py-1"
            style={{
              background: "color-mix(in oklab, #000 55%, transparent)",
              backdropFilter: "blur(8px)",
              color: "#ffffff",
            }}
          >
            <span style={{ fontFamily: "var(--font-anek-deva)" }}>हिन्दी</span>
          </span>
        </div>

        {/* caption bar — the one frosted panel we're allowed */}
        <div className="glass-on-film absolute inset-x-0 bottom-0 px-4 pb-5 pt-4">
          <p
            className="karaoke m-0 text-center"
            style={{
              fontFamily: "var(--font-anek-deva)",
              fontSize: "1.32rem",
              lineHeight: 1.45,
              fontWeight: 600,
            }}
            lang="hi"
          >
            <span className="sr-only">{SENTENCE}</span>
            {WORDS.map((w, i) => (
              <span
                key={i}
                aria-hidden="true"
                className="karaoke-word"
                style={{ ["--i" as string]: i }}
              >
                {w}
              </span>
            ))}
          </p>
        </div>
      </div>
    </figure>
  );
}
