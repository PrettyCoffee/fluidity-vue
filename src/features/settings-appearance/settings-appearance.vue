<script setup lang="ts">
import { SettingsSection } from "@/components"
import { type Theme } from "@/data/themes"
import { useUserConfigStore } from "@/stores/user-config"

import ThemeEditor from "./theme-editor.vue"
import ThemeOptions from "./theme-options.vue"
import ThemePicker from "./theme-picker.vue"

const userConfig = useUserConfigStore()

const selectTheme = (current: string) => userConfig.setThemeConfig({ current })

const addTheme = (data: Theme) => {
  userConfig.setThemes([...userConfig.themes, data])
  userConfig.setThemeConfig({ current: data.name })
}

const editTheme = (data: Theme) => {
  userConfig.setThemes(
    userConfig.themes.map(theme => (theme.name === data.name ? data : theme)),
  )
}

const deleteTheme = (name: string) => {
  userConfig.setThemes(userConfig.themes.filter(theme => theme.name !== name))
}
</script>

<template>
  <SettingsSection title="Theme Selection" content-bleed>
    <template v-slot:description>
      Pick the active theme or delete ones you no longer need.
    </template>

    <div class="themes-slider">
      <ThemePicker
        :theme-config="userConfig.themeConfig"
        :themes="userConfig.themes"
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
      :theme-config="userConfig.themeConfig"
      :themes="userConfig.themes"
      :current-theme="userConfig.currentTheme"
      @add-theme="addTheme"
      @edit-theme="editTheme"
    />
  </SettingsSection>

  <SettingsSection title="General">
    <template v-slot:description>
      Cosmetic settings that are applied globally.
    </template>

    <ThemeOptions
      :theme-config="userConfig.themeConfig"
      @update:theme-config="userConfig.setThemeConfig"
    />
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
