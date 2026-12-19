import { mount } from "@vue/test-utils"
import { createPinia, setActivePinia } from "pinia"
import { beforeEach, describe, expect, it } from "vitest"

import { useUserConfigStore } from "@/stores/user-config"
import { accessibleText } from "@/utils/accessible-text"

import BookmarkGroups from "./bookmark-accordion.vue"
import type { BookmarkGroup } from "@/data/bookmarks"

const groups: BookmarkGroup[] = [
  {
    id: "1",
    title: "Dev",
    items: [
      { label: "GitHub", value: "https://github.com/" },
      { label: "MDN", value: "https://developer.mozilla.org/" },
    ],
  },
  {
    id: "2",
    title: "News",
    items: [{ label: "Hacker News", value: "https://news.ycombinator.com/" }],
  },
]

describe("BookmarkGroups", () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
    useUserConfigStore().bookmarks = groups
  })

  it("renders a header for every group", () => {
    const wrapper = mount(BookmarkGroups)
    expect(
      wrapper.findAll("button").map(header => header.text()),
    ).toStrictEqual(["Dev", "News"])
  })

  it("renders the bookmarks of every group in its panel", () => {
    const wrapper = mount(BookmarkGroups)
    const panels = wrapper.findAll("[role=region]")
    const bookmarksOf = (index: number) =>
      panels[index]
        ?.findAll("a")
        .map(bookmark => [
          accessibleText(bookmark.element),
          bookmark.attributes("href"),
        ])

    expect(bookmarksOf(0)).toStrictEqual([
      ["GitHub", "https://github.com/"],
      ["MDN", "https://developer.mozilla.org/"],
    ])
    expect(bookmarksOf(1)).toStrictEqual([
      ["Hacker News", "https://news.ycombinator.com/"],
    ])
  })
})
