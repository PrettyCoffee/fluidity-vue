import { nextTick } from "vue"

export const selectGroup = (scope: HTMLElement | null, groupIndex: number) =>
  [...(scope?.querySelectorAll("section") ?? [])][groupIndex] ?? null

export const selectItem = (scope: HTMLElement | null, itemIndex: number) =>
  [...(scope?.querySelectorAll("li") ?? [])][itemIndex] ?? null

export const selectMoveButton = (
  scope: HTMLElement | null,
  prefer: "up" | "down",
) => {
  const moveButton = scope?.querySelector(".move-button")
  const up =
    moveButton?.querySelector("button:first-child:not([disabled])") ?? null
  const down =
    moveButton?.querySelector("button:last-child:not([disabled])") ?? null
  return prefer === "up" ? (up ?? down) : (down ?? up)
}

export const focus = async (element: Element | null) => {
  if (!element || !(element instanceof HTMLElement)) return
  await nextTick()
  element?.focus()
}
