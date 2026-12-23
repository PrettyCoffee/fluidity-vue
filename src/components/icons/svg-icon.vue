<script lang="ts">
import * as BadgeCheck from "./icon-badge-check.vue"
import * as BadgeWarn from "./icon-badge-warn.vue"
import * as BadgeX from "./icon-badge-x.vue"
import * as Brave from "./icon-brave.vue"
import * as ChevronDown from "./icon-chevron-down.vue"
import * as ChevronUp from "./icon-chevron-up.vue"
import * as CircleX from "./icon-circle-x.vue"
import * as Download from "./icon-download.vue"
import * as DuckDuckGo from "./icon-duckduckgo.vue"
import * as Ecosia from "./icon-ecosia.vue"
import * as Edit from "./icon-edit.vue"
import * as Google from "./icon-google.vue"
import * as Plus from "./icon-plus.vue"
import { type IconProps } from "./icon-props"
import * as Save from "./icon-save.vue"
import * as Search from "./icon-search.vue"
import * as Settings from "./icon-settings.vue"
import * as Shredder from "./icon-shredder.vue"
import * as Trash from "./icon-trash.vue"
import * as Undo from "./icon-undo.vue"
import * as Upload from "./icon-upload.vue"
import * as X from "./icon-x.vue"

const icons = {
  brave: Brave,
  "badge-check": BadgeCheck,
  "badge-warn": BadgeWarn,
  "badge-x": BadgeX,
  "chevron-down": ChevronDown,
  "chevron-up": ChevronUp,
  "circle-x": CircleX,
  download: Download,
  duckduckgo: DuckDuckGo,
  ecosia: Ecosia,
  edit: Edit,
  google: Google,
  plus: Plus,
  save: Save,
  search: Search,
  settings: Settings,
  shredder: Shredder,
  trash: Trash,
  undo: Undo,
  upload: Upload,
  xmark: X,
}
</script>

<script setup lang="ts">
import { computed } from "vue"

export interface SvgIconProps extends IconProps {
  name: keyof typeof icons
  size?: number | string
  class?: string
}

const props = defineProps<SvgIconProps>()
const IconPath = computed(() => icons[props.name].default)

const resolved = computed(() => {
  const defaults = icons[props.name].defaultProps
  const size = icons[props.name].size
  return {
    viewBox: `0 0 ${size} ${size}`,
    strokeWidth: props.strokeWidth ?? defaults.strokeWidth ?? 2,
    fill: props.fill ?? defaults.fill ?? "none",
    stroke: props.stroke ?? defaults.stroke ?? "currentColor",
  }
})
</script>

<template>
  <svg
    :viewBox="resolved.viewBox"
    aria-hidden="true"
    focusable="false"
    stroke-linecap="round"
    stroke-linejoin="round"
    :width="props.size ?? '1rem'"
    :height="props.size ?? '1rem'"
    :class="props.class"
    :fill="resolved.fill"
    :stroke="resolved.stroke"
    :stroke-width="resolved.strokeWidth"
  >
    <IconPath />
  </svg>
</template>

<style scoped>
svg {
  overflow: visible;
}
</style>
