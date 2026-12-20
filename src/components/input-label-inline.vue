<script setup lang="ts">
interface InputLabelInlineProps {
  label: string
}
defineProps<InputLabelInlineProps>()
</script>

<template>
  <label>
    <slot />
    <span>{{ label }}</span>
  </label>
</template>

<style scoped>
label {
  height: 2.5rem;
  padding: 0 0.75rem 0 0.5rem;

  display: inline-flex;
  align-items: center;
  gap: 0.75rem;

  border-radius: 0.5rem;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: var(--color-background-hover);
    &:deep(input:not(:checked)) {
      border-color: var(--color-stroke);
    }
  }
  &:active {
    background: var(--color-background-press);
  }
  &:has(input:focus-visible) {
    outline: 2px solid var(--color-accent1);
    outline-offset: 2px;
    &:deep(input) {
      outline: none;
    }
  }
}
</style>
