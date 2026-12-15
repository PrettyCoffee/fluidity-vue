<script setup lang="ts">
export interface InputColorProps {
  placeholder?: string
}
defineProps<InputColorProps>()

const value = defineModel<string>({ default: "" })
</script>

<template>
  <div class="color-input">
    <input type="color" v-model="value" />
    <input type="text" v-model="value" :placeholder="placeholder" />
  </div>
</template>

<style scoped>
.color-input {
  display: inline-flex;
  align-items: center;
  width: 100%;
  height: 2.5rem;
  padding-left: 0.5rem;
  border: 1px solid var(--color-stroke-muted);
  border-radius: 0.5rem;

  &:hover {
    border-color: var(--color-stroke);
  }

  &:has(input[type="text"]:focus-visible) {
    border-color: var(--color-accent1);
  }
}

input[type="color"] {
  flex-shrink: 0;
  height: 1.5rem;
  width: 1.5rem;
  border-radius: 0.25rem;
  border: 1px solid var(--color-text-muted);
  cursor: pointer;

  &::-webkit-color-swatch-wrapper {
    padding: 0;
  }
  &::-webkit-color-swatch {
    border: none;
  }
  &::-moz-color-swatch {
    border: none;
  }

  &:hover {
    border-color: var(--color-stroke);
  }

  &:focus-visible {
    outline: 2px solid var(--color-accent1);
    outline-offset: 2px;
    border-color: var(--color-accent1);
  }
}
input[type="text"] {
  flex: 1;
  height: 100%;
  min-width: 0;
  padding: 0 0.5rem;
  color: var(--color-text);
  outline: none;

  &::placeholder {
    color: var(--color-text-muted);
  }
}
</style>
