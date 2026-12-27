---
name: alef
description:
  Visual, layout, typography, accessibility, and validation rules for interfaces built with @elifba/alef/ui. Use when
  building, styling, or reviewing web pages, landing sites, toolbars, buttons, disclosures, or components that consume
  @elifba/alef/ui.
---

# Alef

Follow these shared visual and interaction rules when you build or revise a site or application that uses
`@elifba/alef/ui`. Product-specific rules stay in each consumer repository.

## Shared package boundary

- Reuse tokens, bundled fonts (`Public Sans`, `EB Garamond`), icons, components, and helpers (`moveTab`,
  `trackInputModality`, `theme`) from `@elifba/alef/ui` before you add local copies.
- Import `@elifba/alef/ui/landing.css` into a cascade layer (for example `layer(landing)`) when the consumer uses
  `@layer`, so layer order decides overrides predictably.
- Keep product-specific artwork, brand marks, and domain components inside the consumer repository.

## Peer controls and buttons

- Controls of the same interaction role in a visible panel, toolbar, or action group must share the same rendered width
  and height unless the product contract states an explicit exception (such as icon-only actions beside a labeled
  primary button).
- Label length, icons, colors, and action priority (primary versus secondary) do not create a different control type.
- Size peer controls from the widest member with one shared token or grid track
  (`grid-auto-columns: minmax(max-content, 1fr)`). Match border widths across variants (`border: 1px solid transparent`
  on borderless peers) so rendered heights stay identical.
- Button labels must never wrap (`white-space: nowrap`), shrink, clip, or truncate. Shorten a label using surrounding
  context before you widen its button. When peer buttons cannot fit on one row, move or stack the whole controls at
  equal width with equal gaps.
- Write action labels in sentence case directly in the markup rather than using CSS capitalization. Keep acronyms
  (`PDF`, `SVG`, `JSON`) and canonical product terms unchanged.
- In confirmation groups, place the dismissive action (`Cancel`, `Dismiss`) before the positive action (`Save`,
  `Apply`): on the left in a row, or above when stacked.

## Targets, icons, and disclosures

- Interactive targets must be at least `44 × 44 px`. Use `min-inline-size` and `min-block-size` so content can grow a
  target without shrinking it.
- Icon buttons use transparent surfaces, accent emphasis on hover under `@media (hover: hover) and (pointer: fine)`,
  immediate `:active` feedback, and no native tap highlight. Avoid box glows on coarse touch pointers.
- Keep disabled controls recognizable and readable.
- Size icons that sit next to labels in font-relative units (`cap` or `em`) with `flex: none` and a `viewBox`, never in
  fixed `px`.
- Disclosures must use `@elifba/alef/ui`'s `<Icon name="chevron" />` instead of faint Unicode punctuation such as `›`.
  Point the chevron down when closed and rotate it `180deg` when open. Keep label size, weight, and spacing unchanged
  across toggle states.

## Alignment and single-row bars

- Give every visual group an explicit alignment reference: an edge, a centerline, or a text baseline.
- Align from visible content bounds, not from invisible touch-target padding or wrapper boxes.
- Stacked rows with corresponding controls must share column tracks and gaps so start and end edges line up vertically.
- Reserve scrollbar space outside content edges (`scrollbar-gutter: stable`) so scrolling does not shift columns or
  break alignment.
- Keep headers, toolbars, and control bars on one row at every supported width and at `200%` text size. When space runs
  short, collapse secondary labels with a named container query or move secondary actions into a menu rather than
  wrapping controls onto a second row.

## Color, typography, and numerals

- Use `oklch()` for colors, with `none` as the hue for neutrals, and pair light and dark values with `light-dark()`.
  Derive tints and hover shades with `color-mix(in oklch, ...)`.
- Use `--font-sans` for workspace and UI text, `--font-serif` for landing display headings, and `--font-mono` for code,
  identifiers, and monospace controls.
- Style labeled button text with `--font-sans`, `font-size: var(--body)`, `font-weight: 600`, `line-height: 1.5`, and
  `font-synthesis: none` (a quiet secondary landing action may use `font-weight: 500`).
- Use only the product name for the home page `<title>` (`Toji`, `Sumi`), without a tagline or description. Format
  subpage titles as `<Page> · <Product>` (`Docs · Sumi`, `Screencasts · Toji`).
- Apply `font-variant-numeric: tabular-nums` to numbers, counts, indexes, dimensions, and numeric inputs so digit
  changes do not shift adjacent controls.
- Keep links free of underlines. Identify links with color, hover emphasis, and visible keyboard focus.

## Focus, accessibility, and motion

- Target WCAG 2.2 AA. Never convey status, errors, or selection through color alone.
- Keep `:focus-visible` visible in both color schemes and under `forced-colors: active` without changing control
  geometry. Keep a transparent outline where a component draws its focus ring with a border or shadow so forced colors
  can repaint it.
- Use `trackInputModality` so pointer clicks do not leave focus rings on non-editable controls while keyboard navigation
  restores them.
- Put movement, rotation, fades, and animated transitions inside `@media (prefers-reduced-motion: no-preference)`.
  Static selection and busy indicators must remain visible without motion.
- Keep control feedback short (`120–280 ms`) and avoid overshoot. Animations must never block or delay input.

## Browser measurement gate

Visual estimates are not sufficient for layout work. After any change to layout, spacing, buttons, or controls, measure
rendered geometry in a real browser across both themes, keyboard focus, normal and `200%` text size, and `320`, `390`,
`768`, and desktop viewports. Make sure that:

1. No layout introduces horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
2. Every button label occupies one line inside its button bounds without clipping or truncation.
3. Peer controls share the same rendered width, height, and alignment edge or centerline within `1 CSS px`.
4. Interactive targets remain separate and meet the `44 × 44 px` minimum.
