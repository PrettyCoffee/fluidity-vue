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
  <path d="M12 15V3" />
  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
  <path d="m7 10 5 5 5-5" />
</template>
