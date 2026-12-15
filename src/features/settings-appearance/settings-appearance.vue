<script setup lang="ts">
import { type Theme, type ThemeConfig } from "@/data/themes"

import ThemeEditor from "./theme-editor.vue"
import ThemePicker from "./theme-picker.vue"

const themeConfig = defineModel<ThemeConfig>("themeConfig", { required: true })
const themes = defineModel<Theme[]>("themes", { required: true })

defineProps<{ currentTheme: Theme }>()

const selectTheme = (current: string) => {
  themeConfig.value = { ...themeConfig.value, current }
}

const addTheme = (data: Theme) => {
  themes.value = [...themes.value, data]
  themeConfig.value = { ...themeConfig.value, current: data.name }
}
const editTheme = (data: Theme) => {
  themes.value = themes.value.map(theme =>
    theme.name === data.name ? data : theme,
  )
}
const deleteTheme = (name: string) => {
  themes.value = themes.value.filter(theme => theme.name !== name)
}
</script>

<template>
  <div class="themes-slider">
    <ThemePicker
      :current="themeConfig.current"
      :themes="themes"
      @select-theme="selectTheme"
      @delete-theme="deleteTheme"
    />
  </div>

  <div class="settings-appearance">
    <ThemeEditor
      v-model:themes="themes"
      :current-theme="currentTheme"
      @add-theme="addTheme"
      @edit-theme="editTheme"
    />
  </div>
</template>

<style scoped>
.settings-appearance {
  max-width: 50rem;
  width: 100%;
  margin: auto;
}

.themes-slider {
  margin: 0 -0.5rem 3rem -0.5rem;
  padding: 1rem 0.5rem;
  overflow-x: auto;
  overflow-y: hidden;
}
</style>
