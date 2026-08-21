import { ComingSoon } from "@/components/ui/coming-soon";

export function Closing() {
  return (
    <section className="reveal" style={{ borderTop: "1px solid var(--ink-3)" }}>
      <div className="shell py-28 text-center">
        <h2 className="h2 m-0 inline-block max-w-[16ch] text-balance">
          It isn&rsquo;t finished yet.
        </h2>
        <p
          className="mx-auto mt-6 max-w-[48ch] text-[1rem] leading-[1.65]"
          style={{ color: "var(--muted)" }}
        >
          Being built in the open, one stage at a time. When there&rsquo;s
          something real enough to hand over, this page will say so instead.
        </p>
        <div className="mt-9 flex justify-center">
          <ComingSoon big />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--ink-3)" }}>
      <div className="shell flex flex-col items-center justify-between gap-4 py-9 sm:flex-row">
        <span className="label">ReelForge</span>
        <span className="label" style={{ letterSpacing: "0.1em" }}>
          Made in India ·{" "}
          <span style={{ fontFamily: "var(--font-anek-deva)" }}>भारत</span>
        </span>
      </div>
    </footer>
  );
}
