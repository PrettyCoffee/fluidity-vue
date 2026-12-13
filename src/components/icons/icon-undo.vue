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
  <path d="M3 7v6h6" />
  <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" />
</template>
