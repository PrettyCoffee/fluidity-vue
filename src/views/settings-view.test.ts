import { mount } from "@vue/test-utils"
import { createPinia, setActivePinia } from "pinia"
import { afterEach, beforeEach, describe, expect, it } from "vitest"
import { defineComponent } from "vue"
import { createMemoryHistory, createRouter } from "vue-router"

import { accessibleText } from "@/utils/accessible-text"

import SettingsView from "./settings-view.vue"

const mountComponent = async () => {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: "/", name: "startpage", component: defineComponent({}) },
      { path: "/settings", name: "settings", component: SettingsView },
    ],
  })
  await router.push("/settings")
  const wrapper = mount(SettingsView, {
    global: { plugins: [router] },
    attachTo: document.body,
  })
  return { wrapper, router }
}
type Wrapper = Awaited<ReturnType<typeof mountComponent>>["wrapper"]

const tab = (wrapper: Wrapper, label: string) => {
  const match = wrapper
    .findAll("[role=tab]")
    .find(t => accessibleText(t.element) === label)
  if (!match) throw new Error(`No tab labelled "${label}"`)
  return match
}

describe("SettingsView", () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
  })

  afterEach(() => {
    document.body.innerHTML = ""
  })

  it("renders the title and all tabs", async () => {
    const { wrapper } = await mountComponent()
    expect(wrapper.find("h1").text()).toBe("Settings")
    expect(
      wrapper.findAll("[role=tab]").map(t => accessibleText(t.element)),
    ).toStrictEqual(["Links", "Appearance", "Searchbar"])
  })

  it("opens the links tab and focuses it", async () => {
    const { wrapper } = await mountComponent()
    expect(tab(wrapper, "Links").attributes("aria-selected")).toBe("true")
    expect(document.activeElement).toBe(tab(wrapper, "Links").element)
    expect(
      wrapper.find("[role=tabpanel] .settings-links").exists(),
    ).toBeTruthy()
  })

  it("switches between tabs", async () => {
    const { wrapper } = await mountComponent()
    await tab(wrapper, "Appearance").trigger("click")
    expect(
      wrapper.find("[role=tabpanel] .settings-appearance").exists(),
    ).toBeTruthy()
    await tab(wrapper, "Searchbar").trigger("click")
    expect(
      wrapper.find("[role=tabpanel] .settings-search").exists(),
    ).toBeTruthy()
  })

  it("navigates to the startpage when closing", async () => {
    const { wrapper, router } = await mountComponent()
    const close = wrapper
      .findAll("button")
      .find(b => b.text() === "Close settings")
    await close?.trigger("click")
    await router.isReady()
    await new Promise(resolve => setTimeout(resolve))
    expect(router.currentRoute.value.name).toBe("startpage")
  })

  it("closes on escape", async () => {
    const { wrapper, router } = await mountComponent()
    await wrapper.find(".settings-layout").trigger("keydown", { key: "Escape" })
    await new Promise(resolve => setTimeout(resolve))
    expect(router.currentRoute.value.name).toBe("startpage")
  })
})
