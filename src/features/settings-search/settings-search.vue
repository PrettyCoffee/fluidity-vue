<script setup lang="ts">
import { SettingsSection } from "@/components"
import { searchQueryToken, type Search } from "@/data/search"

import SearchEngines from "./search-engines.vue"
import SearchForwards from "./search-forwards.vue"

const search = defineModel<Search>("search", { required: true })

const update = (patch: Partial<Search>) => {
  search.value = { ...search.value, ...patch }
}
</script>

<template>
  <div class="settings-search">
    <SettingsSection title="Search Engines">
      <template v-slot:description>
        Choose the default engine and manage the list. Each URL needs a
        <code>{{ searchQueryToken }}</code> to insert a search query.
      </template>

      <SearchEngines
        :default-engine="search.engine"
        :engines="search.engines"
        @update:default-engine="engine => update({ engine })"
        @update:engines="engines => update({ engines })"
      />
    </SettingsSection>

    <SettingsSection title="Forwardings">
      <template v-slot:description>
        Submitting a forwarding text in the searchbar opens its URL instead of
        using a search engine. Use <code>{{ searchQueryToken }}</code> in the
        forwarding text and url to define patterns.
      </template>
      <SearchForwards
        :forwards="search.forwards"
        @update:forwards="forwards => update({ forwards })"
      />
    </SettingsSection>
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
