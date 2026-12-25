import assert from "node:assert/strict"
import { test } from "node:test"
import { moveTab } from "../src/lib/tabs.ts"
import { trackInputModality } from "../src/lib/focus.ts"

interface FakeTab {
  focused: number
  clicked: number
  disabled: boolean
  ariaDisabled: string | null
  focus: () => void
  click: () => void
}

function makeTab(disabled = false, ariaDisabled: string | null = null): FakeTab {
  const tab: FakeTab = {
    focused: 0,
    clicked: 0,
    disabled,
    ariaDisabled,
    focus() {
      tab.focused++
    },
    click() {
      tab.clicked++
    },
  }
  return tab
}

function makeTabEvent(
  key: string,
  tabs: FakeTab[],
  currentIndex: number,
  options: { isComposing?: boolean; altKey?: boolean; ctrlKey?: boolean; metaKey?: boolean; shiftKey?: boolean } = {},
) {
  const enabled = tabs.filter((tab) => !tab.disabled && tab.ariaDisabled !== "true")
  const list = {
    querySelectorAll(selector: string) {
      assert.equal(selector, '[role="tab"]:not(:disabled):not([aria-disabled="true"])')
      return enabled
    },
  }
  const currentTarget = {
    ...tabs[currentIndex]!,
    closest(selector: string) {
      assert.equal(selector, '[role="tablist"]')
      return list
    },
    parentElement: null,
  }
  let prevented = false
  const target = Object.assign(tabs[currentIndex]!, {
    closest: currentTarget.closest,
    parentElement: null,
  })
  const event = {
    key,
    isComposing: false,
    altKey: false,
    ctrlKey: false,
    metaKey: false,
    shiftKey: false,
    ...options,
    currentTarget: target,
    preventDefault() {
      prevented = true
    },
  } as unknown as KeyboardEvent & { currentTarget: HTMLElement }
  return { event, wasPrevented: () => prevented }
}

test("moveTab wraps across enabled tabs and skips disabled ones", () => {
  const a = makeTab()
  const b = makeTab(true)
  const c = makeTab(false, "true")
  const d = makeTab()
  const tabs = [a, b, c, d]

  const right = makeTabEvent("ArrowRight", tabs, 0)
  moveTab(right.event)
  assert.equal(right.wasPrevented(), true)
  assert.equal(d.focused, 1)
  assert.equal(d.clicked, 1)

  const wrapRight = makeTabEvent("ArrowRight", tabs, 3)
  moveTab(wrapRight.event)
  assert.equal(a.focused, 1)
  assert.equal(a.clicked, 1)

  const wrapLeft = makeTabEvent("ArrowLeft", tabs, 0)
  moveTab(wrapLeft.event)
  assert.equal(d.focused, 2)
  assert.equal(d.clicked, 2)

  const end = makeTabEvent("End", tabs, 0)
  moveTab(end.event)
  assert.equal(d.focused, 3)

  const home = makeTabEvent("Home", tabs, 3)
  moveTab(home.event)
  assert.equal(a.focused, 2)

  assert.equal(b.focused + b.clicked + c.focused + c.clicked, 0)
})

test("moveTab ignores modified keys and IME composition", () => {
  const a = makeTab()
  const b = makeTab()
  for (const options of [
    { isComposing: true },
    { altKey: true },
    { ctrlKey: true },
    { metaKey: true },
    { shiftKey: true },
  ]) {
    const { event, wasPrevented } = makeTabEvent("ArrowRight", [a, b], 0, options)
    moveTab(event)
    assert.equal(wasPrevented(), false)
  }
  assert.equal(a.focused + b.focused + a.clicked + b.clicked, 0)
})

test("trackInputModality tracks pointer and keyboard events and cleans up on teardown", () => {
  const listeners = new Map<string, Set<(event: unknown) => void>>()
  const previousDocument = globalThis.document
  globalThis.document = {
    addEventListener(type: string, handler: (event: unknown) => void, options?: AddEventListenerOptions) {
      let set = listeners.get(type)
      if (!set) listeners.set(type, (set = new Set()))
      set.add(handler)
      options?.signal?.addEventListener("abort", () => set!.delete(handler))
    },
  } as unknown as Document

  try {
    const root = { dataset: {} as Record<string, string> } as unknown as HTMLElement
    const stop = trackInputModality(root)

    for (const handler of listeners.get("pointerdown") ?? []) handler({ pointerType: "mouse" })
    assert.equal(root.dataset.keyboard, "false")
    assert.equal(root.dataset.pointer, "mouse")

    for (const key of ["Shift", "Meta", "Alt", "Control"]) {
      for (const handler of listeners.get("keydown") ?? []) handler({ key })
    }
    assert.equal(root.dataset.keyboard, "false")

    for (const handler of listeners.get("keydown") ?? []) handler({ key: "Tab" })
    assert.equal(root.dataset.keyboard, "true")

    stop()
    assert.equal(listeners.get("pointerdown")?.size ?? 0, 0)
    assert.equal(listeners.get("keydown")?.size ?? 0, 0)
  } finally {
    globalThis.document = previousDocument
  }
})
