# PRISM BREAK

Aidan Gallagher's personality site — the expressive companion to the buttoned-up
CS/research portfolio. The whole page is a trip down the electromagnetic spectrum:
you land in white light, scrolling disperses it, each section lives in a wavelength
band (violet → green → orange → red), and contact sits past 750nm in the infrared.

## Run it

```sh
npm install
npm run dev      # local dev at http://localhost:5173
npm run build    # production build in dist/
```

## Stack

React 19 + Vite · GSAP ScrollTrigger (pinned/scrubbed scenes) · Lenis (smooth
scroll) · React Three Fiber + custom GLSL (starfield, prism beam, nebula) ·
no UI framework, hand-written CSS.

## Editing content

**All copy lives in `src/data/content.js`** — name, bio statements, SCALESim /
Torrey Studio panels, the six off-the-clock cards, links, and the color system.
Search the repo for `REPLACE ME` to find everything still waiting on real content:

- Torrey Studio pitch, body copy, and site URL
- Professional portfolio URL ("THE RESUME VERSION" link)
- Torrey Studio grid visual (swap for real work)

## Behavior notes

- `prefers-reduced-motion: reduce` gets a calm fallback: no loader sequence, no
  smooth-scroll hijack, no pinned scenes, static beam, CSS animations off.
- Mobile (≤768px) drops the pinned/horizontal scenes for stacked layouts, cuts
  the starfield to ~700 points, and hides the custom cursor.
- Sections: `#hero` → `#who` (pinned bio) → `#work` (horizontal scroll) →
  `#play` (cards) → `#out` (links) → `#contact` (infrared).
