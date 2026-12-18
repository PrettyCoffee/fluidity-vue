<script setup lang="ts">
import { computed, ref, watchEffect } from "vue"

import { InputText, InputLabel, IconButton, InputColor } from "@/components"
import { type Colors, type Theme, type ThemeConfig } from "@/data/themes"

import ThemePreview from "./theme-preview.vue"

const props = defineProps<{
  themeConfig: ThemeConfig
  currentTheme: Theme
  themes: Theme[]
}>()

const emit = defineEmits<{
  addTheme: [theme: Theme]
  editTheme: [theme: Theme]
}>()

const name = ref(props.currentTheme.name)
const image = ref(props.currentTheme.image)
const colors = ref(props.currentTheme.colors)

const discardChanges = () => {
  name.value = props.currentTheme.name
  image.value = props.currentTheme.image
  colors.value = props.currentTheme.colors
}
watchEffect(discardChanges)

const themeExists = computed(() =>
  props.themes.some(theme => theme.name === name.value),
)

const themeChanged = computed(
  () =>
    props.currentTheme.name !== name.value ||
    props.currentTheme.image !== image.value ||
    props.currentTheme.colors.bg !== colors.value.bg ||
    props.currentTheme.colors.fg !== colors.value.fg ||
    props.currentTheme.colors.accent1 !== colors.value.accent1 ||
    props.currentTheme.colors.accent2 !== colors.value.accent2,
)

const colorLabels: Record<keyof Colors, string> = {
  bg: "Background",
  fg: "Text & Border",
  accent1: "Accent 1",
  accent2: "Accent 2",
}
const colorKeys = Object.keys(colorLabels) as (keyof Colors)[]

const editColor = (key: keyof Colors, value: string) => {
  colors.value = { ...colors.value, [key]: value }
}
</script>

<template>
  <div class="theme-editor">
    <ThemePreview
      class="theme-preview"
      :theme="{ name, image, colors }"
      :tilt="themeConfig.tilt"
    />

    <div class="input-row">
      <InputLabel label="Name" style="flex: 1">
        <InputText v-model="name" />
      </InputLabel>

      <InputLabel label="Image URL" style="flex: 2">
        <InputText type="url" v-model="image" />
      </InputLabel>

      <div>
        <IconButton
          icon="undo"
          label="Discard changes"
          no-glitch
          :disabled="!themeChanged"
          @click="discardChanges"
        />
        <IconButton
          v-if="themeExists"
          icon="save"
          label="Save theme"
          no-glitch
          :disabled="!themeChanged"
          @click="emit('editTheme', { name, image, colors })"
        />
        <IconButton
          v-if="!themeExists"
          icon="plus"
          label="Add theme"
          no-glitch
          @click="emit('addTheme', { name, image, colors })"
        />
      </div>
    </div>

    <div class="input-row">
      <InputLabel v-for="key in colorKeys" :key="key" :label="colorLabels[key]">
        <InputColor
          :model-value="colors[key]"
          @update:model-value="editColor(key, $event)"
        />
      </InputLabel>
    </div>
  </div>
</template>

<style scoped>
.theme-editor {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.theme-preview {
  border: 2px solid var(--color-stroke-muted);
  border-radius: 1rem;
  height: 15rem;
  margin-bottom: 3rem;
}

.input-row {
  width: 100%;
  margin-bottom: 1rem;

  display: flex;
  align-items: end;
  flex-wrap: wrap;
  gap: 0.5rem;

  & > input,
  & > *:has(input) {
    flex: 1 1 10rem;
    min-width: 10rem;
  }
}
</style>
