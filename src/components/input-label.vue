<script setup lang="ts">
import VisuallyHidden from "./visually-hidden.vue"

export interface InputLabelProps {
  label: string
  hideLabel?: boolean
}
defineProps<InputLabelProps>()
</script>

<template>
  <label class="input-label">
    <VisuallyHidden v-if="hideLabel">{{ label }}</VisuallyHidden>
    <span v-else class="label">{{ label }}</span>

    <slot />
  </label>
</template>

<style scoped>
.input-label {
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: 0.5rem;
}

.label {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-text-muted);
}
</style>
