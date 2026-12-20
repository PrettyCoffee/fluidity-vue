<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue"

import { randomBetween } from "@/utils/random-between"

interface GlitchEffectProps {
  disabled?: boolean
  type?: "hover" | "infinite" | "random"
}
const props = withDefaults(defineProps<GlitchEffectProps>(), { type: "hover" })

defineSlots<{
  default: () => unknown
}>()

const glitching = ref(false)
let timeout: ReturnType<typeof setTimeout> | undefined

const scheduleGlitch = () => {
  const delay = randomBetween(1000, 3000)
  const duration = randomBetween(300, 600)

  timeout = setTimeout(() => {
    glitching.value = true
    timeout = setTimeout(() => {
      glitching.value = false
      scheduleGlitch()
    }, duration)
  }, delay)
}

onMounted(() => {
  if (props.type === "random") scheduleGlitch()
})
onBeforeUnmount(() => clearTimeout(timeout))
</script>

<template>
  <slot v-if="disabled" />
  <span
    v-else
    :class="['glitch-effect', type]"
    :data-glitching="type === 'infinite' || glitching || undefined"
  >
    <span class="glitch-main"><slot /></span>
    <span class="glitch-a" inert aria-hidden="true"><slot /></span>
    <span class="glitch-b" inert aria-hidden="true"><slot /></span>
  </span>
</template>

<style scoped>
.glitch-effect {
  display: inline-grid;

  > * {
    grid-area: 1 / 1;
    display: inline-flex;
    align-items: center;
    gap: inherit;
  }
}

.glitch-a,
.glitch-b {
  visibility: hidden;
  pointer-events: none;
  user-select: none;
}

.glitch-a {
  color: var(--color-accent1);
}

.glitch-b {
  color: var(--color-accent2);
}

:is(:hover, :focus-visible) > .glitch-effect.hover,
.glitch-effect[data-glitching] {
  @media (prefers-reduced-motion: no-preference) {
    .glitch-main {
      animation: glitch-shake 300ms steps(1) infinite;
    }

    .glitch-a {
      visibility: visible;
      animation: glitch-a 400ms steps(1) infinite;
    }

    .glitch-b {
      visibility: visible;
      animation: glitch-b 500ms steps(1) infinite reverse;
    }
  }
}

@keyframes glitch-shake {
  0% {
    transform: translate(0);
  }
  20% {
    transform: translate(-1px, 0.5px) skewX(-4deg);
  }
  40% {
    transform: translate(1px, -0.5px);
  }
  60% {
    transform: translate(-0.5px, -0.5px) skewX(3deg);
  }
  80% {
    transform: translate(0.5px, 1px);
  }
}

@keyframes glitch-a {
  0% {
    clip-path: inset(5% 0 70% 0);
    transform: translate(-3px, -1px);
  }
  12% {
    clip-path: inset(60% 0 15% 0);
    transform: translate(3.5px, 0.5px) skewX(5deg);
  }
  25% {
    clip-path: inset(25% 0 50% 0);
    transform: translate(-4px, 0);
  }
  37% {
    clip-path: inset(85% 0 0 0);
    transform: translate(2.5px, -1px);
  }
  50% {
    clip-path: inset(40% 0 35% 0);
    transform: translate(-2px, 1px) skewX(-6deg);
  }
  62% {
    clip-path: inset(0 0 85% 0);
    transform: translate(4px, 0);
  }
  75% {
    clip-path: inset(70% 0 5% 0);
    transform: translate(-3.5px, 0.5px);
  }
  87% {
    clip-path: inset(15% 0 60% 0);
    transform: translate(3px, -0.5px) skewX(4deg);
  }
}

@keyframes glitch-b {
  0% {
    clip-path: inset(75% 0 2% 0);
    transform: translate(3px, 1px);
  }
  14% {
    clip-path: inset(10% 0 65% 0);
    transform: translate(-3.5px, -0.5px) skewX(-5deg);
  }
  28% {
    clip-path: inset(50% 0 25% 0);
    transform: translate(4px, 0);
  }
  42% {
    clip-path: inset(0 0 90% 0);
    transform: translate(-2.5px, 1px);
  }
  57% {
    clip-path: inset(30% 0 40% 0);
    transform: translate(2px, -1px) skewX(6deg);
  }
  71% {
    clip-path: inset(88% 0 0 0);
    transform: translate(-4px, 0);
  }
  85% {
    clip-path: inset(20% 0 55% 0);
    transform: translate(3.5px, 0.5px) skewX(-3deg);
  }
}
</style>
