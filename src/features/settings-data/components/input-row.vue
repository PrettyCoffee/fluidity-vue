<script setup lang="ts"></script>

<template>
  <div class="row">
    <slot />
  </div>
</template>

<style scoped>
.row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;

  &:has(+ .row) {
    margin-bottom: 1rem;
  }
}
</style>
