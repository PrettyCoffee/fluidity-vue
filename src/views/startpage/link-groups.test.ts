import { mount } from "@vue/test-utils"
import { createPinia, setActivePinia } from "pinia"
import { beforeEach, describe, expect, it } from "vitest"

import { useUserConfigStore } from "@/stores/user-config"
import { accessibleText } from "@/utils/accessible-text"

import LinkGroups from "./link-groups.vue"
import type { LinkGroup } from "@/data/links"

const groups: LinkGroup[] = [
  {
    id: "1",
    title: "Dev",
    links: [
      { label: "GitHub", value: "https://github.com/" },
      { label: "MDN", value: "https://developer.mozilla.org/" },
    ],
  },
  {
    id: "2",
    title: "News",
    links: [{ label: "Hacker News", value: "https://news.ycombinator.com/" }],
  },
]

describe("LinkGroups", () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
    useUserConfigStore().links = groups
  })

  it("renders a header for every group", () => {
    const wrapper = mount(LinkGroups)
    expect(
      wrapper.findAll("button").map(header => header.text()),
    ).toStrictEqual(["Dev", "News"])
  })

  it("renders the links of every group in its panel", () => {
    const wrapper = mount(LinkGroups)
    const panels = wrapper.findAll("[role=region]")
    const linksOf = (index: number) =>
      panels[index]
        ?.findAll("a")
        .map(link => [accessibleText(link.element), link.attributes("href")])

    expect(linksOf(0)).toStrictEqual([
      ["GitHub", "https://github.com/"],
      ["MDN", "https://developer.mozilla.org/"],
    ])
    expect(linksOf(1)).toStrictEqual([
      ["Hacker News", "https://news.ycombinator.com/"],
    ])
  })
})
