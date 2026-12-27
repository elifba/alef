# Alef UI

Use these Svelte 5 components in a Vite or SvelteKit project. Import the theme once in the application or its root
layout. It sets the page palette, typography, spacing and component styles.

## Fonts and visual tokens

The theme bundles both variable [Public Sans](https://github.com/uswds/public-sans) (regular and italic, weights 100
through 900) and [EB Garamond](https://github.com/octaviopardo/EBGaramond12) (weight 500) under the SIL Open Font
License 1.1. The build embeds both license notices at the top of `dist/theme.css`.

| Token / Role                    | Light                                              | Dark                                |
| ------------------------------- | -------------------------------------------------- | ----------------------------------- |
| Paper (`--paper`)               | White (`oklch(100% 0 none)`)                       | Near-black (`oklch(17.76% 0 none)`) |
| Accent (`--accent`)             | Purple (`#800080`)                                 | Beige (`#e5c39c`)                   |
| Secondary (`--secondary`)       | Slate blue                                         | Pale blue                           |
| Hero glow (`--hero-glow`)       | Warm radial wash                                   | Soft plum wash                      |
| Passive mark (`--mark-passive`) | Light gray                                         | Dark slate gray                     |
| Code tokens                     | `--code-keyword`, `--code-number`, `--code-string` | Light-dark paired OKLCH values      |

Color tokens use OKLCH with `none` hue for neutrals and `light-dark()` switched via `color-scheme`. Hover styles apply
only under `(hover: hover) and (pointer: fine)`, motion runs only under `(prefers-reduced-motion: no-preference)`, and
keyboard focus stays visible with `:focus-visible`.

Product-specific logo artwork stays in each application repository.

## Usage

```svelte
<script lang="ts">
  import { Copy, Footer, Hero, Icon, Overlay, Picture, Search, Theme } from "@elifba/alef-ui"
  import "@elifba/alef-ui/theme.css"
  import "@elifba/alef-ui/landing.css"
  import Logo from "./Logo.svelte"
</script>

<Theme storageKey="sumi:theme" />
<Hero product="Sumi" headline="Create SVG drawings." summary="Draw with TypeScript.">
  {#snippet actions()}<a href="/start/">Get started</a>{/snippet}
  {#snippet artwork()}<Logo />{/snippet}
</Hero>
<Footer />
```

## Exports

### Components

- `Hero`: Renders the product name, headline (string or snippet), summary, actions and artwork wrapped in `Mark`.
  Forwards standard HTML attributes and events.
- `Mark`: Wraps SVG artwork with the entrance animation and pointer parallax. Change the numeric `replay` prop to
  restart the entrance.
- `Theme`: Toggles `data-theme` between `light` and `dark`, persists the choice in `localStorage` (default key
  `alef:theme`), syncs `meta[name="theme-color"]` via `themeColors`, and stays in sync across tabs via `storage` events.
  To avoid a flash before first paint, set `data-theme` on `<html>` before the page loads.
- `Footer`: Renders the centered `An <a href="https://alef.tr">Alef</a> Project` credit bar. Customize `href`, `label`,
  or append `children`.
- `Icon`: Renders shared 24×24 stroke icons (`github`, `copy`, `check`, `download`, `reset`, `close`, `external`,
  `chevron`, `menu`). Exports `IconName`.
- `Copy`: Clipboard button with `navigator.clipboard.writeText` and a hidden `textarea` fallback. Restores focus and
  resets status after `resetAfter` ms (default `2000`).
- `Picture`: Theme-aware `<picture>` wrapper switching between `light` and `dark` sources using the reactive `theme`.
- `Overlay`: Interactive hero button that pauses/resumes subtree animations on click and resets them on double-click,
  respecting `prefers-reduced-motion`.
- `Search`: Diacritic-insensitive search form with `/` focus shortcut, `ArrowUp`/`ArrowDown` navigation, and `Escape`
  handling. Exports `SearchItem`.

### Utilities

- `theme` (`theme.current`), `resolveTheme`, `themeColors`, `Scheme`: Reactive theme observer backed by
  `createSubscriber`, `MutationObserver` and `prefers-color-scheme` media queries.
- `moveTab`: Roving keyboard navigation handler for `[role="tablist"]` tabs (`ArrowLeft`/`ArrowRight`/`ArrowUp`/
  `ArrowDown`/`Home`/`End`), skipping disabled tabs and ignoring modifiers or IME composition.
- `trackInputModality`: Tracks pointer vs. keyboard modality on `document.documentElement` (`data-keyboard`,
  `data-pointer`) and returns a teardown function (usable directly or via `{@attach trackInputModality}`).

### Stylesheets

- `@elifba/alef-ui/theme.css`: Layered tokens, bundled fonts (`Public Sans`, `EB Garamond`), component styles (`Hero`,
  `Mark`, `Theme`, `Footer`, `Copy`, `Picture`, `Search`, `.alef-code`), header logo `[data-replay]` animation, and
  optional `html[data-keyboard="false"]` pointer-focus suppression.
- `@elifba/alef-ui/landing.css`: Unlayered stacked landing page layout, skip link (`.skip`), hero radial glow, `Overlay`
  layering, button styles, header/icon sizing, footer surface, and `.example-index` table styles. Import it into a layer
  (for example `layer(landing)`) or link it directly in static sites.

## Agent skill

The package includes `skills/alef-ui/SKILL.md` with shared visual, layout, typography, accessibility, and browser
measurement rules for interfaces built with `@elifba/alef-ui`. Consumer repositories can point their `AGENTS.md` to
`node_modules/@elifba/alef-ui/skills/alef-ui/SKILL.md` so each project reads the rules matching its installed version.
