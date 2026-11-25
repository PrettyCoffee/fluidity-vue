<script setup lang="ts">
import { useAccordionItemContext } from "./accordion-context"

defineSlots<{
  default?: () => unknown
}>()

const { isOpen, headerId, panelId } = useAccordionItemContext("Accordion.Panel")
</script>

<template>
  <div
    :id="panelId"
    role="region"
    class="accordion-panel"
    :aria-labelledby="headerId"
    :inert="!isOpen"
  >
    <div class="accordion-content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.accordion-panel {
  flex: 1 1 0;
  width: 0;
  min-width: 0;
  overflow: hidden;
}

.accordion-content {
  width: var(--accordion-content-width, auto);
}
</style>
