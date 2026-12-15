<script setup lang="ts">
import IconButton from "./icon-button.vue"
import { type SvgIconProps } from "./icons/svg-icon.vue"
import MoveButton from "./move-button.vue"

interface ListAction {
  icon: SvgIconProps["name"]
  label: string
  disabled?: boolean
  onClick: () => void
}

interface MoveAction {
  subject: string
  upDisabled?: boolean
  downDisabled?: boolean
  handler: (direction: -1 | 1) => void
}

const props = withDefaults(
  defineProps<{
    as?: "li" | "div"
    move?: MoveAction
    actions?: ListAction[]
  }>(),
  { as: "li" },
)
</script>

<template>
  <component :is="props.as" class="list-item-row">
    <MoveButton
      v-if="props.move"
      :subject="`link '${props.move.subject}'`"
      :up-disabled="props.move.upDisabled"
      :down-disabled="props.move.downDisabled"
      @move-up="props.move.handler(-1)"
      @move-down="props.move.handler(1)"
    />

    <slot />

    <div class="list-item-actions" v-if="props.actions">
      <IconButton
        v-for="action in props.actions"
        :key="action.label"
        type="button"
        size="md"
        no-glitch
        :disabled="action.disabled"
        :icon="action.icon"
        :label="action.label"
        @click="action.onClick()"
      />
    </div>
  </component>
</template>

<style scoped>
.list-item-row {
  display: flex;
  align-items: center;
  border-radius: 0.5rem;

  &:hover {
    background: color-mix(var(--color-background-hover) 50%, transparent);
  }

  .list-item-actions {
    display: flex;
  }
  &:not(:hover, :focus-within) .list-item-actions {
    opacity: 0;
  }

  & :deep(input) {
    border-color: transparent;
    &:hover {
      border-color: var(--color-stroke-muted);
    }
    &:focus-visible {
      border-color: var(--color-accent1);
    }
  }
}
</style>
