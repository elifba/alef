<script lang="ts">
  import type { Snippet } from "svelte"

  let { children, replay = 0, class: className }: { children: Snippet; replay?: number; class?: string } = $props()

  function parallax(element: HTMLDivElement) {
    const zone = element.parentElement
    if (!zone) return
    const events = new AbortController()
    const { signal } = events
    const motion = matchMedia("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)")
    let entered = false
    const reset = () => {
      element.style.removeProperty("--logo-x")
      element.style.removeProperty("--logo-y")
    }
    element.addEventListener(
      "animationstart",
      () => {
        entered = false
        reset()
      },
      { signal },
    )
    element.addEventListener(
      "animationend",
      () => {
        entered = true
      },
      { signal },
    )
    zone.addEventListener(
      "pointermove",
      (event) => {
        if (!entered || !motion.matches || event.pointerType !== "mouse") return
        const bounds = zone.getBoundingClientRect()
        const x = Math.max(-1, Math.min(1, (2 * (event.clientX - bounds.left)) / bounds.width - 1))
        const y = Math.max(-1, Math.min(1, (2 * (event.clientY - bounds.top)) / bounds.height - 1))
        element.style.setProperty("--logo-x", `${x}`)
        element.style.setProperty("--logo-y", `${y}`)
      },
      { signal, passive: true },
    )
    zone.addEventListener("pointerleave", reset, { signal })
    motion.addEventListener("change", reset, { signal })
    return () => events.abort()
  }
</script>

{#key replay}
  <div class={["hero-mark", className]} {@attach parallax}>{@render children()}</div>
{/key}
