<script setup lang="ts">
import {
  useAccordionGroupContext,
  useAccordionItemContext,
} from "./accordion-context"

defineSlots<{
  default?: (props: { open: boolean }) => unknown
}>()

const { open, focusNextHeader } = useAccordionGroupContext()
const { value, isOpen, headerId, panelId } =
  useAccordionItemContext("Accordion.Header")
</script>

<template>
  <button
    :id="headerId"
    type="button"
    class="accordion-header"
    :aria-expanded="isOpen"
    :aria-controls="panelId"
    @click="open(value)"
    @keydown.prevent.arrow-right="focusNextHeader(1)"
    @keydown.prevent.arrow-left="focusNextHeader(-1)"
    @keydown.prevent.home="focusNextHeader(-Infinity)"
    @keydown.prevent.end="focusNextHeader(Infinity)"
  >
    <slot :open="isOpen" />
  </button>
</template>

<style scoped>
.accordion-header {
  flex-shrink: 0;
  writing-mode: vertical-rl;
  transform: rotate(180deg);
}
</style>
