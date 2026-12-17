<script setup lang="ts">
import { onMounted, ref, useTemplateRef } from "vue"

import { TextButton, SettingsSection } from "@/components"
import { moveItem } from "@/utils/move-item"

import LinkGroupComp from "./link-group.vue"
import { focus, selectGroup, selectMoveButton } from "./link-selectors.ts"
import type { LinkGroup } from "@/data/links"

const linkGroups = defineModel<LinkGroup[]>("linkGroups", { required: true })

const root = useTemplateRef<HTMLElement>("root")

const didMount = ref(false)
onMounted(() => (didMount.value = true))

const updateGroup = (groupIndex: number, patch: Partial<LinkGroup>) => {
  linkGroups.value = linkGroups.value.map((group, index) =>
    index === groupIndex ? { ...group, ...patch } : group,
  )
}

const addGroup = () => {
  linkGroups.value = [
    ...linkGroups.value,
    {
      id: crypto.randomUUID(),
      title: "Group Name",
      links: [{ label: "Some Link", value: "https://example.com" }],
    },
  ]
}

const deleteGroup = (groupIndex: number) => {
  linkGroups.value = linkGroups.value.filter((_, index) => index !== groupIndex)
}

const moveGroup = (groupIndex: number, direction: -1 | 1) => {
  const target = groupIndex + direction
  linkGroups.value = moveItem(linkGroups.value, groupIndex, target)

  console.log(root.value)
  const moveButton = selectMoveButton(
    selectGroup(root.value, groupIndex + direction),
    direction === -1 ? "up" : "down",
  )
  void focus(moveButton)
}
</script>

<template>
  <SettingsSection ref="root" title="Link Editor">
    <template v-slot:description>
      Add, edit and delete links which are displayed on the startpage.
    </template>

    <LinkGroupComp
      v-for="(group, groupIndex) in linkGroups"
      :key="group.id"
      :id="group.id"
      :title="group.title"
      :links="group.links"
      :move-up-disabled="groupIndex === 0"
      :move-down-disabled="groupIndex === linkGroups.length - 1"
      :initial-editing="didMount"
      @update:links="links => updateGroup(groupIndex, { links })"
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
