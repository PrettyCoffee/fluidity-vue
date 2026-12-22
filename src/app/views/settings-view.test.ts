import { mount } from "@vue/test-utils"
import { describe, expect, it } from "vitest"
import { defineComponent } from "vue"
import { createMemoryHistory, createRouter } from "vue-router"

import { accessibleText, findByText } from "@/testing"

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

const tab = (wrapper: Wrapper, label: string) =>
  findByText(wrapper, "[role=tab]", label)

describe("SettingsView", () => {
  it("renders the title and all tabs", async () => {
    const { wrapper } = await mountComponent()
    expect(wrapper.find("h1").text()).toBe("Settings")
    expect(
      wrapper.findAll("[role=tab]").map(t => accessibleText(t.element)),
    ).toStrictEqual(["Appearance", "Bookmarks", "Searchbar", "Data"])
  })

  it("opens the appearance tab and focuses it", async () => {
    const { wrapper } = await mountComponent()
    expect(tab(wrapper, "Appearance").attributes("aria-selected")).toBe("true")
    expect(document.activeElement).toBe(tab(wrapper, "Appearance").element)
    expect(wrapper.find("[role=tabpanel] h2").text()).toBe("Theme Selection")
  })

  it("switches between tabs", async () => {
    const { wrapper } = await mountComponent()
    await tab(wrapper, "Bookmarks").trigger("click")
    expect(wrapper.find("[role=tabpanel] h2").text()).toBe("Bookmark Editor")
    await tab(wrapper, "Searchbar").trigger("click")
    expect(
      wrapper.find("[role=tabpanel] .settings-search").exists(),
    ).toBeTruthy()
    await tab(wrapper, "Data").trigger("click")
    expect(wrapper.find("[role=tabpanel] h2").text()).toBe("Backup")
  })

  it("navigates to the startpage when closing", async () => {
    const { wrapper, router } = await mountComponent()
    await findByText(wrapper, "button", "Close settings").trigger("click")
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
