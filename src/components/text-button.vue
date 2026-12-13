<script setup lang="ts">
import SvgIcon, { type SvgIconProps } from "./icons/svg-icon.vue"

export interface TextButtonProps {
  type?: "reset" | "submit" | "button"
  icon?: SvgIconProps["name"]
}
defineProps<TextButtonProps>()

defineSlots<{
  default?: () => unknown
}>()
</script>

<template>
  <button class="text-button" :type="type">
    <SvgIcon v-if="icon" :name="icon" size="1.25rem" />
    <slot />
  </button>
</template>

<style scoped>
.text-button {
  height: 2.5rem;
  padding: 0 0.75rem;
  flex-shrink: 0;

  display: flex;
  align-items: center;
  gap: 0.5rem;

  border-radius: 0.5rem;
  font-weight: 600;
  white-space: nowrap;
  color: var(--color-text);

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  &:hover:not(:disabled) {
    border-color: var(--color-stroke);
    background: var(--color-background-hover);
  }

  &:active:not(:disabled) {
    background: var(--color-background-press);
  }

  &:focus-visible {
    border-color: var(--color-stroke);
    outline: 2px solid var(--color-accent1);
  }
}
</style>
