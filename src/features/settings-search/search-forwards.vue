<script setup lang="ts">
import { ListItem, InputText } from "@/components"
import { searchQueryToken } from "@/data/search"

import AddItem from "./add-item.vue"
import SettingsSection from "./settings-section.vue"

const forwards = defineModel<Record<string, string>>("forwards", {
  required: true,
})

const updateForwardingValue = (name: string, url: string) => {
  forwards.value = { ...forwards.value, [name]: url }
}

const deleteForwarding = (name: string) => {
  const copy = { ...forwards.value }
  delete copy[name]
  forwards.value = copy
}
</script>

<template>
  <SettingsSection title="Forwardings">
    <template v-slot:description>
      Searching for a pattern opens its URL instead. Use
      <code>{{ searchQueryToken }}</code> in both to pass on the rest of the
      search, e.g. <code>r/{{ searchQueryToken }}</code
      >.
    </template>

    <template v-slot:default>
      <AddItem
        v-model:entries="forwards"
        subject="forwarding"
        name-placeholder="Pattern"
        url-placeholder="Forwarding URL"
      />

      <ul class="forwarding-list">
        <ListItem
          v-for="(url, name) in forwards"
          :key="name"
          class="forwarding-item"
          :actions="[
            {
              icon: 'trash',
              label: `Delete forwarding ${name}`,
              onClick: () => deleteForwarding(name),
            },
          ]"
        >
          <span class="forwarding-name">{{ name }}</span>
          <InputText
            class="forwarding-url"
            :model-value="url"
            @update:model-value="updateForwardingValue(name, $event)"
          />
        </ListItem>
      </ul>
    </template>
  </SettingsSection>
</template>

<style scoped>
.forwarding-list {
  border-left: 3px solid var(--color-accent1);
  padding-left: 0.25rem;
}

.forwarding-item {
  padding-left: 0.75rem;
}

.forwarding-name {
  flex: 1;
  font-weight: 600;
}

.forwarding-url {
  flex: 2;
}
</style>
