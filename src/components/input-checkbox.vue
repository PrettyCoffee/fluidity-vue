<script setup lang="ts">
import InputLabelInline from "./input-label-inline.vue"

interface InputCheckboxProps {
  label: string
}
defineProps<InputCheckboxProps>()

const checked = defineModel<boolean>({ default: false })
</script>

<template>
  <InputLabelInline :label="label">
    <input type="checkbox" v-model="checked" />
  </InputLabelInline>
</template>

<style scoped>
input {
  flex-shrink: 0;
  position: relative;
  width: 1.5rem;
  height: 1.5rem;
  appearance: none;
  cursor: pointer;
  border: 2px solid var(--color-stroke-muted);
  border-radius: 0.5rem;

  &:focus-visible {
    outline: none;
  }

  &:checked {
    border-color: var(--color-accent1);
    background: color-mix(in srgb, var(--color-text) 20%, transparent);

    &::before {
      content: "";
      position: absolute;
      inset: 0 0 0 0;
      background-color: var(--color-text);
      mask: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>')
        center / 1rem no-repeat;
    }
  }
}
</style>
