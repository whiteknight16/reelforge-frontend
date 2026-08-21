"use client";

import { ThemeProvider } from "next-themes";

/**
 * next-themes writes data-theme onto <html> before first paint, which is what
 * stops the white flash. Everything visual reads from CSS vars keyed off that
 * attribute — see FRONTEND.md.
 */
export function Themes({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="data-theme"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </ThemeProvider>
  );
}
