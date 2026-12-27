<script lang="ts">
  import type { Snippet } from "svelte"
  import type { HTMLAttributes } from "svelte/elements"

  let {
    href = "https://alef.tr",
    label = "Alef",
    children,
    class: className,
    ...attributes
  }: HTMLAttributes<HTMLElement> & {
    href?: string
    label?: string
    children?: Snippet
  } = $props()
</script>

<footer class={["alef-footer", className]} {...attributes}>
  <small>An <a {href}>{label}</a> Project</small>
  {@render children?.()}
</footer>
