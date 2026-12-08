import { mount } from "@vue/test-utils"
import { afterEach, describe, expect, it } from "vitest"
import { defineComponent, h } from "vue"

import { Tabs } from "."

const items = [
  { value: "a", label: "Alpha" },
  { value: "b", label: "Beta" },
  { value: "c", label: "Gamma" },
]

const TestTabs = defineComponent({
  setup() {
    return () =>
      h(Tabs.Group, { initialValue: "b" }, () => [
        h(Tabs.List, () =>
          items.map(item =>
            h(
              Tabs.Tab,
              { key: item.value, value: item.value },
              () => item.label,
            ),
          ),
        ),
        h("hr"),
        ...items.map(item =>
          h(Tabs.Panel, { key: item.value, value: item.value }, () =>
            h("p", `Content ${item.label}`),
          ),
        ),
      ])
  },
})

const mountComponent = () => mount(TestTabs, { attachTo: document.body })
type Wrapper = ReturnType<typeof mountComponent>

const tabs = (wrapper: Wrapper) => wrapper.findAll("[role=tab]")
const selectedTab = (wrapper: Wrapper) =>
  wrapper.find("[role=tab][aria-selected=true]")
const panels = (wrapper: Wrapper) => wrapper.findAll("[role=tabpanel]")

describe("Tabs", () => {
  afterEach(() => {
    document.body.innerHTML = ""
  })

  it("renders a tab for every item inside a tablist", () => {
    const wrapper = mountComponent()
    expect(wrapper.find("[role=tablist]").exists()).toBeTruthy()
    expect(tabs(wrapper).map(tab => tab.text())).toStrictEqual([
      "Alpha",
      "Beta",
      "Gamma",
    ])
  })

  it("selects the initial tab and only shows its panel", () => {
    const wrapper = mountComponent()
    expect(selectedTab(wrapper).text()).toBe("Beta")
    expect(panels(wrapper).map(panel => panel.text())).toStrictEqual([
      "Content Beta",
    ])
  })

  it("links the selected tab and its panel", () => {
    const wrapper = mountComponent()
    const tab = selectedTab(wrapper)
    const [panel] = panels(wrapper)
    expect(tab.attributes("aria-controls")).toBe(panel?.attributes("id"))
    expect(panel?.attributes("aria-labelledby")).toBe(tab.attributes("id"))
  })

  it("only makes the selected tab focusable via tab key", () => {
    const wrapper = mountComponent()
    expect(tabs(wrapper).map(tab => tab.attributes("tabindex"))).toStrictEqual([
      "-1",
      "0",
      "-1",
    ])
  })

  it("selects a tab on click", async () => {
    const wrapper = mountComponent()
    await tabs(wrapper)[2]?.trigger("click")
    expect(selectedTab(wrapper).text()).toBe("Gamma")
    expect(panels(wrapper).map(panel => panel.text())).toStrictEqual([
      "Content Gamma",
    ])
  })

  it.each([
    ["ArrowRight", "Gamma"],
    ["ArrowLeft", "Alpha"],
    ["Home", "Alpha"],
    ["End", "Gamma"],
  ])("moves focus and selection on %s", async (key, expected) => {
    const wrapper = mountComponent()
    const tab = selectedTab(wrapper)
    ;(tab.element as HTMLElement).focus()
    await tab.trigger("keydown", { key })
    expect(selectedTab(wrapper).text()).toBe(expected)
    expect(document.activeElement).toBe(selectedTab(wrapper).element)
  })

  it("stops at the ends of the list", async () => {
    const wrapper = mountComponent()
    await tabs(wrapper)[2]?.trigger("click")
    const tab = selectedTab(wrapper)
    ;(tab.element as HTMLElement).focus()
    await tab.trigger("keydown", { key: "ArrowRight" })
    expect(selectedTab(wrapper).text()).toBe("Gamma")
  })
})
