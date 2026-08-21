import type { Metadata, Viewport } from "next";
import { Anek_Latin, Martian_Mono } from "next/font/google";
import { Themes } from "@/components/theme-provider";
import { Grain } from "@/components/ui/grain";
import { SITE, IS_PUBLIC_HOST } from "@/lib/site";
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
  // Makes every relative URL below (and the OG/Twitter image files that Next
  // picks up from this folder) resolve to absolute ones. Social scrapers
  // reject relative image paths outright.
  metadataBase: new URL(SITE.url),

  // `template` applies to future pages; `default` is this one.
  title: {
    default: SITE.title,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,

  alternates: { canonical: "/" },

  openGraph: {
    type: "website",
    siteName: SITE.name,
    url: "/",
    title: SITE.title,
    description: SITE.shortDescription,
  },

  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.shortDescription,
  },

  // Don't invite Google to index a localhost build. Once NEXT_PUBLIC_SITE_URL
  // is set, this flips to indexable on its own.
  robots: IS_PUBLIC_HOST
    ? { index: true, follow: true }
    : { index: false, follow: false },

  formatDetection: { telephone: false, address: false, email: false },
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
