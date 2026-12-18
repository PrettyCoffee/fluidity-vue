import { mount } from "@vue/test-utils"
import { describe, expect, it } from "vitest"

import InputRange from "./input-range.vue"

const props = { min: -1, max: 1, step: 0.01 }

describe("InputRange", () => {
  it("applies min, max and step", () => {
    const input = mount(InputRange, { props }).find("input")
    expect(input.attributes("type")).toBe("range")
    expect(input.attributes("min")).toBe("-1")
    expect(input.attributes("max")).toBe("1")
    expect(input.attributes("step")).toBe("0.01")
  })

  it("emits the value as a number", async () => {
    const wrapper = mount(InputRange, { props: { ...props, modelValue: 0 } })
    await wrapper.find("input").setValue("0.5")
    expect(wrapper.emitted("update:modelValue")).toStrictEqual([[0.5]])
  })
})
