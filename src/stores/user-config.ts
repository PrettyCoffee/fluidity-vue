import { defineStore } from "pinia"

import { defaultBookmarks, type BookmarkGroup } from "@/data/bookmarks"
import { defaultSearch, type Search } from "@/data/search"
import {
  themes,
  defaultThemeConfig,
  defaultTheme,
  type Theme,
  type ThemeConfig,
} from "@/data/themes"
import { LocalStorage } from "@/utils/local-storage"

const storage = {
  themeConfig: new LocalStorage("theme-config", defaultThemeConfig),
  themes: new LocalStorage("themes", themes),
  search: new LocalStorage("search", defaultSearch),
  bookmarks: new LocalStorage("bookmarks", defaultBookmarks),
}

const selectRandomTheme = (themes: Theme[]) =>
  themes[Math.floor(Math.random() * themes.length)]?.name ?? ""

export const useUserConfigStore = defineStore("user-config", {
  state: () => {
    const themeConfig = storage.themeConfig.get()
    const themes = storage.themes.get()
    if (themeConfig.random) themeConfig.current = selectRandomTheme(themes)
    return {
      themeConfig,
      themes,
      search: storage.search.get(),
      bookmarks: storage.bookmarks.get(),
    }
  },

  getters: {
    currentTheme: ({ themes, themeConfig }) =>
      themes.find(({ name }) => name === themeConfig.current) ??
      themes[0] ??
      defaultTheme,
  },

  actions: {
    setThemeConfig(themeConfig: Partial<ThemeConfig>) {
      this.themeConfig = { ...this.themeConfig, ...themeConfig }
      storage.themeConfig.set(this.themeConfig)
    },
    setThemes(themes: Theme[]) {
      this.themes = themes
      storage.themes.set(this.themes)
    },
    setSearch(search: Partial<Search>) {
      this.search = { ...this.search, ...search }
      storage.search.set(this.search)
    },
    setBookmarks(groups: BookmarkGroup[]) {
      this.bookmarks = groups
      storage.bookmarks.set(this.bookmarks)
    },
  },
})
