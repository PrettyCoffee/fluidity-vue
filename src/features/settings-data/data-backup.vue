<script setup lang="ts">
import { ref } from "vue"

import { SettingsSection, TextButton, InputFile } from "@/components"
import { useUserConfigStore } from "@/stores/user-config"

import CategoryCheckboxes from "./components/category-checkboxes.vue"
import InputRow from "./components/input-row.vue"
import StatusText from "./components/status-text.vue"
import { applyBackup } from "./utils/apply-backup"
import { categories } from "./utils/categories"
import { download } from "./utils/download"
import { parseBackup } from "./utils/parse-backup"
import { pickKeys } from "./utils/pick-keys"

const userConfig = useUserConfigStore()

const selected = ref([...categories.keys])
const status = ref("")

const exportBackup = () => {
  const backup = pickKeys(userConfig.$state, selected.value)
  download(`fluidity-${new Date().toISOString().slice(0, 10)}.json`, backup)
}

const importBackup = (content: string) => {
  const backup = parseBackup(content, selected.value)
  if (!backup) {
    status.value = "This is not a valid backup."
    return
  }
  if (Object.keys(backup).length === 0) {
    status.value = "The backup contains none of the selected settings."
    return
  }
  applyBackup(backup)
  status.value = `Imported ${categories.getIncludedList(backup)}.`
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

    <StatusText :status="status" />
  </SettingsSection>
</template>

<style scoped></style>
