import { mount } from "@vue/test-utils"
import { describe, expect, it } from "vitest"

import InputSwitch from "./input-switch.vue"

describe("InputSwitch", () => {
  it("renders a labelled switch", () => {
    const wrapper = mount(InputSwitch, { props: { label: "Grain" } })
    const input = wrapper.find("input")
    expect(input.attributes("role")).toBe("switch")
    expect(input.element.closest("label")?.textContent).toBe("Grain")
  })

  it("reflects and updates the model value", async () => {
    const wrapper = mount(InputSwitch, {
      props: { label: "Grain", modelValue: true },
    })
    const input = wrapper.find("input")
    expect(input.element.checked).toBeTruthy()
    await input.setValue(false)
    expect(wrapper.emitted("update:modelValue")).toStrictEqual([[false]])
  })
})
