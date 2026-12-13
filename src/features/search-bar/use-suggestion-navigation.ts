import {
  computed,
  type MaybeRefOrGetter,
  type Ref,
  ref,
  toValue,
  watch,
} from "vue"

export interface SuggestionPosition {
  column: number
  row: number
}

export const getSuggestionId = (
  listId: string,
  { column, row }: SuggestionPosition,
) => `${listId}-option-${column}-${row}`

export const useSuggestionNavigation = <T>(
  listId: string,
  query: Ref<string>,
  columns: MaybeRefOrGetter<{ items: T[] }[]>,
) => {
  const active = ref<SuggestionPosition>()

  const columnLength = (column: number) =>
    toValue(columns)[column]?.items.length ?? 0

  const findColumn = (from: number, direction: 1 | -1) => {
    const count = toValue(columns).length
    for (let column = from; column >= 0 && column < count; column += direction)
      if (columnLength(column)) return column
    return undefined
  }

  const activeItem = computed(() =>
    active.value
      ? toValue(columns)[active.value.column]?.items[active.value.row]
      : undefined,
  )

  watch(
    () => toValue(columns),
    () => (active.value = undefined),
  )

  const comboboxAttrs = computed(() => {
    const expanded = !!query.value && toValue(columns).length > 0
    return {
      role: "combobox",
      "aria-autocomplete": "list",
      "aria-expanded": expanded,
      "aria-controls": expanded ? listId : undefined,
      "aria-activedescendant":
        activeItem.value && active.value
          ? getSuggestionId(listId, active.value)
          : undefined,
    } as const
  })

  const moveVertical = (direction: 1 | -1) => {
    if (!active.value) {
      const column = findColumn(0, 1)
      if (column === undefined) return
      const row = direction > 0 ? 0 : columnLength(column) - 1
      active.value = { column, row }
      return
    }
    const { column, row } = active.value
    const next = row + direction
    active.value =
      next < 0 || next >= columnLength(column)
        ? undefined
        : { column, row: next }
  }

  const moveHorizontal = (event: KeyboardEvent, direction: 1 | -1) => {
    if (!activeItem.value || !active.value) return
    event.preventDefault()
    const column = findColumn(active.value.column + direction, direction)
    if (column === undefined) return
    const row = Math.min(active.value.row, columnLength(column) - 1)
    active.value = { column, row }
  }

  return { active, activeItem, comboboxAttrs, moveVertical, moveHorizontal }
}
