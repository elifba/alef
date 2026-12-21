<script lang="ts">
  import { Hero, Theme } from "@roktas/alef-ui"
  import "@roktas/alef-ui/theme.css"
</script>

<Theme />
<Hero product="Sumi" summary="Draw with TypeScript.">
  {#snippet headline()}Try <a href="#demo">SVGX</a>{/snippet}
  {#snippet actions()}<button id="demo">Start</button>{/snippet}
  {#snippet artwork()}<svg aria-label="Logo" role="img"></svg>{/snippet}
</Hero>
