import { mount } from "@vue/test-utils"
import { createPinia, setActivePinia } from "pinia"
import { beforeEach, describe, expect, it } from "vitest"

import { defaultSearch, searchEngines, searchQueryToken } from "@/data/search"
import { useUserConfigStore } from "@/stores/user-config"

import EngineButton from "./engine-button.vue"

const engineNames = Object.keys(searchEngines)

const mountComponent = (engine: string) => {
  const userConfig = useUserConfigStore()
  userConfig.search = { ...defaultSearch, engine }
  const wrapper = mount(EngineButton)
  return { wrapper, userConfig }
}

describe("EngineButton", () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
  })

  it("names the current engine", () => {
    const { wrapper } = mountComponent("Google")
    expect(wrapper.find("button").text()).toContain("Google")
  })

  it("cycles through custom engines with a fallback icon", async () => {
    const userConfig = useUserConfigStore()
    userConfig.search = {
      ...defaultSearch,
      engine: "Custom",
      engines: {
        Custom: `https://example.com/?q=${searchQueryToken}`,
        Google: searchEngines.Google!,
      },
    }
    const wrapper = mount(EngineButton)
    expect(wrapper.find("button svg").exists()).toBeTruthy()
    await wrapper.find("button").trigger("click")
    expect(userConfig.search.engine).toBe("Google")
  })

  it("selects the next engine on click", async () => {
    const { wrapper, userConfig } = mountComponent(engineNames[0]!)
    await wrapper.find("button").trigger("click")
    expect(userConfig.search.engine).toBe(engineNames[1])
  })

  it("selects the next engine on arrow up", async () => {
    const { wrapper, userConfig } = mountComponent(engineNames[0]!)
    await wrapper.find("button").trigger("keydown", { key: "ArrowUp" })
    expect(userConfig.search.engine).toBe(engineNames[1])
  })

  it("selects the previous engine on arrow down", async () => {
    const { wrapper, userConfig } = mountComponent(engineNames[1]!)
    await wrapper.find("button").trigger("keydown", { key: "ArrowDown" })
    expect(userConfig.search.engine).toBe(engineNames[0])
  })

  it("wraps around at the end of the engine list", async () => {
    const { wrapper, userConfig } = mountComponent(engineNames.at(-1)!)
    await wrapper.find("button").trigger("click")
    expect(userConfig.search.engine).toBe(engineNames[0])
  })

  it("wraps around at the start of the engine list", async () => {
    const { wrapper, userConfig } = mountComponent(engineNames[0]!)
    await wrapper.find("button").trigger("keydown", { key: "ArrowDown" })
    expect(userConfig.search.engine).toBe(engineNames.at(-1))
  })

  it("persists the selected engine", async () => {
    const { wrapper } = mountComponent(engineNames[0]!)
    await wrapper.find("button").trigger("click")
    expect(localStorage.getItem("fluidity-vue/search")).toContain(
      engineNames[1],
    )
  })
})
