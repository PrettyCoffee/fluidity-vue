<script setup lang="ts">
import { InputCheckbox } from "@/components"

import { type Backup } from "../utils/backup-schema"
import { categories } from "../utils/categories"
import InputRow from "./input-row.vue"

const selected = defineModel<(keyof Backup)[]>({ required: true })

const toggle = (category: keyof Backup, checked: boolean) => {
  selected.value = categories.keys.filter(entry =>
    entry === category ? checked : selected.value.includes(entry),
  )
}
</script>

<template>
  <InputRow>
    <InputCheckbox
      v-for="category in categories.keys"
      :key="category"
      :label="categories.getLabel(category)"
      :model-value="selected.includes(category)"
      @update:model-value="toggle(category, $event)"
    />
  </InputRow>
</template>

<style scoped></style>
