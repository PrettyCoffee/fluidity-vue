import { mount } from "@vue/test-utils"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { accessibleText } from "@/testing"

import DangerButton from "./danger-button.vue"

const holdDuration = 1500
const confirmedDuration = 2000

const mountComponent = () =>
  mount(DangerButton, {
    props: { successLabel: "Data was reset" },
    slots: { default: "Hold to reset" },
  })

describe("DangerButton", () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it("renders the slot content", () => {
    const wrapper = mountComponent()
    expect(accessibleText(wrapper.element)).toBe("Hold to reset")
  })

  it("confirms after holding the pointer down", async () => {
    const wrapper = mountComponent()
    await wrapper.find("button").trigger("pointerdown")

    vi.advanceTimersByTime(holdDuration - 1)
    expect(wrapper.emitted("confirm")).toBeUndefined()

    vi.advanceTimersByTime(1)
    expect(wrapper.emitted("confirm")).toHaveLength(1)
  })

  it.each(["pointerup", "pointerleave", "pointercancel", "blur"])(
    "cancels on %s",
    async stopEvent => {
      const wrapper = mountComponent()
      await wrapper.find("button").trigger("pointerdown")
      vi.advanceTimersByTime(holdDuration - 1)
      await wrapper.find("button").trigger(stopEvent)
      vi.advanceTimersByTime(holdDuration)
      expect(wrapper.emitted("confirm")).toBeUndefined()
    },
  )

  it.each(["Enter", " "])("confirms after holding the %o key", async key => {
    const wrapper = mountComponent()
    await wrapper.find("button").trigger("keydown", { key })
    vi.advanceTimersByTime(holdDuration)
    expect(wrapper.emitted("confirm")).toHaveLength(1)
  })

  it("cancels when the key is released early", async () => {
    const wrapper = mountComponent()
    await wrapper.find("button").trigger("keydown", { key: "Enter" })
    vi.advanceTimersByTime(holdDuration - 1)
    await wrapper.find("button").trigger("keyup", { key: "Enter" })
    vi.advanceTimersByTime(holdDuration)
    expect(wrapper.emitted("confirm")).toBeUndefined()
  })

  it("does not restart the timer on repeated keydown events", async () => {
    const wrapper = mountComponent()
    await wrapper.find("button").trigger("keydown", { key: "Enter" })
    vi.advanceTimersByTime(holdDuration / 2)
    await wrapper.find("button").trigger("keydown", { key: "Enter" })
    vi.advanceTimersByTime(holdDuration / 2)
    expect(wrapper.emitted("confirm")).toHaveLength(1)
  })

  it("marks the button as confirmed for a while", async () => {
    const wrapper = mountComponent()
    await wrapper.find("button").trigger("pointerdown")

    vi.advanceTimersByTime(holdDuration)
    await wrapper.vm.$nextTick()
    expect(wrapper.find("button").attributes("data-holding")).toBeUndefined()
    expect(wrapper.find("button").attributes("data-confirmed")).toBeDefined()
    expect(accessibleText(wrapper.element)).toBe("Data was reset")

    vi.advanceTimersByTime(confirmedDuration)
    await wrapper.vm.$nextTick()
    expect(wrapper.find("button").attributes("data-confirmed")).toBeUndefined()
    expect(accessibleText(wrapper.element)).toBe("Hold to reset")
  })

  it("resets the confirmed state when held again", async () => {
    const wrapper = mountComponent()
    await wrapper.find("button").trigger("pointerdown")

    vi.advanceTimersByTime(holdDuration)
    await wrapper.find("button").trigger("pointerup")
    await wrapper.find("button").trigger("pointerdown")
    expect(wrapper.find("button").attributes("data-confirmed")).toBeUndefined()
    expect(wrapper.find("button").attributes("data-holding")).toBeDefined()
  })

  it("can be disabled", async () => {
    const wrapper = mount(DangerButton, { props: { disabled: true } })
    expect(wrapper.find("button").element.disabled).toBeTruthy()
    await wrapper.find("button").trigger("keydown", { key: "Enter" })
    vi.advanceTimersByTime(holdDuration)
    expect(wrapper.emitted("confirm")).toBeUndefined()
  })
})
