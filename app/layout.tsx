import type { Metadata, Viewport } from "next";
import { Anek_Latin, Martian_Mono } from "next/font/google";
import { Themes } from "@/components/theme-provider";
import { Grain } from "@/components/ui/grain";
import "./globals.css";

/**
 * Anek Latin is variable on both weight and WIDTH. The width axis is the whole
 * reason it's here: the headlines run genuinely condensed rather than squashed
 * by a transform, and the body runs at normal width from the same family. See
 * FRONTEND.md.
 */
const anek = Anek_Latin({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-anek",
  display: "swap",
});

const martian = Martian_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-martian",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ReelForge — reels that make themselves",
  description:
    "Describe a topic in one line. Get back a finished vertical video — script, voiceover, captions and cuts, already assembled. Coming soon.",
  openGraph: {
    title: "ReelForge — reels that make themselves",
    description:
      "Describe a topic in one line. Get back a finished vertical video, already assembled.",
    type: "website",
  },
};

export const viewport: Viewport = {
  // The page defaults to light regardless of OS setting, so browser chrome
  // shouldn't follow prefers-color-scheme either — it would disagree with the
  // page for anyone whose OS is dark.
  themeColor: "#f7f4ef",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${anek.variable} ${martian.variable}`}
    >
      <body>
        <Themes>
          {children}
          <Grain />
        </Themes>
      </body>
    </html>
  );
}
