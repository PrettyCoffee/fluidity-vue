<script setup lang="ts">
import { type Theme } from "@/data/themes"

defineProps<{
  theme: Theme
  tilt?: { x: number; y: number }
}>()
</script>

<template>
  <div
    class="theme-preview"
    role="img"
    :aria-label="`${theme.name} Theme preview`"
    inert
    :style="{
      '--background': theme.colors.bg,
      '--text': theme.colors.fg,
      '--stroke': `color-mix(in srgb, ${theme.colors.fg}, transparent)`,
      '--accent1': theme.colors.accent1,
      '--accent2': theme.colors.accent2,
      '--tilt-x': tilt?.x ?? 0.66,
      '--tilt-y': tilt?.y ?? -0.33,
    }"
  >
    <div class="content">
      <img alt="" :src="theme.image" />
      <div class="tube-group">
        <div class="tube open" />
        <div class="bookmarks">
          <span />
          <span />
          <span />
        </div>
        <div class="tube" />
        <div class="tube" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.theme-preview {
  container-type: size;
  aspect-ratio: 16 / 10;
  overflow: hidden;
}

.content {
  height: 100%;
  padding: 0 10cqw;

  display: flex;
  align-items: center;
  gap: 7.5cqw;

  background: var(--background);

  & > * {
    height: 50cqh;
  }
}

img {
  aspect-ratio: 1;
  object-fit: cover;
  border: 2px solid var(--accent2);
  border-radius: 2cqw;

  --shadow: drop-shadow(
    calc(var(--tilt-x) * -1cqw) calc(var(--tilt-y) * -1cqw) 0
      color-mix(in srgb, var(--accent2) 40%, transparent)
  );
  filter: var(--shadow) var(--shadow) var(--shadow) var(--shadow) var(--shadow);

  transform: perspective(60rem) rotateY(calc(var(--tilt-x) * 15deg))
    rotateX(calc(var(--tilt-y) * -15deg)) translateX(calc(var(--tilt-x) * 4cqw))
    translateY(calc(var(--tilt-y) * 4cqw));
}

.tube-group {
  flex: 1;
  display: flex;
  gap: 1cqw;
}

.tube {
  width: 5cqw;
  border: 2px solid var(--accent1);
  border-radius: 2cqw;

  &.open {
    background: linear-gradient(var(--background) 5cqw, var(--accent1) 0);
  }
}

.bookmarks {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2cqw;
  margin-left: -1cqw;

  span {
    height: 3cqw;
    border-bottom: 3px solid var(--accent1);
    background: linear-gradient(var(--text), var(--text)) no-repeat left 2cqw
      top 0 / 75% 1cqw;

    &:nth-child(1) {
      width: 90%;
    }
    &:nth-child(2) {
      width: 60%;
    }
    &:nth-child(3) {
      width: 75%;
    }
  }
}

.search {
  border-bottom: 2px solid var(--stroke);
  margin: 0 10cqw 5cqw 10cqw;
}
</style>
