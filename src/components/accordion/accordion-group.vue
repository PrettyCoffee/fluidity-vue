<script setup lang="ts">
import {
  computed,
  onMounted,
  onUpdated,
  provide,
  ref,
  useTemplateRef,
} from "vue"

import { clamp } from "@/utils/clamp"

import { accordionGroupContextKey } from "./accordion-context"

defineSlots<{
  default?: () => unknown
}>()
export interface AccordionGroupProps {
  initialValue?: string
}
const props = defineProps<AccordionGroupProps>()

const items = ref<string[]>([])
const openItem = ref(props.initialValue)
const activeItem = computed(() => {
  if (openItem.value && items.value.includes(openItem.value))
    return openItem.value
  return props.initialValue ?? items.value[0]
})

const root = useTemplateRef<HTMLElement>("root")

const arrayIsEqual = <T>(a: T[], b: T[]) =>
  a.length === b.length || a.some((value, index) => value === b[index])

const getItemElements = () =>
  root.value?.querySelectorAll<HTMLElement>(":scope > .accordion-item") ?? []

const getHeaderElements = () => [
  ...(root.value?.querySelectorAll<HTMLButtonElement>(
    ":scope > .accordion-item > .accordion-header",
  ) ?? []),
]

const getPanelElements = () =>
  root.value?.querySelectorAll<HTMLElement>(
    ":scope > .accordion-item > .accordion-panel",
  ) ?? []

const open = (value: string) => (openItem.value = value)

const focusNextHeader = (change: number) => {
  const headers = getHeaderElements()
  const activeIndex = headers.findIndex(
    header => header === document.activeElement,
  )
  if (activeIndex === -1) return
  const targetIndex = clamp(activeIndex + change, 0, headers.length - 1)
  headers[targetIndex]?.focus()
}

provide(accordionGroupContextKey, {
  activeItem,
  open,
  focusNextHeader,
})

const contentWidth = ref<number>()

const measureContentWidth = () => {
  contentWidth.value = [...getPanelElements()].reduce(
    (width, panel) => Math.max(width, panel.getBoundingClientRect().width),
    0,
  )
}

const syncItems = () => {
  const sorted = [...getItemElements()].flatMap(
    item => item.dataset.value ?? [],
  )
  if (arrayIsEqual(items.value, sorted)) return
  items.value = sorted
}

onMounted(() => {
  syncItems()
  measureContentWidth()
})
onUpdated(() => {
  syncItems()
  measureContentWidth()
})
</script>

<template>
  <div
    ref="root"
    class="accordion-group"
    :style="{
      '--accordion-content-width':
        contentWidth == null ? undefined : `${contentWidth}px`,
    }"
  >
    <slot />
  </div>
</template>

<style scoped>
.accordion-group {
  display: flex;
  flex-direction: row;
}
</style>
