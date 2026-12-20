import { mount } from "@vue/test-utils"
import { afterEach, describe, expect, it, vi } from "vitest"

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

  it("glitches permanently with the infinite type", () => {
    const wrapper = mount(GlitchEffect, {
      props: { type: "infinite" },
      slots: { default: "Hello" },
    })
    expect(wrapper.find(".glitch-effect").attributes("data-glitching")).toBe(
      "true",
    )
  })

  describe("random glitching", () => {
    afterEach(() => {
      vi.useRealTimers()
      vi.restoreAllMocks()
    })

    const isGlitching = (wrapper: ReturnType<typeof mount>) =>
      wrapper.find(".glitch-effect.random").attributes("data-glitching") ===
      "true"

    it("glitches briefly after a random delay, then again after a new one", async () => {
      vi.useFakeTimers()
      const random = vi.spyOn(Math, "random").mockReturnValue(0.5)
      const wrapper = mount(GlitchEffect, {
        props: { type: "random" },
        slots: { default: "Hello" },
      })
      expect(isGlitching(wrapper)).toBeFalsy()

      await vi.advanceTimersByTimeAsync(2000)
      expect(isGlitching(wrapper)).toBeTruthy()

      random.mockReturnValue(0)
      await vi.advanceTimersByTimeAsync(450)
      expect(isGlitching(wrapper)).toBeFalsy()

      await vi.advanceTimersByTimeAsync(1000)
      expect(isGlitching(wrapper)).toBeTruthy()
    })
  })
})
