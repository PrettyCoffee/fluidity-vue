<script setup lang="ts">
import { InputSwitch } from "@/components"
import { type ThemeConfig } from "@/data/themes"

const themeConfig = defineModel<ThemeConfig>("themeConfig", { required: true })

const update = (patch: Partial<ThemeConfig>) => {
  themeConfig.value = { ...themeConfig.value, ...patch }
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
      label="Animated grain filter"
      :model-value="themeConfig.grain"
      @update:model-value="grain => update({ grain })"
    />
  </div>
</template>

<style scoped>
.toggles {
  display: flex;
  flex-direction: column;
  width: max-content;
}
</style>
