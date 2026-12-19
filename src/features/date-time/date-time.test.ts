import { mount } from "@vue/test-utils"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { nextTick } from "vue"

import { accessibleText } from "@/utils/accessible-text"

import DateTime from "./date-time.vue"

const at = (hours: number, minutes = 0) =>
  new Date(2026, 11, 19, hours, minutes)

describe("DateTime", () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it.each([
    [5, "Good morning"],
    [11, "Good morning"],
    [12, "Good afternoon"],
    [17, "Good afternoon"],
    [18, "Good evening"],
    [21, "Good evening"],
    [22, "Good night"],
    [4, "Good night"],
  ])("greets with the time of day at %i o'clock", (hour, greeting) => {
    vi.setSystemTime(at(hour))
    const wrapper = mount(DateTime)
    expect(accessibleText(wrapper.find(".greeting").element)).toBe(greeting)
  })

  it("renders the current time and date as machine-readable values", () => {
    vi.setSystemTime(at(9, 5))
    const wrapper = mount(DateTime)
    expect(
      wrapper.findAll("time").map(time => time.attributes("datetime")),
    ).toStrictEqual(["09:05", "2026-12-19"])
  })

  it("updates as time passes", async () => {
    vi.setSystemTime(at(23, 59))
    const wrapper = mount(DateTime)

    vi.advanceTimersByTime(60_000)
    await nextTick()

    expect(
      wrapper.findAll("time").map(time => time.attributes("datetime")),
    ).toStrictEqual(["00:00", "2026-12-20"])
  })
})
