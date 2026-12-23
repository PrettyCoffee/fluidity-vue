<script setup lang="ts">
import { watchEffect } from "vue"
import { RouterView } from "vue-router"

import { GrainFilter, ToastList } from "@/components"
import { useUserConfigStore } from "@/stores/user-config"
import { syncFaviconColors } from "@/utils/sync-favicon-colors"

const userConfig = useUserConfigStore()
watchEffect(() => {
  const { colors } = userConfig.currentTheme
  const root = document.documentElement
  root.style.setProperty("--theme-bg", colors.bg)
  root.style.setProperty("--theme-fg", colors.fg)
  root.style.setProperty("--theme-accent1", colors.accent1)
  root.style.setProperty("--theme-accent2", colors.accent2)

  syncFaviconColors(colors)
})
</script>

<template>
  <RouterView v-slot="{ Component, route }">
    <Transition :name="route.name === 'settings' ? 'settings' : 'main'">
      <component :is="Component" :key="route.path" class="route" />
    </Transition>
  </RouterView>
  <ToastList />
  <GrainFilter v-if="userConfig.themeConfig.grain" />
</template>

<style scoped>
.route {
  grid-area: 1 / 1;
  min-width: 0;
  min-height: 0;
}

@media (prefers-reduced-motion: no-preference) {
  .settings-enter-active,
  .settings-leave-active,
  .main-enter-active,
  .main-leave-active {
    transition: 300ms ease-out;
    transition-property: transform, opacity;
  }
}

.settings-enter-from,
.main-leave-to {
  transform: scale(1.25);
  opacity: 0;
}

.settings-leave-to,
.main-enter-from {
  transform: scale(0.75);
  opacity: 0;
}
</style>
