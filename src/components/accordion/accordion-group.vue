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

const items = ref<string[]>([])
const openItem = ref<string>()
const activeItem = computed(() => openItem.value ?? items.value[0])

const root = useTemplateRef<HTMLElement>("root")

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

  const orderChanged =
    sorted.length !== items.value.length ||
    sorted.some((value, index) => value !== items.value[index])
  if (orderChanged) items.value = sorted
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
