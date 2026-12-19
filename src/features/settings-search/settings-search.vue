<script setup lang="ts">
import { SettingsSection } from "@/components"
import { searchQueryToken } from "@/data/search"
import { useUserConfigStore } from "@/stores/user-config"

import SearchEngines from "./search-engines.vue"
import SearchForwards from "./search-forwards.vue"

const userConfig = useUserConfigStore()
</script>

<template>
  <div class="settings-search">
    <SettingsSection title="Search Engines">
      <template v-slot:description>
        Choose the default engine and manage the list. Each URL needs a
        <code>{{ searchQueryToken }}</code> to insert a search query.
      </template>

      <SearchEngines
        :default-engine="userConfig.search.engine"
        :engines="userConfig.search.engines"
        @update:default-engine="engine => userConfig.setSearch({ engine })"
        @update:engines="engines => userConfig.setSearch({ engines })"
      />
    </SettingsSection>

    <SettingsSection title="Forwardings">
      <template v-slot:description>
        Submitting a forwarding text in the searchbar opens its URL instead of
        using a search engine. Use <code>{{ searchQueryToken }}</code> in the
        forwarding text and url to define patterns.
      </template>
      <SearchForwards
        :forwards="userConfig.search.forwards"
        @update:forwards="forwards => userConfig.setSearch({ forwards })"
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
