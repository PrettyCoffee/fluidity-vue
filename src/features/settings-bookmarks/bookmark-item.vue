<script setup lang="ts">
import { InputText, ListItem } from "@/components"

interface BookmarkItemProps {
  moveUpDisabled?: boolean
  moveDownDisabled?: boolean
}
const props = defineProps<BookmarkItemProps>()
const emit = defineEmits<{
  move: [direction: 1 | -1]
  delete: []
}>()

const label = defineModel<string>("label")
const url = defineModel<string>("url")
</script>

<template>
  <ListItem
    :move="{
      subject: `bookmark '${label}'`,
      upDisabled: props.moveUpDisabled,
      downDisabled: props.moveDownDisabled,
      handler: direction => emit('move', direction),
    }"
    :actions="[
      {
        label: `Delete bookmark ${label}`,
        icon: 'trash',
        onClick: () => emit('delete'),
      },
    ]"
  >
    <InputText style="flex: 1" placeholder="Bookmark Label" v-model="label" />
    <InputText
      style="flex: 2"
      type="url"
      placeholder="Bookmark URL"
      v-model="url"
    />
  </ListItem>
</template>

<style scoped>
.item-column {
  padding: 0 0.75rem;
  &:first-of-type {
    flex: 1;
  }
  &:nth-of-type(2) {
    flex: 2;
  }
}
</style>
