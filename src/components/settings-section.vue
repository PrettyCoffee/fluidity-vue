<script setup lang="ts">
defineProps<{ title: string; contentBleed?: boolean }>()
const slots = defineSlots<{ default: null; description: null }>()
</script>

<template>
  <section>
    <h2 class="centered">{{ title }}</h2>

    <p class="centered" v-if="slots.description">
      <slot name="description" />
    </p>

    <div :class="{ centered: !contentBleed }">
      <slot />
    </div>
  </section>
</template>

<style scoped>
section {
  display: flex;
  flex-direction: column;
  gap: 1rem;

  &:not(:first-of-type) {
    margin-top: 3rem;
  }
}

h2 {
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1;
}

.centered,
:deep(.centered) {
  max-width: 50rem;
  width: 100%;
  margin: auto;
}

p {
  color: var(--color-text-gentle);

  & :deep(code) {
    color: var(--color-text);
  }
}
</style>
