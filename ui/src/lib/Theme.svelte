<!-- Switches the page theme and keeps the browser tint in sync. -->

<script lang="ts">
  import { onMount } from "svelte"
  import { themeColors } from "./theme.svelte.js"
  let { storageKey = "alef:theme" }: { storageKey?: string } = $props()
  let dark = $state(false)
  function tint() {
    const theme = document.documentElement.dataset.theme
    dark = theme === "dark" || (theme !== "light" && matchMedia("(prefers-color-scheme: dark)").matches)
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
    if (meta) meta.content = dark ? themeColors.dark : themeColors.light
  }
  onMount(() => {
    try {
      const saved = localStorage.getItem(storageKey)
      if (saved === "light" || saved === "dark") document.documentElement.dataset.theme = saved
    } catch {
      // The system preference works without storage.
    }
    const system = matchMedia("(prefers-color-scheme: dark)")
    const sync = (event: StorageEvent) => {
      if (event.key !== storageKey) return
      if (event.newValue === "light" || event.newValue === "dark")
        document.documentElement.dataset.theme = event.newValue
      else delete document.documentElement.dataset.theme
      tint()
    }
    tint()
    system.addEventListener("change", tint)
    window.addEventListener("storage", sync)
    return () => {
      system.removeEventListener("change", tint)
      window.removeEventListener("storage", sync)
    }
  })
  function toggle() {
    const next = dark ? "light" : "dark"
    document.documentElement.dataset.theme = next
    tint()
    try {
      localStorage.setItem(storageKey, next)
    } catch {
      /* Theme selection also works without storage. */
    }
  }
</script>

<button
  type="button"
  class="theme"
  aria-label="Dark theme"
  aria-pressed={dark}
  title="Toggle dark/light mode"
  onclick={toggle}
>
  <svg class="light-icon" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="6" fill="currentColor" />
    <path
      d="m5.6 5.6-2.1-2.1m15 2.1 2.1-2.1m-15 15-2.1 2.1m15-2.1 2.1 2.1M12 4V2.8m0 17.2v1.2M4 12H2.8m17.2 0h1.2"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
    />
  </svg>
  <svg
    class="dark-icon"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
  </svg>
</button>
