## Goal

Redesign the entire Broadway Economics site to feel like a high-end editorial research feature ("Sticky Sidebar" direction from the prototype). Same content and same functionality — completely new visual system.

## Design tokens (locked)

Replace the existing color/typography system in `src/index.css` and `tailwind.config.ts`.

- Background `--background`: `#f5f1ea` (cream paper)
- Foreground / text `--foreground`: `#3d0608` (deep oxblood)
- Primary `--primary`: `#7a0d12` (curtain red)
- Accent `--accent`: `#c9a84c` (brass gold)
- Card `--card`: `#fbf9f4` (slightly lighter cream)
- Muted hairlines: `#c9a84c` at 30–50% opacity
- Border radius reduced to `0.125rem` for sharper editorial feel

Typography via `@fontsource`:

- Install `@fontsource/dm-serif-display` and `@fontsource/fira-sans`
- Import in `src/main.tsx`
- `font-serif` → DM Serif Display (all h1–h6)
- `font-sans` → Fira Sans (body)
- Remove the existing Google Fonts `@import` line and Inter/Playfair font families

Update the `broadway.*` color tokens used throughout components to point at the new HSL semantic tokens (primary, accent, background, foreground) so existing classes like `bg-broadway-primary` map to the new palette without rewriting every component.

## Component changes

### `Header.tsx`
- Sticky top nav, deep oxblood `#3d0608` background, cream text, brass-gold hover
- Wordmark "Broadway Economics" in DM Serif Display with gold "Economics"
- Uppercase tracked nav items, hairline gold under-border
- Mobile menu styled to match (oxblood panel, gold dividers)

### `Introduction.tsx` (hero + editorial intro)
- Eyebrow kicker: "A Deep Dive into Commercial Theatre" in curtain red, tracked uppercase
- Oversized DM Serif Display hero headline (`text-6xl md:text-8xl`) in curtain red
- Short gold divider bar under headline
- Italic Fira Sans Light dek
- Below: a 1/3 + 2/3 split bordered top/bottom with gold hairlines — left column "Overview" label + short italic summary; right column the existing three paragraphs in serif body

### Section header pattern (reused across Visualizations / Economics / Case Study / Simulator / Works Cited)
Replace the existing `.section-heading` with: centered DM Serif Display heading flanked by gold hairline rules on both sides. Apply by updating the `.section-heading` component class in `index.css` so all sections get it automatically, plus tweaks where sections currently render headings inline.

### `Visualizations.tsx`, `Economics.tsx`, `CaseStudy.tsx`, `Simulator.tsx`, `WorksCited.tsx`
- Switch alternating section backgrounds from `bg-gray-50` / `bg-white` to cream `bg-background` and a slightly warmer cream band for alternation
- Cards: drop heavy shadows, use thin gold hairline borders + soft paper background instead
- Sub-headings: DM Serif Display, curtain red
- Body copy: Fira Sans, oxblood
- Buttons (Simulator): solid curtain red bg, cream text, brass hover; outline button uses gold border
- Prediction result panel: cream with brass left border + gold inset, DM Serif Display value
- Works Cited: serif numbered/lettered list look, hanging indent already present — restyle with hairline separators between entries

### `Footer.tsx`
- Deep oxblood bg, cream text, brass divider rule above copyright
- Add small "Vol. I · 2026" issue-style line for editorial feel

### `index.html`
- Update OG/Twitter description to a more specific blurb
- (Title is already good; leave as-is)

## Motion (subtle)
- Keep existing `animate-fade-in` keyframe
- Add a one-time curtain-style hero reveal: headline opacity 0 → 1 with a small Y rise on mount via Tailwind animation (no new dependency)

## Out of scope
- No content rewrites
- No new sections, no Lovable Cloud, no new charts
- No changes to data hooks, ShowCard, ShowChart, CaseStudyChart, EconomicsCarousel internals beyond color token usage (which propagates automatically through `broadway.*` token remap)

## Files touched
- `src/index.css`
- `tailwind.config.ts`
- `src/main.tsx` (font imports)
- `src/components/Header.tsx`
- `src/components/Introduction.tsx`
- `src/components/Visualizations.tsx`
- `src/components/Economics.tsx`
- `src/components/CaseStudy.tsx`
- `src/components/Simulator.tsx`
- `src/components/WorksCited.tsx`
- `src/components/Footer.tsx`
- `index.html` (meta description only)
- `package.json` (font deps via `bun add`)
