import { ThemeToggle } from "@/components/ui/theme-toggle";
import { ComingSoon } from "@/components/ui/coming-soon";

function Mark() {
  return (
    <span className="flex items-center gap-2.5">
      {/* the 9:16 frame is the product's unit, so it's the mark */}
      <svg width="15" height="22" viewBox="0 0 15 22" fill="none" aria-hidden="true">
        <rect
          x="0.75"
          y="0.75"
          width="13.5"
          height="20.5"
          rx="2.5"
          stroke="var(--text)"
          strokeWidth="1.5"
        />
        <circle cx="7.5" cy="15.5" r="2" fill="var(--halo)" />
      </svg>
      <span
        className="font-mono text-[0.82rem] font-semibold tracking-[0.14em]"
        style={{ fontFamily: "var(--font-martian)" }}
      >
        REELFORGE
      </span>
    </span>
  );
}

export function Nav() {
  return (
    <header
      className="sticky top-0 z-50"
      style={{
        background: "var(--ink)",
        borderBottom: "1px solid var(--ink-3)",
      }}
    >
      <div className="shell flex h-[62px] items-center justify-between gap-4">
        <Mark />
        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <span className="hidden sm:block">
            <ComingSoon />
          </span>
        </div>
      </div>
    </header>
  );
}
