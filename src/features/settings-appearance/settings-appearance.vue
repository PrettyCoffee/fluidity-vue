<script setup lang="ts">
import { SettingsSection } from "@/components"
import { type Theme, type ThemeConfig } from "@/data/themes"

import ThemeEditor from "./theme-editor.vue"
import ThemeOptions from "./theme-options.vue"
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
  <SettingsSection title="Theme Selection" content-bleed>
    <template v-slot:description>
      Pick the active theme or delete ones you no longer need.
    </template>

    <div class="themes-slider">
      <ThemePicker
        :theme-config="themeConfig"
        :themes="themes"
        @select-theme="selectTheme"
        @delete-theme="deleteTheme"
      />
    </div>
  </SettingsSection>

  <SettingsSection title="Theme Editor">
    <template v-slot:description>
      Edit the selected theme and press save to apply. Change the name to add it
      as a new theme instead.
    </template>

    <ThemeEditor
      :theme-config="themeConfig"
      v-model:themes="themes"
      :current-theme="currentTheme"
      @add-theme="addTheme"
      @edit-theme="editTheme"
    />
  </SettingsSection>

  <SettingsSection title="General">
    <template v-slot:description>
      Cosmetic settings that are applied globally.
    </template>

    <ThemeOptions v-model:theme-config="themeConfig" />
  </SettingsSection>
</template>

<style scoped>
.settings-appearance {
  display: flex;
  flex-direction: column;
  max-width: 50rem;
  width: 100%;
  margin: auto;
}

.themes-slider {
  margin: 0 -0.5rem;
  padding: 0 0.5rem 1rem 0.5rem;
  overflow-x: auto;
  overflow-y: hidden;
}
</style>
