<script setup lang="ts">
import SvgIcon from "./icons/svg-icon.vue"
import VisuallyHidden from "./visually-hidden.vue"

export interface MoveButtonProps {
  subject: string
  upDisabled?: boolean
  downDisabled?: boolean
}
defineProps<MoveButtonProps>()

const emit = defineEmits(["move-up", "move-down"])
</script>

<template>
  <div class="move-button">
    <button @click="emit('move-up')" :disabled="upDisabled">
      <VisuallyHidden>Move {{ subject }} up</VisuallyHidden>
      <SvgIcon name="chevron-up" />
    </button>
    <button @click="emit('move-down')" :disabled="downDisabled">
      <VisuallyHidden>Move {{ subject }} down</VisuallyHidden>
      <SvgIcon name="chevron-down" />
    </button>
  </div>
</template>

<style scoped>
.move-button {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;

  height: 2.5rem;
  width: 2.5rem;

  button {
    width: 100%;
    flex: 1;
    border: none;
    background-color: transparent;
    cursor: pointer;

    display: flex;
    justify-content: center;

    &:first-of-type {
      align-items: end;
      border-top-left-radius: 0.5rem;
      border-top-right-radius: 0.5rem;
    }
    &:last-of-type {
      align-items: start;
      border-bottom-left-radius: 0.5rem;
      border-bottom-right-radius: 0.5rem;
    }

    &:disabled {
      cursor: not-allowed;
      opacity: 0.5;
    }

    &:hover:not(:disabled) {
      color: var(--color-stroke);
      background: var(--color-background-hover);
    }

    &:active:not(:disabled) {
      color: var(--color-stroke);
      background: var(--color-background-press);
    }

    &:focus-visible {
      color: var(--color-stroke);
      outline: 2px solid var(--color-accent1);
    }
  }
}
</style>
