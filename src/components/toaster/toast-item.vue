<script setup lang="ts">
import { computed, useTemplateRef, onMounted, onBeforeUnmount } from "vue"

import IconButton from "../icon-button.vue"
import SvgIcon, { type SvgIconProps } from "../icons/svg-icon.vue"
import { type Toast, closeToast } from "./toast-store"

const root = useTemplateRef("root")
const props = defineProps<Toast>()

if (props.duration) {
  window.setTimeout(() => closeToast(props.id), props.duration)
}

const icons = {
  error: "badge-x",
  warn: "badge-warn",
  success: "badge-check",
} satisfies Record<Toast["status"], SvgIconProps["name"]>
const icon = computed(() => icons[props.status])

const update = () => {
  const element = root.value
  const parent = element?.parentElement
  if (!element || !parent) return
  const { height } = element.getBoundingClientRect()
  if (height) {
    element.style.setProperty("--height", height + "px")
    parent.style.setProperty("--height", height + "px")
  }
}
onMounted(update)
onBeforeUnmount(update)
</script>

<template>
  <div ref="root" class="toast-item">
    <div class="toast-icon">
      <SvgIcon :name="icon" size="1.25rem" />
    </div>
    <div class="toast-title">
      {{ title }}
    </div>
    <div class="toast-icon">
      <IconButton
        icon="xmark"
        label="Close toast"
        no-glitch
        size="sm"
        @click="closeToast(id)"
      />
    </div>
    <div
      v-if="duration"
      class="timer-bar"
      :style="{ '--duration': duration }"
    />
  </div>
</template>

<style scoped>
.toast-item {
  position: relative;
  display: flex;
  background: var(--color-background);
  border: 2px solid var(--color-stroke);

  border-radius: 0.75rem;
  --shadow: drop-shadow(
    -0.2rem 0.125rem 0 color-mix(in srgb, var(--color-stroke) 50%, transparent)
  );
  filter: var(--shadow) var(--shadow) var(--shadow);

  &:has(.timer-bar) {
    padding-bottom: 0.25rem;
  }
}

.toast-icon {
  height: 2.5rem;
  width: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.toast-title {
  flex: 1;
  margin-top: 0.475rem;
  margin-bottom: 0.475rem;
  font-weight: 600;
}

.toast-close {
  margin: 0.25rem;
}

.timer-bar {
  position: absolute;
  left: 0.75rem;
  right: 0.75rem;
  bottom: 0.375rem;
  height: 0.125rem;
  background: var(--color-stroke);
  border-radius: 50vh;

  transition: scale calc(var(--duration) * 1ms) linear;
  scale: 0 1;
  transform-origin: left center;
  @starting-style {
    scale: 1 1;
  }
}
</style>
