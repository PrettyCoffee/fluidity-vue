import { mount, type VueWrapper } from "@vue/test-utils"
import { afterEach, describe, expect, it, vi } from "vitest"

import { defaultBookmarks, type BookmarkGroup } from "@/data/bookmarks"
import { defaultSearch, type Search } from "@/data/search"
import { defaultThemeConfig, themes } from "@/data/themes"
import { useUserConfigStore } from "@/stores/user-config"
import { createTheme, findByText, uploadFile } from "@/testing"

import DataBackup from "./data-backup.vue"

const bookmarks: BookmarkGroup[] = [
  {
    id: "1",
    title: "Group",
    items: [{ label: "Example", value: "https://example.com" }],
  },
]

const search: Search = {
  engine: "Custom",
  engines: { Custom: "https://example.com/?q={{query}}" },
  placeholder: "Search",
  forwards: {},
}

const backup = {
  themeConfig: { ...defaultThemeConfig, current: "Custom", grain: false },
  themes: [createTheme("Custom")],
  bookmarks,
  search,
}

let wrapper: VueWrapper<InstanceType<typeof DataBackup>>

const store = () => useUserConfigStore()

const button = (label: string) => findByText(wrapper, "button", label)

const deselect = async (...labels: string[]) => {
  for (const label of labels)
    await findByText(wrapper, "label", label).find("input").setValue(false)
}

const importFile = (content: string) =>
  uploadFile(wrapper.find("input[type=file]"), content)

const status = () => wrapper.find("[role=status]").text()

describe("DataBackup", () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it("renders a checkbox per category", () => {
    wrapper = mount(DataBackup)
    expect(
      wrapper.findAll("input[type=checkbox]").map(input => ({
        label: input.element.closest("label")?.textContent,
        checked: (input.element as HTMLInputElement).checked,
      })),
    ).toStrictEqual([
      { label: "Appearance", checked: true },
      { label: "Themes", checked: true },
      { label: "Bookmarks", checked: true },
      { label: "Searchbar", checked: true },
    ])
  })

  it("exports the selected categories to a file", async () => {
    const createUrl = vi
      .spyOn(URL, "createObjectURL")
      .mockReturnValue("blob:backup")
    vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {})
    const click = vi
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(() => {})
    wrapper = mount(DataBackup)
    await deselect("Bookmarks", "Searchbar")

    await button("Create backup").trigger("click")

    const link = click.mock.contexts[0] as HTMLAnchorElement
    expect(link.href).toBe("blob:backup")
    expect(link.download).toMatch(/^fluidity-\d{4}-\d{2}-\d{2}\.json$/)
    const blob = createUrl.mock.calls[0]?.[0] as Blob
    expect(JSON.parse(await blob.text())).toStrictEqual({
      themeConfig: defaultThemeConfig,
      themes,
    })
  })

  it("imports the selected categories from a file", async () => {
    wrapper = mount(DataBackup)
    await deselect("Appearance")

    await importFile(JSON.stringify(backup))

    expect(store().themeConfig).toStrictEqual(defaultThemeConfig)
    expect(store().themes).toStrictEqual(backup.themes)
    expect(store().bookmarks).toStrictEqual(bookmarks)
    expect(store().search).toStrictEqual(search)
    expect(status()).toBe("Imported Themes, Bookmarks, and Searchbar.")
  })

  it.each([
    ["invalid JSON", "{"],
    ["an invalid category", JSON.stringify({ ...backup, themes: {} })],
  ])("rejects a backup with %s", async (_, content) => {
    wrapper = mount(DataBackup)
    await importFile(content)
    expect(store().themes).toStrictEqual(themes)
    expect(store().bookmarks).toStrictEqual(defaultBookmarks)
    expect(store().search).toStrictEqual(defaultSearch)
    expect(status()).toBe("This is not a valid backup.")
  })

  it("reports a backup without any selected category", async () => {
    wrapper = mount(DataBackup)
    await deselect("Bookmarks")
    await importFile(JSON.stringify({ bookmarks }))
    expect(store().bookmarks).toStrictEqual(defaultBookmarks)
    expect(status()).toBe("The backup contains none of the selected settings.")
  })

  it("disables export and import without a selected category", async () => {
    wrapper = mount(DataBackup)
    await deselect("Appearance", "Themes", "Bookmarks", "Searchbar")
    expect(button("Create backup").attributes("disabled")).toBeDefined()
    expect(
      wrapper.find("input[type=file]").attributes("disabled"),
    ).toBeDefined()
  })
})
