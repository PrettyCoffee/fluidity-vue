<script setup lang="ts">
import { ref, useId } from "vue"

import InputSearch from "@/components/input-search.vue"
import { searchEngines, searchQueryToken } from "@/data/search.ts"
import { useSearchHistoryStore } from "@/stores/search-history"
import { useUserConfigStore } from "@/stores/user-config"

import EngineButton from "./engine-button.vue"
import { insertPattern } from "./insert-pattern"
import SearchSuggestions from "./search-suggestions.vue"
import { useSuggestionNavigation } from "./use-suggestion-navigation"
import { useSuggestions, type Suggestion } from "./use-suggestions"
import type { LinkGroup } from "@/data/links.ts"

const userConfig = useUserConfigStore()
const searchHistory = useSearchHistoryStore()

const listId = useId()
const query = ref("")

const isWebUrl = (query: string) => /^https?:\/\/\S+$/i.test(query)
const getEngineUrl = (query: string, engine: string) => {
  const engineLink =
    searchEngines[engine as keyof typeof searchEngines] ?? engine
  return engineLink.replace(searchQueryToken, query)
}

const getBookmarkUrl = (query: string, linkGroups: LinkGroup[]) => {
  const bookmarks = Object.fromEntries(
    linkGroups.flatMap(({ links }) =>
      links.map(({ label, value }) => [label, value]),
    ),
  )
  return bookmarks[query]
}

const getForwardingUrl = (query: string, forwards: Record<string, string>) => {
  if (forwards[query]) return forwards[query]

  return Object.entries(forwards).reduce<string | null>(
    (result, [pattern, url]) => result ?? insertPattern(query, pattern, url),
    null,
  )
}

const columns = useSuggestions(query)

const { active, activeItem, comboboxAttrs, moveVertical, moveHorizontal } =
  useSuggestionNavigation(listId, columns)

const select = (suggestion: Suggestion) => {
  query.value = suggestion.value
  active.value = undefined
}

const search = (value: string) => {
  searchHistory.add(value)
  if (isWebUrl(value)) {
    window.location.href = value
    return
  }
  const { engine, forwards } = userConfig.search
  const linkGroups = userConfig.links
  const queryUrl =
    getForwardingUrl(value, forwards) ??
    getBookmarkUrl(value, linkGroups) ??
    getEngineUrl(value, engine)
  window.location.href = encodeURI(queryUrl)
}

const handleSubmit = (value: string) => {
  if (activeItem.value) select(activeItem.value)
  else search(value)
}
</script>

<template>
  <div class="search-bar">
    <Transition name="backdrop">
      <div v-if="query" class="backdrop" />
    </Transition>

    <EngineButton />

    <div class="input-area">
      <SearchSuggestions
        v-if="query"
        :id="listId"
        class="suggestions"
        :columns="columns"
        :active="active"
        @select="select"
      />

      <InputSearch
        v-model="query"
        v-bind="comboboxAttrs"
        autofocus
        :placeholder="userConfig.search.placeholder"
        @keydown.arrow-down.prevent="moveVertical(1)"
        @keydown.arrow-up.prevent="moveVertical(-1)"
        @keydown.arrow-left="moveHorizontal($event, -1)"
        @keydown.arrow-right="moveHorizontal($event, 1)"
        @submit="handleSubmit"
      />
    </div>
  </div>
</template>

<style scoped>
.search-bar {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

  &:not(:focus-within) :is(.backdrop, .suggestions) {
    display: none;
  }
}

.backdrop {
  position: fixed;
  inset: 0;
  z-index: -1;
  backdrop-filter: blur(0.5rem);
  background: color-mix(in srgb, var(--color-background) 75%, transparent);
}
.backdrop-enter-active,
.backdrop-leave-active {
  transition:
    backdrop-filter 200ms ease-out,
    background 200ms ease-out;
}

.backdrop-enter-from,
.backdrop-leave-to {
  backdrop-filter: blur(0);
  background: transparent;
}

.input-area {
  position: relative;
  flex: 1;
}

.suggestions {
  position: absolute;
  bottom: calc(100% + 1rem);
  left: 0;
  right: 0;
  max-height: calc(100vh - 10rem);
  overflow-y: auto;
}
</style>
