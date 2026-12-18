import { mount } from "@vue/test-utils"
import { describe, expect, it } from "vitest"

import { searchQueryToken } from "@/data/search"

import SearchSuggestions, {
  type SearchSuggestionsColumn,
  type SearchSuggestionsProps,
} from "./search-suggestions.vue"
import type { SuggestionPosition } from "./use-suggestion-navigation"

const columns: SearchSuggestionsColumn[] = [
  { title: "History", items: [{ label: "vue", value: "vue" }] },
  {
    title: "Bookmarks",
    items: [
      { label: "Vue docs", value: "https://vuejs.org/" },
      { label: "Vuex", value: "https://vuex.vuejs.org/" },
    ],
  },
]

const mountComponent = (
  active?: SuggestionPosition,
  props: Partial<SearchSuggestionsProps> = {},
) =>
  mount(SearchSuggestions, {
    props: { id: "list", columns, active, ...props },
  })

describe("SearchSuggestions", () => {
  it("renders a labelled group for every column", () => {
    const wrapper = mountComponent()
    expect(wrapper.find("[role=listbox]").attributes("id")).toBe("list")
    const titles = wrapper
      .findAll("[role=group]")
      .map(group =>
        wrapper.find(`#${group.attributes("aria-labelledby")}`).text(),
      )
    expect(titles).toStrictEqual(["History", "Bookmarks"])
  })

  it("renders an option for every item", () => {
    const wrapper = mountComponent()
    expect(
      wrapper.findAll("[role=option] .option-label").map(l => l.text()),
    ).toStrictEqual(["vue", "Vue docs", "Vuex"])
  })

  it("renders a hint for columns without items", () => {
    const wrapper = mountComponent(undefined, {
      columns: [{ title: "History", items: [] }, ...columns.slice(1)],
    })
    const [history, bookmarks] = wrapper.findAll("[role=group]")
    expect(history?.find(".no-matches").text()).toBe("No matches")
    expect(bookmarks?.find(".no-matches").exists()).toBeFalsy()
  })

  it("mutes the query token in option labels", () => {
    const pattern = `r/${searchQueryToken}`
    const wrapper = mountComponent(undefined, {
      columns: [
        { title: "Forwards", items: [{ label: pattern, value: "r/" }] },
      ],
    })
    expect(wrapper.find(".option-label").text()).toBe(pattern)
    expect(wrapper.find(".option-label .query-token").text()).toBe(
      searchQueryToken,
    )
  })

  it("marks the active option as selected", () => {
    const wrapper = mountComponent({ column: 1, row: 1 })
    const options = wrapper.findAll("[role=option]")
    expect(options.map(o => o.attributes("aria-selected"))).toStrictEqual([
      "false",
      "false",
      "true",
    ])
    expect(options[2]?.attributes("id")).toBe("list-option-1-1")
  })

  it("emits select when an option is clicked", async () => {
    const wrapper = mountComponent()
    await wrapper.findAll("[role=option]")[1]?.trigger("click")
    expect(wrapper.emitted("select")).toStrictEqual([[columns[1]?.items[0]]])
  })
})
