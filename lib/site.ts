/**
 * One source of truth for anything that has to agree across the page metadata,
 * robots.txt and the sitemap. These three drifting apart is the usual way a
 * site ends up advertising a canonical URL it doesn't serve.
 *
 * NEXT_PUBLIC_SITE_URL must be set in the deploy environment — e.g.
 * https://reelforge.app. Without it everything falls back to localhost, which
 * is right for development and wrong (but harmless and obvious) in production.
 */
const FALLBACK_URL = "http://localhost:3000";

export const SITE = {
  name: "ReelForge",
  title: "ReelForge — reels that make themselves",
  description:
    "Describe a topic in one line. Get back a finished vertical video — script written, voice recorded, captions timed, cuts assembled. Coming soon.",
  shortDescription:
    "One line in. A finished vertical video out. Coming soon.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? FALLBACK_URL).replace(/\/$/, ""),
} as const;

/** True once a real domain is configured, so we don't ask Google to index localhost. */
export const IS_PUBLIC_HOST = SITE.url !== FALLBACK_URL;
