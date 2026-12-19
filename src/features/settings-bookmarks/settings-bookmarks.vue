<script setup lang="ts">
import { onMounted, ref, useTemplateRef } from "vue"

import { TextButton, SettingsSection } from "@/components"
import { useUserConfigStore } from "@/stores/user-config"
import { moveItem } from "@/utils/move-item"

import BookmarkGroupComp from "./bookmark-group.vue"
import { focus, selectGroup, selectMoveButton } from "./bookmark-selectors.ts"
import type { BookmarkGroup } from "@/data/bookmarks"

const userConfig = useUserConfigStore()

const root = useTemplateRef<HTMLElement>("root")

const didMount = ref(false)
onMounted(() => (didMount.value = true))

const updateGroup = (groupIndex: number, patch: Partial<BookmarkGroup>) => {
  userConfig.setBookmarks(
    userConfig.bookmarks.map((group, index) =>
      index === groupIndex ? { ...group, ...patch } : group,
    ),
  )
}

const addGroup = () => {
  userConfig.setBookmarks([
    ...userConfig.bookmarks,
    {
      id: crypto.randomUUID(),
      title: "Group Name",
      items: [{ label: "Some Bookmark", value: "https://example.com" }],
    },
  ])
}

const deleteGroup = (groupIndex: number) => {
  userConfig.setBookmarks(
    userConfig.bookmarks.filter((_, index) => index !== groupIndex),
  )
}

const moveGroup = (groupIndex: number, direction: -1 | 1) => {
  const target = groupIndex + direction
  userConfig.setBookmarks(moveItem(userConfig.bookmarks, groupIndex, target))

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
      v-for="(group, groupIndex) in userConfig.bookmarks"
      :key="group.id"
      :id="group.id"
      :title="group.title"
      :items="group.items"
      :move-up-disabled="groupIndex === 0"
      :move-down-disabled="groupIndex === userConfig.bookmarks.length - 1"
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
