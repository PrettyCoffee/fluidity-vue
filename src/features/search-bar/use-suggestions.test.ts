import { createPinia, setActivePinia } from "pinia"
import { beforeEach, describe, expect, it } from "vitest"
import { ref } from "vue"

import { defaultSearch, searchQueryToken } from "@/data/search"
import { useSearchHistoryStore } from "@/stores/search-history"
import { useUserConfigStore } from "@/stores/user-config"

import { useSuggestions } from "./use-suggestions"

const setup = (query: string) => {
  const columns = useSuggestions(ref(query))
  const items = (title: string) =>
    columns.value.find(column => column.title === title)?.items
  return { columns, items }
}

describe("useSuggestions", () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
    const userConfig = useUserConfigStore()
    userConfig.bookmarks = [
      {
        id: "1",
        title: "Dev",
        items: [
          { label: "Vue docs", value: "https://vuejs.org/" },
          { label: "Pinia", value: "https://pinia.vuejs.org/" },
          { label: "Reddit", value: "https://reddit.com/" },
        ],
      },
    ]
    userConfig.search = {
      ...defaultSearch,
      forwards: {
        vuex: "https://vuex.vuejs.org/",
        [`r/${searchQueryToken}`]: `https://reddit.com/r/${searchQueryToken}`,
      },
    }
  })

  it("returns history, bookmarks and forwards columns", () => {
    const { columns } = setup("nothing matches this")
    expect(columns.value).toStrictEqual([
      { title: "History", items: [] },
      { title: "Bookmarks", items: [] },
      { title: "Forwards", items: [] },
    ])
  })

  it("matches ignoring case and whitespace", () => {
    useSearchHistoryStore().entries = ["Vue Router", "react"]
    expect(setup("vuer outer").items("History")).toStrictEqual([
      { label: "Vue Router", value: "Vue Router" },
    ])
  })

  it("limits each column to five matches", () => {
    useSearchHistoryStore().entries = Array.from(
      { length: 7 },
      (_, i) => `vue ${i}`,
    )
    const history = setup("vue").items("History")
    expect(history?.map(item => item.label)).toStrictEqual([
      "vue 0",
      "vue 1",
      "vue 2",
      "vue 3",
      "vue 4",
    ])
  })

  it("matches bookmarks by label or url and uses the label as value", () => {
    expect(setup("vuejs.org").items("Bookmarks")).toStrictEqual([
      { label: "Vue docs", value: "Vue docs" },
      { label: "Pinia", value: "Pinia" },
    ])
  })

  it("suggests matching plain forwards", () => {
    expect(setup("vue").items("Forwards")).toStrictEqual([
      { label: "vuex", value: "vuex" },
    ])
  })

  it("suggests the static text of matching pattern forwards", () => {
    expect(setup("r").items("Forwards")).toStrictEqual([
      { label: `r/${searchQueryToken}`, value: "r/" },
    ])
    expect(setup("r/").items("Forwards")).toStrictEqual([
      { label: `r/${searchQueryToken}`, value: "r/" },
    ])
  })

  it("suggests the query itself once it fills a pattern forward", () => {
    expect(setup("r/vuejs").items("Forwards")).toStrictEqual([
      { label: "r/vuejs", value: "r/vuejs" },
    ])
  })
})
