<script lang="ts">
  import type { HTMLImgAttributes } from "svelte/elements"
  import { theme } from "./theme.svelte.js"

  let {
    light,
    dark,
    alt = "",
    loading,
    class: className,
    ...attributes
  }: Omit<HTMLImgAttributes, "src"> & {
    light: string
    dark: string
    alt?: string
  } = $props()

  const media = $derived(
    theme.current === undefined ? "(prefers-color-scheme: dark)" : theme.current === "dark" ? "all" : "not all",
  )
</script>

<picture class={["alef-picture", className]}>
  <source srcset={dark} {media} />
  <img loading={loading ?? (alt ? "eager" : "lazy")} src={light} {alt} {...attributes} />
</picture>
