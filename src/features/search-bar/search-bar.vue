<script lang="ts">
import { searchQueryToken, searchEngines } from "@/data/search"

import EngineButton from "./engine-button.vue"

const getForwardingUrl = (query: string, forwards: Record<string, string>) => {
  if (forwards[query]) return forwards[query]

  return Object.entries(forwards).reduce<string | null>(
    (result, [pattern, url]) => {
      if (result || !pattern.includes(searchQueryToken)) return result
      const [start = "", end = ""] = pattern.split(searchQueryToken)
      if (!query.startsWith(start) || !query.endsWith(end)) return result
      return url.replace(
        searchQueryToken,
        query.slice(start.length, query.length - end.length),
      )
    },
    null,
  )
}

const getEngineUrl = (query: string, engine: string) => {
  const engineLink =
    searchEngines[engine as keyof typeof searchEngines] ?? engine
  return engineLink.replace(searchQueryToken, query)
}
</script>

<script setup lang="ts">
import { InputSearch } from "@/components"
import { useUserConfigStore } from "@/stores/user-config"

const userConfig = useUserConfigStore()

const handleSubmit = (value: string) => {
  const { engine, forwards } = userConfig.search
  const queryUrl =
    getForwardingUrl(value, forwards) ?? getEngineUrl(value, engine)
  window.location.href = encodeURI(queryUrl)
}
</script>

<template>
  <div class="search-bar">
    <EngineButton />

    <InputSearch
      autofocus
      :placeholder="userConfig.search.placeholder"
      @submit="handleSubmit"
    />
  </div>
</template>

<style scoped>
.search-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}
</style>
