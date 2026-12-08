<script setup lang="ts">
import { computed } from "vue"

import { useTabsContext } from "./tabs-context"

export interface TabsTabProps {
  value: string
}
const props = defineProps<TabsTabProps>()

defineSlots<{
  default?: () => unknown
}>()

const { activeTab, select, tabId, panelId } = useTabsContext("Tabs.Tab")
const isActive = computed(() => activeTab.value === props.value)
</script>

<template>
  <button
    :id="tabId(value)"
    type="button"
    role="tab"
    class="tabs-tab"
    :aria-selected="isActive"
    :aria-controls="panelId(value)"
    :tabindex="isActive ? 0 : -1"
    @click="select(value)"
  >
    <slot />
  </button>
</template>
