<script setup lang="ts">
import SearchBar from "@/features/search-bar/search-bar.vue"

import LinkGroups from "./startpage/link-groups.vue"
import MainImage from "./startpage/main-image.vue"
</script>

<template>
  <div class="startpage-layout">
    <div class="main-layout">
      <MainImage />
      <LinkGroups />
    </div>

    <div class="search-layout">
      <SearchBar />
    </div>
  </div>
</template>

<style scoped>
.startpage-layout {
  height: 100%;
  display: flex;
  flex-direction: column;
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
