<script setup lang="ts">
import VisuallyHidden from "./visually-hidden.vue"

export interface InputLabelProps {
  label: string
  hideLabel?: boolean
  displayValue?: string
}
defineProps<InputLabelProps>()
</script>

<template>
  <label class="input-label">
    <VisuallyHidden v-if="hideLabel">{{ label }}</VisuallyHidden>
    <span v-else class="label">{{ label }}</span>
    <span v-if="displayValue" class="display-value">{{ displayValue }}</span>

    <slot />
  </label>
</template>

<style scoped>
.input-label {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: 0.5rem;
}

.label,
.display-value {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-text-muted);
}

.display-value {
  position: absolute;
  top: 0;
  right: 0;
}
</style>
