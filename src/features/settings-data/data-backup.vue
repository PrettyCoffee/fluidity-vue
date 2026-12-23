<script setup lang="ts">
import { ref } from "vue"

import { SettingsSection, TextButton, InputFile, addToast } from "@/components"
import { useUserConfigStore } from "@/stores/user-config"

import CategoryCheckboxes from "./components/category-checkboxes.vue"
import InputRow from "./components/input-row.vue"
import { applyBackup } from "./utils/apply-backup"
import { categories } from "./utils/categories"
import { download } from "./utils/download"
import { parseBackup } from "./utils/parse-backup"
import { pickKeys } from "./utils/pick-keys"

const userConfig = useUserConfigStore()

const selected = ref([...categories.keys])

const exportBackup = () => {
  const backup = pickKeys(userConfig.$state, selected.value)
  download(`fluidity-${new Date().toISOString().slice(0, 10)}.json`, backup)
}

const importBackup = (content: string) => {
  const backup = parseBackup(content, selected.value)
  if (!backup) {
    addToast({
      status: "warn",
      title: "This is not a valid backup.",
    })
    return
  }
  if (Object.keys(backup).length === 0) {
    addToast({
      status: "warn",
      title: "The backup contains none of the selected settings.",
    })
    return
  }

  applyBackup(backup)
  addToast({
    status: "success",
    title: `Imported ${categories.getIncludedList(backup)}.`,
  })
}
</script>

<template>
  <SettingsSection title="Backup">
    <template v-slot:description>
      Export and import your settings to share them or create backups. Deselect
      categories if you only want to export or import specific parts.
    </template>

    <CategoryCheckboxes v-model="selected" />

    <InputRow>
      <InputFile
        label="Select backup"
        accept=".json,application/json"
        :disabled="selected.length === 0"
        @change="importBackup"
      />

      <TextButton
        type="button"
        icon="download"
        no-glitch
        :disabled="selected.length === 0"
        @click="exportBackup"
      >
        Create backup
      </TextButton>
    </InputRow>
  </SettingsSection>
</template>

<style scoped></style>
