import { ReelFrame } from "@/components/ui/reel-frame";
import { ComingSoon } from "@/components/ui/coming-soon";

export function Hero() {
  return (
    <section className="shell relative pb-24 pt-16 sm:pt-24">
      <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_380px] lg:gap-20">
        <div>
          <p className="label mb-7">In development</p>

          <h1 className="display m-0">
            Reels that
            <br />
            make themselves.
          </h1>

          <p
            className="mt-7 max-w-[46ch] text-[1.06rem] leading-[1.62]"
            style={{ color: "var(--muted)" }}
          >
            Type one line about what it&rsquo;s for &mdash; &ldquo;how compound
            interest actually works&rdquo;, &ldquo;three stretches for a stiff
            back&rdquo;. A few minutes later there&rsquo;s a finished vertical
            video: written, narrated, captioned, cut.
          </p>

          <p
            className="mt-5 max-w-[46ch] text-[1.06rem] leading-[1.62]"
            style={{ color: "var(--muted)" }}
          >
            No timeline to drag, no keyframes, no export settings to get
            wrong. You were never going to enjoy that part anyway.
          </p>

          <div className="mt-10">
            <ComingSoon big />
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <ReelFrame />
        </div>
      </div>
    </section>
  );
}
