<script setup lang="ts">
import { computed, useTemplateRef } from "vue"

import { useUserConfigStore } from "@/stores/user-config"

import { usePointerPosition } from "./use-pointer-position"

const store = useUserConfigStore()

const root = useTemplateRef<HTMLElement>("root")

const pointer = usePointerPosition(position => {
  const rect = root.value?.getBoundingClientRect()
  if (!rect)
    return {
      x: position.x / window.innerWidth,
      y: position.y / window.innerHeight,
    }

  const imgCenterX = rect.x + rect.width / 2
  const imgCenterY = rect.y + rect.height / 2
  return {
    x: ((position.x - imgCenterX) / window.innerWidth) * 2,
    y: ((position.y - imgCenterY) / window.innerHeight) * 2,
  }
})

const tilt = computed(() => {
  const { followCursor, x, y } = store.themeConfig.tilt
  if (!followCursor) return { x, y }
  return { x: pointer.x ?? x, y: pointer.y ?? y }
})
</script>

<template>
  <div ref="root" class="image-layout">
    <img
      alt=""
      :src="store.currentTheme.image"
      :style="{
        '--pointer-x': tilt.x,
        '--pointer-y': tilt.y,
      }"
    />
  </div>
</template>

<style scoped>
.image-layout {
  height: 100%;
  max-height: 25rem;
  aspect-ratio: 1;
}

/* Registering css vars allows easing the tilting and shadow offset */
@property --pointer-x {
  syntax: "<number>";
  inherits: true;
  initial-value: 0;
}
@property --pointer-y {
  syntax: "<number>";
  inherits: true;
  initial-value: 0;
}

img {
  user-select: none;
  height: 100%;
  width: 100%;
  border-radius: 1rem;
  object-fit: cover;
  border: 3px solid var(--color-accent2);
  background: var(--color-accent2);

  --shadow-color: color-mix(in srgb, var(--color-accent2) 40%, transparent);
  --shadow: drop-shadow(
    calc(var(--pointer-x) * -0.5rem) calc(var(--pointer-y) * -0.5rem) 0
      var(--shadow-color)
  );
  filter: var(--shadow) var(--shadow) var(--shadow) var(--shadow) var(--shadow)
    var(--shadow);

  @media (prefers-reduced-motion: no-preference) {
    transform: perspective(60rem) rotateY(calc(var(--pointer-x) * 15deg))
      rotateX(calc(var(--pointer-y) * -15deg))
      translateX(calc(var(--pointer-x) * 3rem))
      translateY(calc(var(--pointer-y) * 3rem));

    transition:
      --pointer-x 500ms ease-out,
      --pointer-y 500ms ease-out;
  }
}
</style>
