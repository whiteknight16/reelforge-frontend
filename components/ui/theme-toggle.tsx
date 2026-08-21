"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

/** Never changes, so it never notifies. */
const subscribe = () => () => {};

/**
 * "Has this component hydrated yet?"
 *
 * React renders `getServerSnapshot` on the server and during hydration, then
 * swaps to `getSnapshot` once hydration finishes — so this is false on the
 * server and true in the browser, without setting state inside an effect.
 */
function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

function Sun() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="4.4" stroke="currentColor" strokeWidth="1.7" />
      <g stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
        <path d="M12 2.4v2.3M12 19.3v2.3M2.4 12h2.3M19.3 12h2.3" />
        <path d="M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6" />
      </g>
    </svg>
  );
}

function Moon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20 14.2A8.4 8.4 0 0 1 9.8 4a8.4 8.4 0 1 0 10.2 10.2Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Dark / light toggle.
 *
 * Why the hydration gate: on the server we have no idea which theme the reader
 * has, but by the client's first render next-themes has already read it off
 * <html>. Anything derived from the theme therefore has to stay neutral until
 * after hydration — including the aria-label, not just the icon. Miss one and
 * React reports a hydration mismatch.
 *
 * The icon shows what you'll GET, not what you're in — a sun means "switch to
 * light", which is the same thing the label says.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const hydrated = useHydrated();

  const isDark = hydrated && resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={
        hydrated
          ? isDark
            ? "Switch to light mode"
            : "Switch to dark mode"
          : "Switch colour theme"
      }
      className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-[var(--ink-3)] text-[var(--muted)] transition-colors hover:border-[var(--halo)] hover:text-[var(--text)]"
    >
      {hydrated ? isDark ? <Sun /> : <Moon /> : <span className="h-[17px] w-[17px]" />}
    </button>
  );
}
