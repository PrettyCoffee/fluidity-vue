<script setup lang="ts">
import { onMounted, useTemplateRef } from "vue"
import { useRouter } from "vue-router"

import { GlitchEffect, IconButton, Tabs } from "@/components"
import SettingsAppearance from "@/features/settings-appearance/settings-appearance.vue"
import SettingsBookmarks from "@/features/settings-bookmarks/settings-bookmarks.vue"
import SettingsSearch from "@/features/settings-search/settings-search.vue"
import { useUserConfigStore } from "@/stores/user-config"

const router = useRouter()
const userConfig = useUserConfigStore()

const tabs = [
  { value: "bookmarks", label: "Bookmarks" },
  { value: "appearance", label: "Appearance" },
  { value: "search", label: "Searchbar" },
]

const close = () => router.push({ name: "startpage" })

const root = useTemplateRef<HTMLElement>("root")
onMounted(() => {
  root.value
    ?.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]')
    ?.focus()
})
</script>

<template>
  <div ref="root" class="settings-layout" @keydown.esc="close">
    <Tabs.Group class="window" initial-value="bookmarks">
      <header class="top-bar" data-theme-invert>
        <div class="flex-grow">
          <h1>Settings</h1>
        </div>

        <Tabs.List class="tab-list">
          <Tabs.Tab
            v-for="tab in tabs"
            :key="tab.value"
            class="tab"
            :value="tab.value"
          >
            <GlitchEffect>{{ tab.label }}</GlitchEffect>
          </Tabs.Tab>
        </Tabs.List>

        <div class="flex-grow">
          <IconButton icon="xmark" label="Close settings" @click="close" />
        </div>
      </header>

      <div class="content">
        <Tabs.Panel value="bookmarks" class="panel">
          <SettingsBookmarks
            :bookmarkGroups="userConfig.bookmarks"
            @update:bookmarkGroups="userConfig.setBookmarks"
          />
        </Tabs.Panel>
        <Tabs.Panel value="appearance" class="panel">
          <SettingsAppearance
            :currentTheme="userConfig.currentTheme"
            :themeConfig="userConfig.themeConfig"
            :themes="userConfig.themes"
            @update:themeConfig="userConfig.setThemeConfig"
            @update:themes="userConfig.setThemes"
          />
        </Tabs.Panel>
        <Tabs.Panel value="search" class="panel">
          <SettingsSearch
            :search="userConfig.search"
            @update:search="userConfig.setSearch"
          />
        </Tabs.Panel>
      </div>
    </Tabs.Group>
  </div>
</template>

<style scoped>
.settings-layout {
  display: flex;
  height: 100%;
  width: 100%;
  max-width: 120rem;
  padding: 3rem 6rem;
  margin: auto;
}

.flex-grow {
  flex: 1;
  &:first-of-type {
    text-align: start;
  }
  &:last-of-type {
    text-align: end;
  }
}

.window {
  flex: 1;
  display: flex;
  flex-direction: column;

  border: 3px solid var(--color-stroke);
  border-radius: 1rem;
  background: var(--color-background);
  overflow: hidden;

  --shadow: drop-shadow(
    -0.33rem 0.25rem 0 color-mix(in srgb, var(--color-stroke) 33%, transparent)
  );
  filter: var(--shadow) var(--shadow) var(--shadow) var(--shadow) var(--shadow);
}

.top-bar {
  display: flex;
  align-items: center;
  padding: 0.125rem 0.125rem 0.25rem 1.125rem;
  color: var(--color-text);
  background: var(--color-background);
}

h1 {
  font-size: 1.125rem;
  font-weight: 700;
}

.tab {
  height: 2.5rem;
  padding: 0 0.75rem;
  border-radius: 0.5rem;
  font-weight: 600;
  color: var(--color-text-muted);

  &:hover {
    color: var(--color-text);
    background: var(--color-background-hover);
  }

  &:active {
    background: var(--color-background-press);
  }

  &:focus-visible {
    outline: 2px solid var(--color-accent1);
  }

  &[aria-selected="true"] * {
    color: var(--color-text);
    text-decoration: underline 3px var(--color-accent1);
    text-underline-offset: 0.375rem;
  }
}

.content {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
}

.panel {
  padding: 2rem;

  &:focus-visible {
    outline: 2px solid var(--color-accent1);
    outline-offset: -0.5rem;
    border-radius: 1rem;
  }
}
</style>
