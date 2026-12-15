<script setup lang="ts">
import { computed } from "vue"

import {
  GlitchEffect,
  SvgIcon,
  type SvgIconProps,
  VisuallyHidden,
} from "@/components"
import { searchEngines } from "@/data/search"
import { useUserConfigStore } from "@/stores/user-config"

const userConfig = useUserConfigStore()

const getNextEngine = (current: string, direction = 1) => {
  const engines = Object.keys(searchEngines)
  const currentIndex = engines.indexOf(current)
  if (currentIndex === -1) return undefined
  const newIndex = (currentIndex + engines.length + direction) % engines.length
  return engines[newIndex]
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
    v-if="iconName !== 'search'"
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
      <SvgIcon :name="iconName" size="2.5rem" />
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
