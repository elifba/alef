import { createSubscriber } from "svelte/reactivity"

export type Scheme = "light" | "dark"

export const themeColors = {
  light: "#800080",
  dark: "#e5c39c",
} as const

export function resolveTheme(): Scheme | undefined {
  if (typeof document === "undefined") return undefined
  const value = document.documentElement.dataset.theme
  if (value === "light" || value === "dark") return value
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

const subscribe = createSubscriber((update) => {
  if (typeof document === "undefined") return
  const root = document.documentElement
  const system = matchMedia("(prefers-color-scheme: dark)")
  const observer = new MutationObserver(update)
  observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] })
  system.addEventListener("change", update)
  return () => {
    observer.disconnect()
    system.removeEventListener("change", update)
  }
})

export const theme = {
  get current(): Scheme | undefined {
    subscribe()
    return resolveTheme()
  },
}
