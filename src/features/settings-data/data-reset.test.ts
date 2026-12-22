import { mount, type VueWrapper } from "@vue/test-utils"
import { afterEach, describe, expect, it, vi } from "vitest"

import { type BookmarkGroup } from "@/data/bookmarks"
import { defaultSearch, type Search } from "@/data/search"
import { defaultThemeConfig, themes } from "@/data/themes"
import { useUserConfigStore } from "@/stores/user-config"
import { createTheme, findByText } from "@/testing"

import DataReset from "./data-reset.vue"

const bookmarks: BookmarkGroup[] = [{ id: "1", title: "Group", items: [] }]

const search: Search = {
  engine: "Custom",
  engines: { Custom: "https://example.com/?q={{query}}" },
  placeholder: "Search",
  forwards: {},
}

let wrapper: VueWrapper<InstanceType<typeof DataReset>>

const store = () => useUserConfigStore()

const button = () => findByText(wrapper, "button", "Hold to reset")

const select = async (...labels: string[]) => {
  for (const label of labels)
    await findByText(wrapper, "label", label).find("input").setValue(true)
}

describe("DataReset", () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it("resets the selected categories to their defaults", async () => {
    vi.useFakeTimers()
    store().setThemeConfig({ grain: false })
    store().setThemes([createTheme("Custom")])
    store().setBookmarks(bookmarks)
    store().setSearch(search)
    wrapper = mount(DataReset)
    await select("Appearance", "Themes", "Searchbar")

    await button().trigger("pointerdown")
    vi.advanceTimersByTime(1500)
    await wrapper.vm.$nextTick()

    expect(store().themeConfig).toStrictEqual(defaultThemeConfig)
    expect(store().themes).toStrictEqual(themes)
    expect(store().bookmarks).toStrictEqual(bookmarks)
    expect(store().search).toStrictEqual(defaultSearch)
    expect(wrapper.find("[role=status]").text()).toBe(
      "Reset Appearance, Themes, and Searchbar to defaults.",
    )
  })

  it("disables the reset without a selected category", async () => {
    wrapper = mount(DataReset)
    expect(button().attributes("disabled")).toBeDefined()
    await select("Themes")
    expect(button().attributes("disabled")).toBeUndefined()
  })
})
