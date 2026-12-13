import { describe, expect, it } from "vitest"

import { moveItem } from "./move-item"

describe("moveItem", () => {
  it("moves an item up", () => {
    expect(moveItem(["a", "b", "c"], 2, 0)).toStrictEqual(["c", "a", "b"])
  })

  it("moves an item down", () => {
    expect(moveItem(["a", "b", "c"], 0, 1)).toStrictEqual(["b", "a", "c"])
  })

  it("does not mutate the original list", () => {
    const list = ["a", "b"]
    moveItem(list, 0, 1)
    expect(list).toStrictEqual(["a", "b"])
  })

  it.each([
    [0, -1],
    [1, 2],
    [5, 0],
  ])(
    "returns the list unchanged for out of range moves (%i -> %i)",
    (from, to) => {
      const list = ["a", "b"]
      expect(moveItem(list, from, to)).toBe(list)
    },
  )
})
