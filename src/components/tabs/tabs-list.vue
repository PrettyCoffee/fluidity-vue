<script setup lang="ts">
import { useTemplateRef } from "vue"

import { clamp } from "@/utils/clamp"

defineSlots<{
  default?: () => unknown
}>()

const root = useTemplateRef<HTMLElement>("root")

const getTabElements = () => [
  ...(root.value?.querySelectorAll<HTMLElement>('[role="tab"]') ?? []),
]

const focusNextTab = (change: number) => {
  const tabs = getTabElements()
  const activeIndex = tabs.findIndex(tab => tab === document.activeElement)
  if (activeIndex === -1) return
  const targetIndex = clamp(activeIndex + change, 0, tabs.length - 1)
  const target = tabs[targetIndex]
  target?.focus()
  target?.click()
}
</script>

<template>
  <div
    ref="root"
    role="tablist"
    class="tabs-list"
    @keydown.prevent.arrow-right="focusNextTab(1)"
    @keydown.prevent.arrow-left="focusNextTab(-1)"
    @keydown.prevent.home="focusNextTab(-Infinity)"
    @keydown.prevent.end="focusNextTab(Infinity)"
  >
    <slot />
  </div>
</template>

<style scoped>
.tabs-list {
  display: flex;
}
</style>
