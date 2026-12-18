import { mount } from "@vue/test-utils"
import { createPinia, setActivePinia } from "pinia"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { defaultSearch, searchQueryToken } from "@/data/search"
import { useSearchHistoryStore } from "@/stores/search-history"
import { useUserConfigStore } from "@/stores/user-config"

import SearchBar from "./search-bar.vue"

const mountComponent = (search: Partial<typeof defaultSearch> = {}) => {
  const userConfig = useUserConfigStore()
  userConfig.search = { ...defaultSearch, ...search }
  userConfig.bookmarks = [
    {
      id: "1",
      title: "Dev",
      items: [{ label: "Vue docs", value: "https://vuejs.org/" }],
    },
  ]
  const wrapper = mount(SearchBar, { attachTo: document.body })
  return { wrapper, userConfig }
}

type Wrapper = ReturnType<typeof mountComponent>["wrapper"]

const typed = async (query: string, search?: Partial<typeof defaultSearch>) => {
  const { wrapper } = mountComponent(search)
  await wrapper.find("input").setValue(query)
  return wrapper
}

const submit = async (wrapper: Wrapper, query: string) => {
  await wrapper.find("input").setValue(query)
  await wrapper.find("form").trigger("submit")
}

const press = async (wrapper: Wrapper, ...keys: string[]) => {
  for (const key of keys)
    await wrapper.find("input").trigger("keydown", { key })
}

const selected = (wrapper: Wrapper) => {
  const option = wrapper.find("[role=option][aria-selected=true]")
  return option.exists() ? option.find(".option-label").text() : undefined
}

const groupTitles = (wrapper: Wrapper) =>
  wrapper
    .findAll("[role=group]")
    .map(group =>
      wrapper.find(`#${group.attributes("aria-labelledby")}`).text(),
    )

const options = (wrapper: Wrapper) =>
  wrapper.findAll("[role=option] .option-label").map(label => label.text())

const option = (wrapper: Wrapper, label: string) => {
  const match = wrapper
    .findAll("[role=option]")
    .find(o => o.find(".option-label").text() === label)
  if (!match) throw new Error(`No option labelled "${label}"`)
  return match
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

    it("requests focus for the input on load", () => {
      const { wrapper } = mountComponent()
      expect(wrapper.find("input").attributes()).toHaveProperty("autofocus")
    })

    it("renders the engine button", () => {
      const { wrapper } = mountComponent({ engine: "Google" })
      expect(wrapper.find("button.cycle-engine").text()).toContain("Google")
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

    it("opens web urls directly", async () => {
      const { wrapper } = mountComponent({ engine: "Google" })
      await submit(wrapper, "https://vuejs.org/guide/?q=a%20b")
      expect(location.href).toBe("https://vuejs.org/guide/?q=a%20b")
    })

    it("adds submitted queries to the history", async () => {
      const { wrapper } = mountComponent({ engine: "Google" })
      await submit(wrapper, "pinia")
      expect(useSearchHistoryStore().entries[0]).toBe("pinia")
      expect(localStorage.getItem("fluidity-vue/search-history")).toContain(
        "pinia",
      )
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
      expect(location.href).toBe(
        "https://www.google.com/search?q=github%20pages",
      )
    })
  })

  describe("suggestions", () => {
    const forwards = {
      vuex: "https://vuex.vuejs.org/",
      [`r/${searchQueryToken}`]: `https://reddit.com/r/${searchQueryToken}`,
    }

    beforeEach(() => {
      useSearchHistoryStore().entries = ["vue router", "vue", "react"]
    })

    it("hides backdrop and suggestions while the query is empty", () => {
      const { wrapper } = mountComponent()
      expect(wrapper.find(".backdrop").exists()).toBeFalsy()
      expect(wrapper.find("[role=listbox]").exists()).toBeFalsy()
      expect(wrapper.find("input").attributes("aria-expanded")).toBe("false")
    })

    it("connects the input to the suggestions while typing", async () => {
      const wrapper = await typed("vue")
      const input = wrapper.find("input")
      expect(wrapper.find(".backdrop").exists()).toBeTruthy()
      expect(input.attributes("role")).toBe("combobox")
      expect(input.attributes("aria-expanded")).toBe("true")
      expect(input.attributes("aria-controls")).toBe(
        wrapper.find("[role=listbox]").attributes("id"),
      )
    })

    it("suggests matching history, bookmarks and forwards", async () => {
      const wrapper = await typed("vue", { forwards })
      expect(groupTitles(wrapper)).toStrictEqual([
        "History",
        "Bookmarks",
        "Forwards",
      ])
      expect(options(wrapper)).toStrictEqual([
        "vue router",
        "vue",
        "Vue docs",
        "vuex",
      ])
    })

    it("shows all columns with a hint when nothing matches", async () => {
      const wrapper = await typed("nothing matches this")
      expect(groupTitles(wrapper)).toStrictEqual([
        "History",
        "Bookmarks",
        "Forwards",
      ])
      expect(wrapper.find("[role=option]").exists()).toBeFalsy()
      expect(wrapper.findAll(".no-matches").map(m => m.text())).toStrictEqual([
        "No matches",
        "No matches",
        "No matches",
      ])
    })

    it("hides the suggestions again when the query is cleared", async () => {
      const wrapper = await typed("vue")
      await wrapper.find("input").setValue("")
      expect(wrapper.find("[role=listbox]").exists()).toBeFalsy()
      expect(wrapper.find("input").attributes("aria-expanded")).toBe("false")
    })

    it("mutes the query token of pattern forwards", async () => {
      const wrapper = await typed("r", { forwards })
      expect(
        option(wrapper, `r/${searchQueryToken}`).find(".query-token").text(),
      ).toBe(searchQueryToken)
    })

    it("navigates the suggestions with the arrow keys", async () => {
      const wrapper = await typed("vue")
      await press(wrapper, "ArrowUp")
      expect(selected(wrapper)).toBe("vue")
      await press(wrapper, "ArrowRight")
      expect(selected(wrapper)).toBe("Vue docs")
      expect(wrapper.find("input").attributes("aria-activedescendant")).toBe(
        wrapper.find("[role=option][aria-selected=true]").attributes("id"),
      )
    })
  })

  describe("selecting", () => {
    const forwards = {
      vuex: "https://vuex.vuejs.org/",
      [`r/${searchQueryToken}`]: `https://reddit.com/r/${searchQueryToken}`,
    }

    beforeEach(() => {
      useSearchHistoryStore().entries = ["vue router", "react"]
    })

    it("fills the active suggestion into the input instead of submitting", async () => {
      const wrapper = await typed("vue")
      await press(wrapper, "ArrowDown")
      await wrapper.find("form").trigger("submit")
      expect(wrapper.find("input").element.value).toBe("vue router")
      expect(selected(wrapper)).toBeUndefined()
      expect(location.href).toBe("")
    })

    it("fills only the static text of a pattern forward", async () => {
      const wrapper = await typed("r", { forwards })
      await option(wrapper, `r/${searchQueryToken}`).trigger("click")
      expect(wrapper.find("input").element.value).toBe("r/")
      expect(location.href).toBe("")
    })

    it("submits a selected suggestion on the next submit", async () => {
      const wrapper = await typed("vue", { engine: "Google", forwards })
      await option(wrapper, "vuex").trigger("click")
      expect(wrapper.find("input").element.value).toBe("vuex")
      expect(location.href).toBe("")
      await wrapper.find("form").trigger("submit")
      expect(location.href).toBe("https://vuex.vuejs.org/")
    })

    it("opens a selected bookmark directly", async () => {
      const wrapper = await typed("vue", { engine: "Google", forwards })
      await option(wrapper, "Vue docs").trigger("click")
      await wrapper.find("form").trigger("submit")
      expect(location.href).toBe("https://vuejs.org/")
    })
  })
})
