import { computed, type Ref } from "vue"

import { searchQueryToken } from "@/data/search"
import { useSearchHistoryStore } from "@/stores/search-history"
import { useUserConfigStore } from "@/stores/user-config"

import { insertPattern } from "./insert-pattern"
import type { LinkGroup } from "@/data/links"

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

const getLinkSuggestions = (query: string, links: LinkGroup[]) =>
  links
    .flatMap(group =>
      group.links
        .filter(link => isMatching(query, link.label, link.value))
        .map<Suggestion>(link => ({
          label: link.label,
          value: link.label,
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
      title: "Links",
      items: getLinkSuggestions(query.value, userConfig.links),
    },
    {
      title: "Forwards",
      items: getForwardSuggestions(query.value, userConfig.search.forwards),
    },
  ])
}
