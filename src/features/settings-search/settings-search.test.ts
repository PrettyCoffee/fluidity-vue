import { mount, type VueWrapper } from "@vue/test-utils"
import { createPinia, setActivePinia } from "pinia"
import { beforeEach, describe, expect, it } from "vitest"

import { searchQueryToken, type Search } from "@/data/search"
import { useUserConfigStore } from "@/stores/user-config"
import { accessibleText } from "@/utils/accessible-text"

import SettingsSearch from "./settings-search.vue"

const search: Search = {
  engine: "Brave",
  engines: {
    Brave: `https://search.brave.com/search?q=${searchQueryToken}`,
    Google: `https://www.google.com/search?q=${searchQueryToken}`,
  },
  placeholder: "Search the web",
  forwards: { reddit: "https://reddit.com/" },
}

let wrapper: VueWrapper<InstanceType<typeof SettingsSearch>>

const mountComponent = () => {
  useUserConfigStore().setSearch(search)
  return mount(SettingsSearch)
}

const lastSearch = () => useUserConfigStore().search

const button = (label: string) => {
  const match = wrapper
    .findAll("button")
    .find(b => accessibleText(b.element) === label)
  if (!match) throw new Error(`No button labelled "${label}"`)
  return match
}

const form = (label: string) => {
  const submit = button(label)
  const match = wrapper
    .findAll("form")
    .find(f => f.element.contains(submit.element))
  if (!match) throw new Error(`No form with button "${label}"`)
  return match
}

const fillForm = async (label: string, name: string, url: string) => {
  const [nameInput, urlInput] = form(label).findAll("input")
  await nameInput?.setValue(name)
  await urlInput?.setValue(url)
}

describe("SettingsSearch", () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
  })

  it("lists engines", () => {
    wrapper = mountComponent()
    expect(
      wrapper.findAll(".engine-name").map(entry => entry.text()),
    ).toStrictEqual(["Brave", "Google"])
  })

  it("lists forwardings", () => {
    wrapper = mountComponent()
    expect(
      wrapper.findAll(".forwarding-name").map(entry => entry.text()),
    ).toStrictEqual(["reddit"])
  })

  it("changes the default engine", async () => {
    wrapper = mountComponent()
    const radios = wrapper.findAll("input[type='radio']")
    expect(radios).toHaveLength(2)
    await radios[1]?.setValue()
    expect(lastSearch().engine).toBe("Google")
  })

  it("adds an engine whose URL contains the query token", async () => {
    wrapper = mountComponent()
    await fillForm("Add engine", "Ecosia", "https://ecosia.org/search")
    expect(button("Add engine").attributes("disabled")).toBeDefined()

    await fillForm(
      "Add engine",
      " Ecosia ",
      `https://ecosia.org/search?q=${searchQueryToken}`,
    )
    expect(button("Add engine").attributes("disabled")).toBeUndefined()
    await form("Add engine").trigger("submit")

    expect(lastSearch().engines.Ecosia).toBe(
      `https://ecosia.org/search?q=${searchQueryToken}`,
    )
    expect(form("Add engine").find("input").element.value).toBe("")
  })

  it("does not add an entry with an existing name", async () => {
    wrapper = mountComponent()
    await fillForm("Add forwarding", "reddit", "https://old.reddit.com/")
    expect(button("Add forwarding").attributes("disabled")).toBeDefined()
  })

  it("deletes engines except the default one", async () => {
    wrapper = mountComponent()
    expect(button("Delete engine Brave").attributes("disabled")).toBeDefined()
    await button("Delete engine Google").trigger("click")
    expect(Object.keys(lastSearch().engines)).toStrictEqual(["Brave"])
  })

  it("adds and deletes forwardings", async () => {
    wrapper = mountComponent()
    await fillForm("Add forwarding", "gh", "https://github.com/")
    await form("Add forwarding").trigger("submit")
    expect(lastSearch().forwards.gh).toBe("https://github.com/")

    await button("Delete forwarding reddit").trigger("click")
    expect(Object.keys(lastSearch().forwards)).toStrictEqual(["gh"])
  })
})
