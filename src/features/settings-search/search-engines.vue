<script setup lang="ts">
import { InputText, ListItem } from "@/components"
import { searchQueryToken } from "@/data/search"

import AddItem from "./add-item.vue"
import SettingsSection from "./settings-section.vue"

const defaultEngine = defineModel<string>("defaultEngine", { required: true })
const engines = defineModel<Record<string, string>>("engines", {
  required: true,
})

const selectDefaultEngine = ({ currentTarget }: Event) => {
  if (!(currentTarget instanceof HTMLInputElement)) return
  if (currentTarget.checked) {
    defaultEngine.value = currentTarget.value
  }
}

const updateEngineUrl = (name: string, url: string) => {
  engines.value = { ...engines.value, [name]: url }
}

const deleteEngine = (name: string) => {
  const copy = { ...engines.value }
  delete copy[name]
  engines.value = copy
}
</script>

<template>
  <SettingsSection title="Search engines">
    <template v-slot:description>
      Select a search engine to be used as the default, and edit the list for
      available engines. Use <code>{{ searchQueryToken }}</code> in the url to
      define where the search query is inserted.
    </template>

    <template v-slot:default>
      <AddItem
        v-model:entries="engines"
        subject="engine"
        name-placeholder="Engine name"
        url-placeholder="Engine URL"
        require-query-token
      />

      <ul class="engine-list">
        <ListItem
          v-for="(url, name) in engines"
          class="engine-item"
          :key="name"
          :actions="[
            {
              icon: 'trash',
              label: `Delete engine ${name}`,
              disabled: name === defaultEngine,
              onClick: () => deleteEngine(name),
            },
          ]"
        >
          <label class="engine-name">
            <input
              type="radio"
              name="default-engine"
              :value="name"
              :checked="name === defaultEngine"
              @change="selectDefaultEngine"
            />
            {{ name }}</label
          >

          <InputText
            class="engine-url"
            :model-value="url"
            @update:model-value="updateEngineUrl(name, $event)"
          />
        </ListItem>
      </ul>
    </template>
  </SettingsSection>
</template>

<style scoped>
.engine-list {
  border-left: 3px solid var(--color-accent1);
  padding-left: 0.25rem;
}

label.engine-name {
  flex: 1;
  height: 2.5rem;
  padding-left: 0.75rem;

  display: flex;
  align-items: center;
  gap: 0.75rem;

  cursor: pointer;
  font-weight: 600;
  border-radius: 0.5rem;

  &:hover {
    background: var(--color-background-hover);
  }

  input {
    cursor: pointer;
    visibility: hidden;
    position: absolute;
    opacity: 0;
  }

  &::before {
    content: "";
    display: inline-block;
    flex-shrink: 0;
    height: 1rem;
    width: 1rem;

    border-radius: 50vh;
    border: 2px solid var(--color-stroke-muted);
  }
  &:has(:checked)::before {
    background-color: var(--color-accent1);
    outline: 4px solid var(--color-background);
    outline-offset: -5px;
    border-color: var(--color-accent1);
  }
}

.engine-url {
  flex: 2;
}
</style>
