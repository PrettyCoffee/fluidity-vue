import { computed, type Ref } from "vue"

import { searchQueryToken } from "@/data/search"
import { useSearchHistoryStore } from "@/stores/search-history"
import { useUserConfigStore } from "@/stores/user-config"

import { insertPattern } from "./insert-pattern"
import type { BookmarkGroup } from "@/data/bookmarks"

const MATCH_LIMIT = 5

export interface Suggestion {
  label: string
  value: string
}

const normalize = (text: string) => text.toLowerCase().replaceAll(/\s/g, "")
const isMatching = (query: string, ...values: string[]) => {
  const normalized = normalize(query)
  return values.some(value => normalize(value).includes(normalized))
}

const getHistoryMatches = (query: string, history: string[]) =>
  history
    .filter(entry => isMatching(query, entry))
    .map<Suggestion>(entry => ({ label: entry, value: entry }))
    .slice(0, MATCH_LIMIT)

const getBookmarkSuggestions = (query: string, groups: BookmarkGroup[]) =>
  groups
    .flatMap(group =>
      group.items
        .filter(bookmark => isMatching(query, bookmark.label, bookmark.value))
        .map<Suggestion>(bookmark => ({
          label: bookmark.label,
          value: bookmark.label,
        })),
    )
    .slice(0, MATCH_LIMIT)

const getForwardSuggestions = (
  query: string,
  forwards: Record<string, string>,
) =>
  Object.entries(forwards)
    .flatMap<Suggestion>(([pattern, url]) => {
      if (!pattern.includes(searchQueryToken)) {
        return isMatching(query, pattern)
          ? [{ label: pattern, value: pattern }]
          : []
      }
      const staticText = pattern.replace(searchQueryToken, "")
      const filled = query !== staticText && insertPattern(query, pattern, url)
      if (filled) return [{ label: query, value: query }]
      return isMatching(query, staticText)
        ? [{ label: pattern, value: staticText }]
        : []
    })
    .slice(0, MATCH_LIMIT)

export const useSuggestions = (query: Ref<string>) => {
  const userConfig = useUserConfigStore()
  const searchHistory = useSearchHistoryStore()

  return computed(() => [
    {
      title: "History",
      items: getHistoryMatches(query.value, searchHistory.entries),
    },
    {
      title: "Bookmarks",
      items: getBookmarkSuggestions(query.value, userConfig.bookmarks),
    },
    {
      title: "Forwards",
      items: getForwardSuggestions(query.value, userConfig.search.forwards),
    },
  ])
}
