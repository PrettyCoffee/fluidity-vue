import { mount } from "@vue/test-utils"
import { describe, expect, it } from "vitest"

import InputText from "./input-text.vue"

const mountComponent = (
  props: { modelValue?: string } = {},
  attrs: Record<string, unknown> = {},
) =>
  mount(InputText, {
    props: { ...props },
    attrs,
  })

describe("InputText", () => {
  it("shows the value from v-model", () => {
    const wrapper = mountComponent({ modelValue: "hello" })
    expect(wrapper.find("input").element.value).toBe("hello")
  })

  it("emits update:modelValue when typing", async () => {
    const wrapper = mountComponent({ modelValue: "" })
    await wrapper.find("input").setValue("abc")
    expect(wrapper.emitted("update:modelValue")).toStrictEqual([["abc"]])
  })

  it("passes attributes to the input", () => {
    const wrapper = mountComponent({}, { type: "url", placeholder: "https://" })
    const input = wrapper.find("input")
    expect(input.attributes("type")).toBe("url")
    expect(input.attributes("placeholder")).toBe("https://")
  })
})
