<script setup lang="ts">
import { ref } from "vue"

import { DangerButton, SettingsSection } from "@/components"
import { defaultBookmarks } from "@/data/bookmarks"
import { defaultSearch } from "@/data/search"
import { defaultThemeConfig, themes as defaultThemes } from "@/data/themes"

import CategoryCheckboxes from "./components/category-checkboxes.vue"
import InputRow from "./components/input-row.vue"
import StatusText from "./components/status-text.vue"
import { applyBackup } from "./utils/apply-backup"
import { type Backup } from "./utils/backup-schema"
import { categories } from "./utils/categories"
import { pickKeys } from "./utils/pick-keys"

const selected = ref<(keyof Backup)[]>([])
const status = ref("")

const defaultBackup = (): Required<Backup> =>
  structuredClone({
    themeConfig: defaultThemeConfig,
    themes: defaultThemes,
    bookmarks: defaultBookmarks,
    search: defaultSearch,
  })

const reset = () => {
  const backup = pickKeys(defaultBackup(), selected.value)
  applyBackup(backup)
  status.value = `Reset ${categories.getIncludedList(backup)} to defaults.`
}
</script>

<template>
  <SettingsSection title="Reset">
    <template v-slot:description>
      Restore the selected settings to their defaults. Hold the button to
      confirm, this cannot be undone.
    </template>

    <CategoryCheckboxes v-model="selected" />

    <InputRow>
      <DangerButton
        icon="shredder"
        success-label="Data was reset"
        :disabled="selected.length === 0"
        @confirm="reset"
      >
        Hold to reset
      </DangerButton>
    </InputRow>

    <StatusText :status="status" />
  </SettingsSection>
</template>

<style scoped></style>
