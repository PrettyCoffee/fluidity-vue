<script setup lang="ts">
import { useTabsContext } from "./tabs-context"

export interface TabsPanelProps {
  value: string
}
defineProps<TabsPanelProps>()

defineSlots<{
  default?: () => unknown
}>()

const { activeTab, tabId, panelId } = useTabsContext("Tabs.Panel")
</script>

<template>
  <div
    v-if="activeTab === value"
    :id="panelId(value)"
    role="tabpanel"
    class="tabs-panel"
    tabindex="0"
    :aria-labelledby="tabId(value)"
  >
    <slot />
  </div>
</template>
