/**
 * One fixed noise layer for the whole page. Film grain sits on the lens, not on
 * the subject — so it doesn't scroll, and it's one composited layer instead of
 * one per section. See FRONTEND.md.
 */
export function Grain() {
  return (
    <svg className="grain" aria-hidden="true" focusable="false">
      <filter id="grain-noise">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.8"
          numOctaves="4"
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain-noise)" />
    </svg>
  );
}
