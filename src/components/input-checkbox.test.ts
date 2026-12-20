import { mount } from "@vue/test-utils"
import { describe, expect, it } from "vitest"

import InputCheckbox from "./input-checkbox.vue"

describe("InputCheckbox", () => {
  it("renders a labelled checkbox", () => {
    const wrapper = mount(InputCheckbox, { props: { label: "Themes" } })
    const input = wrapper.find("input")
    expect(input.attributes("type")).toBe("checkbox")
    expect(input.element.closest("label")?.textContent).toBe("Themes")
  })

  it("reflects and updates the model value", async () => {
    const wrapper = mount(InputCheckbox, {
      props: { label: "Themes", modelValue: true },
    })
    const input = wrapper.find("input")
    expect(input.element.checked).toBeTruthy()
    await input.setValue(false)
    expect(wrapper.emitted("update:modelValue")).toStrictEqual([[false]])
  })
})
