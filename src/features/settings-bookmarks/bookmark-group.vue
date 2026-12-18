<script setup lang="ts">
import { useTemplateRef } from "vue"

import { IconButton, InputText, MoveButton } from "@/components"
import { moveItem } from "@/utils/move-item"

import BookmarkItemComp from "./bookmark-item.vue"
import { selectItem, selectMoveButton, focus } from "./bookmark-selectors.ts"
import type { BookmarkGroup, BookmarkItem } from "@/data/bookmarks"

interface BookmarkGroupProps extends BookmarkGroup {
  moveUpDisabled?: boolean
  moveDownDisabled?: boolean
  initialEditing?: boolean
}
const props = defineProps<BookmarkGroupProps>()
const emit = defineEmits<{
  move: [direction: -1 | 1]
  delete: []
}>()

const title = defineModel<string>("title", { required: true })
const items = defineModel<BookmarkItem[]>("items", { required: true })

const root = useTemplateRef<HTMLElement>("root")

const updateBookmarks = (get: (items: BookmarkItem[]) => BookmarkItem[]) =>
  (items.value = get(props.items))

const updateBookmark = (bookmarkIndex: number, patch: Partial<BookmarkItem>) =>
  updateBookmarks(list =>
    list.map((bookmark, index) =>
      index === bookmarkIndex ? { ...bookmark, ...patch } : bookmark,
    ),
  )

const addBookmark = () => {
  updateBookmarks(list => [...list, { label: "", value: "" }])
}

const deleteBookmark = (bookmarkIndex: number) =>
  updateBookmarks(list => list.filter((_, index) => index !== bookmarkIndex))

const moveBookmark = (bookmarkIndex: number, direction: 1 | -1) => {
  const target = bookmarkIndex + direction
  updateBookmarks(list => moveItem(list, bookmarkIndex, target))

  const moveButton = selectMoveButton(
    selectItem(root.value, bookmarkIndex + direction),
    direction === -1 ? "up" : "down",
  )
  void focus(moveButton)
}
</script>

<template>
  <section ref="root" class="group">
    <div class="group-header">
      <MoveButton
        :subject="`bookmark group ${props.title}`"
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
        :label="`Add bookmark to group '${props.title}'`"
        @click="addBookmark()"
      />
      <IconButton
        icon="trash"
        no-glitch
        :label="`Delete group '${props.title}'`"
        @click="emit('delete')"
      />
    </div>

    <ul class="bookmarks">
      <BookmarkItemComp
        v-for="(bookmark, bookmarkIndex) in props.items"
        :key="bookmarkIndex"
        v-model:label="bookmark.label"
        v-model:url="bookmark.value"
        :move-up-disabled="bookmarkIndex === 0"
        :move-down-disabled="bookmarkIndex === props.items.length - 1"
        @update:label="label => updateBookmark(bookmarkIndex, { label })"
        @update:url="value => updateBookmark(bookmarkIndex, { value })"
        @move="direction => moveBookmark(bookmarkIndex, direction)"
        @delete="deleteBookmark(bookmarkIndex)"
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

.bookmarks {
  display: flex;
  flex-direction: column;
  padding-left: 0.5rem;
  margin-left: calc(2.5rem + 0.75rem + 1px);
  border-left: 3px solid var(--color-accent1);
}
</style>
