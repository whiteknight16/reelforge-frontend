/**
 * Where a "Get started" button would normally go.
 *
 * Deliberately NOT a <button>. There's nothing to sign up for yet, and a
 * disabled button that swallows clicks is a worse experience than a label that
 * never invited one. The pulsing dot reads as status, not as an action.
 */
export function ComingSoon({ big = false }: { big?: boolean }) {
  return (
    <span
      className={`label inline-flex items-center gap-2.5 rounded-full text-[var(--text)] ${
        big ? "px-5 py-3 text-[0.78rem]" : "px-3.5 py-2"
      }`}
      style={{
        border: "1px solid color-mix(in oklab, var(--halo) 40%, transparent)",
        background: "color-mix(in oklab, var(--halo) 8%, transparent)",
      }}
    >
      <span className="relative flex h-[7px] w-[7px]">
        <span
          className="absolute inline-flex h-full w-full rounded-full opacity-70 motion-safe:animate-ping"
          style={{ background: "var(--halo)" }}
        />
        <span
          className="relative inline-flex h-[7px] w-[7px] rounded-full"
          style={{ background: "var(--halo)" }}
        />
      </span>
      Coming soon
    </span>
  );
}
