<script setup lang="ts">
import { computed, provide, toRef, useId } from "vue"

import {
  accordionItemContextKey,
  useAccordionGroupContext,
} from "./accordion-context"

export interface AccordionItemProps {
  /** Identifies the item, used as the Accordion.Group's v-model value. */
  value: string
}

const props = defineProps<AccordionItemProps>()

defineSlots<{
  default?: (props: { open: boolean }) => unknown
}>()

const { activeItem } = useAccordionGroupContext()

const isOpen = computed(() => activeItem.value === props.value)

const id = useId()
provide(accordionItemContextKey, {
  value: toRef(props, "value"),
  isOpen,
  headerId: `${id}-header`,
  panelId: `${id}-panel`,
})
</script>

<template>
  <section class="accordion-item" :data-value="value" :data-open="isOpen">
    <slot :open="isOpen" />
  </section>
</template>

<style scoped>
.accordion-item {
  display: flex;
  flex-direction: row;
  flex: 0 1 auto;
  min-width: 0;

  &[data-open="true"],
  &:first-of-type:not(:has(~ [data-open="true"])) {
    flex-grow: 1;
  }

  @media (prefers-reduced-motion: no-preference) {
    transition: flex-grow 300ms ease-in-out;
  }
}
</style>
