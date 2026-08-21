"use client";

import { ThemeProvider } from "next-themes";

/**
 * next-themes writes data-theme onto <html> before first paint, which is what
 * stops the flash on load. Everything visual reads from CSS vars keyed off that
 * attribute — see FRONTEND.md.
 *
 * Light is the default. `enableSystem` is deliberately NOT set: with an explicit
 * defaultTheme it can't do anything except look like it does, and the toggle is
 * two-state anyway so "system" is never reachable from the UI. Once someone
 * toggles, their choice is stored and wins from then on.
 */
export function Themes({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="data-theme"
      defaultTheme="light"
      disableTransitionOnChange
    >
      {children}
    </ThemeProvider>
  );
}
