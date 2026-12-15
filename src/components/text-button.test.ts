import { mount } from "@vue/test-utils"
import { describe, expect, it } from "vitest"

import { accessibleText } from "@/utils/accessible-text"

import TextButton from "./text-button.vue"

describe("TextButton", () => {
  it("renders the slot content", () => {
    const wrapper = mount(TextButton, { slots: { default: "Add group" } })
    expect(accessibleText(wrapper.element)).toBe("Add group")
  })

  it.each(["button", "reset", "submit"] as const)("applies type %s", type => {
    const wrapper = mount(TextButton, { props: { type } })
    expect(wrapper.find("button").attributes("type")).toBe(type)
  })

  it("renders the slot content once with noGlitch", () => {
    const wrapper = mount(TextButton, {
      props: { noGlitch: true },
      slots: { default: "Add group" },
    })
    expect(wrapper.text()).toBe("Add group")
  })

  it("emits click events", async () => {
    const wrapper = mount(TextButton)
    await wrapper.find("button").trigger("click")
    expect(wrapper.emitted("click")).toHaveLength(1)
  })

  it("can be disabled", () => {
    const wrapper = mount(TextButton, { attrs: { disabled: true } })
    expect(wrapper.find("button").element.disabled).toBeTruthy()
  })
})
