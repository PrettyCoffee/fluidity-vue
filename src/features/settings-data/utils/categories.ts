import { type Backup } from "./backup-schema"

const categoryLabels: Record<keyof Backup, string> = {
  themeConfig: "Appearance",
  themes: "Themes",
  bookmarks: "Bookmarks",
  search: "Searchbar",
}

const keys = Object.keys(categoryLabels) as (keyof Backup)[]

const listFormat = new Intl.ListFormat("en")

export const categories = {
  keys,
  getLabel: (key: keyof Backup) => categoryLabels[key],
  getIncludedList: (backup: Backup) =>
    listFormat.format(
      keys
        .filter(category => !!backup[category])
        .map(category => categoryLabels[category]),
    ),
}
