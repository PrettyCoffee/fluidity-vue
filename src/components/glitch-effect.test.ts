import { mount } from "@vue/test-utils"
import { describe, expect, it } from "vitest"

import GlitchEffect from "./glitch-effect.vue"

describe("GlitchEffect", () => {
  it("renders the slot content once for assistive technology", () => {
    const wrapper = mount(GlitchEffect, { slots: { default: "Add group" } })
    const visible = wrapper.findAll(".glitch-effect > :not([aria-hidden])")
    expect(visible).toHaveLength(1)
    expect(visible[0]?.text()).toBe("Add group")
  })

  it("renders the glitch copies hidden from assistive technology", () => {
    const wrapper = mount(GlitchEffect, { slots: { default: "Add group" } })
    const copies = wrapper.findAll('[aria-hidden="true"]')
    expect(copies).toHaveLength(2)
    for (const copy of copies) expect(copy.text()).toBe("Add group")
  })

  it("renders only the slot content when disabled", () => {
    const wrapper = mount(GlitchEffect, {
      props: { disabled: true },
      slots: { default: "<span>Add group</span>" },
    })
    expect(wrapper.html()).toBe("<span>Add group</span>")
  })
})
