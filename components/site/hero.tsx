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
            Describe a topic in one line. Get back a finished vertical video —
            script written, voice recorded, captions timed, cuts assembled.
            Nothing to edit, nothing to drag around a timeline.
          </p>

          <p
            className="mt-5 max-w-[46ch] text-[1.06rem] leading-[1.62]"
            style={{ color: "var(--muted)" }}
          >
            In{" "}
            <span
              style={{ color: "var(--text)", fontFamily: "var(--font-anek-deva)" }}
            >
              हिन्दी
            </span>
            , and the other languages actually spoken around you — spoken aloud,
            not subtitled.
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
