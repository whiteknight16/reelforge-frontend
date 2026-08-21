# FRONTEND.md — how ReelForge looks, and why

The design language. Read this before adding any screen. If you're about to pick a colour
by eye, stop and pick a token from here instead.

Written the same way as `AGENTS.md`: plain words first, the fancy word second.

---

## The one idea: two colour worlds that never mix

Everything here hangs off one rule. Get this and the rest is bookkeeping.

The app has two kinds of thing on screen, and they get two different palettes:

**1. Emulsion — the footage.** Anything that *is* the video: a reel frame, a still, a
thumbnail, a preview. Deep petrol blue-black and warm gold.
These aren't invented. They're sampled from the images `gpt-image-2` actually produced
in `backend/test_scripts/`. The product's own output decides its palette.

**2. Signal — the machine.** Anything the app draws *on top of* the footage: buttons,
focus rings, progress, the render queue, the caption highlight. Hot magenta and cold
cyan. **This is where the neon lives.** All of it.

> **The rule:** neon never appears inside a reel frame — with exactly one exception, the
> karaoke caption highlight, because that's the one place the app genuinely does draw on
> the footage.

Why bother with a rule? Because "neon" with no boundary becomes glow on everything, and
glow on everything reads as cheap. Penning the neon into "things the machine did" means
every glowing thing on screen is telling you something true.

---

## Colour

**Light is the default.** A first-time visitor lands on the contact sheet, whatever their
OS is set to. The toggle switches to dark and that choice is remembered from then on.

Worth knowing, because it explains why the tokens are ordered the way they are: the
palette was *designed* dark first. This is a video tool and you judge footage in a dark
room, so every colour was picked against a dark ground and then translated to paper.
That's history, not hierarchy — both themes are fully designed and neither is a fallback.

The page deliberately does **not** follow `prefers-color-scheme`. `enableSystem` is off in
`theme-provider.tsx`: with an explicit `defaultTheme` it can't change the outcome, and
leaving it on just makes the code look like it respects a setting it ignores. The browser
`themeColor` is pinned to the light background for the same reason — chrome that follows
the OS would disagree with a page that doesn't.

> "Projection" and "contact sheet" are **internal names for the two colour
> schemes**, useful for talking about the design. They are not UI copy. The
> theme toggle is a plain sun/moon icon — a control that switches something as
> ordinary as dark mode has to be legible in a glance, and private vocabulary
> is exactly the wrong place to spend a reader's attention.

### Dark — "projection"

| Token | Hex | What it's for |
|---|---|---|
| `--ink` | `#070C0F` | Page background. Petrol black, not neutral black — it's the shadow colour out of scene_1. |
| `--ink-2` | `#0E171C` | Raised surfaces: cards, the nav bar when stuck. |
| `--ink-3` | `#16242B` | Hairlines, borders, dividers. |
| `--text` | `#E6EDF0` | Body text. Slightly cool, never pure white. |
| `--muted` | `#7B8F98` | Secondary text, labels, captions. |
| `--gold` | `#E8B662` | **Emulsion.** Warm accent. Belongs to footage, not to buttons. |
| `--halo` | `#FF2E7E` | **Signal.** Primary neon. Magenta. The one that glows. |
| `--cyan` | `#4DE8FF` | **Signal.** Secondary neon. States, data, the cold edge. |

### Light — "contact sheet"

Light mode is **not** dark mode inverted. It's a different medium: a printed contact
sheet instead of a projected film. So the neon stops being *light* and becomes *ink* —
it goes flatter, deeper, and it stops glowing entirely.

| Token | Hex | Note |
|---|---|---|
| `--ink` | `#F7F4EF` | Warm paper. |
| `--ink-2` | `#FFFFFF` | Raised surfaces sit *above* paper here, so they go lighter, not darker. |
| `--ink-3` | `#E3DCD1` | Hairlines. |
| `--text` | `#141A1D` | |
| `--muted` | `#6A7278` | |
| `--gold` | `#A8721A` | Gold at paper contrast — pure gold is invisible on white. |
| `--halo` | `#C4145F` | Printed magenta. |
| `--cyan` | `#0E7C93` | Printed cyan. |

**The trap this avoids:** neon on white turns to mud. If you try to keep the glow in
light mode you get a grey halo and it looks broken. So light mode drops glow to zero and
compensates with a hard 2px offset shadow — the way misregistered ink looks on a poster.
Same identity, different medium.

---

## Glow — the actual recipe

Neon is not `box-shadow: 0 0 20px`. That gives you fog. Real neon is a *tight bright core*
with a *wide faint bloom*, so it's always at least two shadows:

```css
/* dark mode only */
--glow-halo:
  0 0 0 1px color-mix(in oklab, var(--halo) 55%, transparent),
  0 0 12px -2px color-mix(in oklab, var(--halo) 70%, transparent),
  0 0 44px -8px color-mix(in oklab, var(--halo) 45%, transparent);
```

Rules:
- **Max two glowing things per viewport.** If a third wants to glow, it doesn't get to.
- Glow only on: focus rings, and the single bloom behind the hero frame.
- **The active caption word does NOT glow.** It changes colour, flatly. Captions sit on
  footage and already carry a drop shadow for legibility; adding a bloom on top read as
  an effect for its own sake, which is the exact failure mode the two-worlds rule exists
  to prevent. Colour alone is enough to say "this word is being spoken now".
- **Light mode: `--glow-halo: 2px 2px 0 var(--halo)`.** Flat. No blur. Ink, not light.

## Glass (the "blur" you asked for)

Frosted panels are used **once**, on the hero frame's caption bar. Not on nav, not on
cards. A page where everything is frosted is a page where nothing has depth.

### And the rule that comes with it: inside a frame, the theme does not apply

Anything drawn *on* footage — the caption bar, the language badge, a play control, a
progress bar — is pinned to fixed light-on-dark values. It does **not** read `--ink` or
`--text`.

This follows straight from the two-worlds idea. Video doesn't turn beige because the
reader prefers light mode. Wire the caption bar to `--ink` and in light mode it becomes
an opaque grey slab sitting on top of your image, and the badge turns black-on-black.
Use `.glass-on-film`, not `.glass`.

```css
background: color-mix(in oklab, var(--ink) 55%, transparent);
backdrop-filter: blur(20px) saturate(1.3);
border: 1px solid color-mix(in oklab, var(--text) 12%, transparent);
```

Always give it a solid fallback colour — `backdrop-filter` silently does nothing in some
browsers and you get unreadable text over an image.

## Grain

One fixed, full-page SVG noise layer at 3–5% opacity, `mix-blend-mode: overlay`,
`pointer-events: none`. It's what stops the flat colours looking like a Figma export.

It's *fixed*, not per-section, and it never scrolls — real film grain sits on the lens,
not on the subject. It's also `position: fixed`, which means it costs one composited
layer for the whole page instead of one per section.

---

## Type

Three faces, one family decision that matters:

| Role | Face | Why this one |
|---|---|---|
| Display | **Anek Latin** | Variable width **and** weight. Headlines run condensed and heavy. |
| Body | **Anek Latin** | Same family at normal width, regular weight. |
| Utility | **Martian Mono** | Eyebrows, stage numbers, technical labels. Wide and odd on purpose. |

**Why Anek and not Inter/Geist:** the `wdth` axis. The headlines are genuinely condensed
— drawn narrow by the typeface — rather than a normal-width face squashed with a
transform, which is what most sites do and which always looks slightly wrong because the
strokes thin out unevenly. Running display and body from one variable family also means
the whole page has one voice, set by two coordinates on the same axes instead of two
fonts that merely tolerate each other.

> **Historical note.** Anek was originally chosen because it's an Ek Type superfamily
> covering Indian scripts, and the product led on Indic-language voiceover. That
> positioning was dropped from the page (see below), and `Anek_Devanagari` came out with
> it. Anek Latin stayed on its own merits — the width axis is worth it regardless.

### Scale

Not a ratio. Six sizes, picked by eye, and nothing else is allowed.

| Token | Size | Tracking | Use |
|---|---|---|---|
| `--t-display` | `clamp(2.9rem, 7vw, 5.6rem)` | `-0.04em` | Hero only. Once per page. |
| `--t-h2` | `clamp(1.9rem, 3.6vw, 2.9rem)` | `-0.03em` | Section heads |
| `--t-h3` | `1.16rem` | `-0.01em` | Feature titles |
| `--t-body` | `1rem` / 1.65 | `0` | Paragraphs |
| `--t-small` | `0.875rem` | `0` | Secondary |
| `--t-label` | `0.7rem` | `0.16em`, uppercase | Mono labels |

Display and h2 are **negative-tracked**. Large type set at default spacing looks loose and
amateur; the bigger it gets, the tighter it needs to be.

---

## Motion

Three moments, and that's the budget:

1. **The karaoke caption** — words light in sequence. This one loops, because it *is* the
   product. Everything else is one-shot.
2. **Ken Burns on the hero still** — 20s, barely perceptible. If you can see it moving,
   it's too fast.
3. **Section reveal** — 12px rise + fade, once, on scroll.

Hover states are colour and border only. No lift, no scale, no shadow bounce.

**`prefers-reduced-motion: reduce` kills all three.** Not "shortens" — kills. Someone who
set that flag gets a static page, and a static page here still works because the design
doesn't depend on movement to make sense.

---

## What this page deliberately does not say

**The Indic-language angle is off the page.** No Hindi in the hero, no Devanagari
anywhere, no language feature, and the karaoke caption is in English.

Worth knowing before you change it back: `docs/architecture.md` describes Indic-language
voiceover (Sarvam TTS) as the reason this product exists, and the wedge is real. Keeping
it off the public page is a positioning choice, not a statement that it doesn't matter.

Reversing it is cheap and always will be — it's copy in `hero.tsx`, one word array in
`reel-frame.tsx`, and re-adding the `Anek_Devanagari` import. Nothing structural depends
on it. Don't quietly re-add it because it seems like an obvious win; it was taken out on
purpose.

---

## Structure

The unit of layout is **9:16** — the shape a reel actually is. Where something needs a
container, prefer a vertical frame over a horizontal card. That's why the pipeline section
is a literal filmstrip and the features are a credits roll instead of a 3×2 card grid.

Numbering (`01 · 02 · 03`) is used in exactly one place: the six pipeline stages. That's
allowed because the pipeline genuinely is an ordered sequence — stage 4 cannot run before
stage 3. Numbering anything that isn't a real sequence is decoration pretending to be
information.

---

## If you want to change direction

Everything visual reads from CSS custom properties in `app/globals.css` under `:root` and
`[data-theme="dark"]`. Swapping the whole look means editing about fifteen values there.
No component hardcodes a colour. If you find one that does, that's a bug — fix it by
adding a token.

This is deliberate: the visual direction was picked fast and should stay cheap to reverse.

---

## Brand assets and metadata

| File | What it is |
|---|---|
| `app/icon.svg` | Favicon. The nav's 9:16 frame mark, with colours hard-coded — a favicon has no CSS context so it can't read tokens. |
| `app/apple-icon.png` | 180×180 home-screen icon. Square and full-bleed; iOS rounds the corners itself, so don't round them twice. |
| `app/opengraph-image.png` | 1200×630 social card. Real Anek type, a real generated still. |
| `app/twitter-image.png` | Same image. Next doesn't reuse the OG file for Twitter automatically. |

**`NEXT_PUBLIC_SITE_URL` must be set wherever this is deployed.** Everything —
canonical URL, `og:image`, `robots.txt`, `sitemap.xml` — is derived from it via
`lib/site.ts`.

If it's missing, the site falls back to localhost **and deliberately serves `noindex` and
`Disallow: /`**. That's the safe failure: a deploy that forgets the variable quietly
doesn't get indexed, instead of loudly telling Google that the canonical home page lives
at `http://localhost:3000`. Undoing the second one takes weeks.

If you change the OG card, re-render it rather than editing the PNG — the source used to
generate it is a plain HTML file, and a card whose type doesn't match the site's is worse
than no card.

---

## The quality floor (not negotiable)

- Works down to 360px wide.
- Every interactive thing has a visible focus ring — `--halo`, 2px, 2px offset.
- Body text hits 4.5:1 contrast in both themes. `--muted` on `--ink` is the one to keep
  checking; it's the first thing that breaks when you nudge a colour.
- No layout shift on theme change. `next-themes` with `suppressHydrationWarning` on
  `<html>`, and the theme script runs before paint.
- Images carry `width`/`height` so nothing jumps while they load.
