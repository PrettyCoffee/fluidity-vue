<script setup lang="ts">
import { computed } from "vue"

import {
  GlitchEffect,
  SvgIcon,
  type SvgIconProps,
  VisuallyHidden,
} from "@/components"
import { useUserConfigStore } from "@/stores/user-config"

const userConfig = useUserConfigStore()

const engines = computed(() => Object.keys(userConfig.search.engines))

const getNextEngine = (current: string, direction = 1) => {
  const names = engines.value
  const currentIndex = names.indexOf(current)
  if (currentIndex === -1) return undefined
  const newIndex = (currentIndex + names.length + direction) % names.length
  return names[newIndex]
}

const cycleEngine = (direction: 1 | -1) => {
  const next = getNextEngine(userConfig.search.engine, direction)
  if (next) userConfig.setSearch({ engine: next })
}

const icons: Record<string, SvgIconProps["name"]> = {
  Brave: "brave",
  DuckDuckGo: "duckduckgo",
  Ecosia: "ecosia",
  Google: "google",
}
const iconName = computed(() => icons[userConfig.search.engine] ?? "search")
</script>

<template>
  <button
    class="cycle-engine"
    @click="cycleEngine(1)"
    @keydown.arrow-up.prevent="cycleEngine(1)"
    @keydown.arrow-down.prevent="cycleEngine(-1)"
  >
    <VisuallyHidden> Cycle search engine. Current: </VisuallyHidden>
    <div class="tooltip">
      {{ userConfig.search.engine }}
    </div>
    <GlitchEffect>
      <SvgIcon
        :name="iconName"
        :size="iconName === 'search' ? '1.75rem' : '2.5rem'"
      />
    </GlitchEffect>
  </button>
</template>

<style scoped>
button.cycle-engine {
  position: relative;
  height: 3rem;
  width: 3rem;
  flex-shrink: 0;

  display: inline-flex;
  align-items: center;
  justify-content: center;

  border-radius: 1rem;
  outline-offset: 0.25rem;

  &:hover {
    background: var(--color-background-hover);
  }

  &:active {
    background: var(--color-background-press);
  }

  &:not(:hover) .tooltip {
    opacity: 0;
  }
  .tooltip {
    position: absolute;
    pointer-events: none;
    top: 3rem;
    left: 50%;
    transform: translateX(-50%);
  }
}
</style>
