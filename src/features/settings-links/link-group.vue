<script setup lang="ts">
import { useTemplateRef } from "vue"

import { IconButton, InputText, MoveButton } from "@/components"
import { moveItem } from "@/utils/move-item"

import LinkItemComp from "./link-item.vue"
import { selectItem, selectMoveButton, focus } from "./link-selectors.ts"
import type { LinkGroup, LinkItem } from "@/data/links"

interface LinkGroupProps extends LinkGroup {
  moveUpDisabled?: boolean
  moveDownDisabled?: boolean
  initialEditing?: boolean
}
const props = defineProps<LinkGroupProps>()
const emit = defineEmits<{
  move: [direction: -1 | 1]
  delete: []
}>()

const title = defineModel<string>("title", { required: true })
const links = defineModel<LinkItem[]>("links", { required: true })

const root = useTemplateRef<HTMLElement>("root")

const updateLinks = (get: (links: LinkItem[]) => LinkItem[]) =>
  (links.value = get(props.links))

const updateLink = (linkIndex: number, patch: Partial<LinkItem>) =>
  updateLinks(list =>
    list.map((link, index) =>
      index === linkIndex ? { ...link, ...patch } : link,
    ),
  )

const addLink = () => {
  updateLinks(list => [...list, { label: "", value: "" }])
}

const deleteLink = (linkIndex: number) =>
  updateLinks(list => list.filter((_, index) => index !== linkIndex))

const moveLink = (linkIndex: number, direction: 1 | -1) => {
  const target = linkIndex + direction
  updateLinks(list => moveItem(list, linkIndex, target))

  const moveButton = selectMoveButton(
    selectItem(root.value, linkIndex + direction),
    direction === -1 ? "up" : "down",
  )
  void focus(moveButton)
}
</script>

<template>
  <section ref="root" class="group">
    <div class="group-header">
      <MoveButton
        :subject="`link group ${props.title}`"
        :up-disabled="props.moveUpDisabled"
        :down-disabled="props.moveDownDisabled"
        @move-up="emit('move', -1)"
        @move-down="emit('move', 1)"
      />

      <InputText
        placeholder="Group title"
        class="group-title-input"
        v-model="title"
      />

      <IconButton
        icon="plus"
        no-glitch
        :label="`Add link to group '${props.title}'`"
        @click="addLink()"
      />
      <IconButton
        icon="trash"
        no-glitch
        :label="`Delete group '${props.title}'`"
        @click="emit('delete')"
      />
    </div>

    <ul class="links">
      <LinkItemComp
        v-for="(link, linkIndex) in props.links"
        :key="linkIndex"
        v-model:label="link.label"
        v-model:url="link.value"
        :move-up-disabled="linkIndex === 0"
        :move-down-disabled="linkIndex === props.links.length - 1"
        @update:label="label => updateLink(linkIndex, { label })"
        @update:url="value => updateLink(linkIndex, { value })"
        @move="direction => moveLink(linkIndex, direction)"
        @delete="deleteLink(linkIndex)"
      />
    </ul>
  </section>
  <hr />
</template>

<style scoped>
hr {
  border-radius: 50vh;
  margin: 2rem 0rem 2rem 3.25rem;
  border-bottom: 3px solid var(--color-stroke-muted);
}

section.group {
  display: flex;
  flex-direction: column;
}

.group-header {
  display: flex;
  align-items: center;
  margin-bottom: 0.5rem;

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

section:not(:hover, :focus-within) .static-group-action {
  opacity: 0;
}

.group-title-static {
  font-size: 1.25rem;
  font-weight: 700;
  flex: 1;
  margin-left: calc(0.75rem + 1px);
}
.group-title-input {
  font-size: 1.25rem;
  font-weight: 700;
}

.links {
  display: flex;
  flex-direction: column;
  padding-left: 0.5rem;
  margin-left: calc(2.5rem + 0.75rem + 1px);
  border-left: 3px solid var(--color-accent1);
}
</style>
