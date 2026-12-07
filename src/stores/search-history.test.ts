import { createPinia, setActivePinia } from "pinia"
import { beforeEach, describe, expect, it } from "vitest"

import { useSearchHistoryStore } from "./search-history"

describe("useSearchHistoryStore", () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
  })

  it("adds new entries to the front", () => {
    const history = useSearchHistoryStore()
    history.add("a")
    history.add("b")
    expect(history.entries).toStrictEqual(["b", "a"])
  })

  it("moves a repeated entry to the front instead of duplicating it", () => {
    const history = useSearchHistoryStore()
    history.add("a")
    history.add("b")
    history.add("a")
    expect(history.entries).toStrictEqual(["a", "b"])
  })

  it("ignores blank queries and trims whitespace", () => {
    const history = useSearchHistoryStore()
    history.add("   ")
    history.add(" vue ")
    expect(history.entries).toStrictEqual(["vue"])
  })

  it("keeps only the newest 50 entries", () => {
    const history = useSearchHistoryStore()
    for (let i = 0; i < 60; i++) history.add(`q${i}`)
    expect(history.entries).toHaveLength(50)
    expect(history.entries[0]).toBe("q59")
    expect(history.entries.at(-1)).toBe("q10")
  })

  it("persists entries to local storage", () => {
    useSearchHistoryStore().add("vue")
    expect(
      JSON.parse(localStorage.getItem("fluidity-vue/search-history") ?? ""),
    ).toStrictEqual(["vue"])
    setActivePinia(createPinia())
    expect(useSearchHistoryStore().entries).toStrictEqual(["vue"])
  })
})
