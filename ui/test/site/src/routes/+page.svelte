<script lang="ts">
  import {
    Copy,
    Footer,
    Hero,
    Icon,
    Overlay,
    Picture,
    Search,
    Theme,
    moveTab,
    resolveTheme,
    theme,
    themeColors,
    trackInputModality,
  } from "@elifba/alef-ui"
  import "@elifba/alef-ui/theme.css"
  import "@elifba/alef-ui/landing.css"

  const items = [{ name: "Dots", href: "/examples/dots/", kind: "Example" }]
  let scheme = $derived(theme.current ?? resolveTheme())
  void themeColors.light
  void moveTab
</script>

<div {@attach trackInputModality} data-scheme={scheme}>
  <Search {items} />
  <Theme />
  <Hero product="Sumi" summary="Draw with TypeScript.">
    {#snippet headline()}Try <a href="#demo">SVGX</a>{/snippet}
    {#snippet actions()}<button id="demo">Start</button>{/snippet}
    {#snippet artwork()}
      <Overlay label="Pause animation">
        {#snippet artwork()}<svg aria-label="Logo" role="img"></svg>{/snippet}
        {#snippet source()}<code>SVG</code>{/snippet}
      </Overlay>
    {/snippet}
  </Hero>
  <Picture light="/light.svg" dark="/dark.svg" alt="Preview" />
  <Copy value="SVG" />
  <Icon name="github" />
  <Footer />
</div>
