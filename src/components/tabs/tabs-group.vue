<script setup lang="ts">
import { provide, readonly, ref, useId } from "vue"

import { tabsContextKey } from "./tabs-context"

export interface TabsGroupProps {
  initialValue: string
}
const props = defineProps<TabsGroupProps>()

defineSlots<{
  default?: () => unknown
}>()

const activeTab = ref(props.initialValue)
const id = useId()

provide(tabsContextKey, {
  activeTab: readonly(activeTab),
  select: value => (activeTab.value = value),
  tabId: value => `${id}-${value}-tab`,
  panelId: value => `${id}-${value}-panel`,
})
</script>

<template>
  <div class="tabs-group">
    <slot />
  </div>
</template>
