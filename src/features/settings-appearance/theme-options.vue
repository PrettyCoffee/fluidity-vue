<script setup lang="ts">
import { InputSwitch, InputLabel, InputRange } from "@/components"
import { type ThemeConfig } from "@/data/themes"

const themeConfig = defineModel<ThemeConfig>("themeConfig", { required: true })

const update = (patch: Partial<ThemeConfig>) => {
  themeConfig.value = { ...themeConfig.value, ...patch }
}
const updateTilt = (patch: Partial<ThemeConfig["tilt"]>) => {
  update({ tilt: { ...themeConfig.value.tilt, ...patch } })
}
</script>

<template>
  <div class="toggles">
    <InputSwitch
      label="Random theme on page load"
      :model-value="themeConfig.random"
      @update:model-value="random => update({ random })"
    />
    <InputSwitch
      label="Display time and date"
      :model-value="themeConfig.clock"
      @update:model-value="clock => update({ clock })"
    />
    <InputSwitch
      label="Animated grain filter"
      :model-value="themeConfig.grain"
      @update:model-value="grain => update({ grain })"
    />
    <InputSwitch
      label="Image tilt follows the cursor"
      :model-value="themeConfig.tilt.followCursor"
      @update:model-value="followCursor => updateTilt({ followCursor })"
    />
  </div>

  <div class="tilt-row">
    <InputLabel
      label="Horizontal image tilt"
      :display-value="themeConfig.tilt.x.toFixed(1)"
    >
      <InputRange
        :min="-1"
        :max="1"
        :step="0.1"
        :model-value="themeConfig.tilt.x"
        @update:model-value="x => updateTilt({ x })"
      />
    </InputLabel>

    <InputLabel
      label="Vertical image tilt"
      :display-value="themeConfig.tilt.y.toFixed(1)"
    >
      <InputRange
        :min="-1"
        :max="1"
        :step="0.1"
        :model-value="themeConfig.tilt.y"
        @update:model-value="y => updateTilt({ y })"
      />
    </InputLabel>
  </div>
</template>

<style scoped>
.toggles {
  display: flex;
  flex-direction: column;
  width: max-content;
}

.tilt-row {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  margin-top: 1rem;

  & > * {
    flex: 1 1 15rem;
  }
}
</style>
