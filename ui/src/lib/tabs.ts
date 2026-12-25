export function moveTab(event: KeyboardEvent & { currentTarget: HTMLElement }): void {
  if (event.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
  const list = event.currentTarget.closest('[role="tablist"]') ?? event.currentTarget.parentElement
  if (!list) return
  const tabs = Array.from(list.querySelectorAll<HTMLElement>('[role="tab"]:not(:disabled):not([aria-disabled="true"])'))
  const index = tabs.indexOf(event.currentTarget)
  if (index === -1 || !tabs.length) return
  const targets: Record<string, number> = {
    ArrowRight: index + 1,
    ArrowDown: index + 1,
    ArrowLeft: index - 1,
    ArrowUp: index - 1,
    Home: 0,
    End: tabs.length - 1,
  }
  if (!Object.hasOwn(targets, event.key)) return
  event.preventDefault()
  const target = tabs[(targets[event.key]! + tabs.length) % tabs.length]!
  target.focus()
  target.click()
}
