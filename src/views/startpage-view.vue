<script setup lang="ts">
import { SearchBar } from "@/components"
import { Accordion } from "@/components/accordion"
import { useUserConfigStore } from "@/stores/user-config"

const store = useUserConfigStore()
</script>

<template>
  <div class="startpage-layout">
    <div class="main-layout">
      <Accordion.Group>
        <Accordion.Item
          v-for="group in store.links"
          :key="group.title"
          :value="group.title"
        >
          <Accordion.Header>{{ group.title }}</Accordion.Header>
          <Accordion.Panel>
            <ul>
              <li v-for="link in group.links" :key="link.value">
                <a :href="link.value">{{ link.label }}</a>
              </li>
            </ul>
          </Accordion.Panel>
        </Accordion.Item>
      </Accordion.Group>
    </div>

    <div class="search-layout">
      <SearchBar />
    </div>
  </div>
</template>

<style scoped>
.startpage-layout {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.main-layout {
  flex: 1;
  display: flex;
  margin: 3rem 6rem 3rem 6rem;
  & > *:last-child {
    flex: 1;
  }
}

.search-layout {
  margin: 0 6rem 3rem calc(6rem - 3rem - 0.5rem); /* subtract width of engine icon on the left, to align input */
}
</style>
