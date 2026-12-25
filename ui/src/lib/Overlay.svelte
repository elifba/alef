<script lang="ts">
  import type { Snippet } from "svelte"
  import type { HTMLButtonAttributes } from "svelte/elements"
  import { prefersReducedMotion } from "svelte/motion"

  let {
    label,
    artwork,
    source,
    paused = $bindable(false),
    title = "Click to pause or resume. Double-click to reset.",
    class: className,
    ...attributes
  }: Omit<HTMLButtonAttributes, "type" | "onclick" | "ondblclick"> & {
    label: string
    artwork: Snippet
    source: Snippet
    paused?: boolean
  } = $props()
</script>

<button
  type="button"
  class={["overlay", className]}
  aria-label={label}
  aria-pressed={paused && !prefersReducedMotion.current}
  disabled={prefersReducedMotion.current}
  {title}
  onclick={(event) => {
    if (event.detail < 2) paused = !paused
  }}
  ondblclick={(event) => {
    paused = true
    for (const effect of event.currentTarget.getAnimations({ subtree: true })) effect.currentTime = 0
  }}
  {...attributes}
>
  {@render artwork()}
  {@render source()}
</button>
