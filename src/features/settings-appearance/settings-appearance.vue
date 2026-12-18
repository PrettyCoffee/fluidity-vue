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
    <template v-slot:description>Select and delete your saved themes.</template>

    <div class="themes-slider">
      <ThemePicker
        :current="themeConfig.current"
        :themes="themes"
        @select-theme="selectTheme"
        @delete-theme="deleteTheme"
      />
    </div>
  </SettingsSection>

  <SettingsSection title="Theme Editor">
    <template v-slot:description>
      Edit the currently selected theme. Press the save button to apply your
      changes. By changing the name, you can create a new theme.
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
