<script setup lang="ts">
export interface InputSwitchProps {
  label: string
}
defineProps<InputSwitchProps>()

const checked = defineModel<boolean>({ default: false })
</script>

<template>
  <label class="input-switch">
    <input type="checkbox" role="switch" v-model="checked" />
    <span>{{ label }}</span>
  </label>
</template>

<style scoped>
.input-switch {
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
  }
  &:active {
    background: var(--color-background-press);
  }
  &:hover input:not(:checked) {
    border-color: var(--color-stroke);
  }
}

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
    outline: 2px solid var(--color-accent1);
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: no-preference) {
    &::before {
      transition: translate 150ms ease-out;
    }
  }
}
</style>
