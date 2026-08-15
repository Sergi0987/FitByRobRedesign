---
name: Fit By Rob — Iron & Gold
description: A blacked-out competition-gym world where machined gold is structure, not decoration.
colors:
  ink: "#0b0b0c"
  ink-raised: "#17181b"
  panel: "#121316"
  panel-raised: "#1b1d21"
  gold: "#d9a521"
  gold-hi: "#eac560"
  gold-deep: "#9a7113"
  chalk: "#f4f2ec"
  chalk-muted: "#9c988d"
  steel: "#6f7276"
  success: "#33b06e"
  error: "#e5573f"
  border-on-dark: "rgba(244, 242, 236, 0.1)"
  border-gold: "rgba(217, 165, 33, 0.32)"
typography:
  display:
    fontFamily: "Anton, 'Arial Narrow', 'Helvetica Neue', sans-serif"
    fontSize: "clamp(3.25rem, 7vw + 1.5rem, 7rem)"
    fontWeight: 400
    lineHeight: 0.94
    letterSpacing: "0.005em"
  heading:
    fontFamily: "Anton, 'Arial Narrow', sans-serif"
    fontSize: "clamp(2.5rem, 4vw + 1.25rem, 4.25rem)"
    fontWeight: 400
    lineHeight: 0.94
    letterSpacing: "0.005em"
  body:
    fontFamily: "Archivo, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  label:
    fontFamily: "'JetBrains Mono', 'SFMono-Regular', Consolas, monospace"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.1em"
rounded:
  sm: "3px"
  md: "6px"
  lg: "12px"
spacing:
  2xs: "0.375rem"
  xs: "0.625rem"
  sm: "1rem"
  md: "1.5rem"
  lg: "2.5rem"
  xl: "4rem"
  2xl: "6rem"
  3xl: "8rem"
components:
  button-primary:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.95rem 1.75rem"
  button-primary-hover:
    backgroundColor: "{colors.gold-hi}"
    textColor: "{colors.ink}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.gold-hi}"
    rounded: "{rounded.sm}"
    padding: "0.95rem 1.75rem"
  button-outline-hover:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
  panel:
    backgroundColor: "{colors.ink-raised}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.md}"
    padding: "1.5rem 2.5rem"
  field:
    backgroundColor: "transparent"
    textColor: "{colors.chalk}"
    rounded: "0"
    padding: "0.7rem 0.15rem"
---

# Design System: Fit By Rob — Iron & Gold

## Overview

A personal-training site rendered as the competition gym floor itself. Near-black rubber-mat grounds, one machined gold pulled from the client's existing winged "RR" logo, chalk-white type, and heavy condensed display caps. The world refuses the category default — the "premium blue" template the previous site ran — and it refuses faked materials: every surface is a flat, honest fill, with the photography carrying the texture.

Mode is **Persuade**: a long-scroll landing page whose job is an inquiry-form submission or a Kahunas online-coaching signup.

> **Provenance note.** The direction contract in `index.html` still carries its original seed key (`e66101a5`), but its FIRST VIEWPORT block was **amended after the build** to describe the centred, full-bleed hero the client approved — the original block specified a left-dominant headline with the photo framed hard-right. The contract therefore no longer functions as an independent check on the hero. Everything else in it is original.

## Colors

Strategy: **committed** — a near-black field carries the whole surface, and one gold does every job that matters.

| Role | Token | Value |
| --- | --- | --- |
| Primary ground | `--color-ink` | `#0b0b0c` |
| Raised panel | `--color-ink-raised` | `#17181b` |
| Section panel | `--color-platinum` | `#121316` |
| Panel on panel | `--color-platinum-raised` | `#1b1d21` |
| Accent (the only one) | `--gold` | `#d9a521` |
| Accent highlight | `--gold-hi` | `#eac560` |
| Text | `--chalk` | `#f4f2ec` |
| Muted text | `--color-text-on-dark-muted` | `#9c988d` |
| Hairline | `--color-border-on-dark` | `rgba(244,242,236,0.1)` |
| Gold hairline | `--color-border-gold` | `rgba(217,165,33,0.32)` |

The legacy token names (`platinum`, `sapphire`, `brass`) are retained deliberately: components read from them, and only the values were re-pointed at the new world. `--color-sapphire` is now gold, not blue.

Browser surfaces are themed too: `color-scheme: dark`, `accent-color`, gold `::selection`, and a gold `caret-color`.

## Typography

Two faces, one ramp:

- **Anton** — display, the only heading face. Ships one weight, so headings set `font-weight: 400` and let the face's own mass carry; never faux-bold it.
- **Archivo** — body and UI.
- **JetBrains Mono** — labels, captions, and button text.

All headings are uppercase with near-zero tracking and a sub-1 line-height (`0.94`), so multi-line headings lock into a solid block.

Type scale runs `--size-display-xl` → `--size-mono-label`, all fluid `clamp()` except body sizes.

## Layout

- Container `1200px` max, `clamp(1.25rem, 4vw, 3rem)` gutters.
- Sections use `--space-3xl` (8rem) vertical padding.
- The 8-step spacing scale is the only source of gaps.
- **Asymmetric splits** are the house layout: a sticky left column against a scrolling right column (Benefits, Contact). They un-pin to a single column at 900px.
- The hero uses **CSS Grid line-based placement** — content is placed by grid line, never absolutely positioned; only the photo ground is a positioned layer.
- Hero height is `calc(100vh - var(--nav-height))`, because the navbar is sticky and already claims flow space.

## Elevation & Depth

Rhythm comes from **elevation and scale, never light/dark alternation** — the page never flips to a light section.

- `--shadow-card` — resting panels.
- `--shadow-card-hover` — lifted, plus a 1px gold rim.
- `--glow-gold` — reserved for gold-on-gold moments (selected thumbnail, primary button hover).

Depth on photography is done with layered scrims: a dark-to-gold gradient stack over a full-bleed image, never a flat overlay.

## Shapes

Radii are deliberately tight — `3px / 6px / 12px` — so panels read as machined plate rather than soft cards. The one true circle in the system is the **plate ring**.

## Components

**Section mark** — the signature geometry. A gold bumper-plate ring (`20px`, `5px` border, `50%` radius) sitting on a loaded bar (`52×3px`). Opens every major section. It replaced the tiny-caps kicker label that used to sit above each heading.

**Buttons** — mono, uppercase, tight radius. Primary is solid gold on near-black ground; secondary is a gold outline that fills gold on hover. Both lift `-3px` and scale `1.03`.

**Accordion (Services)** — one panel open at a time, click-to-close. Real `<button>` triggers with `aria-expanded` / `aria-controls`. Height animates via `grid-template-rows: 0fr → 1fr`, never `height`. A `+` rotates `135°` into a close mark.

**Session picker (Gallery)** — a large stage plus a thumbnail strip, in the spirit of a fighting-game character select. Radio inputs carry selection so it is keyboard-operable; React state drives display. Auto-advances every 5s, pauses on hover/focus, holds 9s after a manual pick, and never auto-advances under `prefers-reduced-motion`. Photos sit desaturated and resolve to full colour when active or hovered.

**Reason rows (Benefits)** — a plate-ring marker, an Anton title, and a description; a gold wash rises from the left edge on hover.

**Form fields** — underline only: transparent background, a 2px rule that brightens on hover and goes solid gold on focus. Labels are gold mono above the field. Keyboard users get an explicit `:focus-visible` ring on top of the underline.

## Do's and Don'ts

**Do**

- Let gold be *structural* — rules, plate rings, markers, numerals that identify something.
- Keep grounds flat and honest. The photography is the material.
- Set headings in Anton caps and let them carry the section; no label above them.
- Animate `transform`, `opacity`, and `grid-template-rows`.
- Give every auto-advancing or motion-driven element a `prefers-reduced-motion` path.
- Keep the inquiry form the single contact path.

**Don't**

- Don't add a tiny-caps kicker or eyebrow above a heading. The plate mark does that job.
- Don't fake metal — no bevels, embossing, or stamped-metal gradients. Flat fills only.
- Don't alternate light and dark sections; use elevation.
- Don't put a thick accent stripe on one edge of a card.
- Don't animate `width`, `height`, `padding`, or `margin`.
- Don't set feature copy at numeral scale — numbers earn numeral treatment, feature copy doesn't.
- Don't hardcode sequence numbers into CMS data; they desync the moment content is reordered.
