<script setup lang="ts">
import { onMounted, ref, useTemplateRef } from "vue"

import { TextButton, SettingsSection } from "@/components"
import { moveItem } from "@/utils/move-item"

import BookmarkGroupComp from "./bookmark-group.vue"
import { focus, selectGroup, selectMoveButton } from "./bookmark-selectors.ts"
import type { BookmarkGroup } from "@/data/bookmarks"

const bookmarkGroups = defineModel<BookmarkGroup[]>("bookmarkGroups", {
  required: true,
})

const root = useTemplateRef<HTMLElement>("root")

const didMount = ref(false)
onMounted(() => (didMount.value = true))

const updateGroup = (groupIndex: number, patch: Partial<BookmarkGroup>) => {
  bookmarkGroups.value = bookmarkGroups.value.map((group, index) =>
    index === groupIndex ? { ...group, ...patch } : group,
  )
}

const addGroup = () => {
  bookmarkGroups.value = [
    ...bookmarkGroups.value,
    {
      id: crypto.randomUUID(),
      title: "Group Name",
      items: [{ label: "Some Bookmark", value: "https://example.com" }],
    },
  ]
}

const deleteGroup = (groupIndex: number) => {
  bookmarkGroups.value = bookmarkGroups.value.filter(
    (_, index) => index !== groupIndex,
  )
}

const moveGroup = (groupIndex: number, direction: -1 | 1) => {
  const target = groupIndex + direction
  bookmarkGroups.value = moveItem(bookmarkGroups.value, groupIndex, target)

  console.log(root.value)
  const moveButton = selectMoveButton(
    selectGroup(root.value, groupIndex + direction),
    direction === -1 ? "up" : "down",
  )
  void focus(moveButton)
}
</script>

<template>
  <SettingsSection ref="root" title="Bookmark Editor">
    <template v-slot:description>
      Organize your bookmarks shown on the startpage in groups.
    </template>

    <BookmarkGroupComp
      v-for="(group, groupIndex) in bookmarkGroups"
      :key="group.id"
      :id="group.id"
      :title="group.title"
      :items="group.items"
      :move-up-disabled="groupIndex === 0"
      :move-down-disabled="groupIndex === bookmarkGroups.length - 1"
      :initial-editing="didMount"
      @update:items="items => updateGroup(groupIndex, { items })"
      @update:title="title => updateGroup(groupIndex, { title })"
      @move="direction => moveGroup(groupIndex, direction)"
      @delete="deleteGroup(groupIndex)"
    />

    <TextButton type="button" icon="plus" class="add-group" @click="addGroup">
      Add group
    </TextButton>
  </SettingsSection>
</template>

<style scoped>
.add-group {
  align-self: start;
}
</style>
