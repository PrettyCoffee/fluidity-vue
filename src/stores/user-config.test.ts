import { createPinia, setActivePinia } from "pinia"
import { vi, afterEach, beforeEach, describe, expect, it } from "vitest"

import { defaultSearch } from "@/data/search"
import {
  defaultTheme,
  defaultThemeConfig,
  themes,
  type Theme,
} from "@/data/themes"

import { useUserConfigStore } from "./user-config"

const custom: Theme = {
  name: "Custom",
  image: "custom.png",
  colors: {
    bg: "#000000",
    fg: "#ffffff",
    accent1: "#ff0000",
    accent2: "#00ff00",
  },
}

const storeValue = (key: string, value: unknown) =>
  localStorage.setItem(`fluidity-vue/${key}`, JSON.stringify(value))

const readValue = (key: string) =>
  JSON.parse(localStorage.getItem(`fluidity-vue/${key}`) ?? "null")

describe("useUserConfigStore", () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it("uses the default themes without stored data", () => {
    const store = useUserConfigStore()
    expect(store.themeConfig).toStrictEqual(defaultThemeConfig)
    expect(store.themes).toStrictEqual(themes)
  })

  it("loads the stored themes", () => {
    storeValue("theme-config", { ...defaultThemeConfig, current: custom.name })
    storeValue("themes", [custom])
    const store = useUserConfigStore()
    expect(store.themeConfig).toStrictEqual({
      ...defaultThemeConfig,
      current: custom.name,
    })
    expect(store.themes).toStrictEqual([custom])
    expect(store.currentTheme).toStrictEqual(custom)
  })

  it("picks a random theme on load if enabled", () => {
    storeValue("theme-config", { ...defaultThemeConfig, random: true })
    storeValue("themes", [defaultTheme, custom])
    vi.spyOn(Math, "random").mockReturnValue(0.9)
    const store = useUserConfigStore()
    expect(store.currentTheme).toStrictEqual(custom)
  })

  it("persists theme changes", () => {
    const store = useUserConfigStore()
    store.setThemeConfig({ current: custom.name })
    store.setThemes([custom])
    expect(readValue("theme-config")).toStrictEqual({
      ...defaultThemeConfig,
      current: custom.name,
    })
    expect(readValue("themes")).toStrictEqual([custom])
  })

  it("falls back to the first theme if the current one does not exist", () => {
    storeValue("theme-config", { current: "Deleted" })
    storeValue("themes", [custom])
    const store = useUserConfigStore()
    expect(store.currentTheme).toStrictEqual(custom)
  })

  it("falls back to the default theme if no themes exist", () => {
    storeValue("themes", [])
    const store = useUserConfigStore()
    expect(store.currentTheme).toStrictEqual(defaultTheme)
  })

  it("merges existing search settings with new ones", () => {
    const store = useUserConfigStore()
    store.setSearch({ engine: "Google" })
    const expected = { ...defaultSearch, engine: "Google" }
    expect(store.search).toStrictEqual(expected)
    expect(readValue("search")).toStrictEqual(expected)
  })
})
