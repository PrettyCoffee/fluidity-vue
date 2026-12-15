<script setup lang="ts">
import SearchEngines from "./search-engines.vue"
import SearchForwards from "./search-forwards.vue"
import type { Search } from "@/data/search"

const search = defineModel<Search>("search", { required: true })

const update = (patch: Partial<Search>) => {
  search.value = { ...search.value, ...patch }
}
</script>

<template>
  <div class="settings-search">
    <SearchEngines
      :default-engine="search.engine"
      :engines="search.engines"
      @update:default-engine="engine => update({ engine })"
      @update:engines="engines => update({ engines })"
    />
    <SearchForwards
      :forwards="search.forwards"
      @update:forwards="forwards => update({ forwards })"
    />
  </div>
</template>

<style scoped>
.settings-search {
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
  max-width: 50rem;
  margin-inline: auto;
}
</style>
