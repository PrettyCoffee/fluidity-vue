<script lang="ts">
import { type IconProps } from "./icon-props"

export const defaultProps: IconProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
}

export const size = 24

export default {}
</script>

<template>
  <path d="M3 6h18" />
  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
</template>
