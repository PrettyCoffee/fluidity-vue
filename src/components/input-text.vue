<script setup lang="ts">
const value = defineModel<string>({ default: "" })
</script>

<template>
  <input v-model="value" />
</template>

<style scoped>
input {
  width: 100%;
  height: 2.5rem;
  padding: 0rem 0.75rem;
  border: 1px solid var(--color-stroke-muted);

  border-radius: 0.5rem;
  color: var(--color-text);

  &::placeholder {
    color: var(--color-text-muted);
  }

  &:hover {
    border-color: var(--color-stroke);
  }

  &:focus-visible {
    border-color: var(--color-accent1);
    outline: none;
  }
}
</style>
