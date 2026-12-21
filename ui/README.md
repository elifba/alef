# Alef UI

Use these Svelte 5 components in a Vite or SvelteKit project. Import the theme once in the application or its root
layout. It sets the page palette, typography, spacing and component styles. The theme includes the regular and italic
[Public Sans](https://github.com/uswds/public-sans) variable fonts from the Onyx site for weights 100 through 900. Keep
the [SIL Open Font License](src/lib/fonts/public-sans-ofl.txt) with the fonts. The package includes the license in the
theme stylesheet. For the product name, supply EB Garamond at weight 500 or use the system serif fallback.

```svelte
<script lang="ts">
  import { Hero, Theme } from "@roktas/alef-ui"
  import "@roktas/alef-ui/theme.css"
  import Logo from "./Logo.svelte"
</script>

<Theme storageKey="sumi:theme" />
<Hero product="Sumi" headline="Create SVG drawings." summary="Draw with TypeScript.">
  {#snippet actions()}<a href="/start/">Get started</a>{/snippet}
  {#snippet artwork()}<Logo />{/snippet}
</Hero>
```

Pass a string or a snippet to `headline`. Use a snippet for an inline link. The section forwards standard HTML
attributes and events. Keep file operations and navigation in the application.

`Hero` wraps the artwork in `Mark`. You can also use `Mark` on its own around an SVG. Change the numeric `replay`
property to restart the entrance. The mark respects the reduced motion preference.

`Theme` follows the system preference until the user chooses a theme. The default storage key is `alef:theme`. To apply
a saved preference before the first paint, set `data-theme` on the HTML element to `light` or `dark` before the page
loads.
