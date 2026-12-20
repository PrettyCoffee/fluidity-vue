<script setup lang="ts">
import InputLabelInline from "./input-label-inline.vue"

interface InputSwitchProps {
  label: string
}
defineProps<InputSwitchProps>()

const checked = defineModel<boolean>({ default: false })
</script>

<template>
  <InputLabelInline :label="label">
    <input type="checkbox" role="switch" v-model="checked" />
  </InputLabelInline>
</template>

<style scoped>
input {
  flex-shrink: 0;
  position: relative;
  width: 2.5rem;
  height: 1.5rem;
  appearance: none;
  cursor: pointer;
  border: 2px solid var(--color-stroke-muted);
  border-radius: 1rem;

  &::before {
    content: "";
    position: absolute;
    inset: 0.125rem;
    width: 1rem;
    height: 1rem;
    border-radius: 50%;
    background: var(--color-text-muted);
  }

  &:checked {
    border-color: var(--color-accent1);
    background: color-mix(in srgb, var(--color-accent1) 20%, transparent);

    &::before {
      translate: 1rem;
      background: var(--color-accent1);
    }
  }

  &:focus-visible {
    outline: none;
  }

  @media (prefers-reduced-motion: no-preference) {
    &::before {
      transition: translate 150ms ease-out;
    }
  }
}
</style>
