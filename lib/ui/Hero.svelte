<script lang="ts">
  import type { Snippet } from "svelte"
  import type { HTMLAttributes } from "svelte/elements"
  import Mark from "./Mark.svelte"

  let {
    product,
    headline,
    summary,
    actions,
    artwork,
    replay,
    children,
    class: className,
    ...attributes
  }: HTMLAttributes<HTMLElement> & {
    product: string
    headline: string | Snippet
    summary: string
    actions: Snippet
    artwork: Snippet
    replay?: number
  } = $props()
</script>

<section class={["hero", className]} {...attributes}>
  <div class="welcome">
    <p class="brand-title">{product}</p>
    <h1>
      {#if typeof headline === "string"}{headline}{:else}{@render headline()}{/if}
    </h1>
    <p>{summary}</p>
    <div class="buttons">{@render actions()}</div>
  </div>
  <Mark {replay}>{@render artwork()}</Mark>
  {@render children?.()}
</section>
