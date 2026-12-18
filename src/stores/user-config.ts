import { defineStore } from "pinia"

import { defaultLinks, type LinkGroup } from "@/data/links"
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
  links: new LocalStorage("links", defaultLinks),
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
      links: storage.links.get(),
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
    setLinks(linkGroups: LinkGroup[]) {
      this.links = linkGroups
      storage.links.set(this.links)
    },
  },
})
