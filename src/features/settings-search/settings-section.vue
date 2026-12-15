<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<template>
  <section>
    <h2>{{ title }}</h2>

    <p class="description">
      <slot name="description" />
    </p>

    <slot />
  </section>
</template>

<style scoped>
section {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

h2 {
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1;
}

.description {
  color: var(--color-text-gentle);

  & :deep(code) {
    color: var(--color-text);
  }
}
</style>
