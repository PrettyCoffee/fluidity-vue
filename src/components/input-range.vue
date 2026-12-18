<script setup lang="ts">
export interface InputRangeProps {
  min: number
  max: number
  step: number
}
defineProps<InputRangeProps>()

const value = defineModel<number>({ default: 0 })
</script>

<template>
  <input type="range" v-model.number="value" :min :max :step />
</template>

<style scoped>
input {
  flex: 1;
  min-width: 0;
  height: 2.5rem;
  appearance: none;
  cursor: pointer;
  background: transparent;

  &::-webkit-slider-runnable-track {
    height: 3px;
    border-radius: 1rem;
    background: var(--color-stroke-muted);
  }
  &::-moz-range-track {
    height: 3px;
    border-radius: 1rem;
    background: var(--color-stroke-muted);
  }

  &::-webkit-slider-thumb {
    appearance: none;
    width: 1rem;
    height: 1rem;
    margin-top: -0.375rem;
    border: 3px solid var(--color-stroke-muted);
    border-radius: 50%;
    background: var(--color-background);
  }
  &::-moz-range-thumb {
    width: 1rem;
    height: 1rem;
    border: none;
    border: 3px solid var(--color-stroke-muted);
    border-radius: 50%;
    background: var(--color-background);
  }

  &:hover {
    &::-webkit-slider-thumb {
      border-color: var(--color-stroke);
    }
    &::-moz-range-thumb {
      border-color: var(--color-stroke);
    }
  }

  &:active,
  &:focus-visible {
    outline: none;
    &::-webkit-slider-thumb {
      border-color: var(--color-accent1);
    }
    &::-moz-range-thumb {
      border-color: var(--color-accent1);
    }
  }
}
</style>
