<script setup lang="ts">
import { computed } from "vue"

import { IconButton } from "@/components"
import { type Theme, type ThemeConfig } from "@/data/themes"

import ThemePreview from "./theme-preview.vue"

const props = defineProps<{
  themeConfig: ThemeConfig
  themes: Theme[]
}>()

const emit = defineEmits<{
  selectTheme: [name: string]
  deleteTheme: [name: string]
}>()

const handleChecked = ({ currentTarget }: Event) => {
  if (!(currentTarget instanceof HTMLInputElement)) return
  if (currentTarget.checked) {
    emit("selectTheme", currentTarget.value)
  }
}

const sortedThemes = computed(() =>
  props.themes.toSorted((a, b) => a.name.localeCompare(b.name)),
)
</script>

<template>
  <ul class="theme-picker">
    <li v-for="theme in sortedThemes" :key="theme.name" class="theme-item">
      <label class="theme-option">
        <input
          type="radio"
          name="theme-option"
          :value="theme.name"
          :checked="themeConfig.current === theme.name"
          @change="handleChecked"
        />

        <ThemePreview :theme="theme" :tilt="themeConfig.tilt" />

        <div class="theme-name">{{ theme.name }}</div>
      </label>
      <div class="delete-theme" v-if="themes.length > 1">
        <IconButton
          size="sm"
          icon="trash"
          no-glitch
          :label="`Delete theme '${theme.name}'`"
          @click="emit('deleteTheme', theme.name)"
        />
      </div>
    </li>
  </ul>
</template>

<style scoped>
.theme-picker {
  display: flex;
  width: 100%;
  gap: 1rem;
  max-width: max-content;
  margin: 0 auto;
}

.theme-item {
  position: relative;
  border: 2px solid var(--color-stroke-muted);
  border-radius: 0.5rem;
  overflow: hidden;
  flex-shrink: 0;

  &:has(input:checked) {
    border-color: var(--color-accent1);
    opacity: 1;
  }
  &:has(input:focus-visible) {
    outline: 2px solid var(--color-accent1);
    outline-offset: 2px;
  }
}

.delete-theme {
  position: absolute;
  top: 0;
  right: 0;

  border-radius: 0 0 0 0.5rem;
  border-bottom: 2px solid
    color-mix(in srgb, var(--color-stroke-muted), transparent);
  border-left: 2px solid
    color-mix(in srgb, var(--color-stroke-muted), transparent);
  background-color: color-mix(in srgb, var(--color-background), transparent);

  button {
    border-radius: 0;
  }
}

.theme-name {
  position: absolute;
  top: 0;
  left: 0;
  padding: 0.125rem 0.5rem;
  white-space: nowrap;

  border-bottom: 2px solid
    color-mix(in srgb, var(--color-stroke-muted), transparent);
  border-right: 2px solid
    color-mix(in srgb, var(--color-stroke-muted), transparent);
  border-bottom-right-radius: 0.5rem;

  font-weight: 600;
  font-size: 0.875rem;
  background-color: color-mix(in srgb, var(--color-background), transparent);
}

.theme-option {
  position: relative;
  cursor: pointer;

  input + * {
    height: 10rem;
  }

  &:not(:hover, :focus-within) {
    opacity: 0.7;
  }

  input {
    position: absolute;
    opacity: 0;
  }
}
</style>
