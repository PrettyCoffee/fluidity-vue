import { mount, type VueWrapper } from "@vue/test-utils"
import { describe, expect, it } from "vitest"
import { defineComponent, h, nextTick, type PropType } from "vue"

import { Accordion } from "."

const defaultItems = [
  { value: "a", label: "Alpha" },
  { value: "b", label: "Beta" },
  { value: "c", label: "Gamma" },
]

const TestAccordion = defineComponent({
  props: {
    items: {
      type: Array as PropType<typeof defaultItems>,
      default: () => defaultItems,
    },
    headerSlot: { type: Boolean, default: false },
  },
  setup(props) {
    return () =>
      h(Accordion.Group, () =>
        props.items.map(item =>
          h(Accordion.Item, { key: item.value, value: item.value }, () => [
            h(Accordion.Header, null, {
              default: ({ open }: { open: boolean }) =>
                props.headerSlot ? `${item.value}:${open}` : item.label,
            }),
            h(Accordion.Panel, null, () => h("p", `Content ${item.label}`)),
          ]),
        ),
      )
  },
})

const mountComponent = async (props: Record<string, unknown> = {}) => {
  const wrapper = mount(TestAccordion, { props, attachTo: document.body })
  await nextTick()
  return wrapper
}

type Wrapper = VueWrapper

const openPanels = (wrapper: Wrapper) =>
  wrapper
    .findAll("[role=region]")
    .filter(panel => panel.attributes("inert") === undefined)

const headers = (wrapper: Wrapper) => wrapper.findAll("button")

describe("Accordion", () => {
  it("renders a header with the label for every item", async () => {
    const wrapper = await mountComponent()
    expect(headers(wrapper).map(header => header.text())).toStrictEqual([
      "Alpha",
      "Beta",
      "Gamma",
    ])
  })

  it("opens the first item by default", async () => {
    const wrapper = await mountComponent()
    const panels = openPanels(wrapper)
    expect(panels).toHaveLength(1)
    expect(panels[0]?.text()).toBe("Content Alpha")
  })

  it("keeps the open item open when its header is clicked", async () => {
    const wrapper = await mountComponent()
    await headers(wrapper)[0]?.trigger("click")
    expect(openPanels(wrapper)[0]?.text()).toBe("Content Alpha")
  })

  it("keeps exactly one item open when switching", async () => {
    const wrapper = await mountComponent()
    await headers(wrapper)[1]?.trigger("click")
    const panels = openPanels(wrapper)
    expect(panels).toHaveLength(1)
    expect(panels[0]?.text()).toBe("Content Beta")
  })

  it("falls back to the new first item when an item is inserted before it", async () => {
    const wrapper = await mountComponent()
    await wrapper.setProps({
      items: [{ value: "z", label: "Zeta" }, ...defaultItems],
    })
    expect(openPanels(wrapper)[0]?.text()).toBe("Content Zeta")
  })

  it("links headers and panels via aria attributes", async () => {
    const wrapper = await mountComponent()
    await headers(wrapper)[1]?.trigger("click")
    const [first, second] = headers(wrapper)
    expect(first?.attributes("aria-expanded")).toBe("false")
    expect(second?.attributes("aria-expanded")).toBe("true")

    const panel = wrapper.find(`#${second?.attributes("aria-controls")}`)
    expect(panel.attributes("aria-labelledby")).toBe(second?.attributes("id"))
    expect(panel.text()).toBe("Content Beta")
  })

  it("renders a custom header slot with the open state", async () => {
    const wrapper = await mountComponent({ headerSlot: true })
    await headers(wrapper)[1]?.trigger("click")
    expect(headers(wrapper).map(header => header.text())).toStrictEqual([
      "a:false",
      "b:true",
      "c:false",
    ])
  })

  it("throws when an item is used outside a group", () => {
    expect(() => mount(Accordion.Item, { props: { value: "a" } })).toThrow(
      "Accordion.Item must be used inside an Accordion.Group",
    )
  })

  it.each([
    ["Accordion.Header", Accordion.Header],
    ["Accordion.Panel", Accordion.Panel],
  ])("throws when %s is used outside an item", (name, component) => {
    expect(() =>
      mount(Accordion.Group, { slots: { default: () => h(component) } }),
    ).toThrow(`${name} must be used inside an Accordion.Item`)
  })

  it.each([
    ["ArrowRight", 0, 1],
    ["ArrowRight", 2, 2],
    ["ArrowLeft", 2, 1],
    ["ArrowLeft", 0, 0],
    ["Home", 2, 0],
    ["End", 0, 2],
  ])("moves focus with %s from header %i to %i", async (key, from, to) => {
    const wrapper = await mountComponent()
    const header = headers(wrapper)[from]
    ;(header?.element as HTMLElement | undefined)?.focus()
    await header?.trigger("keydown", { key })
    expect(document.activeElement).toBe(headers(wrapper)[to]?.element)
    wrapper.unmount()
  })
})
