<script setup lang="ts">
import { searchQueryToken } from "@/data/search"

import {
  getSuggestionId,
  type SuggestionPosition,
} from "./use-suggestion-navigation"
import type { Suggestion } from "./use-suggestions"

export interface SearchSuggestionsColumn {
  title: string
  items: Suggestion[]
}

export interface SearchSuggestionsProps {
  id: string
  columns: SearchSuggestionsColumn[]
  active?: SuggestionPosition
}

const props = defineProps<SearchSuggestionsProps>()
const emit = defineEmits<{ select: [suggestion: Suggestion] }>()

const splitToken = (label: string) =>
  label
    .split(searchQueryToken)
    .flatMap((part, index) => (index ? [searchQueryToken, part] : [part]))

const groupId = (index: number) => `${props.id}-group-${index}`
</script>

<template>
  <div :id="id" role="listbox" class="search-suggestions">
    <ul
      v-for="(column, columnIndex) in columns"
      :key="column.title"
      role="group"
      :aria-labelledby="groupId(columnIndex)"
      class="group"
    >
      <li :id="groupId(columnIndex)" role="presentation" class="group-title">
        {{ column.title }}
      </li>
      <li v-if="column.items.length === 0">
        <span class="no-matches">No matches</span>
      </li>
      <li
        v-for="(suggestion, rowIndex) in column.items"
        :key="suggestion.label"
        :id="getSuggestionId(id, { column: columnIndex, row: rowIndex })"
        role="option"
        :aria-selected="
          active?.column === columnIndex && active.row === rowIndex
        "
        class="option"
        @mousedown.prevent
        @click="emit('select', suggestion)"
      >
        <span class="option-label">
          <span
            v-for="(part, index) in splitToken(suggestion.label)"
            :key="index"
            :class="{ 'query-token': part === searchQueryToken }"
            >{{ part }}</span
          >
        </span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.search-suggestions {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  gap: 0.75rem;
  padding: 0.75rem;
}

.group {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;

  &:not(:first-of-type) {
    padding-left: 0.75rem;
    border-left: 1px solid
      color-mix(in srgb, var(--color-stroke-muted) 25%, transparent);
  }
}

.group-title {
  padding: 0 0.75rem 0.25rem;
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.option {
  display: flex;
  flex-direction: column;
  padding: 0.375rem 0.75rem;
  border-radius: 0.75rem;
  cursor: pointer;

  &:hover,
  &[aria-selected="true"] {
    background: var(--color-background-hover);
  }
  &[aria-selected="true"] .option-label {
    color: var(--color-accent1);
  }
}

.option-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 500;
}

.query-token {
  font-weight: 400;
  color: var(--color-text-muted);
}

.no-matches {
  color: var(--color-text-muted);
  padding: 0.375rem 0.75rem;
}
</style>
