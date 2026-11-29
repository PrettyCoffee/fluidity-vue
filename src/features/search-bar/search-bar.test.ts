import { mount } from "@vue/test-utils"
import { createPinia, setActivePinia } from "pinia"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { defaultSearch, searchEngines, searchQueryToken } from "@/data/search"
import { useUserConfigStore } from "@/stores/user-config"

import SearchBar from "./search-bar.vue"

const engineNames = Object.keys(searchEngines)

const mountComponent = (search: Partial<typeof defaultSearch> = {}) => {
  const userConfig = useUserConfigStore()
  userConfig.search = { ...defaultSearch, ...search }
  const wrapper = mount(SearchBar, { attachTo: document.body })
  return { wrapper, userConfig }
}

const submit = async (
  wrapper: ReturnType<typeof mountComponent>["wrapper"],
  query: string,
) => {
  await wrapper.find("input").setValue(query)
  await wrapper.find("form").trigger("submit")
}

describe("SearchBar", () => {
  const location = { href: "" }

  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
    location.href = ""
    vi.stubGlobal("location", location)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    document.body.innerHTML = ""
  })

  describe("rendering", () => {
    it("uses the configured placeholder", () => {
      const { wrapper } = mountComponent({ placeholder: "Find stuff" })
      expect(wrapper.find("input").attributes("placeholder")).toBe("Find stuff")
    })

    it("shows the current engine name in the cycle button", () => {
      const { wrapper } = mountComponent({ engine: "Google" })
      expect(wrapper.find(".cycle-engine .tooltip").text()).toBe("Google")
    })

    it("hides the cycle button for engines without an icon", () => {
      const { wrapper } = mountComponent({
        engine: `https://example.com/?q=${searchQueryToken}`,
      })
      expect(wrapper.find(".cycle-engine").exists()).toBeFalsy()
    })
  })

  describe("engine cycling", () => {
    it("selects the next engine on click", async () => {
      const { wrapper, userConfig } = mountComponent({ engine: engineNames[0] })
      await wrapper.find(".cycle-engine").trigger("click")
      expect(userConfig.search.engine).toBe(engineNames[1])
    })

    it("selects the next engine on arrow up", async () => {
      const { wrapper, userConfig } = mountComponent({ engine: engineNames[0] })
      await wrapper.find(".cycle-engine").trigger("keydown", { key: "ArrowUp" })
      expect(userConfig.search.engine).toBe(engineNames[1])
    })

    it("selects the previous engine on arrow down", async () => {
      const { wrapper, userConfig } = mountComponent({ engine: engineNames[1] })
      await wrapper
        .find(".cycle-engine")
        .trigger("keydown", { key: "ArrowDown" })
      expect(userConfig.search.engine).toBe(engineNames[0])
    })

    it("wraps around at the end of the engine list", async () => {
      const { wrapper, userConfig } = mountComponent({
        engine: engineNames.at(-1),
      })
      await wrapper.find(".cycle-engine").trigger("click")
      expect(userConfig.search.engine).toBe(engineNames[0])
    })

    it("wraps around at the start of the engine list", async () => {
      const { wrapper, userConfig } = mountComponent({ engine: engineNames[0] })
      await wrapper
        .find(".cycle-engine")
        .trigger("keydown", { key: "ArrowDown" })
      expect(userConfig.search.engine).toBe(engineNames.at(-1))
    })

    it("persists the selected engine", async () => {
      const { wrapper } = mountComponent({ engine: engineNames[0] })
      await wrapper.find(".cycle-engine").trigger("click")
      expect(localStorage.getItem("fluidity-vue/search")).toContain(
        engineNames[1],
      )
    })
  })

  describe("submitting", () => {
    it("searches with the selected engine", async () => {
      const { wrapper } = mountComponent({ engine: "Google" })
      await submit(wrapper, "vue")
      expect(location.href).toBe("https://www.google.com/search?q=vue")
    })

    it("supports custom engine urls", async () => {
      const { wrapper } = mountComponent({
        engine: `https://example.com/find?term=${searchQueryToken}`,
      })
      await submit(wrapper, "vue")
      expect(location.href).toBe("https://example.com/find?term=vue")
    })

    it("encodes the resulting url", async () => {
      const { wrapper } = mountComponent({ engine: "Google" })
      await submit(wrapper, "hello world")
      expect(location.href).toBe(
        "https://www.google.com/search?q=hello%20world",
      )
    })

    it("does not navigate for an empty query", async () => {
      const { wrapper } = mountComponent({ engine: "Google" })
      await submit(wrapper, "")
      expect(location.href).toBe("")
    })
  })

  describe("forwards", () => {
    const forwards = {
      github: "https://github.com/",
      [`r/${searchQueryToken}`]: `https://reddit.com/r/${searchQueryToken}`,
      [`${searchQueryToken}.wiki`]: `https://wiki.example.com/${searchQueryToken}`,
      [`a:${searchQueryToken}:b`]: `https://example.com/${searchQueryToken}/x`,
    }

    it("uses an exact match forward", async () => {
      const { wrapper } = mountComponent({ engine: "Google", forwards })
      await submit(wrapper, "github")
      expect(location.href).toBe("https://github.com/")
    })

    it("fills the query into a prefix pattern", async () => {
      const { wrapper } = mountComponent({ engine: "Google", forwards })
      await submit(wrapper, "r/vuejs")
      expect(location.href).toBe("https://reddit.com/r/vuejs")
    })

    it("fills the query into a suffix pattern", async () => {
      const { wrapper } = mountComponent({ engine: "Google", forwards })
      await submit(wrapper, "vue.wiki")
      expect(location.href).toBe("https://wiki.example.com/vue")
    })

    it("fills the query into a prefix and suffix pattern", async () => {
      const { wrapper } = mountComponent({ engine: "Google", forwards })
      await submit(wrapper, "a:foo:b")
      expect(location.href).toBe("https://example.com/foo/x")
    })

    it("falls back to the engine when no forward matches", async () => {
      const { wrapper } = mountComponent({ engine: "Google", forwards })
      await submit(wrapper, "something else")
      expect(location.href).toBe(
        "https://www.google.com/search?q=something%20else",
      )
    })

    it("does not treat plain forwards as patterns", async () => {
      const { wrapper } = mountComponent({ engine: "Google", forwards })
      await submit(wrapper, "github pages")
      expect(location.href).toContain("google.com")
    })
  })
})
