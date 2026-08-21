import type { Metadata, Viewport } from "next";
import { Anek_Latin, Anek_Devanagari, Martian_Mono } from "next/font/google";
import { Themes } from "@/components/theme-provider";
import { Grain } from "@/components/ui/grain";
import "./globals.css";

/**
 * Anek is a superfamily drawn by Ek Type to cover Indian scripts with one
 * consistent design. This product exists because of Indic-language voiceover,
 * so the Hindi and the Latin on a page should be the same voice, not a pairing
 * of convenience. See FRONTEND.md.
 */
const anek = Anek_Latin({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-anek",
  display: "swap",
});

const anekDeva = Anek_Devanagari({
  subsets: ["devanagari", "latin"],
  axes: ["wdth"],
  variable: "--font-anek-deva",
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
    "Describe a topic. Get back a finished vertical video — script, voiceover, captions and cuts, in Hindi and other Indian languages. Coming soon.",
  openGraph: {
    title: "ReelForge — reels that make themselves",
    description:
      "Describe a topic. Get back a finished vertical video, in Hindi and other Indian languages.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f4ef" },
    { media: "(prefers-color-scheme: dark)", color: "#070c0f" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${anek.variable} ${anekDeva.variable} ${martian.variable}`}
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
