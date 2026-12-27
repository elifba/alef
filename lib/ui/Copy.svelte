<script lang="ts">
  import { onDestroy } from "svelte"
  import type { HTMLButtonAttributes } from "svelte/elements"
  import Icon from "./Icon.svelte"

  let {
    value,
    label = "Copy code",
    copiedLabel = "Copied",
    failedLabel = "Select the code to copy it",
    resetAfter = 2000,
    class: className,
    ...attributes
  }: Omit<HTMLButtonAttributes, "type" | "onclick"> & {
    value: string
    label?: string
    copiedLabel?: string
    failedLabel?: string
    resetAfter?: number
  } = $props()

  let status = $state<"idle" | "copied" | "failed">("idle")
  let timer: ReturnType<typeof setTimeout> | undefined

  const currentLabel = $derived(status === "copied" ? copiedLabel : status === "failed" ? failedLabel : label)

  function clear() {
    clearTimeout(timer)
    timer = undefined
    status = "idle"
  }

  function legacyCopy(text: string) {
    const previous = document.activeElement
    const field = document.createElement("textarea")
    field.value = text
    field.setAttribute("readonly", "")
    field.style.cssText = "position:fixed;inset-block-start:0;opacity:0"
    document.body.append(field)
    field.select()
    try {
      return document.execCommand("copy")
    } finally {
      field.remove()
      if (previous instanceof HTMLElement) previous.focus({ preventScroll: true })
    }
  }

  async function copy() {
    clearTimeout(timer)
    try {
      await navigator.clipboard.writeText(value)
      status = "copied"
    } catch {
      status = legacyCopy(value) ? "copied" : "failed"
    }
    if (resetAfter > 0) timer = setTimeout(clear, resetAfter)
  }

  onDestroy(() => clearTimeout(timer))
</script>

<button
  type="button"
  class={["icon", "alef-copy", className]}
  data-copied={status === "copied" || undefined}
  data-failed={status === "failed" || undefined}
  aria-live="polite"
  title={currentLabel}
  aria-label={currentLabel}
  onclick={copy}
  onblur={clear}
  {...attributes}
>
  <Icon name={status === "copied" ? "check" : "copy"} />
</button>
