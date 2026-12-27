<script module lang="ts">
  export interface SearchItem {
    name: string
    href: string
    kind?: string
  }
</script>

<script lang="ts">
  import type { HTMLFormAttributes } from "svelte/elements"

  let {
    items,
    label = "Search",
    placeholder = "Search…",
    empty = "No matching names.",
    limit = 8,
    shortcut = true,
    class: className,
    ...attributes
  }: Omit<HTMLFormAttributes, "onsubmit"> & {
    items: readonly SearchItem[]
    label?: string
    placeholder?: string
    empty?: string
    limit?: number
    shortcut?: boolean
  } = $props()

  let form = $state<HTMLFormElement>()
  let input = $state<HTMLInputElement>()
  let query = $state("")
  let active = $state(false)

  function normalize(value: string) {
    return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
  }

  const term = $derived(normalize(query.trim()))
  const results = $derived(items.filter((item) => normalize(item.name).includes(term)).slice(0, limit))

  function onShortcut(event: KeyboardEvent) {
    if (!shortcut || event.metaKey || event.ctrlKey || event.altKey || !(event.target instanceof HTMLElement)) return
    if (event.key === "Escape" && event.target === input) {
      active = false
      input.blur()
      return
    }
    if (event.key !== "/" || event.target.matches("input,textarea,select") || event.target.isContentEditable) return
    if (input?.offsetWidth) {
      event.preventDefault()
      input.focus()
    }
  }

  function navigate(event: KeyboardEvent & { currentTarget: HTMLElement }) {
    if (!form || !input) return
    if (event.key === "Escape") {
      active = false
      input.focus()
      return
    }
    if (!active || !term || !["ArrowDown", "ArrowUp"].includes(event.key)) return
    const controls: HTMLElement[] = [input, ...form.querySelectorAll<HTMLAnchorElement>("a")]
    const index = controls.indexOf(event.currentTarget)
    event.preventDefault()
    controls[(index + (event.key === "ArrowDown" ? 1 : -1) + controls.length) % controls.length]!.focus()
  }
</script>

<svelte:window onkeydown={onShortcut} />

<form
  bind:this={form}
  role="search"
  class={["alef-search", className]}
  onsubmit={(event) => {
    event.preventDefault()
    event.currentTarget.querySelector("a")?.click()
  }}
  onfocusin={() => (active = true)}
  onfocusout={(event) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) active = false
  }}
  {...attributes}
>
  <input
    bind:this={input}
    aria-label={label}
    type="search"
    {placeholder}
    bind:value={query}
    oninput={() => (active = true)}
    onkeydown={navigate}
  />
  {#if active && term}
    <div class="results">
      {#each results as item (item.href)}
        <a href={item.href} onkeydown={navigate} onclick={() => (active = false)}>
          {item.name}
          {#if item.kind}<small>{item.kind}</small>{/if}
        </a>
      {:else}
        <p role="status">{empty}</p>
      {/each}
    </div>
  {/if}
</form>
