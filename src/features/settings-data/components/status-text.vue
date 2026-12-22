<script setup lang="ts">
defineProps<{ status?: string }>()
</script>

<template>
  <p v-if="status" role="status">{{ status }}</p>
</template>

<style scoped>
p[role="status"] {
  margin-top: 1rem;
  color: var(--color-text-muted);
}
</style>
