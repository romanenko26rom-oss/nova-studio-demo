# Design system

Nova Studio uses Space Grotesk Variable for editorial headings, Inter Variable for body copy and JetBrains Mono Variable for classification and technical details. Fonts are self-hosted. The dark palette pairs near-black, white and violet. Light mode maintains neutral backgrounds and uses a deeper violet for readable links and focus outlines.

The hero includes a wide violet filament sculpture, a coordinate grid, editorial typography and a compact availability row. Scroll effects are scoped to pages and disabled for visitors who request reduced motion. Use `data-reveal` on sections that benefit from a short entrance.

## Artwork

All raster artwork was generated with the built-in ImageGen tool, then cropped and encoded to WebP. The tracked assets are in `public/images/`.

- `orbit.webp` prompt direction — a wide, dark editorial CGI render of a continuous twisting double torus made from fine parallel chrome-purple filaments, with lavender speculars and no text.
- Portfolio covers prompt direction — a six-tile contact sheet of an emerald fintech dashboard, warm brutalist villa, cream editorial fashion storefront, purple AI dashboard, gold-lit plated dish, and a sprinter with acid-lime graphics.
- Journal covers prompt direction — six dark editorial studies featuring lavender ceramic panels, an emerald wire network, orange modular cubes, blue tunnel streaks, magenta intersecting conduits, and opalescent rings.
- Mobile artwork prompt direction — six centered black phones showing original mobile compositions for Finora, EstateFlow, Maison, Neural AI, Élan and FitCore in their respective design palettes.

The homepage uses `public/images/orbit-transparent.webp`, an ImageGen edit of the original sculpture with a preserved alpha channel. Light mode puts the sculpture on a white hero section and applies the light theme’s text and control colors.

### Generation prompts

**Hero**

> Stylized concept raster website hero artwork for NOVA Studio design agency. Wide landscape 3:2, perfectly uniform near-black #09090b background. A single large spectacular 3D orbital knot, a continuous twisting twisted double torus made from many fine parallel chrome-purple metallic filaments, looks like sculptural rippling woven wire fabric, inclined diagonally from lower left to upper right. Silvery lavender speculars and intense violet edge lighting, dark deeply shadowed interior, a little soft violet glow. Object fills 88% of frame, centered with negative space around edges. High-end editorial CGI cover, immaculate, clean, dramatic. No text, no stars, no typography, no extra orbs, no floor.

**Transparent hero edit**

> Edit target: the attached Nova Studio purple orbital sculpture. Perform a precise background extraction only. Keep the existing diagonally oriented twisted double torus, its exact interwoven shape, scale, framing, purple chrome filament detail, bright lavender highlights and dark metallic shadows. Remove the black background completely, including all visible negative space through the three open holes, preserving clean antialiased object edges. Real alpha transparency in all background and hole pixels, no checkerboard, tinted backdrop, drop shadow, floor, or colored haze. Keep the full uncropped sculpture centered on the same wide landscape 3:2 canvas.

**Portfolio covers**

> Create one contact sheet, exact 2-column 3-row flush grid, with six totally independent editorial portfolio images, equal size, no gutters no borders no overlap; crop boundaries at exactly 50% width and 33.33%, 66.66% height. Overall square. Top left: polished dark navy and emerald fintech dashboard orthographic on dim emerald backdrop, data visualizations. Top right: architectural photograph of a warm ivory brutalist modernist villa and olive trees rendered as designer website mockup. Middle left: minimalist fashion storefront editorial with monochrome model in designer coat on cream backdrop. Middle right: futuristic abstract violet luminous particle orb on rich black and purple field next to minimal AI tool dashboard. Bottom left: premium restaurant plated culinary dish with gold lighting and shadows. Bottom right: gritty gym editorial sprint athlete with vibrant acid lime graphic shape and charcoal background. Avoid large text, super-premium digital design studio portfolio art direction. Make subjects centered within their respective equal cells.

**Maison desktop wordmark edit**

> Edit target: the attached existing desktop website thumbnail for the Maison fashion concept. Change exactly one detail: replace the upper-left wordmark “AUREL” with “MAISON” (six letters, spelled M A I S O N) in the same dark, elegant, widely spaced uppercase lettering, same position and approximate size. Preserve the original portrait and coat, paper-toned backdrop, editorial crop, navigation items and bag icon, decorative line, carousel dots, layout, and 3:2 proportions. Do not add any text anywhere else. Make the wordmark clean and plainly legible.

**Journal covers**

> One square contact sheet of six independent abstract 3D editorial illustrations on very dark backgrounds for Nova Studio technology journal, exactly two columns three rows of equal tiles with no gaps. Each subject centered in its respective cell. Row 1 left an elegant levitating lavender stack of transparent ceramic UI panels, right a jewel green neural network core of glass and wire. Row 2 left an orange stack of modular industrial cubes, right electric blue rushing streaks through a black tunnel. Row 3 left magenta intersecting chrome conduits, right milky opalescent concentric rings on cool charcoal. Fine editorial texture and premium design magazine art direction. No typography, no logos, no people, no UI.

**Mobile mockups**

> One landscape contact sheet in exact three columns two rows, six equal independent tiles, no gutters. Each tile contains ONE centered straight-on slim black phone with full uncropped silhouette on a different colored studio backdrop, accurate mobile interface design for fictional digital agency portfolio. Top left: FINORA dark emerald finance dashboard with balance and line graph on deep green backdrop. Top middle: EstateFlow ivory real estate browsing with full-width architectural photo and warm tan backdrop. Top right: MAISON monochrome editorial fashion storefront with model in cream coat, on light beige background. Bottom left: Neural AI purple productivity app with violet orb and source cards on purple-black backdrop. Bottom middle: Élan restaurant menu with dramatic golden food photography on dark amber backdrop. Bottom right: FITCORE workout program page with bold black and acid-lime typography and runner, on charcoal backdrop. One phone per equal cell, each phone centered with margin on all sides. Clean professional photoreal presentation. No labels outside phone frames.
