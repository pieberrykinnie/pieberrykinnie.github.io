# Grimoire — Design System

A design system for a **personal portfolio built like a JRPG menu**. It takes its
visual language from *WitchSpring R* (Kiwiwalks, 2024): the plum-and-gold panel
chrome, the steel "selected" plate, the arrangement of a portfolio's sections as
objects in a lived-in room, and the calm, ceremonial way that game names things.

Grimoire is not a game UI. It is a portfolio UI that has learned three things from
one: **a screen can be a place**, **selection deserves to feel like an event**, and
**a panel should look built rather than drawn**.

---

## Sources

Everything in this system was derived from ten in-game screenshots supplied by the
project owner. **No codebase, Figma file, font binary, icon set, or logo was
provided** — which shapes several decisions flagged below.

Reference frames are preserved verbatim in `assets/reference/` (they are the source
material, kept for cross-checking; they are **not** brand assets and must not be
shipped in any deliverable):

| File | Frame |
| --- | --- |
| `room-hearth-hud.jpg` | Room + full HUD: resource bars, shield action bar, name tag, place label |
| `menu-training-schedule.jpg` | Title banner, circle queue, plate menu with section label, stat panel |
| `panel-spell-detail.jpg` | Ornate detail panel, medallion row, dark slab art, notched name tag |
| `scene-night-evolution.jpg` | The cold "night" scene, angled ribbon heading, radial gauge, tri-radar |
| `detail-pet-filmstrip.jpg` | Detail sheet: art, prose, aqua spec column, slot filmstrip |
| `room-spellbook-select.jpg` | Object-selection over scene art, bottom scrim + caption |
| `panel-crafting-grid.jpg` | Two-panel crafting layout, 3-column slot grid, hex ingredient row |
| `panel-toolbox-tabs.jpg` | Tabbed inventory: icon tab strip, 6-column grid, summary panel |
| `scene-bedroom-isometric.jpg` | Unadorned scene art (no HUD) — lighting and material reference |
| `screen-character-sheet.jpg` | Character sheet: tab menu, stat grid, equipment slots, full-height figure |

### Substitutions (please review)

1. **Fonts.** No binaries were supplied. Grimoire uses two Google Fonts chosen as
   closest matches — **Cormorant Garamond** for the gold serif titles and **Jost**
   for menus, body copy and numerals. Swap `tokens/fonts.css` for local
   `@font-face` rules if licensed files arrive.
2. **Icons.** No icon assets were supplied. Grimoire standardises on
   **game-icons.net via the Iconify CDN** (CC BY 3.0) — solid, organic, single-colour
   fantasy silhouettes, the closest available match to the reference's carved
   glyphs. See ICONOGRAPHY below.
3. **No logo.** None exists in the source, so none was drawn. The brand mark is the
   word *GRIMOIRE* set in Cormorant Garamond caps at `.2em` tracking (see
   `guidelines/brand-wordmark.html`). Do not invent one.
4. **No imagery.** The system ships zero illustration or photography of its own.
   Every image position in the UI kit is a labelled placeholder.

---

## Content fundamentals

The reference's voice is **quiet, concrete and ceremonial**. It names things plainly
and then stops. Grimoire keeps that voice for a portfolio.

**Casing.** Title Case for anything titled — panels, banners, menu plates, screen
names: *Expected Results*, *Growth Info*, *Select Weapon*, *Tool Summary*. Sentence
case for running copy and hints. Tracked UPPERCASE only for micro-labels above a
group (*SKILL ELEMENT*, *HIGHLIGHTS*).

**Length.** Menu plates are one or two words — *Start*, *Stats*, *Training Stage*.
Descriptions are one or two sentences and stop early: *"A little wild boar caught and
mind-controlled by Pieberry."* *"A book containing basic spells and recipes that
Pieberry needs to survive."* Never a paragraph where a line will do.

**Person.** Third person for objects and their properties (the reference never says
"your"). First person for the portfolio owner's own voice, and only in the About and
Letter surfaces: *"I make small, careful interfaces."* Second person appears only in
key hints, and only as an imperative: *View Hint*, *Select Pet*, *Start Crafting*.

**Numbers.** Bare integers, unformatted, unrounded: `4079`, `653400`, `100100 / 100000`,
`100.1%`. Never `4,079`, never `~4k`. Precision is part of the tone — it implies the
system knows exactly.

**Labels as nouns.** Data is labelled with a noun and a colon: *Base ATK : 11360*,
*Summon Cost : 2*. Bracketed asides carry qualities: *[ Affinity : Best ]*,
*[ Ground & Rideable ]*.

**Nothing exclaims.** No exclamation marks, no rhetorical questions, no "Oops!", no
marketing verbs. Empty states are matter-of-fact: *This is not an evolvable weapon.*
For a portfolio: *Nothing scheduled.* *No entries yet.*

**Emoji: never.** The reference uses none. The system's expressive vocabulary is its
glyph set. A heart in this system is a `Medallion` with the `vital` glyph, not 💛.

**Naming things.** The reference gives invented proper nouns to craftable things
(*Ruaret*, *Ecarr Vertel*, *Redgel Fragment*) and plain descriptive names to
mechanics (*Weapon Evolution*, *Training Schedule*). Do the same: projects get proper
names (*Orrery*, *Kettle*, *Lantern*); sections get plain ones (*Selected Works*,
*Toolbox*, *How I Work*).

**Portfolio translations that keep the voice**

| Game | Portfolio |
| --- | --- |
| Pieberry's House | The Studio |
| Training Schedule (0/4) | How I Work (0/5) |
| Expected Results | Expected Results |
| Toolbox / All Tools | Toolbox / All Tools |
| Tool Summary | Tool Summary |
| Select Pet `SPACE` | Select Work `SPACE` |
| Skill Info `TAB` | Case Study `TAB` |
| Start Crafting | Send Letter |

---

## Visual foundations

### Colour

Five families do all the work. **Plum** (`--plum-950…200`) is every panel, plate,
slot and scrim — a desaturated indigo-plum, always applied as a vertical gradient,
never flat. **Gold** (`--gold-100…700`) is frames, hairlines, corner filigree and
serif titles, and is *never* a large fill. **Parchment** is text: warm whites, never
pure `#fff`. **Steel** (`--steel-100…600`) exists for exactly one purpose — the
*selected* menu plate, the single lightest surface in the system. **Aqua** is
information and selection; **rose** is the protagonist accent, used sparingly.

Six stat hues are lifted straight from the HUD medallions and carry semantic
meaning: `--stat-vital` lime (positive), `--stat-mana` cyan (info), `--stat-arcane`
violet (magic), `--stat-might` yellow (warning), `--stat-ward` silver (neutral),
`--stat-swift` tan. Semantic aliases map onto them so nothing new gets invented.

At most **two background worlds per surface**: `--scene-hearth` (warm lamplit
interior — the default) and `--scene-night` (cold teal water-light with a magenta
bloom, for ritual/focus moments). `--scene-arcane` is the neutral fallback.

### Type

Two voices, never mixed inside one line.

- **Cormorant Garamond** — high-contrast flared serif, always gold, always for
  things that are *titled*: screen banners, panel titles, section labels, project
  names. Tracked `+.015em`. Drop-caps on ribbon headings.
- **Jost** — geometric humanist sans for everything a person reads or clicks: menu
  plates (19px), body copy (16px / 1.62), tracked caps micro-labels (14px / .14em),
  and all numerals (light weight, tabular).

The scale is authored at a 1440px design width and is **fluid** below it: `--fs-hero`
through `--fs-plate` and the three stat sizes clamp down to a 375px floor via the
`--ramp-*` tokens in `tokens/layout.css`. Body, label, caption and key sizes are
deliberately **fixed** — small text must not shrink, and a 16px body keeps iOS from
zooming when an input takes focus. Never below 13px.

### Spacing & layout

4px base, but the ramp jumps early (2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64) so
layouts stay airy. Steps `--sp-10` and up are **fluid**; `--sp-0`–`--sp-9` are fixed
because small rhythm should not drift. Panels hold a **26px** inner gutter that
compresses to 16px on a phone; menu plates are **13px / 22px**; plate stacks gap
**7px**; slot grids gap **8px**.

The reference is a HUD — a title banner pinned top-centre, a ribbon heading bleeding
off the left edge, a stat panel pinned right, resource bars bottom-left, the action
bar bottom-right, key hints in the corners, the subject in the middle. Grimoire keeps
that *composition* but not its fixed geometry: **absolute positioning is a treatment
for a 16:9 scene surface, never the page's layout mechanism.** Everything outside a
scene is built from the layout primitives below, so it survives a 375px screen.
Content measures are ~300px (side panels) and ~630px (main panel) as ceilings, not
fixed widths.

### Responsive

Narrow-first, and the same markup at every size — the system has no phone-only
components and no duplicated nav.

| Token | Width | What changes |
| --- | --- | --- |
| `--bp-sm` | 640 | `Split at="sm"` splits; `Grid cols` uncollapses |
| `--bp-md` | 900 | `Split at="md"` splits (the default) |
| `--bp-lg` | 1024 | `Shell` sidebar becomes persistent |
| `--bp-xl` | 1280 | `Split at="lg"` splits |
| `--bp-2xl` | 1440 | design width — every fluid ramp tops out |

**Container queries for components, viewport queries for chrome.** `Split` and `Grid`
respond to their own container, so a `Split` nested in a sidebar collapses while the
page is still wide. `Shell` responds to the viewport, because page chrome is a
page-level decision.

**Fluid over breakpoints.** Type, gutters, panel padding and component sizes
interpolate with `clamp()` between 375px and 1440px; layout only *switches* at the
five stops above. Prefer `Grid min={…}` (browser picks the count) to a breakpoint.

**Touch.** `--tap-min: 44px` is a floor, not a target. On a coarse pointer
(`@media (hover:none)`) every interactive class gets `min-height: var(--tap-min)` and
the hover lift/brighten deltas are switched off, because touch latches `:hover` after
a tap and the lift reads as a stuck state. Interactive sizes (`--size-action`,
`--size-slot`, `--size-tab`) clamp down to that floor and stop.

**Overflow.** Nothing in this system is allowed to force a horizontal page scroll.
Rows wrap by default (`ActionBar`, `TabStrip`, `StatRow`, `Cluster`). When wrapping
would scramble a sequence — an ordered tab strip, a row of inventory slots — opt into
a **rail** instead (`Cluster rail`, `.gr-tabs--rail`, `.gr-actionbar--rail`): momentum
scroll, snap points, thin gold scrollbar. Fixed-width tokens are capped
(`--w-menu: min(300px, 100%)`).

Use `100dvh`, never `100vh`, and `.grimoire-scene--full` for a full-height scene.

### Corners

**The chamfer is the corner.** Ornate panels have all four corners cut on a 45°
bevel (`--chamfer: 15px`, via `--clip-panel`) so a gold bracket can sit in the notch.
Radius is reserved: `--r-slot: 15px` for item wells, `--r-xs: 3px` for menu plates
(almost square), `--r-key: 7px` for keycaps, `--r-pill` for banners, tracks and
medallions. Panels never get a border-radius.

### Cards & panels

There is no "card" in this system — there is a **Panel**: a 2px gold gradient frame
wrapping a translucent plum body, backdrop-blurred over the scene, with four inner
gold L-brackets inset 7px from the edge, and a centred gold serif title. Three
variants only: `glass` (over artwork), `solid` (over flat ground), `inset` (a pressed
well nested inside another panel). Never nest glass in glass.

### Borders & shadows

Depth reads through **gold edges and inner shadow**, not big soft drops. Only
floating panels cast an outer shadow (`--shadow-panel`: `0 22px 56px rgba(10,6,16,.58)`).
Everything pressed *into* a panel uses an inset (`--inset-slot`, `--inset-track`,
`--inset-well`). Plates carry a 1px top light line and a 1px bottom dark line
(`--bevel-plate`). Hairlines inside panels are `--gold-a40`, and dividers are gold
gradients that taper to nothing at both ends with a diamond lozenge at the centre.

### Transparency & blur

Blur is used **only where a panel overlaps live scene art** — `--blur-panel`
(`blur(9px) saturate(1.05)`) on glass panels, `--blur-scrim` on full-screen dimmers.
Never blur over a flat background; it just costs frames. Panels sit at 94–96% opacity
so the scene reads faintly through them, which is what makes them feel placed in the
world rather than pasted on top.

### Scrims vs capsules

Long copy over artwork gets a **gradient scrim** (`--scrim-bottom`, `--scrim-top`) —
the reference always darkens the frame before setting text on it. Short *interactive*
labels get a **capsule** instead: a white `NameTag` with a notch pointing at what it
names, or a parchment `Keycap`. Choose by length and interactivity, not by taste.

### Imagery

Warm, painterly, low-contrast, hand-painted 3D: soft lamplight, visible brush
texture in wood and cloth, dust motes in shafts of light. Warm interiors dominate;
cold teal is reserved for ritual moments. Frames are always vignetted and
letterboxed. There is **no grain overlay**, no chromatic aberration, no photographic
imagery anywhere.

### Motion

Menu UI moves briefly and crisply; scene atmosphere drifts and never stops.

| Interaction | Behaviour |
| --- | --- |
| Hover | 130ms · **lighten** the surface + lift 1px. Never an opacity fade. |
| Press | 130ms · **darken** (`brightness(.92)`) + sink 1px. Buttons scale to .985. |
| Select (plate) | 210ms · flip plum → steel gradient, gold clasps appear |
| Select (slot) | 210ms · aqua ring + glow, scale 1.03 |
| Panel enter | 380ms · rise 10px + fade, `--ease-out` |
| Ambient | 9s drift loop on motes; 2.4s breathing pulse on selection glow |

`prefers-reduced-motion` collapses durations to 1ms **and** halts the ambient drift,
pulse and shimmer loops.

### Disabled & empty

Disabled plates keep their plum surface and **only dim the label** (42%) — the
reference greys the word *Degenerate*, not the plate. Empty slots are dashed
hairline wells; grids always pad out to a full rectangle rather than leaving a
ragged last row.

---

## Iconography

**System:** [game-icons.net](https://game-icons.net) (CC BY 3.0), served on demand
from the Iconify CDN (`https://api.iconify.design/game-icons/<name>.svg`). This is a
**flagged substitution** — the reference's own glyphs were not available. game-icons
matches the reference's style closely: solid, organic, single-colour silhouettes with
no strokes, no outlines and no two-tone fills.

**How it works.** `components/icons/Icon.jsx` exports `Icon` plus a curated `GLYPHS`
map (35 verified names). Iconify tints server-side, which needs a literal colour, so
`Icon` mounts a hidden probe, lets the cascade resolve `currentColor` or a CSS
variable to a real value, then requests the glyph in that colour. The API is
unchanged from the caller's side: glyphs inherit text colour by default and invert
correctly on the steel plate. Pass `tint` to colour one explicitly.

> CSS `mask-image` would be the tidier technique, but it does not paint reliably
> across the engines this system ships to. The probe-and-tint approach is the
> supported one — do not "simplify" it back to a mask.

**Rules.**
- Never hand-draw an SVG for this brand, and never use an outline/stroke icon set.
- The six stat glyphs are fixed: `vital` heart, `mana` crystal, `arcane` dragon,
  `might` arm, `ward` shield, `swift` boots — each auto-tinted to its stat hue.
- Icons appear in four places only: inside a `Medallion` (round gold ring), as slot
  art, as the face of an `ActionBar` shield, or as a small lead in a `MenuItem`.
- Sizes: 13px in a chip, 20px in a plate, 26–30px in a medallion, 34–52px as slot art.
- **Unicode as icons:** only two, both from the reference — the `?` in an unfilled
  queue circle, and the lozenge `◆` rendered as a rotated CSS square in dividers and
  plate clasps. Everything else is a glyph.
- **Emoji: never.**

Extend by adding to `GLYPHS`, not by scattering raw Iconify ids through screens.

---

## Index

**Root**
- `styles.css` — the single entry point consumers link. `@import` lines only.
- `thumbnail.html` — homepage tile.
- `readme.md` — this file.
- `SKILL.md` — Agent Skills front-matter so this folder works in Claude Code.

**`tokens/`** — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`,
`layout.css`, `radius.css`, `elevation.css`, `surfaces.css`, `motion.css`,
`semantic.css`, `base.css`. Build with the semantic aliases in `semantic.css`; reach
for the base ramps only when no semantic token exists. `layout.css` owns every
responsive number — breakpoints, gutters, container ceilings, tap floors, and the
fluid type ramp that `typography.css` points at.

**`components/`** — 28 primitives in 8 groups. `grimoire.css` carries their class
styling and `layout.css` the layout primitives; both are imported by `styles.css`.

| Group | Components |
| --- | --- |
| `layout/` | **Container**, **Stack**, **Cluster**, **Grid**, **Split**, **Shell** |
| `surfaces/` | **Panel**, **TitleBanner**, **RibbonHeading**, **Divider** |
| `navigation/` | **MenuList**, **MenuSection**, **MenuItem**, **TabStrip**, **ActionBar** |
| `data/` | **StatRow**, **ResourceBar**, **RadialGauge**, **TriRadar** |
| `items/` | **Slot**, **SlotGrid**, **Medallion** |
| `feedback/` | **Keycap**, **NameTag** |
| `core/` | **Button**, **TagChip**, **Field** |
| `icons/` | **Icon** (+ `GLYPHS`) |

Every component has a sibling `.d.ts` (props contract) and `.prompt.md` (what & when,
usage, variants). Each directory has one `@dsCard` demo page.

**Intentional additions.** The reference defines no forms, no tag pills and no
flowing layout, because a game HUD needs none of them. These exist for portfolio and
web needs and are marked as additions: **Button** (commit actions outside a menu),
**Field** (the contact form), **TagChip** (tech and status labels), and the six
**`layout/`** primitives. Each is drawn strictly from existing reference parts —
Button reuses the plate and gold frame, Field reuses the gold hairline shell, TagChip
reuses the panel hairline pill; the layout primitives add no visual language at all,
only structure.

**`guidelines/`** — specimen cards across six groups: Colors (plum, gold, parchment,
steel, stat accents, aqua/rose, scenes), Type (display, UI, numerals, caps, roles),
Spacing (ramp, component metrics), Brand (corners, frame anatomy, selection language,
scrims, elevation, wordmark, iconography, motion, semantic surfaces), Responsive
(breakpoints & fluid scale, one page at three widths). `responsive-demo.html` is the
live page the width frames render.

**`ui_kits/portfolio/`** — the five-screen click-through portfolio. See its
`README.md`. Screens: The Studio (room-as-menu), Selected Works, How I Work,
Toolbox, About & Letter.

**`assets/reference/`** — the ten source screenshots. Reference only.

---

## Using this system

1. Link `styles.css` and set `<meta name="viewport" content="width=device-width,
   initial-scale=1">`. That's the whole setup.
2. Frame the page with **`Shell`** (sidebar → drawer) or a **`Container`**, then
   compose the inside from `Stack` / `Cluster` / `Grid` / `Split`. Read a component's
   `.prompt.md` before using it.
3. Pick a scene (`--scene-hearth` or `--scene-night`), add the vignette, add the
   letterbox if the surface is 16:9.
4. Inside a 16:9 scene, position elements absolutely into the HUD zones — corners,
   edges, centre. Outside one, never absolutely position: the page must reflow.
5. Check 375px before you check 1440px, and confirm nothing scrolls sideways.
6. Bring your own imagery. Every artwork position in the kit is a placeholder.
