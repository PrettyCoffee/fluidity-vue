import { describe, expect, it } from "vitest"
import { nextTick, ref } from "vue"

import { useSuggestionNavigation } from "./use-suggestion-navigation"

const columnsOf = (...lengths: number[]) =>
  lengths.map((length, column) => ({
    items: Array.from({ length }, (_, row) => `${column}-${row}`),
  }))

const setup = (config: { query?: string; columns?: number[] }) => {
  const query = ref(config.query ?? "")
  const columns = ref(columnsOf(...(config.columns ?? [])))
  return { columns, ...useSuggestionNavigation("list", query, columns) }
}

const arrow = () => new KeyboardEvent("keydown", { cancelable: true })

describe("useSuggestionNavigation", () => {
  it("enters the first column at the top when moving down", () => {
    const { moveVertical, activeItem } = setup({
      query: "query",
      columns: [3, 1],
    })
    moveVertical(1)
    expect(activeItem.value).toBe("0-0")
  })

  it("enters the first column at the bottom when moving up", () => {
    const { moveVertical, activeItem } = setup({
      query: "query",
      columns: [3, 1],
    })
    moveVertical(-1)
    expect(activeItem.value).toBe("0-2")
  })

  it("leaves the column at either end", () => {
    const { moveVertical, activeItem } = setup({ query: "query", columns: [2] })
    moveVertical(1)
    moveVertical(1)
    expect(activeItem.value).toBe("0-1")
    moveVertical(1)
    expect(activeItem.value).toBeUndefined()

    moveVertical(1)
    moveVertical(-1)
    expect(activeItem.value).toBeUndefined()
  })

  it("enters the first non-empty column", () => {
    const { moveVertical, activeItem } = setup({
      query: "query",
      columns: [0, 2],
    })
    moveVertical(-1)
    expect(activeItem.value).toBe("1-1")
  })

  it("does nothing without items", () => {
    const { moveVertical, active } = setup({ query: "query", columns: [0, 0] })
    moveVertical(1)
    expect(active.value).toBeUndefined()
  })

  it("does nothing without columns", () => {
    const { moveVertical, active } = setup({ query: "query" })
    moveVertical(1)
    expect(active.value).toBeUndefined()
  })

  it("moves between columns, keeping the row where possible", () => {
    const { moveVertical, moveHorizontal, activeItem } = setup({
      query: "query",
      columns: [3, 1, 2],
    })
    moveVertical(-1)
    moveHorizontal(arrow(), 1)
    expect(activeItem.value).toBe("1-0")
    moveHorizontal(arrow(), 1)
    expect(activeItem.value).toBe("2-0")
    moveHorizontal(arrow(), 1)
    expect(activeItem.value).toBe("2-0")
    moveHorizontal(arrow(), -1)
    moveHorizontal(arrow(), -1)
    expect(activeItem.value).toBe("0-0")
  })

  it("skips empty columns when moving between columns", () => {
    const { moveVertical, moveHorizontal, activeItem } = setup({
      query: "query",
      columns: [1, 0, 1, 0],
    })
    moveVertical(1)
    moveHorizontal(arrow(), 1)
    expect(activeItem.value).toBe("2-0")
    moveHorizontal(arrow(), 1)
    expect(activeItem.value).toBe("2-0")
    moveHorizontal(arrow(), -1)
    expect(activeItem.value).toBe("0-0")
  })

  it("only prevents horizontal key defaults while an item is active", () => {
    const { moveVertical, moveHorizontal } = setup({
      query: "query",
      columns: [1, 1],
    })
    const idle = arrow()
    moveHorizontal(idle, 1)
    expect(idle.defaultPrevented).toBeFalsy()

    moveVertical(1)
    const navigating = arrow()
    moveHorizontal(navigating, 1)
    expect(navigating.defaultPrevented).toBeTruthy()
  })

  it("resets the active item when the columns change", async () => {
    const { columns, moveVertical, active } = setup({
      query: "query",
      columns: [2],
    })
    moveVertical(1)
    columns.value = columnsOf(2)
    await nextTick()
    expect(active.value).toBeUndefined()
  })

  it("provides combobox attributes for the input", () => {
    const { moveVertical, comboboxAttrs } = setup({
      query: "query",
      columns: [2],
    })
    expect(comboboxAttrs.value).toMatchObject({
      role: "combobox",
      "aria-expanded": true,
      "aria-controls": "list",
      "aria-activedescendant": undefined,
    })
    moveVertical(1)
    expect(comboboxAttrs.value["aria-activedescendant"]).toBe("list-option-0-0")
  })

  it("marks the combobox as collapsed without columns", () => {
    const { comboboxAttrs } = setup({ query: "query" })
    expect(comboboxAttrs.value).toMatchObject({
      "aria-expanded": false,
      "aria-controls": undefined,
    })
  })
})
