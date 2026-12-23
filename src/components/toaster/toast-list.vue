<script setup lang="ts">
import ToastItem from "./toast-item.vue"
import { useToastList } from "./toast-store"

const toastList = useToastList()
</script>

<template>
  <TransitionGroup tag="ul" name="toast">
    <li v-for="toast in toastList" :key="toast.id">
      <ToastItem v-bind="toast" />
    </li>
    <div key="backdrop-blur" class="backdrop-blur" />
  </TransitionGroup>
</template>

<style scoped>
ul {
  position: fixed;
  bottom: 2rem;
  left: 2rem;
  width: 20rem;

  display: flex;
  flex-direction: column;
}

.backdrop-blur {
  position: absolute;
  inset: -2rem;
  z-index: -1;

  pointer-events: none;
  backdrop-filter: blur(8px);
  mask-image:
    linear-gradient(to left, transparent, black 2rem),
    linear-gradient(to bottom, transparent, black 2rem);
  mask-composite: intersect;

  &:not(* + &) {
    display: none;
  }
}

li {
  transition: all 500ms ease-out;
  & > * {
    transition: 500ms ease-out;
    transition-property: scale, opacity;
  }

  &:not(:first-of-type) {
    margin-top: 1rem;
  }
  &.toast-enter-from {
    margin-top: 0;
    margin-bottom: calc(-1 * var(--height));

    & > * {
      scale: 1.25;
      opacity: 0;
    }
  }
  &.toast-leave-active {
    transition-duration: 300ms;
    & > * {
      transition-duration: 300ms;
    }
  }
  &.toast-leave-to {
    margin-top: 0;
    margin-bottom: calc(-1 * var(--height));

    > * {
      opacity: 0;
    }
  }
}
</style>
