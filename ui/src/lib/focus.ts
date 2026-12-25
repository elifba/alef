const modifiers = new Set(["Alt", "Control", "Meta", "Shift"])

export function trackInputModality(root: HTMLElement = document.documentElement): () => void {
  const events = new AbortController()
  const { signal } = events
  document.addEventListener(
    "pointerdown",
    (event) => {
      root.dataset.keyboard = "false"
      root.dataset.pointer = event.pointerType
    },
    { capture: true, passive: true, signal },
  )
  document.addEventListener(
    "keydown",
    (event) => {
      if (modifiers.has(event.key)) return
      root.dataset.keyboard = "true"
    },
    { capture: true, signal },
  )
  return () => events.abort()
}
