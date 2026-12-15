<script setup lang="ts">
import GlitchEffect from "./glitch-effect.vue"

export interface TextLinkProps {
  href: string
  label: string
}

defineProps<TextLinkProps>()
</script>

<template>
  <a class="text-link" :href="href">
    <GlitchEffect>{{ label }}</GlitchEffect>
  </a>
</template>

<style scoped>
.text-link {
  display: inline-block;
  color: var(--color-text);
  font-weight: 500;
  text-decoration: none;

  /* Without the glitch, the accent color is the only hover feedback */
  @media (prefers-reduced-motion: reduce) {
    &:hover,
    &:focus-visible {
      color: var(--color-accent1);
    }
  }
}
</style>
