<script setup lang="ts">
import { onBeforeUnmount, ref } from "vue"

import GlitchEffect from "./glitch-effect.vue"
import SvgIcon, { type SvgIconProps } from "./icons/svg-icon.vue"

interface DangerButtonProps {
  icon?: SvgIconProps["name"]
  disabled?: boolean
  successLabel?: string
}
const props = defineProps<DangerButtonProps>()

defineSlots<{
  default?: () => unknown
}>()

const emit = defineEmits<{
  confirm: []
}>()

const holdDuration = 1500
const confirmedDuration = 2000

const holding = ref(false)
const glitch = ref(false)
const confirmed = ref(false)

let holdTimeout: ReturnType<typeof setTimeout> | undefined
let confirmedTimeout: ReturnType<typeof setTimeout> | undefined

const confirm = () => {
  emit("confirm")
  confirmed.value = true
  glitch.value = true

  confirmedTimeout = setTimeout(() => {
    // glitch needs to be reset first and confirmed later with a delay, since vue looses track of components due to GlitchEffect disabled toggle
    glitch.value = false
    confirmedTimeout = setTimeout(() => (confirmed.value = false), 100)
  }, confirmedDuration - 100)
}

const start = () => {
  if (props.disabled || holding.value) return
  holding.value = true
  confirmed.value = false

  clearTimeout(confirmedTimeout)
  holdTimeout = setTimeout(() => {
    holding.value = false
    confirm()
  }, holdDuration)
}

const cancel = () => {
  holding.value = false
  clearTimeout(holdTimeout)
}

onBeforeUnmount(() => {
  cancel()
  clearTimeout(confirmedTimeout)
})
</script>

<template>
  <GlitchEffect type="infinite" :disabled="!glitch">
    <button
      type="button"
      class="danger-button"
      :disabled="disabled"
      :data-holding="holding || undefined"
      :data-confirmed="confirmed || undefined"
      :style="{ '--hold-duration': `${holdDuration}ms` }"
      @pointerdown="start"
      @pointerup="cancel"
      @pointerleave="cancel"
      @pointercancel="cancel"
      @keydown.enter.space.prevent="start"
      @keyup.enter.space.prevent="cancel"
      @blur="cancel"
    >
      <SvgIcon v-if="icon" :name="icon" size="1.25rem" />
      <span class="labels">
        <span
          class="label"
          :aria-hidden="(successLabel && confirmed) || undefined"
        >
          <slot />
        </span>
        <span
          v-if="successLabel"
          class="label success"
          :aria-hidden="!confirmed || undefined"
        >
          {{ successLabel }}
        </span>
      </span>
    </button>
  </GlitchEffect>
</template>

<style scoped>
.danger-button {
  --danger: #ff6369;
  --danger-background: color-mix(in srgb, var(--danger) 10%, rgba(30, 30, 30));
  --danger-hover: color-mix(in srgb, var(--danger) 17%, rgba(30, 30, 30));
  --danger-fill: color-mix(in srgb, var(--danger) 30%, rgba(30, 30, 30));

  position: relative;
  isolation: isolate;
  overflow: hidden;
  height: 2.5rem;
  padding: 0 0.75rem;
  flex-shrink: 0;

  display: flex;
  align-items: center;
  gap: 0.5rem;

  border: 2px solid var(--danger);
  border-radius: 0.5rem;
  font-weight: 600;
  white-space: nowrap;
  color: var(--danger);
  background: var(--danger-background);
  user-select: none;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    background: var(--danger-fill);
    transform: scaleX(0);
    transform-origin: left;
  }

  &:is([data-holding], [data-confirmed])::before {
    transform: scaleX(1);
  }

  .labels {
    /* both labels share one cell, so the button keeps the width of the longer one */
    display: grid;
    .label {
      grid-area: 1 / 1;
    }
  }
  .label.success,
  &[data-confirmed]:has(.label.success) .label:not(.success) {
    visibility: hidden;
  }
  &[data-confirmed] .label.success {
    visibility: visible;
  }

  @media (prefers-reduced-motion: no-preference) {
    &::before {
      transition: transform 300ms ease-out;
    }

    &[data-holding]::before {
      transition: transform var(--hold-duration) linear;
    }
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  &:hover:not(:disabled) {
    background: var(--danger-hover);
  }

  &:focus-visible {
    outline: 2px solid var(--color-accent1);
    outline-offset: 2px;
  }
}
</style>
