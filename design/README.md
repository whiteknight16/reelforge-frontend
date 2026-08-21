# design/

Sources for generated brand assets. Nothing here is imported by the app.

## `opengraph-image.html`

The 1200×630 social card. Edit this, then re-render it to
`app/opengraph-image.png` and `app/twitter-image.png`.

It pulls the still from a running dev server (`http://localhost:3000/stills/...`),
so start `npm run dev` first, then render it with headless Chrome at
1200×630 — any screenshot tool will do.

Re-render rather than editing the PNG by hand. A social card whose type
doesn't match the site is worse than no card at all.
