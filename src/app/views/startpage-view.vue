<script setup lang="ts">
import { RouterLink } from "vue-router"

import { IconButton } from "@/components"
import BookmarkGroups from "@/features/bookmark-accordion/bookmark-accordion.vue"
import DateTime from "@/features/date-time/date-time.vue"
import MainImage from "@/features/main-image/main-image.vue"
import SearchBar from "@/features/search-bar/search-bar.vue"
import { useUserConfigStore } from "@/stores/user-config"

const userConfig = useUserConfigStore()
</script>

<template>
  <div class="startpage-layout">
    <RouterLink v-slot="{ navigate }" :to="{ name: 'settings' }" custom>
      <IconButton
        class="settings-button"
        icon="settings"
        label="Settings"
        @click="navigate"
      />
    </RouterLink>

    <header class="header-layout" v-if="userConfig.themeConfig.clock">
      <DateTime />
    </header>
    <div v-else class="flex-grow" />

    <div class="main-layout">
      <MainImage />
      <BookmarkGroups />
    </div>

    <div class="search-layout">
      <SearchBar />
    </div>
  </div>
</template>

<style scoped>
.startpage-layout {
  height: 100%;
  width: 100%;
  max-width: 120rem;
  display: flex;
  flex-direction: column;
  margin: auto;
}

.settings-button {
  position: fixed;
  top: 1rem;
  right: 1rem;
}

.flex-grow {
  flex: 1;
}

.header-layout {
  flex: 1;
  margin: 3rem 6rem 0;
}

.main-layout {
  gap: 6rem;
  display: flex;
  margin: 3rem 6rem;
  align-items: center;
  & > *:last-child {
    flex: 1;
  }
}

.search-layout {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: end;
  margin: 0 6rem 3rem calc(6rem - 3rem - 0.5rem); /* subtract width of engine icon on the left, to align input */
}
</style>
