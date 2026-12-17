<script setup lang="ts">
import { computed, ref } from "vue"

import { IconButton, InputText } from "@/components"
import { searchQueryToken } from "@/data/search"

interface EntryFormProps {
  subject: string
  namePlaceholder: string
  urlPlaceholder: string
  requireQueryToken?: boolean
}
const props = defineProps<EntryFormProps>()

const entries = defineModel<Record<string, string>>("entries", {
  required: true,
})

const name = ref("")
const url = ref("")

const canAdd = computed(() => {
  const trimmedName = name.value.trim()
  const trimmedUrl = url.value.trim()
  return (
    !!trimmedName &&
    !(trimmedName in entries.value) &&
    !!trimmedUrl &&
    (!props.requireQueryToken || trimmedUrl.includes(searchQueryToken))
  )
})

const add = () => {
  if (!canAdd.value) return
  entries.value = {
    ...entries.value,
    [name.value.trim()]: url.value.trim(),
  }
  name.value = ""
  url.value = ""
}
</script>

<template>
  <form class="entry-form" @submit.prevent="add">
    <InputText v-model="name" :placeholder="props.namePlaceholder" />
    <InputText v-model="url" type="url" :placeholder="props.urlPlaceholder" />
    <IconButton
      type="submit"
      icon="plus"
      no-glitch
      :label="`Add ${props.subject}`"
      :disabled="!canAdd"
    />
  </form>
</template>

<style scoped>
.entry-form {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr) auto;
  gap: 0.5rem;
  margin-bottom: 1rem;
}
</style>
