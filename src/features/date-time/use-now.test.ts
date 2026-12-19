import { mount } from "@vue/test-utils"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { defineComponent, h, nextTick } from "vue"

import { useNow } from "./use-now"

const Clock = defineComponent({
  setup() {
    const now = useNow()
    return () => h("time", now.value.toISOString())
  },
})

const start = new Date("2026-12-19T09:00:00Z")

describe("useNow", () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(start)
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it("updates every second", async () => {
    const wrapper = mount(Clock)
    expect(wrapper.text()).toBe("2026-12-19T09:00:00.000Z")

    vi.advanceTimersByTime(1000)
    await nextTick()
    expect(wrapper.text()).toBe("2026-12-19T09:00:01.000Z")

    vi.advanceTimersByTime(1000)
    await nextTick()
    expect(wrapper.text()).toBe("2026-12-19T09:00:02.000Z")
  })

  it("shares one timer between consumers", () => {
    const first = mount(Clock)
    const second = mount(Clock)
    expect(vi.getTimerCount()).toBe(1)

    first.unmount()
    expect(vi.getTimerCount()).toBe(1)

    second.unmount()
    expect(vi.getTimerCount()).toBe(0)
  })

  it("is current when remounted after all consumers unmounted", () => {
    mount(Clock).unmount()
    vi.setSystemTime(new Date("2026-12-19T10:30:00Z"))

    const wrapper = mount(Clock)

    expect(wrapper.text()).toBe("2026-12-19T10:30:00.000Z")
  })

  it("keeps ticking while a consumer remains", async () => {
    const first = mount(Clock)
    const second = mount(Clock)

    first.unmount()
    vi.advanceTimersByTime(1000)
    await nextTick()

    expect(second.text()).toBe("2026-12-19T09:00:01.000Z")
  })
})
