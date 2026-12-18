<script setup lang="ts">
import { RouterLink } from "vue-router"

import { IconButton } from "@/components"
import SearchBar from "@/features/search-bar/search-bar.vue"

import BookmarkGroups from "./startpage/bookmark-groups.vue"
import MainImage from "./startpage/main-image.vue"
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

.main-layout {
  flex: 1;
  gap: 6rem;
  display: flex;
  margin: 3rem 6rem;
  align-items: center;
  & > *:last-child {
    flex: 1;
  }
}

.search-layout {
  margin: 0 6rem 3rem calc(6rem - 3rem - 0.5rem); /* subtract width of engine icon on the left, to align input */
}
</style>
