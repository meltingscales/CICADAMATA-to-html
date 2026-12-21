# Drakonix Systems x CICADAMATA showcase

**Live site: https://meltingscales.github.io/CICADAMATA-to-html/**

Works on phones: layouts reflow to one column, the nav becomes a
swipeable row, and tables scroll sideways.

I want to create a design showcase
that's similar to the videogame
CICADAMATA - find screenshots of it 
online and collect them, then
create different website types
- modals, dialogues, cards,
metrics, etc - and base them off of
the inspiration of CICADAMATA. 

Also merge in the theming of the
Drakonix Systems brand
(`~/Git/dotfiles/media/drakonix-systems/`)
so the samples read as Drakonix
Systems UI wearing CICADAMATA's
interface language.

# Plan

## 1. Reference collection (CICADAMATA)

CICADAMATA is a first-person platformer/shooter by flowergarden
(Steam app `3817250`, released 2026-08-21). Not to be confused with
`CICADA` by daimaGAME (Steam app `3918410`), a different game.

- Collect screenshots, box art and trailer frames into `references/cicadamata/`.
- Sources: Steam store page for app 3817250, Gematsu game page,
  official trailers (YouTube `rSNVqNGrWA0`, `E_MCxIAQFjA`).
- Collected so far (`references/cicadamata/`): `cicadamata-00.jpg`
  (Steam header capsule), `cicadamata-01..05.jpg` (Steam screenshots,
  1920x1080), `boxart.jpg` (Gematsu box art).
- Visual style observed in the screenshots:
  - Washed-out white/light-grey world, overexposed, with CRT/halftone
    dither and scanline grain over everything.
  - Flat signal colors used sparingly: yellow (pickups, targets),
    cyan, cobalt blue, coral red/pink. Header capsule is solid
    crimson (`~#c8284a`) with a monochrome halftone portrait.
  - Checkerboard and blocky pixel patterns as decoration.
  - "EXHIBIT" caption bar at the bottom of each shot: grey panel,
    pixel/bitmap wordmark `CICADAMATA"`, small sans caption
    ("EXHIBIT A / Aerial overview of SPHERE 01..."), a barcode-like
    block glyph strip, and a black square with a pixel-art bunny mascot.
  - Small `+` crosshair marks in corners; numbered tags (`01`, `02`).
- Note the interface language worth borrowing:
  - All-caps in-world terms: CASCADE, CICADA, FAWN-A2, CORE,
    INITIATION SEVEN, ZONE TIME, clearance level, spheres, incursions.
  - Terminal/glitch typography: brackets, `::`, `%`, `█`, `+`,
    `{WONDERLAND}`-style tags.
  - Speedrun framing: timers, records, global rankings, clearance tiers.

## 2. Brand assets (Drakonix Systems)

Source: `~/Git/dotfiles/media/drakonix-systems/`. Copied into
`assets/brand/` (renamed to kebab-case, e.g. `banner-unimark.png`) so the
site is self-contained.

| File | Use |
| --- | --- |
| `Banner Unimark.png` / `Inverted` | Page header (dark / light theme) |
| `Banner Text.png` / `Inverted` | Wordmark-only header |
| `SMALL Banner *.png` | Nav bar, footers |
| `Square Iconograph.png` / `Inverted` | Favicon, loading states, empty states, modal badges |

Brand traits to carry into every component:

- Strict monochrome: pure black `#000` and white `#fff`, with inverted
  variants. No gradients in brand marks.
- Geometric display type: rounded terminals, uniform stroke, wide
  letterforms (match with a geometric display font such as
  Orbitron / Michroma / Audiowide for headings).
- Iconograph motif: a dragon head over a stack of server-rack bars,
  each bar with a small square indicator. Reuse the "rack bar with
  square LED" as a UI primitive (list rows, progress segments,
  status lights).
- Hard geometry: flat fills, square corners, 45° cut corners, solid
  bars rather than outlines.

## 3. Merged design system

- Tokens in `css/tokens.css`: monochrome base from Drakonix, plus
  CICADAMATA signal accents (yellow, cobalt, crimson) used sparingly
  for alerts, active states and ZONE TIME.
- Texture layer: optional halftone/scanline overlay and checkerboard
  fills borrowed from CICADAMATA; Drakonix marks stay clean on top.
- "Exhibit bar" pattern: CICADAMATA's caption bar with the Drakonix
  iconograph in the black square where the bunny sits.
- Light and dark themes map directly to the brand's normal / inverted
  assets.
- Type scale: geometric display face for headings and HUD labels,
  monospace for data, timers and terminal readouts.

## 4. Component showcase

One page per component type under `components/`, plus `index.html`
gallery linking them. Copy uses CICADAMATA-flavored terms under the
Drakonix Systems name.

- Modals: deployment confirm, CORE retrieval briefing, abort run.
- Dialogues: transmission/chat log, terminal prompt, choice dialog.
- Cards: operative card (FAWN-A2), level/incursion card, sphere card.
- Metrics: run timer, clearance level gauge, rack-bar stat meters,
  leaderboard table, KPI row.
- Navigation: top bar with SMALL banner, sphere tabs, breadcrumb.
- Forms: login-to-terminal, settings toggles, sliders.
- Feedback: toasts, loading (iconograph), empty states, error states.
- Site templates: page structures from https://drakonix.systems
  (terminal nav tree, blog index, blog post, projects timeline). This
  showcase is meant to become the new theme for that site.

## 5. Structure

```
index.html
css/tokens.css          # colors, fonts, light/dark themes
css/components.css      # shared components
js/theme.js             # theme toggle (system / dark / light)
components/*.html       # one page per component group
assets/brand/           # Drakonix Systems logos
references/cicadamata/  # collected CICADAMATA screenshots (reference)
```

Static HTML/CSS, no build step. Works at phone width and in both
themes. To view locally: `python3 -m http.server` and open
http://localhost:8000.

## 6. Hosting

Served with GitHub Pages from the `main` branch root (`.nojekyll`
present, all links relative). Every push to `main` redeploys.
